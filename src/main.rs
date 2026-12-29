#![windows_subsystem = "windows"]
use base64::{engine::general_purpose::STANDARD, Engine as _};
use flate2::read::GzDecoder;
use serde_json::{json, Map, Value};
use std::{
    collections::HashMap,
    io::{Read, Write},
    os::windows::process::CommandExt,
    path::PathBuf,
    process::{Command, Stdio},
    sync::{
        atomic::{AtomicBool, AtomicUsize, Ordering},
        Arc, Mutex, OnceLock,
    },
    time::{Duration, Instant, SystemTime, UNIX_EPOCH},
};
use tauri::{Emitter, Manager, WebviewUrl, WebviewWindowBuilder};

const HOST: &str = "https://api.71vfi7l.com/yewu11/v1/w/";
const SITE: &str = "https://user-pc-new.zqt0510.com";
const DEFAULT_LOGIN_URL: &str = "https://www.9nsyvg.vip:6443/game/sport/ob?enName=YBTY";
const UA: &str = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/159.0.0.0 Safari/537.36";
const MAX_PLAIN: u64 = 32 * 1024 * 1024;

// ---------------------------------------------------------------- 配置持久化

const CONFIG_KEYS: [&str; 8] = [
    "token",
    "cuid",
    "mid",
    "headers",
    "login_url",
    "ai_url",
    "ai_key",
    "ai_model",
];

fn config_path() -> PathBuf {
    // 优先放在 exe 同目录（便携）；不可写时回退到 %APPDATA%\FootballStudio
    if let Some(dir) = std::env::current_exe()
        .ok()
        .and_then(|p| p.parent().map(|d| d.to_path_buf()))
    {
        let probe = dir.join(".fs_write_test");
        if std::fs::write(&probe, b"1").is_ok() {
            let _ = std::fs::remove_file(probe);
            return dir.join("config.json");
        }
    }
    let base = std::env::var_os("APPDATA")
        .map(PathBuf::from)
        .unwrap_or_else(std::env::temp_dir);
    let dir = base.join("FootballStudio");
    let _ = std::fs::create_dir_all(&dir);
    dir.join("config.json")
}

fn read_config() -> Map<String, Value> {
    let mut out = Map::new();
    if let Ok(text) = std::fs::read_to_string(config_path()) {
        if let Ok(Value::Object(m)) =
            serde_json::from_str::<Value>(text.trim_start_matches('\u{feff}'))
        {
            for k in CONFIG_KEYS {
                if let Some(Value::String(s)) = m.get(k) {
                    out.insert(k.into(), json!(s));
                }
            }
        }
    }
    out
}

fn write_config_map(m: &Map<String, Value>) -> Result<String, String> {
    let path = config_path();
    let text = serde_json::to_string_pretty(&Value::Object(m.clone()))
        .map_err(|_| "序列化失败")?;
    std::fs::write(&path, text).map_err(|e| format!("写入失败：{}", e))?;
    Ok(path.display().to_string())
}

#[tauri::command]
fn load_config() -> Value {
    let mut m = read_config();
    m.insert("path".into(), json!(config_path().display().to_string()));
    Value::Object(m)
}

#[tauri::command]
fn save_config(config: Value) -> Result<String, String> {
    let mut m = read_config();
    let src = config.as_object().ok_or("配置格式无效")?;
    for k in CONFIG_KEYS {
        if let Some(Value::String(s)) = src.get(k) {
            if s.len() > 16384 {
                return Err(format!("{} 过长", k));
            }
            m.insert(k.into(), json!(s));
        }
    }
    write_config_map(&m)
}

fn merge_auth_into_config(token: &str, cuid: &str) {
    let mut m = read_config();
    let mut changed = false;
    if !token.is_empty() && m.get("token").and_then(|v| v.as_str()) != Some(token) {
        m.insert("token".into(), json!(token));
        changed = true;
    }
    if !cuid.is_empty() && m.get("cuid").and_then(|v| v.as_str()) != Some(cuid) {
        m.insert("cuid".into(), json!(cuid));
        changed = true;
    }
    if changed {
        let _ = write_config_map(&m);
    }
}

// ---------------------------------------------------------------- 软件内登录窗口

/// 注入到登录窗口（含体育大厅 iframe）的轻量只读监听器：
/// 仅在体育大厅真实发出带 requestId + checkId(pc-...) / yewu 接口请求，
/// 且服务端返回 HTTP 200 且非 0401 鉴权失败后才同步并关闭窗口；
/// 彻底避免误抓入口 URL 临时 token 或已过期缓存 token 导致「登录后还让重新登录」。
const AUTH_OBSERVER_JS: &str = r#"
(function(){
  try {
  if (window.__fsAuthObs) return;
  window.__fsAuthObs = true;
  var state = { token: '', cuid: '', verified: false, seenOb: false, sent: '' };

  function isObUrl(u) {
    if (!u || typeof u !== 'string') return false;
    return /\/yewu\d*\/|getAllInPlay|MatchBaseInfo|getMatchDetail|getMatchOdds/i.test(u);
  }

  function extractFromUrl(u) {
    if (!u || typeof u !== 'string') return;
    try {
      var parsed = new URL(u, location.href);
      var c = parsed.searchParams.get('cuid');
      if (c && /^[A-Za-z0-9_-]{3,64}$/.test(c)) state.cuid = c;
      if (isObUrl(parsed.href)) state.seenOb = true;
    } catch (_) {}
  }

  function parseCheckId(val) {
    if (!val || typeof val !== 'string' || !val.startsWith('pc-')) return '';
    var parts = val.split('-');
    if (parts.length >= 4 && /^[A-Za-z0-9_]{3,64}$/.test(parts[2])) return parts[2];
    return '';
  }

  function inspectHeader(ctx, k, v) {
    if (!k || v == null) return;
    var lk = String(k).toLowerCase();
    var val = String(v).trim();
    if (!val) return;
    if (lk === 'requestid' && val.length >= 12) {
      ctx.reqId = val;
    } else if (lk === 'checkid') {
      var cid = parseCheckId(val);
      if (cid) {
        ctx.cuid = cid;
        ctx.isOb = true;
        state.cuid = cid;
        state.seenOb = true;
      }
    } else if (lk === 'request-code' && /panda/i.test(val)) {
      ctx.isOb = true;
      state.seenOb = true;
    }
  }

  function isAuthRejectedText(txt) {
    if (!txt || typeof txt !== 'string') return false;
    return /"code"\s*:\s*"?0401\d*"?/i.test(txt);
  }

  function postState() {
    if (!state.token && !state.cuid) return;
    var ready = !!(state.verified && state.token && state.cuid);
    var key = state.token + '|' + state.cuid + '|' + (state.verified ? '1' : '0') + '|' + (ready ? '1' : '0');
    if (key === state.sent) return;
    state.sent = key;
    try {
      window.top.postMessage({
        __fs_auth: true,
        token: state.token,
        cuid: state.cuid,
        verified: state.verified,
        ready: ready
      }, '*');
    } catch (_) {}
  }

  function handleVerified(ctx, httpStatus, bodyText) {
    if (!ctx || !ctx.reqId) return;
    if (!ctx.isOb && !isObUrl(ctx.url) && !state.seenOb) return;
    if (httpStatus === 401 || httpStatus === 403 || isAuthRejectedText(bodyText)) {
      if (state.token === ctx.reqId) {
        state.token = '';
        state.verified = false;
      }
      return;
    }
    if (httpStatus >= 200 && httpStatus < 300) {
      state.token = ctx.reqId;
      if (ctx.cuid) state.cuid = ctx.cuid;
      state.verified = true;
      postState();
    }
  }

  extractFromUrl(location.href);

  var origOpen = XMLHttpRequest.prototype.open;
  var origSet = XMLHttpRequest.prototype.setRequestHeader;
  var origSend = XMLHttpRequest.prototype.send;

  XMLHttpRequest.prototype.open = function(m, u) {
    try {
      var urlStr = typeof u === 'string' ? u : String(u || '');
      this.__fsCtx = { url: urlStr, reqId: '', cuid: '', isOb: isObUrl(urlStr) };
      extractFromUrl(urlStr);
    } catch (_) {}
    return origOpen.apply(this, arguments);
  };
  XMLHttpRequest.prototype.setRequestHeader = function(k, v) {
    try {
      if (!this.__fsCtx) this.__fsCtx = { url: '', reqId: '', cuid: '', isOb: false };
      inspectHeader(this.__fsCtx, k, v);
    } catch (_) {}
    return origSet.apply(this, arguments);
  };
  XMLHttpRequest.prototype.send = function() {
    try {
      var xhr = this;
      var ctx = xhr.__fsCtx;
      if (ctx && ctx.reqId && !xhr.__fsBound) {
        xhr.__fsBound = true;
        xhr.addEventListener('load', function() {
          try {
            var txt = '';
            if (!xhr.responseType || xhr.responseType === 'text') {
              txt = typeof xhr.responseText === 'string' ? xhr.responseText.slice(0, 600) : '';
            } else if (xhr.responseType === 'json' && xhr.response) {
              txt = JSON.stringify({ code: xhr.response.code });
            }
            handleVerified(ctx, xhr.status, txt);
          } catch (_) {}
        });
      }
    } catch (_) {}
    return origSend.apply(this, arguments);
  };

  if (window.fetch) {
    var origFetch = window.fetch;
    window.fetch = function(input, init) {
      var urlStr = typeof input === 'string' ? input : ((input && input.url) || '');
      var ctx = { url: urlStr, reqId: '', cuid: '', isOb: isObUrl(urlStr) };
      try {
        extractFromUrl(urlStr);
        var h = (init && init.headers) || (input && input.headers);
        if (h) {
          if (typeof h.forEach === 'function') {
            h.forEach(function(v, k){ inspectHeader(ctx, k, v); });
          } else if (Array.isArray(h)) {
            h.forEach(function(pair){ if (pair && pair.length >= 2) inspectHeader(ctx, pair[0], pair[1]); });
          } else if (typeof h === 'object') {
            Object.keys(h).forEach(function(k){ inspectHeader(ctx, k, h[k]); });
          }
        }
      } catch (_) {}
      var p = origFetch.apply(this, arguments);
      if (ctx.reqId && p && typeof p.then === 'function') {
        p.then(function(resp) {
          try {
            if (!resp) return;
            var status = resp.status;
            if (status === 401 || status === 403) {
              handleVerified(ctx, status, '');
              return;
            }
            resp.clone().text().then(function(txt) {
              handleVerified(ctx, status, (txt || '').slice(0, 600));
            }).catch(function() {
              handleVerified(ctx, status, '');
            });
          } catch (_) {}
        }).catch(function() {});
      }
      return p;
    };
  }

  if (window === window.top) {
    var restoreTimer = null;
    var lastTitle = document.title || '开云体育登录';
    window.addEventListener('message', function(e) {
      if (!e || !e.data || !e.data.__fs_auth) return;
      if (e.data.token) state.token = e.data.token;
      if (e.data.cuid) state.cuid = e.data.cuid;
      if (e.data.verified || e.data.ready) state.verified = true;
      if (!state.token && !state.cuid) return;
      var ready = !!(state.verified && state.token && state.cuid);
      var payload = JSON.stringify({ token: state.token, cuid: state.cuid, ready: ready });
      if (document.title && !document.title.startsWith('__FS_AUTH__:')) {
        lastTitle = document.title;
      }
      document.title = '__FS_AUTH__:' + payload;
      clearTimeout(restoreTimer);
      restoreTimer = setTimeout(function() {
        if (document.title.startsWith('__FS_AUTH__:')) {
          document.title = ready ? '✓ 已同步开云体育会话 · 正在返回盘口' : lastTitle;
        }
      }, 260);
    });
  }
  } catch (_) {}
})();
"#;

#[tauri::command]
async fn open_login_window(
    app: tauri::AppHandle,
    url: String,
    ignore_token: Option<String>,
) -> Result<String, String> {
    let raw = url.trim();
    let target = if raw.is_empty() { DEFAULT_LOGIN_URL } else { raw };
    let parsed: tauri::Url = target.parse().map_err(|_| "登录网址格式无效")?;
    if !matches!(parsed.scheme(), "http" | "https") {
        return Err("仅支持 http / https 网址".into());
    }

    if let Some(existing) = app.get_webview_window("login") {
        let _ = existing.unminimize();
        let _ = existing.show();
        let _ = existing.set_focus();
        return Ok("已切换到登录窗口".into());
    }

    let handle = app.clone();
    let closed = Arc::new(AtomicBool::new(false));
    let ignore_tok = ignore_token
        .map(|s| s.trim().to_string())
        .filter(|s| !s.is_empty());
    WebviewWindowBuilder::new(&app, "login", WebviewUrl::External(parsed))
        .title("赌你妈 · 开云体育登录（进入大厅自动校验并切回盘口）")
        .inner_size(1280.0, 820.0)
        .user_agent(UA)
        .initialization_script_for_all_frames(AUTH_OBSERVER_JS)
        .on_document_title_changed(move |win, title| {
            if let Some(json_str) = title.strip_prefix("__FS_AUTH__:") {
                if let Ok(Value::Object(obj)) = serde_json::from_str::<Value>(json_str) {
                    let token = obj
                        .get("token")
                        .and_then(|v| v.as_str())
                        .unwrap_or("")
                        .trim()
                        .to_string();
                    let cuid = obj
                        .get("cuid")
                        .and_then(|v| v.as_str())
                        .unwrap_or("")
                        .trim()
                        .to_string();
                    let ready = obj
                        .get("ready")
                        .and_then(|v| v.as_bool())
                        .unwrap_or(false);
                    if ready && !token.is_empty() && !cuid.is_empty() {
                        if ignore_tok.as_deref() == Some(token.as_str()) {
                            return;
                        }
                        merge_auth_into_config(&token, &cuid);
                        let _ = handle.emit(
                            "auth-synced",
                            json!({ "token": token, "cuid": cuid }),
                        );
                        if !closed.swap(true, Ordering::SeqCst) {
                            let _ = win.close();
                            if let Some(main_win) = handle.get_webview_window("main") {
                                let _ = main_win.unminimize();
                                let _ = main_win.set_focus();
                            }
                        }
                    } else if !cuid.is_empty() && token.is_empty() {
                        merge_auth_into_config("", &cuid);
                        let _ = handle.emit("auth-synced", json!({ "token": "", "cuid": cuid }));
                    }
                }
            }
        })
        .build()
        .map_err(|e| format!("无法打开登录窗口：{}", e))?;

    Ok("已打开登录窗口".into())
}

#[tauri::command]
async fn close_login_window(app: tauri::AppHandle) {
    if let Some(win) = app.get_webview_window("login") {
        let _ = win.close();
    }
}

// ---------------------------------------------------------------- 请求构造

fn now_ms() -> u128 {
    SystemTime::now()
        .duration_since(UNIX_EPOCH)
        .unwrap()
        .as_millis()
}

fn build_url(kind: u8, mid: &str, cuid: &str, t: u128) -> Result<String, String> {
    let needs_mid = kind >= 3;
    if needs_mid
        && (mid.is_empty() || mid.len() > 20 || !mid.bytes().all(|c| c.is_ascii_digit()))
    {
        return Err("请填写数字赛事编号".into());
    }
    Ok(match kind {
        0 => format!("{HOST}getAllInPlayMatchListPB?t={t}"),
        1 => format!("{HOST}getMatchBaseInfoByOddsPB?cuid={cuid}&t={t}"),
        2 => format!("{HOST}structureMatchBaseInfoByMidsPB?cuid={cuid}&t={t}"),
        3 => format!("{HOST}matchDetail/getMatchDetailPB?mid={mid}&cuid={cuid}&t={t}"),
        4 => format!(
            "{HOST}matchDetail/getMatchOddsInfo1PB?mcid=0&mid={mid}&cuid={cuid}&newUser=0&isMr=&t={t}"
        ),
        _ => return Err("未知类型".into()),
    })
}

/// 解析用户自定义请求头：不再做白名单过滤，任何名称都会透传。
/// 仅做协议层面的安全校验（防止换行注入、非法字符）。
fn parse_headers(text: &str) -> Result<Vec<(String, String)>, String> {
    if text.len() > 16384 {
        return Err("请求头过长（上限 16 KB）".into());
    }
    let mut out: Vec<(String, String)> = Vec::new();
    for (index, line) in text.lines().enumerate() {
        let line = line.trim_end_matches('\r');
        if line.trim().is_empty() || line.trim_start().starts_with('#') {
            continue;
        }
        let err = || format!("第 {} 行无效，应为「名称: 值」", index + 1);
        let (key, value) = line.split_once(':').ok_or_else(err)?;
        let key = key.trim();
        let value = value.trim();
        let token_ok = !key.is_empty()
            && key
                .bytes()
                .all(|c| c.is_ascii_alphanumeric() || b"!#$%&'*+-.^_`|~".contains(&c));
        if !token_ok || value.chars().any(|c| c.is_control()) {
            return Err(err());
        }
        out.retain(|(k, _)| !k.eq_ignore_ascii_case(key));
        out.push((key.to_string(), value.to_string()));
    }
    Ok(out)
}

fn set_header(list: &mut Vec<(String, String)>, key: &str, value: String) {
    list.retain(|(k, _)| !k.eq_ignore_ascii_case(key));
    list.push((key.to_string(), value));
}

fn has_header(list: &[(String, String)], key: &str) -> bool {
    list.iter().any(|(k, _)| k.eq_ignore_ascii_case(key))
}

/// 组装最终请求头：默认头 → 用户头覆盖 → 鉴权头（requestId/checkId）。
fn build_headers(
    token: &str,
    cuid: &str,
    t: u128,
    custom: &str,
) -> Result<Vec<(String, String)>, String> {
    let mut list: Vec<(String, String)> = vec![
        ("Accept".into(), "application/json, text/plain, */*".into()),
        ("Origin".into(), SITE.into()),
        ("Referer".into(), format!("{SITE}/")),
        ("lang".into(), "zh".into()),
        ("request-code".into(), r#"{"panda-bss-source":"2"}"#.into()),
        ("User-Agent".into(), UA.into()),
    ];
    for (k, v) in parse_headers(custom)? {
        set_header(&mut list, &k, v);
    }
    if !token.is_empty() {
        set_header(&mut list, "requestId", token.to_string());
    } else if !has_header(&list, "requestId") {
        return Err("请先登录或填写 Token (requestId)".into());
    }
    let check = format!("pc-{}-{}-{}", uuid::Uuid::new_v4().simple(), cuid, t);
    set_header(&mut list, "checkId", check);
    Ok(list)
}

// ---------------------------------------------------------------- 解压管道

/// Base64 → Gzip → UTF-8 → JSON
fn unpack_data(data: &str) -> Result<(Value, usize), String> {
    let cleaned: String = data.chars().filter(|c| !c.is_whitespace()).collect();
    let raw = STANDARD
        .decode(cleaned.as_bytes())
        .map_err(|_| "Base64 解码失败，data 可能不完整")?;
    if raw.len() < 3 || raw[0] != 0x1f || raw[1] != 0x8b {
        return Err("Base64 解码后未找到 Gzip 文件头".into());
    }
    let mut text = String::new();
    GzDecoder::new(&raw[..])
        .take(MAX_PLAIN + 1)
        .read_to_string(&mut text)
        .map_err(|_| "Gzip 解压失败或结果不是 UTF-8")?;
    if text.len() as u64 > MAX_PLAIN {
        return Err("解压内容超过 16 MiB".into());
    }
    let value = serde_json::from_str(&text).map_err(|_| "解压成功，但内容不是有效 JSON")?;
    Ok((value, text.len()))
}

fn handle_envelope(body: Value, reply: &mut Value) {
    let code = body.get("code").map(|c| match c {
        Value::String(s) => s.clone(),
        other => other.to_string(),
    });
    let Some(code) = code else {
        reply["decoded"] = json!("普通 JSON");
        reply["data"] = body;
        return;
    };
    reply["biz"] = json!({
        "code": code,
        "msg": body.get("msg").cloned().unwrap_or(Value::Null),
        "ts": body.get("ts").cloned().unwrap_or(Value::Null),
    });
    if code != "0000000" {
        reply["error"] = json!(format!(
            "业务错误码 {}{}",
            code,
            match code.as_str() {
                "0401013" => " · 鉴权失败，请重新登录或检查 Token / cuid",
                _ => "",
            }
        ));
        reply["data"] = body;
        return;
    }
    match body.get("data") {
        Some(Value::String(s)) => {
            let s = s.trim();
            if s.starts_with('{') || s.starts_with('[') {
                match serde_json::from_str::<Value>(s) {
                    Ok(v) => {
                        reply["decoded"] = json!("JSON 字符串");
                        reply["data"] = v;
                    }
                    Err(_) => reply["error"] = json!("data 不是完整 JSON"),
                }
            } else {
                match unpack_data(s) {
                    Ok((v, n)) => {
                        reply["decoded"] = json!(format!(
                            "Base64 → Gzip → JSON · 压缩 {} B → 明文 {} B",
                            s.len(),
                            n
                        ));
                        reply["data"] = v;
                    }
                    Err(e) => {
                        reply["error"] = json!(e);
                        reply["data"] = body.clone();
                    }
                }
            }
        }
        Some(Value::Null) | None => reply["error"] = json!("成功响应缺少 data"),
        Some(v) => {
            reply["decoded"] = json!("明文 data");
            reply["data"] = v.clone();
        }
    }
}

// ---------------------------------------------------------------- 发起市场数据请求

fn curl_exe() -> Result<PathBuf, String> {
    Ok(
        PathBuf::from(std::env::var_os("SystemRoot").ok_or("无法定位系统目录")?)
            .join("System32/curl.exe"),
    )
}

fn get(
    kind: u8,
    mid: String,
    token: String,
    cuid: String,
    headers: String,
    list_type: Option<u8>,
    euid: Option<String>,
) -> Result<Value, String> {
    let token = token.trim().to_string();
    let cuid = cuid.trim().to_string();
    if cuid.is_empty() {
        return Err("请先登录或填写用户 ID (cuid)".into());
    }
    if cuid.len() > 64
        || !cuid
            .bytes()
            .all(|c| c.is_ascii_alphanumeric() || c == b'_' || c == b'-')
    {
        return Err("cuid 只能包含字母、数字、- 和 _".into());
    }
    if token.chars().any(|c| c.is_control()) {
        return Err("Token 含有非法字符".into());
    }
    let mid = mid.trim().to_string();
    let t = now_ms();
    let url = build_url(kind, &mid, &cuid, t)?;
    let mut list = build_headers(&token, &cuid, t, &headers)?;

    // 赛事列表接口 (kind == 0) 支持多球种 euid（足球20203/篮球20204/网球20206/乒乓20209/电足190/电篮191/冰球20211/棒球20212/排球20210/斯诺克20207/NFL20213）
    // 及滚球(1) / 今日(3) / 早盘未开赛(4) / 综合全池(100)
    let post_body: Option<Vec<u8>> = if kind == 0 {
        let mtype = match list_type.unwrap_or(1) {
            1 | 3 | 4 | 100 => list_type.unwrap_or(1),
            _ => 1,
        };
        let sport_euid = euid
            .as_deref()
            .map(str::trim)
            .filter(|s| !s.is_empty() && s.len() <= 10 && s.bytes().all(|b| b.is_ascii_digit()))
            .unwrap_or("20203");
        set_header(&mut list, "Content-Type", "application/json".into());
        Some(
            serde_json::to_vec(&json!({
                "cuid": cuid,
                "euid": sport_euid,
                "type": mtype,
                "sort": 1
            }))
            .map_err(|_| "构造请求正文失败")?,
        )
    } else {
        None
    };

    let mut header_file = String::new();
    for (k, v) in &list {
        header_file.push_str(&format!("{}: {}\r\n", k, v));
    }

    let tmp_hdr = std::env::temp_dir().join(format!("fs_hdr_{}.hdr", uuid::Uuid::new_v4().simple()));
    std::fs::write(&tmp_hdr, header_file.as_bytes()).map_err(|_| "写入临时请求头失败")?;
    let _hdr_guard = TempFile(tmp_hdr.clone());
    let hdr_arg = format!("@{}", tmp_hdr.display());

    let mut cmd = Command::new(curl_exe()?);
    cmd.creation_flags(0x08000000).args([
        "-q",
        "-sS",
        "--http1.1",
        "--ssl-no-revoke",
        "--tcp-nodelay",
        "-H",
        &hdr_arg,
    ]);
    if post_body.is_some() {
        cmd.args(["-X", "POST", "--data-binary", "@-"]);
    }
    let mut child = cmd
        .args([
            "--connect-timeout",
            "6",
            "--max-time",
            "18",
            "--max-filesize",
            "16777216",
            "-w",
            "\n%{http_code}",
            &url,
        ])
        .stdin(Stdio::piped())
        .stdout(Stdio::piped())
        .stderr(Stdio::piped())
        .spawn()
        .map_err(|_| "未能启动系统 curl")?;
    if let (Some(mut stdin), Some(body_bytes)) = (child.stdin.take(), post_body) {
        stdin
            .write_all(&body_bytes)
            .map_err(|_| "写入请求正文失败")?;
    }
    let o = child.wait_with_output().map_err(|_| "curl 执行失败")?;
    if !o.status.success() {
        return Err(match o.status.code() {
            Some(6) => "域名解析失败",
            Some(7) => "连接失败",
            Some(28) => "连接超时",
            Some(60) | Some(35) => "TLS 验证失败",
            Some(63) => "响应超过 16 MB",
            _ => "传输失败",
        }
        .into());
    }
    let p = o
        .stdout
        .iter()
        .rposition(|b| *b == b'\n')
        .ok_or("没有 HTTP 状态")?;
    let (raw_body, status) = (&o.stdout[..p], &o.stdout[p + 1..]);
    let body_vec = maybe_gunzip(raw_body);
    let body = body_vec.as_slice();
    let code = String::from_utf8_lossy(status).trim().to_string();
    let shown: Vec<Value> = list
        .iter()
        .map(|(k, v)| {
            let c: Vec<char> = v.chars().collect();
            let masked = if k.eq_ignore_ascii_case("requestId") && c.len() > 10 {
                format!(
                    "{}…{}",
                    c[..6].iter().collect::<String>(),
                    c[c.len() - 4..].iter().collect::<String>()
                )
            } else {
                v.clone()
            };
            json!(format!("{}: {}", k, masked))
        })
        .collect();
    let mut reply = json!({"code": code, "bytes": body.len(), "url": url, "headers": shown});
    if code.starts_with('2') {
        match serde_json::from_slice::<Value>(body) {
            Ok(data) => {
                reply["format"] = json!("JSON");
                handle_envelope(data, &mut reply);
            }
            Err(_) => {
                reply["format"] = json!(if body.is_empty() {
                    "空响应"
                } else if body.starts_with(b"<") {
                    "网页内容"
                } else {
                    "非 JSON，格式待核实"
                })
            }
        }
    }
    Ok(reply)
}

#[tauri::command]
async fn fetch_market(
    kind: u8,
    mid: String,
    token: String,
    cuid: String,
    headers: String,
    list_type: Option<u8>,
    euid: Option<String>,
) -> Result<Value, String> {
    tauri::async_runtime::spawn_blocking(move || get(kind, mid, token, cuid, headers, list_type, euid))
        .await
        .map_err(|_| "请求任务失败")?
}

// ---------------------------------------------------------------- 内置 AI 盘口分析

struct TempFile(PathBuf);
impl Drop for TempFile {
    fn drop(&mut self) {
        let _ = std::fs::remove_file(&self.0);
    }
}

fn run_ai_request(
    ai_url: String,
    ai_key: String,
    ai_model: String,
    messages: Value,
) -> Result<Value, String> {
    let url = ai_url.trim();
    if url.is_empty() || (!url.starts_with("http://") && !url.starts_with("https://")) {
        return Err("请先在 AI 设置中填写有效的接口地址（http/https）".into());
    }
    let model = ai_model.trim();
    if model.is_empty() {
        return Err("请先填写模型名称（如 deepseek-chat / gpt-4o-mini）".into());
    }
    let key = ai_key.trim();
    let is_reasoner = model.to_lowercase().contains("reasoner")
        || model.starts_with("o1")
        || model.starts_with("o3");
    let payload = if is_reasoner {
        json!({
            "model": model,
            "messages": messages
        })
    } else {
        json!({
            "model": model,
            "messages": messages,
            "temperature": 0.35
        })
    };
    let body_bytes = serde_json::to_vec(&payload).map_err(|_| "构造 AI 请求失败")?;

    let tmp_path = std::env::temp_dir().join(format!(
        "fs_ai_{}.hdr",
        uuid::Uuid::new_v4().simple()
    ));
    let mut hdr = String::from("Content-Type: application/json\r\nAccept: application/json\r\n");
    if !key.is_empty() {
        if key.chars().any(|c| c.is_control()) {
            return Err("AI Key 包含非法字符".into());
        }
        hdr.push_str(&format!("Authorization: Bearer {}\r\n", key));
    }
    std::fs::write(&tmp_path, hdr.as_bytes()).map_err(|_| "写入临时请求头失败")?;
    let _guard = TempFile(tmp_path.clone());

    let hdr_arg = format!("@{}", tmp_path.display());
    let mut child = Command::new(curl_exe()?)
        .creation_flags(0x08000000)
        .args([
            "-q",
            "-sS",
            "--http1.1",
            "--ssl-no-revoke",
            "-X",
            "POST",
            "-H",
            &hdr_arg,
            "--data-binary",
            "@-",
            "--connect-timeout",
            "10",
            "--max-time",
            "150",
            "-w",
            "\n%{http_code}",
            url,
        ])
        .stdin(Stdio::piped())
        .stdout(Stdio::piped())
        .stderr(Stdio::piped())
        .spawn()
        .map_err(|_| "未能启动系统 curl")?;

    if let Some(mut stdin) = child.stdin.take() {
        stdin
            .write_all(&body_bytes)
            .map_err(|_| "写入 AI 请求正文失败")?;
    }
    let o = child.wait_with_output().map_err(|_| "AI 请求执行失败")?;
    if !o.status.success() {
        return Err(match o.status.code() {
            Some(6) => "AI 接口域名解析失败",
            Some(7) => "无法连接到 AI 接口（如用本地 Ollama 请确认已启动）",
            Some(28) => "AI 响应超时（150秒）",
            Some(60) | Some(35) => "AI 接口 TLS 验证失败",
            _ => "AI 网络传输失败",
        }
        .into());
    }
    let p = o
        .stdout
        .iter()
        .rposition(|b| *b == b'\n')
        .ok_or("AI 响应缺少 HTTP 状态")?;
    let (raw_body, status) = (&o.stdout[..p], &o.stdout[p + 1..]);
    let body_vec = maybe_gunzip(raw_body);
    let body = body_vec.as_slice();
    let code = String::from_utf8_lossy(status).trim().to_string();
    let parsed: Value = serde_json::from_slice(body).unwrap_or_else(|_| {
        json!({ "raw": String::from_utf8_lossy(body).chars().take(400).collect::<String>() })
    });

    if !code.starts_with('2') {
        let msg = parsed
            .pointer("/error/message")
            .and_then(|v| v.as_str())
            .or_else(|| parsed.get("message").and_then(|v| v.as_str()))
            .or_else(|| parsed.get("raw").and_then(|v| v.as_str()))
            .unwrap_or("接口返回错误");
        return Err(format!("AI 接口 HTTP {}：{}", code, msg));
    }

    let content = parsed
        .pointer("/choices/0/message/content")
        .and_then(|v| v.as_str())
        .or_else(|| parsed.pointer("/message/content").and_then(|v| v.as_str()))
        .ok_or("AI 响应格式无法识别（缺少 choices[0].message.content）")?;
    let reasoning = parsed
        .pointer("/choices/0/message/reasoning_content")
        .and_then(|v| v.as_str())
        .unwrap_or("");

    Ok(json!({
        "content": content,
        "reasoning": reasoning,
        "model": parsed.get("model").cloned().unwrap_or_else(|| json!(model)),
        "usage": parsed.get("usage").cloned().unwrap_or(Value::Null),
    }))
}

#[tauri::command]
async fn ai_analyze(
    ai_url: String,
    ai_key: String,
    ai_model: String,
    messages: Value,
) -> Result<Value, String> {
    tauri::async_runtime::spawn_blocking(move || run_ai_request(ai_url, ai_key, ai_model, messages))
        .await
        .map_err(|_| "AI 任务执行失败")?
}

// ---------------------------------------------------------------- 懂球帝公开数据接口

fn percent_encode(s: &str) -> String {
    let mut out = String::with_capacity(s.len() * 3);
    for b in s.as_bytes() {
        match b {
            b'A'..=b'Z' | b'a'..=b'z' | b'0'..=b'9' | b'-' | b'_' | b'.' | b'~' => {
                out.push(*b as char);
            }
            _ => out.push_str(&format!("%{:02X}", b)),
        }
    }
    out
}

static HTTP_CACHE: OnceLock<Mutex<HashMap<String, (Instant, String)>>> = OnceLock::new();

fn http_cache() -> &'static Mutex<HashMap<String, (Instant, String)>> {
    HTTP_CACHE.get_or_init(|| Mutex::new(HashMap::new()))
}

fn beijing_today_iso() -> String {
    let secs = SystemTime::now()
        .duration_since(UNIX_EPOCH)
        .map(|d| d.as_secs())
        .unwrap_or(0)
        + 8 * 3600;
    let z = (secs / 86400) as i64 + 719468;
    let era = if z >= 0 { z } else { z - 146096 } / 146097;
    let doe = (z - era * 146097) as u64;
    let yoe = (doe - doe / 1460 + doe / 36524 - doe / 146096) / 365;
    let y = yoe as i64 + era * 400;
    let doy = doe - (365 * yoe + yoe / 4 - yoe / 100);
    let mp = (5 * doy + 2) / 153;
    let d = doy - (153 * mp + 2) / 5 + 1;
    let m = if mp < 10 { mp + 3 } else { mp - 9 };
    let y = if m <= 2 { y + 1 } else { y };
    format!("{:04}-{:02}-{:02}", y, m, d)
}

static CUTOUT_INFLIGHT: AtomicUsize = AtomicUsize::new(0);
static TSDB_GATE: OnceLock<Mutex<(Option<Instant>, Option<Instant>)>> = OnceLock::new();
static TEAM_STAR_CACHE: OnceLock<Mutex<HashMap<String, (Instant, Value)>>> = OnceLock::new();

fn tsdb_gate() -> &'static Mutex<(Option<Instant>, Option<Instant>)> {
    TSDB_GATE.get_or_init(|| Mutex::new((None, None)))
}

fn team_star_cache() -> &'static Mutex<HashMap<String, (Instant, Value)>> {
    TEAM_STAR_CACHE.get_or_init(|| Mutex::new(HashMap::new()))
}

fn parse_wan_value(s: &str) -> f64 {
    let t = s.trim();
    if t.is_empty() {
        return 0.0;
    }
    let num_part: String = t
        .chars()
        .take_while(|c| c.is_ascii_digit() || *c == '.')
        .collect();
    let v: f64 = num_part.parse().unwrap_or(0.0);
    if t.contains('亿') {
        v * 10000.0
    } else if t.contains('万') {
        v
    } else {
        v
    }
}

fn normalize_player_ascii(raw: &str) -> String {
    let mut out = String::with_capacity(raw.len() + 4);
    for c in raw.trim().chars() {
        match c {
            'á' | 'à' | 'â' | 'ä' | 'ã' | 'å' | 'ă' | 'ą' => out.push('a'),
            'Á' | 'À' | 'Â' | 'Ä' | 'Ã' | 'Å' | 'Ă' | 'Ą' => out.push('A'),
            'æ' => out.push_str("ae"),
            'Æ' => out.push_str("AE"),
            'é' | 'è' | 'ê' | 'ë' | 'ě' | 'ę' => out.push('e'),
            'É' | 'È' | 'Ê' | 'Ë' | 'Ě' | 'Ę' => out.push('E'),
            'í' | 'ì' | 'î' | 'ï' | 'ı' => out.push('i'),
            'Í' | 'Ì' | 'Î' | 'Ï' | 'İ' => out.push('I'),
            'ó' | 'ò' | 'ô' | 'ö' | 'õ' | 'ø' | 'ő' => out.push('o'),
            'Ó' | 'Ò' | 'Ô' | 'Ö' | 'Õ' | 'Ø' | 'Ő' => out.push('O'),
            'ú' | 'ù' | 'û' | 'ü' | 'ů' | 'ű' => out.push('u'),
            'Ú' | 'Ù' | 'Û' | 'Ü' | 'Ů' | 'Ű' => out.push('U'),
            'ñ' | 'ń' | 'ň' => out.push('n'),
            'Ñ' | 'Ń' | 'Ň' => out.push('N'),
            'ç' | 'ć' | 'č' => out.push('c'),
            'Ç' | 'Ć' | 'Č' => out.push('C'),
            'š' | 'ş' | 'ș' | 'ś' => out.push('s'),
            'Š' | 'Ş' | 'Ș' | 'Ś' => out.push('S'),
            'ß' => out.push_str("ss"),
            'ž' | 'ź' | 'ż' => out.push('z'),
            'Ž' | 'Ź' | 'Ż' => out.push('Z'),
            'ł' => out.push('l'),
            'Ł' => out.push('L'),
            'đ' | 'ð' | 'ď' => out.push('d'),
            'Đ' | 'Ð' | 'Ď' => out.push('D'),
            'ř' => out.push('r'),
            'Ř' => out.push('R'),
            'ğ' => out.push('g'),
            'Ğ' => out.push('G'),
            'ť' | 'ț' => out.push('t'),
            'Ť' | 'Ț' => out.push('T'),
            'ý' | 'ÿ' => out.push('y'),
            'Ý' => out.push('Y'),
            _ => out.push(c),
        }
    }
    out.split_whitespace().collect::<Vec<_>>().join(" ")
}

fn detect_img_mime(bytes: &[u8]) -> Option<&'static str> {
    if bytes.len() < 12 {
        return None;
    }
    if bytes.starts_with(&[0x89, b'P', b'N', b'G', 0x0D, 0x0A, 0x1A, 0x0A]) {
        Some("image/png")
    } else if bytes.starts_with(b"RIFF") && &bytes[8..12] == b"WEBP" {
        Some("image/webp")
    } else if bytes.starts_with(&[0xFF, 0xD8, 0xFF]) {
        Some("image/jpeg")
    } else {
        None
    }
}

fn score_tsdb_candidate(p: &Value, query_norm: &str) -> i32 {
    let sport = p.get("strSport").and_then(|s| s.as_str()).unwrap_or("");
    if sport != "Soccer" {
        return -1000;
    }
    let has_cut = p
        .get("strCutout")
        .and_then(|s| s.as_str())
        .map(|s| !s.trim().is_empty())
        .unwrap_or(false);
    let has_ren = p
        .get("strRender")
        .and_then(|s| s.as_str())
        .map(|s| !s.trim().is_empty())
        .unwrap_or(false);
    let mut score = if has_cut {
        120
    } else if has_ren {
        80
    } else {
        0
    };
    let pname = normalize_player_ascii(p.get("strPlayer").and_then(|s| s.as_str()).unwrap_or(""))
        .to_lowercase();
    let q = query_norm.to_lowercase();
    if pname.is_empty() || q.is_empty() {
        return score - 500;
    }
    if pname == q {
        score += 200;
    } else {
        let p_toks: Vec<&str> = pname.split_whitespace().collect();
        let q_toks: Vec<&str> = q.split_whitespace().collect();
        if q_toks.len() == 1 {
            // Single-name mononym (e.g. "Pedri", "Rodri", "Gavi"): require whole-token equality so "Pedri" never matches "Pedrinho"
            if p_toks.iter().any(|t| *t == q_toks[0]) {
                score += 140;
            } else {
                return -500;
            }
        } else {
            let shared = q_toks
                .iter()
                .filter(|qt| p_toks.iter().any(|pt| pt == *qt))
                .count();
            if shared == q_toks.len() {
                score += 170;
            } else if shared >= 2 {
                score += 120;
            } else if shared == 1 {
                // At least last name matches exactly
                let last_match = q_toks.last() == p_toks.last();
                if last_match {
                    score += 75;
                } else {
                    score -= 60;
                }
            } else {
                return -500;
            }
        }
    }
    score
}

struct InflightGuard;
impl Drop for InflightGuard {
    fn drop(&mut self) {
        CUTOUT_INFLIGHT.fetch_sub(1, Ordering::SeqCst);
    }
}

static DQD_NET_MODE: AtomicUsize = AtomicUsize::new(0); // 0=Direct(--noproxy *), 1=WinSystemProxy, 2=EnvProxy

fn read_windows_system_proxy() -> Option<String> {
    let en = Command::new("reg")
        .creation_flags(0x08000000)
        .args([
            "query",
            r"HKCU\Software\Microsoft\Windows\CurrentVersion\Internet Settings",
            "/v",
            "ProxyEnable",
        ])
        .stdout(Stdio::piped())
        .stderr(Stdio::null())
        .output()
        .ok()?;
    let en_txt = String::from_utf8_lossy(&en.stdout);
    if !en_txt.contains("0x1") {
        return None;
    }
    let srv = Command::new("reg")
        .creation_flags(0x08000000)
        .args([
            "query",
            r"HKCU\Software\Microsoft\Windows\CurrentVersion\Internet Settings",
            "/v",
            "ProxyServer",
        ])
        .stdout(Stdio::piped())
        .stderr(Stdio::null())
        .output()
        .ok()?;
    let srv_txt = String::from_utf8_lossy(&srv.stdout);
    for line in srv_txt.lines() {
        if let Some(pos) = line.find("REG_SZ") {
            let raw = line[pos + 6..].trim();
            if raw.is_empty() {
                continue;
            }
            // Handle "http=127.0.0.1:7897;https=127.0.0.1:7897" or plain "127.0.0.1:7897"
            let picked = if raw.contains('=') {
                raw.split(';')
                    .find_map(|seg| {
                        let s = seg.trim();
                        s.strip_prefix("https=")
                            .or_else(|| s.strip_prefix("http="))
                            .or_else(|| s.strip_prefix("socks="))
                    })
                    .unwrap_or(raw)
            } else {
                raw
            };
            let clean = picked.trim();
            if clean.is_empty() {
                continue;
            }
            if clean.contains("://") {
                return Some(clean.to_string());
            }
            return Some(format!("http://{clean}"));
        }
    }
    None
}

fn describe_curl_failure(code: Option<i32>, stderr: &[u8], route_lbl: &str) -> String {
    let raw_err = String::from_utf8_lossy(stderr)
        .lines()
        .find(|l| !l.trim().is_empty())
        .unwrap_or("")
        .trim()
        .to_string();
    let short_err: String = raw_err.chars().take(90).collect();
    let reason = match code {
        Some(6) => "域名解析失败 (DNS 异常，可检查 Clash/UU 虚拟网卡或 DNS)",
        Some(7) => "目标连接被拒绝 (可能残留无效代理端口或防火墙拦截)",
        Some(28) => "接口连接超时 (网络拥堵或代理节点拦截了懂球帝)",
        Some(35) => "TLS 握手失败 (常见于 Clash TUN / 杀毒软件 HTTPS 扫描冲突)",
        Some(52) => "服务器未返回数据 (可能被风控或代理断开)",
        Some(56) => "网络接收中断 (代理或防火墙重置了连接)",
        Some(60) | Some(77) => "SSL 证书校验失败 (请检查系统日期时间，或关闭杀毒软件 HTTPS 扫描)",
        _ => "懂球帝接口连接失败或超时",
    };
    if short_err.is_empty() {
        format!("{reason} [{route_lbl} · code={}]", code.unwrap_or(-1))
    } else {
        format!("{reason} [{route_lbl} · code={} · {short_err}]", code.unwrap_or(-1))
    }
}

fn maybe_gunzip(raw: &[u8]) -> Vec<u8> {
    const MAX_DECOMPRESSED: u64 = 64 * 1024 * 1024;
    if raw.len() >= 2 && raw[0] == 0x1f && raw[1] == 0x8b {
        let mut out = Vec::new();
        if GzDecoder::new(raw)
            .take(MAX_DECOMPRESSED)
            .read_to_end(&mut out)
            .is_ok()
            && !out.is_empty()
        {
            return out;
        }
    }
    raw.to_vec()
}

fn dqd_fetch_bytes_route(
    url: &str,
    connect_secs: &str,
    max_secs: &str,
    mode: usize,
    sys_proxy: Option<&str>,
) -> Result<(Vec<u8>, u16), String> {
    let mut cmd = Command::new(curl_exe()?);
    cmd.creation_flags(0x08000000);
    let route_lbl = match mode {
        0 => {
            for k in ["HTTP_PROXY", "HTTPS_PROXY", "ALL_PROXY", "http_proxy", "https_proxy", "all_proxy"] {
                cmd.env_remove(k);
            }
            cmd.args(["--noproxy", "*"]);
            "直连"
        }
        1 => {
            for k in ["HTTP_PROXY", "HTTPS_PROXY", "ALL_PROXY", "http_proxy", "https_proxy", "all_proxy"] {
                cmd.env_remove(k);
            }
            let Some(px) = sys_proxy else {
                return Err("未启用 Windows 系统代理".into());
            };
            cmd.args(["-x", px]);
            "系统代理"
        }
        _ => "环境代理",
    };
    let o = cmd
        .args([
            "-q",
            "-sS",
            "--http1.1",
            "--ssl-no-revoke",
            "--tcp-nodelay",
            "-H",
            "Accept-Encoding: gzip",
            "-L",
            "-A",
            UA,
            "-e",
            "https://www.dongqiudi.com/",
            "--connect-timeout",
            connect_secs,
            "--max-time",
            max_secs,
            "--max-filesize",
            "8388608",
            "-w",
            "\n%{http_code}",
            url,
        ])
        .output()
        .map_err(|e| format!("未能启动系统 curl.exe: {e}"))?;
    if !o.status.success() {
        return Err(describe_curl_failure(o.status.code(), &o.stderr, route_lbl));
    }
    let p = o
        .stdout
        .iter()
        .rposition(|b| *b == b'\n')
        .ok_or("缺少 HTTP 状态")?;
    let (raw_body, status) = (&o.stdout[..p], &o.stdout[p + 1..]);
    let code_str = String::from_utf8_lossy(status).trim().to_string();
    let code: u16 = code_str.parse().unwrap_or(0);
    Ok((maybe_gunzip(raw_body), code))
}

fn dqd_fetch_bytes_timeout(url: &str, connect_secs: &str, max_secs: &str) -> Result<Vec<u8>, String> {
    let preferred = DQD_NET_MODE.load(Ordering::Relaxed).min(2);
    let sys_proxy = read_windows_system_proxy();
    let has_env_proxy = ["HTTP_PROXY", "HTTPS_PROXY", "ALL_PROXY", "http_proxy", "https_proxy", "all_proxy"]
        .iter()
        .any(|k| std::env::var(k).map(|v| !v.trim().is_empty()).unwrap_or(false));

    let mut routes: Vec<usize> = vec![preferred];
    for m in [0usize, 1, 2] {
        if m == preferred {
            continue;
        }
        if m == 1 && sys_proxy.is_none() {
            continue;
        }
        if m == 2 && !has_env_proxy {
            continue;
        }
        routes.push(m);
    }

    let mut last_err = String::from("懂球帝接口连接失败或超时");
    for (idx, mode) in routes.into_iter().enumerate() {
        let tries = if idx == 0 { 2 } else { 1 };
        for attempt in 0..tries {
            match dqd_fetch_bytes_route(url, connect_secs, max_secs, mode, sys_proxy.as_deref()) {
                Ok((bytes, code)) if (200..300).contains(&code) => {
                    if mode != preferred {
                        DQD_NET_MODE.store(mode, Ordering::Relaxed);
                    }
                    return Ok(bytes);
                }
                Ok((_, code)) => {
                    last_err = format!("懂球帝返回 HTTP {}", code);
                    if code < 500 && code != 429 && code != 403 {
                        return Err(last_err);
                    }
                }
                Err(e) => {
                    last_err = e;
                }
            }
            if attempt == 0 && tries > 1 {
                std::thread::sleep(Duration::from_millis(200));
            }
        }
    }
    Err(last_err)
}

fn dqd_fetch_raw_timeout(url: &str, connect_secs: &str, max_secs: &str) -> Result<String, String> {
    let bytes = dqd_fetch_bytes_timeout(url, connect_secs, max_secs)?;
    Ok(String::from_utf8_lossy(&bytes).into_owned())
}

fn cutout_cache_dir() -> Option<PathBuf> {
    let base = std::env::var_os("LOCALAPPDATA")
        .map(PathBuf::from)
        .or_else(|| std::env::current_exe().ok().and_then(|p| p.parent().map(|d| d.to_path_buf())))?;
    let dir = base.join("com.footballstudio.desktop").join("cutouts");
    let _ = std::fs::create_dir_all(&dir);
    Some(dir)
}

fn cutout_cache_path(pid: &str) -> Option<PathBuf> {
    Some(cutout_cache_dir()?.join(format!("{}_hd.png", pid)))
}

fn dqd_fetch_raw(url: &str) -> Result<String, String> {
    dqd_fetch_raw_timeout(url, "7", "16")
}

#[tauri::command]
async fn diagnose_network() -> Result<Value, String> {
    tauri::async_runtime::spawn_blocking(move || {
        let curl_path = curl_exe().ok().map(|p| p.to_string_lossy().to_string()).unwrap_or_default();
        let curl_ver = Command::new(curl_exe().unwrap_or_else(|_| PathBuf::from("curl.exe")))
            .creation_flags(0x08000000)
            .arg("--version")
            .output()
            .ok()
            .map(|o| String::from_utf8_lossy(&o.stdout).lines().next().unwrap_or("").trim().to_string())
            .unwrap_or_else(|| "无法读取 curl 版本".to_string());

        let sys_proxy = read_windows_system_proxy();
        let env_proxies: Vec<String> = ["HTTP_PROXY", "HTTPS_PROXY", "ALL_PROXY", "http_proxy", "https_proxy", "all_proxy"]
            .iter()
            .filter_map(|k| std::env::var(k).ok().filter(|v| !v.trim().is_empty()).map(|v| format!("{k}={v}")))
            .collect();

        let test_url = "https://api.dongqiudi.com/data/tab/new/important?init=1";
        let mut checks = Vec::new();
        let mut winner: Option<usize> = None;

        for (mode, name) in [(0usize, "纯净直连（绕过代理）"), (1, "Windows 系统代理"), (2, "环境变量代理")] {
            if mode == 1 && sys_proxy.is_none() {
                checks.push(json!({ "mode": mode, "name": name, "ok": false, "skipped": true, "detail": "系统未开启代理" }));
                continue;
            }
            if mode == 2 && env_proxies.is_empty() {
                checks.push(json!({ "mode": mode, "name": name, "ok": false, "skipped": true, "detail": "未设置代理环境变量" }));
                continue;
            }
            let t0 = Instant::now();
            match dqd_fetch_bytes_route(test_url, "6", "12", mode, sys_proxy.as_deref()) {
                Ok((bytes, code)) if (200..300).contains(&code) => {
                    let ms = t0.elapsed().as_millis() as u64;
                    if winner.is_none() {
                        winner = Some(mode);
                    }
                    checks.push(json!({ "mode": mode, "name": name, "ok": true, "ms": ms, "detail": format!("HTTP {code} · {} KB · {ms}ms", bytes.len() / 1024) }));
                }
                Ok((_, code)) => {
                    checks.push(json!({ "mode": mode, "name": name, "ok": false, "detail": format!("懂球帝返回 HTTP {code}") }));
                }
                Err(e) => {
                    checks.push(json!({ "mode": mode, "name": name, "ok": false, "detail": e }));
                }
            }
        }

        if let Some(w) = winner {
            DQD_NET_MODE.store(w, Ordering::Relaxed);
        }

        Ok(json!({
            "curlPath": curl_path,
            "curlVersion": curl_ver,
            "sysProxy": sys_proxy.unwrap_or_default(),
            "envProxies": env_proxies,
            "activeMode": DQD_NET_MODE.load(Ordering::Relaxed),
            "healed": winner.is_some(),
            "checks": checks
        }))
    })
    .await
    .map_err(|_| "网络诊断任务中断".to_string())?
}

#[tauri::command]
fn set_network_mode(mode: usize) -> Value {
    let m = mode.min(2);
    DQD_NET_MODE.store(m, Ordering::Relaxed);
    json!({ "activeMode": m })
}

fn dqd_fetch_cached(url: &str, ttl_secs: u64) -> Result<String, String> {
    if ttl_secs > 0 {
        if let Ok(guard) = http_cache().lock() {
            if let Some((ts, body)) = guard.get(url) {
                if ts.elapsed() < Duration::from_secs(ttl_secs) {
                    return Ok(body.clone());
                }
            }
        }
    }
    let body = dqd_fetch_raw(url)?;
    if ttl_secs > 0 {
        if let Ok(mut guard) = http_cache().lock() {
            if guard.len() >= 160 {
                guard.retain(|_, (ts, _)| ts.elapsed() < Duration::from_secs(600));
                if guard.len() >= 160 {
                    guard.clear();
                }
            }
            guard.insert(url.to_string(), (Instant::now(), body.clone()));
        }
    }
    Ok(body)
}

#[tauri::command]
async fn dqd_search(keyword: String) -> Result<Value, String> {
    let kw = keyword.trim().to_string();
    if kw.is_empty() || kw.len() > 80 {
        return Err("请输入 1-80 字符的搜索关键词".into());
    }
    tauri::async_runtime::spawn_blocking(move || {
        let url = format!(
            "https://api.dongqiudi.com/search?keywords={}&type=all",
            percent_encode(&kw)
        );
        let text = dqd_fetch_raw(&url)?;
        serde_json::from_str::<Value>(&text).map_err(|_| "懂球帝搜索返回非 JSON".into())
    })
    .await
    .map_err(|_| "搜索任务失败")?
}

#[tauri::command]
async fn dqd_matches(date: String) -> Result<Value, String> {
    let d = date.trim().to_string();
    if !d.is_empty()
        && (d.len() != 10 || !d.bytes().all(|c| c.is_ascii_digit() || c == b'-'))
    {
        return Err("日期格式应为 YYYY-MM-DD".into());
    }
    tauri::async_runtime::spawn_blocking(move || {
        let url = if d.is_empty() {
            "https://api.dongqiudi.com/data/tab/new/important?init=1".to_string()
        } else {
            format!(
                "https://api.dongqiudi.com/data/tab/new/important?start={}%2000:00:00&init=1",
                d
            )
        };
        let text = dqd_fetch_cached(&url, 45)?;
        serde_json::from_str::<Value>(&text).map_err(|_| "懂球帝赛程返回非 JSON".into())
    })
    .await
    .map_err(|_| "赛程任务失败")?
}

#[tauri::command]
async fn dqd_detail(kind: String, id: String) -> Result<Value, String> {
    let id = id.trim().to_string();
    if id.is_empty() || id.len() > 20 || !id.bytes().all(|c| c.is_ascii_digit()) {
        return Err("无效的懂球帝 ID".into());
    }
    let url = match kind.as_str() {
        "team" => format!("https://www.dongqiudi.com/team/{}.html", id),
        "player" => format!("https://www.dongqiudi.com/player/{}.html", id),
        "match" => format!("https://www.dongqiudi.com/liveDetail/{}", id),
        _ => return Err("未知的详情类型".into()),
    };
    let ttl = if kind == "match" { 20 } else { 600 };
    tauri::async_runtime::spawn_blocking(move || {
        let html = dqd_fetch_cached(&url, ttl)?;
        Ok(json!({ "url": url, "html": html }))
    })
    .await
    .map_err(|_| "详情拉取失败")?
}

#[tauri::command]
async fn dqd_league(cid: String, tab: String) -> Result<Value, String> {
    let cid = cid.trim().to_string();
    if cid.is_empty() || cid.len() > 10 || !cid.bytes().all(|c| c.is_ascii_digit()) {
        return Err("无效的联赛 ID".into());
    }
    let tab = match tab.as_str() {
        "standings" | "person" | "team" | "schedule" => tab,
        _ => "standings".to_string(),
    };
    let url = format!("https://www.dongqiudi.com/data?cid={}&tab={}", cid, tab);
    tauri::async_runtime::spawn_blocking(move || {
        let html = dqd_fetch_cached(&url, 240)?;
        Ok(json!({ "url": url, "html": html }))
    })
    .await
    .map_err(|_| "联赛数据拉取失败")?
}

#[tauri::command]
async fn dqd_news(tab: String, next_url: Option<String>) -> Result<Value, String> {
    let url = if let Some(u) = next_url.filter(|s| !s.trim().is_empty()) {
        let u = u.trim().to_string();
        if !u.starts_with("https://api.dongqiudi.com/app/tabs/web/")
            && !u.starts_with("https://www.dongqiudi.com/api/app/tabs/web/")
        {
            return Err("非法的新闻分页地址".into());
        }
        u
    } else {
        let t = tab.trim().to_string();
        if t.is_empty() || t.len() > 6 || !t.bytes().all(|c| c.is_ascii_digit()) {
            return Err("无效的新闻频道 ID".into());
        }
        format!("https://api.dongqiudi.com/app/tabs/web/{}.json", t)
    };
    tauri::async_runtime::spawn_blocking(move || {
        let text = dqd_fetch_cached(&url, 180)?;
        serde_json::from_str::<Value>(&text).map_err(|_| "懂球帝新闻返回非 JSON".into())
    })
    .await
    .map_err(|_| "新闻拉取失败")?
}

#[tauri::command]
async fn dqd_article(id: String) -> Result<Value, String> {
    let id = id.trim().to_string();
    if id.is_empty() || id.len() > 20 || !id.bytes().all(|c| c.is_ascii_digit()) {
        return Err("无效的文章 ID".into());
    }
    let url = format!("https://www.dongqiudi.com/articles/{}.html", id);
    tauri::async_runtime::spawn_blocking(move || {
        let html = dqd_fetch_cached(&url, 600)?;
        Ok(json!({ "url": url, "html": html }))
    })
    .await
    .map_err(|_| "文章详情拉取失败")?
}

#[tauri::command]
async fn dqd_team_members(id: String) -> Result<Value, String> {
    let id = id.trim().to_string();
    if id.is_empty() || id.len() > 20 || !id.bytes().all(|c| c.is_ascii_digit()) {
        return Err("无效的球队 ID".into());
    }
    tauri::async_runtime::spawn_blocking(move || {
        // Primary: sport-data v1 endpoint includes per-player market value (身价), age, assists, GK saves & captain flags
        let rich_url = format!(
            "https://sport-data.dongqiudi.com/soccer/biz/dqd/v1/team/member/{}",
            id
        );
        if let Ok(text) = dqd_fetch_cached(&rich_url, 600) {
            if let Ok(v) = serde_json::from_str::<Value>(&text) {
                if v.pointer("/data/list")
                    .and_then(|x| x.as_array())
                    .map(|a| !a.is_empty())
                    .unwrap_or(false)
                {
                    return Ok(v);
                }
            }
        }
        // Fallback: legacy api v1 endpoint
        let url = format!("https://api.dongqiudi.com/data/v1/team/members/{}", id);
        let text = dqd_fetch_cached(&url, 600)?;
        serde_json::from_str::<Value>(&text).map_err(|_| "球队阵容返回非 JSON".into())
    })
    .await
    .map_err(|_| "球队阵容拉取失败")?
}

#[tauri::command]
async fn dqd_team_detail(id: String) -> Result<Value, String> {
    let id = id.trim().to_string();
    if id.is_empty() || id.len() > 20 || !id.bytes().all(|c| c.is_ascii_digit()) {
        return Err("无效的球队 ID".into());
    }
    let url = format!("https://api.dongqiudi.com/data/v1/detail/team/{}", id);
    tauri::async_runtime::spawn_blocking(move || {
        let text = dqd_fetch_cached(&url, 1800)?;
        serde_json::from_str::<Value>(&text).map_err(|_| "球队荣誉资料返回非 JSON".into())
    })
    .await
    .map_err(|_| "球队荣誉资料拉取失败")?
}

#[tauri::command]
async fn dqd_replay(url: String) -> Result<String,String> {
    let u: tauri::Url=url.parse().map_err(|_|"无效片源")?;
    let host=u.host_str().unwrap_or("");
    if u.scheme()!="https" || u.port().is_some() || !u.username().is_empty() || u.password().is_some()
        || ![".qunliao.info",".dongqiudi.com",".dongqiudi.net",".dongqiudi.cn"].iter().any(|s|host.ends_with(*s)) {
        return Err("请使用原始片源".into());
    }
    tauri::async_runtime::spawn_blocking(move || {
        let out=Command::new(curl_exe()?).creation_flags(0x08000000)
            .args(["-q","-fsS","-g","--ssl-no-revoke","--max-time","12","--max-filesize","33554432","-A",UA,"-e","https://www.dongqiudi.com/",u.as_str()])
            .output().map_err(|_|"片段请求失败")?;
        let b=out.stdout;
        if !out.status.success()||b.len()<12||b.len()>33554432{return Err("片段不可用".to_string())}
        let mime=if b.starts_with(b"GIF8"){"image/gif"}else if &b[4..8]==b"ftyp"{"video/mp4"}
            else if &b[8..12]==b"WEBP" && b.windows(4).any(|w|w==b"ANIM"){"image/webp"}
            else{return Err("不是动态媒体".into())};
        Ok(format!("data:{};base64,{}",mime,STANDARD.encode(&b)))
    }).await.map_err(|_|"片段加载失败")?
}

#[tauri::command]
async fn dqd_fans(id: String, tab: u8) -> Result<Value, String> {
    if !(1..=3).contains(&tab) || id.is_empty() || !id.bytes().all(|b| b.is_ascii_digit()) {
        return Err("评分参数错误".into());
    }
    let raw = id.parse::<u64>().map_err(|_| "无效比赛 ID")?;
    let mid = if raw >= 50_000_000 { raw - 50_000_000 } else { raw };
    let url = format!("https://api.dongqiudi.com/v3/archive/app/playerscore/getlist?match_id={mid}&tab_id={tab}&sport_type=soccer");
    tauri::async_runtime::spawn_blocking(move || {
        let body = dqd_fetch_cached(&url, 60)?;
        let value: Value = serde_json::from_str(&body).map_err(|_| "评分格式错误")?;
        if value["code"] != 0 || !value["data"]["list"].is_array() {
            return Err("暂无球迷评分".to_string());
        }
        Ok(value["data"]["list"].clone())
    }).await.map_err(|_| "评分加载失败")?
}

struct DqdCommentUser {
    name: String,
    avatar: String,
    bio: String,
    is_ad: bool,
    is_owner: bool,
    name_color: String,
    pendants: Vec<Value>,
}

fn dqd_str_id(v: Option<&Value>) -> String {
    v.and_then(|x| {
        x.as_str()
            .map(|s| s.to_string())
            .or_else(|| x.as_i64().map(|n| n.to_string()))
            .or_else(|| x.as_u64().map(|n| n.to_string()))
    })
    .unwrap_or_default()
}

fn dqd_u64(v: Option<&Value>) -> u64 {
    v.and_then(|x| {
        x.as_u64()
            .or_else(|| x.as_i64().filter(|&n| n >= 0).map(|n| n as u64))
            .or_else(|| x.as_str().and_then(|s| s.trim().parse::<u64>().ok()))
    })
    .unwrap_or(0)
}

fn parse_dqd_comment_users(data: &Value) -> HashMap<String, DqdCommentUser> {
    let mut users = HashMap::new();
    let Some(arr) = data.get("user_list").and_then(|v| v.as_array()) else {
        return users;
    };
    for u in arr {
        let uid = dqd_str_id(u.get("id"));
        if uid.is_empty() {
            continue;
        }
        let role = u.get("role").and_then(|v| v.as_str()).unwrap_or("");
        let is_ad = role == "ad_dplus" || uid == "999999998";
        let name = u
            .get("username")
            .and_then(|v| v.as_str())
            .unwrap_or("懂球帝球迷")
            .to_string();
        let avatar = u
            .get("avatar")
            .and_then(|v| v.as_str())
            .unwrap_or("")
            .to_string();
        let bio = u
            .get("identintro")
            .and_then(|v| v.as_str())
            .unwrap_or("")
            .trim()
            .to_string();
        let is_owner = u.get("is_owner").and_then(|v| v.as_bool()).unwrap_or(false)
            || dqd_u64(u.get("is_owner")) > 0;
        let name_color = u
            .get("user_name_color")
            .and_then(|v| v.as_array())
            .and_then(|a| a.first())
            .and_then(|v| v.as_str())
            .unwrap_or("")
            .to_string();
        let mut pendants: Vec<Value> = Vec::new();
        let mut seen_urls: Vec<String> = Vec::new();
        {
            let mut push_p = |url: &str, title: &str| {
                let clean = url.trim();
                if clean.is_empty() || !clean.starts_with("http") || seen_urls.iter().any(|x| x == clean) || pendants.len() >= 3 {
                    return;
                }
                seen_urls.push(clean.to_string());
                pendants.push(json!({ "url": clean, "title": title.trim() }));
            };
            for key in ["newpendant", "pendant"] {
                if let Some(pa) = u.get(key).and_then(|v| v.as_array()) {
                    for p in pa {
                        let pu = p.get("url").and_then(|v| v.as_str()).unwrap_or("");
                        let pt = p.get("title").and_then(|v| v.as_str()).unwrap_or("");
                        push_p(pu, pt);
                    }
                }
            }
        }
        if pendants.is_empty() {
            if let Some(ti) = u.get("team_icon").and_then(|v| v.as_str()) {
                let clean = ti.trim();
                if clean.starts_with("http") {
                    pendants.push(json!({ "url": clean, "title": "" }));
                }
            }
        }
        users.insert(
            uid,
            DqdCommentUser {
                name,
                avatar,
                bio,
                is_ad,
                is_owner,
                name_color,
                pendants,
            },
        );
    }
    users
}

fn parse_dqd_comment_item(
    c: &Value,
    users: &HashMap<String, DqdCommentUser>,
    scores: Option<&serde_json::Map<String, Value>>,
) -> Option<Value> {
    let uid = dqd_str_id(c.get("user_id"));
    let u = users.get(&uid);
    if u.map(|x| x.is_ad).unwrap_or(false) || uid == "999999998" {
        return None;
    }
    let content = c
        .get("content")
        .and_then(|v| v.as_str())
        .unwrap_or("")
        .trim();

    let attachments: Vec<Value> = c
        .get("attachments")
        .and_then(|v| v.as_array())
        .map(|arr| {
            arr.iter()
                .filter_map(|a| {
                    let url = a.get("url").and_then(|v| v.as_str()).unwrap_or("").trim();
                    let thumb = a.get("thumb").and_then(|v| v.as_str()).unwrap_or("").trim();
                    if url.is_empty() && thumb.is_empty() {
                        return None;
                    }
                    let full = if url.is_empty() { thumb } else { url };
                    let preview = if thumb.is_empty() { full } else { thumb };
                    Some(json!({
                        "url": full,
                        "thumb": preview,
                        "width": dqd_u64(a.get("width")),
                        "height": dqd_u64(a.get("height")),
                        "mime": a.get("mime").and_then(|v| v.as_str()).unwrap_or("")
                    }))
                })
                .take(6)
                .collect()
        })
        .unwrap_or_default();

    let audio = c
        .get("audio_info")
        .and_then(|v| v.as_array())
        .and_then(|a| a.first())
        .and_then(|a| {
            let url = a.get("url").and_then(|v| v.as_str()).unwrap_or("").trim();
            if url.is_empty() {
                return None;
            }
            Some(json!({
                "url": url,
                "duration": dqd_u64(a.get("duration")),
                "text": a.get("text").and_then(|v| v.as_str()).unwrap_or("").trim()
            }))
        });

    if content.is_empty() && attachments.is_empty() && audio.is_none() {
        return None;
    }

    let statements: Vec<Value> = c
        .get("comment_statement_list")
        .and_then(|v| v.as_array())
        .map(|arr| {
            arr.iter()
                .filter_map(|s| {
                    let key = s.get("key").and_then(|v| v.as_str()).unwrap_or("").trim();
                    let count = dqd_u64(s.get("count"));
                    if key.is_empty() || count == 0 {
                        return None;
                    }
                    Some(json!({ "key": key, "count": count }))
                })
                .take(6)
                .collect()
        })
        .unwrap_or_default();

    let quote = c.get("quote").and_then(|q| {
        if !q.is_object() {
            return None;
        }
        let qid = dqd_str_id(q.get("id"));
        let quid = dqd_str_id(q.get("user_id"));
        let qname = users
            .get(&quid)
            .map(|x| x.name.as_str())
            .unwrap_or("球迷");
        let qtext = q
            .get("content")
            .and_then(|v| v.as_str())
            .unwrap_or("")
            .trim();
        let qatt = q
            .get("attachments")
            .and_then(|v| v.as_array())
            .map(|a| a.len())
            .unwrap_or(0);
        let qaud = q
            .get("audio_info")
            .and_then(|v| v.as_array())
            .and_then(|a| a.first())
            .and_then(|a| a.get("text"))
            .and_then(|v| v.as_str())
            .unwrap_or("")
            .trim();
        let display = if !qtext.is_empty() {
            qtext.to_string()
        } else if !qaud.is_empty() {
            format!("[语音] {qaud}")
        } else if qatt > 0 {
            "[图片]".to_string()
        } else {
            return None;
        };
        Some(json!({
            "id": qid,
            "user": qname,
            "content": display
        }))
    });

    let star = scores
        .and_then(|m| m.get(&uid))
        .map(|v| dqd_u64(Some(v)))
        .unwrap_or(0);
    let likes = dqd_u64(c.get("up_count").or_else(|| c.get("up")));
    let replies = dqd_u64(c.get("reply_total"));
    let cid = dqd_str_id(c.get("id"));
    let created = c.get("created_at").and_then(|v| v.as_str()).unwrap_or("");
    let iptext = c
        .get("iptext")
        .and_then(|v| v.as_str())
        .unwrap_or("")
        .trim();
    let status = c
        .get("match_status")
        .and_then(|v| v.get("text"))
        .and_then(|v| v.as_str())
        .unwrap_or("");
    let god = dqd_u64(c.get("god_comment")) > 0;

    Some(json!({
        "id": cid,
        "user_id": uid,
        "content": content,
        "likes": likes,
        "replies": replies,
        "time": created,
        "iptext": iptext,
        "status": status,
        "user": u.map(|x| x.name.as_str()).unwrap_or("球迷"),
        "avatar": u.map(|x| x.avatar.as_str()).unwrap_or(""),
        "bio": u.map(|x| x.bio.as_str()).unwrap_or(""),
        "is_owner": u.map(|x| x.is_owner).unwrap_or(false),
        "name_color": u.map(|x| x.name_color.as_str()).unwrap_or(""),
        "pendants": u.map(|x| x.pendants.clone()).unwrap_or_default(),
        "star": star,
        "god": god,
        "attachments": attachments,
        "audio": audio,
        "statements": statements,
        "quote": quote
    }))
}

fn extract_dqd_next_cursor(data: &Value) -> Value {
    let Some(next_url) = data.get("next").and_then(|v| v.as_str()) else {
        return Value::Null;
    };
    let Some(q) = next_url.split('?').nth(1) else {
        return Value::Null;
    };
    let mut next_val = String::new();
    let mut pn_val: u32 = 1;
    for pair in q.split('&') {
        let mut it = pair.splitn(2, '=');
        let k = it.next().unwrap_or("");
        let v = it.next().unwrap_or("");
        if k == "next" && v.bytes().all(|b| b.is_ascii_digit()) {
            next_val = v.to_string();
        } else if k == "pn" {
            if let Ok(n) = v.parse::<u32>() {
                pn_val = n;
            }
        }
    }
    if next_val.is_empty() {
        Value::Null
    } else {
        json!({ "next": next_val, "pn": pn_val })
    }
}

#[tauri::command]
async fn dqd_fan_comments(
    score_id: String,
    next: Option<String>,
    pn: Option<u32>,
    sort: Option<String>,
) -> Result<Value, String> {
    let sid = score_id.trim().to_string();
    if sid.is_empty() || sid.len() > 20 || !sid.bytes().all(|b| b.is_ascii_digit()) {
        return Err("评分条目 ID 无效".into());
    }
    let mut url = format!("https://api.dongqiudi.com/v2/playerscore/{sid}/comment?version=860&platform=android&app=dqd");
    if let Some(s) = sort.as_deref() {
        if matches!(s, "down" | "up" | "hot") {
            url.push_str(&format!("&sort={s}"));
        }
    }
    if let Some(nx) = next.as_deref().map(str::trim).filter(|s| !s.is_empty()) {
        if nx.len() <= 24 && nx.bytes().all(|b| b.is_ascii_digit()) {
            url.push_str(&format!("&next={nx}&pn={}", pn.unwrap_or(1)));
        }
    }
    tauri::async_runtime::spawn_blocking(move || {
        let body = dqd_fetch_cached(&url, 60)?;
        let value: Value = serde_json::from_str(&body).map_err(|_| "球评格式异常")?;
        let data = value.get("data").ok_or("暂无球评数据")?;
        let users = parse_dqd_comment_users(data);
        let scores = data.get("user_score_list").and_then(|v| v.as_object());
        let map_list = |key: &str, cap: usize| -> Vec<Value> {
            data.get(key)
                .and_then(|v| v.as_array())
                .map(|arr| {
                    arr.iter()
                        .filter_map(|c| parse_dqd_comment_item(c, &users, scores))
                        .take(cap)
                        .collect()
                })
                .unwrap_or_default()
        };
        let hot = map_list("recommend_list", 25);
        let latest = map_list("comment_list", 30);
        let top = hot.first().or_else(|| latest.first());
        let top_likes = top.and_then(|x| x.get("likes")).and_then(|v| v.as_u64());
        let top_comment = top
            .map(|x| {
                let txt = x.get("content").and_then(|v| v.as_str()).unwrap_or("").trim();
                if !txt.is_empty() {
                    return txt.to_string();
                }
                if let Some(aud) = x.get("audio").filter(|v| v.is_object()) {
                    let dur = dqd_u64(aud.get("duration"));
                    let tr = aud.get("text").and_then(|v| v.as_str()).unwrap_or("").trim();
                    if !tr.is_empty() {
                        return format!("🎙️ {dur}\" {tr}");
                    }
                    return format!("🎙️ 语音热评 {dur}\"");
                }
                if x.get("attachments").and_then(|v| v.as_array()).map(|a| !a.is_empty()).unwrap_or(false) {
                    return "🖼️ [热图评论] 点击查看原图与全部回复".to_string();
                }
                String::new()
            })
            .unwrap_or_default();
        let top_thumb = top
            .and_then(|x| x.get("attachments"))
            .and_then(|v| v.as_array())
            .and_then(|a| a.first())
            .and_then(|a| a.get("thumb"))
            .and_then(|v| v.as_str())
            .unwrap_or("");
        let total = dqd_u64(data.get("comment_total"));
        let next_cursor = extract_dqd_next_cursor(data);
        Ok(json!({
            "total": total,
            "top_likes": top_likes,
            "top_comment": top_comment,
            "top_thumb": top_thumb,
            "hot": hot,
            "latest": latest,
            "next_cursor": next_cursor
        }))
    }).await.map_err(|_| "球评加载失败")?
}

#[tauri::command]
async fn dqd_comment_replies(
    comment_id: String,
    sort: Option<String>,
    next: Option<String>,
    pn: Option<u32>,
) -> Result<Value, String> {
    let cid = comment_id.trim().to_string();
    if cid.is_empty() || cid.len() > 20 || !cid.bytes().all(|b| b.is_ascii_digit()) {
        return Err("评论 ID 无效".into());
    }
    let sort_key = match sort.as_deref() {
        Some("down") => "down",
        Some("hot") => "hot",
        _ => "up",
    };
    let mut url = format!(
        "https://api.dongqiudi.com/v2/comment/{cid}/replies?version=860&platform=android&sort={sort_key}"
    );
    if let Some(nx) = next.as_deref().map(str::trim).filter(|s| !s.is_empty()) {
        if nx.len() <= 24 && nx.bytes().all(|b| b.is_ascii_digit()) {
            url.push_str(&format!("&next={nx}&pn={}", pn.unwrap_or(1)));
        }
    }
    tauri::async_runtime::spawn_blocking(move || {
        let body = dqd_fetch_cached(&url, 45)?;
        let value: Value = serde_json::from_str(&body).map_err(|_| "回复列表格式异常")?;
        let data = value.get("data").ok_or("暂无回复数据")?;
        let users = parse_dqd_comment_users(data);
        let scores = data.get("user_score_list").and_then(|v| v.as_object());
        let parent = data
            .get("comment_info")
            .and_then(|c| parse_dqd_comment_item(c, &users, scores));
        let replies: Vec<Value> = data
            .get("reply_list")
            .and_then(|v| v.as_array())
            .map(|arr| {
                arr.iter()
                    .filter_map(|c| parse_dqd_comment_item(c, &users, scores))
                    .collect()
            })
            .unwrap_or_default();
        let total = dqd_u64(data.get("comment_total"));
        let next_cursor = extract_dqd_next_cursor(data);
        let sort_options = data.get("sort").cloned().unwrap_or_else(|| {
            json!([
                {"key": "up", "value": "默认排序"},
                {"key": "down", "value": "查看最新"},
                {"key": "hot", "value": "查看最热"}
            ])
        });
        Ok(json!({
            "parent": parent,
            "total": total,
            "sort": sort_key,
            "sort_options": sort_options,
            "replies": replies,
            "next_cursor": next_cursor
        }))
    })
    .await
    .map_err(|_| "回复加载失败")?
}

#[tauri::command]
async fn dqd_pitch(id: String, pid: String, kind: String) -> Result<Value, String> {
    let valid = |v: &str| !v.is_empty() && v.len() <= 20 && v.bytes().all(|c| c.is_ascii_digit());
    if !valid(&id) || (kind != "match" && !valid(&pid)) {
        return Err("无效的比赛或球员 ID".into());
    }
    let base = "https://sport-data.dongqiudi.com";
    let url = match kind.as_str() {
        "heat" => format!("{base}/soccer/data/match/person/heatmap?match_id={id}&person_id={pid}"),
        "person" => format!("{base}/sportbiz/h5/match/person/shotmap?match_id={id}&person_id={pid}"),
        "match" => format!("{base}/sportbiz/h5/match/shotmap?match_id={id}&app=dqd"),
        _ => return Err("未知球场数据类型".into()),
    };
    tauri::async_runtime::spawn_blocking(move || {
        let body = dqd_fetch_cached(&url, 60)?;
        serde_json::from_str::<Value>(&body).map_err(|_| "球场数据格式异常".to_string())
    }).await.map_err(|_| "加载球场数据失败")?
}

#[tauri::command]
async fn dqd_match_overview(id: String) -> Result<Value, String> {
    let id = id.trim().to_string();
    if id.is_empty() || id.len() > 20 || !id.bytes().all(|c| c.is_ascii_digit()) {
        return Err("无效的比赛 ID".into());
    }
    let url = format!("https://api.dongqiudi.com/data/overview/match/{}", id);
    tauri::async_runtime::spawn_blocking(move || {
        let text = dqd_fetch_cached(&url, 20)?;
        serde_json::from_str::<Value>(&text).map_err(|_| "赛后数据返回非 JSON".into())
    })
    .await
    .map_err(|_| "赛后数据拉取失败")?
}

#[tauri::command]
async fn dqd_match_lineup(id: String) -> Result<Value, String> {
    let id = id.trim().to_string();
    if id.is_empty() || id.len() > 20 || !id.bytes().all(|c| c.is_ascii_digit()) {
        return Err("无效的比赛 ID".into());
    }
    let url = format!(
        "https://api.dongqiudi.com/soccer/biz/dqd/v1/match/lineup/{}",
        id
    );
    tauri::async_runtime::spawn_blocking(move || {
        let text = dqd_fetch_cached(&url, 20)?;
        serde_json::from_str::<Value>(&text).map_err(|_| "比赛阵容返回非 JSON".into())
    })
    .await
    .map_err(|_| "比赛阵容拉取失败")?
}

#[tauri::command]
async fn dqd_league_seasons(cid: String) -> Result<Value, String> {
    let cid = cid.trim().to_string();
    if cid.is_empty() || cid.len() > 10 || !cid.bytes().all(|c| c.is_ascii_digit()) {
        return Err("无效的联赛 ID".into());
    }
    let url = format!(
        "https://sport-data.dongqiudi.com/soccer/biz/data/seasons?competition_id={}",
        cid
    );
    tauri::async_runtime::spawn_blocking(move || {
        let text = dqd_fetch_cached(&url, 1800)?;
        serde_json::from_str::<Value>(&text).map_err(|_| "赛季列表返回非 JSON".into())
    })
    .await
    .map_err(|_| "赛季列表拉取失败")?
}

#[tauri::command]
async fn dqd_standing_season(season_id: String) -> Result<Value, String> {
    let sid = season_id.trim().to_string();
    if sid.is_empty() || sid.len() > 12 || !sid.bytes().all(|c| c.is_ascii_digit()) {
        return Err("无效的赛季 ID".into());
    }
    let url = format!(
        "https://sport-data.dongqiudi.com/soccer/biz/data/standing?season_id={}&app=dqd&platform=&version=0&lang=zh-cn",
        sid
    );
    tauri::async_runtime::spawn_blocking(move || {
        let text = dqd_fetch_cached(&url, 300)?;
        serde_json::from_str::<Value>(&text).map_err(|_| "赛季积分榜返回非 JSON".into())
    })
    .await
    .map_err(|_| "赛季积分榜拉取失败")?
}

#[tauri::command]
async fn dqd_standing_fast(cid: String) -> Result<Value, String> {
    let cid = cid.trim().to_string();
    if cid.is_empty() || cid.len() > 10 || !cid.bytes().all(|c| c.is_ascii_digit()) {
        return Err("无效的联赛 ID".into());
    }
    let url = format!(
        "https://sport-data.dongqiudi.com/soccer/biz/data/standing?competition_id={}&app=dqd&platform=&version=0&lang=zh-cn",
        cid
    );
    tauri::async_runtime::spawn_blocking(move || {
        let text = dqd_fetch_cached(&url, 240)?;
        serde_json::from_str::<Value>(&text).map_err(|_| "积分榜返回非 JSON".into())
    })
    .await
    .map_err(|_| "积分榜拉取失败")?
}

fn valid_digits(s: &str, max_len: usize) -> bool {
    !s.is_empty() && s.len() <= max_len && s.bytes().all(|c| c.is_ascii_digit())
}

fn valid_slug(s: &str, max_len: usize) -> bool {
    !s.is_empty()
        && s.len() <= max_len
        && s.bytes()
            .all(|c| c.is_ascii_alphanumeric() || c == b'_' || c == b'-')
}

async fn dqd_json_get(url: String, ttl: u64, err_msg: &'static str) -> Result<Value, String> {
    tauri::async_runtime::spawn_blocking(move || {
        let text = dqd_fetch_cached(&url, ttl)?;
        serde_json::from_str::<Value>(&text).map_err(|_| err_msg.to_string())
    })
    .await
    .map_err(|_| err_msg.to_string())?
}

#[tauri::command]
async fn fetch_local_game_db(game: String) -> Result<String, String> {
    let ts = std::time::SystemTime::now()
        .duration_since(std::time::UNIX_EPOCH)
        .map(|d| d.as_secs())
        .unwrap_or(0);
    let url = match game.trim() {
        "zuyiba" => format!("https://zuyiba.pages.dev/players.js?t={ts}"),
        "playerclubs" => format!("https://playerclubs.pages.dev/players-data.js?t={ts}"),
        _ => return Err("不支持同步该游戏的题库".into()),
    };
    tauri::async_runtime::spawn_blocking(move || dqd_fetch_raw_timeout(&url, "6", "18"))
        .await
        .map_err(|_| "同步官方题库任务失败".to_string())?
}

#[tauri::command]
async fn dqd_match_odds(id: String) -> Result<Value, String> {
    let id = id.trim().to_string();
    if !valid_digits(&id, 20) {
        return Err("无效的比赛 ID".into());
    }
    let url = format!("https://sport-data.dongqiudi.com/soccer/biz/dqd/v1/match/odds/index/{id}");
    dqd_json_get(url, 60, "欧亚赔率拉取失败").await
}

#[tauri::command]
async fn dqd_match_tips(id: String) -> Result<Value, String> {
    let id = id.trim().to_string();
    if !valid_digits(&id, 20) {
        return Err("无效的比赛 ID".into());
    }
    let url = format!("https://sport-data.dongqiudi.com/soccer/biz/dqd/match/new/tips_v2_refresh/{id}");
    dqd_json_get(url, 120, "赛前情报拉取失败").await
}

#[tauri::command]
async fn dqd_match_pre_analysis(id: String) -> Result<Value, String> {
    let id = id.trim().to_string();
    if !valid_digits(&id, 20) {
        return Err("无效的比赛 ID".into());
    }
    let url = format!("https://api.dongqiudi.com/data/match/pre_analysis_v1/{id}");
    dqd_json_get(url, 120, "赛前深度分析拉取失败").await
}

#[tauri::command]
async fn dqd_match_vote(id: String) -> Result<Value, String> {
    let id = id.trim().to_string();
    if !valid_digits(&id, 20) {
        return Err("无效的比赛 ID".into());
    }
    let url = format!("https://api.dongqiudi.com/v2/vote/result/match/{id}");
    dqd_json_get(url, 45, "比赛预测投票拉取失败").await
}

#[tauri::command]
async fn dqd_match_chatroom(id: String) -> Result<Value, String> {
    let id = id.trim().to_string();
    if !valid_digits(&id, 20) {
        return Err("无效的比赛 ID".into());
    }
    let url = format!("https://api.dongqiudi.com/v4/imserver/baidu/Chatroom/rooms?match_id={id}");
    dqd_json_get(url, 15, "文字直播拉取失败").await
}

#[tauri::command]
async fn dqd_match_detail_json(id: String) -> Result<Value, String> {
    let id = id.trim().to_string();
    if !valid_digits(&id, 20) {
        return Err("无效的比赛 ID".into());
    }
    let url = format!("https://api.dongqiudi.com/data/detail/match/{id}");
    dqd_json_get(url, 30, "比赛元信息拉取失败").await
}

#[tauri::command]
async fn dqd_person_detail_json(id: String) -> Result<Value, String> {
    let raw = id.trim().to_string();
    if !valid_digits(&raw, 20) {
        return Err("无效的球员 ID".into());
    }
    let pid = raw
        .parse::<u64>()
        .map(|n| if n < 50_000_000 { n + 50_000_000 } else { n })
        .map_err(|_| "无效的球员 ID".to_string())?;
    let url = format!("https://api.dongqiudi.com/data/v1/detail/person/{pid}");
    dqd_json_get(url, 600, "球员全景档案拉取失败").await
}

#[tauri::command]
async fn dqd_team_members_v2(id: String) -> Result<Value, String> {
    let raw = id.trim().to_string();
    if !valid_digits(&raw, 20) {
        return Err("无效的球队 ID".into());
    }
    let tid = raw
        .parse::<u64>()
        .map(|n| if n < 50_000_000 { n + 50_000_000 } else { n })
        .map_err(|_| "无效的球队 ID".to_string())?;
    let url = format!("https://sport-data.dongqiudi.com/soccer/biz/dqd/v1/team/member_v2/{tid}?app=dqd");
    dqd_json_get(url, 300, "球队完整名单拉取失败").await
}

#[tauri::command]
async fn dqd_article_bundle(id: String) -> Result<Value, String> {
    let aid = id.trim().to_string();
    if !valid_digits(&aid, 20) {
        return Err("无效的文章 ID".into());
    }
    tauri::async_runtime::spawn_blocking(move || {
        let u_det = format!("https://api.dongqiudi.com/v2/article/detail/{aid}");
        let u_cmt = format!("https://api.dongqiudi.com/v2/article/{aid}/comment");
        let u_rel = format!("https://api.dongqiudi.com/v2/article/relative/{aid}");

        let h_det = std::thread::spawn(move || dqd_fetch_cached(&u_det, 180).ok().and_then(|s| serde_json::from_str::<Value>(&s).ok()));
        let h_cmt = std::thread::spawn(move || dqd_fetch_cached(&u_cmt, 90).ok().and_then(|s| serde_json::from_str::<Value>(&s).ok()));
        let h_rel = std::thread::spawn(move || dqd_fetch_cached(&u_rel, 180).ok().and_then(|s| serde_json::from_str::<Value>(&s).ok()));

        let det = h_det.join().ok().flatten().unwrap_or(Value::Null);
        let cmt = h_cmt.join().ok().flatten().unwrap_or(Value::Null);
        let rel = h_rel.join().ok().flatten().unwrap_or(Value::Null);

        // Normalize article comments with user avatars/nicknames
        let cdata = cmt.get("data").unwrap_or(&Value::Null);
        let mut users: HashMap<String, (String, String)> = HashMap::new();
        if let Some(arr) = cdata.get("user_list").and_then(|v| v.as_array()) {
            for u in arr {
                let uid = u.get("id").and_then(|v| v.as_str().map(|s| s.to_string()).or_else(|| v.as_i64().map(|n| n.to_string()))).unwrap_or_default();
                if uid.is_empty() { continue; }
                let uname = u.get("username").and_then(|v| v.as_str()).unwrap_or("球迷").to_string();
                let avatar = u.get("avatar").and_then(|v| v.as_str()).unwrap_or("").to_string();
                users.insert(uid, (uname, avatar));
            }
        }
        let map_cmts = |key: &str, cap: usize| -> Vec<Value> {
            cdata.get(key)
                .and_then(|v| v.as_array())
                .map(|arr| {
                    arr.iter().filter_map(|c| {
                        let content = c.get("content").and_then(|v| v.as_str()).unwrap_or("").trim();
                        if content.is_empty() { return None; }
                        let uid = c.get("user_id").and_then(|v| v.as_str().map(|s| s.to_string()).or_else(|| v.as_i64().map(|n| n.to_string()))).unwrap_or_default();
                        let (uname, avatar) = users.get(&uid).cloned().unwrap_or_else(|| ("懂球帝球迷".to_string(), String::new()));
                        let likes = c.get("up_count").and_then(|v| v.as_u64())
                            .or_else(|| c.get("up").and_then(|v| v.as_str()).and_then(|s| s.parse::<u64>().ok()))
                            .unwrap_or(0);
                        let replies = c.get("reply_total").and_then(|v| v.as_str()).and_then(|s| s.parse::<u64>().ok())
                            .or_else(|| c.get("reply_total").and_then(|v| v.as_u64()))
                            .unwrap_or(0);
                        let created = c.get("created_at").and_then(|v| v.as_str()).unwrap_or("");
                        let god = c.get("god_comment").and_then(|v| v.as_u64()).unwrap_or(0) > 0;
                        Some(json!({
                            "content": content,
                            "likes": likes,
                            "replies": replies,
                            "time": created,
                            "user": uname,
                            "avatar": avatar,
                            "god": god
                        }))
                    }).take(cap).collect()
                }).unwrap_or_default()
        };
        let total = cdata.get("comment_total").and_then(|v| v.as_u64())
            .or_else(|| cdata.get("comment_total").and_then(|v| v.as_str()).and_then(|s| s.parse::<u64>().ok()))
            .unwrap_or(0);
        Ok(json!({
            "detail": det.get("data").cloned().unwrap_or(Value::Null),
            "relative": rel.get("relative").cloned().unwrap_or(Value::Array(vec![])),
            "comments": {
                "total": total,
                "hot": map_cmts("recommend_list", 16),
                "latest": map_cmts("comment_list", 16)
            }
        }))
    })
    .await
    .map_err(|_| "文章数据拉取失败".to_string())?
}

#[tauri::command]
async fn dqd_playing_matches() -> Result<Value, String> {
    dqd_json_get(
        "https://api.dongqiudi.com/data/tab/new/playing?init=1".to_string(),
        20,
        "进行中比分拉取失败",
    )
    .await
}

#[tauri::command]
async fn dqd_lottery_matches() -> Result<Value, String> {
    dqd_json_get(
        "https://api.dongqiudi.com/data/tab/new/lottery?init=1".to_string(),
        60,
        "全量足彩赛程拉取失败",
    )
    .await
}

#[tauri::command]
async fn dqd_video_tabs() -> Result<Value, String> {
    dqd_json_get(
        "https://api.dongqiudi.com/v3/archive/pc/video/getTabVideoList".to_string(),
        300,
        "官方视频集锦拉取失败",
    )
    .await
}

#[tauri::command]
async fn dqd_ranking_data(
    kind: String,
    season_id: Option<String>,
    cid: Option<String>,
    stat_type: Option<String>,
) -> Result<Value, String> {
    let sid = season_id.unwrap_or_default().trim().to_string();
    let cid_s = cid.unwrap_or_default().trim().to_string();
    let st = stat_type.unwrap_or_default().trim().to_string();
    let url = match kind.as_str() {
        "person_ranking" => {
            if !valid_digits(&sid, 12) || !valid_slug(&st, 40) {
                return Err("无效的球员榜参数".into());
            }
            format!("https://sport-data.dongqiudi.com/soccer/biz/data/person_ranking?season_id={sid}&app=dqd&type={st}&version=0")
        }
        "team_ranking" => {
            if !valid_digits(&sid, 12) || !valid_slug(&st, 40) {
                return Err("无效的球队榜参数".into());
            }
            format!("https://sport-data.dongqiudi.com/soccer/biz/data/team_ranking?season_id={sid}&app=dqd&type={st}&version=0")
        }
        "history_ranking" => {
            if !valid_digits(&cid_s, 10) || !valid_slug(&st, 30) {
                return Err("无效的历史榜参数".into());
            }
            format!("https://sport-data.dongqiudi.com/soccer/biz/data/history_ranking?competition_id={cid_s}&type={st}&app=dqd&version=0")
        }
        "market_value" => {
            if !st.is_empty() && !valid_slug(&st, 24) {
                return Err("无效的位置筛选".into());
            }
            if st.is_empty() || st == "all" {
                "https://sport-data.dongqiudi.com/soccer/biz/data/market_value_ranking?app=dqd&version=830&platform=ios&language=zh-cn".to_string()
            } else {
                format!("https://sport-data.dongqiudi.com/soccer/biz/data/market_value_ranking?type={st}&app=dqd&version=830&platform=ios&language=zh-cn")
            }
        }
        "fifa_club" => {
            "https://sport-data.dongqiudi.com/soccer/biz/data/fifa_ranking?type=club&app=dqd&version=830&platform=ios&language=zh-cn".to_string()
        }
        "fifa_nation" => {
            "https://sport-data.dongqiudi.com/soccer/biz/rank/fifa_rank/list?app=dqd".to_string()
        }
        "uefa_club" => {
            "https://sport-data.dongqiudi.com/soccer/biz/data/uefa_ranking?type=club&app=dqd&version=830&platform=ios&language=zh-cn".to_string()
        }
        "uefa_nation" => {
            "https://sport-data.dongqiudi.com/soccer/biz/data/uefa_ranking?type=nation&app=dqd&version=830&platform=ios&language=zh-cn".to_string()
        }
        "team_schedule" => {
            if !valid_digits(&cid_s, 20) {
                return Err("无效的球队 ID".into());
            }
            let tid = cid_s
                .parse::<u64>()
                .map(|n| if n < 50_000_000 { n + 50_000_000 } else { n })
                .map_err(|_| "无效的球队 ID".to_string())?;
            format!("https://sport-data.dongqiudi.com/soccer/biz/dqd/team/schedule/{tid}?app=dqd&lang=zh-cn")
        }
        _ => return Err("未知排行榜类型".into()),
    };
    dqd_json_get(url, 300, "排行榜数据拉取失败").await
}

struct CutoutOutcome {
    data_uri: String,
    url: String,
    cached: bool,
    throttled: bool,
    rate_limited: bool,
    retry_after_ms: u64,
}

fn resolve_player_cutout_blocking(pid: &str, name: &str, only_disk: bool) -> CutoutOutcome {
    // 1. Instant <1ms hit from local disk PNG cache!
    if !pid.is_empty() {
        if let Some(path) = cutout_cache_path(pid) {
            if let Ok(bytes) = std::fs::read(&path) {
                if bytes.len() > 2048 {
                    if let Some(mime) = detect_img_mime(&bytes) {
                        let uri = format!("data:{};base64,{}", mime, STANDARD.encode(&bytes));
                        return CutoutOutcome {
                            data_uri: uri,
                            url: String::new(),
                            cached: true,
                            throttled: false,
                            rate_limited: false,
                            retry_after_ms: 0,
                        };
                    } else {
                        let _ = std::fs::remove_file(&path);
                    }
                }
            }
        }
    }
    let clean = normalize_player_ascii(name);
    if only_disk || clean.is_empty() || clean.len() > 80 {
        return CutoutOutcome {
            data_uri: String::new(),
            url: String::new(),
            cached: false,
            throttled: false,
            rate_limited: false,
            retry_after_ms: 0,
        };
    }

    // Concurrency gate: allow up to 6 queued lookups (paced sequentially by TSDB_GATE)
    let prev = CUTOUT_INFLIGHT.fetch_add(1, Ordering::SeqCst);
    let _slot = InflightGuard;
    if prev >= 6 {
        return CutoutOutcome {
            data_uri: String::new(),
            url: String::new(),
            cached: false,
            throttled: true,
            rate_limited: false,
            retry_after_ms: 2200,
        };
    }

    // Build smart query candidates: full name -> "First Last" -> "First Second"
    let mut queries = vec![clean.clone()];
    let words: Vec<&str> = clean.split_whitespace().collect();
    if words.len() >= 3 {
        let fl = format!("{} {}", words[0], words[words.len() - 1]);
        if !queries.contains(&fl) {
            queries.push(fl);
        }
        let fs = format!("{} {}", words[0], words[1]);
        if !queries.contains(&fs) {
            queries.push(fs);
        }
    }

    let mut picked_img = String::new();
    let mut hit_rate_limit = false;
    let mut retry_ms: u64 = 0;

    for q in queries {
        let url = format!(
            "https://www.thesportsdb.com/api/v1/json/123/searchplayers.php?p={}",
            percent_encode(&q)
        );
        let cached_text = http_cache().lock().ok().and_then(|g| {
            g.get(&url).and_then(|(ts, b)| {
                if ts.elapsed() < Duration::from_secs(3600) && b.trim_start().starts_with('{') {
                    Some(b.clone())
                } else {
                    None
                }
            })
        });

        let text = match cached_text {
            Some(c) => c,
            None => {
                // Check Cloudflare 1015 backoff + gentle 680ms request pacing
                let wait_ms = {
                    if let Ok(mut g) = tsdb_gate().lock() {
                        if let Some(until) = g.1 {
                            let now = Instant::now();
                            if now < until {
                                hit_rate_limit = true;
                                retry_ms = (until - now).as_millis() as u64 + 300;
                                break;
                            }
                            g.1 = None;
                        }
                        let wait = g.0.map_or(0, |last| {
                            let el = last.elapsed();
                            if el < Duration::from_millis(680) {
                                (Duration::from_millis(680) - el).as_millis() as u64
                            } else {
                                0
                            }
                        });
                        g.0 = Some(Instant::now() + Duration::from_millis(wait));
                        wait
                    } else {
                        0
                    }
                };
                if wait_ms > 0 {
                    std::thread::sleep(Duration::from_millis(wait_ms));
                }
                match dqd_fetch_raw_timeout(&url, "5", "9") {
                    Ok(t) => {
                        let tr = t.trim();
                        if tr.contains("error code: 1015") || !tr.starts_with('{') {
                            if let Ok(mut g) = tsdb_gate().lock() {
                                g.1 = Some(Instant::now() + Duration::from_secs(8));
                            }
                            hit_rate_limit = true;
                            retry_ms = 8300;
                            break;
                        }
                        // Only cache valid JSON responses! Never poison http_cache with 1015/HTML!
                        if let Ok(mut g) = http_cache().lock() {
                            g.insert(url.clone(), (Instant::now(), t.clone()));
                        }
                        t
                    }
                    Err(_) => continue,
                }
            }
        };

        let parsed: Value = serde_json::from_str(&text).unwrap_or(Value::Null);
        let arr = parsed.get("player").and_then(|v| v.as_array());
        let best = arr.and_then(|list| {
            list.iter()
                .map(|p| (score_tsdb_candidate(p, &q), p))
                .filter(|(sc, _)| *sc > 50)
                .max_by_key(|(sc, _)| *sc)
                .map(|(_, p)| p)
        });
        if let Some(p) = best {
            let raw_cutout = p.get("strCutout").and_then(|v| v.as_str()).unwrap_or("").trim();
            let raw_render = p.get("strRender").and_then(|v| v.as_str()).unwrap_or("").trim();
            let chosen = if !raw_cutout.is_empty() {
                raw_cutout
            } else {
                raw_render
            };
            if !chosen.is_empty() {
                picked_img = chosen.to_string();
                break;
            }
        }
    }

    if picked_img.is_empty() {
        return CutoutOutcome {
            data_uri: String::new(),
            url: String::new(),
            cached: false,
            throttled: false,
            rate_limited: hit_rate_limit,
            retry_after_ms: retry_ms,
        };
    }

    // 3. Download FULL original resolution transparent PNG/WebP from r2.thesportsdb.com & persist to disk cache
    let img_bytes = dqd_fetch_bytes_timeout(&picked_img, "6", "15")
        .ok()
        .filter(|b| b.len() > 2048 && detect_img_mime(b).is_some());

    if let Some(bytes) = img_bytes {
        let mime = detect_img_mime(&bytes).unwrap_or("image/png");
        if !pid.is_empty() {
            if let Some(path) = cutout_cache_path(pid) {
                let _ = std::fs::write(&path, &bytes);
            }
        }
        let uri = format!("data:{};base64,{}", mime, STANDARD.encode(&bytes));
        return CutoutOutcome {
            data_uri: uri,
            url: picked_img,
            cached: false,
            throttled: false,
            rate_limited: false,
            retry_after_ms: 0,
        };
    }
    CutoutOutcome {
        data_uri: String::new(),
        url: picked_img,
        cached: false,
        throttled: false,
        rate_limited: true,
        retry_after_ms: 2500,
    }
}

#[tauri::command]
async fn dqd_player_cutout(
    id: String,
    name: String,
    disk_only: Option<bool>,
) -> Result<Value, String> {
    let pid = id.trim().to_string();
    if !pid.is_empty() && (!pid.bytes().all(|c| c.is_ascii_digit()) || pid.len() > 20) {
        return Ok(json!({ "cutout": "", "dataUri": "" }));
    }
    let only_disk = disk_only.unwrap_or(false);
    tauri::async_runtime::spawn_blocking(move || {
        let res = resolve_player_cutout_blocking(&pid, &name, only_disk);
        Ok(json!({
            "cutout": res.data_uri,
            "dataUri": res.data_uri,
            "url": res.url,
            "cached": res.cached,
            "throttled": res.throttled,
            "rateLimited": res.rate_limited,
            "retryAfterMs": res.retry_after_ms
        }))
    })
    .await
    .map_err(|_| "球员立绘拉取失败")?
}

#[tauri::command]
async fn dqd_team_star(id: String) -> Result<Value, String> {
    let tid = id.trim().to_string();
    if tid.is_empty() || tid.len() > 20 || !tid.bytes().all(|c| c.is_ascii_digit()) {
        return Ok(json!({ "found": false }));
    }
    tauri::async_runtime::spawn_blocking(move || {
        // 1. Instant <1ms hit from team star RAM cache (1h TTL)
        if let Ok(g) = team_star_cache().lock() {
            if let Some((ts, val)) = g.get(&tid) {
                if ts.elapsed() < Duration::from_secs(3600) {
                    return Ok(val.clone());
                }
            }
        }

        // 2. Fetch live Dongqiudi team squad (with market value, goals, assists, captain flags)
        let rich_url = format!(
            "https://sport-data.dongqiudi.com/soccer/biz/dqd/v1/team/member/{}",
            tid
        );
        let text = match dqd_fetch_cached(&rich_url, 600) {
            Ok(t) => t,
            Err(_) => return Ok(json!({ "found": false })),
        };
        let parsed: Value = serde_json::from_str(&text).unwrap_or(Value::Null);
        let groups = match parsed.pointer("/data/list").and_then(|v| v.as_array()) {
            Some(a) => a,
            None => return Ok(json!({ "found": false })),
        };

        struct Cand {
            pid: String,
            cn: String,
            en: String,
            num: String,
            pos: String,
            goals: i64,
            assists: i64,
            mv_wan: f64,
            mv_str: String,
            score: f64,
        }

        let mut cands: Vec<Cand> = Vec::new();
        for g in groups {
            let gtitle = g.get("title").and_then(|s| s.as_str()).unwrap_or("");
            if gtitle.contains("教练") || gtitle.contains("主帅") {
                continue;
            }
            if let Some(arr) = g.get("data").and_then(|v| v.as_array()) {
                for p in arr {
                    let pid = p
                        .get("person_id")
                        .and_then(|v| v.as_str().map(|s| s.to_string()).or_else(|| v.as_i64().map(|n| n.to_string())))
                        .unwrap_or_default();
                    let cn = p.get("person_name").and_then(|s| s.as_str()).unwrap_or("").trim().to_string();
                    let en = p.get("person_en_name").and_then(|s| s.as_str()).unwrap_or("").trim().to_string();
                    if pid.is_empty() || cn.is_empty() || en.is_empty() {
                        continue;
                    }
                    let num = p
                        .get("shirtnumber")
                        .and_then(|v| v.as_str().map(|s| s.to_string()).or_else(|| v.as_i64().map(|n| n.to_string())))
                        .unwrap_or_default();
                    let ptype = p.get("type").and_then(|s| s.as_str()).unwrap_or("");
                    let is_cap = p
                        .get("captain_logo")
                        .and_then(|s| s.as_str())
                        .map(|s| !s.trim().is_empty())
                        .unwrap_or(false);

                    let mut mv_wan = 0.0;
                    let mut mv_str = String::new();
                    let mut goals: i64 = 0;
                    let mut assists: i64 = 0;
                    let mut apps: i64 = 0;
                    if let Some(stats) = p.get("statistic").and_then(|v| v.as_array()) {
                        for item in stats {
                            if let Some(obj) = item.as_object() {
                                for (k, v) in obj {
                                    let vs = v.as_str().unwrap_or("").trim();
                                    if k.contains("身价") {
                                        mv_wan = parse_wan_value(vs);
                                        mv_str = vs.to_string();
                                    } else if k == "进球" {
                                        goals = vs.parse().unwrap_or(0);
                                    } else if k == "助攻" {
                                        assists = vs.parse().unwrap_or(0);
                                    } else if k == "出场" {
                                        apps = vs.parse().unwrap_or(0);
                                    }
                                }
                            }
                        }
                    }

                    let pos_bonus = match ptype {
                        "attacker" => 950.0,
                        "midfielder" => 460.0,
                        "goalkeeper" => -800.0,
                        _ => 0.0,
                    };
                    let cap_bonus = if is_cap { 520.0 } else { 0.0 };
                    let score = mv_wan
                        + (goals as f64) * 260.0
                        + (assists as f64) * 120.0
                        + (apps as f64) * 14.0
                        + cap_bonus
                        + pos_bonus;

                    cands.push(Cand {
                        pid,
                        cn,
                        en,
                        num,
                        pos: gtitle.to_string(),
                        goals,
                        assists,
                        mv_wan,
                        mv_str,
                        score,
                    });
                }
            }
        }
        if cands.is_empty() {
            return Ok(json!({ "found": false }));
        }
        cands.sort_by(|a, b| b.score.partial_cmp(&a.score).unwrap_or(std::cmp::Ordering::Equal));
        let top = &cands[..cands.len().min(5)];

        // 3. First check instant <1ms disk cache across top 5 star candidates!
        for c in top {
            let disk = resolve_player_cutout_blocking(&c.pid, &c.en, true);
            if !disk.data_uri.is_empty() {
                let val = json!({
                    "found": true,
                    "person_id": c.pid,
                    "person_name": c.cn,
                    "person_en_name": c.en,
                    "shirtnumber": c.num,
                    "position": c.pos,
                    "goals": c.goals,
                    "assists": c.assists,
                    "mv_wan": c.mv_wan,
                    "mv_str": c.mv_str,
                    "cutout": disk.data_uri,
                    "dataUri": disk.data_uri,
                    "cached": true
                });
                if let Ok(mut g) = team_star_cache().lock() {
                    g.insert(tid.clone(), (Instant::now(), val.clone()));
                }
                return Ok(val);
            }
        }

        // 4. Fetch HD half-body cutout from TheSportsDB for top 5 star candidates in priority order
        let mut hit_rl = false;
        let mut retry_ms: u64 = 0;
        for c in top {
            let res = resolve_player_cutout_blocking(&c.pid, &c.en, false);
            if res.rate_limited || res.throttled {
                hit_rl = true;
                retry_ms = res.retry_after_ms.max(2500);
                break;
            }
            if !res.data_uri.is_empty() {
                let val = json!({
                    "found": true,
                    "person_id": c.pid,
                    "person_name": c.cn,
                    "person_en_name": c.en,
                    "shirtnumber": c.num,
                    "position": c.pos,
                    "goals": c.goals,
                    "assists": c.assists,
                    "mv_wan": c.mv_wan,
                    "mv_str": c.mv_str,
                    "cutout": res.data_uri,
                    "dataUri": res.data_uri,
                    "cached": res.cached
                });
                if let Ok(mut g) = team_star_cache().lock() {
                    g.insert(tid.clone(), (Instant::now(), val.clone()));
                }
                return Ok(val);
            }
        }

        // Only cache a genuine "no star cutout" miss when NOT rate-limited
        let miss = json!({ "found": false, "rateLimited": hit_rl, "retryAfterMs": retry_ms });
        if !hit_rl {
            if let Ok(mut g) = team_star_cache().lock() {
                g.insert(tid.clone(), (Instant::now(), miss.clone()));
            }
        }
        Ok(miss)
    })
    .await
    .map_err(|_| "球队当家球星拉取失败")?
}

#[tauri::command]
async fn dqd_fetch_img_b64(url: String) -> Result<Value, String> {
    let u = url.trim().to_string();
    let parsed: tauri::Url = u.parse().map_err(|_| "图片地址无效")?;
    let host = parsed.host_str().unwrap_or("");
    let ok_host = host.ends_with(".qunliao.info")
        || host.ends_with(".dongqiudi.com")
        || host.ends_with(".thesportsdb.com");
    if parsed.scheme() != "https" || !ok_host {
        return Err("不支持的图片域名".into());
    }
    tauri::async_runtime::spawn_blocking(move || {
        let bytes = dqd_fetch_bytes_timeout(&u, "3", "7")?;
        if bytes.len() < 128 || bytes.len() > 2 * 1024 * 1024 {
            return Ok(json!({ "dataUri": "" }));
        }
        let mime = if bytes.starts_with(b"\x89PNG") {
            "image/png"
        } else if bytes.starts_with(b"RIFF") {
            "image/webp"
        } else {
            "image/jpeg"
        };
        Ok(json!({ "dataUri": format!("data:{};base64,{}", mime, STANDARD.encode(&bytes)) }))
    })
    .await
    .map_err(|_| "图片代理拉取失败")?
}

#[tauri::command]
fn cache_manage(action: String) -> Value {
    let dir = cutout_cache_dir();
    let mut files: u64 = 0;
    let mut bytes: u64 = 0;
    if action == "clear" {
        if let Some(ref d) = dir {
            if let Ok(entries) = std::fs::read_dir(d) {
                for ent in entries.flatten() {
                    if let Ok(meta) = ent.metadata() {
                        if meta.is_file() {
                            bytes += meta.len();
                            files += 1;
                            let _ = std::fs::remove_file(ent.path());
                        }
                    }
                }
            }
        }
        if let Ok(mut g) = http_cache().lock() {
            g.clear();
        }
        if let Ok(mut g) = team_star_cache().lock() {
            g.clear();
        }
        return json!({
            "clearedFiles": files,
            "clearedBytes": bytes,
            "dir": dir.map(|p| p.display().to_string()).unwrap_or_default()
        });
    }
    if let Some(ref d) = dir {
        if let Ok(entries) = std::fs::read_dir(d) {
            for ent in entries.flatten() {
                if let Ok(meta) = ent.metadata() {
                    if meta.is_file() {
                        files += 1;
                        bytes += meta.len();
                    }
                }
            }
        }
    }
    let ram_entries = http_cache().lock().map(|g| g.len()).unwrap_or(0);
    json!({
        "files": files,
        "bytes": bytes,
        "ramEntries": ram_entries,
        "dir": dir.map(|p| p.display().to_string()).unwrap_or_default()
    })
}

#[tauri::command]
fn win_minimize(app: tauri::AppHandle) {
    if let Some(w) = app.get_window("main") {
        let _ = w.minimize();
    }
}

#[tauri::command]
fn win_toggle_maximize(app: tauri::AppHandle) -> bool {
    if let Some(w) = app.get_window("main") {
        if w.is_maximized().unwrap_or(false) {
            let _ = w.unmaximize();
            return false;
        } else {
            let _ = w.maximize();
            return true;
        }
    }
    false
}

#[tauri::command]
fn win_is_maximized(app: tauri::AppHandle) -> bool {
    app.get_window("main")
        .and_then(|w| w.is_maximized().ok())
        .unwrap_or(false)
}

#[tauri::command]
fn win_close(app: tauri::AppHandle) {
    if let Some(w) = app.get_window("main") {
        let _ = w.close();
    }
}

#[tauri::command]
fn win_start_drag(app: tauri::AppHandle) {
    if let Some(w) = app.get_window("main") {
        let _ = w.start_dragging();
    }
}

#[tauri::command]
fn win_start_resize(app: tauri::AppHandle, dir: String) {
    #[cfg(target_os = "windows")]
    if let Some(w) = app.get_window("main") {
        if w.is_maximized().unwrap_or(false) {
            return;
        }
        let ht: usize = match dir.as_str() {
            "w" => 10,  // HTLEFT
            "e" => 11,  // HTRIGHT
            "n" => 12,  // HTTOP
            "nw" => 13, // HTTOPLEFT
            "ne" => 14, // HTTOPRIGHT
            "s" => 15,  // HTBOTTOM
            "sw" => 16, // HTBOTTOMLEFT
            "se" => 17, // HTBOTTOMRIGHT
            _ => return,
        };
        if let Ok(hwnd) = w.hwnd() {
            extern "system" {
                fn ReleaseCapture() -> i32;
                fn SendMessageW(hwnd: isize, msg: u32, wp: usize, lp: isize) -> isize;
            }
            unsafe {
                ReleaseCapture();
                SendMessageW(hwnd.0 as isize, 0x00A1, ht, 0);
            }
        }
    }
}

#[tauri::command]
fn win_toggle_fullscreen(app: tauri::AppHandle) -> bool {
    if let Some(w) = app.get_window("main") {
        let next = !w.is_fullscreen().unwrap_or(false);
        let _ = w.set_fullscreen(next);
        return next;
    }
    false
}

#[tauri::command]
fn win_set_always_on_top(app: tauri::AppHandle, on: bool) -> bool {
    if let Some(w) = app.get_window("main") {
        let _ = w.set_always_on_top(on);
        return on;
    }
    false
}

fn win_state_path() -> PathBuf {
    config_path().with_file_name("window_state.json")
}

fn save_main_win_state(w: &tauri::Window) {
    let is_max = w.is_maximized().unwrap_or(true);
    let is_min = w.is_minimized().unwrap_or(false);
    if is_min {
        return;
    }
    let mut obj = std::fs::read_to_string(win_state_path())
        .ok()
        .and_then(|s| serde_json::from_str::<Map<String, Value>>(&s).ok())
        .unwrap_or_default();
    obj.insert("maximized".into(), Value::Bool(is_max));
    if !is_max {
        if let Ok(sz) = w.outer_size() {
            if sz.width >= 900 && sz.height >= 580 {
                obj.insert("width".into(), json!(sz.width));
                obj.insert("height".into(), json!(sz.height));
            }
        }
        if let Ok(pos) = w.outer_position() {
            if pos.x > -3200 && pos.y > -2000 && pos.x < 7680 && pos.y < 4320 {
                obj.insert("x".into(), json!(pos.x));
                obj.insert("y".into(), json!(pos.y));
            }
        }
    }
    if let Ok(txt) = serde_json::to_string_pretty(&Value::Object(obj)) {
        let _ = std::fs::write(win_state_path(), txt);
    }
}

fn apply_saved_win_state(w: &tauri::Window) {
    let saved = std::fs::read_to_string(win_state_path())
        .ok()
        .and_then(|s| serde_json::from_str::<Value>(&s).ok());
    if let Some(st) = saved {
        let want_max = st.get("maximized").and_then(|v| v.as_bool()).unwrap_or(true);
        if !want_max {
            let bw = st.get("width").and_then(|v| v.as_u64()).unwrap_or(1440).clamp(1080, 3840) as u32;
            let bh = st.get("height").and_then(|v| v.as_u64()).unwrap_or(900).clamp(680, 2160) as u32;
            let _ = w.set_size(tauri::PhysicalSize::new(bw, bh));
            if let (Some(x), Some(y)) = (st.get("x").and_then(|v| v.as_i64()), st.get("y").and_then(|v| v.as_i64())) {
                if x > -2400 && y >= -40 && x < 5000 && y < 3000 {
                    let _ = w.set_position(tauri::PhysicalPosition::new(x as i32, y as i32));
                }
            }
            return;
        }
    }
    let _ = w.maximize();
}

static PIP_STATE: OnceLock<Mutex<Value>> = OnceLock::new();

fn pip_state_slot() -> &'static Mutex<Value> {
    PIP_STATE.get_or_init(|| Mutex::new(json!({})))
}

#[tauri::command]
fn get_pip_state() -> Value {
    pip_state_slot()
        .lock()
        .map(|g| g.clone())
        .unwrap_or_else(|_| json!({}))
}

#[tauri::command]
async fn open_pip_window(app: tauri::AppHandle, payload: Value) -> Result<(), String> {
    if let Ok(mut g) = pip_state_slot().lock() {
        *g = payload.clone();
    }
    let payload_json = serde_json::to_string(&payload).unwrap_or_else(|_| "{}".to_string());

    if let Some(w) = app.get_webview_window("mini_pip") {
        let _ = w.emit("pip-update", payload);
        let _ = w.eval(&format!(
            "window.__applyPipUpdate && window.__applyPipUpdate({});",
            payload_json
        ));
        let _ = w.unminimize();
        let _ = w.show();
        let _ = w.set_always_on_top(true);
        return Ok(());
    }

    let pip_w: f64 = 396.0;
    let pip_h: f64 = 142.0;
    let mut builder = WebviewWindowBuilder::new(&app, "mini_pip", WebviewUrl::App("mini-pip.html".into()))
        .title("踢你妈 · 迷你实时记分牌")
        .inner_size(pip_w, pip_h)
        .decorations(false)
        .always_on_top(true)
        .resizable(false)
        .skip_taskbar(false)
        .focused(false)
        .initialization_script(&format!("window.__PIP_INIT = {};", payload_json));

    if let Ok(Some(mon)) = app.primary_monitor() {
        let scale = mon.scale_factor();
        let size = mon.size();
        let pos = mon.position();
        let lx = (pos.x as f64 / scale) + (size.width as f64 / scale) - pip_w - 24.0;
        let ly = (pos.y as f64 / scale) + (size.height as f64 / scale) - pip_h - 72.0;
        if lx >= 0.0 && ly >= 0.0 {
            builder = builder.position(lx, ly);
        }
    }

    let win = builder
        .build()
        .map_err(|e| format!("无法打开迷你悬浮窗: {e}"))?;
    let _ = win.set_always_on_top(true);
    let _ = win.show();
    Ok(())
}

#[tauri::command]
fn close_pip_window(app: tauri::AppHandle) {
    if let Some(w) = app.get_webview_window("mini_pip") {
        if w.close().is_err() {
            let _ = w.destroy();
        }
    }
}

#[tauri::command]
fn pip_start_drag(app: tauri::AppHandle) {
    if let Some(w) = app.get_webview_window("mini_pip") {
        let _ = w.start_dragging();
    }
}

#[tauri::command]
fn focus_main_match(app: tauri::AppHandle, mid: String, title: Option<String>) {
    if let Some(w) = app.get_webview_window("main") {
        let _ = w.unminimize();
        let _ = w.show();
        let _ = w.set_focus();
        let clean = mid.trim();
        if !clean.is_empty() && clean.bytes().all(|b| b.is_ascii_digit()) {
            let _ = w.emit(
                "pip-open-match",
                json!({ "mid": clean, "title": title.unwrap_or_default() }),
            );
        }
    }
}

// ---------------------------------------------------------------- 应用内在线自更新 (多镜像测速 + SHA-256 校验 + Inno 静默重启升级)

const APP_VERSION: &str = env!("CARGO_PKG_VERSION");
const GH_REPO: &str = "AbstractLife6657/KickYoMama";

fn parse_semver_tuple(v: &str) -> (u64, u64, u64) {
    let clean = v.trim().trim_start_matches(['v', 'V']);
    let base = clean.split(['-', '+']).next().unwrap_or("");
    let mut parts = base.split('.').map(|s| s.parse::<u64>().unwrap_or(0));
    (
        parts.next().unwrap_or(0),
        parts.next().unwrap_or(0),
        parts.next().unwrap_or(0),
    )
}

fn is_newer_version(latest: &str, current: &str) -> bool {
    parse_semver_tuple(latest) > parse_semver_tuple(current)
}

fn sanitize_mirror_prefix(raw: Option<String>) -> Option<String> {
    let s = raw?.trim().trim_end_matches('/').to_string();
    if s.is_empty() || s.len() > 160 {
        return None;
    }
    let parsed: tauri::Url = s.parse().ok()?;
    if parsed.scheme() != "https" || parsed.host_str().is_none() {
        return None;
    }
    Some(s)
}

fn allowed_update_url(url: &str, custom_mirror: Option<&str>) -> bool {
    let Ok(parsed) = url.parse::<tauri::Url>() else {
        return false;
    };
    if parsed.scheme() != "https" {
        return false;
    }
    let host = parsed.host_str().unwrap_or("").to_ascii_lowercase();
    if let Some(cm) = custom_mirror {
        if let Ok(cp) = cm.parse::<tauri::Url>() {
            if cp.host_str().unwrap_or("").to_ascii_lowercase() == host {
                return true;
            }
        }
    }
    matches!(
        host.as_str(),
        "github.com"
            | "objects.githubusercontent.com"
            | "release-assets.githubusercontent.com"
            | "raw.githubusercontent.com"
            | "api.github.com"
            | "cdn.jsdelivr.net"
            | "fastly.jsdelivr.net"
            | "gh-proxy.com"
            | "ghfast.top"
            | "ghproxy.io"
            | "mirror.ghproxy.com"
            | "gitee.com"
            | "gitcode.com"
    )
}

fn host_label(url: &str) -> String {
    url.parse::<tauri::Url>()
        .ok()
        .and_then(|u| u.host_str().map(|s| s.to_string()))
        .unwrap_or_else(|| "mirror".to_string())
}

fn curl_fetch_text(url: &str, connect_s: &str, max_s: &str) -> Result<String, String> {
    let sys_proxy = read_windows_system_proxy();
    let modes: Vec<Option<&str>> = match sys_proxy.as_deref() {
        Some(px) => vec![None, Some(px)],
        None => vec![None],
    };
    let mut last_err = format!("HTTP 请求失败 ({})", host_label(url));
    for px in modes {
        let mut cmd = Command::new(curl_exe()?);
        cmd.creation_flags(0x08000000);
        if let Some(p) = px {
            cmd.args(["-x", p]);
        } else {
            for k in ["HTTP_PROXY", "HTTPS_PROXY", "ALL_PROXY", "http_proxy", "https_proxy", "all_proxy"] {
                cmd.env_remove(k);
            }
            cmd.args(["--noproxy", "*"]);
        }
        let o = cmd
            .args([
                "-sSLf",
                "--http1.1",
                "--ssl-no-revoke",
                "--connect-timeout",
                connect_s,
                "--max-time",
                max_s,
                "-H",
                &format!("User-Agent: KickYoMama/{APP_VERSION}"),
                "-H",
                "Accept: application/json",
                url,
            ])
            .stdout(Stdio::piped())
            .stderr(Stdio::piped())
            .output()
            .map_err(|e| format!("网络请求失败: {e}"))?;
        if o.status.success() {
            return String::from_utf8(o.stdout).map_err(|_| "响应不是有效 UTF-8".to_string());
        }
        last_err = format!(
            "HTTP 请求失败 ({}, code={})",
            host_label(url),
            o.status.code().unwrap_or(-1)
        );
    }
    Err(last_err)
}

fn sha256_file_certutil(path: &std::path::Path) -> Result<String, String> {
    let o = Command::new("certutil")
        .creation_flags(0x08000000)
        .args(["-hashfile", &path.to_string_lossy(), "SHA256"])
        .stdout(Stdio::piped())
        .stderr(Stdio::piped())
        .output()
        .map_err(|e| format!("无法调用 certutil 校验: {e}"))?;
    if !o.status.success() {
        return Err("SHA-256 校验命令执行失败".into());
    }
    let out = String::from_utf8_lossy(&o.stdout);
    for line in out.lines() {
        let trimmed: String = line.chars().filter(|c| !c.is_whitespace()).collect();
        if trimmed.len() == 64 && trimmed.bytes().all(|b| b.is_ascii_hexdigit()) {
            return Ok(trimmed.to_ascii_lowercase());
        }
    }
    Err("未能解析安装包 SHA-256".into())
}

#[tauri::command]
fn get_app_version() -> String {
    APP_VERSION.to_string()
}

#[tauri::command]
async fn check_app_update(custom_mirror: Option<String>) -> Result<Value, String> {
    let mirror = sanitize_mirror_prefix(custom_mirror);
    tauri::async_runtime::spawn_blocking(move || {
        let bust = std::time::SystemTime::now()
            .duration_since(std::time::UNIX_EPOCH)
            .map(|d| d.as_secs())
            .unwrap_or(0);
        let raw_manifest = format!("https://raw.githubusercontent.com/{GH_REPO}/main/update.json");
        let raw_fresh = format!("{raw_manifest}?t={bust}");
        let mut candidates: Vec<(&str, String)> = Vec::new();
        if let Some(ref m) = mirror {
            candidates.push(("自定义镜像", format!("{m}/{raw_fresh}")));
        }
        // Prefer non-cached real-time mirrors first so newly published versions appear immediately
        // instead of waiting for jsDelivr's 12-hour @main branch CDN cache.
        candidates.push(("gh-proxy", format!("https://gh-proxy.com/{raw_fresh}")));
        candidates.push(("ghfast 镜像", format!("https://ghfast.top/{raw_fresh}")));
        candidates.push(("GitHub Raw", raw_fresh));
        candidates.push((
            "Fastly CDN",
            format!("https://fastly.jsdelivr.net/gh/{GH_REPO}@main/update.json"),
        ));
        candidates.push((
            "jsDelivr CDN",
            format!("https://cdn.jsdelivr.net/gh/{GH_REPO}@main/update.json"),
        ));

        for (label, url) in candidates {
            if let Ok(txt) = curl_fetch_text(&url, "5", "9") {
                if let Ok(v) = serde_json::from_str::<Value>(&txt) {
                    let latest = v
                        .get("version")
                        .and_then(|x| x.as_str())
                        .unwrap_or("")
                        .trim()
                        .trim_start_matches(['v', 'V']);
                    if !latest.is_empty() {
                        let urls: Vec<String> = v
                            .get("urls")
                            .and_then(|x| x.as_array())
                            .map(|arr| {
                                arr.iter()
                                    .filter_map(|x| x.as_str().map(|s| s.trim().to_string()))
                                    .filter(|s| s.starts_with("https://"))
                                    .collect()
                            })
                            .unwrap_or_default();
                        return Ok(json!({
                            "currentVersion": APP_VERSION,
                            "latestVersion": latest,
                            "hasUpdate": is_newer_version(latest, APP_VERSION),
                            "title": v.get("title").and_then(|x| x.as_str()).unwrap_or(""),
                            "pubDate": v.get("pubDate").and_then(|x| x.as_str()).unwrap_or(""),
                            "notes": v.get("notes").and_then(|x| x.as_str()).unwrap_or(""),
                            "sha256": v.get("sha256").and_then(|x| x.as_str()).unwrap_or(""),
                            "sizeBytes": v.get("sizeBytes").and_then(|x| x.as_u64()).unwrap_or(0),
                            "urls": urls,
                            "source": label,
                            "releaseUrl": format!("https://github.com/{GH_REPO}/releases/latest")
                        }));
                    }
                }
            }
        }

        // Fallback: direct GitHub Releases API
        let api_url = format!("https://api.github.com/repos/{GH_REPO}/releases/latest");
        let txt = curl_fetch_text(&api_url, "6", "12")
            .map_err(|_| "所有更新检测节点暂时不可达，请检查网络或配置加速镜像".to_string())?;
        let rel: Value = serde_json::from_str(&txt).map_err(|_| "GitHub Release JSON 解析失败")?;
        let tag = rel
            .get("tag_name")
            .and_then(|x| x.as_str())
            .unwrap_or("")
            .trim()
            .trim_start_matches(['v', 'V']);
        if tag.is_empty() {
            return Err("未找到有效发布版本号".into());
        }
        let asset = rel
            .get("assets")
            .and_then(|x| x.as_array())
            .and_then(|arr| {
                arr.iter().find(|a| {
                    a.get("name")
                        .and_then(|n| n.as_str())
                        .map(|n| n.to_ascii_lowercase().ends_with(".exe"))
                        .unwrap_or(false)
                })
            });
        let direct = asset
            .and_then(|a| a.get("browser_download_url"))
            .and_then(|u| u.as_str())
            .unwrap_or("");
        let size_bytes = asset
            .and_then(|a| a.get("size"))
            .and_then(|s| s.as_u64())
            .unwrap_or(0);
        let mut urls = Vec::new();
        if !direct.is_empty() {
            urls.push(format!("https://gh-proxy.com/{direct}"));
            urls.push(format!("https://ghfast.top/{direct}"));
            urls.push(direct.to_string());
        }
        Ok(json!({
            "currentVersion": APP_VERSION,
            "latestVersion": tag,
            "hasUpdate": is_newer_version(tag, APP_VERSION),
            "title": rel.get("name").and_then(|x| x.as_str()).unwrap_or(""),
            "pubDate": rel.get("published_at").and_then(|x| x.as_str()).unwrap_or("").get(..10).unwrap_or(""),
            "notes": rel.get("body").and_then(|x| x.as_str()).unwrap_or(""),
            "sha256": "",
            "sizeBytes": size_bytes,
            "urls": urls,
            "source": "GitHub API",
            "releaseUrl": rel.get("html_url").and_then(|x| x.as_str()).unwrap_or("")
        }))
    })
    .await
    .map_err(|_| "更新检查任务中断".to_string())?
}

#[tauri::command]
async fn download_app_update(
    app: tauri::AppHandle,
    urls: Vec<String>,
    version: String,
    expected_sha256: Option<String>,
    expected_size: Option<u64>,
    custom_mirror: Option<String>,
) -> Result<Value, String> {
    let ver = version.trim().trim_start_matches(['v', 'V']).to_string();
    if ver.is_empty()
        || ver.len() > 24
        || !ver.bytes().all(|b| b.is_ascii_digit() || b == b'.')
    {
        return Err("无效的版本号".into());
    }
    let mirror = sanitize_mirror_prefix(custom_mirror);
    let expected_sha = expected_sha256
        .map(|s| s.trim().to_ascii_lowercase())
        .filter(|s| s.len() == 64 && s.bytes().all(|b| b.is_ascii_hexdigit()));
    let exp_total = expected_size.unwrap_or(0);

    let mut queue: Vec<String> = Vec::new();
    let direct_gh = urls
        .iter()
        .find(|u| u.starts_with("https://github.com/"))
        .cloned()
        .unwrap_or_else(|| {
            format!("https://github.com/{GH_REPO}/releases/download/v{ver}/KYM-Setup-v{ver}-x64.exe")
        });
    if let Some(ref m) = mirror {
        queue.push(format!("{m}/{direct_gh}"));
    }
    for u in urls {
        if allowed_update_url(&u, mirror.as_deref()) && !queue.contains(&u) {
            queue.push(u);
        }
    }
    for fallback in [
        format!("https://gh-proxy.com/{direct_gh}"),
        format!("https://ghfast.top/{direct_gh}"),
        direct_gh,
    ] {
        if allowed_update_url(&fallback, mirror.as_deref()) && !queue.contains(&fallback) {
            queue.push(fallback);
        }
    }
    if queue.is_empty() {
        return Err("没有可用的更新包下载地址".into());
    }

    tauri::async_runtime::spawn_blocking(move || {
        let upd_dir = std::env::temp_dir().join("kym-updater");
        std::fs::create_dir_all(&upd_dir).map_err(|e| format!("无法创建临时目录: {e}"))?;
        let final_path = upd_dir.join(format!("KYM-Setup-v{ver}-x64.exe"));
        let part_path = upd_dir.join(format!("KYM-Setup-v{ver}-x64.exe.part"));
        let curl = curl_exe()?;

        let mut last_err = String::from("下载失败");
        for (idx, url) in queue.iter().enumerate() {
            let mhost = host_label(url);
            if idx > 0 {
                let _ = app.emit(
                    "kym-update-progress",
                    json!({ "stage": "switching", "downloaded": 0, "total": exp_total, "percent": 0, "speedBps": 0, "mirror": mhost }),
                );
            }
            let _ = std::fs::remove_file(&part_path);
            let done_flag = Arc::new(AtomicBool::new(false));
            let watch_flag = done_flag.clone();
            let watch_path = part_path.clone();
            let watch_app = app.clone();
            let watch_host = mhost.clone();
            let watcher = std::thread::spawn(move || {
                let mut prev_sz: u64 = 0;
                let mut prev_ts = Instant::now();
                while !watch_flag.load(Ordering::Relaxed) {
                    std::thread::sleep(Duration::from_millis(220));
                    if watch_flag.load(Ordering::Relaxed) {
                        break;
                    }
                    let cur = std::fs::metadata(&watch_path).map(|m| m.len()).unwrap_or(0);
                    let dt = prev_ts.elapsed().as_secs_f64().max(0.05);
                    let spd = if cur >= prev_sz {
                        ((cur - prev_sz) as f64 / dt) as u64
                    } else {
                        0
                    };
                    prev_sz = cur;
                    prev_ts = Instant::now();
                    let pct = if exp_total > 0 {
                        ((cur as f64 / exp_total as f64) * 100.0).min(99.5)
                    } else {
                        0.0
                    };
                    let _ = watch_app.emit(
                        "kym-update-progress",
                        json!({
                            "stage": "downloading",
                            "downloaded": cur,
                            "total": exp_total,
                            "percent": pct,
                            "speedBps": spd,
                            "mirror": watch_host
                        }),
                    );
                }
            });

            let mut dl_cmd = Command::new(&curl);
            dl_cmd.creation_flags(0x08000000);
            let use_sys_px = url.starts_with("https://github.com/")
                .then(|| read_windows_system_proxy())
                .flatten();
            if let Some(ref px) = use_sys_px {
                dl_cmd.args(["-x", px]);
            }
            let status = dl_cmd
                .args([
                    "-fL",
                    "--http1.1",
                    "--ssl-no-revoke",
                    "--silent",
                    "--show-error",
                    "--connect-timeout",
                    "10",
                    "--max-time",
                    "600",
                    "-H",
                    &format!("User-Agent: KickYoMama/{APP_VERSION}"),
                    "-o",
                    &part_path.to_string_lossy(),
                    url,
                ])
                .stdout(Stdio::null())
                .stderr(Stdio::piped())
                .output();
            done_flag.store(true, Ordering::Relaxed);
            let _ = watcher.join();

            let Ok(out) = status else {
                last_err = format!("无法启动下载进程 ({mhost})");
                continue;
            };
            if !out.status.success() {
                last_err = format!("节点 {mhost} 下载中断");
                continue;
            }
            let sz = std::fs::metadata(&part_path).map(|m| m.len()).unwrap_or(0);
            if sz < 5 * 1024 * 1024 {
                last_err = format!("节点 {mhost} 返回文件不完整 ({sz} B)");
                let _ = std::fs::remove_file(&part_path);
                continue;
            }
            // Verify Windows PE header ("MZ")
            let mut magic = [0u8; 2];
            let valid_mz = std::fs::File::open(&part_path)
                .and_then(|mut f| f.read_exact(&mut magic))
                .map(|_| magic == [b'M', b'Z'])
                .unwrap_or(false);
            if !valid_mz {
                last_err = format!("节点 {mhost} 返回内容非有效安装包");
                let _ = std::fs::remove_file(&part_path);
                continue;
            }

            let _ = app.emit(
                "kym-update-progress",
                json!({ "stage": "verifying", "downloaded": sz, "total": sz, "percent": 100, "speedBps": 0, "mirror": mhost }),
            );
            let actual_sha = sha256_file_certutil(&part_path).unwrap_or_default();
            if let Some(ref want) = expected_sha {
                if actual_sha != *want {
                    last_err = format!("安装包 SHA-256 校验不匹配 ({mhost})");
                    let _ = std::fs::remove_file(&part_path);
                    continue;
                }
            }

            let _ = std::fs::remove_file(&final_path);
            std::fs::rename(&part_path, &final_path)
                .map_err(|e| format!("保存更新安装包失败: {e}"))?;
            return Ok(json!({
                "ok": true,
                "path": final_path.to_string_lossy().to_string(),
                "size": sz,
                "sha256": actual_sha,
                "mirror": mhost
            }));
        }
        Err(last_err)
    })
    .await
    .map_err(|_| "更新下载任务中断".to_string())?
}

#[tauri::command]
fn install_app_update(app: tauri::AppHandle, installer_path: String) -> Result<Value, String> {
    let path = PathBuf::from(installer_path.trim());
    let expected_dir = std::env::temp_dir().join("kym-updater");
    let canon_dir = std::fs::canonicalize(&expected_dir).map_err(|_| "更新目录不存在")?;
    let canon_file = std::fs::canonicalize(&path).map_err(|_| "找不到已下载的安装包")?;
    if !canon_file.starts_with(&canon_dir)
        || canon_file
            .extension()
            .and_then(|e| e.to_str())
            .map(|e| !e.eq_ignore_ascii_case("exe"))
            .unwrap_or(true)
    {
        return Err("更新安装包路径校验失败".into());
    }
    Command::new(&canon_file)
        .args([
            "/SILENT",
            "/CLOSEAPPLICATIONS",
            "/RESTARTAPPLICATIONS",
            "/NORESTART",
        ])
        .spawn()
        .map_err(|e| format!("启动安装向导失败: {e}"))?;
    let handle = app.clone();
    std::thread::spawn(move || {
        std::thread::sleep(Duration::from_millis(350));
        handle.exit(0);
    });
    Ok(json!({ "ok": true }))
}

#[tauri::command]
fn win_show(app: tauri::AppHandle) {
    if let Some(w) = app.get_window("main") {
        apply_saved_win_state(&w);
        let _ = w.show();
        let _ = w.set_focus();
    }
}

fn main() {
    // Pre-warm today's match schedule in background while WebView2 initializes!
    std::thread::spawn(|| {
        let url = format!(
            "https://api.dongqiudi.com/data/tab/new/important?start={}%2000:00:00&init=1",
            beijing_today_iso()
        );
        let _ = dqd_fetch_cached(&url, 45);
    });

    tauri::Builder::default()
        .on_window_event(|window, event| {
            if window.label() == "main" {
                match event {
                    tauri::WindowEvent::Resized(_) => {
                        let is_max = window.is_maximized().unwrap_or(false);
                        let is_fs = window.is_fullscreen().unwrap_or(false);
                        let _ = window.emit("win-state-changed", json!({ "maximized": is_max, "fullscreen": is_fs }));
                        save_main_win_state(window);
                    }
                    tauri::WindowEvent::Moved(_) => {
                        save_main_win_state(window);
                    }
                    tauri::WindowEvent::CloseRequested { .. } => {
                        save_main_win_state(window);
                        if let Some(pip) = window.app_handle().get_webview_window("mini_pip") {
                            let _ = pip.close();
                        }
                    }
                    _ => {}
                }
            }
        })
        .setup(|app| {
            // Safety fallback: ensure main window always becomes visible even if frontend init is delayed
            let handle = app.handle().clone();
            std::thread::spawn(move || {
                std::thread::sleep(Duration::from_millis(1200));
                if let Some(w) = handle.get_window("main") {
                    if !w.is_visible().unwrap_or(true) {
                        apply_saved_win_state(&w);
                        let _ = w.show();
                        let _ = w.set_focus();
                    }
                }
            });
            Ok(())
        })
        .invoke_handler(tauri::generate_handler![
            fetch_market,
            load_config,
            save_config,
            open_login_window,
            close_login_window,
            ai_analyze,
            dqd_search,
            dqd_matches,
            dqd_detail,
            dqd_league,
            dqd_news,
            dqd_article,
            dqd_team_members,
            dqd_team_members_v2,
            dqd_team_detail,
            dqd_replay,
            dqd_pitch,
            dqd_fans,
            dqd_fan_comments,
            dqd_comment_replies,
            dqd_match_overview,
            dqd_match_lineup,
            dqd_match_odds,
            dqd_match_tips,
            dqd_match_pre_analysis,
            dqd_match_vote,
            dqd_match_chatroom,
            dqd_match_detail_json,
            dqd_person_detail_json,
            dqd_article_bundle,
            dqd_playing_matches,
            dqd_lottery_matches,
            dqd_video_tabs,
            dqd_ranking_data,
            dqd_league_seasons,
            dqd_standing_season,
            dqd_standing_fast,
            dqd_player_cutout,
            dqd_team_star,
            dqd_fetch_img_b64,
            cache_manage,
            diagnose_network,
            set_network_mode,
            fetch_local_game_db,
            get_app_version,
            check_app_update,
            download_app_update,
            install_app_update,
            get_pip_state,
            open_pip_window,
            close_pip_window,
            pip_start_drag,
            focus_main_match,
            win_minimize,
            win_toggle_maximize,
            win_is_maximized,
            win_toggle_fullscreen,
            win_set_always_on_top,
            win_close,
            win_start_drag,
            win_start_resize,
            win_show
        ])
        .run(tauri::generate_context!())
        .expect("Unable to start Football Studio");
}

#[cfg(test)]
mod tests {
    use super::*;
    use flate2::{write::GzEncoder, Compression};

    #[test]
    fn headers_pass_through() {
        let h =
            parse_headers("Origin: x\r\nAuthorization: y\nX-Custom: z\nlang: zh\nLang: en").unwrap();
        assert_eq!(h.len(), 4);
        assert!(h.iter().any(|(k, v)| k == "Lang" && v == "en"));
        for bad in ["lang: zh\rX: y", "bad", "a b: c"] {
            assert!(parse_headers(bad).is_err(), "{bad}");
        }
    }

    #[test]
    fn auth_headers() {
        let h = build_headers("TOKEN", "123", 1700000000000, "Origin: https://o\nX-A: 1").unwrap();
        let get = |n: &str| {
            h.iter()
                .find(|(k, _)| k.eq_ignore_ascii_case(n))
                .unwrap()
                .1
                .clone()
        };
        assert_eq!(get("requestId"), "TOKEN");
        assert_eq!(get("Origin"), "https://o");
        assert_eq!(get("request-code"), r#"{"panda-bss-source":"2"}"#);
        let c = get("checkId");
        let parts: Vec<&str> = c.split('-').collect();
        assert_eq!(parts[0], "pc");
        assert_eq!(parts[1].len(), 32);
        assert_eq!(parts[2], "123");
        assert_eq!(parts[3], "1700000000000");
        assert!(build_headers("", "1", 1, "").is_err());
    }

    #[test]
    fn url_params() {
        let u = build_url(4, "42", "99", 1234567890123).unwrap();
        assert!(u.ends_with(
            "getMatchOddsInfo1PB?mcid=0&mid=42&cuid=99&newUser=0&isMr=&t=1234567890123"
        ));
        assert!(build_url(3, "", "1", 1).is_err());
    }

    #[test]
    fn gzip_pipeline() {
        let mut e = GzEncoder::new(Vec::new(), Compression::default());
        e.write_all(r#"{"odds":[1.5,2]}"#.as_bytes()).unwrap();
        let b64 = STANDARD.encode(e.finish().unwrap());
        assert!(b64.starts_with("H4sI"));
        let mut reply = json!({});
        handle_envelope(
            json!({"code":"0000000","data":b64,"msg":"","ts":1}),
            &mut reply,
        );
        assert_eq!(reply["data"]["odds"][0], json!(1.5));
        let mut bad = json!({});
        handle_envelope(json!({"code":"0401013","msg":"x"}), &mut bad);
        assert!(bad["error"].as_str().unwrap().contains("0401013"));
    }

    #[test]
    fn maybe_gunzip_handles_gzip_and_plain() {
        let plain = br#"{"ok":true,"msg":"hello"}"#;
        assert_eq!(maybe_gunzip(plain), plain);
        let mut e = GzEncoder::new(Vec::new(), Compression::default());
        e.write_all(plain).unwrap();
        let gz = e.finish().unwrap();
        assert_eq!(maybe_gunzip(&gz), plain);
    }
}

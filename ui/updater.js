// ============================================================================
// KYM IN-APP AUTO-UPDATER (Multi-Mirror China CDN + Silent Inno Setup Upgrade)
// ============================================================================
window.KymUpdater = (() => {
  'use strict';

  const DEFAULT_VERSION = '0.3.3';
  let currentVer = DEFAULT_VERSION;
  let lastInfo = null;
  let checking = false;
  let downloading = false;
  let downloadedPath = '';
  let unlistenProgress = null;

  const isAutoOn = () => localStorage.kymAutoUpdate !== '0';
  const getMirror = () => String(localStorage.kymUpdateMirror || '').trim();
  const getSkipped = () => String(localStorage.kymSkippedVer || '').trim();

  function fmtBytes(b) {
    const n = Number(b) || 0;
    if (n <= 0) return '0 B';
    if (n >= 1048576) return (n / 1048576).toFixed(1) + ' MB';
    if (n >= 1024) return (n / 1024).toFixed(0) + ' KB';
    return n + ' B';
  }

  function renderNotesHtml(raw) {
    const lines = String(raw || '').split(/\r?\n/).map(s => s.trim()).filter(Boolean);
    if (!lines.length) return '<p class="muted">包含最新功能优化与问题修复。</p>';
    const out = [];
    let inList = false;
    for (const ln of lines) {
      if (/^#{1,4}\s+/.test(ln)) {
        if (inList) { out.push('</ul>'); inList = false; }
        out.push('<h4 class="upd-h4">' + esc(ln.replace(/^#{1,4}\s+/, '')) + '</h4>');
      } else if (/^[-*•]\s+/.test(ln)) {
        if (!inList) { out.push('<ul class="upd-ul">'); inList = true; }
        const txt = esc(ln.replace(/^[-*•]\s+/, '')).replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>').replace(/`([^`]+)`/g, '<code>$1</code>');
        out.push('<li>' + txt + '</li>');
      } else {
        if (inList) { out.push('</ul>'); inList = false; }
        const txt = esc(ln).replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>').replace(/`([^`]+)`/g, '<code>$1</code>');
        out.push('<p class="upd-p">' + txt + '</p>');
      }
    }
    if (inList) out.push('</ul>');
    return out.join('');
  }

  function renderTopBadge(info) {
    let btn = document.getElementById('kymUpdBadge');
    if (!info || !info.hasUpdate) {
      if (btn) btn.remove();
      return;
    }
    if (!btn) {
      const anchor = document.querySelector('.hdr-right');
      if (!anchor) return;
      btn = document.createElement('button');
      btn.id = 'kymUpdBadge';
      btn.type = 'button';
      btn.className = 'kym-upd-badge';
      btn.onclick = () => openUpdateModal(lastInfo);
      anchor.insertBefore(btn, anchor.firstChild);
    }
    btn.title = '发现新版本 v' + info.latestVersion + '，点击一键升级';
    btn.innerHTML = '<i class="dot ok pulse"></i><span>新版 v' + esc(info.latestVersion) + '</span>';
  }

  async function ensureProgressListener() {
    if (unlistenProgress) return;
    const ev = window.__TAURI__?.event;
    if (!ev || typeof ev.listen !== 'function') return;
    try {
      unlistenProgress = await ev.listen('kym-update-progress', (e) => {
        const p = e?.payload || {};
        updateProgressDom(p);
      });
    } catch {}
  }

  function updateProgressDom(p) {
    const wrap = document.getElementById('kymUpdProg');
    if (!wrap) return;
    wrap.hidden = false;
    const bar = document.getElementById('kymUpdBar');
    const pctEl = document.getElementById('kymUpdPct');
    const metaEl = document.getElementById('kymUpdMeta');
    const stage = String(p.stage || 'downloading');
    const pct = Math.max(0, Math.min(100, Number(p.percent) || 0));
    if (bar) bar.style.width = (stage === 'verifying' || stage === 'ready' ? 100 : pct).toFixed(1) + '%';
    if (pctEl) {
      pctEl.textContent = stage === 'verifying' ? '校验完整性…'
        : stage === 'ready' ? '100% · 校验通过'
        : stage === 'switching' ? '切换镜像节点…'
        : (pct > 0 ? pct.toFixed(0) + '%' : '连接中…');
    }
    if (metaEl) {
      const dl = fmtBytes(p.downloaded || 0);
      const tot = p.total > 0 ? ' / ' + fmtBytes(p.total) : '';
      const spd = p.speedBps > 0 ? ' · ' + fmtBytes(p.speedBps) + '/s' : '';
      const mir = p.mirror ? ' · 节点: ' + p.mirror : '';
      metaEl.textContent = stage === 'switching'
        ? ('当前节点较慢，自动切换至 ' + (p.mirror || '备用镜像') + '…')
        : stage === 'verifying'
        ? '正在校验安装包 SHA-256 签名…'
        : stage === 'ready'
        ? '下载完成，即将静默覆盖安装并自动重启…'
        : (dl + tot + spd + mir);
    }
  }

  function openUpdateModal(info) {
    const d = info || lastInfo;
    if (!d) return;
    const sizeTxt = d.sizeBytes > 0 ? fmtBytes(d.sizeBytes) : '约 31 MB';
    const pubTxt = d.pubDate ? (' · 发布于 ' + esc(d.pubDate)) : '';
    show('<div class="kym-upd-modal">'
      + '<div class="upd-hero">'
        + '<div class="upd-badge-row">'
          + '<span class="pill ok">🚀 发现新版本</span>'
          + '<span class="upd-ver">v' + esc(d.currentVersion || currentVer) + ' <i>→</i> <b>v' + esc(d.latestVersion) + '</b></span>'
          + '<span class="muted" style="font-size:12px">' + sizeTxt + pubTxt + '</span>'
        + '</div>'
        + '<h3 class="upd-title">' + esc(d.title || ('踢你妈 KYM v' + d.latestVersion)) + '</h3>'
        + '<div class="upd-tip">点击下方按钮即可在软件内自动高速下载、校验并静默升级，升级后自动重启并完整保留你的收藏、设置与本地游戏战绩。</div>'
      + '</div>'
      + '<div class="upd-notes">' + renderNotesHtml(d.notes) + '</div>'
      + '<div class="upd-prog" id="kymUpdProg" hidden>'
        + '<div class="upd-prog-top"><span id="kymUpdMeta">准备连接加速节点…</span><b id="kymUpdPct">0%</b></div>'
        + '<div class="upd-prog-track"><i id="kymUpdBar" style="width:0%"></i></div>'
      + '</div>'
      + '<div class="upd-err" id="kymUpdErr" hidden></div>'
      + '<div class="upd-actions">'
        + '<button type="button" class="btn-ghost" onclick="KymUpdater.skipVersion(\'' + esc(d.latestVersion) + '\')">忽略此版本</button>'
        + '<button type="button" class="btn-ghost" onclick="$(\'#info\').close()">稍后提醒</button>'
        + '<span class="sp"></span>'
        + '<button type="button" class="btn" id="kymUpdStartBtn" onclick="KymUpdater.startDownload()">⬇ 立即下载并更新</button>'
      + '</div>'
    + '</div>');
    const h3 = document.querySelector('#info > .row > h3');
    if (h3) {
      h3.textContent = '🚀 踢你妈 KYM · 软件在线更新';
      document.querySelector('#info')?.addEventListener('close', () => { h3.textContent = '提示'; }, { once: true });
    }
  }

  async function startDownload() {
    if (downloading || !lastInfo) return;
    downloading = true;
    const btn = document.getElementById('kymUpdStartBtn');
    const errEl = document.getElementById('kymUpdErr');
    if (errEl) { errEl.hidden = true; errEl.textContent = ''; }
    if (btn) { btn.disabled = true; btn.textContent = '正在下载更新包…'; }
    await ensureProgressListener();
    updateProgressDom({ stage: 'downloading', downloaded: 0, total: lastInfo.sizeBytes || 0, percent: 1, speedBps: 0, mirror: '多源自动测速' });
    try {
      const res = await invoke('download_app_update', {
        urls: Array.isArray(lastInfo.urls) ? lastInfo.urls : [],
        version: String(lastInfo.latestVersion || ''),
        expectedSha256: lastInfo.sha256 || null,
        expectedSize: lastInfo.sizeBytes || null,
        customMirror: getMirror() || null
      });
      downloadedPath = res?.path || '';
      updateProgressDom({ stage: 'ready', downloaded: res?.size || lastInfo.sizeBytes || 0, total: res?.size || lastInfo.sizeBytes || 0, percent: 100 });
      if (btn) btn.textContent = '正在安装并自动重启…';
      setTimeout(async () => {
        try {
          await invoke('install_app_update', { installerPath: downloadedPath });
        } catch (instErr) {
          downloading = false;
          if (btn) { btn.disabled = false; btn.textContent = '重试安装'; }
          if (errEl) { errEl.hidden = false; errEl.textContent = '拉起安装器失败：' + String(instErr); }
        }
      }, 650);
    } catch (e) {
      downloading = false;
      if (btn) { btn.disabled = false; btn.textContent = '↻ 重试下载'; }
      if (errEl) {
        errEl.hidden = false;
        errEl.innerHTML = '下载失败：' + esc(String(e)) + '。可在设置中填写国内加速镜像前缀，或手动访问 <a href="https://github.com/AbstractLife6657/KickYoMama/releases/latest" target="_blank" style="color:#6ee7b7;text-decoration:underline">GitHub Releases</a>。';
      }
    }
  }

  function skipVersion(ver) {
    try { localStorage.kymSkippedVer = String(ver || ''); } catch {}
    document.querySelector('#info')?.close();
    renderTopBadge(null);
    if (typeof showToast === 'function') showToast('已忽略 v' + ver + ' 提醒，后续可在设置中手动检查更新', 'info');
  }

  async function check(manual = false) {
    if (checking) return lastInfo;
    checking = true;
    const stBtn = document.getElementById('kymUpdCheckBtn');
    const stTxt = document.getElementById('kymUpdStatusTxt');
    if (stBtn) { stBtn.disabled = true; stBtn.textContent = '检查中…'; }
    if (stTxt && manual) stTxt.textContent = '正在通过国内高速节点检测最新版本…';
    try {
      const info = await invoke('check_app_update', { customMirror: getMirror() || null });
      if (info?.currentVersion) currentVer = info.currentVersion;
      lastInfo = info;
      renderTopBadge(info);
      if (info?.hasUpdate) {
        if (stTxt) stTxt.innerHTML = '当前 <b>v' + esc(currentVer) + '</b> · <span style="color:#4ade80;font-weight:700">发现新版 v' + esc(info.latestVersion) + '</span>';
        const skipped = getSkipped();
        if (manual || skipped !== String(info.latestVersion)) {
          // Avoid interrupting if another modal is currently open during silent startup check
          const dlg = document.querySelector('#info');
          if (manual || !dlg || !dlg.open) openUpdateModal(info);
        }
      } else {
        if (stTxt) stTxt.textContent = '当前已是最新版本 v' + currentVer + (info?.source ? (' · 节点: ' + info.source) : '');
        if (manual && typeof showToast === 'function') showToast('✅ 当前已是最新版本 v' + currentVer, 'ok');
      }
      return info;
    } catch (e) {
      if (stTxt) stTxt.textContent = '检测失败（' + String(e).slice(0, 60) + '）';
      if (manual && typeof showToast === 'function') showToast('检查更新失败：' + String(e).slice(0, 80), 'warn');
      return null;
    } finally {
      checking = false;
      if (stBtn) { stBtn.disabled = false; stBtn.textContent = lastInfo?.hasUpdate ? ('立即更新 v' + lastInfo.latestVersion) : '检查更新'; }
    }
  }

  function toggleAuto() {
    try { localStorage.kymAutoUpdate = isAutoOn() ? '0' : '1'; } catch {}
    if (typeof openHubSettings === 'function') openHubSettings();
  }

  function saveMirror(val) {
    const v = String(val || '').trim().replace(/\/+$/, '');
    try {
      if (v) localStorage.kymUpdateMirror = v;
      else localStorage.removeItem('kymUpdateMirror');
    } catch {}
    if (typeof showToast === 'function') showToast(v ? ('已保存自定义加速镜像：' + v) : '已恢复默认多源国内加速节点', 'ok');
  }

  function getSettingsCardHtml() {
    const autoOn = isAutoOn();
    const hasUpd = !!(lastInfo && lastInfo.hasUpdate);
    const statusLine = hasUpd
      ? ('当前 v' + esc(currentVer) + ' · <b style="color:#4ade80">发现新版 v' + esc(lastInfo.latestVersion) + '</b>')
      : ('当前版本 v' + esc(currentVer) + ' · 内置 jsDelivr / 国内镜像多节点自动测速');
    return '<div class="dp-set-card" style="flex-direction:column;align-items:stretch;gap:9px">'
      + '<div class="row" style="gap:10px">'
        + '<div class="sp"><b>🚀 软件在线推送与静默自更新</b><div class="muted" id="kymUpdStatusTxt">' + statusLine + '</div></div>'
        + '<button type="button" class="' + (autoOn ? 'btn' : 'btn-ghost') + '" onclick="KymUpdater.toggleAuto()" title="开启后启动软件自动推送新版本">' + (autoOn ? '自动推送开' : '自动推送关') + '</button>'
        + '<button type="button" id="kymUpdCheckBtn" class="' + (hasUpd ? 'btn' : 'btn-ghost') + '" onclick="' + (hasUpd ? 'KymUpdater.openUpdateModal()' : 'KymUpdater.check(true)') + '">' + (hasUpd ? ('升级 v' + esc(lastInfo.latestVersion)) : '检查更新') + '</button>'
      + '</div>'
      + '<div class="row" style="gap:8px;padding-top:4px;border-top:1px solid rgba(255,255,255,.06)">'
        + '<span class="muted" style="font-size:11.5px;white-space:nowrap">自定义加速前缀（可选）</span>'
        + '<input type="text" class="inp" style="flex:1;height:28px;font-size:11.5px;padding:0 9px" placeholder="留空使用内置多源镜像，如 https://gh-proxy.com" value="' + esc(getMirror()) + '" onchange="KymUpdater.saveMirror(this.value)">'
      + '</div>'
    + '</div>';
  }

  // Boot: read Rust package version & run silent auto-check 3.5s after launch
  if (typeof window !== 'undefined') {
    window.addEventListener('DOMContentLoaded', () => {
      if (typeof invoke === 'function') {
        invoke('get_app_version').then(v => { if (v) currentVer = String(v); }).catch(() => {});
      }
      if (isAutoOn()) {
        setTimeout(() => {
          if (typeof invoke === 'function') check(false);
        }, 3500);
      }
    });
  }

  return {
    getVersion: () => currentVer,
    getLastInfo: () => lastInfo,
    check, openUpdateModal, startDownload, skipVersion,
    toggleAuto, saveMirror, getSettingsCardHtml
  };
})();

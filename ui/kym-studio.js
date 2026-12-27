/* ============================================================================
   踢你妈 KYM Studio · Creative Desktop Engine
   Boss Key · Multi-Screen UCL Wall · Club Themes · Ambient Audio
   HD Poster Generator · Lightbox · Meme Universe (Spurs/Chelsea)
   DeepSeek Commentator TTS · Personal Annual Football Profile
   ============================================================================ */
window.KymStudio = (() => {
  'use strict';

  const CLUB_THEMES = [
    { id: 'emerald',    name: '经典绿茵', dot: '#4ade80' },
    { id: 'realmadrid', name: '皇家马德里', dot: '#facc15' },
    { id: 'barca',      name: '巴塞罗那', dot: '#60a5fa' },
    { id: 'arsenal',    name: '阿森纳',   dot: '#fb7185' },
    { id: 'mancity',    name: '曼城',     dot: '#38bdf8' },
    { id: 'liverpool',  name: '利物浦',   dot: '#ef4444' },
    { id: 'bayern',     name: '拜仁慕尼黑', dot: '#dc2626' },
    { id: 'milan',      name: 'AC米兰',   dot: '#f43f5e' },
    { id: 'juventus',   name: '尤文图斯', dot: '#e2e8f0' },
  ];

  const COMMENTATOR_PERSONAS = [
    { id: 'zhanjun', name: '🔥 詹俊激情流', rate: 1.12, pitch: 1.08, prompt: '用詹俊标志性的激情、数据精准、冷知识丰富的英超解说口吻（如“家有鲁小胖”“这球进了！死角！”）点评这场比赛，控制在220字以内。' },
    { id: 'hewei',   name: '🌙 贺炜诗人流', rate: 0.94, pitch: 0.96, prompt: '用贺炜充满人文情怀与足球诗意的解说口吻（引用人生、命运、绿茵浪漫感）点评这场比赛，控制在220字以内。' },
    { id: 'donglu',  name: '🎯 董路大脚战术流', rate: 1.05, pitch: 1.0, prompt: '用董路接地气、犀利直白、聚焦防反与身体对抗的解说风格点评这场比赛（带战术拆解和金句），控制在220字以内。' },
    { id: 'tieba',   name: '😈 贴吧阴阳流', rate: 1.08, pitch: 1.05, prompt: '用足球贴吧/虎扑高赞神评的幽默阴阳怪气、戏谑玩梗风格点评这场比赛（禁止脏话人身攻击，保持幽默机智），控制在220字以内。' },
  ];

  const SPURS_FINALS = [
    { year: '2021', comp: '联赛杯决赛', fullComp: '英格兰联赛杯决赛', opp: '曼城', score: '0 - 1', line: '热刺 0 - 1 曼城', img: 'assets/meme/spurs-2021.jpg', note: '决赛前 6 天神奇解雇穆里尼奥，梅森救火惜败' },
    { year: '2019', comp: '欧冠决赛', fullComp: '欧冠决赛（马德里）', opp: '利物浦', score: '0 - 2', line: '热刺 0 - 2 利物浦', img: 'assets/meme/spurs-2019.jpg', note: '开场 23 秒手球送点，痛失队史首座大耳朵杯' },
    { year: '2017', comp: '英超亚军', fullComp: '2016/17 英超联赛', opp: '切尔西', score: '86 分', line: '总积分 <b>86</b> 分', img: 'assets/meme/spurs-2017.jpg', note: '队史最高积分依然无冠，白鹿巷告别季成绝响' },
    { year: '2015', comp: '联赛杯决赛', fullComp: '英格兰联赛杯决赛', opp: '切尔西', score: '0 - 2', line: '热刺 0 - 2 切尔西', img: 'assets/meme/spurs-2015.jpg', note: '温布利再饮恨，奖杯柜继续吃灰' },
    { year: '2008', comp: '联赛杯冠军', fullComp: '2008 英格兰联赛杯', opp: '切尔西', score: '2 - 1', line: '热刺 2 - 1 切尔西', img: '', note: '最后一座英格兰本土一线队正式赛事锦标' },
  ];

  // ---- Telemetry & Personal Annual Profile ----
  function loadTelemetry() {
    try {
      return Object.assign({
        matchesViewed: 0, articlesRead: 0, cr7Visits: 0, utdVisits: 0,
        spursVisits: 0, chelseaVisits: 0, postersCreated: 0,
        bossKeyUsed: 0, multiWallUsed: 0, ttsUsed: 0, teams: {}, players: {}
      }, JSON.parse(localStorage.kym_user_telemetry || '{}'));
    } catch { return { matchesViewed: 0, articlesRead: 0, cr7Visits: 0, utdVisits: 0, spursVisits: 0, chelseaVisits: 0, postersCreated: 0, bossKeyUsed: 0, multiWallUsed: 0, ttsUsed: 0, teams: {}, players: {} }; }
  }
  let tele = loadTelemetry();
  function saveTele() { try { localStorage.kym_user_telemetry = JSON.stringify(tele); } catch {} }
  function track(key, label) {
    if (typeof tele[key] === 'number') tele[key]++;
    if (key === 'team' && label) tele.teams[label] = (tele.teams[label] || 0) + 1;
    if (key === 'player' && label) tele.players[label] = (tele.players[label] || 0) + 1;
    saveTele();
  }

  // ---- 1. Club Theme Engine ----
  let clubTheme = (() => { try { return localStorage.kymClubTheme || 'emerald'; } catch { return 'emerald'; } })();
  function applyClubTheme(id, notify = false) {
    const ok = CLUB_THEMES.some(t => t.id === id) ? id : 'emerald';
    clubTheme = ok;
    document.documentElement.dataset.clubTheme = ok;
    try { localStorage.kymClubTheme = ok; } catch {}
    if (notify && typeof showToast === 'function') {
      const t = CLUB_THEMES.find(x => x.id === ok);
      showToast('主队应援色已切换', '当前皮肤：' + (t?.name || ok), '🎨');
    }
  }
  function getClubThemesHtml() {
    return '<div class="ks-club-pills">' + CLUB_THEMES.map(t =>
      '<button type="button" class="ks-club-pill' + (clubTheme === t.id ? ' on' : '') + '" onclick="KymStudio.applyClubTheme(\'' + t.id + '\',true);if(typeof openHubSettings===\'function\')openHubSettings()">'
      + '<i style="background:' + t.dot + '"></i>' + t.name + '</button>'
    ).join('') + '</div>';
  }

  // ---- 2. Procedural Ambient Sound Engine (Zero Audio Files!) ----
  let ambEnabled = (() => { try { return localStorage.kymAmbientSound === '1'; } catch { return false; } })();
  let ambCtx = null, ambGain = null, ambSrc = null, ambMode = '';
  function stopAmbient() {
    try { if (ambSrc) { ambSrc.stop(); ambSrc.disconnect(); } } catch {}
    ambSrc = null; ambMode = '';
  }
  function startAmbient(kind) {
    if (!ambEnabled) { stopAmbient(); return; }
    if (ambMode === kind && ambSrc) return;
    stopAmbient();
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      if (!ambCtx) ambCtx = new AC();
      if (ambCtx.state === 'suspended') ambCtx.resume().catch(() => {});
      const sr = ambCtx.sampleRate;
      const buf = ambCtx.createBuffer(1, sr * 3, sr);
      const data = buf.getChannelData(0);
      let last = 0;
      for (let i = 0; i < data.length; i++) {
        const w = Math.random() * 2 - 1;
        last = (last + 0.04 * w) / 1.04; // smooth rain / crowd brown noise
        data[i] = last * (kind === 'utd' ? 2.4 : 1.4);
      }
      const src = ambCtx.createBufferSource();
      src.buffer = buf; src.loop = true;
      const flt = ambCtx.createBiquadFilter();
      flt.type = kind === 'utd' ? 'bandpass' : 'lowpass';
      flt.frequency.value = kind === 'utd' ? 1150 : 210;
      flt.Q.value = kind === 'utd' ? 0.55 : 0.9;
      const g = ambCtx.createGain();
      g.gain.setValueAtTime(0.001, ambCtx.currentTime);
      g.gain.exponentialRampToValueAtTime(kind === 'utd' ? 0.065 : 0.045, ambCtx.currentTime + 0.8);
      src.connect(flt); flt.connect(g); g.connect(ambCtx.destination);
      src.start();
      ambSrc = src; ambGain = g; ambMode = kind;
    } catch {}
  }
  function playClockTick() {
    if (!ambEnabled) return;
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      if (!ambCtx) ambCtx = new AC();
      const t = ambCtx.currentTime;
      const o = ambCtx.createOscillator(), g = ambCtx.createGain();
      o.type = 'triangle'; o.frequency.setValueAtTime(920, t); o.frequency.exponentialRampToValueAtTime(180, t + 0.025);
      g.gain.setValueAtTime(0.035, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.03);
      o.connect(g); g.connect(ambCtx.destination); o.start(t); o.stop(t + 0.032);
    } catch {}
  }
  function syncAmbientForTab(tab) {
    if (!ambEnabled) { stopAmbient(); return; }
    if (tab === 'utd') startAmbient('utd');
    else if (tab === 'cr7' || tab === 'spurs') startAmbient('cr7');
    else stopAmbient();
  }
  function toggleAmbient() {
    ambEnabled = !ambEnabled;
    try { localStorage.kymAmbientSound = ambEnabled ? '1' : '0'; } catch {}
    if (ambEnabled) syncAmbientForTab(typeof dqdTab !== 'undefined' ? dqdTab : '');
    else stopAmbient();
    if (typeof showToast === 'function') showToast('沉浸环境音效', ambEnabled ? '已开启（雨夜老特拉福德 / 机械翻页声）' : '已静音关闭', '🌧');
    return ambEnabled;
  }

  // ---- 3. Fullscreen Image / GIF Lightbox ----
  let lbGallery = [], lbIdx = 0, lbScale = 1;
  function closeLightbox() { document.querySelector('#ksLightbox')?.remove(); }
  function renderLightbox() {
    let el = document.querySelector('#ksLightbox');
    if (!el) {
      el = document.createElement('div');
      el.id = 'ksLightbox';
      el.className = 'ks-lb';
      document.body.appendChild(el);
    }
    const cur = lbGallery[lbIdx] || { src: '', cap: '' };
    el.innerHTML = ''
      + '<div class="ks-lb-bar">'
        + '<button type="button" class="btn-ghost" onclick="KymStudio.zoomLightbox(0.25)">＋ 放大</button>'
        + '<button type="button" class="btn-ghost" onclick="KymStudio.zoomLightbox(-0.25)">－ 缩小</button>'
        + '<button type="button" class="btn-ghost" onclick="KymStudio.closeLightbox()">✕ 关闭 (Esc)</button>'
      + '</div>'
      + (lbGallery.length > 1 ? '<button type="button" class="ks-lb-nav prev" onclick="KymStudio.stepLightbox(-1)">‹</button><button type="button" class="ks-lb-nav next" onclick="KymStudio.stepLightbox(1)">›</button>' : '')
      + '<div class="ks-lb-stage" onclick="if(event.target===this)KymStudio.closeLightbox()"><img id="ksLbImg" referrerpolicy="no-referrer" src="' + esc(cur.src) + '" style="transform:scale(' + lbScale + ')"></div>'
      + '<div class="ks-lb-cap">' + (lbGallery.length > 1 ? ((lbIdx + 1) + ' / ' + lbGallery.length + ' · ') : '') + esc(cur.cap || '滚轮缩放 · 左右键切图 · Esc 关闭') + '</div>';
    el.onwheel = (e) => { e.preventDefault(); zoomLightbox(e.deltaY < 0 ? 0.18 : -0.18); };
  }
  function openLightbox(src, gallery) {
    if (!src) return;
    lbGallery = Array.isArray(gallery) && gallery.length ? gallery : [{ src, cap: '' }];
    lbIdx = Math.max(0, lbGallery.findIndex(x => x.src === src));
    lbScale = 1;
    renderLightbox();
  }
  function stepLightbox(d) {
    if (!lbGallery.length) return;
    lbIdx = (lbIdx + d + lbGallery.length) % lbGallery.length;
    lbScale = 1;
    renderLightbox();
  }
  function zoomLightbox(delta) {
    lbScale = Math.max(0.5, Math.min(3.2, +(lbScale + delta).toFixed(2)));
    const img = document.querySelector('#ksLbImg');
    if (img) img.style.transform = 'scale(' + lbScale + ')';
  }

  // ---- 4. Boss Key: Instant VS Code / Cargo Build Disguise (Ctrl+Shift+B) ----
  let bossTimer = null;
  function getStealthScoreTag() {
    try {
      const m = (typeof dqdMatchesData !== 'undefined' && Array.isArray(dqdMatchesData?.list))
        ? (dqdMatchesData.list.find(x => x.status === 'Playing') || dqdMatchesData.list[0]) : null;
      if (m) {
        const a = String(m.team_A_name || 'HM').slice(0, 2);
        const b = String(m.team_B_name || 'AW').slice(0, 2);
        return 'build-' + a + (m.fs_A ?? 0) + '-' + b + (m.fs_B ?? 0) + (m.minute ? ('-' + m.minute + 'm') : '');
      }
    } catch {}
    return 'v0.3.0-release';
  }
  function toggleBossKey() {
    const existing = document.querySelector('#kymBossMask');
    if (existing) {
      clearInterval(bossTimer); bossTimer = null;
      existing.remove();
      return;
    }
    track('bossKeyUsed');
    stopAmbient();
    try { window.speechSynthesis?.cancel(); } catch {}
    const el = document.createElement('div');
    el.id = 'kymBossMask';
    el.className = 'ks-boss';
    const logs = [
      '   Compiling serde_json v1.0.132',
      '   Compiling tokio-runtime v1.41.0',
      '   Compiling tauri-runtime-wry v2.1.4',
      '   Checking telemetry::pipeline::aggregator (0 warnings)',
      '   Running cargo test --workspace --offline --locked',
      '   test core::cache::lru_eviction ... ok',
      '   test net::pool::keepalive_retry ... ok',
      '   Finished `release` profile [optimized] target(s) in 14.82s',
    ];
    el.innerHTML = ''
      + '<div class="ks-boss-top"><span>Visual Studio Code</span><span style="opacity:.6">File  Edit  Selection  View  Go  Run  Terminal  Help</span><span style="margin-left:auto;opacity:.6">telemetry-engine — Workspace</span></div>'
      + '<div class="ks-boss-main">'
        + '<div class="ks-boss-side">'
          + '<div class="ks-boss-f" style="font-weight:700;color:#fff;margin-bottom:4px">▾ EXPLORER</div>'
          + '<div class="ks-boss-f on">  rs  main.rs</div>'
          + '<div class="ks-boss-f">  rs  aggregator.rs</div>'
          + '<div class="ks-boss-f">  rs  cache_lru.rs</div>'
          + '<div class="ks-boss-f">  ts  metrics_view.ts</div>'
          + '<div class="ks-boss-f">  toml Cargo.toml</div>'
        + '</div>'
        + '<div class="ks-boss-work">'
          + '<div class="ks-boss-tabs"><div class="ks-boss-tab on">src/main.rs</div><div class="ks-boss-tab">Cargo.toml</div></div>'
          + '<div class="ks-boss-code">'
            + '<span style="color:#569cd6">use</span> std::sync::{Arc, Mutex};\n'
            + '<span style="color:#569cd6">use</span> std::time::{Duration, Instant};\n\n'
            + '<span style="color:#6a9955">/// High-throughput deterministic stream scheduler with bounded memory footprint</span>\n'
            + '<span style="color:#569cd6">pub struct</span> <span style="color:#4ec9b0">PipelineScheduler</span> {\n'
            + '    window_ms: <span style="color:#4ec9b0">u64</span>,\n'
            + '    active_nodes: Arc&lt;Mutex&lt;Vec&lt;String&gt;&gt;&gt;,\n'
            + '    last_checkpoint: Instant,\n'
            + '}\n\n'
            + '<span style="color:#569cd6">impl</span> <span style="color:#4ec9b0">PipelineScheduler</span> {\n'
            + '    <span style="color:#569cd6">pub fn</span> <span style="color:#dcdcaa">reconcile_batch</span>(&amp;<span style="color:#569cd6">mut</span> self, delta: <span style="color:#4ec9b0">usize</span>) -&gt; Result&lt;<span style="color:#4ec9b0">usize</span>, String&gt; {\n'
            + '        <span style="color:#c586c0">if</span> delta == 0 { <span style="color:#c586c0">return</span> Ok(0); }\n'
            + '        self.last_checkpoint = Instant::now();\n'
            + '        Ok(delta.saturating_mul(2))\n'
            + '    }\n'
            + '}'
          + '</div>'
          + '<div class="ks-boss-term" id="ksBossTerm">' + logs.join('\n') + '</div>'
        + '</div>'
      + '</div>'
      + '<div class="ks-boss-stat">'
        + '<span>⎇ main*</span><span>⊗ 0  ⚠ 0</span>'
        + '<span id="ksBossScoreTag" title="Ctrl+Shift+B 返回">' + esc(getStealthScoreTag()) + '</span>'
        + '<button type="button" class="ks-boss-exit" onclick="KymStudio.toggleBossKey()" title="快捷键 Ctrl+Shift+B 恢复">UTF-8 · Rust</button>'
      + '</div>';
    document.body.appendChild(el);
    let step = 0;
    bossTimer = setInterval(() => {
      const term = document.querySelector('#ksBossTerm');
      if (!term) return;
      step++;
      const t = new Date().toLocaleTimeString('en-GB', { hour12: false });
      term.textContent += '\n[' + t + '] worker#' + ((step % 4) + 1) + ' synced shard ' + (1000 + step * 7) + ' (1.8ms)';
      term.scrollTop = term.scrollHeight;
      const stag = document.querySelector('#ksBossScoreTag');
      if (stag) stag.textContent = getStealthScoreTag();
    }, 2800);
  }

  // ---- 5. Multi-Screen UCL Command Wall (4 / 6 Grid) ----
  let wallCols = 4, wallTimer = null, wallScores = new Map();
  function closeMultiWall() {
    clearInterval(wallTimer); wallTimer = null;
    document.querySelector('#ksMultiWall')?.remove();
  }
  async function refreshMultiWall() {
    const grid = document.querySelector('#ksWallGrid');
    if (!grid) return;
    let pool = [];
    try {
      const res = await invoke('dqd_playing_matches');
      const live = Array.isArray(res) ? res : (res && typeof res === 'object' ? Object.values(res) : []);
      pool = live.filter(x => x && x.match_id && (x.team_A_name || x.team_B_name));
    } catch {}
    if (pool.length < wallCols && typeof dqdMatchesData !== 'undefined' && Array.isArray(dqdMatchesData?.list)) {
      const seen = new Set(pool.map(x => String(x.match_id)));
      const extra = dqdMatchesData.list.filter(x => x && x.match_id && !seen.has(String(x.match_id)) && (typeof isFootballMatch !== 'function' || isFootballMatch(x)));
      pool = pool.concat(extra);
    }
    const shown = pool.slice(0, wallCols);
    if (!shown.length) {
      grid.innerHTML = '<div class="blank" style="grid-column:1/-1"><h3>当前暂无可监控的比赛</h3>请先刷新比赛中心赛程后再打开多屏监控墙。</div>';
      return;
    }
    const details = await Promise.all(shown.map(m => invoke('dqd_match_detail_json', { id: String(m.match_id) }).catch(() => null)));
    let anyGoal = false;
    grid.className = 'ks-wall-grid ' + (wallCols === 6 ? 'g6' : 'g4');
    grid.innerHTML = shown.map((m, idx) => {
      const mid = String(m.match_id);
      const det = details[idx];
      const ms = det?.matchSample || m;
      const isLive = ms.status === 'Playing', isDone = ms.status === 'Played';
      const sc = (isLive || isDone) && ms.fs_A !== '' && ms.fs_A != null ? (ms.fs_A + ' - ' + ms.fs_B) : 'VS';
      const prev = wallScores.get(mid);
      const boom = !!(prev && prev !== sc && prev !== 'VS' && /\d/.test(sc));
      if (boom) anyGoal = true;
      wallScores.set(mid, sc);
      const stg = isLive ? (ms.minute ? ms.minute + "'" : '进行中') : isDone ? '已完场' : String(ms.start_play || '').slice(11, 16) || '未开赛';
      const stats = det?.statistics || det?.matchSample?.statistics || [];
      const poss = Array.isArray(stats) ? stats.find(s => /控球/.test(s.type || s.name || '')) : null;
      const pH = parseInt(poss?.team_A || 50, 10) || 50, pA = parseInt(poss?.team_B || (100 - pH), 10) || (100 - pH);
      const evs = det?.events || [];
      const lastEv = Array.isArray(evs) && evs.length ? evs[evs.length - 1] : null;
      const evLine = lastEv ? ('📌 ' + (lastEv.minute ? lastEv.minute + "' " : '') + (lastEv.person || lastEv.player_name || '') + ' ' + (lastEv.event_name || lastEv.type || '')) : (isLive ? '⚡ 实时追踪攻防节奏中' : '📅 等待开球 / 查看赛前情报');
      return '<div class="ks-wall-card' + (boom ? ' goal-boom' : '') + '">'
        + '<div class="row"><span class="pill ' + (isLive ? 'ok' : '') + '">' + (isLive ? '● ' : '') + esc(stg) + '</span><span class="muted" style="font-size:12px">' + esc(ms.competition_name || '足球') + '</span><span class="sp"></span>'
          + '<button type="button" class="btn-ghost" style="padding:3px 8px;font-size:11px" onclick="DqdPro.launchMiniPip({mid:\'' + esc(mid) + '\',home:\'' + qEsc(ms.team_A_name || '') + '\',away:\'' + qEsc(ms.team_B_name || '') + '\',score:\'' + esc(sc) + '\',stage:\'' + qEsc(stg) + '\',league:\'' + qEsc(ms.competition_name || '') + '\',hlogo:\'' + qEsc(ms.team_A_logo || '') + '\',alogo:\'' + qEsc(ms.team_B_logo || '') + '\'})">🗗 迷你窗</button>'
          + '<button type="button" class="btn-ghost" style="padding:3px 8px;font-size:11px" onclick="KymStudio.closeMultiWall();openDqdDetail(\'match\',\'' + esc(mid) + '\',{name:\'' + qEsc((ms.team_A_name || '') + ' vs ' + (ms.team_B_name || '')) + '\'})">详情 ›</button>'
        + '</div>'
        + '<div class="ks-wall-score">'
          + '<div class="ks-wall-tm"><img src="' + esc(ms.team_A_logo || '') + '" onerror="this.style.display=\'none\'"><b>' + esc(ms.team_A_name || '主队') + '</b></div>'
          + '<div class="ks-wall-num">' + esc(sc) + '</div>'
          + '<div class="ks-wall-tm"><img src="' + esc(ms.team_B_logo || '') + '" onerror="this.style.display=\'none\'"><b>' + esc(ms.team_B_name || '客队') + '</b></div>'
        + '</div>'
        + '<div class="ks-wall-stat">'
          + '<div class="row"><span>控球 ' + pH + '%</span><span class="sp"></span><span>' + pA + '%</span></div>'
          + '<div class="ks-wall-bar2"><i class="h" style="width:' + pH + '%"></i><i class="a" style="width:' + pA + '%"></i></div>'
          + '<div style="color:#cbd5e1;margin-top:4px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">' + esc(evLine) + '</div>'
        + '</div>'
      + '</div>';
    }).join('');
    if (anyGoal && typeof DqdPro !== 'undefined' && typeof DqdPro.playGoalSound === 'function') DqdPro.playGoalSound();
  }
  function openMultiWall(cols = 4) {
    track('multiWallUsed');
    wallCols = cols === 6 ? 6 : 4;
    closeMultiWall();
    const el = document.createElement('div');
    el.id = 'ksMultiWall';
    el.className = 'ks-wall-overlay';
    el.innerHTML = ''
      + '<div class="ks-wall-bar">'
        + '<span class="ws-title">📺 欧冠之夜 · 多屏实况监控墙</span>'
        + '<span class="pill ok">每 15 秒自动同步 · 破门自动金光爆闪</span>'
        + '<span class="sp"></span>'
        + '<div class="seg">'
          + '<button type="button" class="' + (wallCols === 4 ? 'on' : '') + '" onclick="KymStudio.openMultiWall(4)">4 格监控 (2×2)</button>'
          + '<button type="button" class="' + (wallCols === 6 ? 'on' : '') + '" onclick="KymStudio.openMultiWall(6)">6 格监控 (3×2)</button>'
        + '</div>'
        + '<button type="button" class="btn-ghost" onclick="KymStudio.refreshMultiWall()">↻ 立即刷新</button>'
        + '<button type="button" class="btn-ghost" style="color:#fb7185" onclick="KymStudio.closeMultiWall()">✕ 退出监控墙</button>'
      + '</div>'
      + '<div id="ksWallGrid" class="ks-wall-grid ' + (wallCols === 6 ? 'g6' : 'g4') + '"><div class="blank" style="grid-column:1/-1"><h3>正在接入实时赛事监控流…</h3></div></div>';
    document.body.appendChild(el);
    refreshMultiWall();
    wallTimer = setInterval(refreshMultiWall, 15000);
  }

  // ---- 6. Cinematic HD Poster Generator (Canvas 1080×1350 + Clipboard Copy) ----
  async function loadImgSafe(url) {
    if (!url) return null;
    try {
      let src = url;
      if (/^https?:\/\//i.test(url) && typeof invoke === 'function') {
        const r = await invoke('dqd_fetch_img_b64', { url }).catch(() => null);
        if (r?.dataUri) src = r.dataUri;
      }
      return await new Promise(resolve => {
        const im = new Image();
        im.crossOrigin = 'anonymous';
        im.onload = () => resolve(im);
        im.onerror = () => resolve(null);
        im.src = src;
      });
    } catch { return null; }
  }
  function wrapCanvasText(ctx, text, x, y, maxW, lineH, maxLines = 4) {
    const chars = Array.from(String(text || ''));
    let line = '', lines = [];
    for (const ch of chars) {
      const test = line + ch;
      if (ctx.measureText(test).width > maxW && line) {
        lines.push(line);
        line = ch;
        if (lines.length >= maxLines) break;
      } else line = test;
    }
    if (line && lines.length < maxLines) lines.push(line);
    lines.forEach((l, i) => ctx.fillText(l, x, y + i * lineH));
    return y + lines.length * lineH;
  }
  async function renderPosterCanvas(opts) {
    track('postersCreated');
    const W = 1080, H = 1350;
    const cv = document.createElement('canvas');
    cv.width = W; cv.height = H;
    const ctx = cv.getContext('2d');
    const accent = opts.accent || '#4ade80';
    // Background gradient
    const bg = ctx.createRadialGradient(W * 0.5, H * 0.22, 80, W * 0.5, H * 0.5, W * 0.95);
    bg.addColorStop(0, opts.bgTop || '#122b23');
    bg.addColorStop(0.55, '#070c10');
    bg.addColorStop(1, '#030507');
    ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
    // Subtle editorial frame
    ctx.strokeStyle = 'rgba(255,255,255,0.14)'; ctx.lineWidth = 2;
    ctx.strokeRect(42, 42, W - 84, H - 84);
    ctx.fillStyle = accent; ctx.fillRect(42, 42, W - 84, 8);
    // Kicker badge
    ctx.font = '700 26px "Microsoft YaHei",sans-serif';
    ctx.fillStyle = accent; ctx.textAlign = 'center';
    ctx.fillText(opts.kicker || 'KICK YO MAMA · 踢你妈足球志', W / 2, 118);
    // Big Headline
    ctx.font = '900 66px "Microsoft YaHei",sans-serif';
    ctx.fillStyle = '#f8fafc';
    ctx.fillText(opts.title || '战报海报', W / 2, 206);
    if (opts.sub) {
      ctx.font = '500 28px "Microsoft YaHei",sans-serif';
      ctx.fillStyle = '#94a3b8';
      ctx.fillText(opts.sub, W / 2, 256);
    }
    // Portrait / Avatar
    const im = await loadImgSafe(opts.avatar);
    if (im) {
      ctx.save();
      ctx.beginPath(); ctx.arc(W / 2, 456, 146, 0, Math.PI * 2); ctx.closePath();
      ctx.fillStyle = 'rgba(255,255,255,0.06)'; ctx.fill();
      ctx.lineWidth = 5; ctx.strokeStyle = accent; ctx.stroke();
      ctx.clip();
      const s = Math.max(292 / im.width, 292 / im.height);
      ctx.drawImage(im, W / 2 - (im.width * s) / 2, 310, im.width * s, im.height * s);
      ctx.restore();
    }
    // Giant KPI / Score
    ctx.font = 'italic 900 138px Georgia,Impact,sans-serif';
    ctx.fillStyle = accent;
    ctx.fillText(opts.bigStat || '9.2', W / 2, im ? 730 : 540);
    if (opts.bigLabel) {
      ctx.font = '700 30px "Microsoft YaHei",sans-serif';
      ctx.fillStyle = '#e2e8f0';
      ctx.fillText(opts.bigLabel, W / 2, im ? 784 : 600);
    }
    // Quote Box
    const qY = im ? 845 : 680;
    ctx.fillStyle = 'rgba(255,255,255,0.055)';
    ctx.fillRect(92, qY, W - 184, 280);
    ctx.fillStyle = accent; ctx.fillRect(92, qY, 8, 280);
    ctx.font = '600 36px "Microsoft YaHei",sans-serif';
    ctx.fillStyle = '#f8fafc'; ctx.textAlign = 'left';
    wrapCanvasText(ctx, '“' + (opts.quote || '这就是足球，你怎能不爱。') + '”', 132, qY + 76, W - 260, 56, 4);
    // Footer
    ctx.textAlign = 'center';
    ctx.font = '600 24px "Microsoft YaHei",sans-serif';
    ctx.fillStyle = '#64748b';
    ctx.fillText('踢你妈 KICK YO MAMA · 桌面足球指挥中心 · ' + new Date().toLocaleDateString('zh-CN'), W / 2, H - 86);

    const dataUrl = cv.toDataURL('image/png');
    window.__lastPosterDataUrl = dataUrl;
    window.__lastPosterName = (opts.fileName || 'kym-poster') + '.png';
    show('<div class="col" style="gap:12px;min-width:440px;align-items:center">'
      + '<div class="row" style="width:100%"><h3 style="margin:0">📸 高清海报已生成 (1080×1350)</h3><span class="sp"></span><span class="pill ok">无水印 · 可直接发群</span></div>'
      + '<img class="ks-poster-prev" src="' + dataUrl + '">'
      + '<div class="row" style="gap:10px;justify-content:center">'
        + '<button type="button" class="btn" onclick="KymStudio.copyLastPoster()">📋 复制图片到剪贴板</button>'
        + '<button type="button" class="btn-ghost" onclick="KymStudio.saveLastPoster()">💾 保存高清 PNG</button>'
      + '</div></div>');
  }
  async function copyLastPoster() {
    try {
      const res = await fetch(window.__lastPosterDataUrl);
      const blob = await res.blob();
      await navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })]);
      if (typeof showToast === 'function') showToast('海报已复制到剪贴板', '直接 Ctrl+V 粘贴到微信 / QQ 群即可发送！', '📸', { gold: true });
    } catch {
      saveLastPoster();
    }
  }
  function saveLastPoster() {
    if (!window.__lastPosterDataUrl) return;
    const a = document.createElement('a');
    a.href = window.__lastPosterDataUrl;
    a.download = window.__lastPosterName || 'kym-poster.png';
    document.body.appendChild(a); a.click(); a.remove();
    if (typeof showToast === 'function') showToast('高清海报已导出', a.download, '💾');
  }
  function openRatingPoster(name, score, team, avatar, comment, matchTitle) {
    const sc = parseFloat(score);
    const isFlop = Number.isFinite(sc) && sc < 6.2;
    const isMvp = Number.isFinite(sc) && sc >= 8.2;
    renderPosterCanvas({
      kicker: isFlop ? 'KICK YO MAMA · 本场战犯处刑令' : isMvp ? 'KICK YO MAMA · 全场最佳 MVP' : 'KICK YO MAMA · 赛后球员评分卡',
      title: name || '神秘球员',
      sub: (team ? team + ' · ' : '') + (matchTitle || '懂球帝赛后评分'),
      avatar,
      bigStat: score || '—',
      bigLabel: isFlop ? '💀 媒体与球迷综合评分 · 建议下场替补' : isMvp ? '👑 媒体与球迷综合评分 · 统治全场' : '⚽ 赛后综合评分',
      quote: comment || (isFlop ? '今天在球场上的隐身术练到了满级。' : '一脚定乾坤，这表现配得上全场掌声！'),
      accent: isFlop ? '#fb7185' : isMvp ? '#facc15' : '#4ade80',
      bgTop: isFlop ? '#3b0b17' : isMvp ? '#2e2208' : '#0f2c22',
      fileName: 'kym-rating-' + (name || 'player')
    });
  }
  function openMemePoster(kind) {
    if (kind === 'cr7') {
      const g = typeof computeCr7CareerGoals === 'function' ? computeCr7CareerGoals().goals : 991;
      renderPosterCanvas({
        kicker: 'THE OBSESSION · 千球执念实时追踪',
        title: '阿伟罗今天进球了吗？',
        sub: 'CRISTIANO RONALDO · 生涯正式比赛总进球',
        avatar: 'assets/cr7/ronaldo.webp',
        bigStat: g + ' / 1000',
        bigLabel: '距千球目标还差 ' + Math.max(0, 1000 - g) + ' 球',
        quote: '只要哨声还没吹响，只要点球点还在，千球执念永不停歇。',
        accent: '#ddb87b', bgTop: '#241e12', fileName: 'kym-cr7-obsession'
      });
    } else if (kind === 'utd') {
      const start = (typeof utdMemeState !== 'undefined' && utdMemeState.since) ? utdMemeState.since : '2026-11-18';
      const days = Math.max(0, Math.floor((Date.now() - new Date(start + 'T00:00:00+08:00').getTime()) / 86400000));
      renderPosterCanvas({
        kicker: 'OLD TRAFFORD · 曼联主帅生存日历',
        title: '曼联今天换帅了吗？',
        sub: '● 暂时没有 · 上任日期 ' + start,
        avatar: 'assets/utd/pochettino.webp',
        bigStat: days + ' 天',
        bigLabel: '波切蒂诺在老特拉福德依然健在',
        quote: '弗格森在看台默默注视着一切：科学养帅，且看且珍惜。',
        accent: '#ef4444', bgTop: '#330a0f', fileName: 'kym-utd-calendar'
      });
    } else if (kind === 'spurs') {
      const base = localStorage.kymSpursSince || '2008-02-24';
      const days = Math.max(0, Math.floor((Date.now() - new Date(base + 'T00:00:00+08:00').getTime()) / 86400000));
      renderPosterCanvas({
        kicker: 'WHITE HART LANE · 奖杯柜空置计时器',
        title: '热刺今天夺冠了吗？',
        sub: '自 ' + base + ' 以来英格兰本土一线队锦标空窗期',
        bigStat: days.toLocaleString('en-US') + ' 天',
        bigLabel: '奖杯陈列柜玻璃擦得一尘不染，但依然空空如也',
        quote: '年年争四很努力，一到决赛就掉链子，这就是北伦敦的宿命。',
        accent: '#93c5fd', bgTop: '#0f1f44', fileName: 'kym-spurs-cabinet'
      });
    }
  }

  // ---- 7. Satirical Meme Universe (热刺奖杯柜 / 切尔西超载大巴 · 电影级重构) ----
  let spursTimer = null, chelseaCache = null;
  let spursWipes = Number(localStorage.kymSpursWipes || 0) || 0;
  let chelseaPosFilter = 'ALL', chelseaExtraBuses = 0;

  function stopMemeTimers() { clearInterval(spursTimer); spursTimer = null; }
  function openMemePage(kind) {
    if (typeof openHubTab === 'function') openHubTab(kind);
  }
  function setSpursBaseline(iso) {
    try { localStorage.kymSpursSince = iso; } catch {}
    renderMemeUniStage('spurs');
  }
  function playGlassSparkle() {
    try {
      const ctx = ensureAudio();
      const now = ctx.currentTime;
      [1318.5, 1760, 2093].forEach((freq, idx) => {
        const o = ctx.createOscillator(), g = ctx.createGain();
        o.type = 'sine';
        o.frequency.setValueAtTime(freq, now + idx * 0.06);
        g.gain.setValueAtTime(0.0001, now + idx * 0.06);
        g.gain.exponentialRampToValueAtTime(0.045, now + idx * 0.06 + 0.02);
        g.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.06 + 0.24);
        o.connect(g).connect(ctx.destination);
        o.start(now + idx * 0.06);
        o.stop(now + idx * 0.06 + 0.26);
      });
    } catch {}
  }
  function polishSpursGlass() {
    spursWipes++;
    try { localStorage.kymSpursWipes = String(spursWipes); } catch {}
    playGlassSparkle();
    const sheen = document.getElementById('ksSpursSheen');
    if (sheen) {
      sheen.classList.remove('wiping');
      void sheen.offsetWidth;
      sheen.classList.add('wiping');
    }
    const lines = [
      '第 ' + spursWipes + ' 次擦拭完毕：玻璃亮得能照镜子，柜子依然空空如也。',
      '已累计擦玻璃 ' + spursWipes + ' 次：右上角蛛网刚擦掉，精神蛛网又结上了。',
      '玻璃擦得再亮（第 ' + spursWipes + ' 次），也照不出英超奖杯的影子。',
      '第 ' + spursWipes + ' 次除尘完成：奖杯还在北伦敦的路上，请耐心等待。'
    ];
    const sub = document.getElementById('ksSpursSub');
    if (sub) sub.textContent = lines[(spursWipes - 1) % lines.length];
    if (typeof showToast === 'function') showToast('✨ 奖杯柜玻璃已擦亮', '累计擦拭 ' + spursWipes + ' 次 · 里面依然什么也没有', '🧼', { duration: 2400 });
  }
  function openSpursArchiveModal() {
    show('<div class="col" style="gap:10px;min-width:min(640px,88vw)">'
      + '<div class="row"><h3 style="margin:0">💔 北伦敦遗憾档案 · 完整编年史</h3><span class="sp"></span>'
      + '<button type="button" class="btn-ghost" onclick="$(\'#info\').close();openDqdDetail(\'team\',\'50000528\',{name:\'托特纳姆热刺\'})">查看热刺完整档案 ↗</button></div>'
      + SPURS_FINALS.map(f =>
        '<div class="row" style="padding:11px 14px;border-radius:10px;background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.08);gap:10px">'
        + '<span class="pill info">' + f.year + '</span><b style="color:#fff">' + esc(f.fullComp) + '</b>'
        + '<span class="muted">vs ' + esc(f.opp) + '</span><span class="pill warn">' + esc(f.score) + '</span>'
        + '<span class="sp"></span><span class="muted" style="font-size:12px">' + esc(f.note) + '</span></div>'
      ).join('') + '</div>');
  }
  function buildSpursFlapsHtml(days, animate) {
    const s = String(Math.max(0, Math.floor(Number(days) || 0)));
    return [...s].map(ch => '<i class="ks-sp-flap' + (animate ? ' flip' : '') + '"><span>' + ch + '</span></i>').join('');
  }

  function dispatchChelseaBus() {
    chelseaExtraBuses = (chelseaExtraBuses + 1) % 3;
    playClockTick();
    if (typeof showToast === 'function') {
      const msg = chelseaExtraBuses === 1 ? '🚌 二号大巴已发车！总核载扩容至 46 人'
        : chelseaExtraBuses === 2 ? '🚌🚌 三号大巴已就位！斯坦福桥大巴车队总核载 69 人'
        : '🚌 已召回备用大巴，恢复标准 23 人单车核载';
      showToast('切尔西大巴调度室', msg, '🚌', { duration: 2400 });
    }
    renderMemeUniStage('chelsea');
  }
  function setChelseaPosFilter(pos) {
    chelseaPosFilter = pos || 'ALL';
    renderMemeUniStage('chelsea');
  }

  async function renderMemeUniStage(kind) {
    stopMemeTimers();
    const el = document.querySelector('#memeUniStage');
    if (!el) return;
    if (kind === 'spurs') {
      track('spursVisits');
      const since = localStorage.kymSpursSince || '1961-05-01';
      const isLeague = since === '1961-05-01';
      const calc = () => {
        const ms = Math.max(0, Date.now() - new Date(since + 'T00:00:00+08:00').getTime());
        const d = Math.floor(ms / 86400000);
        const h = String(Math.floor((ms % 86400000) / 3600000)).padStart(2, '0');
        const m = String(Math.floor((ms % 3600000) / 60000)).padStart(2, '0');
        const s = String(Math.floor((ms % 60000) / 1000)).padStart(2, '0');
        return { d, hms: h + ':' + m + ':' + s };
      };
      const t0 = calc();
      let lastDay = t0.d;
      const tickets = SPURS_FINALS.slice(0, 4);
      el.innerHTML = '<div class="ks-cinema ks-sp-page pane-enter">'
        + '<section class="ks-sp-hero">'
          + '<div class="ks-sp-bg" aria-hidden="true"></div>'
          + '<div class="ks-sp-vignette" aria-hidden="true"></div>'
          + '<div class="ks-sp-sheen" id="ksSpursSheen" aria-hidden="true"></div>'
          + '<div class="ks-sp-content">'
            + '<div class="ks-sp-eyebrow"><i class="dot"></i><span>热刺荣誉室</span><em>/</em><b>01</b></div>'
            + '<h1 class="ks-sp-h1">热刺今天夺冠了吗？</h1>'
            + '<p class="ks-sp-sub" id="ksSpursSub">玻璃每天都擦，奖杯还在路上。</p>'
            + '<div class="ks-sp-seg">'
              + '<button type="button" class="' + (isLeague ? 'on' : '') + '" onclick="KymStudio.setSpursBaseline(\'1961-05-01\')">顶级联赛</button>'
              + '<button type="button" class="' + (!isLeague ? 'on' : '') + '" onclick="KymStudio.setSpursBaseline(\'2008-02-24\')">联赛杯</button>'
            + '</div>'
            + '<div class="ks-sp-rule"></div>'
            + '<div class="ks-sp-lbl">距上次' + (isLeague ? '顶级联赛' : '联赛杯') + '夺冠</div>'
            + '<div class="ks-sp-clock-row">'
              + '<div class="ks-sp-flaps" id="ksSpursFlaps">' + buildSpursFlapsHtml(t0.d, false) + '</div>'
              + '<span class="ks-sp-unit">天</span>'
              + '<span class="ks-sp-vsep"></span>'
              + '<span class="ks-sp-hms" id="ksSpursHms">' + t0.hms + '</span>'
            + '</div>'
            + '<div class="ks-sp-acts">'
              + '<button type="button" class="ks-cta-mint" onclick="KymStudio.openMemePoster(\'spurs\')">📷 生成空柜海报</button>'
              + '<button type="button" class="ks-cta-ghost" onclick="KymStudio.polishSpursGlass()">✨ 擦擦玻璃</button>'
            + '</div>'
          + '</div>'
        + '</section>'
        + '<section class="ks-sp-archive">'
          + '<div class="ks-arc-head">'
            + '<h3>北伦敦遗憾档案</h3>'
            + '<button type="button" class="ks-arc-all" onclick="KymStudio.openSpursArchiveModal()">查看全部 ↗</button>'
          + '</div>'
          + '<div class="ks-sp-tickets">' + tickets.map(f =>
            '<article class="ks-sp-ticket" onclick="KymStudio.openSpursArchiveModal()" title="' + esc(f.note) + '">'
              + '<div class="ks-sp-t-stub">'
                + '<div class="ks-sp-t-yr">' + f.year + '</div>'
                + '<div class="ks-sp-t-comp">' + esc(f.comp) + '</div>'
                + '<div class="ks-sp-t-line">' + f.line + '</div>'
              + '</div>'
              + '<div class="ks-sp-t-perf"></div>'
              + '<div class="ks-sp-t-photo">'
                + '<img src="' + esc(f.img) + '" alt="' + esc(f.year + ' ' + f.comp) + '">'
                + '<div class="ks-sp-t-tip">' + esc(f.note) + '</div>'
              + '</div>'
            + '</article>'
          ).join('') + '</div>'
        + '</section>'
      + '</div>';
      spursTimer = setInterval(() => {
        const fEl = document.getElementById('ksSpursFlaps'), hEl = document.getElementById('ksSpursHms');
        if (!fEl || !hEl) { stopMemeTimers(); return; }
        const n = calc();
        hEl.textContent = n.hms;
        if (n.d !== lastDay) {
          lastDay = n.d;
          fEl.innerHTML = buildSpursFlapsHtml(n.d, true);
        }
        playClockTick();
      }, 1000);
      return;
    }

    if (kind === 'chelsea') {
      track('chelseaVisits');
      if (!chelseaCache) {
        el.innerHTML = '<div class="ks-cinema ks-ch-page"><div class="blank" style="margin:auto"><h3>🚌 正在清点斯坦福桥一线队大巴人数…</h3>拉取懂球帝实时大名单中…</div></div>';
        chelseaCache = await invoke('dqd_team_members_v2', { id: '50000514' }).catch(() => null);
      }
      const list = Array.isArray(chelseaCache?.list) ? chelseaCache.list : (Array.isArray(chelseaCache?.data?.list) ? chelseaCache.data.list : []);
      const players = [];
      for (const grp of list) {
        if (/教练|主帅|职员|工作|管理/.test(grp.title || '')) continue;
        for (const p of (grp.data || [])) {
          const g = grp.title || p.type || '';
          const posKey = /门将/.test(g) ? 'GK' : /后卫/.test(g) ? 'DF' : /中场/.test(g) ? 'MF' : 'FW';
          const posCn = posKey === 'GK' ? '门将' : posKey === 'DF' ? '后卫' : posKey === 'MF' ? '中场' : '前锋';
          players.push(Object.assign({ grp: g, posKey, posCn }, p));
        }
      }
      const total = players.length;
      const busCount = 1 + chelseaExtraBuses;
      const cap = 23 * busCount;
      const over = Math.max(0, total - cap);
      const pct = Math.round((total / cap) * 100);
      const byPos = { GK: 0, DF: 0, MF: 0, FW: 0 };
      players.forEach(p => { byPos[p.posKey]++; });

      // Build exact segmented LED meter (23 base blue cells + overload red cells)
      const totalCells = 24;
      const baseBlueCells = over > 0 ? Math.max(14, Math.round((cap / total) * totalCells)) : Math.min(totalCells, Math.round((total / cap) * totalCells));
      const redCells = over > 0 ? Math.max(2, totalCells - baseBlueCells) : 0;
      let ledsHtml = '';
      for (let i = 0; i < totalCells; i++) {
        if (i < baseBlueCells) ledsHtml += '<i class="led blue"></i>';
        else if (i < baseBlueCells + redCells) ledsHtml += '<i class="led red"></i>';
        else ledsHtml += '<i class="led off"></i>';
      }

      const subQuote = over > 0
        ? '车顶也坐满了，别再签了。'
        : chelseaExtraBuses === 1
          ? '二号大巴已发车！伯利：那我冬窗再签 12 个 U21 小妖？'
          : chelseaExtraBuses >= 2
            ? '斯坦福桥大巴车队（共 ' + busCount + ' 辆）已就位，全员有座。'
            : '今天奇迹般没有超载，大巴司机松了一口气。';

      const filtered = chelseaPosFilter === 'ALL' ? players : players.filter(p => p.posKey === chelseaPosFilter);
      const seatIndexMap = new Map(players.map((p, idx) => [p, idx + 1]));
      const posTabs = [
        ['ALL', '全部 ' + total],
        ['GK', '门将 ' + byPos.GK],
        ['DF', '后卫 ' + byPos.DF],
        ['MF', '中场 ' + byPos.MF],
        ['FW', '前锋 ' + byPos.FW]
      ];

      el.innerHTML = '<div class="ks-cinema ks-ch-page pane-enter">'
        + '<section class="ks-ch-hero">'
          + '<div class="ks-ch-bg" aria-hidden="true"></div>'
          + '<div class="ks-ch-rain" aria-hidden="true"></div>'
          + '<div class="ks-ch-vignette" aria-hidden="true"></div>'
          + '<div class="ks-ch-content">'
            + '<div class="ks-ch-pill">STAMFORD BRIDGE · 大巴调度室</div>'
            + '<h1 class="ks-ch-h1">切尔西的大巴<br>今天<em>超载</em>了吗？</h1>'
            + '<div class="ks-ch-stat-row">'
              + '<span class="ks-ch-num"><b>' + total + '</b><i>/ ' + cap + ' 人</i></span>'
              + '<span class="ks-ch-vsep"></span>'
              + (over > 0
                ? '<span class="ks-ch-alert">▲ 超载 ' + over + ' 人</span>'
                : '<span class="ks-ch-ok">✔ 空余 ' + (cap - total) + ' 座</span>')
            + '</div>'
            + '<div class="ks-ch-meter-row">'
              + '<div class="ks-ch-leds">' + ledsHtml + '</div>'
              + '<span class="ks-ch-pct' + (over > 0 ? ' over' : '') + '">' + pct + '%</span>'
            + '</div>'
            + '<p class="ks-ch-quote">' + esc(subQuote) + '</p>'
            + '<div class="ks-ch-acts">'
              + '<button type="button" class="ks-cta-mint" onclick="KymStudio.dispatchChelseaBus()">🚌 ' + (chelseaExtraBuses === 0 ? '加派一辆大巴' : chelseaExtraBuses === 1 ? '再派第三辆大巴' : '恢复单辆大巴') + '</button>'
              + '<button type="button" class="ks-cta-ghost" onclick="openDqdDetail(\'team\',\'50000514\',{name:\'切尔西\'})">球队档案 ↗</button>'
            + '</div>'
          + '</div>'
        + '</section>'
        + '<section class="ks-ch-tray">'
          + '<div class="ks-ch-tray-hd">'
            + '<div class="ks-ch-tray-title"><h3>乘客名单</h3><b>' + total + '</b></div>'
            + '<div class="ks-ch-filters">' + posTabs.map(([k, lbl]) =>
              '<button type="button" class="' + (chelseaPosFilter === k ? 'on' : '') + '" onclick="KymStudio.setChelseaPosFilter(\'' + k + '\')">' + lbl + '</button>'
            ).join('') + '</div>'
          + '</div>'
          + '<div class="ks-ch-tickets">' + filtered.map(p => {
            const seatNo = seatIndexMap.get(p) || 1;
            const seatStr = String(seatNo).padStart(2, '0');
            const isRoof = seatNo > cap;
            const pnm = p.person_name || p.name || '一线队球员';
            const pid = p.person_id || p.id || '';
            const pimg = p.person_logo || p.person_img || p.avatar || '';
            const num = p.shirtnumber || p.shirt_number || '';
            return '<article class="ks-ticket' + (isRoof ? ' is-roof' : '') + '" onclick="openDqdDetail(\'player\',\'' + esc(pid) + '\',{name:\'' + qEsc(pnm) + '\',img:\'' + esc(pimg) + '\'})">'
              + '<div class="ks-tk-main">'
                + '<div class="ks-tk-ava">' + (pimg ? '<img src="' + esc(pimg) + '" referrerpolicy="no-referrer" alt="" onerror="this.remove()">' : '') + '<span>' + esc(pnm.slice(0, 1)) + '</span></div>'
                + '<div class="ks-tk-info"><b>' + esc(pnm) + '</b><small>' + esc(p.posCn) + (num ? ' · #' + esc(num) : '') + '</small></div>'
              + '</div>'
              + '<div class="ks-tk-stub"><span>' + (isRoof ? '车顶' : '座位') + '</span><b>' + seatStr + '</b></div>'
            + '</article>';
          }).join('') + '</div>'
        + '</section>'
      + '</div>';
      return;
    }
  }

  // ---- 8. DeepSeek Commentator Personas + Web Speech TTS ----
  let curPersona = 'zhanjun', lastCommText = '';
  function speakText(txt, personaId) {
    try {
      window.speechSynthesis?.cancel();
      if (!txt) return;
      track('ttsUsed');
      const p = COMMENTATOR_PERSONAS.find(x => x.id === personaId) || COMMENTATOR_PERSONAS[0];
      const u = new SpeechSynthesisUtterance(String(txt).replace(/[#*`]/g, ''));
      u.lang = 'zh-CN'; u.rate = p.rate; u.pitch = p.pitch;
      window.speechSynthesis.speak(u);
      if (typeof showToast === 'function') showToast('🔊 正在语音播报', p.name, '🎙️');
    } catch {
      if (typeof showToast === 'function') showToast('语音不可用', '当前系统未启用中文语音合成引擎', '⚠️');
    }
  }
  function stopSpeak() { try { window.speechSynthesis?.cancel(); } catch {} }
  function openCommentatorModal(matchTitle, summaryCtx) {
    window.__ksCommCtx = { title: matchTitle || '焦点战役', ctx: summaryCtx || matchTitle || '' };
    show('<div class="col" style="gap:12px;min-width:540px">'
      + '<div class="row"><h3 style="margin:0">🎙️ AI 毒舌解说员 · 赛况播报室</h3><span class="sp"></span><span class="pill ok">' + esc(matchTitle || '赛事点评') + '</span></div>'
      + '<div class="ks-persona-row">' + COMMENTATOR_PERSONAS.map(p =>
        '<button type="button" class="btn-ghost' + (p.id === curPersona ? ' on' : '') + '" data-ks-p="' + p.id + '" onclick="KymStudio.runCommentator(\'' + p.id + '\')">' + p.name + '</button>'
      ).join('') + '</div>'
      + '<div class="ks-comm-box" id="ksCommBox">点击上方任意解说人设，立即生成专属赛况辣评并支持语音播报！</div>'
      + '<div class="row" style="justify-content:flex-end;gap:8px">'
        + '<button type="button" class="btn-ghost" onclick="KymStudio.stopSpeak()">⏹ 停止播报</button>'
        + '<button type="button" class="btn" onclick="KymStudio.speakCurrent()">🔊 语音朗读</button>'
      + '</div></div>');
    runCommentator(curPersona);
  }
  async function runCommentator(personaId) {
    curPersona = personaId;
    document.querySelectorAll('[data-ks-p]').forEach(b => b.classList.toggle('on', b.dataset.ksP === personaId));
    const box = document.querySelector('#ksCommBox');
    if (!box) return;
    const p = COMMENTATOR_PERSONAS.find(x => x.id === personaId) || COMMENTATOR_PERSONAS[0];
    const info = window.__ksCommCtx || { title: '焦点大战', ctx: '' };
    box.textContent = '🎙️ ' + p.name + ' 正在戴上耳机组织语言…';
    try {
      const apiKey = (document.querySelector('#ai_key')?.value || '').trim();
      const apiUrl = (document.querySelector('#ai_url')?.value || 'https://api.deepseek.com/v1/chat/completions').trim();
      const model = (document.querySelector('#ai_model')?.value || 'deepseek-chat').trim();
      if (apiKey || /localhost|127\.0\.0\.1/.test(apiUrl)) {
        const resp = await invoke('ai_analyze', {
          req: {
            api_url: apiUrl, api_key: apiKey, model,
            messages: [
              { role: 'system', content: p.prompt },
              { role: 'user', content: '请解说点评这场足球比赛：' + info.title + '\n背景数据：' + info.ctx }
            ]
          }
        });
        const txt = resp?.content || resp?.text || (typeof resp === 'string' ? resp : '');
        if (txt) { lastCommText = txt; box.textContent = txt; return; }
      }
    } catch {}
    // Rich deterministic persona fallback when no DeepSeek API Key is configured!
    const fallbacks = {
      zhanjun: '各位观众朋友们晚上好！欢迎关注「' + info.title + '」！从场面数据来看双方节奏拉满，转换速度极快，每一次中场绞杀都在考验防线的专注度。正所谓细节决定成败，谁能把握住禁区弧顶那半秒钟的起脚空间，谁就能在终场哨响时带走三分！',
      hewei: '灯光洒在绿茵之上，「' + info.title + '」的故事正在书写。足球从来不是简单的数字加减，而是九十分钟里勇气、坚持与偶然交织的诗篇。无论此刻比分牌如何跳动，真正留给球迷的，是那些在逆境里依然向前奔跑的背影。',
      donglu: '咱看「' + info.title + '」这球，别整那些虚头巴脑的传控数据！归根结底就两句话：第一，中场硬不硬？第二，反击那一脚直塞给得透不透？防线只要一退缩、二点球保护不到位，再贵的身价也得交学费！',
      tieba: '兄弟们，刚看完「' + info.title + '」我直接悟了：这比赛属于是“卧龙凤雏同场竞技，门框才是全场最佳”。建议没配置 DeepSeek API Key 的兄弟去设置里填一个，解锁真正根据全场技术统计精准开火的毒舌解说！'
    };
    lastCommText = fallbacks[personaId] || fallbacks.zhanjun;
    box.textContent = lastCommText;
  }

  // ---- 9. Quick Compare Favorited Players + Personal Annual Profile ----
  async function quickCompareFavPlayers() {
    if (typeof hubFavPlayers === 'undefined' || hubFavPlayers.size < 2) return;
    const [p1, p2] = [...hubFavPlayers.values()];
    if (typeof showToast === 'function') showToast('正在加载关注球星 PK', p1.name + ' vs ' + p2.name, '⚔');
    await openDqdDetail('player', p1.id, { name: p1.name });
    const a = dqdDetailData;
    await openDqdDetail('player', p2.id, { name: p2.name });
    const b = dqdDetailData;
    if (a && b && typeof openPlayerCompareModal === 'function') openPlayerCompareModal(b, a);
  }

  function openPersonalProfile() {
    let zStats = { played: 0, wins: 0, maxStreak: 0 }, zInf = { wins: 0, maxStreak: 0 }, csArch = [], ledger = [];
    try { zStats = JSON.parse(localStorage.getItem('fgd_stats') || '{}'); } catch {}
    try { zInf = JSON.parse(localStorage.getItem('fgd_local_inf') || '{}'); } catch {}
    try { csArch = JSON.parse(localStorage.getItem('cs_archive') || '[]'); } catch {}
    try { ledger = JSON.parse(localStorage.getItem('betSimLedger') || '[]'); } catch {}
    const topTeam = Object.entries(tele.teams || {}).sort((a, b) => b[1] - a[1])[0]?.[0] || '暂未锁定主队';
    const topPlayer = Object.entries(tele.players || {}).sort((a, b) => b[1] - a[1])[0]?.[0] || '探索更多球星';
    const badges = [
      { ico: '👑', name: '千球见证者', desc: '访问阿伟罗千球执念页', ok: tele.cr7Visits >= 1 },
      { ico: '😈', name: '红魔守夜人', desc: '盯梢波切蒂诺下课日历', ok: tele.utdVisits >= 1 },
      { ico: '🕶️', name: '摸鱼伪装大师', desc: '触发过 Ctrl+Shift+B 老板键', ok: tele.bossKeyUsed >= 1 },
      { ico: '📸', name: '毒舌制图师', desc: '生成过高清战犯/整活海报', ok: tele.postersCreated >= 1 },
      { ico: '⚽', name: '足一把老玩家', desc: '本地猜球星至少答对 1 题', ok: (zStats.wins || 0) + (zInf.wins || 0) >= 1 },
      { ico: '📺', name: '欧冠指挥官', desc: '开启过多屏实况监控墙', ok: tele.multiWallUsed >= 1 },
      { ico: '📒', name: '理性风控官', desc: '在模拟账本记录过方案', ok: Array.isArray(ledger) && ledger.length >= 1 },
      { ico: '🚌', name: '斯坦福桥点名员', desc: '清点过切尔西超载大巴', ok: tele.chelseaVisits >= 1 },
    ];
    const unlocked = badges.filter(b => b.ok).length;
    show('<div class="ks-profile-wrap">'
      + '<div class="row"><h3 style="margin:0">🏆 我的个人足球档案 &amp; 隐藏成就</h3><span class="sp"></span><span class="pill gold">已解锁 ' + unlocked + ' / ' + badges.length + ' 枚勋章</span></div>'
      + '<div class="parlay-kpi-bar">'
        + '<div class="pk-card mint"><small>最常关注主队</small><b style="font-size:17px">' + esc(topTeam) + '</b></div>'
        + '<div class="pk-card"><small>最常查询球星</small><b style="font-size:17px">' + esc(topPlayer) + '</b></div>'
        + '<div class="pk-card"><small>偷看波切蒂诺次数</small><b>' + tele.utdVisits + ' 次</b></div>'
        + '<div class="pk-card"><small>足一把最高连胜</small><b>' + Math.max(zStats.maxStreak || 0, zInf.maxStreak || 0) + ' 连胜</b></div>'
      + '</div>'
      + '<div class="glass-panel" style="padding:12px 14px;font-size:12.5px;color:#cbd5e1">'
        + '📊 累计浏览 <b>' + tele.matchesViewed + '</b> 场赛事 · 阅读 <b>' + tele.articlesRead + '</b> 篇战报 · 走过 <b>' + (Array.isArray(csArch) ? csArch.length : 0) + '</b> 段模拟生涯 · 触发老板键 <b>' + tele.bossKeyUsed + '</b> 次'
        + (tele.utdVisits > 0 ? ('<div style="margin-top:4px;color:#fda4af">💬 系统点评：你已经盯着波切蒂诺看了 <b>' + tele.utdVisits + '</b> 次，他依然稳坐老特拉福德钓鱼台。</div>') : '')
      + '</div>'
      + '<div class="ks-badge-grid">' + badges.map(b =>
        '<div class="ks-badge' + (b.ok ? ' unlocked' : '') + '"><div style="font-size:22px">' + b.ico + '</div><b>' + b.name + '</b><small>' + b.desc + '</small></div>'
      ).join('') + '</div></div>');
  }

  // ---- 10. Global Init & Listeners ----
  function init() {
    applyClubTheme(clubTheme, false);
    // Delegate Lightbox click on article images & GIF highlights
    document.addEventListener('click', (e) => {
      const img = e.target?.closest?.('.kym-lb-img, .gif-card img, .article-body img');
      if (!img || !img.src) return;
      const scope = img.closest('.article-body, .gif-grid') || document;
      const all = [...scope.querySelectorAll('img')].filter(x => x.src && !x.hidden).map(x => ({ src: x.src, cap: x.alt || '' }));
      openLightbox(img.src, all);
    });
    // Global Shortcuts: Ctrl+Shift+B Boss Key, Lightbox Esc/Arrows
    window.addEventListener('keydown', (e) => {
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && String(e.key).toLowerCase() === 'b') {
        e.preventDefault();
        toggleBossKey();
        return;
      }
      if (document.querySelector('#ksLightbox')) {
        if (e.key === 'Escape') { e.preventDefault(); closeLightbox(); }
        else if (e.key === 'ArrowLeft') { e.preventDefault(); stepLightbox(-1); }
        else if (e.key === 'ArrowRight') { e.preventDefault(); stepLightbox(1); }
      }
      if (document.querySelector('#ksMultiWall') && e.key === 'Escape') {
        e.preventDefault(); closeMultiWall();
      }
    });
    // Close Meme Dropdown on outside click
    document.addEventListener('click', (e) => {
      const pop = document.querySelector('#ksMemePop');
      if (pop && !pop.contains(e.target)) pop.classList.remove('open');
    });
  }

  document.addEventListener('DOMContentLoaded', init);

  return {
    applyClubTheme, getClubThemesHtml,
    toggleAmbient, syncAmbientForTab, playClockTick,
    isAmbientOn: () => ambEnabled,
    openLightbox, closeLightbox, stepLightbox, zoomLightbox,
    toggleBossKey,
    openMultiWall, closeMultiWall, refreshMultiWall,
    openRatingPoster, openMemePoster, copyLastPoster, saveLastPoster,
    openMemePage, renderMemeUniStage, stopMemeTimers, setSpursBaseline,
    polishSpursGlass, openSpursArchiveModal, dispatchChelseaBus, setChelseaPosFilter,
    openCommentatorModal, runCommentator, speakCurrent: () => speakText(lastCommText, curPersona), stopSpeak,
    quickCompareFavPlayers, openPersonalProfile, track
  };
})();

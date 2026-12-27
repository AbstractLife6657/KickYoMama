/* 猜履历 —— 界面逻辑。
   classic script,没有一条 import,所以 file:///D:/guessplayer/index.html 双击就能跑。
   数据来自 players-data.js 里的 PLAYERS / CLUBS(由 tools/build-game-data.mjs 生成)。 */
(function () {
  "use strict";

  var MAX_GUESSES = 5;   // 猜错不揭示任何新信息,所以次数是"容错额度",不是"推理轮数"
  var THEMES = ["bg-pitch", "bg-warm", "bg-green", "bg-grass"];
  var DEFAULT_THEME = "bg-pitch";
  var LS_THEME = "cl_theme";
  var LS_NEWS = "cl_news";

  var answer = null;
  var guesses = [];      // 猜过的球员对象
  var over = false;
  var sel = -1;          // 候选列表里键盘选中的下标
  var curTheme = DEFAULT_THEME;

  function $(id) { return document.getElementById(id); }

  // ---------- 搜索用的名字归一化 ----------

  // Ø / đ / ł / ß 这些在 NFD 下**不分解**(那一杠不是组合符),必须单独映射。
  // 抓取脚本那边栽过一次:Martin Ødegaard 被抹成 "degaard",搜到了人却判成对不上。
  var SPECIAL = {
    "ß": "ss", "æ": "ae", "ð": "d", "ø": "o", "þ": "th",
    "đ": "d", "ı": "i", "ł": "l", "œ": "oe"
  };

  function norm(s) {
    return String(s || "")
      .toLowerCase()
      .replace(/[ßæðøþđıłœ]/g, function (c) { return SPECIAL[c]; })
      .normalize("NFD").replace(/[\u0300-\u036f]/g, "")   // 去重音:Mbappé -> mbappe
      .replace(/[^a-z0-9\u4e00-\u9fff]/g, "");
  }

  var INDEX = null;
  function index() {
    if (INDEX) return INDEX;
    INDEX = PLAYERS.map(function (p) {
      var keys = [p.cn, p.n].concat(p.a || []);
      return { p: p, keys: keys.map(norm).filter(Boolean) };
    });
    return INDEX;
  }

  function search(q) {
    var nq = norm(q);
    if (!nq) return [];
    var starts = [], contains = [];
    index().forEach(function (e) {
      for (var i = 0; i < e.keys.length; i++) {
        if (e.keys[i].indexOf(nq) === 0) { starts.push(e.p); return; }
      }
      for (var j = 0; j < e.keys.length; j++) {
        if (e.keys[j].indexOf(nq) >= 0) { contains.push(e.p); return; }
      }
    });
    return starts.concat(contains).slice(0, 8);
  }

  // ---------- 出题 ----------

  // noFocus:从首页进来时用。手机上一聚焦就弹软键盘,把刚点开的题面盖掉半屏 ——
  // 「下一题」那条路径不受影响(那时玩家本来就在打字)。
  function newRound(noFocus) {
    answer = PLAYERS[Math.floor(Math.random() * PLAYERS.length)];
    guesses = [];
    over = false;
    sel = -1;
    shareBlob = null;      // 换题了,上一题那张图作废
    $("guess-input").value = "";
    hideSuggest();
    renderChain();
    renderHistory();
    renderTries();
    $("answer-area").classList.remove("hidden");
    $("btn-give-up").classList.remove("hidden");
    $("btn-next").classList.add("hidden");
    $("result").classList.add("hidden");
    if (noFocus !== true) $("guess-input").focus();
  }

  function arrow() {
    var ar = document.createElement("span");
    ar.className = "arrow";
    ar.textContent = "→";
    ar.setAttribute("aria-hidden", "true");
    return ar;
  }

  /* 画一条队徽链。**单机和对战共用这一个函数,题面完全一样** ——
     对战不做逐档揭示,开局就把整条链给双方,按时间掉分(见 buckets.js 开头)。
     所以这里没有"遮罩"那一套:抄两份渲染迟早走形,而两边长得一样正是这个玩法的前提。

     opts.theme:算描边名单用的主题,省略则用当前主题。 */
  function buildChain(box, stations, retired, opts) {
    opts = opts || {};
    var theme = opts.theme || curTheme;
    box.innerHTML = "";

    // 箭头挂在**它后面那一站**上,和那一站绑成一组。
    // 挂在前一站上的话,折行时箭头会留在上一行末尾指向空处,而新行的第一站前面光秃秃 ——
    // "退役"折到新行时最明显。断言:箭头数 = 站数 − 1。
    function stop(inner, i) {
      var link = document.createElement("span");
      link.className = "link";
      if (i > 0) link.appendChild(arrow());
      var col = document.createElement("span");
      col.className = "stop";
      col.appendChild(inner);
      link.appendChild(col);
      box.appendChild(link);
      return col;
    }

    var low = (typeof CREST_LOW !== "undefined" && CREST_LOW[theme]) || {};
    stations.forEach(function (st, i) {
      var id = st[0], loan = st[1];
      var tile = document.createElement("span");
      tile.className = "tile" + (low[id] ? " lowc" : "");
      var img = document.createElement("img");
      img.src = "assets/crest/" + id + ".png";
      img.onerror = function () {
        if (!img.dataset.fb) {
          img.dataset.fb = "1";
          img.src = "https://playerclubs.pages.dev/assets/crest/" + id + ".png";
        }
      };
      // alt 用俱乐部名:这是纯静态单机游戏,答案本来就在客户端,
      // 与其为了"防看源码"牺牲读屏,不如老老实实给可访问名。
      img.alt = CLUBS[id] || "球队";
      img.loading = "lazy";
      tile.appendChild(img);

      var col = stop(tile, i);
      // 租借标在队徽正下方,不给队徽加框 —— 框会和队徽本身的轮廓打架。
      // 标记行**每一站都占位**(不租借的是空的),否则有标记的几站会把整行顶得高低不齐。
      var cap = document.createElement("span");
      cap.className = "cap";
      cap.textContent = loan ? "租借" : "";
      col.appendChild(cap);
    });

    // 退役的人,链条末尾多一节。和队徽同样大小、同样没有底 —— 它是链条的一节,不是标签。
    if (retired) {
      var et = document.createElement("span");
      et.className = "tile tile-end";
      et.textContent = "退役";
      var endCol = stop(et, stations.length);
      var endCap = document.createElement("span");
      endCap.className = "cap";
      endCol.appendChild(endCap);      // 空标记行,保证和其它站底部对齐
    }
  }

  // 「位置：CF」那一行。单机只给单站题,对战给所有题(见 buckets.js 开头的说明)。
  function renderPosBadge(el, pos, on) {
    el.textContent = "";
    if (!on) { el.className = "pos-badge"; return; }
    el.appendChild(document.createTextNode("位置："));
    var code = document.createElement("span");
    code.className = "code";
    code.textContent = pos;
    el.appendChild(code);
    el.className = "pos-badge on";
  }

  function renderChain() {
    buildChain($("chain"), answer.c, answer.r);
    // 位置提示只给单一俱乐部的题 —— 一个巴萨徽章分不出加维和亚马尔,
    // 但多站的题面信息已经够了,再给位置反而把难度削平。
    renderPosBadge($("pos-badge"), answer.pos, answer.c.length === 1);
  }

  function renderTries() {
    var left = MAX_GUESSES - guesses.length;
    $("tries").textContent = over ? "" : "还有 " + left + " 次机会";
  }

  function renderHistory() {
    var ul = $("history");
    ul.innerHTML = "";
    guesses.forEach(function (p) {
      var li = document.createElement("li");
      if (answer && p.n === answer.n) li.className = "hit";
      var cn = document.createElement("span");
      cn.className = "cn";
      cn.textContent = p.cn;
      var lat = document.createElement("span");
      lat.className = "lat";
      lat.textContent = p.n;
      li.appendChild(cn);
      li.appendChild(lat);
      ul.appendChild(li);
    });
  }

  // ---------- 猜 ----------

  function submit(p) {
    if (over || !p) return;
    for (var i = 0; i < guesses.length; i++) {
      if (guesses[i].n === p.n) return;      // 同一个人不重复计入
    }
    guesses.push(p);
    $("guess-input").value = "";
    hideSuggest();
    renderHistory();

    if (p.n === answer.n) return finish(true);
    if (guesses.length >= MAX_GUESSES) return finish(false);
    renderTries();
  }

  function finish(won, gaveUp) {
    over = true;
    renderTries();
    $("answer-area").classList.add("hidden");
    $("btn-give-up").classList.add("hidden");
    $("btn-next").classList.remove("hidden");
    $("result-title").textContent = won ? "猜中了" : gaveUp ? "答案" : "没猜中";
    $("result-name").textContent = answer.cn;
    var bits = [answer.n, answer.nat, answer.pos, answer.by + " 年生"];
    if (won) bits.unshift("用了 " + guesses.length + " 次");
    $("result-detail").textContent = bits.join(" · ");
    $("result").classList.remove("hidden");
    $("btn-close").focus();
  }

  // ---------- 候选列表 ----------

  function hideSuggest() {
    $("suggest").classList.add("hidden");
    $("guess-input").setAttribute("aria-expanded", "false");
    sel = -1;
  }

  function renderSuggest() {
    var ul = $("suggest");
    var list = search($("guess-input").value);
    ul.innerHTML = "";
    if (!list.length) { hideSuggest(); return; }
    list.forEach(function (p, i) {
      var li = document.createElement("li");
      li.setAttribute("role", "option");
      li.setAttribute("aria-selected", i === sel ? "true" : "false");
      if (i === sel) li.className = "sel";
      var cn = document.createElement("span");
      cn.className = "cn";
      cn.textContent = p.cn;
      var lat = document.createElement("span");
      lat.className = "lat";
      lat.textContent = p.n;
      li.appendChild(cn);
      li.appendChild(lat);
      li.addEventListener("mousedown", function (e) { e.preventDefault(); submit(p); });
      ul.appendChild(li);
    });
    ul.classList.remove("hidden");
    $("guess-input").setAttribute("aria-expanded", "true");
    ul._list = list;
  }

  /* ==================== 分享卡 ====================
     整张卡画在 canvas 上:屏幕上看到的和存下来的是同一张图。
     用 DOM 排一遍、再用 canvas 排一遍的话,两套排版迟早会走形。

     卡上**只有题面**:队徽链 + 「他是谁?」+ 落款。答案一个字都不出现 ——
     它是拿去考别人的,不是晒成绩的。 */

  /* 二维码指向的地址,写死。扒站的人只要几分钟就能把整站传到自己域名上,
     那样扒出来的站分享出去的卡,二维码还是把人带回这儿。
     ⚠️ **换域名就改这一行**,改完卡才对得上。留空则退回读 location。 */
  var OFFICIAL_HOST = "playerclubs.pages.dev";

  /* 不弹"镜像站"横幅的域名:正主 + 本地开发。
     ⚠️ 以后接了自定义域名,**这儿和 OFFICIAL_HOST 两处都要加** ——
     只改 OFFICIAL_HOST 的话,你自己的新域名会被自己的横幅指控成镜像站。
     `<hash>.playerclubs.pages.dev` 这种 Pages 预览部署靠后缀匹配放行。 */
  function isHomeHost() {
    var h;
    try { h = location.hostname || ""; } catch (e) { return true; }
    if (!h) return true;                       // file:// 打开,没有 hostname
    if (!OFFICIAL_HOST) return true;
    if (h === OFFICIAL_HOST || h === "www." + OFFICIAL_HOST) return true;
    if (h.length > OFFICIAL_HOST.length &&
        h.slice(-(OFFICIAL_HOST.length + 1)) === "." + OFFICIAL_HOST) return true;
    if (h === "localhost" || h === "127.0.0.1" || h === "::1") return true;
    // 局域网真机自测(CLAUDE.md 第八节那条 http://192.168.x.x:8099)
    if (/^(192\.168\.|10\.|172\.(1[6-9]|2\d|3[01])\.)/.test(h)) return true;
    return false;
  }

  /* 扒站的人几分钟就能把整站传到自己域名上。挡不住,但可以让**镜像站自己带着回正主的路标**:
     一是分享卡二维码写死 OFFICIAL_HOST(见分享卡那节),二是这条横幅。
     要去掉它就得先读懂 game.js —— 而多数扒站是脚本自动化的,不会改代码。
     所以这不是"防护",是把门槛从零抬到"得动手"。 */
  function showMirrorNote() { return; }

  /* ---------- 更新公告(抄 D:\guess) ----------
     版本号从 index.html 的 `#news[data-ver]` 读,**不写在这里** ——
     版本号和公告内容在同一个文件里,改公告时才不会漏改版本号。
     新老玩家一视同仁:存的版本号和页面上的不一样就弹一次,弹的当场就记下来
     (不是等他点关闭 —— 直接刷掉页面的人下次不该再被弹一遍)。 */
  function newsVer() {
    var el = $("news");
    return (el && el.getAttribute("data-ver")) || "";
  }

  function openNews() {
    var el = $("news");
    if (!el) return;
    el.classList.remove("hidden");
    try { localStorage.setItem(LS_NEWS, newsVer()); } catch (e) { /* 无痕模式,忽略 */ }
  }

  function closeNews() {
    var el = $("news");
    if (el) el.classList.add("hidden");
  }

  function maybeNews() {
    var el = $("news");
    if (!el || !newsVer()) return;
    var saw = null;
    try { saw = localStorage.getItem(LS_NEWS); } catch (e) { /* 无痕模式:每次都弹,认了 */ }
    if (saw !== newsVer()) openNews();
  }

  var SHARE_W = 360;        // 逻辑宽度,导出时乘 SHARE_SCALE
  var SHARE_SCALE = 3;      // 1080px 宽,够微信朋友圈用
  var shareBlob = null;
  var shareCanExport = true;   // file:// 打开时会变 false,见 drawShareCard 末尾

  /* ⚠️ 队徽高度**不能只按站数定**。队徽裁到贴边之后宽高比从 0.41 到 3.57 都有(中位 0.86),
     行宽取决于实际宽度而不是站数 —— 按站数定高度的话,三站的题里有 46 个会被挤到第二行、
     另外 29 个不会:**同样是三个队徽,版式却不一样**,看着像随机的。
     所以反过来:目标行数按站数定,高度从大往小扫,取第一个能塞进目标行数的。 */
  function targetRows(n) {
    return n <= 4 ? 1 : n <= 8 ? 2 : n <= 12 ? 3 : n <= 18 ? 4 : 5;
  }
  var T_MAX = 110, T_MIN = 34;

  function shareFont(size, weight) {
    return (weight || 400) + " " + size + 'px "PingFang SC", "Microsoft YaHei", ' +
      '"Hiragino Sans GB", system-ui, sans-serif';
  }

  /* 「他是谁？」按几何中心居中会**看上去偏左**:全角问号的字形只占字面框左半边,
     右半是空的,而 textAlign="center" 对齐的是**字面宽度**不是墨迹。
     所以拿 actualBoundingBox(真实笔画范围)把锚点补偿回来,按墨迹居中。 */
  function fillInkCentered(ctx, text, cx, y) {
    ctx.textAlign = "center";
    var dx = 0;
    try {
      var m = ctx.measureText(text);
      if (typeof m.actualBoundingBoxLeft === "number" &&
          typeof m.actualBoundingBoxRight === "number") {
        dx = (m.actualBoundingBoxLeft - m.actualBoundingBoxRight) / 2;
      }
    } catch (e) { /* 老内核没有这两个字段,退回字面居中 */ }
    ctx.fillText(text, cx + dx, y);
  }

  // 主题色从 style.css 里读,不在这儿抄一份 —— 抄一份就会漂,而且漂了没人看得出来
  function cssVar(name) {
    try {
      return getComputedStyle(document.documentElement).getPropertyValue(name).trim() || "#000";
    } catch (e) { return "#000"; }
  }

  function loadImg(src) {
    return new Promise(function (res) {
      var im = new Image();
      im.onload = function () { res(im); };
      im.onerror = function () { res(null); };
      im.src = src;
    });
  }

  function rrect(ctx, x, y, w, h, r) {
    r = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  /* 页面上那圈描边是 CSS drop-shadow,canvas 没有等价物。
     这里把队徽染成纯色剪影,再绕八个方向各画一遍垫在下面 —— 效果一样是**跟随轮廓**,
     透明 PNG 的内部镂空也会被描上(尤文那种整张纯黑的徽章靠这个才读得出形状)。
     注意只用 drawImage + 合成模式,**不碰 getImageData** —— file:// 下读像素会抛 SecurityError。 */
  function silhouette(img, w, h, color) {
    var c = document.createElement("canvas");
    c.width = Math.max(1, Math.round(w));
    c.height = Math.max(1, Math.round(h));
    var x = c.getContext("2d");
    x.drawImage(img, 0, 0, c.width, c.height);
    x.globalCompositeOperation = "source-in";
    x.fillStyle = color;
    x.fillRect(0, 0, c.width, c.height);
    return c;
  }

  /* 把二维码画进 canvas。返回实际占的边长,画不出来返回 0。
     两个地方容易做坏:
     1. **必须垫白底、必须留静区**。深色卡上直接画黑模块对比度是反的,
        四周没留白扫描器也找不到定位图案 —— 看着像个码,就是扫不出来。
     2. **模块要落在整数物理像素上**。导出时整体乘了 SHARE_SCALE,模块宽度带小数的话
        边缘会被重采样成灰边,小尺寸的码直接废掉。 */
  function drawQR(ctx, text, x, y, box) {
    if (!text || !window.QR) return 0;
    var m = window.QR.make(text);
    if (!m) return 0;
    var n = m.length, quiet = 2;
    var px = Math.floor(box * SHARE_SCALE / (n + quiet * 2)) / SHARE_SCALE;
    if (px <= 0) return 0;
    var side = px * (n + quiet * 2);
    ctx.fillStyle = "#ffffff";
    rrect(ctx, x, y, side, side, 3); ctx.fill();
    ctx.fillStyle = "#12140f";
    for (var r = 0; r < n; r++) for (var c = 0; c < n; c++) {
      if (m[r][c]) ctx.fillRect(x + (c + quiet) * px, y + (r + quiet) * px, px, px);
    }
    return side;
  }

  function shareUrl() {
    if (OFFICIAL_HOST) return "https://" + OFFICIAL_HOST + "/";
    try {
      if (!location.origin || location.origin === "null") return "";
      return (location.origin + location.pathname).replace(/index\.html$/, "");
    } catch (e) { return ""; }
  }

  /* 折行。规则和页面上那套必须一样:**箭头绑在它后面那一站上**,
     所以折行时箭头跟着新行的第一站走,不会留在上一行末尾指向空处。 */
  function layoutChain(items, T, maxW) {
    var arrowW = T * 0.40;
    var rows = [], row = [], w = 0;
    items.forEach(function (it, i) {
      var lead = i > 0 ? arrowW : 0;
      if (row.length && w + lead + it.w > maxW) { rows.push(row); row = []; w = 0; }
      it.lead = row.length ? lead : (i > 0 ? lead : 0);
      row.push(it);
      w += it.lead + it.w;
    });
    if (row.length) rows.push(row);
    rows.forEach(function (r) {
      r.w = r.reduce(function (a, it) { return a + it.lead + it.w; }, 0);
    });
    return { rows: rows, arrowW: arrowW };
  }

  function drawShareCard() {
    var cv = $("share-canvas");
    if (!cv || !cv.getContext || !answer) return Promise.resolve();

    var n = answer.c.length + (answer.r ? 1 : 0);
    var padX = 22;
    var maxW = SHARE_W - padX * 2;

    var low = (typeof CREST_LOW !== "undefined" && CREST_LOW[curTheme]) || {};

    return Promise.all(answer.c.map(function (st) {
      return loadImg("assets/crest/" + st[0] + ".png");
    })).then(function (imgs) {
      // 队徽的宽度按各自的宽高比算,所以每个候选高度都要重新量一遍
      function build(t) {
        var out = answer.c.map(function (st, i) {
          var im = imgs[i], w = t;
          if (im && im.naturalHeight) {
            w = Math.min(im.naturalWidth / im.naturalHeight * t, t * 1.3);
          }
          return { img: im, w: w, loan: !!st[1], low: !!low[st[0]] };
        });
        if (answer.r) out.push({ end: true, w: t });
        return out;
      }

      var want = targetRows(n);
      var T = T_MIN, items = null, L = null;
      for (var t = T_MAX; t >= T_MIN; t -= 2) {
        var its = build(t), lay = layoutChain(its, t, maxW);
        if (lay.rows.length <= want) { T = t; items = its; L = lay; break; }
      }
      // 扫到底还是塞不进目标行数(整条链全是横幅型队徽),就按最小高度多折一行,不再缩
      if (!L) { items = build(T_MIN); L = layoutChain(items, T_MIN, maxW); }

      // 「租借」那行:每一站都占位,否则有标记的几站会把整行队徽顶得高低不齐。
      // 字号比例对齐页面(style.css 里是 14/112 ≈ 0.125,窄屏 12/70 ≈ 0.17),
      // 卡上队徽比页面小,取中间偏上再上下夹一下,别让小卡上的字糊成一团、大卡上又喧宾夺主。
      var capF = Math.round(Math.max(8, Math.min(13, T * 0.16)));
      var capH = Math.round(Math.max(13, T * 0.22));
      var rowGap = Math.round(T * 0.22);

      var rows = L.rows;
      var chainH = rows.length * (T + capH) + (rows.length - 1) * rowGap;

      var single = answer.c.length === 1;
      var posH = single ? 22 : 0;
      var askH = 44;
      var footH = 62;
      var H = 26 + chainH + posH + askH + footH + 18;

      cv.width = SHARE_W * SHARE_SCALE;
      cv.height = Math.round(H) * SHARE_SCALE;
      cv.style.width = "100%";
      var ctx = cv.getContext("2d");
      ctx.setTransform(SHARE_SCALE, 0, 0, SHARE_SCALE, 0, 0);

      var C = {
        bg: cssVar("--bg"), text: cssVar("--text"), text2: cssVar("--text-2"),
        dim: cssVar("--dim"), line: cssVar("--line"), outline: cssVar("--crest-outline")
      };
      ctx.fillStyle = C.bg;
      ctx.fillRect(0, 0, SHARE_W, H);

      // ---- 队徽链 ----
      var y = 26;
      rows.forEach(function (row) {
        var x = (SHARE_W - row.w) / 2;      // 每行各自居中,和页面一致
        row.forEach(function (it) {
          if (it.lead) {
            ctx.fillStyle = C.text;
            ctx.font = shareFont(Math.round(T * 0.19), 700);
            ctx.textAlign = "center";
            ctx.textBaseline = "middle";
            ctx.fillText("→", x + it.lead / 2, y + T / 2);
            x += it.lead;
          }
          if (it.end) {
            ctx.fillStyle = C.text;
            ctx.font = shareFont(Math.round(T * 0.30), 700);
            ctx.textAlign = "center";
            ctx.textBaseline = "middle";
            ctx.fillText("退役", x + it.w / 2, y + T / 2);
          } else if (it.img) {
            var h = T, w = it.w;
            var dx = x, dy = y;
            if (it.low) {
              var sil = silhouette(it.img, w, h, C.outline);
              var o = Math.max(1, T * 0.018);
              for (var a = 0; a < 8; a++) {
                var ang = a * Math.PI / 4;
                ctx.drawImage(sil, dx + Math.cos(ang) * o, dy + Math.sin(ang) * o, w, h);
              }
            }
            ctx.drawImage(it.img, dx, dy, w, h);
          }
          if (it.loan) {
            ctx.fillStyle = C.text2;
            ctx.font = shareFont(capF, 700);
            ctx.textAlign = "center";
            ctx.textBaseline = "middle";
            ctx.fillText("租借", x + it.w / 2, y + T + capH / 2);
          }
          x += it.w;
        });
        y += T + capH + rowGap;
      });
      y -= rowGap;

      // ---- 位置提示:只有单一俱乐部的题才有,少了这一行那种题根本没法猜 ----
      if (single) {
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillStyle = C.dim;
        ctx.font = shareFont(12, 400);
        ctx.fillText("位置  " + answer.pos, SHARE_W / 2, y + 11);
        y += posH;
      }

      // ---- 他是谁? ----
      ctx.textBaseline = "middle";
      ctx.fillStyle = C.text;
      ctx.font = shareFont(25, 700);
      fillInkCentered(ctx, "他是谁？", SHARE_W / 2, y + 24);
      y += askH;

      // ---- 页脚:左边落款,右下角域名 + 二维码 ----
      ctx.strokeStyle = C.line; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(padX, y + 6); ctx.lineTo(SHARE_W - padX, y + 6); ctx.stroke();

      var qrBox = 46;
      var qrSide = drawQR(ctx, shareUrl(), SHARE_W - padX - qrBox, y + 16, qrBox);
      var rightEdge = qrSide ? SHARE_W - padX - qrSide - 12 : SHARE_W - padX;

      ctx.textAlign = "left";
      ctx.textBaseline = "alphabetic";
      ctx.fillStyle = C.text;
      ctx.font = shareFont(12, 700);
      ctx.fillText("足一把 · 他是谁？", padX, y + 32);
      ctx.fillStyle = C.dim;
      ctx.font = shareFont(9.5, 400);
      ctx.fillText("bilibili · 神来我也日", padX, y + 47);

      if (qrSide) {
        ctx.textAlign = "right";
        ctx.fillStyle = C.dim;
        ctx.font = shareFont(9, 600);
        ctx.fillText(OFFICIAL_HOST || "", rightEdge, y + 42);
      }

      shareBlob = null;      // 卡重画了,之前存的图作废

      /* ⚠️ file:// 打开时,画进来的队徽会把 canvas 标记成 tainted,
         之后 toBlob / toDataURL 直接抛 SecurityError —— 保存/复制/分享一起断,
         而且错误抛在回调里,页面上一声不吭。所以在这儿先探一次,把原因显式写出来。 */
      try { cv.toDataURL(); shareCanExport = true; }
      catch (e) { shareCanExport = false; }

      syncShareImg();
      syncShareTip();
    });
  }

  function isWechat() {
    try { return /micromessenger/i.test(navigator.userAgent); } catch (e) { return false; }
  }

  /* 微信内置浏览器三样都没有:navigator.share 不存在、ClipboardItem 不存在、
     a[download] 走的是「文件下载」通道(存下来的 png 发到群里是文件卡片,没缩略图)。
     那边唯一走得通的是长按一张真正的 <img>,才会弹出微信自己的「发送给朋友 / 保存图片」。 */
  function syncShareImg() {
    var cv = $("share-canvas"), im = $("share-img");
    if (!cv || !im || !isWechat() || !shareCanExport) return;
    try { im.src = cv.toDataURL("image/png"); } catch (e) { return; }
    cv.classList.add("hidden");
    im.classList.remove("hidden");
  }

  function shareCanShareFile() {
    return !!(navigator.canShare && navigator.share);
  }
  function shareCanCopyImg() {
    return !!(window.ClipboardItem && navigator.clipboard && navigator.clipboard.write);
  }

  /* 按钮能不能用,和「为什么不能用」要一起说清楚。
     局域网 IP(http://192.168.x.x:8099)不算安全上下文,浏览器根本不提供
     navigator.share 和 clipboard,于是两个键一声不吭地消失,看上去就是「按钮坏了」。 */
  function syncShareTip() {
    var tip = $("share-tip");
    var show = function (t) { tip.textContent = t; tip.classList.remove("hidden"); };
    var hide = function () { tip.textContent = ""; tip.classList.add("hidden"); };
    if (!tip) return;

    var hideBtn = function (k, off) {
      var b = document.querySelector('[data-share="' + k + '"]');
      if (b) b.classList.toggle("hidden", !!off);
    };
    hideBtn("share", !shareCanExport || !shareCanShareFile());
    hideBtn("copy", !shareCanExport || !shareCanCopyImg());
    hideBtn("save", !shareCanExport || isWechat());

    if (!shareCanExport) {
      return show("本地 file:// 打开时,队徽会把画布标记成跨域,存不了图。"
        + "起个本地服务器(npm run serve)或者部署之后再用,截屏也行。");
    }
    if (isWechat()) return show("长按上面这张图 → 发送给朋友 / 保存图片");
    if (!shareCanShareFile() || !shareCanCopyImg()) {
      var secure = true;
      try { secure = window.isSecureContext !== false; } catch (e) {}
      return show(secure
        ? "这个浏览器只支持「保存图片」,另外两个键用不了"
        : "浏览器只在 https 和 localhost 下开放分享 / 复制图片。现在是用 IP 访问的,先用「保存图片」。");
    }
    hide();
  }

  function shareCanvasBlob() {
    if (shareBlob) return Promise.resolve(shareBlob);
    return new Promise(function (res) {
      var cv = $("share-canvas");
      if (!cv || !cv.toBlob || !shareCanExport) return res(null);
      try { cv.toBlob(function (b) { shareBlob = b; res(b); }, "image/png"); }
      catch (e) { res(null); }
    });
  }

  function openShare() {
    $("share").classList.remove("hidden");
    $("share-close").focus();
    return drawShareCard();
  }

  function closeShare() {
    $("share").classList.add("hidden");
    // 微信那条路会把 canvas 换成 img,关掉时换回来,否则下一题还顶着上一题的图
    $("share-canvas").classList.remove("hidden");
    $("share-img").classList.add("hidden");
    $("btn-share").focus();
  }

  function shareOpen() { return !$("share").classList.contains("hidden"); }

  function toast(msg) {
    var el = document.createElement("div");
    el.className = "toast";
    el.textContent = msg;
    document.body.appendChild(el);
    setTimeout(function () { el.remove(); }, 1800);
  }

  // ---------- 配色 ----------

  function setTheme(t) {
    curTheme = t;
    document.documentElement.className = t;
    try { localStorage.setItem(LS_THEME, t); } catch (e) { /* 无痕模式,忽略 */ }
    var btns = document.querySelectorAll(".swatch");
    for (var i = 0; i < btns.length; i++) {
      btns[i].classList.toggle("on", btns[i].getAttribute("data-theme") === t);
    }
    // 换主题要重画链条:哪些队徽需要描边是**按主题**算的,换了底色那份名单就变了
    if (answer) renderChain();
    // 分享卡的底色和描边同样跟着主题走,开着的话一起重画,否则卡还是上一套配色
    if (answer && shareOpen()) drawShareCard();
    // 对战里也画着一条链,同样要跟着重画 —— 漏了的话切主题之后对战那条链的描边还是旧名单,
    // 表现为"有几个队徽在新底色上看不见了",而且只在切过主题的人身上出现
    for (var h = 0; h < themeHooks.length; h++) themeHooks[h](curTheme);
  }

  /* ==================== 给 battle.js 的接口 ====================
     对战是**纯增量**:battle.js 是独立的 <script>,后端挂了/file:// 打开就整个不出现,
     单机一行都不受影响(BATTLE-DESIGN.md 第四章第一条)。
     所以这里只暴露"两边必须长得一模一样"的那几样东西,不暴露单机的内部状态。

     ⚠️ **别把队徽链渲染在 battle.js 里再抄一遍。** 对战的题面和单机是同一条链、
     同一套尺寸,抄两份必然走形,而且走形了没有测试会红。 */
  var themeHooks = [];
  var viewHooks = [];
  var battleReported = false;   // battle.js 报过一次可用性没有

  /* 三个视图:home / solo / battle。用 body 上的 class 控制,而不是逐个元素 toggle ——
     逐个 toggle 的话每加一个区块都得记得改这里,漏了就是"切过去还留着上一屏的东西"。
     ⚠️ **首页在 game.js 里,不在 battle.js 里。** 它是主站的一部分:后端连不上时
     首页照样要出来,只是对战那张卡变禁用。 */
  function setView(v) {
    if (v !== "solo" && v !== "battle") v = "home";
    var b = document.body;
    b.classList.toggle("view-home", v === "home");
    b.classList.toggle("view-solo", v === "solo");
    b.classList.toggle("view-battle", v === "battle");
    // 顶栏那三个 tab 标出"你在这儿"。排行榜是弹层不是视图,永远不进 active。
    var tabs = document.querySelectorAll("[data-nav]");
    for (var t = 0; t < tabs.length; t++) {
      tabs[t].classList.toggle("active", tabs[t].getAttribute("data-nav") === v);
    }
    // 第一次进无限模式才出题。放在这儿而不是启动时:从对战切回来时**上一题还在**,
    // 不会因为切了个视图就把没答完的题换掉。
    if (v === "solo" && !answer) newRound(true);
    for (var i = 0; i < viewHooks.length; i++) viewHooks[i](v);
  }

  window.GameCore = {
    search: search,                    // 候选列表:对战的输入框复用同一套归一化和排序
    buildChain: buildChain,            // 对战和单机共用,题面完全一样
    renderPosBadge: renderPosBadge,
    toast: toast,
    theme: function () { return curTheme; },
    onTheme: function (fn) { themeHooks.push(fn); },
    onView: function (fn) { viewHooks.push(fn); },
    setView: setView,
    /* 对战后端探完了叫这个。首页那张卡由此变成可点 / 禁用+原因,昵称行跟着出现。
       ⚠️ 禁用态要**写明原因**:静默的死按钮和坏掉的按钮长得一模一样。 */
    battleReady: function (ok, why) {
      battleReported = true;
      // 排行榜跟着对战一起开关:它也要走后端,后端连不上时点开只会是一片"加载失败"
      ["home-battle", "home-rank"].forEach(function (id) {
        $(id).classList.toggle("off", !ok);
        $(id).disabled = !ok;
      });
      // ⚠️ 顶栏那两个 tab 也要跟着关。只关首页的卡片是不够的:玩家可以先进无限模式,
      // 再从顶栏点「对战模式」—— 那条路绕开了首页,点进去是一片空白。
      ["nav-battle", "nav-rank"].forEach(function (id) { $(id).disabled = !ok; });
      // ⚠️ **两张卡都要写原因**,不是只写对战那张。排行榜原来没有这一行,当时它是底下
      // 那条矮横条、不显眼;现在它是上排的大方块,禁用了不说话就是一整块死掉的白板。
      ["home-battle-off", "home-rank-off"].forEach(function (id) {
        $(id).textContent = ok ? "" : (why || "暂时用不了");
      });
      $("home-id").classList.toggle("hidden", !ok);
    },
    byName: function (n) {
      for (var i = 0; i < PLAYERS.length; i++) if (PLAYERS[i].n === n) return PLAYERS[i];
      return null;
    }
  };

  // ---------- 启动 ----------

  function init() {
    setView("solo");
    var pd = $("home-pool-desc");
    if (pd && typeof PLAYERS !== "undefined") {
      pd.textContent = PLAYERS.length + " 人题库 · " + Object.keys(CLUBS || {}).length + " 家俱乐部队徽 · 每题 5 次机会";
    }
    document.addEventListener("click", function (e) {
      var el = e.target.closest && e.target.closest("[data-view],[data-nav]");
      if (!el || el.disabled) return;
      e.preventDefault();
      var tgt = el.getAttribute("data-view") || el.getAttribute("data-nav");
      if (tgt === "battle") return;
      setView(tgt);
    });

    var saved = null;
    try { saved = localStorage.getItem(LS_THEME); } catch (e) { /* 忽略 */ }
    setTheme(THEMES.indexOf(saved) >= 0 ? saved : DEFAULT_THEME);

    var sw = document.querySelectorAll(".swatch");
    for (var i = 0; i < sw.length; i++) {
      sw[i].addEventListener("click", function () { setTheme(this.getAttribute("data-theme")); });
    }

    var input = $("guess-input");
    input.addEventListener("input", function () { sel = -1; renderSuggest(); });
    input.addEventListener("blur", function () { setTimeout(hideSuggest, 120); });
    input.addEventListener("keydown", function (e) {
      var ul = $("suggest");
      var list = ul.classList.contains("hidden") ? [] : (ul._list || []);
      if (e.key === "ArrowDown" || e.key === "ArrowUp") {
        if (!list.length) return;
        e.preventDefault();
        sel += (e.key === "ArrowDown" ? 1 : -1);
        if (sel < 0) sel = list.length - 1;
        if (sel >= list.length) sel = 0;
        renderSuggest();
      } else if (e.key === "Enter") {
        e.preventDefault();
        if (list.length) submit(list[sel >= 0 ? sel : 0]);
      } else if (e.key === "Escape") {
        hideSuggest();
      }
    });

    $("btn-give-up").addEventListener("click", function () { finish(false, true); });
    $("btn-next").addEventListener("click", newRound);
    $("btn-close").addEventListener("click", newRound);
    var jp = $("btn-dqd-profile");
    if (jp) jp.addEventListener("click", function () {
      if (answer && typeof window.KYM_OPEN_PROFILE === "function") {
        window.KYM_OPEN_PROFILE(answer.cn, answer.n);
      }
    });

    // ---- 分享 ----
    $("btn-share").addEventListener("click", openShare);
    $("share-close").addEventListener("click", closeShare);
    document.addEventListener("keydown", function (e) {
      if (e.key !== "Escape") return;
      if (!$("share").classList.contains("hidden")) closeShare();
    });

    $("share").addEventListener("click", function (e) {
      var btn = e.target.closest && e.target.closest("[data-share]");
      if (!btn) return;
      var kind = btn.getAttribute("data-share");
      shareCanvasBlob().then(function (blob) {
        if (!blob) return toast("这个浏览器存不了图,试试截屏");
        var fname = "足一把-他是谁.png";

        if (kind === "save") {
          var url = URL.createObjectURL(blob);
          var a = document.createElement("a");
          a.href = url; a.download = fname;
          document.body.appendChild(a); a.click(); a.remove();
          // 立刻 revoke 会让部分浏览器下载空文件,等一会儿再收
          setTimeout(function () { URL.revokeObjectURL(url); }, 4000);
          return toast("图片已保存");
        }
        if (kind === "copy") {
          navigator.clipboard.write([new ClipboardItem({ "image/png": blob })]).then(
            function () { toast("图片已复制,可以直接粘贴"); },
            function () { toast("复制失败,用保存那个键吧"); });
          return;
        }
        if (kind === "share") {
          var file = new File([blob], fname, { type: "image/png" });
          if (!navigator.canShare({ files: [file] })) return toast("这个设备不支持分享图片");
          navigator.share({ files: [file], text: "足一把 · 他是谁?——看队徽猜球员" })
            .catch(function () {});      // 用户自己取消不算错,别弹提示
        }
      });
    });

  }

  document.addEventListener("DOMContentLoaded", init);
})();

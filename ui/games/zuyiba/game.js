/* 猜球星 —— 游戏逻辑 */
(function () {
  "use strict";

  var MAX_GUESSES = 10;        // 每日 / 对战 / 无限模式的联赛多选练习
  var MAX_GUESSES_EASY = 8;    // 简单版:题库小,次数跟着收紧
  var MAX_GUESSES_RANKED = 8;  // 计天梯分的无限模式(全部球员 / 单选一个联赛),2026-10 从 10 改 8。
                               // _worker.js 的 INF_MAX_G 必须同一个数,得分曲线按它算
  var TOP5 = ["英超", "西甲", "德甲", "意甲", "法甲"];
  var LS_PREFIX = "fgd_";

  // ---------- 中英双语 ----------
  // /en/ 下是英文版(dist/en/index.html,同一份 game.js)。判定、存档、天梯、对战协议全是中文值不变,
  // 只在显示时翻:界面文案写成 L("中文", "English");球员数据值(国籍/联赛/俱乐部/位置/大洲)
  // 和服务端发来的提示走 D(),查 i18n-en.js 的 EN_DICT,查不到原样返回;球员名走 PN()。
  var LANG = typeof location !== "undefined" && /^\/en(\/|$)/.test(location.pathname) ? "en" : "zh";
  function L(zh, en) { return LANG === "en" ? en : zh; }
  function D(v) {
    if (LANG !== "en" || v == null) return v;
    var dict = window.EN_DICT || {};
    return Object.prototype.hasOwnProperty.call(dict, v) ? dict[v] : v;
  }
  function PN(p) { return LANG === "en" ? p.name : p.cnName; }
  // compare() 出来的格子文字(前后端各一份、受 compare-parity 约束,不能改)在渲染时翻:
  // 数据值整段查 EN_DICT;"2 冠 ↑" / "3 次" 这类去掉量词只留数字和箭头,列名已经说明了单位。
  function CT(text) {
    if (LANG !== "en" || text == null) return text;
    var hit = D(text);
    if (hit !== text) return hit;
    return String(text).replace(/ (冠|次|届)/, "");
  }

  // 公告版本从 index.html 的 #news-modal[data-ver] 读 —— 版本号和公告内容同在一个文件,
  // 改公告时不会漏改版本号,也不会因为浏览器缓存了旧 game.js 而弹不出来
  function newsVer() {
    var el = document.getElementById("news-modal");
    return (el && el.getAttribute("data-ver")) || "";
  }

  // 顶栏语言菜单是 <details>,点菜单外面或按 Esc 收起
  (function () {
    var m = typeof document !== "undefined" && document.getElementById("lang-menu");
    if (!m) return;
    document.addEventListener("click", function (e) { if (m.open && !m.contains(e.target)) m.open = false; });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") m.open = false; });
  })();

  // ---------- 工具 ----------
  function $(id) { return document.getElementById(id); }

  function todayStr() {
    var d = new Date();
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  }

  function prevDateStr(dateStr) {
    var p = dateStr.split("-");
    var d = new Date(+p[0], +p[1] - 1, +p[2]);
    d.setDate(d.getDate() - 1);
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  }

  function hashStr(s) {
    var h = 5381;
    for (var i = 0; i < s.length; i++) {
      h = ((h << 5) + h + s.charCodeAt(i)) >>> 0;
    }
    return h;
  }

  // 搜索归一化:小写、去音调符号、统一特殊字母、去空格和标点
  function norm(s) {
    return s
      .toLowerCase()
      .normalize("NFD")
      .replace(/[̀-ͯ]/g, "")
      .replace(/ø/g, "o").replace(/đ/g, "d").replace(/ł/g, "l").replace(/ß/g, "ss")
      .replace(/[\s\.\-'’·]/g, "");
  }

  function effLeague(p) {
    return p.league;   // 直接显示真实联赛(沙特联/美职联/巴甲/土超…),不再合并为"非五大联赛"
  }

  function effClub(p) {
    if (p.league === "已退役") return "已退役";
    if (TOP5.indexOf(p.league) === -1) return "非五大联赛";
    return p.club;
  }

  function lsGet(key, fallback) {
    try {
      var v = localStorage.getItem(LS_PREFIX + key);
      return v === null ? fallback : JSON.parse(v);
    } catch (e) { return fallback; }
  }
  function lsSet(key, val) {
    try { localStorage.setItem(LS_PREFIX + key, JSON.stringify(val)); } catch (e) { /* ignore */ }
  }

  // ---------- 换域名迁移(2026-08-14,pages.dev 在微信被风控) ----------
  // 身份 pid 存在 localStorage 里,换域名 = 换 origin,老玩家打开新站就是一个全新的号:
  // 天梯分(服务端按 pid 记)和统计(本地)一起归零。
  // 所以旧站公告里的「新域名」入口会把身份打进 query,新站首次打开时接管一次。
  var MIG_HOST = "zuyiba.net";

  // ⚠️ 只在本机还没有 pid 时接管。pid 就是这个游戏的全部身份,没有密码 ——
  // 少了这道门,把链接转发给一个已经在玩的人,会直接顶掉他自己的号。
  function migTake() {
    var q;
    try { q = new URLSearchParams(location.search); } catch (e) { return false; }
    var pid = q.get("mig");
    if (!pid) return false;
    // 认不认都先把参数清掉:别让带着身份的地址留在地址栏,被再次分享或收藏
    try { history.replaceState(null, "", location.pathname + location.hash); } catch (e) { /* ignore */ }
    if (!/^[a-z0-9]{20}$/.test(pid) || lsGet("pid", null) !== null) return false;
    lsSet("pid", pid);
    var nm = q.get("mn");
    if (nm && lsGet("name", null) === null) lsSet("name", nm.slice(0, 24));
    var st = migStats(q.get("ms"));
    if (st && lsGet("stats", null) === null) lsSet("stats", st);
    return true;
  }

  // query 里的统计是从地址栏来的,当成不可信输入逐字段重建,别把整个 JSON 直接塞进 localStorage
  function migStats(raw) {
    if (!raw) return null;
    var s;
    try { s = JSON.parse(raw); } catch (e) { return null; }
    if (!s || typeof s !== "object") return null;
    var out = defaultStats();
    out.played = migNum(s.played);
    out.wins = migNum(s.wins);
    out.streak = migNum(s.streak);
    out.maxStreak = migNum(s.maxStreak);
    if (typeof s.lastWinDate === "string" && /^\d{4}-\d{2}-\d{2}$/.test(s.lastWinDate)) {
      out.lastWinDate = s.lastWinDate;
    }
    // dist 的键是"第几次猜中"。这里不按 MAX_GUESSES 循环 —— 这段跑在模块最上面,
    // 那个 var 还没赋值(函数声明会提升,var 的值不会),按它循环等于一条都收不到。
    if (s.dist && typeof s.dist === "object") {
      Object.keys(s.dist).forEach(function (k) {
        if (/^\d{1,2}$/.test(k)) out.dist[k] = migNum(s.dist[k]);
      });
    }
    return out;
  }
  function migNum(v) {
    var n = Math.floor(Number(v));
    return isFinite(n) && n > 0 ? Math.min(n, 1e6) : 0;
  }

  // 在这里就跑:后面任何一处读 pid 之前必须已经接管完
  migTake();

  // 插入 innerHTML 前转义(昵称等来自网络的文本必须过这一道)
  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }

  // 本机持久身份 id:用于天梯记分和"房间已满/断线重连"判定
  function myPid() {
    var pid = lsGet("pid", null);
    if (!pid) {
      var chars = "abcdefghijkmnpqrstuvwxyz23456789";
      pid = "";
      try {
        var buf = new Uint8Array(20);
        crypto.getRandomValues(buf);
        for (var i = 0; i < buf.length; i++) pid += chars[buf[i] % chars.length];
      } catch (e) {
        for (var j = 0; j < 20; j++) pid += chars[Math.floor(Math.random() * chars.length)];
      }
      lsSet("pid", pid);
    }
    return pid;
  }

  // 昵称:默认随机生成,可在顶栏「昵称」修改
  function myName() {
    var n = lsGet("name", null);
    if (!n) {
      n = L("云", "Player") + (10000 + Math.floor(Math.random() * 90000));
      lsSet("name", n);
    }
    return n;
  }

  function findPlayer(name) {
    for (var i = 0; i < PLAYERS.length; i++) {
      if (PLAYERS[i].name === name) return PLAYERS[i];
    }
    return null;
  }

  // ---------- 对比核心 ----------
  // 返回 6 个属性格 [{text, sub, cls}]
  function compare(guess, answer) {
    var cells = [];

    // 国籍(双国籍:命中任意一个就算对)
    var natCls = (guess.nationality === answer.nationality
      || (guess.dualNationality && guess.dualNationality.indexOf(answer.nationality) !== -1)
      || (answer.dualNationality && answer.dualNationality.indexOf(guess.nationality) !== -1)) ? "g"
      : (guess.continent === answer.continent ? "y" : "x");
    cells.push({ text: guess.nationality, sub: guess.continent, cls: natCls });

    // 联赛
    var gl = effLeague(guess), al = effLeague(answer);
    cells.push({ text: gl, sub: "", cls: gl === al ? "g" : "x" });

    // 俱乐部
    var gc = effClub(guess), ac = effClub(answer);
    cells.push({ text: gc, sub: "", cls: gc === ac ? "g" : "x" });

    // 位置(完全一致才算对,不设"接近")
    cells.push({ text: guess.position, sub: "", cls: guess.position === answer.position ? "g" : "x" });

    // 出生年(直接显示年份,方便猜已故球员;相差 2 年内算接近)
    var byDiff = answer.birthYear - guess.birthYear;
    var byCls = byDiff === 0 ? "g" : (Math.abs(byDiff) <= 2 ? "y" : "x");
    var byArrow = byDiff === 0 ? "" : (byDiff > 0 ? " ↑" : " ↓");
    cells.push({ text: guess.birthYear + byArrow, sub: "", cls: byCls });

    // 号码
    var numDiff = answer.number - guess.number;
    var numCls = numDiff === 0 ? "g" : (Math.abs(numDiff) <= 2 ? "y" : "x");
    var numArrow = numDiff === 0 ? "" : (numDiff > 0 ? " ↑" : " ↓");
    cells.push({ text: "#" + guess.number + numArrow, sub: "", cls: numCls });

    // 欧冠冠军数
    var uclDiff = answer.ucl - guess.ucl;
    var uclCls = uclDiff === 0 ? "g" : (Math.abs(uclDiff) <= 1 ? "y" : "x");
    var uclArrow = uclDiff === 0 ? "" : (uclDiff > 0 ? " ↑" : " ↓");
    cells.push({ text: guess.ucl + " 冠" + uclArrow, sub: "", cls: uclCls });

    // 世界杯参赛届数(相差 1 届内算接近)
    var wcDiff = answer.wc - guess.wc;
    var wcCls = wcDiff === 0 ? "g" : (Math.abs(wcDiff) <= 1 ? "y" : "x");
    var wcArrow = wcDiff === 0 ? "" : (wcDiff > 0 ? " ↑" : " ↓");
    cells.push({ text: guess.wc + " 次" + wcArrow, sub: "", cls: wcCls });

    // 世界杯夺冠次数(无"接近",一致才算对)
    var wtDiff = answer.wcTitle - guess.wcTitle;
    var wtArrow = wtDiff === 0 ? "" : (wtDiff > 0 ? " ↑" : " ↓");
    cells.push({ text: guess.wcTitle + " 冠" + wtArrow, sub: "", cls: wtDiff === 0 ? "g" : "x" });

    return cells;
  }

  // ---------- 游戏状态 ----------
  var mode = "home";           // home | daily | infinite | easy | battle
  var answer = null;
  var guesses = [];            // 已猜球员对象数组
  var finished = false;
  var won = false;
  var activeSuggestion = -1;
  var resultOpenT = null;      // 结算弹窗延迟期间切模式/切题时要取消,避免旧弹窗落到新题目上

  function cancelResultOpen() {
    if (resultOpenT) { clearTimeout(resultOpenT); resultOpenT = null; }
  }
  // ---------- 联网对战:常量与状态 ----------
  // 轮询间隔。实测线上 75 万请求/天(已超 $5 计划的 33 万/天),而请求量 = 同时在线人数 ×
  // 轮询频率,提速就是等比涨钱;且 D1 实例在东欧,尾延迟本来就有几百毫秒,把间隔压到 800ms
  // 收益不成比例。这里维持原值,真正的低延迟留给 WebSocket 那一版。
  var BT_POLL_MS = 1500;       // 局内轮询间隔
  var BT_POLL_IDLE_MS = 2000;  // 备战/局间战果展示时放缓
  var BT_POLL_SLOW_MS = 5000;  // 等对方加入房间时最慢
  var BT_POLL_OVER_MS = 4000;  // 赛后结算页:只为看对方点没点"再来一场"
  var BT_IDLE_MAX_MS = 600000; // 等人/备战阶段挂机超 10 分钟就停轮询,需手动点"继续等待"
  var BT_IDLE_OVER_MS = 180000;// 结算页更容易被晾着(打完就去干别的),3 分钟就停
  var BT_CD_MS = 3000;         // 开局倒计时,与 _worker.js 保持一致
  var BT_ROUND_MS = 120000;    // 常规局限时 2 分钟,与 _worker.js 保持一致
  var BT_OT_MS = 90000;        // 加时局限时 1 分半,与 do-worker 保持一致
  var BT_MAX_GUESSES = 10;     // 常规局每人 10 次;加时不限次数
  var BT_ACK_MS = 1500;        // WS 动作发出后多久没见到状态变化就走 HTTP 补发(实测往返 35~45ms)
  var BT_ROUNDS = 3;           // BO3
  var battle = null;           // {code, role, answers[], room, phase, ...} 无对战时为 null

  // 答案在服务器上做轻度混淆存储(base64 + XOR),避免抓包一眼看到
  function obfuscate(raw) {
    var out = "";
    for (var i = 0; i < raw.length; i++) out += String.fromCharCode(raw.charCodeAt(i) ^ 42);
    return btoa(out).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  }

  function deobfuscate(code) {
    try {
      var b64 = code.replace(/-/g, "+").replace(/_/g, "/");
      while (b64.length % 4) b64 += "=";
      var raw = atob(b64), s = "";
      for (var i = 0; i < raw.length; i++) s += String.fromCharCode(raw.charCodeAt(i) ^ 42);
      return s;
    } catch (e) { return null; }
  }

  function dailyAnswer(dateStr) {
    var pool = CORE_PLAYERS;
    return pool[hashStr("footy-" + dateStr) % pool.length];
  }

  // ---------- 无限模式联赛题库 ----------
  // 核心题库 = 不带 scope 字段的球员(现有 693 人),全部模式共用。
  // 联赛扩容球员带 scope:"league",只进对应联赛的无限模式题库,
  // 不进“全部球员”、每日、简单版和对战 —— 这里的调用方统一用池函数取人。
  var INFINITE_LEAGUES = ["英超", "西甲", "德甲"];
  var CORE_PLAYERS = PLAYERS.filter(function (p) { return !p.scope; });

  function normalizeInfiniteLeagues(value) {
    if (value == null || value === "all") return [];
    var raw = Object.prototype.toString.call(value) === "[object Array]" ? value : [value];
    return INFINITE_LEAGUES.filter(function (league) { return raw.indexOf(league) !== -1; });
  }

  // 兼容第一版保存的单个字符串 infinite_league;一旦重新选择就改存数组。
  var savedInfiniteLeagues = lsGet("infinite_leagues", null);
  if (savedInfiniteLeagues == null) savedInfiniteLeagues = lsGet("infinite_league", "all");
  var infiniteLeagues = normalizeInfiniteLeagues(savedInfiniteLeagues);

  function infiniteLeagueLabel(selected) {
    var leagues = selected == null ? infiniteLeagues : normalizeInfiniteLeagues(selected);
    return leagues.length ? leagues.map(D).join(" + ") : L("全部球员", "All players");
  }

  function infinitePlayerPool(selected) {
    var leagues = selected == null ? infiniteLeagues : normalizeInfiniteLeagues(selected);
    if (!leagues.length) return CORE_PLAYERS;
    return PLAYERS.filter(function (p) { return leagues.indexOf(p.league) !== -1; });
  }

  // 联赛无限模式和"选了小题库的对战房间"限制搜索;每日、简单版单机沿用核心库。
  // (对战的池子由服务端下发的房间题库决定,见 battleSearchPool)
  function searchPlayerPool() {
    if (mode === "battle") return battleSearchPool();
    return mode === "infinite" ? infinitePlayerPool() : CORE_PLAYERS;
  }

  // 全部球员(0 个联赛)和单选联赛都计入天梯,各记各的榜;多选组合是练习
  function isInfiniteRanked() { return infiniteLeagues.length <= 1; }

  // 当前无限模式的计分榜:全部球员 = "infinite";单选联赛 = 该联赛;多选 = 练习(null)
  function infiniteRankMode() {
    if (infiniteLeagues.length === 1) return infiniteLeagues[0];
    if (infiniteLeagues.length === 0) return "infinite";
    return null;
  }

  function randomAnswer(pool) {
    var list = pool && pool.length ? pool : CORE_PLAYERS;
    return list[Math.floor(Math.random() * list.length)];
  }

  // ---------- 简单版题库 ----------
  // 纯按知名度手工挑的名单(填英文 name)。库里没有知名度字段,任何客观字段都不是
  // 好代理(比如"欧冠冠军≥1"有 177 人,却会把凯恩和姆巴佩排除在外),所以只能手写。
  // 简单版是单机模式,对战不用这个库 —— do-worker 那边不需要同步任何东西。
  // 名单为空时首页那张卡自动显示"题库整理中"且不可点。
  var STAR_NAMES = [
    // —— 英超 ——
    "Erling Haaland", "Rodri", "Phil Foden", "Bernardo Silva", "Gianluigi Donnarumma", "Ruben Dias",
    "Mohamed Salah", "Virgil van Dijk", "Alisson Becker", "Florian Wirtz", "Alexander Isak", "Alexis Mac Allister",
    "Bukayo Saka", "Martin Odegaard", "Declan Rice", "William Saliba", "Kai Havertz",
    "Cole Palmer", "Enzo Fernandez", "Moises Caicedo", "Alejandro Garnacho",
    "Cristian Romero", "James Maddison", "Mohammed Kudus",
    "Bruno Fernandes", "Casemiro", "Matthijs de Ligt", "Harry Maguire", "Matheus Cunha",
    "Emiliano Martinez", "Ollie Watkins", "Jadon Sancho", "Jack Grealish", "Jordan Pickford",
    "Sandro Tonali", "Anthony Gordon", "Bruno Guimaraes", "Kaoru Mitoma",
    // —— 西甲 ——
    "Kylian Mbappe", "Vinicius Junior", "Jude Bellingham", "Thibaut Courtois", "Rodrygo",
    "Federico Valverde", "Dani Carvajal", "Antonio Rudiger", "Trent Alexander-Arnold", "Eduardo Camavinga",
    "Robert Lewandowski", "Lamine Yamal", "Pedri", "Gavi", "Frenkie de Jong", "Raphinha",
    "Marc-Andre ter Stegen", "Marcus Rashford", "Joao Cancelo",
    "Antoine Griezmann", "Jan Oblak", "Julian Alvarez", "Koke",
    "Nico Williams", "Aymeric Laporte", "Isco", "Antony", "Takefusa Kubo",
    // —— 德甲 ——
    "Harry Kane", "Manuel Neuer", "Jamal Musiala", "Joshua Kimmich", "Alphonso Davies",
    "Michael Olise", "Serge Gnabry", "Kim Min-jae", "Luis Diaz", "Serhou Guirassy", "Mario Gotze",
    // —— 法甲 ——
    "Ousmane Dembele", "Vitinha", "Achraf Hakimi", "Khvicha Kvaratskhelia", "Marquinhos", "Lee Kang-in",
    // —— 意甲 ——
    "Lautaro Martinez", "Marcus Thuram", "Nicolo Barella", "Hakan Calhanoglu",
    "Luka Modric", "Rafael Leao", "Mike Maignan", "Christian Pulisic",
    "Dusan Vlahovic", "Paulo Dybala", "Alvaro Morata", "David de Gea",
    "Kevin De Bruyne", "Romelu Lukaku", "Scott McTominay",
    // —— 其他联赛的大牌 ——
    "Lionel Messi", "Luis Suarez", "Cristiano Ronaldo", "Sadio Mane", "Kingsley Coman", "Joao Felix",
    "Karim Benzema", "N'Golo Kante", "Riyad Mahrez", "Neymar", "Son Heung-min", "Thomas Muller",
    "Marco Reus", "Angel Di Maria", "Edinson Cavani", "Sergio Ramos", "James Rodriguez",
    "Victor Osimhen", "Mauro Icardi", "Ilkay Gundogan", "Leroy Sane", "Pierre-Emerick Aubameyang",
    "Thiago Silva", "Hulk", "Memphis Depay", "Lucas Paqueta", "Andre Onana", "Ederson",
    "Darwin Nunez", "Olivier Giroud", "Christian Eriksen", "Granit Xhaka", "Paul Pogba",
    "Wu Lei", "Zhang Yuning",
    // —— 已退役 ——
    "Pele", "Diego Maradona", "Ronaldo Nazario", "Ronaldinho", "Zinedine Zidane", "David Beckham",
    "Kaka", "Thierry Henry", "Andrea Pirlo", "Gianluigi Buffon", "Iker Casillas", "Xavi",
    "Andres Iniesta", "Francesco Totti", "Paolo Maldini", "Fabio Cannavaro", "Miroslav Klose",
    "Arjen Robben", "Franck Ribery", "Wayne Rooney", "Steven Gerrard", "Frank Lampard", "John Terry",
    "Didier Drogba", "Samuel Eto'o", "Zlatan Ibrahimovic", "Sergio Aguero", "David Villa",
    "Fernando Torres", "Roberto Baggio", "Luis Figo", "Toni Kroos", "Eden Hazard", "Gareth Bale",
    "Xabi Alonso", "Sergio Busquets", "Gerard Pique", "Wesley Sneijder", "Oliver Kahn", "Petr Cech",
    "Carles Puyol", "Rio Ferdinand", "Marcelo", "Pepe", "Raphael Varane", "Giorgio Chiellini",
    "Javier Zanetti", "Roberto Carlos", "Cafu", "Paul Scholes", "Ryan Giggs", "Cesc Fabregas",
    "David Silva", "Michael Owen", "Raul", "Ruud van Nistelrooy", "Robin van Persie",
    "Andriy Shevchenko", "Pavel Nedved", "Alessandro Del Piero", "Filippo Inzaghi",
    "Gabriel Batistuta", "Johan Cruyff", "Franz Beckenbauer", "Marco van Basten", "Rivaldo",
    "Romario", "Bastian Schweinsteiger", "Nemanja Vidic", "Yaya Toure", "Carlos Tevez", "Adriano",
    "Oscar", "Paulinho", "Dario Conca", "Sun Jihai", "Zheng Zhi", "Fan Zhiyi"
  ];

  var starCache = null;
  function starPool() {
    if (starCache) return starCache;
    var byName = {};
    for (var i = 0; i < CORE_PLAYERS.length; i++) byName[CORE_PLAYERS[i].name] = CORE_PLAYERS[i];
    var out = [];
    for (var j = 0; j < STAR_NAMES.length; j++) {
      var p = byName[STAR_NAMES[j]];
      if (p) out.push(p);
    }
    starCache = out;
    return out;
  }

  // 少于 10 人抽题就没意义了,直接当没开放
  function easyReady() { return starPool().length >= 10; }

  function easyAnswer() {
    var pool = starPool();
    return pool[Math.floor(Math.random() * pool.length)];
  }

  // 每日/对战 10 次,简单版和计分的无限模式 8 次,联赛多选练习 10 次。
  // (对战的简单版房间仍是 10 次 —— 局数、次数、判定都由服务端那一份状态机管,别在这里给它另开一套)
  // 切换联赛会直接开新一局,所以同一局里上限不会中途变。
  function maxGuesses() {
    if (mode === "easy") return MAX_GUESSES_EASY;
    if (mode === "infinite" && isInfiniteRanked()) return MAX_GUESSES_RANKED;
    return MAX_GUESSES;
  }

  // ---------- 对战房间题库 ----------
  // 建房时选一次,整场(含再战)不变,加入的一方从服务端下发的房间状态里得知。
  // "all" 之外都是小池子,一律不计天梯分 —— 简单版几次就能蒙中、德甲只有五十来人,
  // 记进同一张对战榜没有可比性。
  // ⚠️ 池子定义必须和 do-worker/src/index.js 的 poolPlayers() 逐条一致:
  // 服务端从 players-data.js 抽题(不含 scope:"league" 的联赛扩容球员),
  // 所以联赛池这里也只能取核心库,否则会出现"搜得到但服务端永远不会抽到"的人。
  var BATTLE_POOLS = ["all", "easy", "英超", "西甲", "德甲"];
  var BATTLE_POOL_MIN = 10;
  var battlePoolCache = {};

  function normBattlePool(v) {
    return BATTLE_POOLS.indexOf(String(v == null ? "" : v)) > 0 ? String(v) : "all";
  }

  function battlePoolLabel(key) {
    key = normBattlePool(key);
    return key === "all" ? L("全部球员", "All players") : key === "easy" ? L("简单版", "Easy Mode") : D(key);
  }

  function battlePoolPlayers(key) {
    key = normBattlePool(key);
    if (key === "all") return CORE_PLAYERS;
    if (key === "easy") return starPool();
    if (!battlePoolCache[key]) {
      battlePoolCache[key] = CORE_PLAYERS.filter(function (p) { return p.league === key; });
    }
    return battlePoolCache[key];
  }

  // 只有"全部球员"计对战天梯分
  function battlePoolRanked(key) { return normBattlePool(key) === "all"; }

  // 人太少的池子不给开房(简单版名单没填满时就是这种情况)
  function battlePoolReady(key) { return battlePoolPlayers(key).length >= BATTLE_POOL_MIN; }

  // 大厅里选中的题库(只影响"创建房间";随机匹配固定用全部球员)
  var battlePool = normBattlePool(lsGet("battle_pool", "all"));

  // 对战搜索候选人:房间的题库以服务端下发的为准,还没同步到就用本地选的那个
  function battleSearchPool() {
    return battlePoolPlayers(battle ? battle.pool : battlePool);
  }

  // ---------- 配色 ----------
  // 三套:纸白(默认,sand) / 夜场(green) / 球场(mint)。键名沿用老的,玩家存过的选择不失效。玩家在首页选,记在 localStorage。
  // index.html 的 <head> 里有一段内联脚本先读一次,避免刷新时闪一下默认色。
  var THEMES = ["pitch", "sand", "green", "mint"];
  var THEME_DEFAULT = "pitch";

  function applyTheme(key) {
    if (THEMES.indexOf(key) === -1) key = THEME_DEFAULT;
    document.documentElement.className = "bg-" + key;
    lsSet("theme", key);
    document.querySelectorAll(".sw").forEach(function (b) {
      b.classList.toggle("on", b.getAttribute("data-theme") === key);
    });
  }

  // ---------- 渲染 ----------
  function clearBoard() {
    var board = $("board");
    var rows = board.querySelectorAll(".row:not(.header-row)");
    rows.forEach(function (r) { r.remove(); });
  }

  // cells/hit 由对战模式传入(判定在服务端做,客户端没有答案);
  // 每日和无限模式仍然本地 compare。
  function addGuessRow(guess, animate, cells, hit) {
    var res = cells || compare(guess, answer);
    var isHit = cells ? !!hit : (guess.name === answer.name);
    var row = document.createElement("div");
    row.className = "row";

    var nameCell = document.createElement("div");
    nameCell.className = "cell name-cell " + (isHit ? "g" : "");
    nameCell.innerHTML = "<span>" + PN(guess) + "</span><span class='sub'>" + (LANG === "en" ? "" : guess.name) + "</span>";
    row.appendChild(nameCell);

    nameCell.style.setProperty("--i", 0);
    res.forEach(function (c, i) {
      var cell = document.createElement("div");
      cell.className = "cell " + c.cls;
      cell.style.setProperty("--i", i + 1);
      var html = "<span>" + CT(c.text) + "</span>";
      if (c.sub) html += "<span class='sub'>" + CT(c.sub) + "</span>";
      cell.innerHTML = html;
      if (animate) {
        // 对战是抢手速的,10 格逐个揭示要 1.2 秒太拖节奏,这里明显加快
        var step = mode === "battle" ? 45 : 130;
        cell.style.visibility = "hidden";
        setTimeout(function () {
          cell.style.visibility = "visible";
          cell.classList.add("reveal");
        }, step * (i + 1));
      }
      row.appendChild(cell);
    });

    $("board").appendChild(row);
    // 猜中:十格翻完之后整行从左到右跳一下(CSS 的 .row.win,按 --i 错开)
    if (isHit && animate) {
      var stepAll = mode === "battle" ? 45 : 130;
      setTimeout(function () { row.classList.add("win"); }, stepAll * res.length + 250);
    }
  }

  // 次数格:mg 格,用过的填色,猜中的最后一格是绿的;新填上的那格弹一下
  var pipsShown = 0;
  function renderPips(mg) {
    var box = $("guess-pips");
    if (!box) return;
    var used = Math.min(guesses.length, mg);
    var html = "";
    for (var i = 0; i < mg; i++) {
      var cls = "pip";
      if (i < used) cls += (won && i === used - 1) ? " win" : " on";
      if (i < used && i >= pipsShown) cls += " new";
      html += "<i class=\"" + cls + "\"></i>";
    }
    box.innerHTML = html;
    box.title = L("已猜 ", "Guessed ") + used + " / " + mg + L(" 次", "");
    box.classList.remove("hidden");
    pipsShown = used;
  }

  function updateStatus() {
    renderModeNote();
    // 放弃按钮:只在每日/无限模式且本局未结束时显示(对战模式有专门的"认输")
    var gb = $("btn-giveup");
    if (gb) gb.classList.toggle("hidden", mode === "battle" || finished);
    // 结算弹窗关掉之后就没入口再看了(分享按钮也在里面),补一个"看结算"
    var rb = $("btn-result");
    if (rb) rb.classList.toggle("hidden", mode === "battle" || !finished);
    if (mode === "battle") {
      var blabel = L("对战模式", "Online Battle");
      if (battle && battle.room && battle.room.p2_joined) {
        var w = btWins(battle.room), me = battle.role - 1;
        var rd = battle.room.round;
        blabel = (btIsOt(rd) ? btRoundName(rd) : L("第 ", "Round ") + rd + "/" + BT_ROUNDS + L(" 局", ""))
          + L(" · 你 ", " · You ") + w[me] + " : " + w[1 - me] + " " + btOppName();
      }
      if (battle && battle.phase === "playing") {
        // 加时不限次数,只报第几次;常规局要让人看见还剩几次
        blabel += btIsOt(battle.room.round)
          ? L(" · 第 ", " · Guess ") + (guesses.length + 1) + L(" 次猜测", "")
          : L(" · 第 ", " · Guess ") + Math.min(guesses.length + 1, BT_MAX_GUESSES) + " / " + BT_MAX_GUESSES + L(" 次", "");
      }
      if (battle && battle.myOut) blabel += L(" · 你已用完,等对方", " · You're out, waiting for opponent");
      $("status-text").textContent = blabel;
      $("guess-pips").classList.add("hidden");
      var binput = $("search");
      var canType = !!(battle && battle.phase === "playing" && !battle.myFinished && !battle.myOut);
      binput.disabled = !canType;
      binput.placeholder = canType ? L("拼手速!输入球员名字…", "Hurry! Type a player name…") : "";
      return;
    }
    // 换一题按钮:已经猜过就会记一次未猜中,按钮上说清楚,别让人觉得被坑
    var nbtn = $("btn-new-round");
    if (nbtn && mode === "infinite") {
      var counts = isInfiniteRanked() && !finished && guesses.length > 0;
      nbtn.textContent = counts ? L("换一题(记未猜中)", "New puzzle (counts as a miss)") : L("换一题", "New puzzle");
      nbtn.title = counts ? L("本局已经猜过,换题会记为一次未猜中", "You've already guessed this round. A new puzzle counts as a miss.")
        : isInfiniteRanked() ? L("还没猜过,换题不计成绩", "No guesses yet, so a new puzzle isn't scored") : L("联赛练习不计入天梯", "League practice is unranked");
    } else if (nbtn && mode === "easy") {
      // 简单版不计天梯,换题没有任何代价,不用警告
      nbtn.textContent = L("换一题", "New puzzle");
      nbtn.title = "";
    }

    var label = mode === "daily" ? L("每日挑战 ", "Daily ") + todayStr()
              : mode === "easy" ? L("无限模式(简单版)", "Endless (Easy Mode)")
              : L("无限模式 · ", "Endless · ") + infiniteLeagueLabel();
    var mg = maxGuesses();
    var text;
    if (finished) {
      text = won ? label + L(" · 已猜中(", " · Solved (") + guesses.length + "/" + mg + L(")", ")")
                 : label + L(" · 答案:", " · Answer: ") + PN(answer);
    } else {
      text = label;
    }
    $("status-text").textContent = text;
    renderPips(mg);

    // 本局结束后搜索框已经没用了,整条收起来把棋盘往上带一行,
    // 别留一个只写着"已结束"的禁用输入框占掉 60px
    var sw = $("search-wrap");
    if (sw) sw.classList.toggle("hidden", finished);
    if (finished) hideSuggestions();

    var input = $("search");
    input.disabled = finished;
    input.placeholder = L("输入球员名字(中文/英文)…", "Type a player name…");
  }

  function renderLeagueFilter() {
    var box = $("league-filter");
    if (!box) return;
    var visible = mode === "infinite";
    box.classList.toggle("hidden", !visible);
    if (!visible) return;
    box.querySelectorAll("input[data-league]").forEach(function (input) {
      var key = input.getAttribute("data-league");
      var active = key === "all" ? infiniteLeagues.length === 0 : infiniteLeagues.indexOf(key) !== -1;
      input.checked = active;
      if (input.parentNode) input.parentNode.classList.toggle("active", active);
    });
  }

  // 无限模式下提示当前题库以及是否计入现有总榜。
  // 一律先报题库名和人数:全部球员 = 核心库 693 人,单选联赛 = 该联赛全量,
  // 组合 = 各联赛并集 —— 别让玩家在「全部」里不知道这是多少人。
  function renderModeNote() {
    var el = $("mode-note");
    if (!el) return;
    renderLeagueFilter();
    if (mode === "infinite") {
      var poolLabel = infiniteLeagueLabel();
      var poolSize = "<strong>" + infinitePlayerPool().length + L(" 人", " players") + "</strong>"
        + (infiniteLeagues.length === 0 ? L("核心库", " core pool") : "");
      el.innerHTML = poolLabel + L("题库 · ", " pool · ") + poolSize + L(" · 纯本地无限畅玩", " · Offline Endless");
      el.classList.remove("hidden");
    } else if (mode === "easy") {
      el.innerHTML = L("大牌球星精选库 · <strong>纯本地 8 次机会</strong>", "Famous stars · <strong>8 guesses</strong>");
      el.classList.remove("hidden");
    } else {
      el.innerHTML = "";
      el.classList.add("hidden");
    }
  }

  // ---------- 结算 ----------
  function answerInfoHtml() {
    var p = answer;
    var clubLine = p.league === "已退役"
      ? L("已退役", "Retired")
      : D(p.club) + (TOP5.indexOf(p.league) === -1 ? L("(非五大联赛)", " (non-top-5)") : "");
    // 顺序和棋盘上的列一致 —— 对照着看自己哪一格猜岔了
    var rows = [
      [L("国籍", "Nationality"), D(p.nationality) + (p.dualNationality && p.dualNationality.length ? "/" + p.dualNationality.map(D).join("/") : "")], [L("位置", "Position"), D(p.position)],
      [L("联赛", "League"), D(p.league)], [L("俱乐部", "Club"), clubLine],
      [L("出生年", "Born"), p.birthYear], [L("号码", "No."), "#" + p.number],
      [L("欧冠", "UCL"), p.ucl + L(" 冠", " titles")], [L("世界杯", "World Cup"), p.wc + L(" 届", " times")],
      [L("世界杯冠军", "WC titles"), p.wcTitle + L(" 次", "")]
    ];
    return "<div class='big'>" + esc(PN(p)) + (LANG === "en" ? "" : " (" + esc(p.name) + ")") + "</div>"
      + "<div class='kvs'>" + rows.map(function (r) {
        return "<div class='kv'><span class='k'>" + r[0] + "</span><span class='v'>" + esc(String(r[1])) + "</span></div>";
      }).join("") + "</div>";
  }

  function openResultModal() {
    $("result-title").textContent = won
      ? L("猜对了 · 用了 ", "Solved in ") + guesses.length + L(" 次", " guesses")
      : L("很遗憾,没猜中", "Not this time");
    $("result-answer").innerHTML = answerInfoHtml();
    // 只有无限模式会往这行里写天梯分;别让上一局的残留跟着"看结算"回来
    if (mode !== "infinite") $("result-elo").innerHTML = "";
    $("btn-share").classList.toggle("hidden", mode !== "daily");
    $("btn-result-stats").classList.toggle("hidden", mode !== "daily");
    $("btn-next").classList.toggle("hidden", mode !== "infinite" && mode !== "easy");
    $("share-toast").classList.add("hidden");
    openModal("result-modal");
  }

  function finishGame(didWin) {
    finished = true;
    won = didWin;
    if (mode === "daily") {
      saveDailyState();
      updateStats(didWin, guesses.length);
    }
    $("result-elo").innerHTML = "";   // 先清上一局的天梯行;无限模式结算回包后异步填充
    if (mode === "infinite") {
      if (isInfiniteRanked()) submitInfiniteElo(didWin, guesses.length);
      else $("result-elo").innerHTML = "<span class='battle-warn'>" + infiniteLeagueLabel()
        + L("联赛练习 · 不计入天梯", " practice · unranked") + "</span>";
    }
    updateStatus();
    cancelResultOpen();
    // 猜中时多等一会儿,让棋盘那一行翻完、跳完(见 addGuessRow 的 .win)再弹结算
    resultOpenT = setTimeout(function () {
      resultOpenT = null;
      openResultModal();
    }, didWin ? 2300 : 1000);
  }

  // ---------- 后端可用性 ----------
  // CF 免费额度耗尽时 /api/* 会返回 429,但静态页面照常直发,所以每日挑战/无限模式不受影响。
  // 只把 429 和 5xx 当成"后端挂了";404/409 这类是正常业务错误,仍按 JSON 解析出具体提示。
  var apiState = { down: false, quota: false };

  function apiIsFatalStatus(status) { return status === 429 || status >= 500; }

  function apiMarkDown(status) {
    var changed = !apiState.down || (status === 429 && !apiState.quota);
    apiState.down = true;
    if (status === 429) apiState.quota = true;
    if (changed && mode === "battle") btRender();
  }

  function apiMarkUp() {
    if (!apiState.down) return;
    apiState.down = false;
    apiState.quota = false;
    if (mode === "battle") btRender();
  }

  // ---------- 天梯(ELO) ----------
  // 上报失败(断网/额度耗尽)先存本地,之后自动按顺序补交,不让成绩白打
  var ELO_Q_KEY = "elo_queue";
  var ELO_Q_MAX = 50;          // 只留最近 50 局,防止长期离线撑爆 localStorage

  function eloQueue() {
    var q = lsGet(ELO_Q_KEY, null);
    return Object.prototype.toString.call(q) === "[object Array]" ? q : [];
  }

  function eloQueuePush(won, g, mode) {
    var q = eloQueue();
    q.push({ won: won ? 1 : 0, g: g, mode: mode || "infinite" });
    lsSet(ELO_Q_KEY, q.length > ELO_Q_MAX ? q.slice(q.length - ELO_Q_MAX) : q);
  }

  // limit 由服务端回包带上(DAY_LIMIT),别在这儿写死数字 —— 改后端上限时前端文案会自己跟着走
  function eloRejectMsg(code, limit) {
    if (code === "daylimit") return L("今天的天梯计分已达上限(每天 ", "Today's rating limit is reached (") + (limit || 500) + L(" 局),明天再来~ 现在还能照常玩,只是不计分。", " games per day). Come back tomorrow. You can still play, just unranked.");
    if (code === "flagged") return L("这个账号的成绩被判定为异常,已停止计分。", "This account was flagged, so rating is paused.");
    if (code === "ratelimit") return L("当前网络提交太频繁,本局成绩已暂存,稍后自动补交。", "Too many submissions right now. This game is saved and will sync shortly.");
    return L("本局成绩未能计入天梯。", "This game couldn't be added to the ladder.");
  }

  function postInfiniteElo(rec) {
    return fetch("/api/rank/infinite", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ pid: myPid(), name: myName(), won: rec.won, g: rec.g, mode: rec.mode })
    }).then(function (r) {
      if (apiIsFatalStatus(r.status)) { apiMarkDown(r.status); throw new Error("down"); }
      return r.json();
    }).then(function (res) {
      if (res && res.error) {
        var err = new Error(res.error);
        err.limit = res.limit;                 // daylimit 时服务端会带上当天上限,文案直接用它
        // 业务性拒绝:这条永远交不上去,别让它堵在队头(toofast 除外,那个稍后能成)
        err.drop = (res.error === "daylimit" || res.error === "flagged");
        throw err;
      }
      if (!res || res.rating == null) throw new Error("bad");
      apiMarkUp();
      return res;
    });
  }

  // 按时间顺序逐条补交,中途失败就停下把剩下的留到下次(服务器挂着时不空烧请求)
  function eloFlush(done) {
    var q = eloQueue();
    if (!q.length) { if (done) done(null); return; }
    postInfiniteElo(q[0]).then(function (res) {
      var rest = eloQueue().slice(1);
      lsSet(ELO_Q_KEY, rest);
      if (rest.length) eloFlush(done);
      else if (done) done(res);
    }).catch(function (err) {
      if (err && err.drop) {                 // 交不上去的丢掉,否则整条队列永远卡住
        lsSet(ELO_Q_KEY, eloQueue().slice(1));
        if (done) done({ rejected: err.message, limit: err.limit });
        return;
      }
      if (done) done(null);
    });
  }

  // 无限模式每打完一局结算:先入队再冲队列,保证补交顺序和本局结果一致。
  // silent:点"换一题"提前弃局时用,只补记成绩,不往结算弹窗里写东西。
  // board 是"这局记到哪张榜"(infinite / 英超 / 西甲 / 德甲),别取名 mode ——
  // 下面那道守卫读的是全局 mode("现在还在无限模式吗"),重名会把它一起遮掉,
  // 结果就是单选联赛时这行天梯分永远写不出来。
  function submitInfiniteElo(didWin, n, silent) {
    var st = lsGet("local_inf", { played: 0, wins: 0, streak: 0, maxStreak: 0 });
    st.played++;
    if (didWin) {
      st.wins++;
      st.streak++;
      if (st.streak > st.maxStreak) st.maxStreak = st.streak;
    } else {
      st.streak = 0;
    }
    lsSet("local_inf", st);
    if (silent) return;
    var el = $("result-elo");
    if (!el || mode !== "infinite") return;
    var wr = st.played ? Math.round(st.wins * 100 / st.played) : 0;
    el.innerHTML = "本地无限模式 · 已猜中 <strong>" + st.wins + "/" + st.played + "</strong>（胜率 " + wr + "%）· 当前连胜 <strong>" + st.streak + "</strong>（最高 " + st.maxStreak + "）";
  }

  // 榜的取值:battle / infinite(全部球员)/ 英超 / 西甲 / 德甲,
  // 后四个的按钮由 index.html 的 #rank-league-tabs 用 data-lmode 声明,这里不再重复一份常量
  var rankMode = "battle";
  var rankSeason = "current";

  function openRank(m) {
    // 弹窗原来是关着的 = 这是一次全新的"打开排行榜",赛季回到当前榜。
    // rankSeason 是模块级状态,不重置的话玩家看过一次"26赛季"就会一直停在历史榜上,
    // 下次打开看到的是"仅保留前 50",容易误以为自己的成绩没了。
    // 只在这里重置,不写在切"对战/无限"页签的路径上 —— 弹窗已经开着时要让玩家留在他正看的赛季。
    if ($("rank-modal").classList.contains("hidden")) rankSeason = "current";
    // 无限模式里点"排行榜":直接进当前正在打的榜(单选联赛进联赛榜,全部球员进总榜)
    if (m === "infinite" && mode === "infinite" && infiniteRankMode()) m = infiniteRankMode();
    if (m) rankMode = m;
    renderRankTabs();
    loadRank();
    openModal("rank-modal");
  }

  function renderRankTabs() {
    $("rank-tab-battle").classList.toggle("active", rankMode === "battle");
    $("rank-tab-infinite").classList.toggle("active", rankMode !== "battle");
    var box = $("rank-league-tabs");
    if (box) {
      box.classList.toggle("hidden", rankMode === "battle");
      box.querySelectorAll("button").forEach(function (b) {
        b.classList.toggle("active", b.getAttribute("data-lmode") === rankMode);
      });
    }
    var seasons = $("rank-season-tabs");
    if (seasons) seasons.querySelectorAll("button").forEach(function (b) {
      b.classList.toggle("active", b.getAttribute("data-rseason") === rankSeason);
    });
  }

  function loadRank() {
    $("rank-me").innerHTML = "";
    $("rank-list").innerHTML = "<p class='muted'>" + L("加载中…", "Loading…") + "</p>";
    fetch("/api/rank/top?mode=" + rankMode + "&season=" + rankSeason + "&pid=" + myPid())
      .then(function (r) { return r.json(); })
      .then(function (res) {
        if (!res || res.error) {
          $("rank-list").innerHTML = "<p class='muted'>" + esc(btApiErrMsg(res && res.error || "net")) + "</p>";
          return;
        }
        renderRank(res);
      })
      .catch(function () {
        $("rank-list").innerHTML = "<p class='muted'>" + L("网络异常,加载失败,稍后再试。", "Network error. Please try again later.") + "</p>";
      });
  }

  function renderRank(res) {
    var isBattle = rankMode === "battle";
    var isHistory = rankSeason === "26";
    var html = "";
    (res.list || []).forEach(function (r, i) {
      var wr = r.played ? Math.round(r.wins / r.played * 100) : 0;
      // 前三名不再用奖牌 emoji,改成和首页天梯一样的绿/黄/灰小砖
      html += "<div class='rank-row" + (i < 3 ? " top" : "") + "'>"
        + "<span class='rk'>" + (i + 1) + "</span>"
        + "<span class='nm'>" + esc(r.name || L("无名球友", "Anonymous")) + "</span>"
        + "<span class='elo'>" + r.rating + "</span>"
        + "<span class='sub2'>" + r.played + L(" 场 · ", " games · ") + (isBattle ? L("胜率", "Win rate ") : "") + wr + "%</span>"
        + "</div>";
    });
    $("rank-list").innerHTML = html || "<p class='muted'>" + L("还没有人上榜,快去玩一局抢头名!", "No one on the board yet. Play a game to take the top spot!") + "</p>";
    var me = res.me;
    // 顺手把无限模式的分数和名次缓存下来,首页的身份条和模式卡直接读它,
    // 不为了显示一个数字再多发一次请求(免费额度紧)
    if (!isHistory && !isBattle && me) {
      lsSet("last_rating", { mode: rankMode, rating: me.rating, rank: me.capped ? null : me.rank });
    }
    // capped:服务端的名次只精确统计到前 1000(再往后 COUNT(*) 要扫全表),超出就显示 1000+
    var rankTxt = me ? (me.capped ? "1000+" : "#" + me.rank) : "";
    $("rank-me").innerHTML = isHistory
      ? L("26赛季已结束，仅保留该榜前 50 名。", "Season 26 is over. Only the top 50 are kept.")
      : me
      ? L("我:", "Me: ") + "<strong>" + esc(me.name || myName()) + "</strong>" + L(" · 排名 ", " · Rank ") + "<strong>" + rankTxt + "</strong>" + L(" · 天梯分 ", " · Rating ") + "<strong>" + me.rating + "</strong>(" + me.played + L(" 场)", " games)")
      : L("你还没有" + (isBattle ? "对战" : "无限模式") + "成绩,打一场就能上榜!", isBattle ? "No online battle games yet. Play one to get on the board!" : "No endless games yet. Play one to get on the board!");
  }

  // ---------- 首页天梯 ----------
  // 只拉当前赛季前 10,和弹窗走同一个接口。结果按榜缓存 60 秒:
  // 来回切页签、从局内回首页都不重复请求(免费额度紧)。
  var homeRankMode = "infinite";   // 首页默认看无限模式总榜
  var homeRankCache = {};
  var HOME_RANK_TTL = 60 * 1000;

  function loadHomeRank() { /* Pure local edition: no remote leaderboard */ }
  function renderHomeRankTabs() { /* Pure local edition */ }
  function eloFlush() { /* Pure local edition */ }

  function renderHomeRank(res, animate) {
    var rows = (res.list || []).slice(0, 10);
    var html = "";
    rows.forEach(function (r, i) {
      html += "<li class='hr-row" + (i < 3 ? " top" : "") + "'" + (animate ? " style='animation-delay:" + (i * 35) + "ms'" : " data-still='1'") + ">"
        + "<span class='hr-rk'>" + (i + 1) + "</span>"
        + "<span class='hr-nm'>" + esc(r.name || L("无名球友", "Anonymous")) + "</span>"
        + "<span class='hr-elo'>" + r.rating + "</span>"
        + "</li>";
    });
    $("hr-list").innerHTML = html || "<li class='hr-empty'>" + L("还没有人上榜", "No one on the board yet") + "</li>";
    var me = res.me;
    $("hr-me").innerHTML = me
      ? L("我 ", "Me ") + "<strong>" + (me.capped ? "1000+" : "#" + me.rank) + "</strong> · <strong>" + me.rating + "</strong>"
      : L("还没上榜", "Not on the board yet");
  }

  // ---------- 对战历史 ----------
  var historyList = null;          // 列表缓存:从详情返回时不用重新拉一次
  var historyDetail = null;        // 当前正在看的单场详情

  function openBattleHistory() {
    historyList = null;
    historyDetail = null;
    $("history-title").textContent = L("对战历史", "Battle History");
    loadBattleList();
    openModal("history-modal");
  }

  function loadBattleList() {
    var el = $("history-view");
    if (!el) return;
    el.innerHTML = "<p class='muted'>" + L("加载中…", "Loading…") + "</p>";
    fetch("/api/battle/history?pid=" + encodeURIComponent(myPid()) + "&limit=30")
      .then(function (r) { return r.json(); })
      .then(function (res) {
        if (!res || res.error) {
          el.innerHTML = "<p class='muted'>" + esc(btApiErrMsg(res && res.error || "net")) + "</p>";
          return;
        }
        historyList = res.list || [];
        renderBattleList();
      })
      .catch(function () {
        el.innerHTML = "<p class='muted'>" + L("网络异常,加载失败,稍后再试。", "Network error. Please try again later.") + "</p>";
      });
  }

  function renderBattleList() {
    var el = $("history-view");
    if (!el) return;
    if (!historyList.length) {
      el.innerHTML = "<p class='muted'>" + L("还没有对战记录,去打一场吧。", "No battles yet. Go play one!") + "</p>";
      return;
    }
    var html = "<div class='history-list'>";
    historyList.forEach(function (h) {
      var mySeat = h.seat, opp = h.names[mySeat === 1 ? 1 : 0] || L("无名球友", "Anonymous");
      var result = h.winner === 0 ? "平" : (h.winner === mySeat ? "胜" : "负");
      var d = h.elo[mySeat - 1];
      var eloTxt = d == null ? "" : (d > 0 ? "+" + d : (d < 0 ? String(d) : "±0"));
      var chipCls = result === "胜" ? "g" : result === "负" ? "x" : "y";
      // 题库标签只给小池子(全部球员是绝大多数,每行都挂个"全部球员"纯属噪音)
      var poolKey = normBattlePool(h.pool);
      html += "<button class='history-item' data-id='" + esc(h.id) + "'>"
        + "<span class='hi-time'>" + esc(fmtBattleTime(h.ended)) + "</span>"
        + "<span class='hi-opp'>vs " + esc(opp) + "</span>"
        + (poolKey === "all" ? "" : "<span class='hi-pool'>" + esc(battlePoolLabel(poolKey)) + "</span>")
        + "<span class='hi-score'>" + h.score[0] + " : " + h.score[1] + "</span>"
        + "<span class='chip " + chipCls + "'>" + L(result, result === "胜" ? "W" : result === "负" ? "L" : "D") + "</span>"
        + (eloTxt ? "<span class='hi-elo'>" + esc(eloTxt) + "</span>" : "")
        + "</button>";
    });
    html += "</div>";
    el.innerHTML = html;
  }

  function loadBattleDetail(id) {
    var el = $("history-view");
    if (!el) return;
    el.innerHTML = "<p class='muted'>" + L("加载中…", "Loading…") + "</p>";
    fetch("/api/battle/history/detail?id=" + encodeURIComponent(id) + "&pid=" + encodeURIComponent(myPid()))
      .then(function (r) { return r.json(); })
      .then(function (res) {
        if (!res || res.error) {
          el.innerHTML = historyBackHtml()
            + "<p class='muted'>" + esc(btApiErrMsg(res && res.error || "net")) + "</p>";
          return;
        }
        historyDetail = res;
        renderBattleDetail(1);
      })
      .catch(function () {
        el.innerHTML = historyBackHtml() + "<p class='muted'>" + L("网络异常,加载失败,稍后再试。", "Network error. Please try again later.") + "</p>";
      });
  }

  function historyBackHtml() {
    return "<div class='history-toolbar'><button class='action-btn' id='history-back'>" + L("← 返回列表", "← Back to list") + "</button></div>";
  }

  function renderBattleDetail(round) {
    var d = historyDetail, el = $("history-view");
    if (!d || !el) return;
    // 座位由服务端给(前端手上只有自己的 pid,详情里没有 p1/p2)。
    // 认错座位不会报错,只会把整场镜像过来:胜负反、ELO 取成对手的、"我方"棋盘是对方的。
    var mySeat = d.seat === 1 ? 1 : 2;
    var opp = d.names[mySeat === 1 ? 1 : 0] || L("无名球友", "Anonymous");
    var result = d.winner === 0 ? "平局" : (d.winner === mySeat ? "胜" : "负");
    var dlt = d.elo[mySeat - 1];
    var eloTxt = dlt == null ? "" : (dlt > 0 ? " +" + dlt : (dlt < 0 ? " " + dlt : " ±0"));
    var tabs = "";
    for (var n = 1; n <= d.w.length; n++) {
      tabs += "<button class='tab" + (n === round ? " active" : "") + "' data-round='" + n + "'>" + L("第 " + n + " 局", "Round " + n) + "</button>";
    }
    var dPool = normBattlePool(d.pool);
    el.innerHTML = historyBackHtml()
      + "<p class='history-summary'>vs <strong>" + esc(opp) + "</strong> · " + d.score[0] + " : " + d.score[1]
      + " · <strong>" + L(result, result === "平局" ? "Draw" : result === "胜" ? "Win" : "Loss") + "</strong>" + esc(eloTxt) + " · " + esc(fmtBattleTime(d.ended))
      + (dPool === "all" ? "" : L(" · 题库 ", " · Pool ") + "<strong>" + esc(battlePoolLabel(dPool)) + "</strong>" + L("(不计天梯分)", " (unranked)"))
      + "</p>"
      + (tabs ? "<div class='history-round-tabs'>" + tabs + "</div>" : "")
      + renderHistoryRound(d, round, mySeat);
  }

  function renderHistoryRound(d, round, mySeat) {
    var i = round - 1;
    var w = d.w[i], t = d.t[i];
    var result = w === 0 ? "平局" : (w === mySeat ? "我胜" : "对方胜");
    var timeTxt = t == null ? L("无人猜中", "Nobody solved it") : (t < 0 ? (w === mySeat ? L("对方认输", "Opponent resigned") : L("我认输", "You resigned")) : Math.round(t / 1000) + L(" 秒", "s"));
    var myIdx = mySeat - 1, oppIdx = 1 - myIdx;
    var opp = d.names[mySeat === 1 ? 1 : 0] || L("无名球友", "Anonymous");
    return "<div class='history-round'>"
      + "<p class='history-round-title'>" + L("第 " + round + " 局", "Round " + round) + " · <strong>" + L(result, result === "平局" ? "Draw" : result === "我胜" ? "You won" : "Opponent won") + "</strong> · " + timeTxt
      + L(" · 答案:", " · Answer: ") + esc(battlePlayerName(d.answers[i])) + "</p>"
      + "<p class='history-side-title'>" + L("我方(" + esc(d.names[mySeat - 1] || "我") + ")的猜测", "Your guesses (" + esc(d.names[mySeat - 1] || L("我", "You")) + ")") + "</p>"
      + historyBoardHtml((d.gs[myIdx] || [])[i] || [])
      + "<p class='history-side-title'>" + L("对方(" + esc(opp) + ")的猜测", "Opponent's guesses (" + esc(opp) + ")") + "</p>"
      + historyBoardHtml((d.gs[oppIdx] || [])[i] || [])
      + "</div>";
  }

  function historyBoardHtml(guesses) {
    var html = "<div class='board-wrap'><div class='board history-board'>"
      + "<div class='row header-row'>"
      + "<div class='cell name-cell'>" + L("球员", "Player") + "</div>"
      + "<div class='cell'>" + L("国籍", "Nation") + "</div><div class='cell'>" + L("联赛", "League") + "</div><div class='cell'>" + L("俱乐部", "Club") + "</div>"
      + "<div class='cell'>" + L("位置", "Position") + "</div><div class='cell'>" + L("出生年", "Born") + "</div><div class='cell'>" + L("号码", "No.") + "</div>"
      + "<div class='cell'>" + L("欧冠", "UCL") + "</div><div class='cell'>" + L("世界杯", "World Cup") + "</div><div class='cell'>" + L("世界杯冠军", "WC titles") + "</div>"
      + "</div>";
    if (!guesses.length) {
      html += "<p class='muted history-empty'>" + L("本局没有猜测记录", "No guesses recorded for this round") + "</p>";
    }
    guesses.forEach(function (g) {
      html += "<div class='row'><div class='cell name-cell" + (g.hit ? " g" : "") + "'><span>"
        + esc(battlePlayerName(g.name)) + "</span><span class='sub'>" + (LANG === "en" ? "" : esc(g.name)) + "</span></div>";
      (g.cells || []).forEach(function (c) {
        html += "<div class='cell " + c.cls + "'><span>" + esc(CT(c.text)) + "</span>"
          + (c.sub ? "<span class='sub'>" + esc(CT(c.sub)) + "</span>" : "") + "</div>";
      });
      html += "</div>";
    });
    html += "</div></div>";
    return html;
  }

  function battlePlayerName(name) {
    var p = findPlayer(name);
    return p ? PN(p) : name;
  }

  function fmtBattleTime(ms) {
    if (!ms) return "";
    var d = new Date(ms);
    var pad = function (n) { return (n < 10 ? "0" : "") + n; };
    return (d.getMonth() + 1) + "-" + pad(d.getDate()) + " " + pad(d.getHours()) + ":" + pad(d.getMinutes());
  }

  // ---------- 昵称 ----------
  function saveName() {
    var v = $("name-input").value.replace(/[<>&"']/g, "").trim().slice(0, 12);
    if (v && v !== myName()) {
      lsSet("name", v);
      // 已有天梯成绩的话,把榜上名字也同步改掉;失败不影响本地
      fetch("/api/rank/rename", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ pid: myPid(), name: v })
      }).catch(function () { /* ignore */ });
      if (mode === "battle") btRender();
      if (mode === "infinite") renderModeNote();
    }
    $("name-toast").classList.remove("hidden");
    setTimeout(function () {
      $("name-toast").classList.add("hidden");
      closeModal("name-modal");
    }, 700);
  }

  // ---------- 每日进度 & 统计 ----------
  function saveDailyState() {
    lsSet("state_" + todayStr(), {
      guesses: guesses.map(function (g) { return g.name; }),
      finished: finished,
      won: won
    });
  }

  function loadDailyState() {
    return lsGet("state_" + todayStr(), null);
  }

  function defaultStats() {
    return { played: 0, wins: 0, streak: 0, maxStreak: 0, dist: {}, lastWinDate: "" };
  }

  function updateStats(didWin, numGuesses) {
    var s = lsGet("stats", defaultStats());
    s.played++;
    if (didWin) {
      s.wins++;
      s.dist[numGuesses] = (s.dist[numGuesses] || 0) + 1;
      s.streak = (s.lastWinDate === prevDateStr(todayStr())) ? s.streak + 1 : 1;
      s.lastWinDate = todayStr();
      if (s.streak > s.maxStreak) s.maxStreak = s.streak;
    } else {
      s.streak = 0;
      s.dist.fail = (s.dist.fail || 0) + 1;
    }
    lsSet("stats", s);
  }

  function renderStats() {
    var s = lsGet("stats", defaultStats());
    var winRate = s.played ? Math.round(s.wins / s.played * 100) : 0;
    $("stats-summary").innerHTML =
      "<div class='stat-box'><div class='num'>" + s.played + "</div><div class='lbl'>" + L("已玩场次", "Played") + "</div></div>" +
      "<div class='stat-box'><div class='num'>" + winRate + "%</div><div class='lbl'>" + L("胜率", "Win rate") + "</div></div>" +
      "<div class='stat-box'><div class='num'>" + s.streak + "</div><div class='lbl'>" + L("当前连胜", "Streak") + "</div></div>" +
      "<div class='stat-box'><div class='num'>" + s.maxStreak + "</div><div class='lbl'>" + L("最长连胜", "Best streak") + "</div></div>";

    var max = 1;
    for (var i = 1; i <= MAX_GUESSES; i++) max = Math.max(max, s.dist[i] || 0);
    var html = "";
    for (var j = 1; j <= MAX_GUESSES; j++) {
      var n = s.dist[j] || 0;
      var w = Math.max(8, Math.round(n / max * 100));
      html += "<div class='dist-row'><span>" + j + "</span>" +
        "<div class='dist-bar" + (n === 0 ? " zero" : "") + "' style='width:" + w + "%'>" + n + "</div></div>";
    }
    if (s.dist.fail) {
      html += "<div class='dist-row'><span>" + L("败", "X") + "</span><div class='dist-bar zero' style='width:30%'>" + s.dist.fail + "</div></div>";
    }
    $("stats-dist").innerHTML = html;
  }

  // ---------- 分享 ----------
  function buildShareText() {
    var lines = [L("⚽ 足一把 每日挑战 ", "⚽ Zuyiba Daily ") + todayStr() + " " + (won ? guesses.length : "X") + "/" + MAX_GUESSES];
    guesses.forEach(function (g) {
      var res = compare(g, answer);
      lines.push(res.map(function (c) {
        return c.cls === "g" ? "🟩" : c.cls === "y" ? "🟨" : "⬜";
      }).join(""));
    });
    return lines.join("\n");
  }

  function copyRaw(text, done) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done).catch(function () { fallbackCopy(text); done(); });
    } else {
      fallbackCopy(text);
      done();
    }
  }

  function copyShare() {
    copyRaw(buildShareText(), function () {
      $("share-toast").classList.remove("hidden");
      setTimeout(function () { $("share-toast").classList.add("hidden"); }, 2000);
    });
  }

  function btInviteText() {
    var url = LANG === "en" ? location.origin + "/en/" : location.origin + location.pathname;
    var pool = normBattlePool(battle.pool);
    return L("⚽ 足一把 · 联网对战\n房间码:", "⚽ Zuyiba · Online Battle\nRoom code: ") + battle.code + "\n"
      + (pool === "all" ? "" : L("题库:", "Pool: ") + battlePoolLabel(pool) + L("(不计天梯分)\n", " (unranked)\n"))
      + L("👉 打开 " + url + " 点「联网对战」输入房间码加入,和我实时比拼(三局两胜,拼手速)!\n",
          "👉 Open " + url + " , tap \"Online Battle\", enter the room code and play me live (best of 3, fastest fingers win)!\n")
      + L("或直接点:", "Or tap: ") + url + "#r=" + battle.code;
  }

  function fallbackCopy(text) {
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand("copy"); } catch (e) { /* ignore */ }
    document.body.removeChild(ta);
  }

  // ---------- 猜测提交 ----------
  function submitGuess(player) {
    if (mode === "battle") {
      if (!player || !battle || battle.phase !== "playing" || battle.myFinished) return;
      if (battle.myOut) return;                    // 常规局 10 次已用完,只能等对方
      if (guesses.some(function (g) { return g.name === player.name; })) return;
      hideSuggestions();
      $("search").value = "";
      if (battle.chan === "do") {
        // 判定在服务端:只报"我猜谁",棋盘等状态推回来再画(往返约 35~70ms)
        btSend("guess", { name: player.name });
        return;
      }
      guesses.push(player);
      addGuessRow(player, true);
      if (player.name === answer.name) btSolved();
      else {
        // 上报完整猜测列表(混淆),供对方渲染打码棋盘
        btSend("guess", { list: guesses.map(function (g) { return obfuscate(g.name); }).join("|") });
        updateStatus();
      }
      return;
    }
    if (finished || !player) return;
    if (guesses.some(function (g) { return g.name === player.name; })) return;

    guesses.push(player);
    addGuessRow(player, true);
    hideSuggestions();
    $("search").value = "";

    if (player.name === answer.name) {
      finishGame(true);
    } else if (guesses.length >= maxGuesses()) {
      finishGame(false);
    } else {
      if (mode === "daily") saveDailyState();
      updateStatus();
    }
  }

  // ---------- 搜索建议 ----------
  function searchPlayers(query) {
    var q = norm(query);
    if (!q) return [];
    var guessedNames = guesses.map(function (g) { return g.name; });
    var starts = [];
    var contains = [];
    var pool = searchPlayerPool();
    for (var i = 0; i < pool.length; i++) {
      var p = pool[i];
      if (guessedNames.indexOf(p.name) !== -1) continue;
      var keys = [p.name, p.cnName].concat(p.aliases || []);
      var pos = -1;
      for (var k = 0; k < keys.length; k++) {
        var idx = norm(keys[k]).indexOf(q);
        if (idx === 0) { pos = 0; break; }
        if (idx > 0) pos = 1;
      }
      if (pos === 0) starts.push(p);
      else if (pos === 1) contains.push(p);
      if (starts.length >= 8) break;
    }
    return starts.concat(contains).slice(0, 8);
  }

  function showSuggestions(list) {
    var box = $("suggestions");
    if (!list.length) { hideSuggestions(); return; }
    box.innerHTML = "";
    list.forEach(function (p, i) {
      var div = document.createElement("div");
      div.className = "suggestion" + (i === activeSuggestion ? " active" : "");
      div.innerHTML = (LANG === "en" ? "" : "<span class='cn'>" + p.cnName + "</span>") + "<span class='en'>" + p.name + "</span>";
      div.addEventListener("mousedown", function (e) {
        e.preventDefault();
        submitGuess(p);
      });
      box.appendChild(div);
    });
    box.classList.remove("hidden");
  }

  function hideSuggestions() {
    $("suggestions").classList.add("hidden");
    activeSuggestion = -1;
  }

  var currentList = [];

  function onSearchInput() {
    activeSuggestion = -1;
    currentList = searchPlayers($("search").value.trim());
    showSuggestions(currentList);
  }

  function onSearchKeydown(e) {
    if (!currentList.length) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      activeSuggestion = (activeSuggestion + 1) % currentList.length;
      showSuggestions(currentList);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      activeSuggestion = (activeSuggestion - 1 + currentList.length) % currentList.length;
      showSuggestions(currentList);
    } else if (e.key === "Enter") {
      e.preventDefault();
      var pick = currentList[activeSuggestion >= 0 ? activeSuggestion : 0];
      currentList = [];
      submitGuess(pick);
    } else if (e.key === "Escape") {
      hideSuggestions();
    }
  }

  // ---------- 弹窗 ----------
  function openModal(id) { $(id).classList.remove("hidden"); }
  function closeModal(id) { $(id).classList.add("hidden"); }

  // ---------- 首页 ----------
  var TAB_OF = { daily: "tab-daily", infinite: "tab-infinite", easy: "tab-easy", battle: "tab-battle" };

  function setActiveTab() {
    Object.keys(TAB_OF).forEach(function (k) {
      var el = $(TAB_OF[k]);
      if (el) el.classList.toggle("active", k === mode);
    });
    // 精选题库还没填的时候,这个 tab 点了只会被弹回首页 —— 干脆别露面
    var et = $("tab-easy");
    if (et) et.classList.toggle("hidden", !easyReady());
    moveTabInk();
  }

  // 局内页签下面那条墨线滑到选中的页签下。页签栏刚从 hidden 变可见时要等一帧才量得到宽度
  function moveTabInk() {
    var ink = $("mt-ink"), on = $(TAB_OF[mode]);
    if (!ink || !on) return;
    requestAnimationFrame(function () {
      if (!on.offsetWidth) return;
      ink.style.width = on.offsetWidth + "px";
      ink.style.transform = "translateX(" + on.offsetLeft + "px)";
    });
  }

  // 首页是新加的一层。原来打开页面直接进每日挑战,现在先落在首页,
  // 点标题(.brand)随时回来。
  function showHome() {
    cancelResultOpen();
    mode = "home";
    document.body.classList.add("view-home");
    mmStop();
    btStopTimers();
    ["mode-tabs", "status-bar", "mode-note", "league-filter", "battle-panel", "search-wrap", "main-area", "opp-area"]
      .forEach(function (id) { var el = $(id); if (el) el.classList.add("hidden"); });
    hideSuggestions();
    $("home-panel").classList.remove("hidden");
    renderHome();
  }

  function leaveHome() {
    document.body.classList.remove("view-home");
    $("home-panel").classList.add("hidden");
    $("mode-tabs").classList.remove("hidden");
    $("status-bar").classList.remove("hidden");
  }

  function renderHome() {
    var ready = easyReady();
    var card = $("card-easy");
    if (card) card.disabled = !ready;
    var dbEl = $("local-db-info");
    if (dbEl) {
      var meta = null;
      try { meta = JSON.parse(localStorage.getItem("kym_zuyiba_db_meta") || "null"); } catch (e) {}
      dbEl.innerHTML = "题库总计 <b>" + PLAYERS.length + "</b> 名球员（核心库 <b>" + CORE_PLAYERS.length + "</b> 人）"
        + (meta && meta.syncedAt ? " · 已同步于 " + esc(meta.syncedAt) : " · 2026 夏窗离线内置");
    }
    var stEl = $("local-streak-info");
    if (stEl) {
      var ds = lsGet("stats", defaultStats());
      var inf = lsGet("local_inf", { played: 0, wins: 0, streak: 0, maxStreak: 0 });
      stEl.innerHTML = "每日战绩 <b>" + ds.wins + "/" + ds.played + "</b>（连胜 " + ds.streak + "） · 无限猜中 <b>" + inf.wins + "</b> 题";
    }
  }

  // ---------- 模式切换 / 开局 ----------
  function startDaily() {
    cancelResultOpen();
    mode = "daily";
    leaveHome();
    btLeaveView();
    setActiveTab();
    var nb = $("btn-new-round");
    if (nb) nb.classList.add("hidden");
    answer = dailyAnswer(todayStr());
    guesses = [];
    finished = false;
    won = false;
    clearBoard();

    var saved = loadDailyState();
    if (saved && saved.guesses) {
      saved.guesses.forEach(function (name) {
        var p = findPlayer(name);
        if (p) { guesses.push(p); addGuessRow(p, false); }
      });
      finished = !!saved.finished;
      won = !!saved.won;
    }
    updateStatus();
  }

  // 无限模式和简单版共用一套流程,只差抽题的库和次数上限
  function startInfinite(easy) {
    cancelResultOpen();
    if (easy && !easyReady()) { showHome(); return; }
    mode = easy ? "easy" : "infinite";
    leaveHome();
    btLeaveView();
    setActiveTab();
    var nb = $("btn-new-round");
    if (nb) nb.classList.remove("hidden");
    answer = easy ? easyAnswer() : randomAnswer(infinitePlayerPool());
    guesses = [];
    finished = false;
    won = false;
    clearBoard();
    updateStatus();
    $("search").focus();
  }

  function startEasy() { startInfinite(true); }

  function switchInfiniteLeague(key, checked) {
    if (mode !== "infinite") return;
    var next = infiniteLeagues.slice();
    if (key === "all") {
      if (!checked) { renderLeagueFilter(); return; }  // “全部”不能单独取消;至少保留一个题库
      next = [];
    } else if (INFINITE_LEAGUES.indexOf(key) !== -1) {
      var at = next.indexOf(key);
      if (checked && at === -1) next.push(key);
      else if (!checked && at !== -1) next.splice(at, 1);
      next = normalizeInfiniteLeagues(next);            // 统一为英超/西甲/德甲的固定显示顺序
    } else {
      renderLeagueFilter();
      return;
    }
    if (next.join("|") === infiniteLeagues.join("|")) { renderLeagueFilter(); return; }

    var hasProgress = !finished && guesses.length > 0;
    if (hasProgress) {
      var msg = isInfiniteRanked()
        ? L("当前题目已经猜过。切换题库会把本局记为未猜中,确定继续吗?", "You've already guessed on this puzzle. Switching the pool counts it as a miss. Continue?")
        : L("当前题目已经猜过。切换题库会放弃本局,确定继续吗?", "You've already guessed on this puzzle. Switching the pool gives up this round. Continue?");
      // 取消要把复选框拨回去 —— 勾选是浏览器自己完成的,不重绘就会留下
      // "勾了但题库没换"的状态(pill 不高亮、状态行还是旧题库)
      if (!confirm(msg)) { renderLeagueFilter(); return; }
      if (isInfiniteRanked()) submitInfiniteElo(false, guesses.length, true);
    }

    infiniteLeagues = next;
    lsSet("infinite_leagues", infiniteLeagues);
    hideSuggestions();
    startInfinite();
  }

  // ---------- 联网对战引擎 ----------
  // 所有对战 POST 统一带上 pid:服务端靠它确认"你确实坐在这个座位上"(见 _worker.js 的身份校验)
  function battleApi(path, body) {
    var payload = Object.assign({ pid: myPid(), name: myName() }, body);
    return fetch("/api/battle/" + path, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(payload)
    }).then(function (r) {
      if (apiIsFatalStatus(r.status)) { apiMarkDown(r.status); throw new Error("down"); }
      return r.json();
    }).then(function (res) { apiMarkUp(); return res; });
  }

  function btServerNow() { return Date.now() + (battle && battle.off ? battle.off : 0); }

  // wN:每局胜者(1/2,0=平局);tN:胜者用时 ms(-1=对方认输获胜,平局为 null)
  // 每局胜负:DO 通道给的是不定长数组(加时会往后加),老路径只有 w1..w3
  function btRoundResults(room) {
    if (room && room.wArr) return room.wArr;
    return [room.w1, room.w2, room.w3];
  }

  function btRoundTimes(room) {
    if (room && room.tArr) return room.tArr;
    return [room.t1, room.t2, room.t3];
  }

  // 已打完的局数:从头数到第一个 null
  function btPlayed(room) {
    var arr = btRoundResults(room), n = 0;
    while (n < arr.length && arr[n] != null) n++;
    return n;
  }

  function btWins(room) {
    var w = [0, 0], arr = btRoundResults(room), played = btPlayed(room);
    for (var n = 0; n < played; n++) {
      if (arr[n] === 1) w[0]++;
      else if (arr[n] === 2) w[1]++;
    }
    return w;
  }

  // 是不是加时局(局号 1 起,1-3 常规)
  function btIsOt(round) { return round > BT_ROUNDS; }
  function btRoundMs() {
    return battle && battle.room && btIsOt(battle.room.round) ? BT_OT_MS : BT_ROUND_MS;
  }

  function btOver(room) {
    var w = btWins(room);
    if (w[0] >= 2 || w[1] >= 2) return true;
    // 老路径没有加时,三局打完就结束(可能是平局)
    if (!room.wArr) return room.w3 != null;
    if (room.ended) return true;                 // 加时空转被服务端收尾
    if (btPlayed(room) < BT_ROUNDS) return false;
    return w[0] !== w[1];                        // 打平就继续加时
  }

  function btStopTimers() {
    if (!battle) return;
    if (battle.pollT) { clearTimeout(battle.pollT); battle.pollT = null; }
    if (battle.tickT) { clearInterval(battle.tickT); battle.tickT = null; }
    btStopDoPoll();
  }

  // 彻底断开(退出房间/切模式时):WebSocket 也要关,否则连接会一直挂在 DO 上
  function btCloseConn() {
    if (!battle) return;
    if (battle.wsT) { clearTimeout(battle.wsT); battle.wsT = null; }
    if (battle.ws) {
      var w = battle.ws;
      battle.ws = null;              // 先摘掉引用,免得 onclose 触发重连
      try { w.close(); } catch (e) {}
    }
  }

  // 按当前阶段决定下次轮询的间隔:局内快,备战/局间中等,赛后更慢,等人加入最慢
  function btPollDelay() {
    if (!battle || battle.phase === "waiting") return BT_POLL_SLOW_MS;
    if (battle.phase === "over") return BT_POLL_OVER_MS;
    if (battle.phase === "ready" || battle.phase === "roundresult") return BT_POLL_IDLE_MS;
    return BT_POLL_MS;
  }

  // 只在"该轮询"时才轮询:在对战页、没中断、没被挂机暂停、页面在前台
  // (整场结束后仍要轮询,否则看不到对方点"再来一场";挂机超时会把它停掉)
  function btShouldPoll() {
    return mode === "battle" && !!battle && !battle.fatal && !battle.idle && !document.hidden;
  }

  // 等人加入/备战/赛后这几个阶段可能无限期停留,挂机太久就停掉轮询(房间在服务器上保留 24 小时,随时可续)
  function btIdleExpired() {
    if (!battle) return false;
    if (battle.chan === "do") return false;   // WebSocket 挂着几乎不花钱,不需要挂机暂停
    var ph = battle.phase;
    if (ph !== "waiting" && ph !== "ready" && ph !== "over") return false;
    var max = ph === "over" ? BT_IDLE_OVER_MS : BT_IDLE_MAX_MS;
    return Date.now() - (battle.idleSince || Date.now()) > max;
  }

  function btStartTimers() {
    if (!battle || document.hidden) return;
    if (!battle.tickT) battle.tickT = setInterval(btTick, 100);  // 秒级显示,100ms 看不出换数字的滞后

    // DO 通道:状态是推过来的,没有轮询循环,也不需要挂机暂停那一套
    if (battle.chan === "do") {
      if (!battle.ws) btWsConnect();
      return;
    }

    if (battle.pollT) return;
    var loop = function () {
      if (btIdleExpired()) { btStopTimers(); battle.idle = true; btRender(); return; }
      btPoll();
      battle.pollT = setTimeout(loop, btPollDelay());
    };
    battle.pollT = setTimeout(loop, btPollDelay());
    btPoll();
  }

  // 挂机暂停后手动恢复:重新计时并立刻拉一次最新状态
  function btResume() {
    if (!battle) return;
    battle.idle = false;
    battle.idleSince = Date.now();
    btRender();
    btStartTimers();
  }

  // 切到每日/无限时隐藏对战面板、恢复棋盘;对战会话保留,回到对战页可继续
  function btLeaveView() {
    mmStop();
    btStopTimers();
    if ($("battle-panel")) $("battle-panel").classList.add("hidden");
    if ($("search-wrap")) $("search-wrap").classList.remove("hidden");
    if ($("main-area")) $("main-area").classList.remove("hidden");
    if ($("opp-area")) $("opp-area").classList.add("hidden");
  }

  // 对战面板/棋盘显隐:只有局内(倒计时/进行中/等对方)才显示棋盘和对方打码棋盘
  function btChrome() {
    var inRound = battle && (battle.phase === "countdown" || battle.phase === "playing" || battle.phase === "waitrival");
    $("battle-panel").classList.remove("hidden");
    $("search-wrap").classList.toggle("hidden", !inRound);
    $("main-area").classList.toggle("hidden", !inRound);
    $("opp-area").classList.toggle("hidden", !inRound);
  }

  // 对手昵称(房间里存的对方名字,没有则叫"对方")
  function btOppName() {
    var r = battle && battle.room;
    var n = r ? r["p" + (3 - battle.role) + "_name"] : null;
    return n ? String(n).slice(0, 16) : L("对方", "Opponent");
  }

  // 对手本局猜测列表(混淆名字数组,来自轮询到的房间状态)
  function btOppList() {
    var r = battle && battle.room;
    var raw = r ? (r["gs" + (3 - battle.role)] || "") : "";
    return raw ? raw.split("|") : [];
  }

  // 某一方本局猜了几次。DO 通道的 gs 是结构化数组,老路径是 "名字|名字" 字符串
  function btGuessCount(seat) {
    var r = battle && battle.room;
    if (!r) return 0;
    if (Array.isArray(r.gs)) return (r.gs[seat - 1] || []).length;
    var raw = r["gs" + seat] || "";
    return raw ? raw.split("|").length : 0;
  }

  // 渲染对方打码棋盘:和自己的棋盘同款(逐格上色),但名字和所有属性文字都打码为 ✱✱✱
  function btRenderOpp() {
    if (mode !== "battle" || !battle || !battle.room || !answer) return;
    var items = btOppList();
    var key = battle.curRound + ":" + items.length;
    if (battle.oppKey === key) return;           // 没有新猜测就不重绘
    battle.oppKey = key;
    var board = $("opp-board");
    board.querySelectorAll(".row:not(.header-row)").forEach(function (r) { r.remove(); });
    items.forEach(function (ob) {
      var p = findPlayer(deobfuscate(ob) || "");
      if (!p) return;
      var res = compare(p, answer);
      var row = document.createElement("div");
      row.className = "row";
      var nameCell = document.createElement("div");
      nameCell.className = "cell name-cell masked" + (p.name === answer.name ? " g" : "");
      nameCell.innerHTML = "<span>✱✱✱</span>";
      row.appendChild(nameCell);
      res.forEach(function (c) {
        var cell = document.createElement("div");
        cell.className = "cell masked " + c.cls;
        cell.innerHTML = "<span>✱✱✱</span>";
        row.appendChild(cell);
      });
      board.appendChild(row);
    });
    $("opp-title-name").textContent = btOppName();
  }

  // 剩余毫秒 → "1:23" 样式的整秒倒计时
  function btMMSS(ms) {
    var s = Math.max(0, Math.ceil(ms / 1000));
    return Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0");
  }

  // 第 n 局战报文字(该局无结果时返回空串)
  // 局号显示:1-3 是"第 N 局",之后是"加时 1"、"加时 2"…
  function btRoundName(n) {
    return btIsOt(n) ? L("加时", "Overtime ") + (n - BT_ROUNDS) : L("第", "Round ") + n + L("局", "");
  }

  function btRoundLine(n) {
    var room = battle.room;
    var w = btRoundResults(room)[n - 1], t = btRoundTimes(room)[n - 1];
    if (w == null) return "";
    var opp = esc(btOppName());
    var res;
    if (w === 0) res = btIsOt(n) ? L("都没猜中,继续加时", "Nobody solved it, overtime") : L("双方都没猜中,平局", "Neither solved it, draw");
    else if (w === battle.role) res = t === -1 ? opp + L(" 认输,", " resigned, ") + "<span class='win'>" + L("你胜", "You win") + "</span>" : L("你率先猜中(", "You solved it first (") + (t / 1000).toFixed(1) + "s)," + L("", " ") + "<span class='win'>" + L("你胜", "You win") + "</span>";
    else res = t === -1 ? L("你认输,", "You resigned, ") + opp + L(" 胜", " wins") : opp + L(" 率先猜中(", " solved it first (") + (t / 1000).toFixed(1) + "s)";
    // DO 模式的答案是局末由服务端公布的;老路径仍用开局就发下来的那份
    var ansName = (room.revealed && room.revealed[n - 1])
      || (battle.answers && battle.answers[n - 1]);
    var ansP = ansName ? findPlayer(ansName) : null;
    return btRoundName(n) + " " + res + (ansP ? L("(答案:", "(Answer: ") + PN(ansP) + ")" : "");
  }

  // 已结束各局的战报(含答案)
  function btHistHtml(room) {
    var html = "", total = btPlayed(room);
    for (var n = 1; n <= total; n++) {
      var line = btRoundLine(n);
      if (!line) break;
      html += "<div>" + line + "</div>";
    }
    return html ? "<div class='battle-hist'>" + html + "</div>" : "";
  }

  function btOfflineWarnHtml(room) {
    // DO 通道:连接断开是个确切的事件,不用再拿心跳时间去猜
    if (room.online) {
      if (room.p2_joined && !room.online[2 - battle.role]) {
        return "<p class='battle-warn'>" + L("对方已断线(TA 重连后会自动继续)", "Opponent disconnected (they'll continue automatically when they reconnect)") + "</p>";
      }
      return "";
    }
    var seen = room["p" + (3 - battle.role) + "_seen"];
    if (room.p2_joined && seen != null && btServerNow() - seen > 15000) {
      return "<p class='battle-warn'>" + L("对方可能已掉线(超过 ", "Opponent may be offline (no response for ") + Math.round((btServerNow() - seen) / 1000) + L(" 秒无响应)", "s)") + "</p>";
    }
    return "";
  }

  // 大厅里的题库选择:只作用于"创建房间"。随机匹配不分池子 ——
  // 在线人本来就少,按题库拆队列等于谁也配不上(和当初否掉"不重复匹配同一对手"是一个道理)。
  function btPoolPickerHtml() {
    var tabs = "";
    for (var i = 0; i < BATTLE_POOLS.length; i++) {
      var key = BATTLE_POOLS[i];
      if (!battlePoolReady(key)) continue;          // 简单版名单没填满就不露面
      tabs += "<button class='bp-pill" + (key === battlePool ? " active" : "") + "'"
        + " data-act='pool' data-pool='" + esc(key) + "'>" + esc(battlePoolLabel(key)) + "</button>";
    }
    return "<div class='battle-pool'><div class='bp-label'>" + L("房间题库", "Room pool") + "</div>"
      + "<div class='bp-tabs'>" + tabs + "</div>"
      + "<p class='muted-line'>" + esc(battlePoolLabel(battlePool)) + " · <strong>"
      + battlePoolPlayers(battlePool).length + L(" 人</strong>", " players</strong>")
      + (battlePoolRanked(battlePool)
        ? L(" · 计入对战天梯", " · counts for online rating")
        : L(" · <strong>不计入天梯分</strong>", " · <strong>unranked</strong>"))
      + "</p></div>";
  }

  // 房间里的题库那一行(小池子才显示 —— 全部球员是默认,没必要每屏都念一遍)
  function btPoolLine(room) {
    var key = normBattlePool(room && room.pool != null ? room.pool : (battle ? battle.pool : "all"));
    if (key === "all") return "";
    return "<p class='muted-line'>" + L("题库:", "Pool: ") + "<strong>" + esc(battlePoolLabel(key)) + "</strong>("
      + battlePoolPlayers(key).length + L(" 人)· 本场<strong>不计天梯分</strong></p>", " players) · this match is <strong>unranked</strong></p>");
  }

  // 面板"结构签名":只包含会改变面板内容的字段。倒计时、局内计时器这些逐秒变化的数字
  // 故意不进签名 —— 它们由 btTick 原地改文本,不需要重建 DOM。签名没变就跳过重绘,
  // 否则每次轮询 panel.innerHTML 整个炸掉重建,会把倒计时冲回初值、丢掉按钮 hover、
  // 还会清空大厅里正在输入的房间码。
  var btLastSig = null;

  // ---------- 随机匹配 ----------
  // 一个全局队列(服务端是唯一的 Matchmaker DO 实例)。配对成功后房间已经建好、
  // 双方也都置成已准备,这里拿到房间码直接进房就是开局倒计时。
  var mm = null;               // {ws, n, timeout} 不在匹配时为 null

  function mmStop() {
    if (!mm) return;
    var w = mm.ws;
    mm.ws = null;
    if (w) { try { w.close(); } catch (e) {} }
    mm = null;
  }

  function mmStart() {
    if (battle || mm) return;
    mm = { ws: null, n: 1, timeout: false };
    btRender();
    var proto = location.protocol === "https:" ? "wss:" : "ws:";
    var url = proto + "//" + location.host + "/api/battle/mm?pid=" + encodeURIComponent(myPid())
      + "&name=" + encodeURIComponent(myName());
    var ws;
    try { ws = new WebSocket(url); } catch (e) { mmFail(L("连不上匹配服务,请稍后再试。", "Can't reach matchmaking. Please try again later.")); return; }
    mm.ws = ws;
    ws.onmessage = function (ev) {
      if (!mm || mm.ws !== ws) return;
      var m;
      try { m = JSON.parse(ev.data); } catch (e) { return; }
      if (m.t === "queue") { mm.n = m.n; btRender(); }
      else if (m.t === "timeout") { mm.timeout = true; btRender(); }
      else if (m.t === "matched") {
        mmStop();
        btStart(m.code, m.seat, null, null, "do", true);   // 房间已建好且双方已准备,进去就是倒计时
      }
    };
    ws.onclose = function () {
      if (!mm || mm.ws !== ws) return;      // 已匹配到或主动取消
      if (!mm.timeout) mmFail(L("和匹配服务断开了,请重试。", "Lost connection to matchmaking. Please try again."));
    };
    ws.onerror = function () { /* 紧跟着 onclose */ };
  }

  function mmFail(msg) {
    mmStop();
    btRender();
    btSetErr(msg);
  }

  function btRenderSig() {
    if (mm) return "mm|" + mm.n + "|" + (mm.timeout ? 1 : 0);
    if (!battle) return "lobby|" + (apiState.down ? (apiState.quota ? "q" : "d") : "-") + "|" + myName()
      + "|" + battlePool;
    var r = battle.room || {};
    return [battle.phase, battle.fatal || "-", battle.idle ? 1 : 0, battle.code, battle.role, battle.pool,
      r.round, r.p2_joined, r.p1_ready, r.p2_ready,
      btRoundResults(r).join(","), btRoundTimes(r).join(","),
      r["elo" + battle.role], r["nr" + battle.role],
      battle.rematchSent ? 1 : 0, battle.readySent ? 1 : 0, battle.surrendered ? 1 : 0,
      battle.myFinished ? 1 : 0, battle.myOut ? 1 : 0,
      btGuessCount(battle.role), btOppName(), btGuessCount(3 - battle.role),
      apiState.down ? 1 : 0, btOfflineWarnHtml(r) ? 1 : 0].join("~");
  }

  function btRender() {
    var panel = $("battle-panel");
    if (mode !== "battle") return;
    var sig = btRenderSig();
    if (sig === btLastSig) return;
    btLastSig = sig;
    if (mm) {                                   // 正在随机匹配
      panel.innerHTML =
        "<div class='battle-card'>"
        + "<h3>" + L("随机匹配", "Quick match") + "</h3>"
        + (mm.timeout
            ? "<p class='muted-line'>" + L("等了 3 分钟没等到人。现在在线的人不多,可以<strong>创建房间把房间码发给好友</strong>,或者先玩无限模式。", "No one showed up after 3 minutes. Few players are online right now. Try <strong>creating a room and sending the code to a friend</strong>, or play Endless first.") + "</p>"
            : "<p class='battle-waiting'>" + L("正在为你寻找对手…", "Looking for an opponent…") + "</p>"
              + (mm.n > 1
                  ? "<p class='muted-line'>" + L("当前 <strong>" + mm.n + "</strong> 人在等待,马上就好", "<strong>" + mm.n + "</strong> players waiting, almost there") + "</p>"
                  : ""))
        + "<div class='battle-row-buttons'>"
        + "<button class='action-btn' data-act='mmcancel'>" + (mm.timeout ? L("返回大厅", "Back to lobby") : L("取消匹配", "Cancel")) + "</button>"
        + "</div>"
        + "<p id='bt-msg' class='battle-error hidden'></p>"
        + "</div>";
      btChrome();
      return;
    }
    if (!battle) {
      panel.innerHTML =
        "<div class='battle-card'>"
        + "<h3>" + L("联网对战", "Online Battle") + "</h3>"
        + "<p class='muted-line'>" + L("你将以 <strong>" + esc(myName()) + "</strong> 出战(顶栏「昵称」可改)", "You'll play as <strong>" + esc(myName()) + "</strong> (change your name at the top)") + "</p>"
        + btPoolPickerHtml()
        + "<div class='battle-row-buttons'>"
        + "<button class='action-btn primary' data-act='match'>" + L("随机匹配", "Quick match") + "</button>"
        + "<button class='action-btn' data-act='create'>" + L("创建房间", "Create room") + "</button>"
        + "<button class='action-btn' data-act='history'>" + L("对战历史", "Battle History") + "</button>"
        + "</div>"
        + "<div class='battle-join-row'><input id='room-input' maxlength='4' placeholder='" + L("房间码", "Code") + "' autocomplete='off'><button class='action-btn' data-act='join'>" + L("加入房间", "Join room") + "</button></div>"
        + "<p class='muted-line'>" + L("随机匹配会按天梯分找水平接近的对手(固定用全部球员题库);创建房间则是把 4 位房间码发给好友。", "Quick match pairs you with a similar rating (All players pool only). Create room makes a 4-digit code to send to a friend.") + "</p>"
        + "<p id='bt-msg' class='battle-error hidden'></p>"
        + "</div>";
      btChrome();
      return;
    }
    var room = battle.room, html = "";
    if (battle.fatal) {
      html = "<div class='battle-card'><h3>" + L("对战中断", "Battle interrupted") + "</h3><p class='muted-line'>" + esc(D(battle.fatal)) + "</p>"
        + "<div class='battle-row-buttons'><button class='action-btn primary' data-act='back'>" + L("返回大厅", "Back to lobby") + "</button></div></div>";
    } else if (battle.idle) {
      html = "<div class='battle-card'><h3>" + L("已暂停刷新", "Auto-refresh paused") + "</h3>"
        + (battle.phase === "waiting" ? "<div class='room-code'>" + battle.code + "</div>" : "")
        + "<p class='muted-line'>"
        + (battle.phase === "waiting"
          ? L("等了 10 分钟还没人加入,先暂停自动刷新。房间码仍然有效(房间保留 24 小时),好友随时能进。", "No one has joined after 10 minutes, so auto-refresh is paused. The room code still works for 24 hours, and a friend can join any time.")
          : battle.phase === "over"
          ? L("赛后停留 3 分钟了,先暂停自动刷新。房间还在,点下面的按钮就能接着约下一场。", "You've been on the results screen for 3 minutes, so auto-refresh is paused. The room is still open. Tap below to set up another match.")
          : L("备战了 10 分钟还没开打,先暂停自动刷新。房间还在,点下面的按钮就能接着来。", "No match started after 10 minutes, so auto-refresh is paused. The room is still open. Tap below to continue."))
        + "</p>"
        + "<div class='battle-row-buttons'>"
        + "<button class='action-btn primary' data-act='resume'>" + L("继续等待", "Keep waiting") + "</button>"
        + "<button class='action-btn' data-act='exit'>" + L("退出房间", "Leave room") + "</button>"
        + "</div></div>";
    } else if (battle.viaMm && !room) {
      // 匹配成功到第一次状态同步之间的这一瞬:房间是系统建的,别闪一下"房间已创建 + 房间码"
      html = "<div class='battle-card'><h3>" + L("已匹配到对手", "Opponent found") + "</h3>"
        + "<p class='muted-line'>" + L("正在进入房间…", "Entering room…") + "</p></div>";
    } else if (!room || battle.phase === "waiting") {
      html = "<div class='battle-card'><h3>" + L("房间已创建", "Room created") + "</h3>"
        + "<div class='room-code'>" + battle.code + "</div>"
        + btPoolLine(room)
        + "<p class='muted-line'>" + L("把房间码发给好友,TA 在「联网对战」输入即可加入", "Send the room code to a friend. They enter it under Online Battle to join.") + "</p>"
        + "<div class='battle-row-buttons'>"
        + "<button class='action-btn primary' data-act='copy-invite'>" + L("复制邀请口令", "Copy invite") + "</button>"
        + "<button class='action-btn' data-act='exit'>" + L("退出房间", "Leave room") + "</button>"
        + "</div>"
        + "<p class='muted-line'>" + L("等待好友加入…", "Waiting for a friend to join…") + "</p></div>";
    } else if (battle.phase === "over") {
      var w = btWins(room), meW = w[battle.role - 1], opW = w[2 - battle.role];
      var title = meW > opW ? L("你赢了", "You won") : meW < opW ? L("你输了", "You lost") : L("平局", "Draw");
      var myD = room["elo" + battle.role], myR = room["nr" + battle.role];
      var eloLine = myR != null
        ? "<p class='elo-line'>" + L("对战天梯分:", "Online rating: ") + "<strong>" + myR + "</strong>(" + (myD >= 0 ? "+" : "") + myD + ")</p>"
        : btPoolLine(room);      // 小池子房间不结算天梯,改说明为什么没有增减
      var meRm = room["p" + battle.role + "_ready"] === 1 || battle.rematchSent;
      var opRm = room["p" + (3 - battle.role) + "_ready"] === 1;
      var rmLine = meRm
        ? "<p class='muted-line'>" + L("已同意再来一场,等待 ", "Rematch requested, waiting for ") + esc(btOppName()) + " …</p>"
        : opRm
        ? "<p class='muted-line'>🔥 <strong>" + esc(btOppName()) + "</strong>" + L(" 想再来一场,就等你了!", " wants a rematch. Your move!") + "</p>"
        : "";
      html = "<div class='battle-card'><h3>" + title + "</h3>"
        + "<div class='battle-score-big'>" + L("你 ", "You ") + meW + " : " + opW + " " + esc(btOppName()) + "</div>"
        + eloLine
        + btHistHtml(room)
        + rmLine
        + "<div class='battle-row-buttons'>"
        + (meRm
          ? "<button class='action-btn' disabled>⏳ " + L("等待对方…", "Waiting for opponent…") + "</button>"
          : "<button class='action-btn primary' data-act='rematch'>🔁 " + L("再来一场(不退房)", "Rematch (stay in room)") + "</button>")
        + "<button class='action-btn' data-act='rank'>" + L("排行榜", "Leaderboard") + "</button>"
        + "</div>"
        + btOfflineWarnHtml(room)
        + "<div class='battle-row-buttons'><button class='mini-btn' data-act='exit'>🚪 " + L("退出房间", "Leave room") + "</button></div>"
        + "</div>";
    } else if (battle.phase === "ready") {
      var meReady = room["p" + battle.role + "_ready"] === 1 || battle.readySent;
      html = "<div class='battle-card'><h3>" + L("准备开战", "Get ready") + "</h3>"
        + "<p class='muted-line'>" + L("对手 <strong>" + esc(btOppName()) + "</strong> 已进入房间", "Opponent <strong>" + esc(btOppName()) + "</strong> is in the room") + "</p>"
        + btPoolLine(room)
        + "<p class='muted-line'>" + L("三局两胜 · 每局限时 2:00、每人 10 次 · <strong>谁先猜中谁赢下该局</strong> · 局间自动衔接,只需准备这一次", "Best of 3 · 2:00 per round, 10 guesses each · <strong>first to solve wins the round</strong> · rounds run back to back, you only ready up once") + "</p>"
        + "<p class='muted-line'>" + L("三局打平就进加时:1 分半、不限次数,先猜中的赢下整场,再平就继续加时", "If it's tied after 3 rounds, overtime: 1:30, no guess limit, first to solve wins the match. Still tied, more overtime.") + "</p>"
        + (meReady
          ? "<p class='muted-line'>" + L("已准备,等待对方…", "Ready. Waiting for opponent…") + "</p>"
          : "<div class='battle-row-buttons'><button class='action-btn primary' data-act='ready'>🚀 " + L("准备好了!", "I'm ready!") + "</button></div>")
        + btOfflineWarnHtml(room)
        + "<div class='battle-row-buttons'><button class='mini-btn' data-act='exit'>" + L("退出对战", "Leave battle") + "</button></div></div>";
    } else if (battle.phase === "roundresult") {
      var wr = btWins(room);
      var isNewMatch = room.round === 1;               // 再战重开的新一场,还没有任何战果
      html = "<div class='battle-card'><h3>"
        + (isNewMatch ? "🔁 " + L("新的一场", "New match")
           : btIsOt(room.round) && !btIsOt(room.round - 1) ? L("打平,进入加时", "Tied, going to overtime")
           : btRoundName(room.round - 1) + L("结束", " ended")) + "</h3>"
        + (isNewMatch
          ? "<p class='muted-line'>" + L("双方都同意再战,新的三局两胜马上开始(答案已重新抽取)", "Both players agreed to play again. A new best-of-3 starts now (new answers drawn).") + "</p>"
          : "<div class='battle-score-big'>" + L("你 ", "You ") + wr[battle.role - 1] + " : " + wr[2 - battle.role] + " " + esc(btOppName()) + "</div>")
        + btHistHtml(room)
        + (btIsOt(room.round) ? "<p class='muted-line'>" + L("加时 1 分半、不限次数,<strong>先猜中的直接赢下整场</strong>;再打平就继续加时。", "Overtime: 1:30, no guess limit, <strong>first to solve wins the match</strong>. Tied again means more overtime.") + "</p>" : "")
        + "<p class='muted-line'>" + btRoundName(room.round) + L("将在 ", " starts in ") + "<span id='bt-next'>"
        + Math.max(1, Math.ceil((room.round_start - btServerNow()) / 1000)) + "</span>" + L(" 秒后自动开始…", "s…") + "</p></div>";
    } else if (battle.phase === "countdown") {
      // 这里必须算出当前真实秒数,不能写死 3:面板重建时会把 btTick 已经倒到的 2 冲回 3
      var cdMs = battle.cdEnd != null ? battle.cdEnd - Date.now() : room.round_start + BT_CD_MS - btServerNow();
      html = "<div class='battle-card'><h3>" + btRoundName(room.round) + "</h3>"
        + "<div class='battle-countdown' id='bt-cd'>" + Math.max(1, Math.ceil(cdMs / 1000)) + "</div>"
        + "<p class='muted-line'>"
        + (btIsOt(room.round) ? L("加时不限次数,谁先猜中谁赢下整场!", "Overtime, no guess limit. First to solve wins the match!") : L("双方同时开始,谁先猜中谁赢!", "Both start together. First to solve wins!"))
        + "</p></div>";
    } else if (battle.phase === "playing") {
      var w2 = btWins(room);
      var ot = btIsOt(room.round);
      var leftMs0 = room.round_start + BT_CD_MS + btRoundMs() - btServerNow();
      var oppN = btGuessCount(3 - battle.role), myN = btGuessCount(battle.role);
      var sub = ot
        ? btRoundName(room.round) + L(" · 你 ", " · You ") + w2[battle.role - 1] + " : " + w2[2 - battle.role] + " " + esc(btOppName())
          + L(" · 不限次数 · <strong>先猜中者赢下整场</strong> · 限时 1:30", " · no guess limit · <strong>first to solve wins the match</strong> · 1:30 limit")
        : L("第 " + room.round + "/" + BT_ROUNDS + " 局 · 你 ", "Round " + room.round + "/" + BT_ROUNDS + " · You ") + w2[battle.role - 1] + " : " + w2[2 - battle.role] + " " + esc(btOppName())
          + L(" · 先猜中者胜 · 每人 10 次 · 限时 2:00", " · first to solve wins · 10 guesses each · 2:00 limit");
      html = "<div class='battle-card'>"
        + "<div class='battle-timer" + (leftMs0 <= 10000 ? " urgent" : "") + "' id='bt-timer'>" + btMMSS(leftMs0) + "</div>"
        + "<div class='battle-sub'>" + sub + "</div>"
        + "<div class='opp-progress'>"
        + (ot ? L("你已猜 ", "You've guessed ") + myN + L(" 次 · ", " times · ") : L("你 ", "You ") + myN + "/" + BT_MAX_GUESSES + L(" 次 · ", " guesses · "))
        + esc(btOppName()) + (ot ? L(" 已猜 ", " has guessed ") + oppN + L(" 次", " times") : " " + oppN + "/" + BT_MAX_GUESSES + L(" 次", " guesses"))
        + L(",TA 的打码棋盘见下方", ", their masked board is below") + "</div>"
        + (battle.myOut ? "<p class='battle-warn'>" + L("你的 10 次已用完,等 ", "Your 10 guesses are used up. Waiting for ") + esc(btOppName()) + L(" 用完或猜中本局才结束", " to finish or solve it") + "</p>" : "")
        + "<div class='battle-row-buttons'><button class='mini-btn' data-act='surrender'>" + L("认输本局", "Resign round") + "</button></div>"
        + "</div>";
    } else if (battle.phase === "waitrival") {
      var wrTitle = battle.surrendered ? L("已认输", "Resigned")
        : battle.myFinished ? L("已猜中", "Solved")
        : "⏰ " + L("时间到!", "Time's up!");
      html = "<div class='battle-card'><h3>" + wrTitle + "</h3>"
        + (battle.myFinished && !battle.surrendered ? "<p class='muted-line'>" + L("你的用时约 ", "Your time: about ") + Math.round(battle.localMs / 1000) + L(" 秒(以服务器结算为准)", "s (server result is final)") + "</p>" : "")
        + "<p class='muted-line'>" + L("等待结算…", "Waiting for results…") + "</p>"
        + btOfflineWarnHtml(room)
        + "<div class='battle-row-buttons'><button class='mini-btn' data-act='exit'>" + L("退出对战", "Leave battle") + "</button></div></div>";
    }
    panel.innerHTML = html;
    btChrome();
  }

  function btSetErr(msg) {
    var el = $("bt-msg");
    if (el) { el.textContent = msg; el.classList.remove("hidden"); }
    else alert(msg);
  }

  function btApiErrMsg(code) {
    if (code === "setup") return L("对战服务尚未开通:需要在 Cloudflare 后台为本站点绑定 D1 数据库(变量名 DB)后重新部署,详见部署说明。", "Online battle isn't set up yet. The site needs a D1 database bound as DB in the Cloudflare dashboard, then redeploy. See the deploy notes.");
    if (code === "notfound") return L("房间不存在或已过期(房间保留 24 小时)。", "Room not found or expired (rooms are kept for 24 hours).");
    if (code === "full") return L("房间已满:这个房间已经有两名玩家了,让好友再开一间吧。", "Room is full: two players are already in it. Ask your friend to make a new one.");
    if (code === "old") return L("你的页面版本较旧,请刷新页面后重试。", "Your page is out of date. Refresh and try again.");
    if (code === "self") return L("这是你自己创建的房间,不能作为对手加入。", "This is your own room, so you can't join it as the opponent.");
    if (code === "forbidden") return L("身份校验失败:这个座位不属于你,或者页面版本较旧。请刷新页面后重新进入房间。", "Identity check failed: this seat isn't yours, or your page is out of date. Refresh and rejoin the room.");
    if (code === "badorigin") return L("请求来源异常,请直接在本站页面上操作。", "Unexpected request origin. Please use the site directly.");
    if (code === "toofast") return L("提交太频繁了,稍后会自动补交。", "Too many submissions. They'll sync automatically shortly.");
    if (code === "net") {
      return apiState.quota
        ? L("服务器今日额度已用尽,联网对战暂时不可用(北京时间每天早上 8 点恢复)。每日挑战和无限模式照常可以玩。", "Today's server quota is used up, so online battle is unavailable for now (it resets at 8 AM Beijing time). Daily and Endless still work.")
        : L("网络异常,请重试。", "Network error. Please try again.");
    }
    return L("服务异常:", "Server error: ") + code;
  }

  function btShowApiError(code) {
    if (battle) {
      battle.fatal = btApiErrMsg(code);
      btStopTimers();
      btRender();
    } else if (!(code === "net" && apiState.down)) {
      btSetErr(btApiErrMsg(code));   // 后端整体挂了时顶部提示条已经说明,不再重复一行红字
    }
  }

  function clearOppBoard() {
    $("opp-board").querySelectorAll(".row:not(.header-row)").forEach(function (r) { r.remove(); });
  }

  function btReset() {
    btStopTimers();
    btCloseConn();
    battle = null;
    lsSet("battle_room", null);
    guesses = [];
    clearBoard();
    clearOppBoard();
    btRender();
    updateStatus();
  }

  function btStart(code, role, names, raw, chan, viaMm, pool) {
    battle = {
      code: code, role: role, answers: names, answersRaw: raw || "",
      chan: chan || "legacy",
      // 房间题库:建房的一方知道自己选了什么,加入/恢复的一方先按"全部球员"起手,
      // 第一次同步到房间状态就会被服务端下发的值覆盖(btSync)
      pool: normBattlePool(pool),
      // 随机匹配进来的房间:房间码对玩家没用(对手是系统配的),别把它当邀请码亮出来
      viaMm: !!viaMm,
      ws: null, wsT: null, wsTries: 0, doPollT: null,
      room: null, phase: "waiting", curRound: 0,
      myFinished: false, myOut: false, readySent: false, surrendered: false,
      off: 0, rtt: null, offAt: 0, cdEnd: null,
      localMs: null, fatal: null, pollT: null, tickT: null, oppKey: null,
      idle: false, idleSince: Date.now(),
      rematchSent: false, rmGoAt: 0, eloRetry: false
    };
    btLastSig = null;
    clearOppBoard();
    lsSet("battle_room", { code: code, role: role, t: Date.now(), mm: !!viaMm });
    guesses = [];
    clearBoard();
    btRender();
    btStartTimers();
    updateStatus();
  }

  function btPickAnswers() {
    var names = [], used = {};
    while (names.length < BT_ROUNDS) {
      var p = CORE_PLAYERS[Math.floor(Math.random() * CORE_PLAYERS.length)];
      if (!used[p.name]) { used[p.name] = 1; names.push(p.name); }
    }
    return names;
  }

  // 后端没绑定 DO 时 /api/battle/do* 会返回 503,这里据此自动退回老的 rooms3 路径,
  // 所以"部署 zip"和"后台绑定 ROOM"两步的先后顺序无所谓,中间也不会有空窗。
  function btDoFetch(path, body) {
    return fetch("/api/battle/" + path, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(body)
    }).then(function (r) {
      if (r.status === 503) return { _nodo: 1 };
      if (apiIsFatalStatus(r.status)) { apiMarkDown(r.status); throw new Error("down"); }
      return r.json();
    });
  }

  function btCreate() {
    var pool = normBattlePool(battlePool);
    var names = btPickAnswers(), raw = obfuscate(names.join("|"));
    // DO 路径不带答案 —— 题目由服务端抽,房主自己也不知道
    btDoFetch("docreate", { pid: myPid(), name: myName(), pool: pool }).then(function (res) {
      if (res._nodo) {                                  // 未绑定 DO → 老路径
        // 老路径的答案是客户端抽的、只认核心库全员,给不了小题库。
        // 与其悄悄开成"全部球员"骗人,不如直说 —— 这是后端没绑 ROOM 时才会走到的降级分支。
        if (pool !== "all") {
          btSetErr(L("「" + battlePoolLabel(pool) + "」题库需要新版对战服务,现在暂时用不了,请改选「全部球员」或稍后再试。", "The \"" + battlePoolLabel(pool) + "\" pool needs the new battle server, which is down right now. Pick All players or try again later."));
          return;
        }
        return battleApi("create", { answers: raw }).then(function (r2) {
          if (r2.error) { btShowApiError(r2.error); return; }
          btStart(r2.code, 1, names, raw, "legacy");
        });
      }
      if (res.error) { btShowApiError(res.error); return; }
      apiMarkUp();
      btStart(res.code, 1, null, null, "do", false, pool);
    }).catch(function () { btShowApiError("net"); });
  }

  function btJoin(codeRaw) {
    var code = String(codeRaw || "").trim().toUpperCase();
    if (!/^[A-Z0-9]{4}$/.test(code)) { btSetErr(L("房间码是 4 位字母/数字,请检查。", "Room codes are 4 letters or numbers. Please check.")); return; }
    var accept = function (answersRaw, chan) {
      var names = String(deobfuscate(answersRaw) || "").split("|");
      var ok = names.length === BT_ROUNDS && names.every(function (n) { return !!findPlayer(n); });
      if (!ok) { btSetErr(L("你的页面版本较旧,请刷新页面后重新加入。", "Your page is out of date. Refresh and join again.")); return; }
      btStart(code, 2, names, answersRaw, chan);
    };
    btDoFetch("dojoin", { code: code, pid: myPid(), name: myName() }).then(function (res) {
      if (res._nodo) {
        return battleApi("join", { code: code, p: 2 }).then(function (r2) {
          if (r2.error) { btShowApiError(r2.error); return; }
          accept(r2.answers, "legacy");
        });
      }
      if (res.error) { btShowApiError(res.error); return; }
      apiMarkUp();
      // DO 路径不下发答案;seat=1 说明是房主自己点了加入(或用邀请链接回到自己的房间)
      btStart(code, res.seat === 1 ? 1 : 2, null, null, "do", false, res.pool);
    }).catch(function () { btShowApiError("net"); });
  }

  // 断线/刷新后恢复未打完的对战
  function btTryResume() {
    var saved = lsGet("battle_room", null);
    if (!saved || !saved.code || Date.now() - saved.t > 7200000) {
      lsSet("battle_room", null);
      btRender();
      return;
    }
    var resume = function (roomObj, chan) {
      if (battle || mode !== "battle") return;
      var names = String(deobfuscate(roomObj.answers) || "").split("|");
      var ok = names.length === BT_ROUNDS && names.every(function (n) { return !!findPlayer(n); });
      if (!ok) { lsSet("battle_room", null); btRender(); return; }
      btStart(saved.code, saved.role, names, roomObj.answers, chan);
    };
    // 先问 DO,没绑定(503)或房间不在那边就退回老路径
    fetch("/api/battle/dostate?code=" + saved.code + "&pid=" + encodeURIComponent(myPid()))
      .then(function (r) { return r.status === 503 ? { _nodo: 1 } : r.json(); })
      .then(function (res) {
        if (battle || mode !== "battle") return;
        if (!res._nodo && !res.error && res.room) {
          if (btOver(doRoom(res.room))) { lsSet("battle_room", null); btRender(); return; }
          // DO 模式没有答案要解,直接接着打
          btStart(saved.code, saved.role, null, null, "do", saved.mm, res.room.pool);
          return;
        }
        return fetch("/api/battle/room?code=" + saved.code + "&p=" + saved.role + "&pid=" + encodeURIComponent(myPid()))
          .then(function (r) { return r.json(); })
          .then(function (r2) {
            if (battle || mode !== "battle") return;
            if (r2.error || btOver(r2.room)) { lsSet("battle_room", null); btRender(); return; }
            resume(r2.room, "legacy");
          });
      })
      .catch(function () { if (!battle) btRender(); });
  }

  // ---------- DO 通道:WebSocket 优先,连不上自动退回轮询 ----------
  // 房间状态住在 Durable Object 里(和玩家同地域),对方的一举一动是推送过来的,
  // 不再靠 1.5 秒轮询去问。env.ROOM 没绑定时后端返回 503,前端自动走老的 rooms3 路径。
  var BT_WS_RETRY = [400, 900, 2000, 4000];   // 断线重连退避
  var BT_DO_POLL_MS = 1500;                   // WebSocket 不可用时的降级轮询间隔

  // DO 下发的紧凑状态 → 前端沿用已久的 room 结构,渲染层一行都不用改
  function doRoom(s) {
    return {
      round: s.round,
      pool: s.pool, ranked: s.ranked,
      p1_ready: s.ready[0], p2_ready: s.ready[1],
      round_start: s.roundStart,
      w1: s.w[0], w2: s.w[1], w3: s.w[2],
      t1: s.t[0], t2: s.t[1], t3: s.t[2],
      wArr: s.w, tArr: s.t,     // 加时局数不封顶,按数组用;w1..w3 留给沿用旧字段的代码
      ended: s.ended ? 1 : 0,
      gs: s.gs,                 // 结构化猜测记录:自己的带文字,对手的只有颜色
      revealed: s.revealed,     // 已结束那几局的答案(进行中的那局是 null)
      elo1: s.elo[0], elo2: s.elo[1],
      nr1: s.nr[0], nr2: s.nr[1],
      p1_name: s.names[0], p2_name: s.names[1],
      p2_joined: s.joined ? 1 : 0,
      online: s.online          // 连接状态是确知的,不用再靠 p_seen 心跳推断掉线
    };
  }

  // DO 模式的棋盘完全由服务端状态驱动:本地不再算颜色,也不再自己维护 guesses。
  function btRenderBoardsDo(room) {
    if (!room.gs) return;
    var mineIdx = battle.role - 1;
    var mine = room.gs[mineIdx] || [], opp = room.gs[1 - mineIdx] || [];

    var myKey = battle.curRound + ":" + mine.length;
    if (battle.myKey !== myKey) {
      var grew = battle.myKey && battle.myKey.indexOf(battle.curRound + ":") === 0;
      battle.myKey = myKey;
      guesses = [];
      clearBoard();
      mine.forEach(function (g, i) {
        var p = findPlayer(g.name);
        if (!p) return;
        guesses.push(p);
        addGuessRow(p, grew && i === mine.length - 1, g.cells, g.hit);
      });
    }

    var oppKey = battle.curRound + ":" + opp.length;
    if (battle.oppKey !== oppKey) {
      battle.oppKey = oppKey;
      var board = $("opp-board");
      board.querySelectorAll(".row:not(.header-row)").forEach(function (r) { r.remove(); });
      opp.forEach(function (g) {
        var row = document.createElement("div");
        row.className = "row";
        var nameCell = document.createElement("div");
        nameCell.className = "cell name-cell masked" + (g.hit ? " g" : "");
        nameCell.innerHTML = "<span>✱✱✱</span>";
        row.appendChild(nameCell);
        (g.cells || []).forEach(function (c) {
          var cell = document.createElement("div");
          cell.className = "cell masked " + c.cls;
          cell.innerHTML = "<span>✱✱✱</span>";
          row.appendChild(cell);
        });
        board.appendChild(row);
      });
      $("opp-title-name").textContent = btOppName();
    }
  }

  function btApplyDo(s) {
    if (!battle) return;
    battle.off = s.now - Date.now();
    btSync(doRoom(s));
  }

  function btWsUrl() {
    var proto = location.protocol === "https:" ? "wss:" : "ws:";
    return proto + "//" + location.host + "/api/battle/ws?code=" + battle.code
      + "&pid=" + encodeURIComponent(myPid()) + "&name=" + encodeURIComponent(myName());
  }

  function btWsConnect() {
    if (!battle || battle.chan !== "do" || battle.fatal) return;
    if (battle.wsT) { clearTimeout(battle.wsT); battle.wsT = null; }
    var ws;
    try { ws = new WebSocket(btWsUrl()); } catch (e) { btWsLost(); return; }
    battle.ws = ws;
    ws.onopen = function () {
      if (!battle || battle.ws !== ws) return;
      battle.wsTries = 0;
      apiMarkUp();
    };
    ws.onmessage = function (ev) {
      if (!battle || battle.ws !== ws) return;
      var m;
      try { m = JSON.parse(ev.data); } catch (e) { return; }
      if (m.t === "state") btApplyDo(m.room);
    };
    ws.onclose = function () {
      if (!battle || battle.ws !== ws) return;
      battle.ws = null;
      btWsLost();
    };
    ws.onerror = function () { /* 紧跟着会触发 onclose,在那里统一处理 */ };
  }

  // 断线:先退避重连,期间用轮询顶着,免得界面停住;重连次数用尽就长期降级
  function btWsLost() {
    if (!battle || battle.chan !== "do" || battle.fatal) return;
    var n = battle.wsTries || 0;
    if (n < BT_WS_RETRY.length) {
      battle.wsTries = n + 1;
      battle.wsT = setTimeout(btWsConnect, BT_WS_RETRY[n]);
    }
    btStartDoPoll();
  }

  function btDoPollOnce() {
    if (!battle || battle.chan !== "do") return;
    fetch("/api/battle/dostate?code=" + battle.code + "&pid=" + encodeURIComponent(myPid()))
      .then(function (r) {
        if (apiIsFatalStatus(r.status)) { apiMarkDown(r.status); throw new Error("down"); }
        return r.json();
      })
      .then(function (res) {
        if (!battle) return;
        if (res.error) { btShowApiError(res.error); return; }
        apiMarkUp();
        btApplyDo(res.room);
      })
      .catch(function () { /* 下一轮重试 */ });
  }

  function btStartDoPoll() {
    if (!battle || battle.doPollT) return;
    var loop = function () {
      battle.doPollT = null;
      if (!battle || battle.chan !== "do" || battle.fatal) return;
      // WebSocket 已经恢复,轮询自动退场
      if (battle.ws && battle.ws.readyState === 1) return;
      btDoPollOnce();
      battle.doPollT = setTimeout(loop, BT_DO_POLL_MS);
    };
    loop();
  }

  function btStopDoPoll() {
    if (battle && battle.doPollT) { clearTimeout(battle.doPollT); battle.doPollT = null; }
  }

  // 统一的动作出口:WebSocket 通、DO 降级轮询、老 rooms3 三条路都从这里分流
  // 房间状态的指纹:所有动作(准备/猜测/认输/再战)都必然改变其中某一项。
  // 用它判断"服务端到底收到没有"。
  function btStateSig() {
    var r = battle && battle.room;
    if (!r) return "";
    // 加时局的胜负写在 wArr 的第 4 项往后,只看 w1..w3 会漏掉
    return [r.round, btRoundResults(r).join(","), r.p1_ready, r.p2_ready, r.round_start,
            (r.gs && r.gs[0] ? r.gs[0].length : 0),
            (r.gs && r.gs[1] ? r.gs[1].length : 0)].join("|");
  }

  // WebSocket 的 send() 是 fire-and-forget:消息在传输途中丢了(网络抖动、DO 迁移或
  // hibernation 唤醒失败,线上实测约 1% 的 DO 调用会失败),客户端毫不知情 ——
  // readyState 仍是 1 所以不会触发重连,而 DO 通道下常规轮询又是关掉的,
  // 结果就是玩家"点了没反应"、整局卡死。所以发完盯一下状态:约定时间内没动就补发。
  // 服务端所有动作都是幂等的(重复 ready 无副作用、同一局不能重复猜同一人、
  // 已分胜负的局不再接受认输、rematch 靠双方 ready 标记),补发是安全的。
  function btAckWatch(msg) {
    if (!battle) return;
    var before = btStateSig(), code = battle.code, round = battle.curRound;
    setTimeout(function () {
      if (!battle || battle.code !== code || battle.curRound !== round) return;
      if (btStateSig() !== before) return;         // 状态变了 = 服务端确实收到了
      btSendHttp(msg);                             // 没变 = 多半丢了,走 HTTP 补一次
    }, BT_ACK_MS);
  }

  function btSendHttp(msg) {
    if (!battle) return;
    fetch("/api/battle/doact?code=" + battle.code + "&pid=" + encodeURIComponent(myPid()), {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(msg)
    }).then(function (r) {
      if (apiIsFatalStatus(r.status)) { apiMarkDown(r.status); throw new Error("down"); }
      return r.json();
    }).then(function (res) {
      if (!battle) return;
      if (res.error) { btShowApiError(res.error); return; }
      apiMarkUp();
      btApplyDo(res.room);      // 动作接口直接回最新状态,省一次往返
    }).catch(function () { /* 轮询会兜底 */ });
  }

  function btSend(t, extra) {
    if (!battle) return;
    if (battle.chan !== "do") { btLegacySend(t, extra); return; }
    var msg = Object.assign({ t: t }, extra || {});
    if (battle.ws && battle.ws.readyState === 1) {
      try { battle.ws.send(JSON.stringify(msg)); btAckWatch(msg); return; } catch (e) { /* 落到下面走 HTTP */ }
    }
    btSendHttp(msg);
  }

  // 老的 rooms3 路径(env.ROOM 未绑定时使用),保持原样不动
  function btLegacySend(t, extra) {
    var body = Object.assign({ code: battle.code, p: battle.role }, extra || {});
    if (t === "guess") battleApi("guess", body);
    else battleApi(t, body).then(btPoll);
  }

  function btPoll() {
    if (!battle || battle.fatal) return;
    var t0 = Date.now();
    fetch("/api/battle/room?code=" + battle.code + "&p=" + battle.role + "&pid=" + encodeURIComponent(myPid()))
      .then(function (r) {
        if (apiIsFatalStatus(r.status)) { apiMarkDown(r.status); throw new Error("down"); }
        return r.json();
      })
      .then(function (res) {
        if (!battle) return;
        if (res.error) { btShowApiError(res.error); return; }
        apiMarkUp();
        // 时钟同步:res.now 是服务器发包时刻,到手上已经过了大半个 RTT,必须补偿一半回来。
        // 而且只采信目前最准(RTT 最小)的那次样本 —— 每次都无条件覆盖的话,一次网络抖动
        // 就会把 off 带偏几百毫秒,倒计时和局内计时会跟着跳秒。60 秒后放宽一次,允许跟随时钟漂移。
        var t1 = Date.now(), rtt = t1 - t0;
        if (battle.rtt == null || rtt <= battle.rtt || t1 - battle.offAt > 60000) {
          battle.rtt = rtt;
          battle.off = res.now + Math.round(rtt / 2) - t1;
          battle.offAt = t1;
        }
        btSync(res.room);
      })
      .catch(function () { /* 网络抖动或后端挂了,下次轮询重试 */ });
  }

  function btSync(room) {
    battle.room = room;
    // 房间题库以服务端为准(加入房间的一方只能从这里知道房主选了什么);
    // 搜索候选人和"不计天梯分"的提示都跟着它走。老路径没有这个字段,保持"全部球员"。
    if (room.pool != null) battle.pool = normBattlePool(room.pool);
    // 房间原地重开了新的一场(答案换了):重新解出三局答案,清掉上一场的痕迹
    if (room.answers && room.answers !== battle.answersRaw) {
      var newNames = String(deobfuscate(room.answers) || "").split("|");
      if (newNames.length === BT_ROUNDS && newNames.every(function (n) { return !!findPlayer(n); })) {
        battle.answersRaw = room.answers;
        battle.answers = newNames;
        battle.curRound = 0;                // 让下面的换局分支重新铺棋盘
        battle.rematchSent = false;
        battle.rmGoAt = 0;
        battle.eloRetry = false;
        battle.idle = false;
        clearOppBoard();
        lsSet("battle_room", { code: battle.code, role: battle.role, t: Date.now(), mm: !!battle.viaMm });
      }
    }
    // DO 通道下 room.answers 根本不下发(答案不给客户端),上面那条分支永远不命中。这里改用
    // "胜负记录被清空"当信号:整场结束时 w1 必定有值,再变回 null 只可能是服务端重开了新一场。
    // (battle.phase 此刻还是上一次同步算出来的旧值,正好用来判断"上一次还停在结束界面"。)
    // 漏了这一步,battle.rematchSent 会一直挂着 true,第二场打完点"再来一场"被自己挡掉 ——
    // 症状就是卡在结束界面只能重建房间。
    if (battle.chan === "do" && battle.phase === "over" && room.w1 == null) {
      battle.rematchSent = false;
      battle.rmGoAt = 0;
      battle.eloRetry = false;
      battle.idle = false;
      battle.curRound = 0;                // 让下面的换局分支重新铺棋盘
      clearOppBoard();
      lsSet("battle_room", { code: battle.code, role: battle.role, t: Date.now(), mm: !!battle.viaMm });
    }
    // 进入新一局:重置棋盘和本局状态
    if (battle.curRound !== room.round) {
      battle.curRound = room.round;
      battle.myFinished = false;
      battle.myOut = false;
      battle.surrendered = false;
      battle.localMs = null;
      battle.oppKey = null;               // 新一局清空对方打码棋盘缓存
      battle.myKey = null;
      guesses = [];
      clearBoard();
      clearOppBoard();
      // DO 模式下客户端拿不到答案(这正是重点),answer 保持为 null
      if (battle.answers) {
        var ansP = findPlayer(battle.answers[room.round - 1]);
        if (ansP) answer = ansP;
      }
    }
    if (room.round_start != null) battle.readySent = false;
    // 常规局用完 10 次就不能再猜了,但本局不结束 —— 要等对方也用完(或猜中)
    battle.myOut = !btIsOt(room.round) && btGuessCount(battle.role) >= BT_MAX_GUESSES;
    var prevPhase = battle.phase;
    var now = btServerNow();
    if (!room.p2_joined) battle.phase = "waiting";
    else if (btOver(room)) battle.phase = "over";
    else if (room.round_start == null) battle.phase = "ready";          // 仅整场开始前
    else if (now < room.round_start) battle.phase = "roundresult";      // 局间战果展示
    else if (now < room.round_start + BT_CD_MS) battle.phase = "countdown";
    else if (now <= room.round_start + BT_CD_MS + btRoundMs() && !battle.myFinished) battle.phase = "playing";
    else battle.phase = "waitrival";                                    // 已交卷或已到时,等服务器结算
    if (battle.phase !== prevPhase) battle.idleSince = Date.now();       // 有进展就重新计挂机时间
    // 开局倒计时锚定到本地单调时钟:进入倒计时那一刻算好本地结束时刻,之后纯本地倒数。
    // 否则后续轮询修正 off 时,3→2 会被拽回 3(单调时钟保证数字只减不增)。
    if (battle.phase === "countdown") {
      if (prevPhase !== "countdown" || battle.cdEnd == null) {
        battle.cdEnd = Date.now() + Math.max(0, room.round_start + BT_CD_MS - btServerNow());
      }
    } else {
      battle.cdEnd = null;
    }
    if (battle.phase === "over") {
      lsSet("battle_room", null);           // 整场结束就不再自动恢复;点了再战会在上面重新写回
      // 结束瞬间服务器可能还没写完 ELO,没拿到就补拉一次(DO 通道是推送的,结算完自然会到)
      if (battle.chan !== "do" && room["nr" + battle.role] == null && !battle.eloRetry) {
        battle.eloRetry = true;
        setTimeout(function () { if (battle && battle.phase === "over") btPoll(); }, 1200);
      }
      // 房主兜底:双方都点了再战但房间还没重开(比如房主先点),由房主带新答案发起重置。
      // DO 通道不需要这个 —— 那边任意一方的 rematch 都带着答案,服务端凑齐两个同意就重开。
      if (battle.chan !== "do" && battle.role === 1 && room.p1_ready && room.p2_ready
          && Date.now() - battle.rmGoAt > 3000) {
        battle.rmGoAt = Date.now();
        battleApi("rematch", { code: battle.code, p: 1, answers: obfuscate(btPickAnswers().join("|")) })
          .then(btPoll).catch(function () {});
      }
    }
    btRender();
    if (battle.chan === "do") btRenderBoardsDo(room);
    else btRenderOpp();
    updateStatus();
    if (battle.phase === "playing" && prevPhase !== "playing") $("search").focus();
  }

  // 换数字时重放一次弹出动画(先摘 class 再强制重排,否则同名动画不会重新触发)
  function btSetCd(el, n) {
    var s = String(n);
    if (el.textContent === s) return;
    el.textContent = s;
    el.classList.remove("pop");
    void el.offsetWidth;
    el.classList.add("pop");
  }

  function btTick() {
    if (!battle || mode !== "battle" || !battle.room) return;
    var r = battle.room;
    if (r.round_start == null) return;
    var startAt = r.round_start + BT_CD_MS;
    var now = btServerNow();
    if (battle.phase === "roundresult") {
      if (now >= r.round_start) { btSync(r); return; }        // 局间休息结束,进入倒计时
      var eln = $("bt-next");
      if (eln) eln.textContent = Math.max(1, Math.ceil((r.round_start - now) / 1000));
    } else if (battle.phase === "countdown") {
      // 用进入倒计时时锚定的本地时刻,不用 btServerNow():本地时钟单调,数字只会往下走
      var cdLeft = battle.cdEnd != null ? battle.cdEnd - Date.now() : startAt - now;
      if (cdLeft <= 0) { btSync(r); return; }                 // 倒计时结束,开始作答
      var el = $("bt-cd");
      if (el) btSetCd(el, Math.max(1, Math.ceil(cdLeft / 1000)));
    } else if (battle.phase === "playing") {
      var leftMs = startAt + btRoundMs() - now;
      if (leftMs <= 0) { btSync(r); return; }                 // 时间到,等服务器判平
      var el2 = $("bt-timer");
      if (el2) {
        el2.textContent = btMMSS(leftMs);
        el2.classList.toggle("urgent", leftMs <= 10000);
      }
    }
  }

  function btReady() {
    if (!battle || battle.readySent) return;
    battle.readySent = true;
    btSend("ready");
    btRender();
  }

  function btSolved() {
    battle.myFinished = true;
    battle.localMs = btServerNow() - (battle.room.round_start + BT_CD_MS);
    battle.phase = "waitrival";
    btSend("finish");
    btRender();
    updateStatus();
  }

  function btSurrender() {
    if (!battle || battle.myFinished) return;
    if (!confirm(L("确定认输本局吗?对方将直接赢下这一局。", "Resign this round? Your opponent wins it."))) return;
    battle.myFinished = true;
    battle.surrendered = true;
    battle.phase = "waitrival";
    // DO 通道的 finish 只剩认输一种(猜中已由服务端判定接管)
    if (battle.chan === "do") btSend("surrender");
    else btSend("finish", { surrender: 1 });
    btRender();
    updateStatus();
  }

  // 整场结束后不退房继续打:双方都点了才重开(房主的请求里带上新一场的三个答案)
  function btRematch() {
    if (!battle || battle.phase !== "over" || battle.rematchSent) return;
    battle.rematchSent = true;
    battle.idle = false;
    battle.idleSince = Date.now();
    var extra = {};
    // DO 通道的新题由服务端抽;老路径仍要房主把答案带上来
    if (battle.chan !== "do" && battle.role === 1) {
      battle.rmGoAt = Date.now();
      extra.answers = obfuscate(btPickAnswers().join("|"));
    }
    btSend("rematch", extra);
    btRender();
    btStartTimers();
  }

  function btExit() {
    var ongoing = battle && battle.room && battle.room.p2_joined && !btOver(battle.room);
    if (ongoing && !confirm(L("对战还在进行中,确定退出吗?", "The battle is still going. Leave anyway?"))) return;
    btReset();
  }

  function startBattleTab() {
    cancelResultOpen();
    mode = "battle";
    btLastSig = null;          // 从别的标签页回来必须重绘一次,否则 btChrome() 不会恢复棋盘显隐
    leaveHome();
    setActiveTab();
    var nb = $("btn-new-round");
    if (nb) nb.classList.add("hidden");
    hideSuggestions();
    guesses = [];
    clearBoard();
    if (battle && !battle.fatal) {          // 整场结束的房间也留着,方便原地再战
      btRender();
      btStartTimers();
    } else {
      battle = null;
      btRender();
      btTryResume();
    }
    updateStatus();
  }

  // 旧域名上,把身份打进公告里的「新域名」入口(接收端见 migTake)。
  // 已经在新域名上就只把那句提示去掉,链接留着当普通入口。
  function migDressLink() {
    var note = document.getElementById("mig-note");
    var h = location.hostname;
    if (h === MIG_HOST || h === "www." + MIG_HOST) {
      if (note && note.parentNode) note.parentNode.removeChild(note);
      return;
    }
    var a = document.getElementById("link-new-domain");
    if (!a) return;
    var q = "?mig=" + encodeURIComponent(myPid()) + "&mn=" + encodeURIComponent(myName());
    var st = lsGet("stats", null);
    if (st) q += "&ms=" + encodeURIComponent(JSON.stringify(st));
    a.href = "https://" + MIG_HOST + "/" + q;
  }

  // ---------- 初始化（纯本地纯净版） ----------
  function init() {
    applyTheme(lsGet("theme", THEME_DEFAULT));
    $("search").addEventListener("input", onSearchInput);
    $("search").addEventListener("keydown", onSearchKeydown);
    $("search").addEventListener("blur", function () { setTimeout(hideSuggestions, 150); });

    $("tab-daily").addEventListener("click", function () { if (mode !== "daily") startDaily(); });
    $("tab-infinite").addEventListener("click", function () { if (mode !== "infinite") startInfinite(); });
    $("tab-easy").addEventListener("click", function () { if (mode !== "easy") startEasy(); });
    $("brand-home").addEventListener("click", function () { if (mode !== "home") showHome(); });

    document.querySelectorAll("#home-panel .mode-card").forEach(function (card) {
      card.addEventListener("click", function () {
        if (card.disabled) return;
        var m = card.getAttribute("data-mode");
        if (m === "daily") startDaily();
        else if (m === "infinite") startInfinite();
        else if (m === "easy") startEasy();
      });
    });

    var ball = $("home-ball");
    if (ball) ball.addEventListener("animationend", function () { ball.classList.add("rested"); });
    window.addEventListener("resize", function () { if (mode !== "home") moveTabInk(); });

    document.querySelectorAll(".sw").forEach(function (b) {
      b.addEventListener("click", function () { applyTheme(b.getAttribute("data-theme")); });
    });

    document.querySelectorAll("#league-filter input[data-league]").forEach(function (input) {
      input.addEventListener("change", function () {
        switchInfiniteLeague(input.getAttribute("data-league"), input.checked);
      });
    });

    var nb = $("btn-new-round");
    if (nb) nb.addEventListener("click", function () {
      if (mode === "infinite" && !finished && guesses.length > 0) {
        submitInfiniteElo(false, guesses.length, true);
      }
      startInfinite(mode === "easy");
    });

    var gb = $("btn-giveup"), gbArm = null;
    if (gb) gb.addEventListener("click", function () {
      if (finished || !answer) return;
      if (!gb.dataset.armed) {
        gb.dataset.armed = "1";
        gb.textContent = "再点一次确认放弃";
        gb.style.color = "#fb7185";
        gbArm = setTimeout(function () {
          delete gb.dataset.armed;
          gb.textContent = "放弃看答案";
          gb.style.color = "";
        }, 3500);
        return;
      }
      clearTimeout(gbArm);
      delete gb.dataset.armed;
      gb.textContent = "放弃看答案";
      gb.style.color = "";
      finishGame(false);
    });

    var bw = $("board-wrap"), fade = $("scroll-fade");
    if (bw && fade) {
      var updateFade = function () {
        var atEnd = bw.scrollLeft + bw.clientWidth >= bw.scrollWidth - 8;
        fade.classList.toggle("hidden", atEnd);
      };
      bw.addEventListener("scroll", updateFade);
      window.addEventListener("resize", updateFade);
      updateFade();
    }

    $("btn-help").addEventListener("click", function () { openModal("help-modal"); });
    $("btn-stats").addEventListener("click", function () { renderStats(); openModal("stats-modal"); });
    $("btn-result").addEventListener("click", function () { if (finished) openResultModal(); });
    $("btn-share").addEventListener("click", copyShare);
    $("btn-next").addEventListener("click", function () { closeModal("result-modal"); startInfinite(mode === "easy"); });
    var jp = $("btn-dqd-profile");
    if (jp) jp.addEventListener("click", function () {
      if (answer && typeof window.KYM_OPEN_PROFILE === "function") {
        window.KYM_OPEN_PROFILE(answer.cnName, answer.name);
      }
    });
    $("btn-result-stats").addEventListener("click", function () {
      closeModal("result-modal");
      renderStats();
      openModal("stats-modal");
    });

    document.querySelectorAll(".modal-close").forEach(function (btn) {
      btn.addEventListener("click", function () { closeModal(btn.getAttribute("data-close")); });
    });
    document.querySelectorAll(".modal-overlay").forEach(function (ov) {
      ov.addEventListener("click", function (e) { if (e.target === ov) ov.classList.add("hidden"); });
    });

    showHome();
  }

  init();
})();

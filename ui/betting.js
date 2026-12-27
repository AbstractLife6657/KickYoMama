// ================================================================
// CORE UTILITIES, MODE SWITCHING & BETTING ANALYSIS MODULE (赌你妈 PRO)
// ================================================================
const $=s=>document.querySelector(s),put=(s,v)=>{const el=$(s);if(el)el.innerHTML=v};
const invoke=(c,a)=>window.__TAURI__.core.invoke(c,a);
const esc=x=>String(x??'').replace(/[&<>"']/g,k=>'&#'+k.charCodeAt(0)+';');
const now=()=>new Date().toLocaleTimeString('zh-CN',{hour12:false,timeZone:'Asia/Shanghai'});
const todayStr=()=>new Date(Date.now()+8*3600000).toISOString().slice(0,10);
const clean=x=>typeof x==='string'?x.trim().slice(0,90):typeof x==='number'&&Number.isSafeInteger(x)?String(x):'';
const svg=(w,h,c,extra='')=>'<svg viewBox="0 0 '+w+' '+h+'" '+extra+'>'+c+'</svg>';
const stripHtml=x=>String(x??'').replace(/<[^>]+>/g,'').trim();

// Bespoke Sculpted Vector Artistic VS Emblem (Hand-crafted beveled V & S + Lightning Slash + Chrome Sweep)
let _vsUidSeq=0;
function renderArtVs(size='lg',variant='hub'){
  let uid='vse_'+(++_vsUidSeq);
  let isBet=(variant==='bet');
  let cTop='#ffffff', cMid=isBet?'#ffe4e6':'#d8ffec', cMain=isBet?'#ff3b2e':'#66f4ad', cGold='#fde047', cDeep=isBet?'#be123c':'#059669';
  let boltCore='#ffffff', boltEdge=isBet?'#fbbf24':'#54edff';
  let extColor=isBet?'#1d050a':'#041812';
  const vPath='M 20 26 L 62 20 L 82 88 L 116 20 L 146 20 L 94 132 L 58 132 Z';
  const sPath='M 238 22 L 166 22 L 138 48 L 132 74 L 154 88 L 200 88 L 194 106 L 130 106 L 122 132 L 206 132 L 234 104 L 240 76 L 218 62 L 172 62 L 177 46 L 232 46 Z';
  const boltPath='M 164 4 L 116 68 L 138 72 L 96 146 L 154 78 L 131 74 Z';
  return '<div class="vs-emblem vs-'+size+(isBet?' vs-bet':'')+'">'
    +'<svg viewBox="0 0 260 150" xmlns="http://www.w3.org/2000/svg" aria-label="VS">'
    +'<defs>'
      +'<linearGradient id="'+uid+'_fill" x1="0%" y1="0%" x2="100%" y2="100%">'
        +'<stop offset="0%" stop-color="'+cTop+'"/>'
        +'<stop offset="28%" stop-color="'+cMid+'"/>'
        +'<stop offset="56%" stop-color="'+cMain+'"/>'
        +'<stop offset="80%" stop-color="'+cGold+'"/>'
        +'<stop offset="100%" stop-color="'+cDeep+'"/>'
      +'</linearGradient>'
      +'<linearGradient id="'+uid+'_bolt" x1="50%" y1="0%" x2="50%" y2="100%">'
        +'<stop offset="0%" stop-color="'+boltCore+'"/>'
        +'<stop offset="52%" stop-color="'+cGold+'"/>'
        +'<stop offset="100%" stop-color="'+boltEdge+'"/>'
      +'</linearGradient>'
      +'<linearGradient id="'+uid+'_sheen" x1="0%" y1="0%" x2="100%" y2="20%">'
        +'<stop offset="0%" stop-color="#fff" stop-opacity="0"/>'
        +'<stop offset="45%" stop-color="#fff" stop-opacity="0"/>'
        +'<stop offset="50%" stop-color="#fff" stop-opacity="0.92"/>'
        +'<stop offset="55%" stop-color="#fff" stop-opacity="0"/>'
        +'<stop offset="100%" stop-color="#fff" stop-opacity="0"/>'
      +'</linearGradient>'
      +'<clipPath id="'+uid+'_clip"><path d="'+vPath+'"/><path d="'+sPath+'"/></clipPath>'
    +'</defs>'
    // Dual tactical rotating rings + impact pulse
    +'<circle class="vs-ring-pulse" cx="130" cy="75" r="44" fill="none" stroke="'+cMain+'" stroke-width="2"/>'
    +'<circle class="vs-ring-outer" cx="130" cy="75" r="61" fill="none" stroke="'+cMain+'" stroke-width="1.4" stroke-dasharray="18 12 6 12" opacity=".48"/>'
    +'<circle class="vs-ring-inner" cx="130" cy="75" r="46" fill="none" stroke="'+cGold+'" stroke-width="1.3" stroke-dasharray="10 16" opacity=".42"/>'
    // Left V (extruded shadow + beveled chrome letter)
    +'<g class="vs-v-grp">'
      +'<path d="'+vPath+'" transform="translate(5,7)" fill="'+extColor+'" opacity=".88"/>'
      +'<path d="'+vPath+'" fill="url(#'+uid+'_fill)" stroke="rgba(255,255,255,.92)" stroke-width="2.4" stroke-linejoin="miter"/>'
      +'<path d="M 27 29 L 60 24 L 78 84 L 70 84 Z" fill="rgba(255,255,255,.35)"/>'
    +'</g>'
    // Right S (extruded shadow + beveled chrome letter)
    +'<g class="vs-s-grp">'
      +'<path d="'+sPath+'" transform="translate(5,7)" fill="'+extColor+'" opacity=".88"/>'
      +'<path d="'+sPath+'" fill="url(#'+uid+'_fill)" stroke="rgba(255,255,255,.92)" stroke-width="2.4" stroke-linejoin="miter"/>'
      +'<path d="M 168 26 L 231 26 L 228 36 L 168 36 Z" fill="rgba(255,255,255,.38)"/>'
    +'</g>'
    // Animated chrome shine swept across both letters
    +'<g clip-path="url(#'+uid+'_clip)">'
      +'<rect class="vs-sheen-bar" x="-140" y="-10" width="140" height="170" transform="skewX(-22)" fill="url(#'+uid+'_sheen)"/>'
    +'</g>'
    // Center blazing lightning slash
    +'<g class="vs-bolt-grp">'
      +'<path d="'+boltPath+'" transform="translate(2,4)" fill="'+extColor+'" opacity=".72"/>'
      +'<path d="'+boltPath+'" fill="url(#'+uid+'_bolt)" stroke="#ffffff" stroke-width="1.6" stroke-linejoin="miter"/>'
    +'</g>'
    // Floating micro energy sparks
    +'<polygon class="vs-spark sp1" points="104,22 108,28 104,34 100,28" fill="'+cGold+'"/>'
    +'<polygon class="vs-spark sp2" points="158,116 162,122 158,128 154,122" fill="'+boltEdge+'"/>'
    +'<circle class="vs-spark sp3" cx="44" cy="118" r="2.6" fill="'+cMain+'"/>'
    +'<circle class="vs-spark sp4" cx="222" cy="34" r="2.4" fill="'+cGold+'"/>'
    +'</svg>'
  +'</div>';
}

// Brand Logos
const hubLogoSvg=svg(120,120,'<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#34d399"/><stop offset="100%" stop-color="#047857"/></linearGradient></defs><path d="M60 6L106 24V58C106 86 86 105 60 114C34 105 14 86 14 58V24Z" fill="url(#g)" stroke="#a3e635" stroke-width="3"/><circle cx="60" cy="58" r="26" fill="#041911" stroke="#d1fae5" stroke-width="2.5"/><polygon points="60,41 72,50 67,65 53,65 48,50" fill="#a3e635"/><path d="M60 32V41M72 50L84 46M67 65L75 78M53 65L45 78M48 50L36 46" stroke="#d1fae5" stroke-width="2.2"/>','xmlns="http://www.w3.org/2000/svg"');
const betLogoSvg=svg(2048,694,'<rect x="48" y="56" width="1951" height="582" rx="100" fill="#af0806"/><g fill="#fff0d3"><path fill-rule="evenodd" d="M158 135H405V472H354L409 555L375 582H302L270 470L223 582H135L197 472H158ZM218 193V426L349 394V193Z"/><path d="M509 116H592V171H672L726 183L639 282Q724 251 727 315Q681 280 538 361H669Q693 361 693 390V560Q693 582 668 582H420V421L508 376Q310 468 175 461V424Q365 415 514 317H422V270H511V227H430V171H509ZM591 227V264L629 227Z" fill-rule="evenodd"/><path fill="#af0806" d="M496 416H610V448H496ZM496 494H610V528H496Z"/><path d="M775 329Q849 244 897 115L974 151L922 271V582H839V362L786 423Z M1025 125L1108 145L1094 178H1275L1311 212L1268 329L1193 310L1212 253H1059L982 348L932 312Z M1086 278H1168V553Q1168 591 1136 591H1051L1021 514H1073Q1086 514 1086 500Z M1006 335L1074 358L999 540L929 501Z M1178 358L1233 340L1321 500L1239 540Z"/><path fill-rule="evenodd" d="M1446 114L1528 128L1507 205H1578L1607 230Q1598 348 1559 451L1610 493L1561 574L1510 521L1424 596L1364 536L1451 472L1382 414L1419 276H1374V205H1431ZM1492 276L1466 388L1498 407L1533 276Z M1617 138H1850L1881 164L1858 313H1897L1921 340L1903 532Q1902 589 1850 589H1723L1681 514H1803Q1831 514 1831 478V386H1613L1632 224H1716L1704 313H1772L1788 205H1611Z M1609 414H1809V480H1601Z"/><circle cx="280" cy="315" r="94"/><path fill="#af0806" d="M245 314L274 280L315 297L324 337L288 366L249 352Z M273 280L305 244L280 218L319 226L323 247L283 288Z M248 350L210 379L228 405L257 353Z M322 321L371 327V356L358 340L318 330Z M293 361L320 399L308 406L285 363Z M251 316L202 301L195 319L212 313L247 324Z"/></g>','xmlns="http://www.w3.org/2000/svg"');
const HUB_LOGO_URI='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(hubLogoSvg);
const BET_LOGO_URI='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(betLogoSvg);

// Core State & Multi-Sport Catalog (Verified Kaiyun OB Sports EUIDs)
const SPORT_CATALOG=[
  {id:'football',   name:'足球',     ico:'⚽', euid:'20203', csid:'1', isElecSport:false, primary:true,  h2h:'全场独赢 (1X2)', ah:'全场让球', ou:'全场大小'},
  {id:'basketball', name:'篮球',     ico:'🏀', euid:'20204', csid:'2', isElecSport:false, primary:true,  h2h:'全场独赢',       ah:'全场让分', ou:'总分大小'},
  {id:'tennis',     name:'网球',     ico:'🎾', euid:'20206', csid:'5', isElecSport:false, primary:true,  h2h:'全场独赢',       ah:'让局/让盘',ou:'总局数大小'},
  {id:'esoccer',    name:'电子足球', ico:'🎮', euid:'190',   csid:'1', isElecSport:true,  primary:true,  h2h:'独赢 (1X2)',     ah:'让球',     ou:'大小球'},
  {id:'ebasket',    name:'电子篮球', ico:'🕹', euid:'191',   csid:'2', isElecSport:true,  primary:true,  h2h:'独赢',           ah:'让分',     ou:'总分大小'},
  {id:'tabletennis',name:'乒乓球',   ico:'🏓', euid:'20209', csid:'8', isElecSport:false, primary:true,  h2h:'独赢',           ah:'让分',     ou:'总分大小'},
  {id:'hockey',     name:'冰球',     ico:'🏒', euid:'20211', csid:'4', isElecSport:false, primary:false, h2h:'全场独赢',       ah:'让球',     ou:'总球大小'},
  {id:'baseball',   name:'棒球',     ico:'⚾', euid:'20212', csid:'3', isElecSport:false, primary:false, h2h:'独赢',           ah:'让分',     ou:'总分大小'},
  {id:'volleyball', name:'排球',     ico:'🏐', euid:'20210', csid:'9', isElecSport:false, primary:false, h2h:'独赢',           ah:'让分',     ou:'总分大小'},
  {id:'snooker',    name:'斯诺克',   ico:'🎱', euid:'20207', csid:'7', isElecSport:false, primary:false, h2h:'独赢',           ah:'让局',     ou:'总局数'},
  {id:'nfl',        name:'美式足球', ico:'🏈', euid:'20213', csid:'6', isElecSport:false, primary:false, h2h:'独赢',           ah:'让分',     ou:'总分大小'}
];
function getSport(id=activeSport){return SPORT_CATALOG.find(s=>s.id===id)||SPORT_CATALOG[0]}

const apiNames=['getAllInPlayMatchListPB','getMatchBaseInfoByOddsPB','structureMatchBaseInfoByMidsPB','getMatchDetailPB','getMatchOddsInfo1PB'];
const titles=['赛事列表 (多球种·滚球/今日/早盘)','列表赔率','批量赛事资料','单场详情','单场全玩法赔率'];
const statuses=apiNames.map(()=>['未查询',false]);
const busy=new Set();
const matches=new Map();
const boardSyncAt={}; // key: `${sportId}:${board}` -> epoch ms
const favs=new Set(JSON.parse(localStorage.liveFavs||'[]'));
const oddsHistory=new Map();
const chatByMatch=new Map();
const previews=new Map();

const bymKey='kym.bym.enabled.v1';
let bymEnabled=false;
try { bymEnabled=localStorage.getItem(bymKey)==='1'; } catch {}
document.documentElement.classList.toggle('bym-enabled',bymEnabled);
function toggleBymSetting(){
  const next=!bymEnabled;
  try { localStorage.setItem(bymKey,next?'1':'0'); }
  catch { if(typeof showToast==='function')showToast('无法保存设置','请检查本地存储权限','⚠️'); return; }
  bymEnabled=next;
  document.documentElement.classList.toggle('bym-enabled',next);
  if(next) loadConfig(true);
  else {
    clearInterval(timer);timer=null;
    if(appMode==='betting')setAppMode('hub',true);
  }
  openHubSettings();
}
let appMode='hub';        // 'hub' (绿茵数据中心) | 'betting' (赌你妈 PRO)
let workspace='dqd';      // 'live' | 'parlay' | 'ana' | 'dqd'
let activeSport='football';
let showMoreSports=false;
let marketBoard='live';   // 'live' (type=1) | 'today' (type=3) | 'early' (type=4)
let searchMode='dqd';     // 'odds' | 'dqd'
let liveFilter='real';    // 'real' | 'elec' | 'all' | 'alert'
let hideElec=localStorage.betHideElec==='1';
let chartTab='h2h';       // 'h2h' | 'ah' | 'ou'
let mktCat='all';
let chosenMatch='',selectedLeague='',onlyFav=false;
let marketsLoading=false;
let timer=null,origin='',lastGood=0,lastDecoded=null,fullMode=true,importMode=false,aiBusy=false;
let linkedDqdContext='',betJumpNotice='',authExpired=false,lastAuthErr='';

// Parlay (打串) State
let parlayLegs=[];
try{parlayLegs=JSON.parse(localStorage.betParlayLegs||'[]');if(!Array.isArray(parlayLegs))parlayLegs=[]}catch{parlayLegs=[]}
let parlayStake=Number(localStorage.betParlayStake||100)||100;
let parlayPassMode='n1'; // 'n1' | 'm_n'
let parlayComboId='';
let aiParlayProposals=new Map(); // id -> array of legs for 1-click import

function saveParlayState(){
  try{
    localStorage.betParlayLegs=JSON.stringify(parlayLegs);
    localStorage.betParlayStake=String(parlayStake);
  }catch{}
}
function show(html){put('#message',html);$('#info').showModal();if(typeof syncGameOverlay==='function')syncGameOverlay()}

function applyWinMaxState(m){
  document.body.classList.toggle('win-maximized',!!m);
  const btn=$('#winMaxBtn'), sMax=$('#winMaxSvg'), sRes=$('#winRestoreSvg');
  if(sMax)sMax.style.display=m?'none':'';
  if(sRes)sRes.style.display=m?'':'none';
  if(btn)btn.title=m?'还原窗口':'最大化窗口';
}
function syncWinMaxIcon(){
  invoke('win_is_maximized').then(applyWinMaxState).catch(()=>{});
}
function startWinResize(dir){
  if(document.body.classList.contains('win-maximized'))return;
  invoke('win_start_resize',{dir}).catch(()=>{});
}
function winAction(act){
  if(act==='min')invoke('win_minimize').catch(()=>{});
  else if(act==='max')invoke('win_toggle_maximize').then(applyWinMaxState).catch(()=>{});
  else if(act==='close')invoke('win_close').catch(()=>{});
}

function syncSearchClearBtn(){
  let btn=$('#qClear'), inp=$('#q'), kbd=$('#qKbd');
  let has=!!inp?.value.trim();
  if(btn)btn.style.display=has?'':'none';
  if(kbd)kbd.style.display=has?'none':'';
}
function clearSearchInput(){
  let inp=$('#q');
  if(inp)inp.value='';
  syncSearchClearBtn();
  if(appMode==='betting'&&searchMode==='odds')render();
}
function toggleHubSearch(forceOpen){
  let pop=$('#searchPop');
  if(!pop)return;
  let open=forceOpen!==undefined?forceOpen:pop.classList.contains('collapsed');
  pop.classList.toggle('collapsed',!open);
  syncSearchClearBtn();
  if(typeof syncGameOverlay==='function')syncGameOverlay();
  if(open){setTimeout(()=>$('#q')?.focus(),40)}
}

function normBetTeamName(s){
  let n=String(s||'').replace(/\s+/g,'').toLowerCase();
  const alias=[
    ['托特纳姆热刺','热刺'],['曼彻斯特城','曼城'],['曼彻斯特联','曼联'],
    ['皇家马德里','皇马'],['巴塞罗那','巴萨'],['马德里竞技','马竞'],
    ['国际米兰','国米'],['尤文图斯','尤文'],['拜仁慕尼黑','拜仁'],
    ['多特蒙德','多特'],['巴黎圣日耳曼','巴黎'],['纽卡斯尔联','纽卡'],
    ['阿森纳','阿森纳'],['利物浦','利物浦'],['切尔西','切尔西']
  ];
  for(let [full,short] of alias)if(n.includes(full))return short;
  return n;
}
function teamNameMatch(a,b){
  let na=normBetTeamName(a), nb=normBetTeamName(b);
  if(!na||!nb)return false;
  return na===nb||na.includes(nb)||nb.includes(na);
}

async function jumpToBettingForMatch(home,away,comp='',ctxText=''){
  if(!bymEnabled)return false;
  if(ctxText){
    linkedDqdContext=ctxText;
    updateDqdLinkBadge('已联动：'+home+' vs '+away,'ok');
  }
  betJumpNotice='';
  if($('#q'))$('#q').value='';
  syncSearchClearBtn();
  activeSport='football';
  selectedLeague='';
  onlyFav=false;
  const h=String(home||'').trim(), a=String(away||'').trim();
  const hasAuth=!!($('#token').value.trim()&&$('#cuid').value.trim())&&!authExpired;
  setAppMode('betting');
  const tryLocate=()=>{
    let hitEntry=null;
    for(let [k,m] of matches.entries()){
      if(m.isElec)continue;
      if((teamNameMatch(m.home,h)&&teamNameMatch(m.away,a))||(teamNameMatch(m.home,a)&&teamNameMatch(m.away,h))){
        hitEntry=[k,m];break;
      }
    }
    if(!hitEntry){
      for(let [k,m] of matches.entries()){
        if(m.isElec)continue;
        if(teamNameMatch(m.home,h)||teamNameMatch(m.away,h)||teamNameMatch(m.home,a)||teamNameMatch(m.away,a)){
          hitEntry=[k,m];break;
        }
      }
    }
    if(hitEntry){
      let [k,m]=hitEntry;
      liveFilter='real';
      marketBoard=m.isLive?'live':(m.boards?.has('football:today')?'today':'early');
      chosenMatch=k;
      if(m.mid)$('#mid').value=m.mid;
      workspace='ana';
      betJumpNotice='';
      updateNavActive();
      fetchSelectedMarkets();
      render();
      if(typeof showToast==='function')showToast(m.isLive?'已定位实盘滚球':'已定位未开赛盘口',m.home+' vs '+m.away,'⚡');
    }else{
      liveFilter='real';
      workspace='live';
      betJumpNotice=hasAuth
        ?('「'+h+' vs '+a+'」暂未在已加载的滚球/今日盘口中，可点左侧「早盘未开」加载全量赛程；懂球帝基本面已注入右侧 AI 研报。')
        :('「'+h+' vs '+a+'」懂球帝基本面已注入右侧 AI 研报；登录开云后可自动匹配该场实盘/早盘赔率。');
      updateNavActive();
      render();
    }
  };
  setTimeout(async()=>{
    if(hasAuth){
      const jobs=[];
      if(!boardSyncAt['football:live'])jobs.push(syncBoard('live','football'));
      if(!boardSyncAt['football:today'])jobs.push(syncBoard('today','football'));
      if(jobs.length)await Promise.allSettled(jobs);
    }
    if(appMode==='betting')tryLocate();
  },240);
}

function updateLogo(){
  let el=$('#logo');
  if(!el)return;
  if(localStorage.logo){el.src=localStorage.logo;el.style.display=''}
  else el.style.display='none';
}

let _modeSwitchLock=false;
function setAppMode(mode,silent=false){
  if(mode==='betting'&&!bymEnabled)return;
  let target=mode==='betting'?'betting':'hub';
  if(!silent&&(_modeSwitchLock||appMode===target))return;
  const apply=()=>{
    if(target==='betting'&&!bymEnabled)return;
    if(target==='betting'&&typeof forceHideGameNow==='function')forceHideGameNow();
    appMode=target;
    document.body.classList.toggle('hub-mode',appMode==='hub');
    document.body.classList.toggle('betting-mode',appMode==='betting');
    let pop=$('#searchPop');
    if(pop)pop.classList.toggle('collapsed',appMode==='hub');
    updateLogo();
    if(appMode==='hub'){
      document.title='踢你妈 KYM · 绿茵足球数据中心';
      workspace='dqd';
      setSearchMode('dqd');
      // Prevent secondary stage fade-in animation from double-firing right after SevenMotion green curtain!
      if(!silent&&typeof lastSceneKey!=='undefined')lastSceneKey='hub:'+dqdTab;
    }else{
      document.title='赌你妈 BYM PRO · 实盘盘口分析 & 智能打串 & DeepSeek AI';
      document.body.classList.remove('panel-open','sch-open','dir-open','match-open','player-open','team-open','cr7-open','utd-open','game-open','dock-hidden','sheet-immersive');
      if(workspace==='dqd')workspace='live';
      setSearchMode('odds');
      if(!silent&&!authExpired&&$('#token').value.trim()&&$('#cuid').value.trim()){
        if(!boardSyncAt[activeSport+':live'])syncBoard('live',activeSport);
        if(!boardSyncAt[activeSport+':today'])syncBoard('today',activeSport);
      }
    }
    updateNavActive();
    render();
    if(appMode==='betting'&&silent&&typeof triggerStageEnter==='function'){
      triggerStageEnter($('main.bet-main'),'betting');
    }
  };
  if(!silent&&typeof runSceneTransition==='function'&&appMode!==target){
    _modeSwitchLock=true;
    let p=runSceneTransition(target==='betting'?'betting':('hub:'+dqdTab),apply);
    Promise.resolve(p).finally(()=>{_modeSwitchLock=false});
  }else{
    apply();
  }
}

function setSearchMode(mode){
  if(appMode==='hub')mode='dqd';
  searchMode=mode;
  $('#smOdds')?.classList.toggle('on',mode==='odds');
  $('#smDqd')?.classList.toggle('on',mode==='dqd');
  if($('#qGo'))$('#qGo').style.display=mode==='dqd'?'':'none';
  if($('#q'))$('#q').placeholder=mode==='dqd'?'搜索球队、球员或资讯 (Enter)':'搜索赛事、联赛或球队 (Ctrl+K)';
  if(mode==='odds'&&appMode==='betting')render();
}

// ================================================================
// 1. Panda / OB Sports Parser & Quantitative Odds Engine
// ================================================================
const MMP_MAP={
  0:'未开赛',1:'上半场',2:'下半场',6:'上半场',7:'下半场',
  8:'第一盘',9:'第二盘',10:'第三盘',11:'第四盘',12:'第五盘',
  13:'第一节',14:'第二节',15:'第三节',16:'第四节',
  31:'中场休息',32:'待加时',40:'加时赛',41:'加时上',42:'加时下',50:'点球',
  100:'完赛',301:'节间休息',302:'中场休息',303:'节间休息',999:'完赛'
};

function normOdd(v){
  let n=Number(v);
  if(!Number.isFinite(n)||n<=0)return null;
  if(n>1000)n=n/100000;
  return n>1&&n<100000?Number(n.toFixed(2)):null;
}
function parsePair(str){
  if(!str)return null;
  let m=String(str).match(/(\d+(?:\.\d+)?)\s*[:%]\s*(\d+(?:\.\d+)?)/);
  return m?[Number(m[1]),Number(m[2])]:null;
}
function parseMsc(msc){
  let out={score:'',corners:'',red:'',yellow:'',ht:'',shots:'',danger:'',poss:'',attacks:'',fouls:'',threePt:'',twoPt:'',timeouts:'',ft:'',ftPct:''};
  if(!Array.isArray(msc))return out;
  for(let item of msc){
    if(typeof item!=='string')continue;
    let [k,v]=item.split('|');if(!v)continue;
    let fmt=v.replace(':',' : ');
    if(k==='S1')out.score=fmt;
    else if(k==='S2')out.ht=fmt;
    else if(k==='S5')out.corners=fmt;
    else if(k==='S8')out.danger=fmt;
    else if(k==='S11')out.red=fmt;
    else if(k==='S12')out.yellow=fmt;
    else if(k==='S18')out.shots=fmt;
    else if(k==='S104')out.attacks=fmt;
    else if(k==='S105')out.poss=v.replace(':','% : ')+'%';
    else if(k==='S106')out.fouls=fmt;
    else if(k==='S107')out.threePt=fmt;
    else if(k==='S108')out.twoPt=fmt;
    else if(k==='S109')out.timeouts=fmt;
    else if(k==='S110')out.ft=fmt;
    else if(k==='S111')out.ftPct=v.replace(':','% : ')+'%';
  }
  return out;
}
function formatKickoff(mgt){
  let ms=Number(mgt);
  if(!Number.isFinite(ms)||ms<1500000000000)return {label:'',hm:'',date:''};
  let bj=new Date(ms+8*3600000);
  let iso=bj.toISOString();
  let date=iso.slice(0,10), md=iso.slice(5,10), hm=iso.slice(11,16);
  let td=todayStr();
  let tmr=new Date(Date.now()+32*3600000).toISOString().slice(0,10);
  let prefix=date===td?'今天 ':date===tmr?'明日 ':(md+' ');
  return {label:prefix+hm,hm,date,md};
}
function classifyMarket(hpid,hpn){
  let id=String(hpid||''),name=String(hpn||'');
  if(/角球|corner/i.test(name)||['111','113','114','115','116'].includes(id))return 'corner';
  if(/半场|上半|下半|第[一二三四]节|第[一二三]盘|1st|half|quarter/i.test(name)||['17','18','19','20'].includes(id))return 'half';
  if(id==='1'||id==='37'||id==='153'||/独赢|胜平负|胜负|1x2|moneyline/i.test(name))return 'h2h';
  if(id==='4'||id==='39'||id==='154'||/让球|让分|让局|让盘|handicap/i.test(name))return 'ah';
  if(id==='2'||id==='38'||id==='155'||/大小|总进球|总分|总局数|over\/under/i.test(name))return 'ou';
  return 'other';
}
function parseHps(hps,pnsMap={}){
  if(!Array.isArray(hps))return [];
  let markets=[];
  for(let m of hps){
    if(!m||typeof m!=='object')continue;
    let hpid=clean(m.hpid??m.chpid??m.playId??m.id);
    let hpn=clean(m.hpn??m.hpnb??pnsMap[hpid]??m.playName??m.name)||('玩法 '+hpid);
    let cat=classifyMarket(hpid,hpn);
    let lines=[];
    let hls=Array.isArray(m.hl)?m.hl:(m.hl&&typeof m.hl==='object'?[m.hl]:(Array.isArray(m.ol)?[{ol:m.ol}]:[]));
    for(let hl of hls){
      if(!hl||!Array.isArray(hl.ol))continue;
      let opts=[];
      for(let o of hl.ol){
        let odd=normOdd(o.ov??o.odds??o.price);
        let label=clean(o.otv??o.on??o.onb??o.ot??o.name)||'—';
        let onb=clean(o.onb??'');
        let ot=clean(o.ot??'');
        let locked=String(o.os??o.status??'1')!=='1';
        opts.push({label,onb,ot,odd,locked,hv:clean(hl.hv??o.onb??'')});
      }
      if(opts.length)lines.push({hv:clean(hl.hv??''),opts});
    }
    if(lines.length)markets.push({hpid,hpn,cat,lines});
  }
  return markets;
}
function extractMainOdds(markets){
  let h2h=null,ah=null,ou=null;
  for(let m of markets){
    let first=m.lines[0]?.opts;if(!first)continue;
    if(!h2h&&m.cat==='h2h'){
      if(first.length>=3){
        let p1=first.find(o=>o.ot==='1'||/主|home/i.test(o.onb||o.label))||first[0];
        let px=first.find(o=>/^x$/i.test(o.ot)||/平|draw/i.test(o.onb||o.label))||first[1];
        let p2=first.find(o=>o.ot==='2'||/客|away/i.test(o.onb||o.label))||first[2];
        if(p1?.odd&&px?.odd&&p2?.odd)h2h=[p1.odd,px.odd,p2.odd];
      }else if(first.length===2){
        // 2-way moneyline (Basketball / Tennis / Table Tennis / Volleyball / Snooker / Baseball / NFL)
        let p1=first.find(o=>o.ot==='1')||first[0];
        let p2=first.find(o=>o.ot==='2')||first[1];
        if(p1?.odd&&p2?.odd)h2h=[p1.odd,p2.odd];
      }
    }
    if(!ah&&m.cat==='ah'&&first.length>=2){
      let hOpt=first.find(o=>o.ot==='1')||first[0];
      let aOpt=first.find(o=>o.ot==='2')||first[1];
      if(hOpt?.odd&&aOpt?.odd){
        let hLine=(hOpt.onb&&/[+-]|\d/.test(hOpt.onb))?hOpt.onb:((hOpt.label&&/[+-]|\d/.test(hOpt.label))?hOpt.label:(m.lines[0].hv||'0'));
        let aLine=(aOpt.onb&&/[+-]|\d/.test(aOpt.onb))?aOpt.onb:((aOpt.label&&/[+-]|\d/.test(aOpt.label))?aOpt.label:'客');
        ah={line:hLine,awayLine:aLine,home:hOpt.odd,away:aOpt.odd};
      }
    }
    if(!ou&&m.cat==='ou'&&first.length>=2){
      let over=first.find(o=>/over|大/i.test(o.ot+o.label))||first[0];
      let under=first.find(o=>/under|小/i.test(o.ot+o.label))||first[1];
      if(over?.odd&&under?.odd){
        let ln=m.lines[0].hv||over.onb||over.label.replace(/[大小\s]/g,'').trim();
        ou={line:ln,over:over.odd,under:under.odd};
      }
    }
  }
  return {h2h,ah,ou};
}
function formatStage(v){
  let mmp=v.mmp!==undefined?Number(v.mmp):NaN;
  let isPre=mmp===0||Number(v.ms)===0;
  let stage=Number.isFinite(mmp)?(MMP_MAP[mmp]||('阶段'+mmp)):clean(v.stage??v.status??'');
  let mst=Number(v.mst);
  let mins=Number.isFinite(mst)&&mst>0&&mst<12000?Math.floor(mst/60):null;
  let ko=formatKickoff(v.mgt);
  if(isPre&&ko.label)return {stage:ko.label,mins:null,isPre:true,mmp:0,ko};
  return {stage:mins!==null?(stage?stage+' ':'')+mins+"'":stage,mins,isPre,mmp:Number.isFinite(mmp)?mmp:-1,ko};
}
function parseAhLine(line){
  if(line==null)return null;
  let s=String(line).trim().replace(/\s+/g,'');
  let m=s.match(/^([+-]?)(\d+(?:\.\d+)?)\/(\d+(?:\.\d+)?)$/);
  if(m){let sign=m[1]==='-'?-1:1;return sign*((Number(m[2])+Number(m[3]))/2)}
  let n=Number(s);
  return Number.isFinite(n)?n:null;
}

// Poisson PMF helper for goal expectation & top scoreline model
function poissonPmf(k,lam){
  if(lam<=0)return k===0?1:0;
  let f=1;for(let i=2;i<=k;i++)f*=i;
  return Math.exp(-lam)*Math.pow(lam,k)/f;
}
function estimatePoisson(h2hInfo,ah,ou){
  let totalLine=ou?parseAhLine(ou.line):null;
  let lamTot=2.55;
  if(totalLine!==null&&ou?.over&&ou?.under){
    let pOver=(1/ou.over)/(1/ou.over+1/ou.under);
    lamTot=Math.max(1.2,Math.min(5.2,totalLine+(pOver-0.5)*1.45));
  }
  let shareH=0.52;
  if(h2hInfo){
    let diff=(h2hInfo.probs[0]-h2hInfo.probs[2])/100;
    shareH=Math.max(0.22,Math.min(0.78,0.50+diff*0.42));
  }else if(ah){
    let ln=parseAhLine(ah.line);
    if(ln!==null)shareH=Math.max(0.22,Math.min(0.78,0.50-ln*0.14));
  }
  let lamH=Number((lamTot*shareH).toFixed(2));
  let lamA=Number((lamTot*(1-shareH)).toFixed(2));
  let scores=[];
  let btts=0;
  for(let h=0;h<=5;h++){
    let ph=poissonPmf(h,lamH);
    for(let a=0;a<=5;a++){
      let p=ph*poissonPmf(a,lamA);
      if(h>0&&a>0)btts+=p;
      scores.push({s:h+':'+a,p});
    }
  }
  scores.sort((x,y)=>y.p-x.p);
  return {
    lamTot:Number(lamTot.toFixed(2)),
    lamH,lamA,
    btts:Number((btts*100).toFixed(1)),
    topScores:scores.slice(0,2).map(x=>x.s+' ('+(x.p*100).toFixed(1)+'%)')
  };
}

function analyzeMatch(m,key){
  let signals=[];
  let h2hInfo=null,eaCompare=null,momentum=null;
  if(m.prices&&m.prices.length>=2){
    let sum=m.prices.reduce((s,v)=>s+1/v,0);
    let ret=100/sum, margin=(sum-1)*100;
    let probs=m.prices.map(v=>Number((100/v/sum).toFixed(1)));
    let is3=m.prices.length===3;
    h2hInfo={ret:Number(ret.toFixed(1)),margin:Number(margin.toFixed(1)),probs,is3};
    if(is3&&m.ah&&(m.sportId==='football'||m.sportId==='esoccer'||!m.sportId)){
      let actual=parseAhLine(m.ah.line);
      if(actual!==null){
        let diff=(probs[0]-probs[2])/100;
        let theory=-Math.round((diff*2.15)*4)/4;
        let gap=Number((theory-actual).toFixed(2));
        let verdict='欧亚吻合',tone='info';
        if(actual<=theory-0.25){
          if(theory<=0){verdict='主让偏深 · 机构力挺主队';tone='ok';signals.push({text:'主让偏深',tone:'ok'})}
          else{verdict='客让偏浅 · 谨防客队诱盘';tone='warn';signals.push({text:'客让偏浅',tone:'warn'})}
        }else if(actual>=theory+0.25){
          if(theory<0){verdict='主让偏浅 · 谨防主队诱盘';tone='warn';signals.push({text:'主让偏浅',tone:'warn'})}
          else{verdict='客让偏深 · 机构力挺客队';tone='info';signals.push({text:'客让偏深',tone:'info'})}
        }
        eaCompare={theory,actual,gap,verdict,tone};
      }
    }
  }
  let isFb=!m.sportId||m.sportId==='football'||m.sportId==='esoccer';
  let poisson=(isFb&&(h2hInfo?.is3||m.ou||m.ah))?estimatePoisson(h2hInfo?.is3?h2hInfo:null,m.ah,m.ou):null;
  let poss=parsePair(m.stats?.poss), shots=parsePair(m.stats?.shots), danger=parsePair(m.stats?.danger), corners=parsePair(m.stats?.corners);
  if(poss||shots||danger||corners){
    let hScore=0,aScore=0;
    if(poss){hScore+=poss[0]*0.35;aScore+=poss[1]*0.35}
    if(shots){hScore+=shots[0]*8;aScore+=shots[1]*8}
    if(danger){hScore+=danger[0]*1.2;aScore+=danger[1]*1.2}
    if(corners){hScore+=corners[0]*3.5;aScore+=corners[1]*3.5}
    let tot=hScore+aScore||1;
    let hPct=Math.round(hScore*100/tot), aPct=100-hPct;
    let sc=parsePair(m.score);
    let note='双方场面均势';
    if(hPct>=62){
      note=sc&&sc[0]<=sc[1]?'主队场面强势压制但未领先':'主队场面明显占优';
      if(sc&&sc[0]<=sc[1])signals.push({text:'主队压制',tone:'ok'});
    }else if(aPct>=62){
      note=sc&&sc[1]<=sc[0]?'客队场面强势压制但未领先':'客队场面明显占优';
      if(sc&&sc[1]<=sc[0])signals.push({text:'客队压制',tone:'info'});
    }
    let totalShots=(shots?shots[0]+shots[1]:0), totalDanger=(danger?danger[0]+danger[1]:0);
    if((m.mins&&m.mins>=20)&&(totalShots>=8||totalDanger>=55))signals.push({text:'节奏偏快',tone:'hot'});
    momentum={hPct,aPct,poss,shots,danger,corners,note};
  }
  let hist=oddsHistory.get(key)||[];
  let moves=[];
  if(hist.length>=2){
    let first=hist[0], last=hist[hist.length-1];
    if(first.h2h&&last.h2h){
      ['主胜','平局','客胜'].forEach((lbl,idx)=>{
        let d=Number((last.h2h[idx]-first.h2h[idx]).toFixed(2));
        if(d<=-0.08){moves.push(lbl+'降水 '+d);signals.push({text:'📉'+lbl+'降水',tone:'ok'})}
        else if(d>=0.10){moves.push(lbl+'升水 +'+d)}
      });
    }
    if(first.ah&&last.ah&&first.ah.line!==last.ah.line){moves.push('让球变盘 '+first.ah.line+' → '+last.ah.line);signals.push({text:'🔄让球变盘',tone:'warn'})}
    if(first.ou&&last.ou&&first.ou.line!==last.ou.line){moves.push('大小变盘 '+first.ou.line+' → '+last.ou.line);signals.push({text:'🔄大小变盘',tone:'warn'})}
  }
  return {h2hInfo,eaCompare,poisson,momentum,signals:signals.slice(0,3),moves,histCount:hist.length};
}

function decode(raw,requested=''){
  if(Array.isArray(raw)&&raw.length&&raw[0]&&(raw[0].hpid!==undefined||raw[0].chpid!==undefined||raw[0].hl!==undefined)&&requested){
    let markets=parseHps(raw),main=extractMainOdds(markets);
    return [{mid:requested,home:'',away:'',league:'',score:'',stage:'',mins:null,isPre:false,isLive:false,mgt:0,ko:{},mc:markets.length,isElec:false,stats:{},prices:main.h2h,ah:main.ah,ou:main.ou,markets}];
  }
  let n=0,out=[];
  function visit(v,d,bucket=''){
    if(!v||typeof v!=='object'||d>10||++n>60000)return;
    if(Array.isArray(v)){v.forEach(a=>visit(a,d+1,bucket));return}
    let home=clean(v.mhn??v.home?.name??v.home??v.homeTeam?.name??v.homeTeam??v.home_team??v.teams?.home?.name);
    let away=clean(v.man??v.away?.name??v.away??v.awayTeam?.name??v.awayTeam??v.away_team??v.teams?.away?.name);
    let mid=clean(v.mid??v.matchId??v.fixture?.id??v.id);
    let league=clean(v.tn??v.tnjc??v.league?.name??v.league??v.leagueName??v.tournamentName);
    let mscStats=parseMsc(v.msc);
    let score=mscStats.score;
    if(!score){
      let sc=v.score??v.goals,goals=Array.isArray(sc)?sc:[sc?.home??v.homeScore,sc?.away??v.awayScore];
      if(goals.length===2&&goals.every(a=>/^\d{1,2}$/.test(String(a))))score=goals.join(' : ');
    }
    let pnsMap={};
    if(Array.isArray(v.hpsPns))for(let p of v.hpsPns)if(p?.hpid)pnsMap[String(p.hpid)]=clean(p.hpn??p.hpnb??'');
    let rawHps=Array.isArray(v.hps)?v.hps:(Array.isArray(v.hpsData)?v.hpsData.flatMap(g=>Array.isArray(g?.hps)?g.hps:[]):v.markets);
    let markets=parseHps(rawHps,pnsMap);
    let main=extractMainOdds(markets);
    let prices=main.h2h;
    if(!prices){
      let o=v.odds??v.h2h,arr=Array.isArray(o)?o:[o?.home,o?.draw,o?.away];
      if(arr.length===3&&arr.every(a=>normOdd(a)!==null))prices=arr.map(normOdd);
    }
    let st=formatStage(v);
    let isElec=bucket==='electronic'||bucket==='eSports'||/EAFC|电子|电竞|PANDA独家|VR足球/i.test(league);
    let isPre=st.isPre;
    let isLive=!isPre&&(st.mmp>0&&st.mmp<100||Number(v.ms)===1||!!score);
    let mgt=Number(v.mgt)||0;
    let mc=Number(v.mc)||markets.length||0;
    if((home&&away&&home!==away)||(mid&&(prices||markets.length))){
      out.push({
        mid,home,away,league,score,stage:st.stage,mins:st.mins,isPre,isLive,mgt,ko:st.ko||{},mc,
        cosBetBuilder:!!v.cosBetBuilder,mearlys:!!v.mearlys,
        isElec,stats:mscStats,prices,ah:main.ah,ou:main.ou,markets
      });
      return;
    }
    for(let k of ['general','electronic','eSports','data','payload','result','results','response','records','list','matches','matchList','match','events','rows','items','leagues','tournaments','hls']){
      if(v[k]!==undefined)visit(v[k],d+1,k==='electronic'||k==='eSports'?k:bucket);
    }
  }
  visit(raw,0,'');
  return out;
}

function trackMovement(key,oldRec,newRec){
  let diff={};
  if(oldRec?.prices&&newRec.prices)diff.h2h=newRec.prices.map((v,i)=>v>oldRec.prices[i]?'up':v<oldRec.prices[i]?'down':'');
  if(oldRec?.ah&&newRec.ah)diff.ah=[newRec.ah.home>oldRec.ah.home?'up':newRec.ah.home<oldRec.ah.home?'down':'',newRec.ah.away>oldRec.ah.away?'up':newRec.ah.away<oldRec.ah.away?'down':''];
  if(oldRec?.ou&&newRec.ou)diff.ou=[newRec.ou.over>oldRec.ou.over?'up':newRec.ou.over<oldRec.ou.over?'down':'',newRec.ou.under>oldRec.ou.under?'up':newRec.ou.under<oldRec.ou.under?'down':''];
  newRec.diff=diff;
  if(newRec.prices||newRec.ah||newRec.ou){
    let hist=oddsHistory.get(key)||[];
    let snap=JSON.stringify([newRec.score,newRec.prices,newRec.ah,newRec.ou]);
    if(!hist.length||hist[hist.length-1].snap!==snap){
      hist.push({at:now().slice(0,5),mins:newRec.mins,score:newRec.score,h2h:newRec.prices,ah:newRec.ah,ou:newRec.ou,snap});
      if(hist.length>36)hist.shift();
      oddsHistory.set(key,hist);
    }
  }
}

function absorb(data,source,replaceBoard='',requested='',sportId=activeSport){
  let next=new Map(matches), seenKeys=new Set(), added=0, quotes=0;
  if(replaceBoard==='__all__')next.clear();
  let spDef=getSport(sportId);
  let boardTag=replaceBoard&&replaceBoard!=='__all__'?(sportId+':'+replaceBoard):'';
  for(let rec of decode(data,requested)){
    if(requested&&rec.mid&&rec.mid!==requested)continue;
    let key=rec.mid||requested||JSON.stringify([rec.league,rec.home,rec.away]);
    let old=next.get(key)||matches.get(key);
    if(!rec.home||!rec.away){if(!old)continue;rec.home=old.home;rec.away=old.away}
    rec.mid=rec.mid||requested||old?.mid||'';
    rec.sportId=old?.sportId||(requested?activeSport:sportId);
    rec.league=rec.league||old?.league||'';
    rec.score=rec.score||old?.score||'';
    rec.stage=rec.stage||old?.stage||'';
    rec.mins=rec.mins??old?.mins??null;
    rec.mgt=rec.mgt||old?.mgt||0;
    rec.ko=(rec.ko&&rec.ko.label)?rec.ko:(old?.ko||{});
    rec.isPre=rec.stage?(rec.isPre):(old?.isPre??false);
    rec.isLive=rec.stage?(rec.isLive):(old?.isLive??false);
    rec.isElec=spDef.isElecSport?true:(rec.isElec??old?.isElec??false);
    rec.stats={...(old?.stats||{}),...(rec.stats||{})};
    rec.prices=rec.prices||old?.prices||null;
    rec.ah=rec.ah||old?.ah||null;
    rec.ou=rec.ou||old?.ou||null;
    // CRITICAL FIX: when fetching single-match detail markets (requested!==''), ALWAYS replace markets with fresh API output!
    if(requested&&rec.markets?.length){
      rec.markets=rec.markets;
      rec.marketsAt=now();
      rec.mc=rec.markets.length;
    }else{
      rec.markets=(rec.markets?.length>=((old?.markets?.length)||0))?rec.markets:(old?.markets||[]);
      rec.marketsAt=old?.marketsAt||'';
      rec.mc=Math.max(rec.mc||0,old?.mc||0,rec.markets?.length||0);
    }
    let boards=new Set(old?.boards||[]);
    if(boardTag)boards.add(boardTag);
    else if(!boards.size)boards.add(rec.sportId+':'+(rec.isPre?'today':'live'));
    rec.boards=boards;
    rec.at=now();
    trackMovement(key,old,rec);
    if(rec.prices||rec.ah||rec.ou||rec.markets.length)quotes++;
    next.set(key,rec);
    seenKeys.add(key);
    added++;
  }
  if(boardTag&&added>0){
    for(let [k,m] of [...next.entries()]){
      if(m.boards?.has(boardTag)&&!seenKeys.has(k)){
        m.boards.delete(boardTag);
        if(!m.boards.size)next.delete(k);
      }
    }
    boardSyncAt[boardTag]=Date.now();
  }
  if(added){
    matches.clear();next.forEach((v,k)=>matches.set(k,v));
    origin=source;lastGood=Date.now();
    if(requested&&matches.has(requested))chosenMatch=requested;
    refreshParlayOdds();
    render();
  }
  return [added,quotes];
}

// ================================================================
// 2. Network Requests (Kaiyun Multi-Sport: Live / Today / Early)
// ================================================================
const BOARD_TYPE={live:1,today:3,early:4};
const BOARD_LABEL={live:'实盘滚球',today:'今日未开赛',early:'早盘未开赛'};

function units(){
  put('#units',apiNames.map((x,i)=>{
    let locked=i===0?[...busy].some(k=>k.startsWith('list:')):busy.has(String(i));
    return '<div class=unit><div class=row><b class=sp style="font-size:12px">'+titles[i]+'</b><button class="btn-ghost" style="padding:3px 9px;font-size:11.5px" '+(locked?'disabled':'')+' onclick="requestOne('+i+')">查询</button></div><code>'+x+'</code><small class="'+(statuses[i][1]?'ok':'')+'">'+esc(statuses[i][0])+'</small></div>';
  }).join(''));
  if($('#probe'))$('#probe').disabled=busy.size>0;
  if($('#mid'))$('#mid').disabled=busy.size>0;
}

async function requestOne(i,notify=false,listType=null,explicitMid=null,sportId=activeSport){
  let sp=getSport(sportId);
  let lt=i===0?(listType||BOARD_TYPE[marketBoard]||1):null;
  let lockKey=i===0?('list:'+sp.id+':'+lt):String(i);
  if(busy.has(lockKey))return false;
  let mid=i>=3?String(explicitMid||$('#mid').value||'').trim():'';
  if(i>=3&&!/^\d{1,20}$/.test(mid)){statuses[i]=['请填写数字赛事编号',false];units();return false}
  busy.add(lockKey);statuses[i]=['请求中…',false];units();
  try{
    let r=await invoke('fetch_market',{kind:i,mid,token:$('#token').value,cuid:$('#cuid').value,headers:$('#headers').value,listType:lt,euid:i===0?sp.euid:null});
    let status='HTTP '+r.code+' · '+r.bytes+' B · ';
    if(String(r.code)==='401'){
      authExpired=true;
      lastAuthErr='开云会话返回 HTTP 401，请重新登录刷新会话';
      if(timer)stopAuto();
      if(typeof showToast==='function')showToast('开云会话已过期','请点击顶部「会话过期 · 重登」刷新登录态','⚠',{gold:true});
    }
    if(r.format==='JSON'){
      if(r.error){
        remember(titles[i],{value:r.data,method:r.error},r);
        lastDecoded=titles[i];
        if(/0401013|鉴权失败|登录/.test(String(r.error))){
          authExpired=true;
          lastAuthErr=String(r.error);
          if(timer)stopAuto();
          if(typeof showToast==='function')showToast('开云登录态已失效',String(r.error),'⚠',{gold:true});
        }
        if(notify)revealDecoded();
        throw status+r.error;
      }
      authExpired=false;lastAuthErr='';
      let result=r.decoded?{value:r.data,method:r.decoded}:await unpack(r.data);
      let snapTitle=i===0?(sp.name+'·'+(lt===3?'今日':lt===4?'早盘':'滚球')):titles[i];
      remember(snapTitle,result,r);
      r.data=result.value;
      if(result.method.startsWith('Base64')){status+='解压成功 · ';lastDecoded=snapTitle;if(notify)revealDecoded()}
    }
    let boardName=lt===3?'today':lt===4?'early':lt===1?'live':'';
    let rep=i===0?(origin==='本地导入'?'__all__':boardName):'';
    let [n,p]=r.format==='JSON'?absorb(r.data,'开云实盘',rep,mid,sp.id):[0,0];
    let reason=({'401':'需要授权','403':'访问受限','404':'未找到','405':'方法不适用','429':'限流'})[r.code]||r.format||'未成功';
    statuses[i]=[status+(n?n+' 场 · '+p+' 组盘口':reason),!!n||r.format==='JSON'];
    if(i===0&&!n&&boardName)boardSyncAt[sp.id+':'+boardName]=Date.now();
    if(!n&&i===0&&!matches.size){lastGood=0;render()}
    return {ok:!!n,n,p,rawLen:Array.isArray(r.data)?r.data.length:0,code:r.code};
  }catch(e){
    statuses[i]=[typeof e==='string'?e.slice(0,115):'需在桌面客户端运行',false];
    if(i===0&&!matches.size){lastGood=0;render()}
    return {ok:false,err:typeof e==='string'?e:'请求失败'};
  }finally{busy.delete(lockKey);units();freshness();render()}
}

async function syncBoard(board=marketBoard,sportId=activeSport){
  if(!bymEnabled)return false;
  let lt=BOARD_TYPE[board]||1;
  let r=await requestOne(0,false,lt,null,sportId);
  return !!(r&&r.ok);
}
async function sync(){
  if(appMode!=='betting'&&timer)return;
  let ok=await syncBoard(marketBoard,activeSport);
  if(!ok&&timer)stopAuto();
}
async function probe(){
  if(busy.size)return;
  stopAuto();
  lastDecoded=null;
  if(!$('#mid').value.trim()){
    let a=matches.get(chosenMatch)||[...matches.values()].find(x=>x.mid);
    if(a?.mid)$('#mid').value=a.mid;
  }
  for(let i=0;i<5;i++)await requestOne(i,false,i===0?BOARD_TYPE[marketBoard]:null);
  if(lastDecoded)revealDecoded();
}
async function fetchSelectedMarkets(manual=false){
  let a=matches.get(chosenMatch);
  let mid=a?.mid||$('#mid').value.trim();
  if(!mid){
    if(manual&&typeof showToast==='function')showToast('请先选择一场赛事','选中赛事后即可拉取全部扩展玩法赔率','ℹ',{duration:2600});
    return;
  }
  $('#mid').value=mid;
  if(marketsLoading)return;
  marketsLoading=true;
  render();
  try{
    let [rDet,rOdds]=await Promise.all([
      requestOne(3,false,null,mid,a?.sportId||activeSport),
      requestOne(4,false,null,mid,a?.sportId||activeSport)
    ]);
    let updated=matches.get(chosenMatch)||matches.get(mid);
    let cnt=updated?.markets?.length||0;
    if(manual&&typeof showToast==='function'){
      if(rOdds?.err){
        showToast('拉取全玩法失败',rOdds.err,'⚠',{gold:true,duration:3800});
      }else if(rOdds?.rawLen>0){
        showToast('✓ 已刷新全玩法赔率',(updated?.home||'')+' vs '+(updated?.away||'')+' · 共 '+cnt+' 项盘口 ('+now()+')','📊',{duration:3000});
      }else{
        showToast('暂未开放更多扩展玩法',(a?.isElec?'电子赛事通常仅提供基础盘口':'该场当前可能封盘或暂无更多扩展玩法')+'，已保留当前 '+cnt+' 项基础盘口','ℹ',{duration:3600});
      }
    }
  }finally{
    marketsLoading=false;
    render();
  }
}
function triggerSwapAnim(){
  for(let sel of ['#betMainCard','#betBento']){
    let el=$(sel);
    if(!el)continue;
    el.classList.remove('sport-swap');
    void el.offsetWidth;
    el.classList.add('sport-swap');
  }
}
function toggleMoreSports(){
  showMoreSports=!showMoreSports;
  renderSportNav();
}
function setActiveSport(sportId){
  if(activeSport===sportId&&workspace==='live')return;
  activeSport=sportId;
  let sp=getSport(sportId);
  workspace='live';
  onlyFav=false;
  selectedLeague='';
  chosenMatch='';
  liveFilter=sp.isElecSport?'all':'real';
  updateNavActive();
  render();
  triggerSwapAnim();
  let hasAuth=!!($('#token').value.trim()&&$('#cuid').value.trim())&&!authExpired;
  if(hasAuth){
    let staleLive=!boardSyncAt[sportId+':live']||(Date.now()-boardSyncAt[sportId+':live']>90000);
    let staleToday=!boardSyncAt[sportId+':today']||(Date.now()-boardSyncAt[sportId+':today']>90000);
    if(marketBoard==='early'){
      if(!boardSyncAt[sportId+':early']||(Date.now()-boardSyncAt[sportId+':early']>120000))syncBoard('early',sportId);
    }else{
      if(staleLive)syncBoard('live',sportId);
      if(staleToday)syncBoard('today',sportId);
    }
  }
}
function stopAuto(){clearInterval(timer);timer=null;render()}
async function toggleAuto(){
  if(timer){stopAuto();return}
  if(await syncBoard(marketBoard,activeSport)){timer=setInterval(sync,20000);render()}
}
function toggleHideElec(){
  hideElec=!hideElec;
  try{localStorage.betHideElec=hideElec?'1':'0'}catch{}
  if(hideElec&&liveFilter==='elec')liveFilter='real';
  if(hideElec&&!getSport().isElecSport&&matches.get(chosenMatch)?.isElec)chosenMatch='';
  selectedLeague='';
  if(typeof showToast==='function'){
    showToast(hideElec?'已隐藏电子赛事盘口':'已恢复显示电子赛事盘口',hideElec?'真实足球/篮球列表中将自动屏蔽 EAFC / NBA 2K 虚拟赛事':'已恢复显示混合列表中的电子赛事',hideElec?'🛡':'🎮',{duration:2800});
  }
  render();
}
function setMarketBoard(board){
  marketBoard=board;
  workspace='live';
  onlyFav=false;
  selectedLeague='';
  let sp=getSport();
  if(!sp.isElecSport&&board!=='live'&&liveFilter==='elec')liveFilter='real';
  updateNavActive();
  render();
  triggerSwapAnim();
  let bKey=activeSport+':'+board;
  let stale=!boardSyncAt[bKey]||(Date.now()-boardSyncAt[bKey]>90000);
  if(stale&&!authExpired&&$('#token').value.trim()&&$('#cuid').value.trim()){
    syncBoard(board,activeSport);
  }
}

// ================================================================
// 3. Parlay (智能打串) Engine — Multi-leg & M串N Combinatorics
// ================================================================
function legKey(matchKey,mkt,pick){return matchKey+'|'+mkt+'|'+pick}
function isLegPicked(matchKey,mkt,pick){
  return parlayLegs.some(l=>l.matchKey===matchKey&&l.mkt===mkt&&l.pick===pick);
}
function toggleParlayLeg(matchKey,mkt,pick,odd,label,silent=false){
  let m=matches.get(matchKey);
  if(!m||!odd)return;
  let existIdx=parlayLegs.findIndex(l=>l.matchKey===matchKey&&l.mkt===mkt&&l.pick===pick);
  if(existIdx>=0&&!silent){
    parlayLegs.splice(existIdx,1);
    saveParlayState();
    render();
    return;
  }
  let sameMatchIdx=parlayLegs.findIndex(l=>l.matchKey===matchKey);
  let ana=analyzeMatch(m,matchKey);
  let fairProb=null;
  if(mkt==='h2h'&&ana.h2hInfo){
    let pr=ana.h2hInfo.probs;
    fairProb=pick==='主胜'?pr[0]/100:(pick==='平局'?(pr.length===3?pr[1]/100:0.5):pr[pr.length-1]/100);
  }else if(mkt==='ah'&&m.ah){
    let s=1/m.ah.home+1/m.ah.away;
    fairProb=(1/odd)/s;
  }else if(mkt==='ou'&&m.ou){
    let s=1/m.ou.over+1/m.ou.under;
    fairProb=(1/odd)/s;
  }else{
    fairProb=Math.min(0.92,(1/odd)*0.94);
  }
  let leg={
    matchKey,mid:m.mid||'',league:m.league||'',home:m.home,away:m.away,
    isLive:!!m.isLive,stage:m.stage||m.ko?.label||'',
    mkt,pick,label:label||pick,odd:Number(odd),
    fairProb:Number((fairProb||0.5).toFixed(4)),
    retRate:ana.h2hInfo?ana.h2hInfo.ret/100:0.945
  };
  if(sameMatchIdx>=0){
    parlayLegs[sameMatchIdx]=leg;
    if(!silent&&typeof showToast==='function')showToast('已更新串关选项',m.home+' vs '+m.away+' → '+leg.label+' @'+leg.odd.toFixed(2),'🎟',{duration:2200});
  }else{
    if(parlayLegs.length>=8){
      if(!silent&&typeof showToast==='function')showToast('单张串关上限 8 场','请先移除一关再添加，或分单投注控制风险','⚠',{gold:true,duration:3000});
      return;
    }
    parlayLegs.push(leg);
    if(!silent&&typeof showToast==='function')showToast('已加入串关单 ('+parlayLegs.length+'场)',m.home+' vs '+m.away+' · '+leg.label+' @'+leg.odd.toFixed(2),'🎟',{duration:2400});
  }
  if(!silent){saveParlayState();render()}
}
function removeParlayLeg(matchKey){
  parlayLegs=parlayLegs.filter(l=>l.matchKey!==matchKey);
  saveParlayState();
  render();
}
function clearParlay(){
  parlayLegs=[];
  saveParlayState();
  render();
}
function refreshParlayOdds(){
  let changed=false;
  for(let leg of parlayLegs){
    let m=matches.get(leg.matchKey);
    if(!m)continue;
    leg.stage=m.stage||m.ko?.label||leg.stage;
    leg.isLive=!!m.isLive;
    let newOdd=null;
    if(leg.mkt==='h2h'&&m.prices){
      newOdd=leg.pick==='主胜'?m.prices[0]:leg.pick==='平局'?(m.prices.length===3?m.prices[1]:null):m.prices[m.prices.length-1];
    }else if(leg.mkt==='ah'&&m.ah){
      newOdd=leg.pick.startsWith('主')?m.ah.home:m.ah.away;
    }else if(leg.mkt==='ou'&&m.ou){
      newOdd=leg.pick.startsWith('大')?m.ou.over:m.ou.under;
    }
    if(newOdd&&newOdd!==leg.odd){leg.odd=newOdd;changed=true}
  }
  if(changed)saveParlayState();
}

function getCombinations(arr,k){
  let res=[];
  function bt(start,cur){
    if(cur.length===k){res.push([...cur]);return}
    for(let i=start;i<arr.length;i++){cur.push(arr[i]);bt(i+1,cur);cur.pop()}
  }
  bt(0,[]);
  return res;
}
function getParlayModes(n){
  if(n<2)return [];
  let list=[{id:n+'x1',label:n+'串1',ks:[n]}];
  if(n===3){
    list.push({id:'3x3',label:'3串3 (容错1场)',ks:[2]});
    list.push({id:'3x4',label:'3串4 (2串+3串)',ks:[2,3]});
  }else if(n===4){
    list.push({id:'4x4',label:'4串4 (容错1场)',ks:[3]});
    list.push({id:'4x5',label:'4串5 (3串+4串)',ks:[3,4]});
    list.push({id:'4x11',label:'4串11 (2/3/4串)',ks:[2,3,4]});
  }else if(n===5){
    list.push({id:'5x5',label:'5串5 (容错1场)',ks:[4]});
    list.push({id:'5x6',label:'5串6 (4串+5串)',ks:[4,5]});
    list.push({id:'5x16',label:'5串16 (3/4/5串)',ks:[3,4,5]});
  }else if(n>=6){
    list.push({id:n+'x'+n,label:n+'串'+n+' (容错1场)',ks:[n-1]});
    list.push({id:n+'x'+(n+1),label:n+'串'+(n+1),ks:[n-1,n]});
  }
  return list;
}
function calcParlayMath(){
  let n=parlayLegs.length;
  if(!n)return null;
  let modes=getParlayModes(n);
  let mode=modes.find(m=>m.id===parlayComboId)||modes[0]||{id:'1x1',label:'单关',ks:[1]};
  let combos=[];
  for(let k of mode.ks){
    for(let c of getCombinations(parlayLegs,k)){
      let odd=c.reduce((p,x)=>p*x.odd,1);
      combos.push({k,odd,legs:c});
    }
  }
  let perBet=Math.max(1,Number(parlayStake)||100);
  let totalBets=combos.length;
  let totalStake=perBet*totalBets;
  let maxReturn=combos.reduce((s,c)=>s+perBet*c.odd,0);
  let n1Odd=parlayLegs.reduce((p,x)=>p*x.odd,1);
  let fairWinProb=parlayLegs.reduce((p,x)=>p*(x.fairProb||0.5),1);
  let compoundRet=parlayLegs.reduce((p,x)=>p*(x.retRate||0.945),1);
  let vigDrag=(1-compoundRet)*100;
  // Quarter-Kelly heuristic reference (assuming modest 3% model edge if user believes pick has edge)
  let b=n1Odd-1, p=Math.min(0.95,fairWinProb*1.03);
  let rawKelly=b>0?((b*p-(1-p))/b):0;
  let qKelly=Math.max(0,Math.min(10,rawKelly*25));
  return {
    n,modes,mode,totalBets,perBet,totalStake,
    maxReturn:Number(maxReturn.toFixed(2)),
    maxProfit:Number((maxReturn-totalStake).toFixed(2)),
    n1Odd:Number(n1Odd.toFixed(2)),
    fairWinPct:Number((fairWinProb*100).toFixed(1)),
    vigDragPct:Number(vigDrag.toFixed(1)),
    qKellyPct:Number(qKelly.toFixed(2))
  };
}

// ================================================================
// 4. Deterministic Club Shields & Concept-Art Charts
// ================================================================
function findKnownClubLogo(teamName){
  if(!teamName)return '';
  try{
    if(typeof dqdMatchesData==='object'&&dqdMatchesData?.list){
      for(let m of dqdMatchesData.list){
        if(teamNameMatch(m.team_A_name,teamName)&&m.team_A_logo)return m.team_A_logo;
        if(teamNameMatch(m.team_B_name,teamName)&&m.team_B_logo)return m.team_B_logo;
      }
    }
    if(typeof dqdLeagueCache==='object'&&dqdLeagueCache instanceof Map){
      for(let v of dqdLeagueCache.values()){
        let rows=v?.content?.rounds?.[0]?.content?.data||v?.content?.data||[];
        for(let r of rows){
          if(teamNameMatch(r.team_name,teamName)&&r.team_logo)return r.team_logo;
        }
      }
    }
  }catch{}
  return '';
}
function buildShieldSvg(name,idxSeed=0){
  let h=idxSeed*97;
  for(let i=0;i<name.length;i++)h=((h<<5)-h+name.charCodeAt(i))|0;
  h=Math.abs(h);
  const palettes=[
    ['#dc2626','#ffffff','#1d4ed8'],
    ['#f59e0b','#111827','#fbbf24'],
    ['#059669','#ffffff','#064e3b'],
    ['#2563eb','#ffffff','#0f172a'],
    ['#7c3aed','#f8fafc','#312e81'],
    ['#e11d48','#111827','#fda4af'],
    ['#0ea5e9','#ffffff','#0c4a6e'],
    ['#ea580c','#111827','#fed7aa']
  ];
  let [c1,c2,c3]=palettes[h%palettes.length];
  let pat=h%3;
  let clipId='sh_'+(h%99999)+'_'+idxSeed;
  let inner='';
  if(pat===0){
    inner='<rect x="0" y="0" width="22" height="100" fill="'+c1+'"/><rect x="22" y="0" width="18" height="100" fill="'+c2+'"/><rect x="40" y="0" width="20" height="100" fill="'+c3+'"/><rect x="60" y="0" width="18" height="100" fill="'+c2+'"/><rect x="78" y="0" width="22" height="100" fill="'+c1+'"/>';
  }else if(pat===1){
    inner='<rect x="0" y="0" width="100" height="100" fill="'+c2+'"/><rect x="14" y="0" width="16" height="100" fill="'+c1+'"/><rect x="42" y="0" width="16" height="100" fill="'+c1+'"/><rect x="70" y="0" width="16" height="100" fill="'+c1+'"/>';
  }else{
    inner='<rect x="0" y="0" width="100" height="100" fill="'+c1+'"/><polygon points="0,0 100,0 100,45 50,74 0,45" fill="'+c3+'"/><path d="M50 22 L62 48 L50 62 L38 48 Z" fill="'+c2+'" opacity=".92"/>';
  }
  return '<svg viewBox="0 0 100 112" xmlns="http://www.w3.org/2000/svg">'
    +'<defs><clipPath id="'+clipId+'"><path d="M50 6 L90 20 V56 C90 83 72 99 50 107 C28 99 10 83 10 56 V20 Z"/></clipPath></defs>'
    +'<g clip-path="url(#'+clipId+')">'+inner+'</g>'
    +'<path d="M50 6 L90 20 V56 C90 83 72 99 50 107 C28 99 10 83 10 56 V20 Z" fill="none" stroke="rgba(255,255,255,.88)" stroke-width="5"/>'
    +'<path d="M50 11 L85 23 V55 C85 79 69 93 50 101 C31 93 15 79 15 55 V23 Z" fill="none" stroke="rgba(0,0,0,.35)" stroke-width="2"/>'
    +'</svg>';
}
function fallbackBetCrest(img,teamName,seed){
  if(img&&img.parentElement)img.parentElement.innerHTML=buildShieldSvg(teamName,seed);
}
function renderBetCrest(teamName,seed){
  let logo=findKnownClubLogo(teamName);
  if(logo){
    return '<div class="hs-crest"><img src="'+esc(logo)+'" alt="" onerror="fallbackBetCrest(this,\''+qEsc(teamName)+'\','+seed+')"></div>';
  }
  return '<div class="hs-crest">'+buildShieldSvg(teamName,seed)+'</div>';
}

function buildBentoTrendSvg(a,hist,tab){
  let pts=hist&&hist.length?hist:[{at:a.at?.slice(0,5)||now().slice(0,5),mins:a.mins,h2h:a.prices,ah:a.ah,ou:a.ou}];
  if(pts.length===1){
    let p0=pts[0];
    pts=[{...p0,at:'开盘',mins:a.mins!=null?Math.max(0,a.mins-15):null},p0];
  }
  let is2Way=a.prices&&a.prices.length===2;
  let series=tab==='h2h'
    ?(is2Way
      ?[{id:'h',name:'主胜',color:'#14e095',pts:pts.map(h=>h.h2h?.[0]??null)},{id:'a',name:'客胜',color:'#a78bfa',pts:pts.map(h=>h.h2h?.[1]??null)}]
      :[{id:'h',name:'主胜',color:'#14e095',pts:pts.map(h=>h.h2h?.[0]??null)},{id:'d',name:'平局',color:'#f59e0b',pts:pts.map(h=>h.h2h?.[1]??null)},{id:'a',name:'客胜',color:'#a78bfa',pts:pts.map(h=>h.h2h?.[2]??null)}])
    :tab==='ah'
      ?[{id:'h',name:'主水',color:'#14e095',pts:pts.map(h=>h.ah?.home??null)},{id:'a',name:'客水',color:'#38bdf8',pts:pts.map(h=>h.ah?.away??null)}]
      :[{id:'o',name:'大球',color:'#f59e0b',pts:pts.map(h=>h.ou?.over??null)},{id:'u',name:'小球',color:'#14e095',pts:pts.map(h=>h.ou?.under??null)}];
  let vals=series.flatMap(s=>s.pts).filter(v=>v!==null);
  if(!vals.length)return {svgHtml:'<div class="muted" style="flex:1;display:grid;place-items:center">该维度暂无赔率报价</div>',legendHtml:''};
  let min=Math.min(...vals), max=Math.max(...vals);
  let span=Math.max(0.4,max-min);
  let yMin=Math.max(1.0,Math.floor((min-span*0.18)*2)/2);
  let yMax=Math.ceil((max+span*0.18)*2)/2;
  if(yMax-yMin<0.5)yMax=yMin+1.0;

  const W=460,H=134,padL=36,padR=48,padT=10,padB=18;
  const plotW=W-padL-padR, plotH=H-padT-padB, bottomY=padT+plotH;
  const uid='cg_'+Math.random().toString(36).slice(2,7)+'_';
  let defs='<defs>'+series.map(s=>'<linearGradient id="'+uid+s.id+'" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="'+s.color+'" stop-opacity="0.24"/><stop offset="100%" stop-color="'+s.color+'" stop-opacity="0.01"/></linearGradient>').join('')+'</defs>';

  let grids='';
  for(let g=0;g<=4;g++){
    let y=padT+(g/4)*plotH;
    let val=(yMax-(g/4)*(yMax-yMin)).toFixed(2);
    grids+='<line x1="'+padL+'" y1="'+y.toFixed(1)+'" x2="'+(W-padR)+'" y2="'+y.toFixed(1)+'" stroke="rgba(255,255,255,.065)" stroke-dasharray="2,3"/>';
    grids+='<text x="'+(padL-6)+'" y="'+(y+3.5).toFixed(1)+'" fill="#64748b" font-size="9.5" text-anchor="end" font-family="Barlow Condensed,sans-serif">'+val+'</text>';
  }
  let xTicks='';
  let tickIdxs=[0,Math.floor((pts.length-1)/2),pts.length-1];
  for(let idx of [...new Set(tickIdxs)]){
    let x=padL+(idx/Math.max(1,pts.length-1))*plotW;
    let lbl=pts[idx].mins!=null?(pts[idx].mins+"'"):(pts[idx].at||'');
    xTicks+='<text x="'+x.toFixed(1)+'" y="'+(H-3)+'" fill="#64748b" font-size="9.5" text-anchor="middle">'+esc(lbl)+'</text>';
  }
  // Stepped paths + vertical area fills + pulsing terminal halos (Concept Art v2!)
  let areas='', lines='', dots='';
  for(let s of series){
    let coords=s.pts.map((v,i)=>v===null?null:[padL+(i/Math.max(1,pts.length-1))*plotW, padT+((yMax-v)/(yMax-yMin))*plotH, v]).filter(Boolean);
    if(coords.length<2)continue;
    let d='M'+coords[0][0].toFixed(1)+','+coords[0][1].toFixed(1);
    for(let i=1;i<coords.length;i++){
      d+=' L'+coords[i][0].toFixed(1)+','+coords[i-1][1].toFixed(1)+' L'+coords[i][0].toFixed(1)+','+coords[i][1].toFixed(1);
    }
    let first=coords[0], last=coords[coords.length-1];
    let areaD=d+' L'+last[0].toFixed(1)+','+bottomY.toFixed(1)+' L'+first[0].toFixed(1)+','+bottomY.toFixed(1)+' Z';
    areas+='<path class="chart-area" d="'+areaD+'" fill="url(#'+uid+s.id+')"/>';
    lines+='<path class="chart-line" d="'+d+'" fill="none" stroke="'+s.color+'" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/>';
    dots+='<circle class="chart-dot-halo" cx="'+last[0].toFixed(1)+'" cy="'+last[1].toFixed(1)+'" r="6.5" fill="'+s.color+'"/>'
      +'<circle cx="'+last[0].toFixed(1)+'" cy="'+last[1].toFixed(1)+'" r="3.4" fill="'+s.color+'" stroke="#0b0f17" stroke-width="1.5"/>'
      +'<text x="'+(last[0]+8).toFixed(1)+'" y="'+(last[1]+4).toFixed(1)+'" fill="'+s.color+'" font-size="12.5" font-weight="800" font-family="Barlow Condensed,sans-serif">'+last[2].toFixed(2)+'</text>';
  }

  let legendHtml=series.map(s=>{
    let v=[...s.pts].reverse().find(x=>x!==null);
    return '<span><i style="background:'+s.color+'"></i>'+s.name+' <b style="color:'+s.color+'">'+(v!==undefined?v.toFixed(2):'—')+'</b></span>';
  }).join('');

  return {
    svgHtml:'<svg class="bento-svg" viewBox="0 0 '+W+' '+H+'" preserveAspectRatio="none">'+defs+grids+xTicks+areas+lines+dots+'</svg>',
    legendHtml
  };
}

// ================================================================
// 5. Navigation, Multi-Sport Filtering & Concept-Art v2 Renderers
// ================================================================
function renderSportNav(){
  let box=$('#sportNav');
  if(!box)return;
  let shown=showMoreSports?SPORT_CATALOG:SPORT_CATALOG.filter(s=>s.primary||s.id===activeSport);
  box.innerHTML=shown.map(s=>'<button class="sport-btn '+(activeSport===s.id?'on':'')+'" onclick="setActiveSport(\''+s.id+'\')" title="切换至 '+esc(s.name)+' 盘口"><span class="sp-ico">'+s.ico+'</span><span class="sp-nm">'+esc(s.name)+'</span></button>').join('');
  let mb=$('#sportMoreBtn');
  if(mb)mb.textContent=showMoreSports?'收起 ▴':'更多 ▾';
}

function getBoardMatches(board=marketBoard,sportId=activeSport){
  let sp=getSport(sportId);
  let tag=sportId+':'+board;
  let out=[];
  for(let [key,m] of matches.entries()){
    if((m.sportId||'football')!==sportId)continue;
    if(!sp.isElecSport&&hideElec&&m.isElec)continue;
    if(board==='live'){
      if(m.boards?.has(tag)||(m.isLive&&!m.isPre))out.push([key,m]);
    }else if(board==='today'){
      if(m.boards?.has(tag)&&m.isPre)out.push([key,m]);
    }else if(board==='early'){
      if(m.boards?.has(tag)&&m.isPre)out.push([key,m]);
    }
  }
  if(board!=='live'){
    out.sort((a,b)=>(a[1].mgt||9e15)-(b[1].mgt||9e15));
  }
  return out;
}

function updateNavActive(){
  $('#navLive')?.classList.toggle('on',workspace==='live'&&marketBoard==='live'&&!onlyFav);
  $('#navToday')?.classList.toggle('on',workspace==='live'&&marketBoard==='today'&&!onlyFav);
  $('#navEarly')?.classList.toggle('on',workspace==='live'&&marketBoard==='early'&&!onlyFav);
  $('#navParlay')?.classList.toggle('on',workspace==='parlay');
  $('#navLedger')?.classList.toggle('on',workspace==='ledger');
  $('#navAna')?.classList.toggle('on',workspace==='ana');
  $('#navDqdOdds')?.classList.toggle('on',workspace==='dqd_odds');
  $('#navDqd')?.classList.toggle('on',workspace==='dqd');
  $('#navFav')?.classList.toggle('on',workspace==='live'&&onlyFav);
  $('#hubNavHome')?.classList.toggle('on',dqdTab==='home');
  $('#hubNavMatches')?.classList.toggle('on',dqdTab==='matches');
  $('#hubNavStandings')?.classList.toggle('on',dqdTab==='directory'&&dqdLeagueTab==='standings');
  $('#hubNavNews')?.classList.toggle('on',dqdTab==='news');
  $('#hubNavDir')?.classList.toggle('on',dqdTab==='directory'&&dqdLeagueTab!=='standings');
  $('#hubNavGame')?.classList.toggle('on',dqdTab==='game');
  $('#hubNavCr7')?.classList.toggle('on',dqdTab==='cr7');
  $('#hubNavUtd')?.classList.toggle('on',dqdTab==='utd');
  $('#hubNavFav')?.classList.toggle('on',dqdTab==='fav');
  if(typeof renderHubLeagueRail==='function')renderHubLeagueRail();
}
function setWorkspace(ws){
  workspace=ws;
  if(ws==='live')onlyFav=false;
  if(ws==='ana'&&chosenMatch)fetchSelectedMarkets();
  if(ws==='dqd_odds'&&typeof DqdPro!=='undefined')DqdPro.ensureBetDqdPool();
  if(ws==='dqd'){
    if(appMode==='betting'&&(dqdTab==='home'||dqdTab==='game'||(dqdTab==='detail'&&!dqdDetailData))){
      dqdTab='matches';
    }
    if(dqdTab==='matches'&&!dqdMatchesData)loadDqdMatches();
  }
  updateNavActive();render();
}
function pickFav(){workspace='live';onlyFav=true;updateNavActive();render()}
function pickLeague(lg){selectedLeague=lg;workspace='live';updateNavActive();render()}
function switchAside(tab){
  $('#tabAi')?.classList.toggle('on',tab==='ai');
  $('#tabParlay')?.classList.toggle('on',tab==='parlay');
  $('#tabConn')?.classList.toggle('on',tab==='conn');
  $('#paneAi')?.classList.toggle('on',tab==='ai');
  $('#paneParlay')?.classList.toggle('on',tab==='parlay');
  $('#paneConn')?.classList.toggle('on',tab==='conn');
}
function updateDqdLinkBadge(text,tone=''){
  let el=$('#dqdCtxBadge');
  if(!el)return;
  el.textContent='● '+text;
  el.title=text;
  el.className='ai-link-dot'+(tone?' '+tone:'');
}
function chooseRow(key,goAna=false){
  chosenMatch=key;
  let m=matches.get(key);
  if(m?.mid)$('#mid').value=m.mid;
  linkedDqdContext='';
  updateDqdLinkBadge('基本面未关联','');
  if(goAna){workspace='ana';updateNavActive();fetchSelectedMarkets()}
  render();
}
function saveStar(){
  if(!chosenMatch)return;
  favs.has(chosenMatch)?favs.delete(chosenMatch):favs.add(chosenMatch);
  localStorage.liveFavs=JSON.stringify([...favs]);
  render();
}
function onBetLoginBtnClick(){
  let hasAuth=!!($('#token').value.trim()&&$('#cuid').value.trim());
  if(!hasAuth||authExpired){openLogin();return}
  switchAside('conn');
  if(typeof showToast==='function')showToast('开云已保持登录状态','右侧「连接」可查看账号 ID、诊断接口或切换账号','✓',{duration:2800});
}
function setLiveFilter(f){
  liveFilter=f;
  selectedLeague='';
  render();
}

function freshness(){
  put('#clock','北京 '+now());
  let tok=$('#token').value.trim(), uid=$('#cuid').value.trim();
  let hasAuth=!!(tok&&uid);
  let visibleCnt=0;
  for(let m of matches.values()){if(!hideElec||!m.isElec)visibleCnt++}
  let liveOk=visibleCnt&&lastGood&&Date.now()-lastGood<90000&&!authExpired;
  if($('#connDot'))$('#connDot').className='dot'+(authExpired?' warn':(liveOk||hasAuth?' ok':''));
  put('#state',authExpired?'会话已过期':visibleCnt?(origin==='本地导入'?'本地快照 · '+visibleCnt+'场':liveOk?'实时已连 · '+visibleCnt+'场':'已缓存 · '+visibleCnt+'场'):(hasAuth?'会话就绪':'未登录'));
  if($('#syncTag')){$('#syncTag').className='pill '+(authExpired?'hot':(hasAuth?'ok':'warn'));put('#syncTag',authExpired?'会话过期·需重登':(hasAuth?('已登录 · ID '+uid.slice(-4)):'待登录'))}
  let lbtn=$('#betLoginBtn');
  if(lbtn){
    lbtn.classList.toggle('btn-auth-ok',hasAuth&&!authExpired);
    lbtn.classList.toggle('btn-auth-warn',authExpired);
    lbtn.textContent=authExpired?'⚠ 会话过期 · 重登':(hasAuth?('✓ 已登录 · '+uid.slice(-4)):'🔐 登录开云');
    lbtn.title=authExpired?(lastAuthErr||'登录态失效，点击重新登录'):(hasAuth?('已登录开云账号 '+uid+'，点击查看连接面板或切换账号'):'打开开云登录窗口并自动同步');
  }
  let cbtn=$('#connLoginBtn'), sbtn=$('#connSwitchBtn');
  if(cbtn)cbtn.textContent=authExpired?'⚠ 重新登录刷新会话':(hasAuth?'↻ 刷新开云会话':'🔐 打开登录窗口');
  if(sbtn)sbtn.style.display=(hasAuth&&!authExpired)?'':'none';
  let rh=$('#railHealthBtn'), rhd=$('#railHealthDot'), rht=$('#railHealthTxt');
  if(rh&&rhd&&rht){
    rh.classList.toggle('warn',authExpired||!hasAuth);
    rhd.className='dot'+(authExpired||!hasAuth?' warn':' ok');
    rht.textContent=authExpired?'会话已过期':(hasAuth?(visibleCnt?'数据正常':'已登录·待刷新'):'待登录开云');
  }
}

function renderLeagues(boardEntries){
  let sp=getSport(), counts=new Map(), filteredTotal=0;
  for(let [k,m] of boardEntries){
    if(onlyFav&&!favs.has(k))continue;
    if(!sp.isElecSport&&liveFilter==='real'&&m.isElec)continue;
    if(!sp.isElecSport&&liveFilter==='elec'&&!m.isElec)continue;
    if(liveFilter==='alert'&&!analyzeMatch(m,k).signals.length)continue;
    filteredTotal++;
    let lg=m.league||'其他联赛';
    counts.set(lg,(counts.get(lg)||0)+1);
  }
  if(selectedLeague&&!counts.has(selectedLeague))selectedLeague='';
  let sorted=[...counts.entries()].sort((a,b)=>b[1]-a[1]).slice(0,25);
  const dotColors=['#14e095','#38bdf8','#f59e0b','#a78bfa','#fb7185','#2dd4bf'];
  put('#leagueNav','<button class="'+(selectedLeague===''?'on':'')+'" onclick="pickLeague(\'\')"><span class="rail-ico">🌐</span><span class="lg-name">全部联赛</span><span class="cnt">'+filteredTotal+'</span></button>'+sorted.map(([lg,c],idx)=>'<button class="'+(selectedLeague===lg?'on':'')+'" onclick="pickLeague(\''+qEsc(lg)+'\')"><i class="lg-dot" style="background:'+dotColors[idx%dotColors.length]+'"></i><span class="lg-name">'+esc(lg)+'</span><span class="cnt">'+c+'</span></button>').join(''));
}

function renderHero(a){
  let hero=$('#hero');
  if(!hero)return;
  let hasAuth=!!($('#token').value.trim()&&$('#cuid').value.trim())&&!authExpired;
  if(workspace==='parlay'){
    hero.classList.add('compact');
    let math=calcParlayMath();
    put('#hero','<div class="hs-empty"><div><div class="row" style="margin-bottom:4px"><span class="pill ai">🎟 智能打串工作台</span><span class="pill ok">支持滚球 + 今日未开 + 早盘混串</span></div><div style="font-size:17px;font-weight:700;color:#fff">已选 '+parlayLegs.length+' 场串关'+(math?' · '+math.mode.label+' 最高综合赔率 <span class="mint">'+math.n1Odd+'</span>':' · 点击任意赛事赔率格即可加入串关单')+'</div></div><div class="row"><button class="btn-ai" onclick="aiRecommendParlay(\'balanced\')">✦ DeepSeek 智能荐串</button><button class="btn-ghost" onclick="setWorkspace(\'live\')">← 去选比赛</button></div></div>');
    return;
  }
  hero.classList.remove('compact');
  if(!a){
    put('#hero','<div class="hs-empty"><div><div class="row" style="margin-bottom:6px"><span class="pill ok">赌你妈 PRO</span><span class="muted">滚球实盘 + 今日/早盘未开赛 + 智能打串 + DeepSeek AI</span></div><div style="font-family:var(--font-display);font-size:24px;color:#fff;letter-spacing:.8px">实时盘口与赛前量化工作台</div></div><div class="row">'+(hasAuth?'<button class="btn" onclick="sync()">↻ 刷新当前盘口</button><button class="btn-ghost" onclick="setMarketBoard(\'today\')">📅 看今日未开赛</button>':'<button class="btn" onclick="openLogin()">🔐 登录开云同步盘口</button>')+'</div></div>');
    return;
  }
  let sp=getSport();
  let isPre=!!a.isPre;
  let stageText=isPre?((a.ko?.label||'未开赛')+' · 未开赛'):(a.stage||'滚球中');
  let scoreHtml='';
  if(isPre){
    scoreHtml=(a.ko?.hm
      ?('<div class="hs-pre-stack">'+renderArtVs('xs','bet')+'<div class="hs-score pre">'+esc(a.ko.hm)+'</div></div>')
      :renderArtVs('sm','bet'));
  }else{
    let scParts=(a.score||'0 : 0').split(':');
    scoreHtml=scParts.length===2
      ?('<div class="hs-score"><span>'+esc(scParts[0].trim())+'</span><span class="hs-colon">:</span><span>'+esc(scParts[1].trim())+'</span></div>')
      :('<div class="hs-score">'+esc(a.score||'0 : 0')+'</div>');
  }
  MatchView.stage(hero,chosenMatch,
    '<div style="display:contents">'+
    '<div class="hs-top">'
      +'<span class="pill" style="font-size:10.5px;padding:1px 7px">'+sp.ico+' '+esc(sp.name)+'</span>'
      +'<span>'+esc(a.league||sp.name)+'</span>'
      +(a.isElec?'<span class="pill warn">电子</span>':'')
      +(a.cosBetBuilder?'<span class="pill ai">同场串</span>':'')
      +'<div class="hs-top-right">'
        +'<button class="hs-ico-btn" onclick="setWorkspace(\'ana\')" title="查看 100+ 深度盘口">📊</button>'
        +'<button class="hs-ico-btn" onclick="setSearchMode(\'dqd\');runGlobalSearch(\''+qEsc(a.home)+'\')" title="懂球帝搜索主队">🌐</button>'
        +'<button class="hs-ico-btn '+(favs.has(chosenMatch)?'on':'')+'" onclick="saveStar()" title="'+(favs.has(chosenMatch)?'取消关注':'加入关注')+'">'+(favs.has(chosenMatch)?'★':'☆')+'</button>'
      +'</div>'
    +'</div>'
    +'<div class="hs-grid">'
      +'<div class="hs-team">'+renderBetCrest(a.home,1)+'<div class="hs-tname" title="'+esc(a.home)+'">'+esc(a.home)+'</div></div>'
      +'<div class="hs-center">'
        +scoreHtml
        +'<div class="hs-stage '+(isPre?'pre':'')+'">'+(isPre?'<i class="dot" style="width:6px;height:6px;background:#38bdf8"></i>':'<i class="live-beacon"></i>')+esc(stageText)+'</div>'
      +'</div>'
      +'<div class="hs-team away">'+renderBetCrest(a.away,2)+'<div class="hs-tname" title="'+esc(a.away)+'">'+esc(a.away)+'</div></div>'
    +'</div></div>', ''
  );
}

function renderBento(a){
  let box=$('#betBento');
  if(!box)return;
  if(workspace!=='live'||!a){
    box.classList.add('hidden');
    return;
  }
  box.classList.remove('hidden');
  let ana=analyzeMatch(a,chosenMatch);
  let hist=oddsHistory.get(chosenMatch)||[];
  let trend=buildBentoTrendSvg(a,hist,chartTab);
  let chartTitle=chartTab==='h2h'?'独赢赔率走势':chartTab==='ah'?'让球水位走势':'大小球水位走势';
  let devigHtml='';
  if(ana.h2hInfo){
    let p=ana.h2hInfo.probs;
    if(ana.h2hInfo.is3){
      devigHtml='<div class="devig-row"><span>去水概率</span><div class="devig-bar"><i style="width:'+p[0]+'%;background:#14e095"></i><i style="width:'+p[1]+'%;background:#f59e0b"></i><i style="width:'+p[2]+'%;background:#a78bfa"></i></div><div class="devig-vals"><span>主 '+p[0]+'%</span><span>平 '+p[1]+'%</span><span>客 '+p[2]+'%</span></div></div>';
    }else{
      devigHtml='<div class="devig-row"><span>去水概率</span><div class="devig-bar"><i style="width:'+p[0]+'%;background:#14e095"></i><i style="width:'+p[1]+'%;background:#a78bfa"></i></div><div class="devig-vals"><span>主 '+p[0]+'%</span><span>客 '+p[1]+'%</span></div></div>';
    }
  }else{
    devigHtml='<div class="devig-row"><span>返还率参考</span><span class="muted">该场暂未开出标准独赢盘口</span></div>';
  }
  let leftCard='<div class="bento-card">'
    +'<div class="bento-head"><div class="bento-title">'+chartTitle+' <small class="muted" style="font-weight:400">'+(hist.length>1?('实时 '+hist.length+' 采样'):'实时走势')+'</small></div></div>'
    +'<div class="bento-subrow">'
      +'<div class="bento-pill-tabs"><button class="'+(chartTab==='h2h'?'on':'')+'" onclick="chartTab=\'h2h\';render()">独赢</button><button class="'+(chartTab==='ah'?'on':'')+'" onclick="chartTab=\'ah\';render()">让球</button><button class="'+(chartTab==='ou'?'on':'')+'" onclick="chartTab=\'ou\';render()">大小</button></div>'
      +'<div class="bento-legend">'+trend.legendHtml+'</div>'
    +'</div>'
    +trend.svgHtml
    +devigHtml
  +'</div>';

  // Right card: Animated Mirrored Live Tech Stats (Football / Basketball) OR Pre-Match Quant Model
  let rightCard='';
  let isBball=(a.sportId==='basketball'||a.sportId==='ebasket');
  let hasFbStats=!a.isPre&&!isBball&&(a.stats?.poss||a.stats?.shots||a.stats?.danger||a.stats?.corners||a.stats?.yellow||a.stats?.red);
  let hasBbStats=!a.isPre&&isBball&&(a.stats?.threePt||a.stats?.twoPt||a.stats?.ft||a.stats?.fouls||a.stats?.timeouts);
  const sRow=(lbl,pairStr,idx,isPct=false)=>{
    let p=parsePair(pairStr)||[0,0];
    let tot=(p[0]+p[1])||1;
    let lp=Math.round((p[0]/tot)*100), rp=Math.round((p[1]/tot)*100);
    if(p[0]===0&&p[1]===0){lp=0;rp=0}
    return '<div class="st-row" style="--si:'+idx+'"><div class="st-top"><b>'+p[0]+(isPct?'%':'')+'</b><span>'+lbl+'</span><b>'+p[1]+(isPct?'%':'')+'</b></div><div class="st-bars"><div class="st-track left"><i style="width:'+lp+'%"></i></div><div class="st-track right"><i style="width:'+rp+'%"></i></div></div></div>';
  };
  if(hasFbStats){
    let rows=[];
    if(a.stats.poss)rows.push(['控球率',a.stats.poss,true]);
    rows.push(['射正',a.stats.shots,false],['危险进攻',a.stats.danger,false],['角球',a.stats.corners,false],['黄牌',a.stats.yellow,false],['红牌',a.stats.red,false]);
    rightCard='<div class="bento-card">'
      +'<div class="bento-head"><div class="bento-title">实时技术统计</div><div class="bento-legend"><span><i style="background:#14e095"></i>主队</span><span><i style="background:#38bdf8"></i>客队</span></div></div>'
      +'<div class="stat-list">'+rows.slice(0,5).map(([l,v,pct],i)=>sRow(l,v,i,pct)).join('')+'</div>'
    +'</div>';
  }else if(hasBbStats){
    let rows=[['三分命中',a.stats.threePt,false],['两分命中',a.stats.twoPt,false],['罚球命中',a.stats.ft,false],['犯规次数',a.stats.fouls,false],['暂停次数',a.stats.timeouts,false]];
    rightCard='<div class="bento-card">'
      +'<div class="bento-head"><div class="bento-title">篮球实时统计</div><div class="bento-legend"><span><i style="background:#14e095"></i>主队</span><span><i style="background:#38bdf8"></i>客队</span></div></div>'
      +'<div class="stat-list">'+rows.map(([l,v,pct],i)=>sRow(l,v,i,pct)).join('')+'</div>'
    +'</div>';
  }else{
    let ea=ana.eaCompare, po=ana.poisson;
    rightCard='<div class="bento-card">'
      +'<div class="bento-head"><div class="bento-title">'+(a.isPre?'赛前盘面量化模型':'盘面量化概览')+'</div><span class="pill '+(ea?ea.tone:'info')+'">'+(ea?esc(ea.verdict):'数据就绪')+'</span></div>'
      +'<div class="pre-quant-grid">'
        +'<div class="pq-box"><span class="pq-lbl">欧亚理论转换 (主让)</span><div class="pq-val">'+(ea?(ea.theory+' vs '+ea.actual):'—')+'</div><span class="pq-sub">'+(ea?('欧赔理论 '+ea.theory+' / 开云 '+ea.actual):'该球种或盘口暂无欧亚对照')+'</span></div>'
        +'<div class="pq-box"><span class="pq-lbl">泊松预期进球 (λ主 / λ客)</span><div class="pq-val" style="color:#14e095">'+(po?(po.lamH+' : '+po.lamA):'—')+'</div><span class="pq-sub">'+(po?('总球 '+po.lamTot+' · 双方进球 '+po.btts+'%'):'足球标准大小球可用')+'</span></div>'
        +'<div class="pq-box"><span class="pq-lbl">最可能比分模型</span><div class="pq-val" style="font-size:16px">'+(po?esc(po.topScores.join(' · ')):'—')+'</div><span class="pq-sub">基于大小球与去水胜率拟合</span></div>'
        +'<div class="pq-box"><span class="pq-lbl">盘口深度与返还率</span><div class="pq-val">'+(ana.h2hInfo?(ana.h2hInfo.ret+'%'):'—')+'</div><span class="pq-sub">已开放 '+(a.mc||a.markets?.length||0)+' 项玩法 · 点击赔率即打串</span></div>'
      +'</div>'
    +'</div>';
  }
  put('#betBento',leftCard+rightCard);
}

function renderLiveWorkspace(entries,boardEntries){
  let sp=getSport();
  let allArr=boardEntries.map(([key,m])=>({key,m,ana:analyzeMatch(m,key)}));
  let realCnt=allArr.filter(x=>!x.m.isElec).length;
  let elecCnt=allArr.length-realCnt;
  let sigCnt=allArr.filter(x=>x.ana.signals.length>0).length;
  let qVal=searchMode==='odds'?$('#q').value.trim():'';
  let boardTitle=onlyFav?'我的关注赛事':(sp.ico+' '+sp.name+' · '+BOARD_LABEL[marketBoard]);
  let isSyncing=busy.has('list:'+sp.id+':'+(BOARD_TYPE[marketBoard]||1));

  put('#wsBar',
    '<span class="ws-title">'+boardTitle+'</span>'
    +'<div class="bet-tabs">'
      +(sp.isElecSport
        ?('<button class="'+(liveFilter!=='alert'?'on':'')+'" onclick="setLiveFilter(\'all\')">全部'+esc(sp.name)+' '+allArr.length+'</button>')
        :('<button class="'+(liveFilter==='real'?'on':'')+'" onclick="setLiveFilter(\'real\')">真实'+esc(sp.name)+' '+realCnt+'</button>'
          +(!hideElec&&elecCnt>0&&marketBoard!=='early'?('<button class="'+(liveFilter==='elec'?'on':'')+'" onclick="setLiveFilter(\'elec\')">电子 '+elecCnt+'</button><button class="'+(liveFilter==='all'?'on':'')+'" onclick="setLiveFilter(\'all\')">全部 '+allArr.length+'</button>'):'')))
      +'<button class="'+(liveFilter==='alert'?'on':'')+'" onclick="setLiveFilter(\'alert\')">异动 '+sigCnt+'</button>'
    +'</div>'
    +(selectedLeague?'<span class="pill info">'+esc(selectedLeague)+' <b style="cursor:pointer" onclick="pickLeague(\'\')">×</b></span>':'')
    +(qVal?'<span class="pill warn">搜索: '+esc(qVal)+' <b style="cursor:pointer" onclick="clearSearchInput()">×</b></span>':'')
    +'<span class="sp"></span>'
    +(!sp.isElecSport?'<div class="bet-switch '+(hideElec?'on':'')+'" onclick="toggleHideElec()" title="一键隐藏或显示真实项目中的电子赛事(EAFC/NBA2K)，设置自动记住"><span>隐藏电足</span><i class="bet-switch-track"></i></div>':'')
    +'<div class="bet-switch '+(timer?'on':'')+'" onclick="toggleAuto()" title="每 20 秒自动刷新当前列表并采集赔率走势"><span>自动刷新</span><i class="bet-switch-track"></i></div>'
    +'<button class="icon-circle" style="width:28px;height:28px" onclick="sync()" '+(isSyncing?'disabled':'')+' title="立即刷新当前列表"><span class="'+(isSyncing?'spin-ico':'')+'">↻</span></button>'
  );

  let banners='';
  if(authExpired){
    banners+='<div class="bet-notice-banner err"><span>⚠ '+esc(lastAuthErr||'开云登录态已过期，无法拉取最新盘口')+'</span><span class="sp"></span><button class="btn" style="padding:4px 11px;font-size:12px" onclick="openLogin()">立即重新登录</button></div>';
  }
  if(betJumpNotice){
    banners+='<div class="bet-notice-banner"><span>💡 '+esc(betJumpNotice)+'</span><span class="sp"></span><button class="btn-ghost" style="padding:2px 8px;font-size:11.5px" onclick="betJumpNotice=\'\';render()">知道了</button></div>';
  }
  if(!entries.length){
    let hasAuth=!!($('#token').value.trim()&&$('#cuid').value.trim())&&!authExpired;
    let acts='';
    if(isSyncing){
      put('#wsBody',banners+'<div class="blank"><h3><span class="spin-ico" style="margin-right:8px">↻</span>正在同步开云「'+esc(sp.name)+' · '+BOARD_LABEL[marketBoard]+'」…</h3>请稍候，正在拉取并解压实时赔率数据。</div>');
      return;
    }
    if(boardEntries.length){
      if(qVal)acts+='<button class="btn" onclick="clearSearchInput()">✕ 清空搜索「'+esc(qVal)+'」</button>';
      if(selectedLeague)acts+='<button class="btn-ghost" onclick="pickLeague(\'\')">清除联赛筛选</button>';
      if(liveFilter!=='real'&&!sp.isElecSport)acts+='<button class="btn-ghost" onclick="setLiveFilter(\'real\')">查看真实'+esc(sp.name)+' ('+realCnt+')</button>';
      if(!hideElec&&liveFilter==='real'&&elecCnt>0)acts+='<button class="btn-ghost" onclick="setLiveFilter(\'all\')">查看全部 ('+boardEntries.length+')</button>';
    }else{
      if(hasAuth){
        acts+='<button class="btn" onclick="sync()">↻ 立即加载'+esc(sp.name)+BOARD_LABEL[marketBoard]+'</button>';
        if(marketBoard==='live')acts+='<button class="btn-ghost" onclick="setMarketBoard(\'today\')">📅 切换今日未开赛</button><button class="btn-ghost" onclick="setMarketBoard(\'early\')">🌅 查看早盘未开</button>';
      }else{
        acts='<button class="btn" onclick="openLogin()">🔐 登录开云同步盘口</button>';
      }
    }
    put('#wsBody',banners+'<div class="blank"><h3>'+(boardEntries.length?'当前筛选条件下暂无赛事':'当前「'+esc(sp.name)+' · '+BOARD_LABEL[marketBoard]+'」暂无赛事')+'</h3>'+(boardEntries.length?'可清空搜索词或切换上方筛选标签。':(hasAuth?'该时段可能暂无滚球，可点击上方切换「今日未开 / 早盘未开」或其他运动分类。':'点击下方「🔐 登录开云」进入体育大厅后自动同步会话。'))+(acts?'<div class="row" style="justify-content:center;margin-top:14px;flex-wrap:wrap">'+acts+'</div>':'')+'</div>');
    return;
  }

  const pickCell=(k,mkt,pick,label,smallTxt,odd,diffCls)=>{
    let picked=isLegPicked(k,mkt,pick)?' picked':'';
    return '<div class="obox '+(diffCls||'')+picked+'" onclick="event.stopPropagation();toggleParlayLeg(\''+k+'\',\''+mkt+'\',\''+qEsc(pick)+'\','+odd+',\''+qEsc(label)+'\')" title="点击加入/移出串关单"><small>'+esc(smallTxt)+'</small><b>'+odd.toFixed(2)+'</b></div>';
  };

  put('#wsBody',banners+'<table><thead><tr><th>时间</th><th>联赛</th><th>对阵 &amp; 信号</th><th>比分</th><th class="c-mid">'+esc(sp.h2h)+'</th><th class="c-mid">'+esc(sp.ah)+'</th><th class="c-mid">'+esc(sp.ou)+'</th><th>操作</th></tr></thead><tbody>'+entries.slice(0,220).map(({key,m,ana},rIdx)=>{
    let k=qEsc(key), d=m.diff||{};
    let sigHtml=ana.signals.length?'<div class="sig-row">'+ana.signals.map(s=>'<span class="pill '+s.tone+'">'+esc(s.text)+'</span>').join('')+'</div>':'';
    let h2h='<span class="muted">—</span>';
    if(m.prices?.length===3){
      h2h='<div class="odds-3">'+[
        ['主胜','主',m.prices[0],d.h2h?.[0]],
        ['平局','平',m.prices[1],d.h2h?.[1]],
        ['客胜','客',m.prices[2],d.h2h?.[2]]
      ].map(([pk,sm,val,dc])=>pickCell(k,'h2h',pk,'独赢 '+pk,sm,val,dc)).join('')+'</div>';
    }else if(m.prices?.length===2){
      h2h='<div class="odds-2">'+[
        ['主胜','主',m.prices[0],d.h2h?.[0]],
        ['客胜','客',m.prices[1],d.h2h?.[1]]
      ].map(([pk,sm,val,dc])=>pickCell(k,'h2h',pk,'独赢 '+pk,sm,val,dc)).join('')+'</div>';
    }
    let ah=m.ah?'<div class="odds-2">'+pickCell(k,'ah','主 '+m.ah.line,'让球 主'+m.ah.line,m.ah.line,m.ah.home,d.ah?.[0])+pickCell(k,'ah','客 '+(m.ah.awayLine||''),'让球 客'+(m.ah.awayLine||''),m.ah.awayLine||'客',m.ah.away,d.ah?.[1])+'</div>':'<span class="muted">—</span>';
    let ou=m.ou?'<div class="odds-2">'+pickCell(k,'ou','大 '+m.ou.line,'大小 大'+m.ou.line,'大 '+m.ou.line,m.ou.over,d.ou?.[0])+pickCell(k,'ou','小 '+m.ou.line,'大小 小'+m.ou.line,'小 '+m.ou.line,m.ou.under,d.ou?.[1])+'</div>':'<span class="muted">—</span>';
    let timeTxt=m.isPre?(m.ko?.label||'未开赛'):(m.mins!=null?(m.mins+"'"):(m.stage||m.at));
    return '<tr style="--ri:'+rIdx+'" onclick="chooseRow(\''+k+'\')" ondblclick="chooseRow(\''+k+'\',true)" class="'+(key===chosenMatch?'chosen':'')+'"><td class="t-time '+(m.isPre?'pre':'')+'">'+esc(timeTxt)+'</td><td class="t-lg" title="'+esc(m.league)+'">'+esc(m.league||'—')+'</td><td class="t-team"><div>'+esc(m.home)+'</div><div>'+esc(m.away)+'</div>'+sigHtml+'</td><td class="t-score">'+(m.isPre?'<span class="muted" style="font-size:12px">VS</span>':esc(m.score||'0 : 0'))+'</td><td>'+h2h+'</td><td>'+ah+'</td><td>'+ou+'</td><td><button class="btn-all-mkts" onclick="event.stopPropagation();chooseRow(\''+k+'\',true)">全玩法 ›</button></td></tr>';
  }).join('')+'</tbody></table>'+(entries.length>220?'<div class="muted" style="text-align:center;padding:10px">当前展示前 220 场，可在顶部搜索框或左侧联赛精准定位更多赛事（共 '+entries.length+' 场）</div>':''));
}

function renderAnaWorkspace(a){
  let cnt=a?.markets?.length||0;
  let tsTag=a?.marketsAt?('<span class="pill" style="font-size:11px">更新于 '+esc(a.marketsAt)+' · '+cnt+' 项</span>'):'';
  put('#wsBar',
    '<span class="ws-title">单场深度盘口分析</span>'
    +(a?'<span class="pill ok">'+esc(a.home)+' vs '+esc(a.away)+'</span>':'')
    +tsTag
    +'<span class="sp"></span>'
    +(a?('<button class="btn-ghost" onclick="DqdPro.launchMiniPip({mid:\''+qEsc(String(a.mid||''))+'\',home:\''+qEsc(a.home)+'\',away:\''+qEsc(a.away)+'\',score:\''+qEsc(a.isPre?'未开赛':(a.score||'0-0'))+'\',stage:\''+qEsc(a.stage||'滚球')+'\',league:\''+qEsc(a.league||'')+'\',odds:\''+qEsc(a.prices?('欧 '+a.prices.join('/')):'')+'\'})" title="弹出迷你悬浮盯盘条">🗗 迷你窗</button>'):'')
    +'<button class="btn-ghost" onclick="setWorkspace(\'live\')">← 返回列表</button>'
    +'<button class="btn" '+(marketsLoading?'disabled':'')+' onclick="fetchSelectedMarkets(true)"><span class="'+(marketsLoading?'spin-ico':'')+'">↻</span> '+(marketsLoading?'正在拉取全玩法…':'拉取 100+ 全玩法')+'</button>'
  );
  if(!a){put('#wsBody','<div class="blank"><h3>请先在左侧大厅选中一场比赛</h3>选中比赛后可查看欧亚转换对比、泊松预期进球、实时变盘曲线和 100+ 玩法全盘口，点击任意玩法赔率直接加入串关单。</div>');return}
  let ana=analyzeMatch(a,chosenMatch), hist=oddsHistory.get(chosenMatch)||[];
  let c1='<div class="ana-card"><div class="ana-head"><span>📐 欧亚转换与概率结构</span>'+(ana.h2hInfo?'<span class="pill">返还率 '+ana.h2hInfo.ret+'%</span>':'')+'</div>';
  if(ana.h2hInfo){
    let p=ana.h2hInfo.probs;
    if(ana.h2hInfo.is3){
      c1+='<div class="row" style="font-size:12px"><span>主胜 <b class="mint">'+p[0]+'%</b></span><span class="sp" style="text-align:center">平 <b class="amber">'+p[1]+'%</b></span><span>客胜 <b class="violet">'+p[2]+'%</b></span></div><div class="prob-bar"><i style="width:'+p[0]+'%;background:#14e095"></i><i style="width:'+p[1]+'%;background:#f59e0b"></i><i style="width:'+p[2]+'%;background:#a78bfa"></i></div>';
    }else{
      c1+='<div class="row" style="font-size:12px"><span>主胜 <b class="mint">'+p[0]+'%</b></span><span class="sp"></span><span>客胜 <b class="violet">'+p[1]+'%</b></span></div><div class="prob-bar"><i style="width:'+p[0]+'%;background:#14e095"></i><i style="width:'+p[1]+'%;background:#a78bfa"></i></div>';
    }
  }else c1+='<div class="muted">暂无标准胜平负欧赔</div>';
  if(ana.eaCompare){
    c1+='<div class="row" style="margin-top:4px"><span class="muted">欧赔理论让球 <b>'+ana.eaCompare.theory+'</b></span><span class="sp"></span><span class="muted">开云实际 <b>'+ana.eaCompare.actual+'</b></span></div><div><span class="pill '+ana.eaCompare.tone+'">'+esc(ana.eaCompare.verdict)+'</span></div>';
  }else c1+='<div class="muted">暂无足球标准让球欧亚对照</div>';
  c1+='</div>';

  let c2='<div class="ana-card"><div class="ana-head"><span>⚡ '+(ana.momentum?'滚球场面动能':'泊松进球模型')+'</span>'+(ana.momentum?'<span class="pill ok">'+ana.momentum.hPct+' : '+ana.momentum.aPct+'</span>':(ana.poisson?'<span class="pill info">λ '+ana.poisson.lamH+' : '+ana.poisson.lamA+'</span>':''))+'</div>';
  if(ana.momentum){
    const bar=(lbl,pair)=>{if(!pair)return '';let tot=(pair[0]+pair[1])||1, hp=Math.round(pair[0]*100/tot), ap=100-hp;return '<div class="mom-row"><b style="text-align:right">'+pair[0]+'</b><div class="mom-bar left"><i style="width:'+hp+'%;background:#14e095"></i></div><span class="muted" style="text-align:center">'+lbl+'</span><div class="mom-bar"><i style="width:'+ap+'%;background:#38bdf8"></i></div><b>'+pair[1]+'</b></div>'};
    c2+=bar('控球%',ana.momentum.poss)+bar('射正',ana.momentum.shots)+bar('危攻',ana.momentum.danger)+bar('角球',ana.momentum.corners)+'<div style="font-size:12px;color:#cbd5e1;margin-top:2px">'+esc(ana.momentum.note)+'</div>';
  }else if(ana.poisson){
    c2+='<div class="row"><span class="muted">预期总进球 <b>'+ana.poisson.lamTot+'</b></span><span class="sp"></span><span class="muted">双方进球概率 <b>'+ana.poisson.btts+'%</b></span></div>'
      +'<div style="font-size:12.5px;color:#e2e8f0">最可能比分：<b class="mint">'+esc(ana.poisson.topScores.join(' / '))+'</b></div>'
      +'<div class="muted">基于开云大小球基准线与去水胜率拟合</div>';
  }else c2+='<div class="muted">暂无实时技术统计或泊松数据</div>';
  c2+='</div>';

  let tr=buildBentoTrendSvg(a,hist,chartTab);
  let c3='<div class="ana-card"><div class="ana-head"><span>📈 赔率走势</span><div class="bento-pill-tabs"><button class="'+(chartTab==='h2h'?'on':'')+'" onclick="chartTab=\'h2h\';render()">欧赔</button><button class="'+(chartTab==='ah'?'on':'')+'" onclick="chartTab=\'ah\';render()">让球</button><button class="'+(chartTab==='ou'?'on':'')+'" onclick="chartTab=\'ou\';render()">大小</button></div></div>'+tr.svgHtml+(ana.moves.length?'<div class="sig-row">'+ana.moves.map(x=>'<span class="pill warn">'+esc(x)+'</span>').join('')+'</div>':'')+'</div>';

  const cats=[['all','全部玩法'],['h2h','独赢'],['ah','让球/让分'],['ou','大小'],['half','半场/节次'],['corner','角球'],['other','其他']];
  let mkts=a.markets||[], shown=mktCat==='all'?mkts:mkts.filter(m=>m.cat===mktCat);
  let catBar='<div class="row" style="padding:0 12px 10px;flex-wrap:wrap">'+cats.map(([id,lbl])=>{
    let c=id==='all'?mkts.length:mkts.filter(m=>m.cat===id).length;
    return '<button class="btn-ghost '+(mktCat===id?'on':'')+'" style="padding:4px 10px;font-size:12px" onclick="mktCat=\''+id+'\';render()">'+lbl+' ('+c+')</button>';
  }).join('')+'<span class="sp"></span><span class="muted">点击任意赔率项直接加入串关单</span></div>';
  let k=qEsc(chosenMatch);
  let mktHtml=marketsLoading&&!shown.length
    ?'<div class="mkt-grid"><div class="skeleton" style="height:105px"></div><div class="skeleton" style="height:105px"></div><div class="skeleton" style="height:105px"></div><div class="skeleton" style="height:105px"></div></div>'
    :shown.length
      ?'<div class="mkt-grid">'+shown.map((m,mIdx)=>'<div class="mkt-card" style="--mi:'+mIdx+'"><h4><span>'+esc(m.hpn)+'</span><span class="pill">#'+esc(m.hpid)+'</span></h4>'+m.lines.map(l=>'<div class="mkt-line">'+l.opts.map(o=>{
        let pickId=m.hpn+' '+o.label+(l.hv&&!o.label.includes(l.hv)?' '+l.hv:'');
        let picked=!o.locked&&o.odd!==null&&isLegPicked(chosenMatch,'mkt:'+m.hpid,pickId)?' picked':'';
        let click=!o.locked&&o.odd!==null?(' onclick="toggleParlayLeg(\''+k+'\',\'mkt:'+qEsc(m.hpid)+'\',\''+qEsc(pickId)+'\','+o.odd+',\''+qEsc(pickId)+'\')"'):'';
        return '<div class="mkt-opt'+(o.locked?' locked':'')+picked+'"'+click+'><span>'+esc(o.label)+'</span><b>'+(o.locked?'🔒':(o.odd!==null?o.odd.toFixed(2):'—'))+'</b></div>';
      }).join('')+'</div>').join('')+'</div>').join('')+'</div>'
      :'<div class="blank"><h3>暂未展开该场全部玩法</h3>点击右上角「↻ 拉取 100+ 全玩法」获取开云全部盘口（含波胆/角球/半全场/节次玩法）。</div>';
  let dqdBridge=typeof DqdPro!=='undefined'?DqdPro.getKaiyunEnrichmentHtml(a):'';
  put('#wsBody','<div class="ana-grid">'+c1+c2+c3+'</div>'+dqdBridge+catBar+mktHtml);
}

function renderParlayWorkspace(){
  let math=calcParlayMath();
  put('#wsBar',
    '<span class="ws-title">🎟 智能打串工作台</span>'
    +'<span class="pill ai">已选 '+parlayLegs.length+' / 8 关</span>'
    +'<span class="sp"></span>'
    +'<button class="btn-ghost" onclick="aiRecommendParlay(\'safe\')">🛡 AI 稳健2串1</button>'
    +'<button class="btn-ai" onclick="aiRecommendParlay(\'balanced\')">✦ AI 均衡3串1</button>'
    +'<button class="btn-ghost" onclick="aiRecommendParlay(\'high\')">🔥 AI 博高赔4串1</button>'
    +(parlayLegs.length?'<button class="btn-ghost" style="color:#fb7185" onclick="clearParlay()">清空串关</button>':'')
  );
  if(!parlayLegs.length){
    put('#wsBody','<div class="blank"><h3>串关单还是空的</h3>在「实盘滚球 / 今日未开 / 早盘未开」任意比赛中<b>直接点击赔率格子</b>（主/平/客、让球、大小球或 100+ 玩法），即可自由混串！<br>也可以直接点击上方 <b>DeepSeek 智能荐串</b>，由算法初筛 + DeepSeek 综合研判生成串关方案并一键填入。<div class="row" style="justify-content:center;margin-top:16px"><button class="btn" onclick="setMarketBoard(\'today\')">📅 去今日未开赛选场</button><button class="btn-ghost" onclick="setMarketBoard(\'early\')">🌅 去早盘五大联赛/欧冠</button><button class="btn-ai" onclick="aiRecommendParlay(\'balanced\')">✦ 让 DeepSeek 自动荐串</button></div></div>');
    return;
  }
  let modesHtml=math.modes.length
    ?('<div class="parlay-mode-pills">'+math.modes.map(m=>'<button class="'+(math.mode.id===m.id?'on':'')+'" onclick="parlayComboId=\''+m.id+'\';render()">'+esc(m.label)+'</button>').join('')+'</div>')
    :'<span class="pill warn">单关（再选 1 场解锁 2串1 及容错组合）</span>';

  let kpis='<div class="parlay-kpi-bar">'
    +'<div class="pk-card mint"><small>'+esc(math.mode.label)+' · 全中综合赔率</small><b>'+math.n1Odd+'</b></div>'
    +'<div class="pk-card"><small>去水理论综合胜率</small><b>'+math.fairWinPct+'%</b></div>'
    +'<div class="pk-card '+(math.vigDragPct>=18?'warn':'')+'"><small>庄家抽水复利损耗</small><b>-'+math.vigDragPct+'%</b></div>'
    +'<div class="pk-card mint"><small>预计最高返还 ('+math.totalBets+'注 · 本金¥'+math.totalStake+')</small><b>¥'+math.maxReturn+'</b></div>'
  +'</div>';

  let legsHtml=parlayLegs.map((l,idx)=>'<div class="parlay-leg">'
    +'<span class="pill '+(l.isLive?'ok':'info')+'" style="min-width:26px;justify-content:center">#'+(idx+1)+'</span>'
    +'<div class="pl-info">'
      +'<div class="pl-match">'+esc(l.home)+' vs '+esc(l.away)+'</div>'
      +'<div class="pl-meta"><span>'+esc(l.league||'足球')+'</span><span>·</span><span>'+esc(l.stage||(l.isLive?'滚球中':'未开赛'))+'</span><span>·</span><span>去水概率 '+(l.fairProb*100).toFixed(1)+'%</span></div>'
    +'</div>'
    +'<span class="pl-pick">'+esc(l.label)+'</span>'
    +'<span class="pl-odd">'+l.odd.toFixed(2)+'</span>'
    +'<button class="icon-circle" style="width:28px;height:28px;color:#fb7185" onclick="removeParlayLeg(\''+qEsc(l.matchKey)+'\')" title="移除该关">✕</button>'
  +'</div>').join('');

  let controls='<div class="card" style="padding:12px 14px;display:flex;flex-direction:column;gap:10px">'
    +'<div class="row" style="flex-wrap:wrap"><b style="font-size:13px">过关方式</b>'+modesHtml+'<span class="sp"></span><span class="muted">单注模拟金额 (¥)</span><input type="number" min="1" max="1000000" value="'+parlayStake+'" style="width:94px;padding:4px 8px;text-align:right" onchange="parlayStake=Math.max(1,Number(this.value)||100);saveParlayState();render()"></div>'
    +'<div class="row" style="flex-wrap:wrap;font-size:12px;color:#94a3b8">'
      +'<span>共 <b style="color:#fff">'+math.totalBets+'</b> 注 · 模拟总本金 <b style="color:#fff">¥'+math.totalStake+'</b> · 最高净利 <b class="mint">+¥'+math.maxProfit+'</b> · 1/4凯利参考仓位 <b class="cyan">'+math.qKellyPct+'%</b></span>'
      +'<span class="sp"></span>'
      +'<button class="btn-ghost" onclick="DqdPro.saveParlayToLedger()">📝 存入模拟账本</button>'
      +'<button class="btn-ai" onclick="aiAuditParlay()">✦ DeepSeek 串关风控体检（查雷关/相关性）</button>'
    +'</div>'
  +'</div>';

  put('#wsBody','<div class="parlay-wrap">'+kpis+controls+'<div class="col">'+legsHtml+'</div></div>');
}

function renderParlaySide(){
  let math=calcParlayMath();
  put('#asideParlayCnt',parlayLegs.length);
  let cntEl=$('#cntParlay');
  if(cntEl){cntEl.textContent=parlayLegs.length;cntEl.classList.toggle('has',parlayLegs.length>0)}
  if(!parlayLegs.length){
    put('#parlaySideBody','<div class="blank" style="padding:4vh 6%"><h3>暂无串关选项</h3>在实盘滚球、今日未开或早盘列表中点击任意赔率格即可加入串关单。<div class="col" style="margin-top:14px"><button class="btn-ai-hero" onclick="aiRecommendParlay(\'balanced\')">✦ DeepSeek 智能荐串 (3串1)</button><button class="btn-ghost" onclick="setWorkspace(\'parlay\')">打开打串工作台</button></div></div>');
    return;
  }
  put('#parlaySideBody',
    '<div class="row"><b style="font-size:13px">已选 '+parlayLegs.length+' 关 · '+esc(math.mode.label)+'</b><span class="sp"></span><button class="link-mini" style="color:#fb7185" onclick="clearParlay()">清空</button></div>'
    +parlayLegs.map(l=>'<div class="parlay-leg" style="padding:8px 10px"><div class="pl-info"><div class="pl-match" style="font-size:12px">'+esc(l.home)+' vs '+esc(l.away)+'</div><div class="pl-meta" style="font-size:11px">'+esc(l.label)+'</div></div><b class="mint" style="font-family:var(--font-num);font-size:16px">'+l.odd.toFixed(2)+'</b><button class="link-mini" style="color:#fb7185;padding:0 4px" onclick="removeParlayLeg(\''+qEsc(l.matchKey)+'\')">✕</button></div>').join('')
    +'<div class="conn-card" style="margin:2px 0 0;padding:10px">'
      +'<div class="row" style="font-size:12px;margin-bottom:6px"><span class="muted">综合赔率</span><b class="mint" style="font-family:var(--font-num);font-size:18px">'+math.n1Odd+'</b><span class="sp"></span><span class="muted">理论胜率</span><b>'+math.fairWinPct+'%</b></div>'
      +'<div class="row" style="font-size:12px;margin-bottom:8px"><span class="muted">单注 ¥</span><input type="number" min="1" value="'+parlayStake+'" style="width:74px;padding:3px 7px" onchange="parlayStake=Math.max(1,Number(this.value)||100);saveParlayState();render()"><span class="sp"></span><span>最高返 <b class="mint">¥'+math.maxReturn+'</b></span></div>'
      +'<div class="col" style="gap:6px">'
        +'<button class="btn-ai-hero" style="padding:9px" onclick="aiAuditParlay()">✦ DeepSeek 串关风控体检</button>'
        +'<button class="btn-ghost" onclick="DqdPro.saveParlayToLedger()">📝 存入模拟账本（自动追踪红黑单）</button>'
        +'<button class="btn-ghost" onclick="setWorkspace(\'parlay\')">展开完整打串工作台（M串N容错）</button>'
      +'</div>'
    +'</div>'
  );
}

function render(){
  freshness();
  if(appMode==='hub'){
    renderDqdWorkspace();
    put('#hubWsFoot',dqdTab==='game'?'🎮 足一把猜球员 · 支持每日挑战 / 无限模式 / 联网对战 / 天梯榜　|　切换页面自动保留当前进度':'踢你妈 KYM · 足球数据中心 · 左侧悬浮栏可直达各大联赛');
    return;
  }
  if(typeof forceHideGameNow==='function')forceHideGameNow();

  // Render multi-sport rail & per-board counts scoped to activeSport
  renderSportNav();
  let sp=getSport();
  let liveBoard=getBoardMatches('live',activeSport);
  let todayBoard=getBoardMatches('today',activeSport);
  let earlyBoard=getBoardMatches('early',activeSport);
  put('#cntLive',liveBoard.length);
  put('#cntToday',todayBoard.length);
  put('#cntEarly',earlyBoard.length);
  put('#cntFav',favs.size);

  let boardEntries=onlyFav?[...matches.entries()].filter(([k,m])=>favs.has(k)&&(!hideElec||!m.isElec)):(marketBoard==='today'?todayBoard:marketBoard==='early'?earlyBoard:liveBoard);
  let q=searchMode==='odds'?$('#q').value.trim().toLowerCase():'';
  let entries=boardEntries.map(([key,m])=>({key,m,ana:analyzeMatch(m,key)})).filter(({key,m,ana})=>{
    if(onlyFav&&!favs.has(key))return false;
    if(!sp.isElecSport&&liveFilter==='real'&&m.isElec)return false;
    if(!sp.isElecSport&&liveFilter==='elec'&&!m.isElec)return false;
    if(liveFilter==='alert'&&!ana.signals.length)return false;
    if(selectedLeague&&(m.league||'其他联赛')!==selectedLeague)return false;
    return [m.league,m.home,m.away,m.mid].join(' ').toLowerCase().includes(q);
  });

  if(!sp.isElecSport&&hideElec&&matches.get(chosenMatch)?.isElec)chosenMatch='';
  if(!entries.some(e=>e.key===chosenMatch)){
    if(entries.length)chosenMatch=entries[0].key;
    else if(workspace==='live'&&!sp.isElecSport&&liveFilter==='real'&&matches.get(chosenMatch)?.isElec)chosenMatch='';
  }
  if(chosenMatch&&!matches.has(chosenMatch))chosenMatch=entries[0]?.key||'';
  let a=matches.get(chosenMatch);
  if(a?.mid&&$('#mid')&&!marketsLoading)$('#mid').value=a.mid;
  syncSearchClearBtn();
  put('#cntMkt',a?(a.mc||a.markets?.length||0):0);
  syncQuickModelSelect();
  renderLeagues(boardEntries);
  renderHero(a);
  renderBento(a);
  if(workspace==='live')renderLiveWorkspace(entries,boardEntries);
  else if(workspace==='parlay')renderParlayWorkspace();
  else if(workspace==='ledger'&&typeof DqdPro!=='undefined')DqdPro.renderLedgerWorkspace();
  else if(workspace==='ana')renderAnaWorkspace(a);
  else if(workspace==='dqd_odds'&&typeof DqdPro!=='undefined')DqdPro.renderBettingDqdOddsWorkspace();
  else renderDqdWorkspace();
  renderParlaySide();
  renderChat();
  put('#wsFoot',a?.prices?'焦点欧赔去水概率：'+a.prices.map((x,i)=>(a.prices.length===2?['主','客'][i]:['主','平','客'][i])+' '+(100/x/a.prices.reduce((s,v)=>s+1/v,0)).toFixed(1)+'%').join(' · ')+(linkedDqdContext?'　|　已联动懂球帝基本面':''):'提示：左侧可随时切换足球 / 篮球 / 网球 / 电子足球 / 电子篮球 / 乒乓球等，点击赔率直接跨球种打串！');
}

// ================================================================
// 6. Built-in DeepSeek AI Assistant, Parlay AI & Dongqiudi Context
// ================================================================
const AI_PRESETS={
  deepseek:{url:'https://api.deepseek.com/v1/chat/completions',model:'deepseek-chat'},
  deepseek_r1:{url:'https://api.deepseek.com/v1/chat/completions',model:'deepseek-reasoner'},
  openai:{url:'https://api.openai.com/v1/chat/completions',model:'gpt-4o-mini'},
  gemini:{url:'https://generativelanguage.googleapis.com/v1beta/openai/chat/completions',model:'gemini-2.5-flash'},
  ollama:{url:'http://127.0.0.1:11434/v1/chat/completions',model:'qwen2.5:14b'}
};
function openAiModal(){put('#aiCfgHint','');$('#aiModal').showModal()}
function applyAiPreset(k){let p=AI_PRESETS[k];if(!p)return;$('#ai_url').value=p.url;$('#ai_model').value=p.model;put('#aiCfgHint','已应用 '+k+' 预设，填好 API Key 保存即可')}
async function saveAiModal(){await saveConfig(true);put('#aiCfgHint','已保存');render();setTimeout(()=>$('#aiModal').close(),350)}
function syncQuickModelSelect(){
  let sel=$('#aiModelQuick'), cur=$('#ai_model')?.value.trim()||'deepseek-chat';
  if(!sel)return;
  if(![...sel.options].some(o=>o.value===cur)){
    let opt=document.createElement('option');opt.value=cur;opt.textContent=cur;sel.appendChild(opt);
  }
  sel.value=cur;
}
function onQuickModelChange(val){
  if(!val)return;
  $('#ai_model').value=val;
  if(val.startsWith('deepseek'))$('#ai_url').value=AI_PRESETS.deepseek.url;
  else if(val.startsWith('gpt'))$('#ai_url').value=AI_PRESETS.openai.url;
  else if(val.startsWith('gemini'))$('#ai_url').value=AI_PRESETS.gemini.url;
  else if(val.startsWith('qwen'))$('#ai_url').value=AI_PRESETS.ollama.url;
  saveConfig(false);
  if(typeof showToast==='function')showToast('已切换 AI 模型',val+(val.includes('reasoner')?'（深度推理模式，思考稍慢但逻辑更强）':''),'✦',{duration:2600});
}

function injectDqdToAi(){
  if(!dqdDetailData||dqdDetailData.error||dqdDetailData.loading)return;
  let d=dqdDetailData, summary='';
  if(d.kind==='team'){
    let inf=d.info||{};
    summary='【懂球帝球队资料：'+d.title+'】\n'
      +[inf.city,inf.stadium,inf.marketValue].filter(Boolean).join(' | ')
      +'\n近期资讯：\n'+(d.news||[]).slice(0,6).map(n=>'- '+n.time+' '+n.title).join('\n');
  }else if(d.kind==='player'){
    let b=d.base||{}, ab=d.ability||{};
    summary='【懂球帝球员资料：'+d.title+'】\n总评:'+(ab.average?.val||'-')+' 位置:'+(ab.good_pos?.val||'-')+' 国籍:'+(b.nationality||'-')
      +'\n能力雷达：'+(ab.redar||[]).map(r=>r.name+r.val).join(' / ');
  }else if(d.kind==='match'){
    summary='【懂球帝比赛资料：'+d.title+'】\n主裁：'+(d.formation?.referee||'-')
      +'\n主队首发：'+(d.formation?.team_A?.lineups||[]).map(p=>p.person).join('、')
      +'\n客队首发：'+(d.formation?.team_B?.lineups||[]).map(p=>p.person).join('、');
  }else{
    summary='【足球资讯】'+d.title;
  }
  linkedDqdContext=summary;
  updateDqdLinkBadge('已关联：'+d.title,'ok');
  switchAside('ai');
}

async function linkDqdForCurrentMatch(){
  let a=matches.get(chosenMatch);
  if(!a){show('请先选中一场比赛');return}
  if(a.isElec){
    updateDqdLinkBadge('电足无真实基本面','warn');
    if(typeof showToast==='function')showToast('电子足球无需联动基本面','当前焦点为 EAFC 虚拟赛事，请先切换至真实足球','ℹ',{duration:3200});
    return;
  }
  updateDqdLinkBadge('检索懂球帝中…','');
  try{
    let [rH,rA]=await Promise.all([
      invoke('dqd_search',{keyword:a.home}).catch(()=>null),
      invoke('dqd_search',{keyword:a.away}).catch(()=>null)
    ]);
    let parts=[], hTeam=rH?.teams?.[0], aTeam=rA?.teams?.[0];
    if(hTeam){
      parts.push('主队 '+stripHtml(hTeam.team_name)+' ('+(hTeam.team_en_name||'')+', '+(hTeam.country||'')+')');
      let det=await invoke('dqd_detail',{kind:'team',id:normDqdTeamId(hTeam.team_id)}).catch(()=>null);
      if(det?.html){let p=parseDqdHtml('team',det.html,{name:stripHtml(hTeam.team_name)});if(p.news?.length)parts.push('主队近期资讯：'+p.news.slice(0,4).map(n=>n.title).join('；'))}
    }
    if(aTeam){
      parts.push('客队 '+stripHtml(aTeam.team_name)+' ('+(aTeam.team_en_name||'')+', '+(aTeam.country||'')+')');
      let det=await invoke('dqd_detail',{kind:'team',id:normDqdTeamId(aTeam.team_id)}).catch(()=>null);
      if(det?.html){let p=parseDqdHtml('team',det.html,{name:stripHtml(aTeam.team_name)});if(p.news?.length)parts.push('客队近期资讯：'+p.news.slice(0,4).map(n=>n.title).join('；'))}
    }
    if(parts.length){
      linkedDqdContext=parts.join('\n');
      updateDqdLinkBadge('已关联基本面','ok');
    }else{
      updateDqdLinkBadge('未匹配到球队','warn');
    }
  }catch{
    updateDqdLinkBadge('联动失败','warn');
  }
}

function buildAiContext(a){
  let lines=[];
  if(a){
    let ana=analyzeMatch(a,chosenMatch);
    lines.push('【当前赛事】'+(a.league||'未知联赛')+' | '+a.home+' vs '+a.away+' (MID:'+(a.mid||'-')+', '+(a.isPre?'未开赛早盘':'滚球实盘')+')');
    lines.push('【阶段与比分】'+(a.stage||'未知')+' | 比分: '+(a.isPre?'未开赛':(a.score||'0 : 0')));
    if(a.stats&&(a.stats.ht||a.stats.poss||a.stats.shots||a.stats.danger||a.stats.corners))lines.push('【滚球技术统计】半场:'+(a.stats.ht||'-')+' 控球:'+(a.stats.poss||'-')+' 射正:'+(a.stats.shots||'-')+' 危攻:'+(a.stats.danger||'-')+' 角球:'+(a.stats.corners||'-')+' 黄牌:'+(a.stats.yellow||'-')+' 红牌:'+(a.stats.red||'-'));
    if(ana.h2hInfo){
      lines.push(ana.h2hInfo.is3
        ?('【全场独赢】主'+a.prices[0]+' 平'+a.prices[1]+' 客'+a.prices[2]+'（返还率'+ana.h2hInfo.ret+'%，去水概率 '+ana.h2hInfo.probs.join('% / ')+'%）')
        :('【全场独赢】主'+a.prices[0]+' 客'+a.prices[1]+'（返还率'+ana.h2hInfo.ret+'%，去水概率 '+ana.h2hInfo.probs.join('% / ')+'%）'));
    }
    if(a.ah)lines.push('【全场让球】主队盘口 '+a.ah.line+' (主'+a.ah.home+' / 客'+a.ah.away+')'+(ana.eaCompare?'；欧亚对比：理论'+ana.eaCompare.theory+' vs 实际'+ana.eaCompare.actual+' → '+ana.eaCompare.verdict:''));
    if(a.ou)lines.push('【全场大小】盘口 '+a.ou.line+' (大'+a.ou.over+' / 小'+a.ou.under+')');
    if(ana.poisson)lines.push('【泊松模型】预期进球 λ主 '+ana.poisson.lamH+' : λ客 '+ana.poisson.lamA+'（总球 '+ana.poisson.lamTot+'，双方进球概率 '+ana.poisson.btts+'%，最可能比分 '+ana.poisson.topScores.join(' / ')+'）');
    if(ana.momentum)lines.push('【场面动能评分】主 '+ana.momentum.hPct+' : 客 '+ana.momentum.aPct+'（'+ana.momentum.note+'）');
    if(ana.moves.length)lines.push('【变盘异动】'+ana.moves.join('；'));
    let hist=oddsHistory.get(chosenMatch)||[];
    if(hist.length>1)lines.push('【最近变盘轨迹】\n'+hist.slice(-6).map(h=>h.at+' 比分'+(h.score||'-')+' 欧:'+JSON.stringify(h.h2h)+' 亚:'+JSON.stringify(h.ah)+' 大小:'+JSON.stringify(h.ou)).join('\n'));
  }
  if(a&&typeof DqdPro!=='undefined'){
    let dqdAuto=DqdPro.getKaiyunAiBonus(a);
    if(dqdAuto)lines.push('\n'+dqdAuto);
  }
  if(linkedDqdContext)lines.push('\n'+linkedDqdContext);
  return lines.join('\n')||'当前未选中具体比赛。';
}

function renderMd(text){
  // Detect optional ```parlay-json ... ``` block from DeepSeek parlay recommendation
  let importBtn='';
  let cleaned=String(text||'').replace(/```parlay-json\s*([\s\S]*?)```/gi,(_,jsonBody)=>{
    try{
      let arr=JSON.parse(jsonBody.trim());
      if(Array.isArray(arr)&&arr.length){
        let pid='pr_'+Math.random().toString(36).slice(2,9);
        aiParlayProposals.set(pid,arr);
        importBtn='<div style="margin-top:8px"><button class="btn" style="width:100%;padding:7px 10px;font-size:12px" onclick="applyAiParlayProposal(\''+pid+'\')">⚡ 一键填入串关单 ('+arr.length+'场)</button></div>';
      }
    }catch{}
    return '';
  }).trim();
  let s=esc(cleaned);
  s=s.replace(/^###\s+(.+)$/gm,'<h4>$1</h4>').replace(/^##\s+(.+)$/gm,'<h4>$1</h4>');
  s=s.replace(/\*\*(.+?)\*\*/g,'<b>$1</b>').replace(/`([^`]+)`/g,'<code>$1</code>');
  s=s.replace(/^\s*[-*]\s+(.+)$/gm,'<li>$1</li>').replace(/(<li>.*<\/li>\n?)+/g,m=>'<ul>'+m+'</ul>');
  return s.replace(/\n/g,'<br>')+importBtn;
}

function applyAiParlayProposal(pid){
  let items=aiParlayProposals.get(pid);
  if(!Array.isArray(items)||!items.length)return;
  let added=0;
  parlayLegs=[];
  for(let it of items){
    let key=String(it.mid||'');
    let m=matches.get(key)||[...matches.values()].find(x=>x.mid===key||teamNameMatch(x.home,it.home));
    if(!m)continue;
    let realKey=m.mid||[...matches.entries()].find(([,v])=>v===m)?.[0];
    if(!realKey)continue;
    let mkt=it.mkt||'h2h', pick=it.pick||'主胜', odd=Number(it.odd)||0;
    if(!odd){
      if(mkt==='h2h'&&m.prices)odd=pick==='主胜'?m.prices[0]:pick==='平局'?m.prices[1]:m.prices[2];
      else if(mkt==='ah'&&m.ah)odd=pick.startsWith('主')?m.ah.home:m.ah.away;
      else if(mkt==='ou'&&m.ou)odd=pick.startsWith('大')?m.ou.over:m.ou.under;
    }
    if(odd>1){
      toggleParlayLeg(realKey,mkt,pick,odd,it.label||(mkt==='h2h'?('独赢 '+pick):pick),true);
      added++;
    }
  }
  if(added){
    saveParlayState();
    setWorkspace('parlay');
    switchAside('parlay');
    render();
    if(typeof showToast==='function')showToast('已导入 DeepSeek 推荐串关','成功填入 '+added+' 场赛事，可调整过关方式与容错组合','🎟');
  }else{
    show('推荐中的赛事编号未在当前列表中找到，请先刷新「今日未开 / 早盘未开」列表后重试。');
  }
}

function renderChat(){
  let key=workspace==='parlay'?'__parlay__':(chosenMatch||'__global__');
  let list=chatByMatch.get(key)||[];
  let a=matches.get(chosenMatch);
  let heroBtn=$('#aiHeroBtn');
  if(heroBtn)heroBtn.textContent=list.length?'✦ 重新生成研报':'✦ 生成综合研报';

  if(!list.length){
    if(workspace==='parlay'){
      let math=calcParlayMath();
      let summary=math
        ?('已选 <b class="mint">'+math.n+' 场</b>（'+esc(math.mode.label)+'），全中赔率 <b class="mint">'+math.n1Odd+'</b>，去水综合胜率 <b>'+math.fairWinPct+'%</b>，抽水复利损耗 <b class="amber">-'+math.vigDragPct+'%</b>。')
        :'尚未添加串关赛事。在左侧任意球种中点击赔率格即可自由跨球种混串，或直接让 DeepSeek 智能荐串。';
      put('#chatBox',
        '<div class="brief-card">'
          +'<div class="brief-hdr"><span>串关摘要</span><span class="muted">'+now().slice(0,5)+'</span></div>'
          +'<div class="brief-body">'+summary+'</div>'
          +'<button class="brief-risk-btn" onclick="aiAuditParlay()"><span>⚠ 串关雷关与风控体检</span><span>›</span></button>'
        +'</div>'
        +'<div class="followup-sec">AI 智能荐串</div>'
        +'<button class="followup-btn" onclick="aiRecommendParlay(\'safe\')"><span>推荐一套稳健 2串1</span><span class="muted">›</span></button>'
        +'<button class="followup-btn" onclick="aiRecommendParlay(\'balanced\')"><span>推荐一套均衡 3串1</span><span class="muted">›</span></button>'
      );
      return;
    }
    if(a){
      let ana=analyzeMatch(a,chosenMatch);
      let summary='', sec1='', sec2='';
      if(a.isPre){
        summary=esc(a.ko?.label||'未开赛')+'，<b>'+esc(a.home)+' vs '+esc(a.away)+'</b>。'+(ana.h2hInfo?(' 返还率 <b class="mint">'+ana.h2hInfo.ret+'%</b>。'):'');
        sec1=ana.poisson
          ?('泊松模型估算预期进球 <b class="mint">'+ana.poisson.lamH+' : '+ana.poisson.lamA+'</b>（总球 '+ana.poisson.lamTot+'），双方进球概率 <b class="amber">'+ana.poisson.btts+'%</b>。')
          :(ana.h2hInfo?('去水胜率主 <b class="mint">'+ana.h2hInfo.probs[0]+'%</b>，客 <b class="violet">'+ana.h2hInfo.probs[ana.h2hInfo.probs.length-1]+'%</b>。'):'开赛前数据已就绪，可联动懂球帝基本面深入分析。');
        sec2=ana.eaCompare
          ?('欧赔理论让球 <b>'+ana.eaCompare.theory+'</b>，开云实盘 <b>'+ana.eaCompare.actual+'</b>，判定：<b class="amber">'+esc(ana.eaCompare.verdict)+'</b>。')
          :(a.ou?('当前大小基准线 <b>'+esc(a.ou.line)+'</b>，大 <b class="amber">'+a.ou.over+'</b> / 小 <b class="mint">'+a.ou.under+'</b>。'):'点击下方「风险提示」让 DeepSeek 检查冷门风险。');
      }else{
        let sh=parsePair(a.stats?.shots), dg=parsePair(a.stats?.danger), co=parsePair(a.stats?.corners);
        summary=esc(a.stage||'滚球中')+'，当前比分 <b class="mint">'+esc(a.score||'0 : 0')+'</b>'+(sh?'，射正 '+sh[0]+':'+sh[1]:'')+(co?'，角球 '+co[0]+':'+co[1]:'')+'。';
        sec1=(dg?('危险进攻 <b>'+dg[0]+'</b> 比 <b>'+dg[1]+'</b>'+(Math.abs(dg[0]-dg[1])<=12?'，双方接近':'，攻势有别')+'。'):'')
          +(sh?(' 主队射正 <b class="amber">'+sh[0]+'</b> 次，客队射正 <b class="cyan">'+sh[1]+'</b> 次。'):(ana.momentum?esc(ana.momentum.note):'当前场面统计持续更新中，可随时向 DeepSeek 追问。'));
        sec2=ana.moves.length
          ?esc(ana.moves.join('；'))+'。'
          :(a.ou?('大小 <b>'+esc(a.ou.line)+'</b> 当前大 <b class="rose">'+a.ou.over+'</b> / 小 <b class="mint">'+a.ou.under+'</b>'+(a.ah?'，让球 '+esc(a.ah.line)+' @'+a.ah.home:'')+'。'):'暂未检测到大幅变盘异动。');
      }
      put('#chatBox',
        '<div class="brief-card">'
          +'<div class="brief-hdr"><span>赛况摘要</span><span class="muted">'+now().slice(0,5)+'</span></div>'
          +'<div class="brief-body">'+summary+'</div>'
          +'<div class="brief-sec"><div class="brief-sec-title"><span class="brief-num">01</span><span>进攻表现</span></div><div class="brief-body">'+sec1+'</div></div>'
          +'<div class="brief-sec"><div class="brief-sec-title"><span class="brief-num">02</span><span>盘口变化</span></div><div class="brief-body">'+sec2+'</div></div>'
          +'<button class="brief-risk-btn" onclick="sendAiMessage(\'请重点指出本场比赛最关键的爆冷风险、诱盘陷阱以及是否适合放入串关单？\')"><span>⚠ 风险提示</span><span>›</span></button>'
        +'</div>'
      );
      return;
    }
    put('#chatBox','<div class="brief-card"><div class="brief-hdr"><span>赛况摘要</span><span class="muted">'+now().slice(0,5)+'</span></div><div class="brief-body">请先在左侧选择运动分类与赛事，即可实时查看赔率走势、场面统计并调用 DeepSeek 生成专业研报。</div></div>');
    return;
  }
  put('#chatBox',list.map(m=>{
    let thinkHtml=m.reasoning?'<details class="ai-think"><summary>🧠 DeepSeek 深度推理过程</summary><div style="margin-top:5px;white-space:pre-wrap">'+esc(m.reasoning)+'</div></details>':'';
    return '<div class="msg '+(m.role==='user'?'user':'ai')+'"><div class="meta"><span>'+(m.role==='user'?'我':('✦ '+(m.model||'AI')))+'</span><span>'+m.at+'</span></div>'+thinkHtml+'<div>'+(m.role==='user'?esc(m.content).replace(/\n/g,'<br>'):renderMd(m.content))+'</div></div>';
  }).join(''));
  let box=$('#chatBox');box.scrollTop=box.scrollHeight;
}
function clearChat(){
  let key=workspace==='parlay'?'__parlay__':(chosenMatch||'__global__');
  chatByMatch.delete(key);
  renderChat();
}

async function sendAiMessage(userText,customSys=null,chatBucket=null){
  if(aiBusy)return;
  let aiUrl=$('#ai_url').value.trim(),aiKey=$('#ai_key').value.trim(),aiModel=$('#ai_model').value.trim();
  if(!aiUrl||!aiModel){openAiModal();put('#aiCfgHint','请先选择 DeepSeek 预设并填好 API Key');return}
  if(!aiKey&&!aiUrl.includes('127.0.0.1')&&!aiUrl.includes('localhost')){
    openAiModal();put('#aiCfgHint','请先填写 DeepSeek API Key（在 platform.deepseek.com 申请）');return;
  }
  switchAside('ai');
  let key=chatBucket||(workspace==='parlay'?'__parlay__':(chosenMatch||'__global__'));
  let list=chatByMatch.get(key)||[];
  list.push({role:'user',content:userText,at:now().slice(0,5)});chatByMatch.set(key,list);renderChat();
  let sys=customSys||('你是一名资深足球盘口量化分析师。请严格基于提供的实时/早盘比分、欧赔/亚盘/大小球、欧亚转换结果、泊松预期进球、场面动能、变盘轨迹以及懂球帝基本面资料进行专业分析，禁止编造未提供的数据。请分模块输出：1) 盘面核心定性；2) 欧亚吻合度与泊松/场面动能解读；3) 大小球/让球倾向观察与关键风险点。结尾附简短风险提示。\n\n'+buildAiContext(matches.get(chosenMatch)));
  let apiMsgs=[{role:'system',content:sys},...list.slice(-8).map(m=>({role:m.role==='user'?'user':'assistant',content:m.content}))];
  aiBusy=true;$('#aiSendBtn').disabled=true;
  list.push({role:'assistant',content:aiModel.includes('reasoner')?'DeepSeek-R1 正在深度推理盘口与概率模型…':'正在调用 '+aiModel+' 生成盘口研报…',model:aiModel,at:now().slice(0,5)});renderChat();
  try{
    let res=await invoke('ai_analyze',{aiUrl,aiKey,aiModel,messages:apiMsgs});
    list[list.length-1]={role:'assistant',content:res.content||'（空响应）',reasoning:res.reasoning||'',model:res.model||aiModel,at:now().slice(0,5)};
  }catch(e){
    list[list.length-1]={role:'assistant',content:'⚠️ 请求失败：'+(typeof e==='string'?e:String(e)),model:'错误',at:now().slice(0,5)};
  }finally{aiBusy=false;$('#aiSendBtn').disabled=false;renderChat()}
}
function askAi(mode){
  if(!matches.get(chosenMatch)&&!linkedDqdContext){show('请先选中一场比赛，或在懂球帝资料页点击「注入给 AI」');return}
  const map={
    full:'请结合实时/赛前盘口、欧亚转换对比、泊松预期进球、场面动能和懂球帝基本面，输出一份完整的本场盘口深度研报。',
    ea:'请重点剖析本场的欧赔隐含概率与实际亚盘让球是否吻合，是否存在机构深盘力挺或浅盘诱盘迹象。',
    ou:'请结合当前比分、比赛分钟数/泊松预期进球、射正与危攻节奏和大小球水位，分析进球节奏与大小球倾向。',
    move:'请解读当前采集到的变盘轨迹与水位异动信号，分析市场资金流向与风险点。'
  };
  sendAiMessage(map[mode]||map.full,null,chosenMatch||'__global__');
}
function sendCustomAi(){let t=$('#aiPrompt').value.trim();if(!t)return;$('#aiPrompt').value='';sendAiMessage(t)}

function aiAuditParlay(){
  if(!parlayLegs.length){show('请先至少选择 1 场比赛加入串关单');return}
  let math=calcParlayMath();
  let legLines=parlayLegs.map((l,i)=>{
    let m=matches.get(l.matchKey);
    let ana=m?analyzeMatch(m,l.matchKey):null;
    return (i+1)+') ['+(l.isLive?'滚球':'未开赛')+'] '+l.league+' | '+l.home+' vs '+l.away
      +' | 所选: '+l.label+' @'+l.odd.toFixed(2)+' (去水概率 '+(l.fairProb*100).toFixed(1)+'%)'
      +(ana?.eaCompare?' | 欧亚:'+ana.eaCompare.verdict:'')
      +(ana?.momentum?' | 动能:'+ana.momentum.hPct+':'+ana.momentum.aPct:'')
      +(ana?.poisson?' | 泊松λ:'+ana.poisson.lamH+':'+ana.poisson.lamA:'');
  }).join('\n');
  let sys='你是一名专业的足球串关风险控制专家。请严格基于用户已选的串关单数据进行体检：1) 整体胜率、综合赔率与抽水复利损耗评估；2) 逐关定位「最稳胆材」与「最易爆冷的雷关」；3) 检查同联赛/同开赛时段相关性或浅盘陷阱；4) 给出具体优化建议（如是否降串改容错 M串N、剔除哪一关）。禁止编造数据。\n\n【当前串关单】\n过关方式：'+math.mode.label+' | 全中赔率：'+math.n1Odd+' | 理论胜率：'+math.fairWinPct+'% | 抽水复利损耗：-'+math.vigDragPct+'%\n'+legLines;
  sendAiMessage('请对当前 '+parlayLegs.length+' 场串关单做全面风控体检，指出最稳胆材和最危险雷关，并给出容错优化建议。',sys,'__parlay__');
}

async function aiRecommendParlay(style='balanced'){
  // Gather candidate real-football matches across live + today + early
  let hasAuth=!!($('#token').value.trim()&&$('#cuid').value.trim())&&!authExpired;
  if(!matches.size&&hasAuth){
    await Promise.allSettled([syncBoard('live'),syncBoard('today')]);
  }
  let pool=[...matches.entries()].filter(([,m])=>!m.isElec&&(m.prices||m.ah||m.ou));
  if(pool.length<2){
    show('当前真实足球盘口不足 2 场，请先点击左侧「今日未开」或「早盘未开」加载赛事后再试！');
    return;
  }
  // Quantitative pre-screening: score by return rate + Euro-Asian support + liquid odds band
  let scored=pool.map(([k,m])=>{
    let ana=analyzeMatch(m,k);
    let score=(ana.h2hInfo?ana.h2hInfo.ret:92)+(ana.eaCompare?.tone==='ok'?4:0)+(m.mc>80?3:0)+(/欧冠|英超|西甲|意甲|德甲|法甲|欧联/.test(m.league)?5:0);
    return {k,m,ana,score};
  }).sort((a,b)=>b.score-a.score).slice(0,18);

  let targetN=style==='safe'?2:style==='high'?4:3;
  let styleDesc=style==='safe'?'稳健 2串1（优先高去水胜率、赔率 1.35~1.85、欧亚吻合或深盘力挺）':style==='high'?'博高赔 4串1（追求总赔率 8~20 倍，结合盘口价值与让球/大小球机会）':'均衡 3串1（兼顾胜率与赔率，目标综合赔率 3.5~7.0）';
  let candText=scored.map(({m,ana})=>
    'MID='+m.mid+' | '+(m.isPre?'未开赛 '+m.ko?.label:'滚球 '+m.stage+' '+m.score)+' | '+m.league+' | '+m.home+' vs '+m.away
    +(m.prices?' | 1X2:['+m.prices.join(',')+'] 返还'+ana.h2hInfo?.ret+'%':'')
    +(m.ah?' | 让球('+m.ah.line+'):['+m.ah.home+','+m.ah.away+']':'')
    +(m.ou?' | 大小('+m.ou.line+'):['+m.ou.over+','+m.ou.under+']':'')
    +(ana.eaCompare?' | 欧亚:'+ana.eaCompare.verdict:'')
  ).join('\n');

  let sys='你是足球量化串关顾问。请从下方候选真实足球赛事中严格挑选 '+targetN+' 场组成「'+styleDesc+'」方案，禁止编造候选列表中不存在的赛事或赔率。\n'
    +'请先用清晰 Markdown 给出每关入选理由、综合赔率与风控提示，最后**必须**附带一个如下格式的机器可读代码块以便用户一键导入串关单：\n'
    +'```parlay-json\n[{"mid":"赛事MID","home":"主队","mkt":"h2h或ah或ou","pick":"主胜/平局/客胜 或 主 -0.5 / 大 2.5","label":"简短选项名","odd":1.85}]\n```\n\n【候选赛事池】\n'+candText;

  sendAiMessage('请基于当前已加载的真实足球盘口，为我智能筛选一套「'+styleDesc+'」方案。',sys,'__parlay__');
}

// ================================================================
// 7. Login, Config Persistence & Local Preview
// ================================================================
async function openLogin(switchAccount=false){
  let url=$('#login_url').value.trim()||'https://www.9nsyvg.vip:6443/game/sport/ob?enName=YBTY';
  if(url.startsWith('https://9nsyvg.vip:'))url=url.replace('https://9nsyvg.vip:','https://www.9nsyvg.vip:');
  let oldTok=$('#token').value.trim();
  let ignoreToken=(switchAccount||authExpired)&&oldTok?oldTok:null;
  try{
    await invoke('open_login_window',{url,ignoreToken});
    if(switchAccount&&typeof showToast==='function'){
      showToast('切换账号模式','请在登录窗内退出原账号并登录新账号，新会话验证通过后自动关闭','🔄',{duration:5000});
    }
  }catch(e){show('打开登录窗口失败：'+esc(e))}
}
async function closeLogin(){try{await invoke('close_login_window')}catch{}}
function toggleToken(){let t=$('#token');t.type=t.type==='password'?'text':'password';put('#eye',t.type==='password'?'显示':'隐藏')}

let cfgTimer=null;
async function saveConfig(manual=false){
  clearTimeout(cfgTimer);
  try{
    let p=await invoke('save_config',{config:{
      token:$('#token').value.trim(),cuid:$('#cuid').value.trim(),mid:$('#mid').value.trim(),
      headers:$('#headers').value,login_url:$('#login_url').value.trim(),
      ai_url:$('#ai_url').value.trim(),ai_key:$('#ai_key').value.trim(),ai_model:$('#ai_model').value.trim()
    }});
    put('#cfgState',(manual?'已保存 · ':'自动保存 · ')+now());$('#cfgState').title=p;freshness();syncQuickModelSelect();
  }catch(e){put('#cfgState',esc(typeof e==='string'?e:'保存失败'))}
}
async function loadConfig(silent=false){
  if(!bymEnabled)return false;
  try{
    let c=await invoke('load_config');
    let prevT=$('#token').value,prevC=$('#cuid').value;
    for(let k of ['token','cuid','mid','headers','login_url','ai_url','ai_key','ai_model']){
      if(typeof c[k]==='string'&&c[k])$('#'+k).value=c[k];
    }
    if(!$('#login_url').value||$('#login_url').value.startsWith('https://9nsyvg.vip:'))$('#login_url').value='https://www.9nsyvg.vip:6443/game/sport/ob?enName=YBTY';
    if(!$('#ai_url').value)$('#ai_url').value=AI_PRESETS.deepseek.url;
    if(!$('#ai_model').value)$('#ai_model').value=AI_PRESETS.deepseek.model;
    if(!silent){put('#cfgState',c.token&&c.cuid?'已加载本地配置':'待登录');$('#cfgState').title=c.path||''}
    let changed=!!(c.token&&c.cuid&&(c.token!==prevT||c.cuid!==prevC));
    if(changed){authExpired=false;lastAuthErr=''}
    freshness();
    syncQuickModelSelect();
    return changed;
  }catch{return false}
}

async function unpack(obj){
  if(!obj||typeof obj!=='object'||!Object.hasOwn(obj,'code'))return {value:obj,method:'普通 JSON'};
  if(String(obj.code)!=='0000000')throw '业务错误码 '+String(obj.code).slice(0,40);
  if(obj.data==null)throw '缺少 data';
  if(typeof obj.data!=='string')return {value:obj.data,method:'明文 data'};
  let data=obj.data.trim();
  if(data.startsWith('[')||data.startsWith('{'))return {value:JSON.parse(data),method:'JSON 字符串'};
  let raw=atob(data),chunks=[],total=0;
  const input=Uint8Array.from(raw,x=>x.charCodeAt(0));
  const reader=new Blob([input]).stream().pipeThrough(new DecompressionStream('gzip')).getReader();
  for(;;){const {value,done}=await reader.read();if(done)break;total+=value.length;chunks.push(value)}
  return {value:JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(await new Blob(chunks).arrayBuffer())),method:'Base64 → Gzip · '+total+' B'};
}
function sample(v,d=0,depth=0){
  if(v===null||typeof v!=='object')return typeof v==='string'?v.slice(0,120)+(v.length>120?'…':''):v;
  if(depth>8)return '…';if(Array.isArray(v))return d>2?'[数组 × '+v.length+']':v.slice(0,2).map(x=>sample(x,d,depth+1));
  if(d>=3)return '[对象 · '+Object.keys(v).length+' 字段]';
  let r=Object.create(null),ks=Object.keys(v);
  for(let k of ks.slice(0,60))r[k]=/token|secret|password|authorization|cookie|requestid|checkid/i.test(k)?'已隐藏':sample(v[k],d+1,depth+1);
  return r;
}
const SECRET=/^(token|secret|password|authorization|cookie|session|requestid|checkid)$/i;
function remember(source,res,req){
  let full=JSON.stringify(res.value,(k,v)=>k&&SECRET.test(k)?'已隐藏':v,2)??'空';
  let brief=JSON.stringify(sample(res.value),null,2)??'空';
  let head=req?'// '+(req.url||'').replace(/t=\d+/,'t=…')+'\n'+(req.headers||[]).map(h=>'// '+h).join('\n')+'\n':'';
  previews.set(source,{full:full.length>2000000?full.slice(0,2000000)+'…':full,raw:full,brief:brief.slice(0,60000),head,method:res.method,time:now()});
  put('#snap',[...previews.keys()].map(k=>'<option>'+esc(k)+'</option>').join(''));
  $('#snap').value=source;displaySample();
}
function displaySample(){
  const s=previews.get($('#snap').value);
  $('#sampleText').textContent=s?(fullMode?s.head+s.full:s.brief):'尚无解析记录';
  $('#sampleStatus').textContent=s?s.time+' · '+s.method:'可粘贴完整响应或导入 JSON';
  put('#modeBtn',fullMode?'切换摘要':'完整明文');
}
function toggleMode(){fullMode=!fullMode;displaySample()}
async function copyPlain(){const s=previews.get($('#snap').value);if(!s)return;await navigator.clipboard.writeText(s.raw);$('#sampleStatus').textContent='已复制 '+s.raw.length+' 字符'}
function revealDecoded(){if(!lastDecoded)return;$('#snap').value=lastDecoded;displaySample();if(!$('#inspect').open)$('#inspect').showModal()}
function inspectData(){importMode=false;put('#panelTitle','解压后明文 JSON 预览');displaySample();$('#inspect').showModal()}
function openImport(){stopAuto();inspectData();importMode=true;put('#panelTitle','导入 JSON');$('#rawInput').focus()}
async function processText(text,add=false){
  try{
    let res=await unpack(JSON.parse(text.trim()));remember('本地导入',res);$('#rawInput').value='';
    if(add){let [n,p]=absorb(res.value,'本地导入','__all__');$('#sampleStatus').textContent+=' · 已导入 '+n+' 场 / '+p+' 盘口'}
  }catch(e){$('#sampleStatus').textContent=String(e)}
}

// ================================================================
// 8. Event Binding & Boot
// ================================================================
window.addEventListener('DOMContentLoaded',()=>{
  $('#file').onchange=e=>{let f=e.target.files[0];if(!f)return;let r=new FileReader;r.onload=()=>{localStorage.logo=r.result;updateLogo()};r.readAsDataURL(f)};
  $('#import').onchange=async e=>{let f=e.target.files[0];e.target.value='';if(!f)return;if(!$('#inspect').open)inspectData();await processText(await f.text(),true)};
  $('#aiPrompt').addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();sendCustomAi()}});
  for(let id of ['#token','#cuid','#mid','#headers','#login_url']){
    $(id).addEventListener('input',()=>{clearTimeout(cfgTimer);put('#cfgState','未保存…');cfgTimer=setTimeout(()=>saveConfig(false),800)});
  }
  if(window.__TAURI__?.event?.listen){
    window.__TAURI__.event.listen('auth-synced',e=>{
      let d=e.payload||{};
  if(!bymEnabled)return false;
      if(d.token)$('#token').value=d.token;
      if(d.cuid)$('#cuid').value=d.cuid;
      if(d.token&&d.cuid){
        authExpired=false;
        lastAuthErr='';
        put('#cfgState','已自动同步 · '+now());
        freshness();
        if(typeof showToast==='function')showToast('✓ 开云登录态已同步','账号 '+d.cuid+' · 正在同步滚球与今日未开赛盘口','⚡');
        syncBoard('live');
        syncBoard('today');
      }else{
        freshness();
      }
    });
  }
  window.addEventListener('focus',()=>{loadConfig(true).then(ch=>{if(ch&&appMode==='betting'){syncBoard('live');syncBoard('today')}})});
  $('#q').addEventListener('input',()=>{syncSearchClearBtn();if(searchMode==='odds')render()});
  $('#q').addEventListener('keydown',e=>{
    if(e.key==='Enter'&&searchMode==='dqd'){e.preventDefault();runGlobalSearch()}
    else if(e.key==='Escape'&&appMode==='hub'){toggleHubSearch(false)}
  });
  let tb=$('#titlebar');
  let topResize=$('#winResizeN');
  let lastTopClickTs=0, lastTopClickX=0, lastTopClickY=0;
  function bindTopDragOrMax(el, isTopEdge){
    if(!el)return;
    el.addEventListener('mousedown',e=>{
      if(e.button!==0)return;
      if(!isTopEdge&&e.target.closest('button,input,select,a,.brand-box'))return;
      const now=Date.now();
      const isDbl=(e.detail>=2)||(now-lastTopClickTs<380&&Math.hypot(e.clientX-lastTopClickX,e.clientY-lastTopClickY)<=10);
      if(isDbl){
        e.preventDefault();
        lastTopClickTs=0;
        winAction('max');
        return;
      }
      lastTopClickTs=now;lastTopClickX=e.clientX;lastTopClickY=e.clientY;
      const sx=e.clientX, sy=e.clientY;
      const wantResize=!document.body.classList.contains('win-maximized')&&(isTopEdge||sy<=6);
      const resizeDir=sx<=14?'nw':(sx>=window.innerWidth-14?'ne':'n');
      let started=false;
      const onMove=ev=>{
        if(started)return;
        if((ev.buttons&1)===0){cleanup();return}
        if(Math.hypot(ev.clientX-sx,ev.clientY-sy)>=4){
          started=true;
          cleanup();
          if(wantResize)startWinResize(resizeDir);
          else invoke('win_start_drag').catch(()=>{});
        }
      };
      const cleanup=()=>{
        window.removeEventListener('mousemove',onMove,true);
        window.removeEventListener('mouseup',cleanup,true);
        window.removeEventListener('blur',cleanup);
      };
      window.addEventListener('mousemove',onMove,true);
      window.addEventListener('mouseup',cleanup,true);
      window.addEventListener('blur',cleanup);
    });
    el.addEventListener('dblclick',e=>{
      if(!isTopEdge&&e.target.closest('button,input,select,a,.brand-box'))return;
      if(Date.now()-lastTopClickTs<120)return;
      e.preventDefault();
      winAction('max');
    });
  }
  bindTopDragOrMax(tb,false);
  bindTopDragOrMax(topResize,true);
  window.addEventListener('keydown',e=>{
    const inEditable=!!(e.target&&typeof e.target.closest==='function'&&e.target.closest('input,textarea'));
    if(e.ctrlKey&&e.key.toLowerCase()==='k'){e.preventDefault();if(appMode==='hub')toggleHubSearch(true);else $('#q').focus();return}
    if(appMode==='hub'){
      if(e.altKey&&e.key==='ArrowLeft'){e.preventDefault();if(typeof goHubBack==='function')goHubBack();return}
      if(e.key==='Escape'&&!inEditable&&!document.querySelector('dialog[open]')){
        if(typeof closeAllHubPopovers==='function'&&closeAllHubPopovers())return;
        if(dqdTab==='detail'&&typeof goHubBack==='function'){e.preventDefault();goHubBack();return}
      }
      if(dqdTab==='home'&&!inEditable){
        if(e.key==='ArrowLeft')stepMcSpotlight(-1);
        else if(e.key==='ArrowRight')stepMcSpotlight(1);
      }
    }
  });
  window.addEventListener('mouseup',e=>{
    if(e.button===3&&appMode==='hub'&&!document.querySelector('dialog[open]')){
      e.preventDefault();
      if(typeof goHubBack==='function')goHubBack();
    }
  });
  let maxSyncTimer=null;
  window.addEventListener('resize',()=>{
    if(typeof syncGameOverlay==='function')syncGameOverlay();
    clearTimeout(maxSyncTimer);
    maxSyncTimer=setTimeout(syncWinMaxIcon,140);
  });
  if(window.ResizeObserver&&$('#hubWsBody')){
    new ResizeObserver(()=>{if(typeof syncGameOverlay==='function')syncGameOverlay()}).observe($('#hubWsBody'));
  }
  document.querySelectorAll('dialog').forEach(d=>d.addEventListener('close',()=>{if(typeof syncGameOverlay==='function')syncGameOverlay()}));

  // Boot into 踢你妈 Football Hub + play dual-identity launch intro while live data loads underneath
  units();
  setAppMode('hub',true);
  setInterval(freshness,1000);
  loadConfig(true);
  loadHubHome();
  if(typeof startHubBackgroundLoops==='function')startHubBackgroundLoops();
  if(typeof DqdPro!=='undefined')DqdPro.initWindowUx();
  if(window.SevenMotion&&typeof window.SevenMotion.launchIntro==='function'){
    window.SevenMotion.launchIntro({duration:2850});
  }
  requestAnimationFrame(()=>requestAnimationFrame(()=>{invoke('win_show').then(syncWinMaxIcon).catch(()=>{})}));
});

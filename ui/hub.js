// ================================================================
// GREEN PITCH FOOTBALL HUB · 概念图 1:1 比赛中心 + 联赛官方徽标
// ================================================================

const HUB_LEAGUES=[
  {cid:'4',name:'英超',full:'英超联赛',en:'Premier League',tag:'ENG',newsTab:'3',logo:'leagues/4.png',badgeMode:'pl'},
  {cid:'3',name:'西甲',full:'西甲联赛',en:'La Liga',tag:'ESP',newsTab:'5',logo:'leagues/3.png',badgeMode:'vivid'},
  {cid:'9',name:'意甲',full:'意甲联赛',en:'Serie A',tag:'ITA',newsTab:'4',logo:'leagues/9.png',badgeMode:'vivid'},
  {cid:'5',name:'德甲',full:'德甲联赛',en:'Bundesliga',tag:'GER',newsTab:'6',logo:'leagues/5.png',badgeMode:'light'},
  {cid:'12',name:'法甲',full:'法甲联赛',en:'Ligue 1',tag:'FRA',newsTab:'120',logo:'leagues/12.png',badgeMode:'vivid'},
  {cid:'6',name:'欧冠',full:'欧洲冠军联赛',en:'Champions League',tag:'UCL',newsTab:'120',logo:'leagues/6.png',badgeMode:'dark'},
  {cid:'14',name:'欧联',full:'欧罗巴联赛',en:'Europa League',tag:'UEL',newsTab:'120',logo:'leagues/14.png',badgeMode:'dark'},
  {cid:'43',name:'中超',full:'中超联赛',en:'CSL',tag:'CHN',newsTab:'56',logo:'leagues/43.png',badgeMode:'light'},
  {cid:'197',name:'沙特联',full:'沙特职业联赛',en:'Saudi Pro',tag:'KSA',newsTab:'57',logo:'leagues/197.png',badgeMode:'light'}
];

const NEWS_CHANNELS=[
  {id:'1',name:'🔥 头条'},
  {id:'video',name:'🎬 官方视频'},
  {id:'3',name:'英超',cid:'4'},
  {id:'5',name:'西甲',cid:'3'},
  {id:'4',name:'意甲',cid:'9'},
  {id:'6',name:'德甲',cid:'5'},
  {id:'56',name:'中超',cid:'43'},
  {id:'120',name:'国际 / 欧冠',cid:'6'},
  {id:'55',name:'深度专栏'},
  {id:'11',name:'比赛集锦'},
  {id:'57',name:'五洲足坛',cid:'197'}
];

// 各联赛重点流量豪门名单（例如西甲仅保留皇马、巴萨、马竞）
const MARQUEE_BY_LEAGUE={
  '西甲':['皇家马德里','皇马','巴塞罗那','巴萨','马德里竞技','马竞'],
  '西班牙甲级联赛':['皇家马德里','皇马','巴塞罗那','巴萨','马德里竞技','马竞'],
  '西班牙国王杯':['皇家马德里','皇马','巴塞罗那','巴萨','马德里竞技','马竞'],
  '西超杯':['皇家马德里','皇马','巴塞罗那','巴萨','马德里竞技','马竞'],
  '英超':['曼城','曼彻斯特城','阿森纳','利物浦','曼联','曼彻斯特联','切尔西','热刺','托特纳姆热刺'],
  '英足总杯':['曼城','阿森纳','利物浦','曼联','切尔西','热刺','托特纳姆热刺'],
  '英联杯':['曼城','阿森纳','利物浦','曼联','切尔西','热刺','托特纳姆热刺'],
  '意甲':['国际米兰','国米','AC米兰','米兰','尤文图斯','尤文','那不勒斯','罗马'],
  '意大利杯':['国际米兰','国米','AC米兰','尤文图斯','尤文','那不勒斯','罗马'],
  '德甲':['拜仁慕尼黑','拜仁','多特蒙德','多特','勒沃库森'],
  '德国杯':['拜仁慕尼黑','拜仁','多特蒙德','多特','勒沃库森'],
  '法甲':['巴黎圣日耳曼','巴黎'],
  '法国杯':['巴黎圣日耳曼','巴黎'],
  '沙特联':['利雅得胜利','利雅得新月','吉达联合'],
  '美职联':['迈阿密国际'],
  '中超':['上海海港','上海申花','山东泰山','北京国安','成都蓉城'],
  '足协杯':['上海海港','上海申花','山东泰山','北京国安','成都蓉城']
};

const MARQUEE_GLOBAL=[
  '皇家马德里','皇马','巴塞罗那','巴萨','马德里竞技','马竞',
  '曼城','阿森纳','利物浦','曼联','切尔西','热刺','托特纳姆热刺',
  '国际米兰','国米','AC米兰','尤文图斯','尤文','那不勒斯','罗马',
  '拜仁慕尼黑','拜仁','多特蒙德','多特','勒沃库森',
  '巴黎圣日耳曼','利雅得胜利','利雅得新月','迈阿密国际',
  '上海海港','上海申花','山东泰山','北京国安','成都蓉城',
  '阿根廷','法国','英格兰','西班牙','巴西','德国','葡萄牙','荷兰','意大利','中国','日本','韩国'
];

const NON_FOOTBALL_RE=/NBA|CBA|WNBA|NCAA|NBL|KBL|BBL|VTB|ACB|欧篮|男篮|女篮|篮|排球|网球|斯诺克|台球|乒乓|羽毛球|高尔夫|棒球|MLB|NFL|NHL|冰球|F1|UFC|电竞|LPL|KPL/i;
const BIG5_LEAGUE_RE=/^(英超|西甲|意甲|德甲|法甲|英格兰超级|西班牙甲级|意大利甲级|德国甲级|法国甲级)/;
const UEFA_CUP_RE=/欧冠|欧联|欧协联|欧洲超级杯|世俱杯|亚冠/;
const NATIONAL_TEAM_RE=/世界杯|欧洲杯|世预赛|欧国联|美洲杯|亚洲杯|非洲杯|中北美|国际友谊|奥运会|联合会杯|国家队|东亚杯|U23|U20|U19|U17|女足世界杯|欧青赛/;

function classifyLeagueTier(compName){
  let c=String(compName||'').trim();
  if(BIG5_LEAGUE_RE.test(c))return 'big5';
  if(NATIONAL_TEAM_RE.test(c))return 'nat';
  if(UEFA_CUP_RE.test(c))return 'uefa';
  return 'other';
}
function tierRank(compName){
  let t=classifyLeagueTier(compName);
  if(t==='big5'){
    let idx=HUB_LEAGUES.findIndex(l=>compName.includes(l.name));
    return idx>=0?idx:5;
  }
  if(t==='uefa')return 10+(compName.includes('欧冠')?0:compName.includes('欧联')?1:2);
  if(t==='nat')return 20;
  let idx=HUB_LEAGUES.findIndex(l=>compName.includes(l.name));
  return idx>=0?(30+idx):50;
}

function renderLeaguePopoverMenu(items,activeVal,onPickExpr,dirCls='up'){
  // items: [{ name, val, count, dateTag, isOtherDay }]
  const sortItems=arr=>[...arr].sort((a,b)=>tierRank(a.name)-tierRank(b.name)||b.count-a.count);
  let big5Uefa=sortItems(items.filter(x=>{let t=classifyLeagueTier(x.name);return t==='big5'||t==='uefa'}));
  let national=sortItems(items.filter(x=>classifyLeagueTier(x.name)==='nat'));
  let todayOther=sortItems(items.filter(x=>classifyLeagueTier(x.name)==='other'&&!x.isOtherDay));
  let weekOther=sortItems(items.filter(x=>classifyLeagueTier(x.name)==='other'&&x.isOtherDay));

  const renderRow=(it)=>{
    let tier=classifyLeagueTier(it.name);
    let lg=findLeagueByComp(it.name);
    let hlCls=tier==='big5'?'hl-big5':tier==='nat'?'hl-nat':tier==='uefa'?'hl-uefa':'';
    let on=activeVal===it.name;
    let badge=tier==='big5'?'<span class="lg-tag big5">五大</span>'
      :tier==='nat'?'<span class="lg-tag nat">国家队</span>'
      :tier==='uefa'?'<span class="lg-tag uefa">欧战</span>':'';
    let dtPill=it.dateTag?'<span class="lg-tag dt">'+esc(it.dateTag)+'</span>':'';
    let ico=lg?leagueIconHtml(lg,18):(tier==='nat'?'<span style="width:18px;text-align:center;font-size:13px">🌍</span>':'<span style="width:18px;text-align:center;font-size:11px;opacity:.55">⚽</span>');
    return '<button class="lg-pop-item '+hlCls+(on?' on':'')+'" onclick="event.stopPropagation();'+onPickExpr+'(\''+qEsc(it.val)+'\')">'
      +ico+'<span class="lp-nm">'+esc(it.name)+'</span>'+badge+dtPill+'<span class="lp-cnt">'+it.count+'场</span></button>';
  };

  let html='<div class="lg-pop-menu '+dirCls+'" onclick="event.stopPropagation()">'
    +'<button class="lg-pop-item'+(!activeVal?' on':'')+'" onclick="event.stopPropagation();'+onPickExpr+'(\'\')">'
    +'<span style="width:18px;text-align:center">✦</span><span class="lp-nm">全部联赛</span><span class="lp-cnt">'+items.length+'项</span></button>';
  if(big5Uefa.length){
    html+='<div class="lg-pop-sec gold">★ 五大联赛 &amp; 欧战</div>'+big5Uefa.map(renderRow).join('');
  }
  if(national.length){
    html+='<div class="lg-pop-sec cyan">🌍 国家队赛事</div>'+national.map(renderRow).join('');
  }
  if(todayOther.length){
    html+='<div class="lg-pop-sec">⚽ '+(weekOther.length?'当日其他赛事':'其他联赛与杯赛')+'</div>'+todayOther.map(renderRow).join('');
  }
  if(weekOther.length){
    html+='<div class="lg-pop-sec">📅 本周其他比赛日（选后自动跳转）</div>'+weekOther.slice(0,18).map(renderRow).join('');
  }
  return html+'</div>';
}

function isFootballMatch(m){
  if(!m||!m.team_A_name||!m.team_B_name)return false;
  return !NON_FOOTBALL_RE.test(m.competition_name||'');
}
function teamMatchesList(name,list){
  let n=String(name||'');
  return list.some(k=>n===k||n.includes(k));
}
function isMarqueeMatch(m){
  if(!isFootballMatch(m))return false;
  let comp=String(m.competition_name||'').trim();
  let a=String(m.team_A_name||''), b=String(m.team_B_name||'');
  for(let [lg,clubs] of Object.entries(MARQUEE_BY_LEAGUE)){
    if(comp.includes(lg))return teamMatchesList(a,clubs)||teamMatchesList(b,clubs);
  }
  return teamMatchesList(a,MARQUEE_GLOBAL)||teamMatchesList(b,MARQUEE_GLOBAL);
}

// Official League Emblem Helpers
function findLeagueByComp(compName){
  let c=String(compName||'');
  return HUB_LEAGUES.find(l=>c.includes(l.name)||c.includes(l.full))||null;
}
function leagueIconHtml(league,size=24){
  if(!league?.logo)return '';
  let m=league.badgeMode||'light';
  let boxCls='lg-ico-box'+(m==='light'?' light-bg':'');
  let imgCls=m==='pl'?'pl-true':m==='vivid'?'vivid-dark':'';
  return '<span class="'+boxCls+'" style="width:'+size+'px;height:'+size+'px"><img class="'+imgCls+'" src="'+esc(league.logo)+'" alt="'+esc(league.name)+'"></span>';
}
function leagueHeroIconHtml(compName){
  let lg=findLeagueByComp(compName);
  if(!lg?.logo)return '';
  let m=lg.badgeMode||'light';
  if(m==='pl')return '<img class="lg-ico-hero pl-true" src="'+esc(lg.logo)+'" alt="'+esc(lg.name)+'">';
  if(m==='vivid')return '<img class="lg-ico-hero vivid-dark" src="'+esc(lg.logo)+'" alt="'+esc(lg.name)+'">';
  if(m==='dark')return '<img class="lg-ico-hero" style="border-radius:7px" src="'+esc(lg.logo)+'" alt="'+esc(lg.name)+'">';
  return '<img class="lg-ico-hero light-pill" src="'+esc(lg.logo)+'" alt="'+esc(lg.name)+'">';
}
function formatCnDateWeekday(iso){
  let d=new Date(iso+'T00:00:00+08:00');
  if(Number.isNaN(d.getTime()))return iso;
  let w=['周日','周一','周二','周三','周四','周五','周六'][d.getDay()];
  return (d.getMonth()+1)+'月'+d.getDate()+'日　'+w;
}

// Hub State
let dqdTab='home'; // 'home'(比赛中心) | 'matches'(本周赛程) | 'directory'(积分榜/球队与球员) | 'news'(新闻) | 'game'(足一把) | 'fav'(关注) | 'search' | 'detail'
let dqdQuery='',dqdSearchData=null,dqdMatchesData=null,dqdDate=todayStr(),dqdMatchFilter='marquee';
let mcIndex=0,mcOnlyMarquee=true,mcLeagueFilter='',mcLgMenuOpen=false;
let mcHeroStyle=localStorage.mcHeroStyle||'star'; // 'star' (当家球星半身照) | 'crest' (摇曳队徽)
const teamStarCache=new Map();
let schSelectedId='',schLeagueFilter='',schLgMenuOpen=false;
let dqdLeagueCid='4',dqdLeagueTab='standings',dqdLeagueData=null;
let dirSelectedTeamKey='',dirStandSort='pts',dirShowAll=false,dirLeagueMenuOpen=false,dirSeasonMenuOpen=false,dirRoundMenuOpen=false,dqdSeasonId='',dirScheduleRound='recent';
let dqdNewsTab='1',dqdNewsData=null,dqdNewsLoadingMore=false;
let dqdDetailData=null,dqdDetailSubTab='squad',mdShowAllHome=false,mdShowAllAway=false,plSubTab='overview';
let tmPosFilter='all',tmSearchQ='',tmViewMode='grid',tmSortMode='num',tmSchFilter='all';
let comparedPlayer=null;
let sceneTransSeq=0,sceneTransTimer=null,lastSceneKey='',plLastAnimId='',tmLastAnimId='',mdLastAnimId='';
let hubAutoRefresh=(localStorage.hubAutoRefresh!=='0'),hubLastAutoSync='',prefetchTimer=null,hubLoopsStarted=false;
const remindedMatchNotified=new Set();
let dqdGameUrl='https://zuyiba.pages.dev/',dqdGameActive=false,dqdGameEverCreated=false;
let dqdBusy=false,dqdReqSeq=0;
const dqdLeagueCache=new Map();
const dqdStandingsCache=new Map();
const dqdSeasonsCache=new Map();
const dqdNewsCache=new Map();
const dqdDetailCache=new Map();
const playerCutoutCache=new Map();
const hubHistory=[];
const hubFavMatches=new Map(JSON.parse(localStorage.hubFavMatches||'[]'));
const hubFavPlayers=new Map(JSON.parse(localStorage.hubFavPlayers||'[]'));
const hubFavTeams=new Map(JSON.parse(localStorage.hubFavTeams||'[]'));

function getCurrentSeasonStr(){
  let d=new Date(Date.now()+8*3600000);
  let y=d.getUTCFullYear(), m=d.getUTCMonth()+1;
  let startY=m>=7?y:(y-1);
  return startY+'/'+String((startY+1)%100).padStart(2,'0');
}
function lruSet(map,key,val,maxSize){
  if(map.has(key))map.delete(key);
  map.set(key,val);
  while(map.size>maxSize){
    let oldest=map.keys().next().value;
    map.delete(oldest);
  }
}

// ================================================================
// Floating Broadcast Toast, Real Kickoff Reminders & Live Auto-Sync
// ================================================================
let toastSeq=0;
function showToast(title,sub='',icon='⚽',opts={}){
  let dock=$('#toastDock');
  if(!dock)return;
  let id='toast_'+(++toastSeq);
  let div=document.createElement('div');
  div.id=id;
  div.className='gp-toast'+(opts.gold?' gold':'');
  let actHtml=opts.actionLabel&&opts.onAction
    ?'<div class="gp-toast-acts"><button class="btn" style="padding:4px 12px;font-size:12px" id="'+id+'_act">'+esc(opts.actionLabel)+'</button></div>'
    :'';
  div.innerHTML='<span class="gp-toast-ico">'+icon+'</span><div class="gp-toast-body"><div class="gp-toast-title">'+esc(title)+'</div>'+(sub?'<div class="gp-toast-sub">'+esc(sub)+'</div>':'')+actHtml+'</div><button class="gp-toast-x" onclick="document.getElementById(\''+id+'\')?.remove()">✕</button>';
  dock.appendChild(div);
  if(opts.actionLabel&&opts.onAction){
    div.querySelector('#'+id+'_act')?.addEventListener('click',()=>{div.remove();opts.onAction()});
  }
  while(dock.children.length>3)dock.firstElementChild?.remove();
  let ms=opts.duration||5500;
  setTimeout(()=>{div.classList.add('tx-out');setTimeout(()=>div.remove(),160)},ms);
}

function getMatchKickoffMs(m){
  let bj=toBeijingPlay(m);
  if(!bj.iso||!bj.hm)return NaN;
  return Date.parse(bj.iso+'T'+bj.hm+':00+08:00');
}

function checkKickoffReminders(){
  let nowMs=Date.now();
  for(let [id,m] of hubFavMatches.entries()){
    if(!m||m.status==='Played'||remindedMatchNotified.has(id))continue;
    let ko=getMatchKickoffMs(m);
    if(!Number.isFinite(ko))continue;
    let diff=ko-nowMs;
    // Trigger reminder within 5 min before kickoff up to 3 min after kickoff
    if(diff<=300000&&diff>=-180000){
      remindedMatchNotified.add(id);
      let mins=Math.max(0,Math.ceil(diff/60000));
      let head=mins>0?('即将开赛（还有 '+mins+' 分钟）'):'比赛刚刚开球！';
      let body=(m.competition_name?m.competition_name+' · ':'')+(m.team_A_name||'')+' vs '+(m.team_B_name||'');
      let aId=m.team_A_id?normDqdTeamId(m.team_A_id):'', bId=m.team_B_id?normDqdTeamId(m.team_B_id):'';
      showToast('🔔 '+head,body,'⚽',{
        gold:true,duration:12000,actionLabel:'进入比赛详情 ↗',
        onAction:()=>openDqdDetail('match',id,{name:(m.team_A_name||'')+' vs '+(m.team_B_name||''),home:m.team_A_name,away:m.team_B_name,homeId:aId,awayId:bId})
      });
      try{
        if('Notification' in window&&Notification.permission==='granted'){
          new Notification('踢你妈 KYM · '+head,{body,silent:false});
        }
      }catch{}
    }
  }
}

async function silentHubAutoRefresh(){
  if(!hubAutoRefresh||document.hidden||appMode!=='hub'||dqdBusy||isAnyDialogOpen())return;
  try{
    if((dqdTab==='home'||dqdTab==='matches')&&dqdDate===todayStr()){
      let fresh=await invoke('dqd_matches',{date:dqdDate});
      if(!fresh?.list?.length)return;
      dqdMatchesData=fresh;
      saveMatchesDiskCache(fresh);
      hubLastAutoSync=now().slice(0,5);
      // Sync live status into followed matches too
      let freshById=new Map(fresh.list.map(x=>[String(x.match_id),x]));
      let favChanged=false;
      for(let [fid] of hubFavMatches.entries()){
        if(freshById.has(fid)){hubFavMatches.set(fid,freshById.get(fid));favChanged=true}
      }
      if(favChanged)try{localStorage.hubFavMatches=JSON.stringify([...hubFavMatches.entries()])}catch{}
      if(dqdTab==='home')renderMatchCenterStage(true);
      else if(dqdTab==='matches'){
        let sc=$('.sch-list')?.scrollTop||0;
        renderScheduleStage();
        let nl=$('.sch-list');if(nl)nl.scrollTop=sc;
      }
    }else if(dqdTab==='detail'&&dqdDetailData?.kind==='match'&&!dqdDetailData.loading){
      let hi=dqdDetailData.header||{};
      let ko=getMatchKickoffMs(hi);
      let likelyLive=hi.status==='Playing'||(Number.isFinite(ko)&&Date.now()>=ko-60000&&Date.now()<=ko+3*3600000&&hi.status!=='Played');
      if(!likelyLive)return;
      let mid=String(dqdDetailData.id);
      let [ovRes,lnRes,page]=await Promise.all([
        invoke('dqd_match_overview',{id:mid}).catch(()=>null),
        invoke('dqd_match_lineup',{id:mid}).catch(()=>null),
        invoke('dqd_detail',{kind:'match',id:mid}).catch(()=>null)
      ]);
      if(appMode!=='hub'||dqdTab!=='detail'||dqdDetailData?.kind!=='match'||String(dqdDetailData.id)!==mid||isAnyDialogOpen()||!(ovRes||lnRes||page))return;
      if(page?.html){try{const h=parseDqdHtml('match',page.html,dqdDetailData.meta||{}).header;if(h?.status)dqdDetailData.header=h}catch{}}
      if(ovRes)dqdDetailData.overview=ovRes;
      if(lnRes)dqdDetailData.lineup=lnRes;
      hubLastAutoSync=now().slice(0,5);
      let sc=$('#matchStage')?.scrollTop||0;
      renderMatchDetailStage();
      let ms=$('#matchStage');if(ms)ms.scrollTop=sc;
    }
  }catch{}
}

function startHubBackgroundLoops(){
  if(hubLoopsStarted)return;
  hubLoopsStarted=true;
  setInterval(checkKickoffReminders,15000);
  setInterval(silentHubAutoRefresh,30000);
  setTimeout(checkKickoffReminders,3500);
}

function toggleHubAutoRefresh(){
  hubAutoRefresh=!hubAutoRefresh;
  try{localStorage.hubAutoRefresh=hubAutoRefresh?'1':'0'}catch{}
  openHubSettings();
  showToast(hubAutoRefresh?'已开启实时比分自动刷新':'已暂停实时自动刷新',hubAutoRefresh?'比赛日与进行中赛事每 30 秒静默同步':'可随时点击页面刷新按钮手动更新','↻');
}

async function clearHubAllCaches(){
  let res=await invoke('cache_manage',{action:'clear'}).catch(()=>({clearedFiles:0,clearedBytes:0}));
  dqdLeagueCache.clear();dqdStandingsCache.clear();dqdSeasonsCache.clear();
  dqdNewsCache.clear();dqdDetailCache.clear();playerCutoutCache.clear();
  try{localStorage.removeItem('hubLastMatches')}catch{}
  let mb=((res.clearedBytes||0)/1048576).toFixed(2);
  showToast('缓存已彻底清空','已释放 '+(res.clearedFiles||0)+' 张本地立绘缓存（'+mb+' MB）及全部接口内存缓存','🧹');
  openHubSettings();
}

async function openHubSettings(){
  let st=await invoke('cache_manage',{action:'stats'}).catch(()=>({files:0,bytes:0,ramEntries:0}));
  let mb=((st.bytes||0)/1048576).toFixed(2);
  let goalOn=typeof DqdPro!=='undefined'?DqdPro.getGoalAlertsOn():true;
  let sndOn=typeof DqdPro!=='undefined'?DqdPro.getGoalSoundOn():true;
  let ambOn=typeof KymStudio!=='undefined'?KymStudio.isAmbientOn():false;
  show('<div class="dp-settings-wrap">'
    +(typeof KymUpdater!=='undefined'?KymUpdater.getSettingsCardHtml():'')
    +'<div class="dp-set-card" style="flex-direction:column;align-items:stretch;gap:6px">'
      +'<div class="row"><b>🎨 主队应援色皮肤（全局动态换肤）</b><span class="sp"></span><button type="button" class="btn-ghost" style="padding:3px 10px;font-size:11.5px" onclick="KymStudio?.openPersonalProfile()">🎖️ 我的年度档案</button></div>'
      +(typeof KymStudio!=='undefined'?KymStudio.getClubThemesHtml():'')
    +'</div>'
    +'<div class="dp-set-card">'
      +'<div><b>🎲 赌你妈 PRO 模块</b><div class="muted">开启后显示顶部入口、免登录百家欧亚盘、比赛查盘与双品牌开场。仅在本机生效。</div></div>'
      +'<button role="switch" aria-label="赌你妈模块" aria-checked="'+bymEnabled+'" class="'+(bymEnabled?'btn':'btn-ghost')+'" onclick="toggleBymSetting()">'+(bymEnabled?'已开启':'已关闭')+'</button></div>'
    +'<div class="dp-set-card">'
      +'<div><b>⚡ 实时比分 30 秒静默同步</b><div class="muted">自动刷新比赛日与进行中赛事的比分与事件'+(hubLastAutoSync?(' · 上次同步 '+hubLastAutoSync):'')+'</div></div>'
      +'<button class="'+(hubAutoRefresh?'btn':'btn-ghost')+'" onclick="toggleHubAutoRefresh()">'+(hubAutoRefresh?'已开启':'已关闭')+'</button></div>'
    +'<div class="dp-set-card">'
      +'<div><b>⚽ 关注与豪门实时进球提醒</b><div class="muted">即使窗口最小化也在后台持续监测，破门瞬间弹出桌面通知与金色浮窗。</div></div>'
      +'<button class="'+(goalOn?'btn':'btn-ghost')+'" onclick="DqdPro.toggleGoalAlerts()">'+(goalOn?'已开启':'已关闭')+'</button></div>'
    +'<div class="dp-set-card">'
      +'<div><b>🔊 进球欢呼提示音 &amp; 🌧 球场氛围音效</b><div class="muted">纯本地 Web Audio 合成球场和弦、老特拉福德雨夜与机械翻页声。</div></div>'
      +'<div class="row" style="gap:6px"><button class="btn-ghost" onclick="DqdPro.playGoalSound()" title="试听进球音效">▶ 试听</button><button class="'+(sndOn?'btn':'btn-ghost')+'" onclick="DqdPro.toggleGoalSound()">'+(sndOn?'进球音开':'进球音关')+'</button><button class="'+(ambOn?'btn':'btn-ghost')+'" onclick="KymStudio?.toggleAmbient();openHubSettings()">'+(ambOn?'氛围音开':'氛围音关')+'</button></div></div>'
    +'<div class="dp-set-card">'
      +'<div><b>🩺 接口网络通道诊断（防 Clash / UU / 代理冲突）</b><div class="muted">自动切换「纯净直连 ↔ Windows 系统代理 ↔ 环境代理」，连不上懂球帝时可一键排查并锁定可用通道。</div></div>'
      +'<button class="btn-ghost" onclick="openNetworkDiagnostics()">🩺 网络诊断</button></div>'
    +'<div class="dp-set-card">'
      +'<div><b>🖼 立绘与接口缓存管理</b><div class="muted">磁盘立绘 '+esc(st.files||0)+' 张（'+mb+' MB）· 内存 LRU '+playerCutoutCache.size+'/40 张 · 接口 '+esc(st.ramEntries||0)+' 条</div></div>'
      +'<button class="btn-ghost" style="color:#fda4af;border-color:rgba(244,63,94,.38)" onclick="clearHubAllCaches()">🧹 一键清理</button></div>'
    +'<div class="dp-kbd-card">'
      +'<b>⌨ 桌面端快捷操控一览</b>'
      +'<div class="dp-kbd-grid">'
        +'<span><kbd>Ctrl + K</kbd> 全局命令与实时联想面板</span>'
        +'<span><kbd>Ctrl + Shift + B</kbd> 老板键 · 秒切代码终端</span>'
        +'<span><kbd>Alt + P</kbd> 切换窗口置顶看球</span>'
        +'<span><kbd>F11</kbd> 一键真全屏模式</span>'
        +'<span><kbd>Alt + ← / →</kbd> 或鼠标侧键 后退/前进</span>'
        +'<span><kbd>双击顶栏</kbd> 最大化 / 还原窗口（自动记忆位置）</span>'
      +'</div></div></div>');
  const h3=document.querySelector('#info > .row > h3');
  if(h3){h3.textContent='⚙ 踢你妈 KYM · 偏好设置与快捷键';document.querySelector('#info')?.addEventListener('close',()=>{h3.textContent='提示'},{once:true})}
}

async function openNetworkDiagnostics(){
  show('<div class="col" style="gap:12px;width:100%;max-width:100%;box-sizing:border-box"><div class="blank" style="padding:26px"><h3>🩺 正在检测本机到懂球帝的 3 条网络通道…</h3>依次测试：纯净直连（绕过代理）· Windows 系统代理 · 环境变量代理</div></div>');
  const h3=document.querySelector('#info > .row > h3');
  if(h3){h3.textContent='🩺 踢你妈 KYM · 网络通道诊断';document.querySelector('#info')?.addEventListener('close',()=>{h3.textContent='提示'},{once:true})}
  try{
    const d=await invoke('diagnose_network');
    const checks=Array.isArray(d?.checks)?d.checks:[];
    const modeNames=['纯净直连','Windows 系统代理','环境变量代理'];
    show('<div class="col" style="gap:11px;width:100%;max-width:100%;box-sizing:border-box">'
      +'<div class="dp-set-card" style="flex-direction:column;align-items:stretch;gap:6px;min-width:0">'
        +'<div class="row" style="flex-wrap:wrap;gap:8px"><b style="min-width:0;word-break:break-word">'+(d.healed?'✅ 已自动锁定可用通道：'+esc(modeNames[d.activeMode]||'直连'):'⚠️ 当前所有通道均无法连接懂球帝')+'</b><span class="sp"></span>'
        +'<button class="btn" style="flex-shrink:0" onclick="$(\'#info\').close();loadDqdMatches(dqdDate)">↻ 重新加载赛程</button></div>'
        +'<div class="muted" style="font-size:12px;word-break:break-word">系统 curl：'+esc(d.curlVersion||'未知')+'</div>'
        +'<div class="muted" style="font-size:12px;word-break:break-word">Windows 系统代理：'+esc(d.sysProxy||'未开启')+' · 环境变量代理：'+esc((d.envProxies||[]).join(', ')||'无')+'</div>'
      +'</div>'
      +'<div class="col" style="gap:7px">'+checks.map(c=>{
        const st=c.ok?'<span class="pill ok">✔ 畅通</span>':c.skipped?'<span class="pill">未启用</span>':'<span class="pill hot">✕ 失败</span>';
        const pick=c.ok?('<button class="btn-ghost" style="padding:3px 9px;font-size:11.5px;flex-shrink:0" onclick="invoke(\'set_network_mode\',{mode:'+c.mode+'}).then(()=>{$(\'#info\').close();loadDqdMatches(dqdDate)})">'+(d.activeMode===c.mode?'当前使用':'切此通道')+'</button>'):'';
        return '<div class="dp-set-card" style="padding:10px 13px;gap:10px;min-width:0"><div style="min-width:0;flex:1"><div class="row" style="gap:8px;flex-wrap:wrap">'+st+'<b>'+esc(c.name||'')+'</b></div><div class="muted" style="margin-top:4px;font-size:11.5px;overflow-wrap:anywhere;word-break:break-word">'+esc(c.detail||'')+'</div></div>'+pick+'</div>';
      }).join('')+'</div>'
      +(!d.healed?'<div class="muted" style="font-size:12px;line-height:1.6;word-break:break-word">排查建议：① 若开了 Clash/UU，请尝试切换规则模式或关闭 TUN 虚拟网卡后重试；② 检查 Windows 系统日期时间是否准确；③ 检查火绒/360/Windows 防火墙是否拦截了 FootballStudio.exe 或 curl.exe。</div>':'')
    +'</div>');
  }catch(e){
    show('<div class="blank"><h3>诊断执行失败</h3>'+esc(String(e))+'</div>');
  }
}

function saveMatchesDiskCache(data){
  if(!data||!Array.isArray(data.list)||!data.list.length)return;
  try{
    let compact=data.list.slice(0,220).map(m=>({
      match_id:m.match_id,competition_name:m.competition_name,start_play:m.start_play,
      date_utc:m.date_utc,time_utc:m.time_utc,status:m.status,minute:m.minute,
      fs_A:m.fs_A,fs_B:m.fs_B,gameweek:m.gameweek,round_name:m.round_name,venue_name:m.venue_name,
      team_A_id:m.team_A_id,team_A_name:m.team_A_name,team_A_logo:m.team_A_logo,
      team_B_id:m.team_B_id,team_B_name:m.team_B_name,team_B_logo:m.team_B_logo
    }));
    localStorage.hubLastMatches=JSON.stringify({ts:Date.now(),list:compact});
  }catch{}
}

const targetBar=()=>appMode==='hub'?'#hubWsBar':'#wsBar';
const targetBody=()=>appMode==='hub'?'#hubWsBody':'#wsBody';

const normDqdTeamId=id=>{
  let s=String(id||'').trim();
  let n=Number(s);
  return (Number.isInteger(n)&&n>0&&n<50000000)?String(50000000+n):s;
};
const shiftDate=(base,days)=>{
  let d=new Date(base+'T00:00:00Z');
  if(Number.isNaN(d.getTime()))d=new Date();
  d.setUTCDate(d.getUTCDate()+days);
  return d.toISOString().slice(0,10);
};
const qEsc=s=>esc(s).replace(/'/g,"\\'");

function toggleHubFavMatch(m){
  if(!m||!m.match_id)return;
  let id=String(m.match_id);
  let added=false;
  if(hubFavMatches.has(id)){
    hubFavMatches.delete(id);
    remindedMatchNotified.delete(id);
  }else{
    hubFavMatches.set(id,m);
    added=true;
    try{if('Notification' in window&&Notification.permission==='default')Notification.requestPermission().catch(()=>{})}catch{}
  }
  try{localStorage.hubFavMatches=JSON.stringify([...hubFavMatches.entries()])}catch{}
  render();
  if(added){
    let ko=getMatchKickoffMs(m);
    let hint=(m.status!=='Played'&&Number.isFinite(ko)&&ko>Date.now())?'已开启开赛前 5 分钟浮窗/桌面提醒':'已加入「关注」列表';
    showToast('🔔 已关注 '+(m.team_A_name||'')+' vs '+(m.team_B_name||''),hint,'🔔',{gold:true,duration:3200});
  }
}
function toggleHubFavById(id){
  let sid=String(id);
  if(hubFavMatches.has(sid)){
    hubFavMatches.delete(sid);
    try{localStorage.hubFavMatches=JSON.stringify([...hubFavMatches.entries()])}catch{}
    render();return;
  }
  let m=ClubDays.all().find(x=>String(x.match_id)===sid);
  if(m)toggleHubFavMatch(m);
}

// Convert Dongqiudi UTC start_play / date_utc+time_utc into Beijing Time (UTC+8)
function toBeijingPlay(m){
  let raw=String(m?.start_play||'').trim();
  if(!raw&&m?.date_utc)raw=String(m.date_utc)+' '+String(m.time_utc||'00:00:00');
  let p=raw.match(/^(\d{4})-(\d{2})-(\d{2})[ T](\d{2}):(\d{2})/);
  if(!p)return {iso:raw.slice(0,10),hm:raw.slice(11,16),md:'',full:raw};
  let ms=Date.UTC(+p[1],+p[2]-1,+p[3],+p[4],+p[5])+8*3600000;
  let d=new Date(ms);
  const z=n=>String(n).padStart(2,'0');
  let y=d.getUTCFullYear(), mo=d.getUTCMonth()+1, da=d.getUTCDate(), hh=z(d.getUTCHours()), mm=z(d.getUTCMinutes());
  return {iso:y+'-'+z(mo)+'-'+z(da),hm:hh+':'+mm,md:mo+'月'+da+'日',full:y+'-'+z(mo)+'-'+z(da)+' '+hh+':'+mm};
}

// ================================================================
// Club English Names (积分榜左侧聚光灯英文副标题)
const CLUB_EN_NAMES={
  '阿森纳':'ARSENAL FC','曼城':'MANCHESTER CITY','曼彻斯特城':'MANCHESTER CITY','利物浦':'LIVERPOOL FC',
  '切尔西':'CHELSEA FC','曼联':'MANCHESTER UNITED','曼彻斯特联':'MANCHESTER UNITED',
  '托特纳姆热刺':'TOTTENHAM HOTSPUR','热刺':'TOTTENHAM HOTSPUR','阿斯顿维拉':'ASTON VILLA',
  '纽卡斯尔联':'NEWCASTLE UNITED','布莱顿':'BRIGHTON & HOVE ALBION','布伦特福德':'BRENTFORD FC',
  '伯恩茅斯':'AFC BOURNEMOUTH','富勒姆':'FULHAM FC','水晶宫':'CRYSTAL PALACE','埃弗顿':'EVERTON FC',
  '诺丁汉森林':'NOTTINGHAM FOREST','西汉姆联':'WEST HAM UNITED','狼队':'WOLVERHAMPTON WANDERERS',
  '利兹联':'LEEDS UNITED','赫尔城':'HULL CITY','伯恩利':'BURNLEY FC','桑德兰':'SUNDERLAND AFC',
  '莱斯特城':'LEICESTER CITY','伊普斯维奇':'IPSWICH TOWN','南安普顿':'SOUTHAMPTON FC',
  '皇家马德里':'REAL MADRID','巴塞罗那':'FC BARCELONA','马德里竞技':'ATLETICO MADRID',
  '毕尔巴鄂竞技':'ATHLETIC CLUB','比利亚雷亚尔':'VILLARREAL CF','皇家贝蒂斯':'REAL BETIS',
  '皇家社会':'REAL SOCIEDAD','塞维利亚':'SEVILLA FC','瓦伦西亚':'VALENCIA CF','赫罗纳':'GIRONA FC',
  '塞尔塔':'CELTA VIGO','奥萨苏纳':'CA OSASUNA','马略卡':'RCD MALLORCA','赫塔费':'GETAFE CF',
  '国际米兰':'INTER MILAN','AC米兰':'AC MILAN','尤文图斯':'JUVENTUS FC','那不勒斯':'SSC NAPOLI',
  '亚特兰大':'ATALANTA BC','拉齐奥':'SS LAZIO','罗马':'AS ROMA','佛罗伦萨':'ACF FIORENTINA',
  '博洛尼亚':'BOLOGNA FC','都灵':'TORINO FC','乌迪内斯':'UDINESE CALCIO','热那亚':'GENOA CFC',
  '科莫':'COMO 1907','帕尔马':'PARMA CALCIO','莱切':'US LECCE','卡利亚里':'CAGLIARI CALCIO',
  '拜仁慕尼黑':'FC BAYERN MUNICH','勒沃库森':'BAYER LEVERKUSEN','多特蒙德':'BORUSSIA DORTMUND',
  'RB莱比锡':'RB LEIPZIG','法兰克福':'EINTRACHT FRANKFURT','斯图加特':'VFB STUTTGART',
  '弗赖堡':'SC FREIBURG','美因茨':'FSV MAINZ 05','沃尔夫斯堡':'VFL WOLFSBURG',
  '门兴格拉德巴赫':'BORUSSIA MONCHENGLADBACH','云达不来梅':'WERDER BREMEN','霍芬海姆':'TSG HOFFENHEIM',
  '巴黎圣日耳曼':'PARIS SAINT-GERMAIN','摩纳哥':'AS MONACO','马赛':'OLYMPIQUE MARSEILLE',
  '里尔':'LOSC LILLE','里昂':'OLYMPIQUE LYONNAIS','尼斯':'OGC NICE','朗斯':'RC LENS','雷恩':'STADE RENNAIS',
  '上海海港':'SHANGHAI PORT','上海申花':'SHANGHAI SHENHUA','成都蓉城':'CHENGDU RONGCHENG',
  '北京国安':'BEIJING GUOAN','山东泰山':'SHANDONG TAISHAN','天津津门虎':'TIANJIN JINMEN TIGER',
  '浙江':'ZHEJIANG FC','河南':'HENAN FC','利雅得新月':'AL-HILAL SFC','利雅得胜利':'AL-NASSR FC',
  '吉达联合':'AL-ITTIHAD CLUB','吉达国民':'AL-AHLI SAUDI','胡拜尔库迪西亚':'AL-QADSIAH FC',
  '利雅得体育':'AL RIYADH','利雅得青年':'AL SHABAB','艾卜哈':'ABHA CLUB','达曼协作':'AL ETTIFAQ',
  '塔伊':'AL TAI','费哈':'AL FAYHA','布赖代合作':'AL TAAWOUN','哈萨征服':'AL FATEH',
  '葡萄牙体育':'SPORTING CP','本菲卡':'SL BENFICA','波尔图':'FC PORTO','阿贾克斯':'AFC AJAX',
  '埃因霍温':'PSV EINDHOVEN','费耶诺德':'FEYENOORD','凯尔特人':'CELTIC FC','加拉塔萨雷':'GALATASARAY SK'
};

// Ultra-Light 18-Slice Pure-Transform Waving Crest Engine (零滤镜开销顺滑纯队徽摇曳)
function renderWavingFlagHtml(logoUrl,teamName,side='home',size='md'){
  if(!logoUrl)return '';
  const sz=size===true?'sm':size===false?'md':(size||'md');
  const N=18;
  const W=sz==='sm'?110:sz==='xl'?224:sz==='lg'?176:152;
  const sliceW=W/N;
  const sw=(sliceW+1.25).toFixed(2);
  // T=2.8s, dt=0.105s => k = 2*PI*dt/T rad/slice; exact tangent angle atan((amp*k)/sliceW)
  const kRad=(2*Math.PI*0.105)/2.8;
  const baseAmp=sz==='sm'?4.5:sz==='xl'?8.4:sz==='lg'?6.8:6.2;
  let imgTag='<img src="'+esc(logoUrl)+'" alt="'+esc(teamName)+'" onerror="this.style.display=\'none\'">';
  let slices='';
  for(let i=0;i<N;i++){
    let p=0.18+0.82*(i/(N-1));
    let amp=p*baseAmp;
    let sk=Math.atan((amp*kRad)/sliceW)*(180/Math.PI);
    let x=(i*sliceW).toFixed(2);
    slices+='<div class="wf-slice" style="--i:'+i+';--amp:'+amp.toFixed(2)+';--x:'+x+';--sw:'+sw+'">'
      +'<div class="wf-tilt" style="--sk:'+sk.toFixed(2)+'"><div class="wf-layer">'+imgTag+'</div></div></div>';
  }
  return '<div class="wf-wrap '+(side==='away'?'away':'home')+(sz!=='md'?' '+sz:'')+'">'
    +'<div class="wf-canvas">'+slices+'</div></div>';
}

// Safe __NUXT__ Extractor & Article Sanitizer
// ================================================================
function extractNuxtData(html){
  if(!html||typeof html!=='string')return null;
  let m=html.match(/window\.__NUXT__\s*=\s*([\s\S]*?)\s*;?\s*<\/script>/);
  if(!m)return null;
  let expr=m[1].trim();
  if(!/^(\(function\([\w$,\s]*\)\{|\{)/.test(expr))return null;
  try{
    let nuxt=new Function('"use strict";return ('+expr+');')();
    return nuxt?.data?.[0]||null;
  }catch(e){
    return null;
  }
}

function buildNativeVideoBox(src,poster=''){
  const safeSrc=/^https?:\/\//i.test(String(src||''))?String(src).trim():'';
  if(!safeSrc)return '';
  const safePoster=/^https?:\/\//i.test(String(poster||''))?String(poster).trim():'';
  return '<div class="kym-vid-box">'
    +'<video class="kym-vid-el" controls playsinline preload="metadata" referrerpolicy="no-referrer"'
      +(safePoster?' poster="'+esc(safePoster)+'"':'')+' src="'+esc(safeSrc)+'"></video>'
    +'<div class="kym-vid-tools">'
      +'<span class="pill ok">🎬 懂球帝原生高清视频</span>'
      +'<span class="sp"></span>'
      +'<span class="muted" style="font-size:11px">倍速</span>'
      +[1,1.25,1.5,2].map(r=>'<button type="button" class="kym-vid-spd'+(r===1?' on':'')+'" onclick="setArtVideoRate(this,'+r+')">'+r+'x</button>').join('')
      +'<button type="button" class="btn-ghost" style="padding:3px 9px;font-size:11.5px" onclick="toggleArtVideoPip(this)">🗗 画中画</button>'
    +'</div></div>';
}
function setArtVideoRate(btn,rate){
  const box=btn.closest('.kym-vid-box');
  const v=box?.querySelector('video');
  if(!v)return;
  v.playbackRate=rate;
  box.querySelectorAll('.kym-vid-spd').forEach(b=>b.classList.toggle('on',b===btn));
}
function toggleArtVideoPip(btn){
  const v=btn.closest('.kym-vid-box')?.querySelector('video');
  if(!v)return;
  if(document.pictureInPictureElement)document.exitPictureInPicture().catch(()=>{});
  else if(v.requestPictureInPicture)v.requestPictureInPicture().catch(()=>{});
}

function sanitizeArticleHtml(raw){
  if(!raw)return '';
  const doc=new DOMParser().parseFromString(raw,'text/html');
  // Convert Dongqiudi <div class="video" src="https://...mp4"> & <video> into safe native player placeholders BEFORE stripping attributes
  const videoSlots=[];
  doc.querySelectorAll('div.video[src], video[src], video').forEach(el=>{
    let src=el.getAttribute('src')||el.querySelector('source')?.getAttribute('src')||'';
    let thumb=el.getAttribute('thumb')||el.getAttribute('poster')||'';
    if(/^https?:\/\//i.test(src)){
      const idx=videoSlots.length;
      videoSlots.push(buildNativeVideoBox(src,thumb));
      const mk=doc.createElement('p');
      mk.setAttribute('data-kym-vslot',String(idx));
      el.replaceWith(mk);
    }else{
      el.remove();
    }
  });
  doc.querySelectorAll('script,style,iframe,object,embed,form,input,button,noscript,video').forEach(el=>el.remove());
  doc.querySelectorAll('*').forEach(el=>{
    if(el.hasAttribute('data-kym-vslot'))return;
    for(let attr of [...el.attributes]){
      let nm=attr.name.toLowerCase();
      if(nm.startsWith('on')||nm==='style'||nm==='class'||nm==='id')el.removeAttribute(attr.name);
      else if((nm==='href'||nm==='src')&&/^\s*javascript:/i.test(attr.value))el.removeAttribute(attr.name);
    }
    if(el.tagName==='IMG'){
      let realSrc=el.getAttribute('data-src')||el.getAttribute('orig-src')||el.getAttribute('src')||'';
      if(realSrc)el.setAttribute('src',realSrc);
      el.setAttribute('referrerpolicy','no-referrer');
      el.setAttribute('loading','lazy');
      el.setAttribute('class','kym-lb-img');
      el.setAttribute('title','点击放大查看高清图');
    }
    if(el.tagName==='A'){
      let href=el.getAttribute('href')||'';
      let am=href.match(/\/articles\/(\d+)/);
      if(am){
        el.setAttribute('href','#');
        el.setAttribute('onclick','event.preventDefault();openDqdArticle(\''+am[1]+'\')');
      }else{
        el.removeAttribute('href');
      }
    }
  });
  let out=doc.body.innerHTML;
  videoSlots.forEach((vHtml,idx)=>{
    out=out.replace('<p data-kym-vslot="'+idx+'"></p>',vHtml);
  });
  return out;
}

// ================================================================
// Cinematic Scene Transition & Kinetic Text Fade Engine
// ================================================================
function getCurrentSceneKey(){
  if(appMode!=='hub')return 'betting';
  if(dqdTab==='detail'&&dqdDetailData)return 'hub:detail:'+(dqdDetailData.kind||'')+':'+(dqdDetailData.id||'');
  return 'hub:'+dqdTab;
}
function getActiveStageEl(){
  if(appMode!=='hub')return $('main.bet-main')||$('.shell');
  for(const sel of ['#mcStage','#schStage','#dirStage','#matchStage','#playerStage','#teamStage','#cr7Stage','#utdStage','#memeUniStage','#gameStage','#hubSheet']){
    const el=$(sel);
    if(el&&el.style.display!=='none')return el;
  }
  return null;
}
function clearAllStageExits(){
  for(const sel of ['#mcStage','#schStage','#dirStage','#matchStage','#playerStage','#teamStage','#cr7Stage','#utdStage','#memeUniStage','#gameStage','#hubSheet','main.bet-main']){
    $(sel)?.classList.remove('stage-exit');
  }
}
function runSceneTransition(nextKey,action){
  clearTimeout(sceneTransTimer);
  const mySeq=++sceneTransSeq;
  clearAllStageExits();
  if(!lastSceneKey||(nextKey&&nextKey===lastSceneKey)){
    action();
    return;
  }
  const cur=getActiveStageEl();
  if(!cur){action();return}
  cur.classList.remove('scene-enter');
  cur.classList.add('stage-exit');
  sceneTransTimer=setTimeout(()=>{
    if(mySeq!==sceneTransSeq)return;
    clearAllStageExits();
    action();
  },135);
}
function triggerStageEnter(el,sceneKey){
  if(!el||sceneKey===lastSceneKey)return;
  lastSceneKey=sceneKey;
  el.classList.remove('scene-enter','stage-exit');
  void el.offsetWidth;
  el.classList.add('scene-enter');
}
function switchPaneWithFade(selector,action){
  const el=$(selector);
  if(!el){action();return}
  el.classList.remove('pane-enter','ws-anim');
  el.classList.add('pane-exit');
  clearTimeout(el._paneTimer);
  el._paneTimer=setTimeout(()=>{
    if(!el.isConnected)return;
    el.classList.remove('pane-exit');
    action();
  },115);
}

// ================================================================
// Player Market Value (身价) & Squad Stat Normalizers
// ================================================================
function parseMarketValWan(raw){
  if(raw===null||raw===undefined)return 0;
  let s=String(raw).trim();
  if(!s||s==='-'||s==='~'||s==='0')return 0;
  let mYi=s.match(/([\d.]+)\s*亿/);
  if(mYi)return Math.round(parseFloat(mYi[1])*10000);
  let mWan=s.match(/([\d.]+)\s*万/);
  if(mWan)return Math.round(parseFloat(mWan[1]));
  let mM=s.match(/([\d.]+)\s*[Mm]/);
  if(mM)return Math.round(parseFloat(mM[1])*100);
  let mK=s.match(/([\d.]+)\s*[Kk]/);
  if(mK)return Math.round(parseFloat(mK[1])/10);
  let num=parseFloat(s.replace(/,/g,''));
  return Number.isFinite(num)&&num>0?Math.round(num):0;
}
function fmtMarketValue(raw){
  let wan=typeof raw==='number'?raw:parseMarketValWan(raw);
  if(!wan||wan<=0)return '';
  if(wan>=100){
    let m=wan/100;
    return '€'+(Number.isInteger(m)?m.toFixed(0):m.toFixed(1))+'M';
  }
  return '€'+Math.round(wan*10)+'K';
}
function fmtMarketValueCn(raw){
  let wan=typeof raw==='number'?raw:parseMarketValWan(raw);
  if(!wan||wan<=0)return '';
  if(wan>=10000){
    let yi=wan/10000;
    return (Number.isInteger(yi)?yi.toFixed(0):yi.toFixed(2).replace(/0$/,''))+'亿欧';
  }
  return wan+'万欧';
}
function getPlayerBaseMarketWan(base){
  if(!base)return 0;
  let direct=parseMarketValWan(base.market_value);
  if(direct>0)return direct;
  let cw=String(base.crosswise||'');
  let m=cw.match(/身价\s*([\d.]+\s*[万亿]?)/);
  return m?parseMarketValWan(m[1]):0;
}
function extractMemberStats(p){
  let stMap={};
  if(Array.isArray(p?.statistic)){
    for(let obj of p.statistic){
      if(!obj||typeof obj!=='object')continue;
      for(let [k,v] of Object.entries(obj))stMap[k]=v;
    }
  }
  let cleanNum=v=>{
    let s=String(v??'').trim();
    return (!s||s==='~'||s==='-')?'0':s;
  };
  let valRaw=stMap['身价(欧)']||stMap['身价']||p?.market_value||'';
  let valWan=parseMarketValWan(valRaw);
  return {
    apps:cleanNum(stMap['出场']??p?.appearances),
    goals:cleanNum(stMap['进球']??p?.goals),
    assists:cleanNum(stMap['助攻']??p?.assists),
    saves:cleanNum(stMap['扑救']),
    isGk:('扑救' in stMap)||p?.type==='goalkeeper',
    valRaw,valWan,
    valFmt:fmtMarketValue(valWan),
    valCn:fmtMarketValueCn(valWan)
  };
}

function getActiveScrollState(){
  for(const sel of ['.dir-scroll','.sch-list','.tm-scroll','.pl-scroll','#matchStage','#hubWsBody']){
    let el=$(sel);
    if(el&&el.offsetParent!==null&&el.scrollTop>0)return {scrollSel:sel,scrollTop:el.scrollTop};
  }
  return {scrollSel:'',scrollTop:0};
}
function closeAllHubPopovers(){
  let closed=false;
  if(mcLgMenuOpen){mcLgMenuOpen=false;closed=true;if(dqdTab==='home')renderMatchCenterStage()}
  if(schLgMenuOpen){schLgMenuOpen=false;closed=true;if(dqdTab==='matches')renderScheduleStage()}
  if(dirLeagueMenuOpen||dirSeasonMenuOpen||dirRoundMenuOpen){
    dirLeagueMenuOpen=false;dirSeasonMenuOpen=false;dirRoundMenuOpen=false;closed=true;
    if(dqdTab==='directory')renderDirStage();
  }
  let pop=$('#searchPop');
  if(pop&&!pop.classList.contains('collapsed')&&appMode==='hub'){
    toggleHubSearch(false);closed=true;
  }
  return closed;
}

// ================================================================
// Navigation, Floating League Emblem Dock & Data Loaders
// ================================================================
const hubForwardStack=[];
function pushHubHistory(){
  if(dqdTab==='detail'&&dqdDetailData?.loading)return;
  hubForwardStack.length=0;
  let sc=getActiveScrollState();
  hubHistory.push({tab:dqdTab,detail:dqdDetailData,subTab:dqdDetailSubTab,plSub:plSubTab,scrollSel:sc.scrollSel,scrollTop:sc.scrollTop});
  if(hubHistory.length>20)hubHistory.shift();
}
function restoreHubSnap(snap){
  let nextKey=snap.tab==='detail'&&snap.detail
    ?('hub:detail:'+(snap.detail.kind||'')+':'+(snap.detail.id||''))
    :('hub:'+snap.tab);
  window.__hubGoingBack=true;
  try{
    runSceneTransition(nextKey,()=>{
      dqdTab=snap.tab;
      if(snap.tab==='detail'){
        dqdDetailData=snap.detail;
        dqdDetailSubTab=snap.subTab||'squad';
        plSubTab=snap.plSub||'overview';
      }
      updateNavActive();render();
      if(snap.scrollSel&&snap.scrollTop>0){
        requestAnimationFrame(()=>{let sEl=$(snap.scrollSel);if(sEl)sEl.scrollTop=snap.scrollTop});
      }
    },{isBack:true});
  }finally{
    window.__hubGoingBack=false;
  }
}
function goHubBack(){
  dqdReqSeq++;
  dqdBusy=false;
  let prev=hubHistory.pop();
  if(!prev){openHubTab('home');return}
  let sc=getActiveScrollState();
  hubForwardStack.push({tab:dqdTab,detail:dqdDetailData,subTab:dqdDetailSubTab,plSub:plSubTab,scrollSel:sc.scrollSel,scrollTop:sc.scrollTop});
  if(hubForwardStack.length>20)hubForwardStack.shift();
  restoreHubSnap(prev);
}
function goHubForward(){
  if(!hubForwardStack.length)return;
  dqdReqSeq++;
  dqdBusy=false;
  let next=hubForwardStack.pop();
  let sc=getActiveScrollState();
  hubHistory.push({tab:dqdTab,detail:dqdDetailData,subTab:dqdDetailSubTab,plSub:plSubTab,scrollSel:sc.scrollSel,scrollTop:sc.scrollTop});
  if(hubHistory.length>20)hubHistory.shift();
  restoreHubSnap(next);
}

function renderHubLeagueRail(){
  let el=$('#hubLeagueRail');
  if(!el)return;
  el.innerHTML=HUB_LEAGUES.map(l=>'<button class="'+(dqdTab==='directory'&&dqdLeagueCid===l.cid?'on':'')+'" title="'+esc(l.full)+' · 点击查看榜单与豪门阵容" onclick="openLeagueDirectory(\''+l.cid+'\')">'
    +leagueIconHtml(l,26)+'<span class="ld-name">'+esc(l.name)+'</span></button>').join('');
}

async function openHubTab(tab){
  if(tab!=='game')forceHideGameNow();
  const curTab=dqdTab;
  let detailOriginTab='';
  if(appMode==='hub'&&curTab==='detail'){
    for(let i=hubHistory.length-1;i>=0;i--){
      if(hubHistory[i]?.tab!=='detail'){detailOriginTab=hubHistory[i]?.tab||'';break}
    }
  }
  const returningFromDetail=!!detailOriginTab&&detailOriginTab===tab;
  const sameTab=appMode==='hub'&&curTab===tab;
  runSceneTransition('hub:'+tab,async()=>{
    dqdReqSeq++;
    dqdBusy=false;
    workspace='dqd';
    dqdTab=tab;
    if(returningFromDetail){
      while(hubHistory.length&&hubHistory[hubHistory.length-1]?.tab==='detail')hubHistory.pop();
      if(hubHistory[hubHistory.length-1]?.tab===tab)hubHistory.pop();
    }
    updateNavActive();
    if(tab==='home'){
      if(!dqdMatchesData){await loadHubHome();return}
    }else if(tab==='matches'){
      if(!dqdMatchesData){await loadDqdMatches();return}
    }else if(tab==='news'){
      if(!dqdNewsData){await loadDqdNews(dqdNewsTab);return}
    }else if(tab==='directory'){
      if(!dqdLeagueData){await loadDqdLeague(dqdLeagueCid,dqdLeagueTab);return}
    }else if(tab==='cr7'){
      if(typeof KymStudio!=='undefined')KymStudio.track('cr7Visits');
      if(!sameTab&&!returningFromDetail)cr7MemeState.obsessionSvg=generateCr7GoalField();
      loadCr7MemeData();
      // SevenMotion signals the reveal after its cover has cleared.
    }else if(tab==='utd'){
      if(typeof KymStudio!=='undefined')KymStudio.track('utdVisits');
      loadUtdMemeData();
      setTimeout(()=>triggerEditorialReveal('utdStage'),30);
    }
    render();
  },{isBack:returningFromDetail||sameTab});
}

async function loadHubHome(){
  let seq=++dqdReqSeq;
  workspace='dqd';dqdTab='home';
  updateNavActive();
  let hydrated=false;
  if(!dqdMatchesData){
    try{
      let cached=JSON.parse(localStorage.hubLastMatches||'null');
      if(cached&&Array.isArray(cached.list)&&cached.list.length&&(Date.now()-(cached.ts||0))<86400000){
        dqdMatchesData={list:cached.list};
        hydrated=true;
        render();
      }
    }catch{}
  }
  if(!hydrated){dqdBusy=true;render()}
  try{
    let fresh=await invoke('dqd_matches',{date:dqdDate});
    dqdMatchesData=fresh;
    saveMatchesDiskCache(fresh);
    if(!hydrated)mcIndex=0;
  }catch(e){
    if(!hydrated)dqdMatchesData={error:typeof e==='string'?e:String(e)};
  }finally{if(seq===dqdReqSeq){dqdBusy=false;render()}}
}

async function loadDqdMatches(date){
  let seq=++dqdReqSeq;
  if(date!==undefined)dqdDate=date;
  workspace='dqd';
  if(dqdTab!=='home')dqdTab='matches';
  updateNavActive();
  dqdBusy=true;render();
  try{
    let res=await invoke('dqd_matches',{date:dqdDate});
    if(seq!==dqdReqSeq)return;
    dqdMatchesData=res;
    if(dqdDate===todayStr())saveMatchesDiskCache(dqdMatchesData);
    mcIndex=0;
  }catch(e){
    if(seq!==dqdReqSeq)return;
    dqdMatchesData={error:typeof e==='string'?e:String(e)};
  }finally{if(seq===dqdReqSeq){dqdBusy=false;render()}}
}

async function loadDqdNews(tabId,append=false){
  let tid=String(tabId||dqdNewsTab||'1');
  dqdNewsTab=tid;
  workspace='dqd';dqdTab='news';
  updateNavActive();
  if(tid==='video'){dqdReqSeq++;dqdBusy=false;render();return}
  if(!append&&dqdNewsCache.has(tid)){dqdReqSeq++;dqdBusy=false;dqdNewsData=dqdNewsCache.get(tid);render();return}
  if(append){
    let nextUrl=dqdNewsData?.next;
    if(!nextUrl||dqdNewsLoadingMore)return;
    dqdNewsLoadingMore=true;render();
    try{
      let more=await invoke('dqd_news',{tab:tid,nextUrl});
      let existing=dqdNewsData.articles||[];
      let seen=new Set(existing.map(a=>String(a.id)));
      let added=(more.articles||[]).filter(a=>!seen.has(String(a.id)));
      dqdNewsData={...dqdNewsData,articles:[...existing,...added],next:more.next||''};
      dqdNewsCache.set(tid,dqdNewsData);
    }catch(e){show('加载更多新闻失败：'+esc(e))}
    finally{dqdNewsLoadingMore=false;render()}
    return;
  }
  let seq=++dqdReqSeq;
  dqdBusy=true;render();
  try{
    let res=await invoke('dqd_news',{tab:tid,nextUrl:null});
    if(seq!==dqdReqSeq)return;
    dqdNewsData=res;dqdNewsCache.set(tid,res);
  }catch(e){
    if(seq!==dqdReqSeq)return;
    dqdNewsData={error:typeof e==='string'?e:String(e)};
  }finally{if(seq===dqdReqSeq){dqdBusy=false;render()}}
}

function openLeagueDirectory(cid,subTab){
  forceHideGameNow();
  let nextCid=String(cid||dqdLeagueCid||'4');
  let go=()=>{
    if(nextCid!==dqdLeagueCid){
      dqdSeasonId='';
      dirSelectedTeamKey='';
      dirShowAll=false;
      dirStandSort='pts';
      dirScheduleRound='recent';
    }
    dirLeagueMenuOpen=false;
    dqdLeagueCid=nextCid;
    if(subTab)dqdLeagueTab=subTab;
    loadDqdLeague(dqdLeagueCid,dqdLeagueTab);
  };
  if(dqdTab!=='directory')runSceneTransition('hub:directory',go);
  else switchPaneWithFade('.dir-scroll',go);
}

function parseStandingsJson(json){
  let rounds=json?.content?.rounds||[];
  let data=rounds[0]?.content?.data||[];
  let headers=['#','球队','赛','胜','平','负','进/失','净胜','积分'];
  let rows=data.map(r=>{
    let gp=Number(r.goals_pro)||0, ga=Number(r.goals_against)||0, gd=gp-ga;
    let gdStr=gd>0?('+'+gd):String(gd);
    let tid=normDqdTeamId(r.team_id||'');
    return [
      {text:String(r.rank||''),img:'',link:null},
      {text:String(r.team_name||''),img:r.team_logo||'',link:{kind:'team',id:tid,name:String(r.team_name||''),img:r.team_logo||''}},
      {text:String(r.matches_total||'0'),img:'',link:null},
      {text:String(r.matches_won||'0'),img:'',link:null},
      {text:String(r.matches_draw||'0'),img:'',link:null},
      {text:String(r.matches_lost||'0'),img:'',link:null},
      {text:gp+'/'+ga,img:'',link:null},
      {text:gdStr,img:'',link:null},
      {text:String(r.points||'0'),img:'',link:null}
    ];
  });
  return {tab:'standings',headers,rows};
}

function parseDqdLeagueHtml(html,tab){
  const doc=new DOMParser().parseFromString(html,'text/html');
  doc.querySelectorAll('script,style,noscript').forEach(el=>el.remove());
  if(tab==='schedule'){
    let groups=[];
    const isRound=t=>/^第\s*\d+\s*轮$|^小组赛|^淘汰赛|^决赛|^半决赛|^1\/\d+决赛/.test(t);
    // Primary DOM parser: Dongqiudi .dp-schedule-group -> exact round title, current-round flag & real matchId!
    let grpNodes=[...doc.querySelectorAll('.dp-schedule-group')];
    if(grpNodes.length){
      for(let gn of grpNodes){
        let tEl=gn.querySelector('.dp-schedule-group__title');
        let roundLbl=(tEl?.textContent||'联赛赛程').replace(/\s+/g,' ').trim();
        let isCurrent=!!(tEl&&tEl.className&&String(tEl.className).includes('--current'));
        let items=[];
        gn.querySelectorAll('a.dp-schedule-row, .dp-schedule-row').forEach(row=>{
          let href=row.getAttribute('href')||'';
          let mid=(href.match(/\/(?:match|liveDetail)\/(\d+)/)||[])[1]||'';
          let time=(row.querySelector('.dp-schedule-row__time')?.textContent||'').replace(/\s+/g,' ').trim();
          let status=(row.querySelector('.dp-schedule-row__status')?.textContent||'').replace(/\s+/g,' ').trim();
          let home=(row.querySelector('.dp-schedule-row__team--home')?.textContent||'').replace(/\s+/g,' ').trim();
          let away=(row.querySelector('.dp-schedule-row__team--away')?.textContent||'').replace(/\s+/g,' ').trim();
          let score=(row.querySelector('.dp-schedule-row__score')?.textContent||'').replace(/\s+/g,' ').trim()||'VS';
          if(home&&away)items.push({id:mid,time,status,home,score,away});
        });
        if(items.length)groups.push({round:roundLbl,isCurrent,items});
      }
    }
    if(!groups.length){
      let cur={round:'联赛赛程',isCurrent:false,items:[]};
      let blocks=[...doc.querySelectorAll('h2,h3,h4,div,li,tr,p,span')].filter(el=>el.children.length===0).map(el=>el.textContent.replace(/\s+/g,' ').trim()).filter(Boolean);
      const isDt=t=>/^\d{4}-\d{2}-\d{2}\s+\d{2}:\d{2}$/.test(t);
      for(let i=0;i<blocks.length;i++){
        let t=blocks[i];
        if(isRound(t)){if(cur.items.length)groups.push(cur);cur={round:t,isCurrent:false,items:[]}}
        else if(isDt(t)&&i+4<blocks.length){
          let status=blocks[i+1],home=blocks[i+2],score=blocks[i+3],away=blocks[i+4];
          if(home&&away&&home.length<40&&away.length<40){cur.items.push({id:'',time:t,status,home,score,away});i+=4}
        }
      }
      if(cur.items.length)groups.push(cur);
    }
    return {tab,groups};
  }
  let table=doc.querySelector('table');
  if(!table)return {tab,headers:[],rows:[]};
  let headers=[],rows=[];
  table.querySelectorAll('tr').forEach((tr,rIdx)=>{
    let cells=[...tr.querySelectorAll('th,td')];
    if(!cells.length)return;
    if(rIdx===0){headers=cells.map(c=>c.textContent.replace(/\s+/g,' ').trim());return}
    let rowCells=cells.map(c=>{
      let text=c.textContent.replace(/\s+/g,' ').trim();
      let a=c.querySelector('a[href]');
      let href=a?a.getAttribute('href')||'':'';
      let img=c.querySelector('img');
      let src=img?(img.getAttribute('src')||img.getAttribute('data-src')||''):'';
      let link=null;
      let pm=href.match(/\/player\/(\d+)/);
      let tm=href.match(/\/team\/(\d+)/);
      if(pm)link={kind:'player',id:pm[1],name:text,img:src};
      else if(tm)link={kind:'team',id:normDqdTeamId(tm[1]),name:text,img:src};
      return {text,img:src,link};
    });
    if(rowCells.length>=2)rows.push(rowCells);
  });
  return {tab,headers,rows};
}

async function ensureLeagueSeasons(cid){
  if(dqdSeasonsCache.has(cid))return;
  try{
    let arr=await invoke('dqd_league_seasons',{cid});
    if(Array.isArray(arr)&&arr.length){
      dqdSeasonsCache.set(cid,arr.slice(0,12));
      if(dqdTab==='directory'&&dqdLeagueCid===cid)render();
    }
  }catch{}
}

async function selectDirSeason(sid){
  dqdSeasonId=String(sid||'');
  dirSelectedTeamKey='';
  dirShowAll=false;
  if(!dqdSeasonId){
    await loadDqdLeague(dqdLeagueCid,dqdLeagueTab);
    return;
  }
  let sKey=dqdLeagueCid+':season:'+dqdSeasonId;
  if(dqdStandingsCache.has(sKey)){
    dqdLeagueData=dqdStandingsCache.get(sKey);
    render();return;
  }
  dqdBusy=true;render();
  try{
    let j=await invoke('dqd_standing_season',{seasonId:dqdSeasonId});
    let parsed=parseStandingsJson(j);
    let obj={cid:dqdLeagueCid,tab:'standings',seasonId:dqdSeasonId,...parsed};
    dqdStandingsCache.set(sKey,obj);
    dqdLeagueData=obj;
  }catch(e){dqdLeagueData={cid:dqdLeagueCid,tab:'standings',error:typeof e==='string'?e:String(e)}}
  finally{dqdBusy=false;render()}
}

function getActiveStandingsData(cid){
  if(dqdSeasonId){
    let sKey=cid+':season:'+dqdSeasonId;
    if(dqdStandingsCache.has(sKey))return dqdStandingsCache.get(sKey);
  }
  return dqdStandingsCache.get(cid+':standings')||dqdLeagueCache.get(cid+':standings')||null;
}

function parseStandingsEntries(stData){
  let rows=stData?.rows||[];
  return rows.map((cells,idx)=>{
    let rk=Number(cells[0]?.text)||(idx+1);
    let teamCell=cells.find(c=>c.link?.kind==='team')||cells[1]||{};
    let name=teamCell.text||'';
    let img=teamCell.img||teamCell.link?.img||'';
    let id=teamCell.link?.id||'';
    let played=Number(cells[2]?.text)||0;
    let won=Number(cells[3]?.text)||0;
    let draw=Number(cells[4]?.text)||0;
    let lost=Number(cells[5]?.text)||0;
    let gaStr=cells[6]?.text||'0/0';
    let gParts=gaStr.split('/');
    let gf=Number(gParts[0])||0, ga=Number(gParts[1])||0;
    let gdRaw=cells.length>=9?cells[7]?.text:String(gf-ga);
    let gd=Number(String(gdRaw).replace('+',''))||(gf-ga);
    let pts=Number(cells[cells.length-1]?.text)||0;
    return {rank:rk,name,img,id,played,won,draw,lost,gf,ga,gaStr,gd,gdStr:gd>0?('+'+gd):String(gd),pts,cells};
  }).filter(x=>x.name);
}

function buildLeagueTeamMap(cid){
  let map=new Map();
  let entries=parseStandingsEntries(getActiveStandingsData(cid));
  for(let e of entries)map.set(e.name,e);
  return map;
}

async function loadDqdLeague(cid,tab,force=false){
  if(cid!==undefined)dqdLeagueCid=String(cid);
  if(tab!==undefined)dqdLeagueTab=tab;
  workspace='dqd';dqdTab='directory';
  dirLeagueMenuOpen=false;
  updateNavActive();
  ensureLeagueSeasons(dqdLeagueCid);

  // Fast JSON Data Hall tabs (48-stat player rankings, 49-stat team rankings, history hall, world rankings)
  if(['person','team','history','world'].includes(dqdLeagueTab)){
    if(dqdLeagueTab!=='person'&&dqdLeagueTab!=='team')dqdSeasonId='';
    dqdBusy=false;
    if(!dqdStandingsCache.has(dqdLeagueCid+':standings')){
      invoke('dqd_standing_fast',{cid:dqdLeagueCid}).then(j=>{
        let p=j?parseStandingsJson(j):null;
        if(p?.rows?.length){dqdStandingsCache.set(dqdLeagueCid+':standings',{cid:dqdLeagueCid,tab:'standings',...p});if(dqdTab==='directory')renderDirStage()}
      }).catch(()=>{});
    }
    dqdLeagueData=dqdStandingsCache.get(dqdLeagueCid+':standings')||{cid:dqdLeagueCid,tab:dqdLeagueTab,rows:[]};
    render();
    return;
  }

  let fetchTab=dqdLeagueTab==='clubs'?'standings':dqdLeagueTab;
  if(fetchTab!=='standings')dqdSeasonId='';
  if(dqdSeasonId&&fetchTab==='standings'){
    await selectDirSeason(dqdSeasonId);
    return;
  }

  let cacheKey=dqdLeagueCid+':'+fetchTab;
  let stKey=dqdLeagueCid+':standings';
  if(force){
    dqdLeagueCache.delete(cacheKey);
    if(fetchTab==='standings')dqdStandingsCache.delete(stKey);
  }
  if(!force&&dqdLeagueCache.has(cacheKey)&&dqdStandingsCache.has(stKey)){
    dqdReqSeq++;dqdBusy=false;
    dqdLeagueData=dqdLeagueCache.get(cacheKey);
    render();return;
  }
  let seq=++dqdReqSeq;
  dqdBusy=true;render();
  try{
    const fetchFastStandings=async()=>{
      let j=await invoke('dqd_standing_fast',{cid:dqdLeagueCid}).catch(()=>null);
      let p=j?parseStandingsJson(j):null;
      if(p&&p.rows&&p.rows.length)return {cid:dqdLeagueCid,tab:'standings',...p};
      let h=await invoke('dqd_league',{cid:dqdLeagueCid,tab:'standings'});
      return {cid:dqdLeagueCid,tab:'standings',url:h.url,...parseDqdLeagueHtml(h.html||'','standings')};
    };
    if(fetchTab==='standings'){
      let stObj=await fetchFastStandings();
      if(seq!==dqdReqSeq)return;
      dqdLeagueData=stObj;
      dqdLeagueCache.set(cacheKey,stObj);
      dqdStandingsCache.set(stKey,stObj);
    }else{
      let needSt=!dqdStandingsCache.has(stKey);
      let [res,stObj]=await Promise.all([
        invoke('dqd_league',{cid:dqdLeagueCid,tab:fetchTab}),
        needSt?fetchFastStandings().catch(()=>null):Promise.resolve(null)
      ]);
      if(seq!==dqdReqSeq)return;
      let parsed=parseDqdLeagueHtml(res.html||'',fetchTab);
      dqdLeagueData={cid:dqdLeagueCid,tab:fetchTab,url:res.url,...parsed};
      dqdLeagueCache.set(cacheKey,dqdLeagueData);
      if(stObj){
        dqdLeagueCache.set(stKey,stObj);
        dqdStandingsCache.set(stKey,stObj);
      }
    }
  }catch(e){
    if(seq!==dqdReqSeq)return;
    dqdLeagueData={cid:dqdLeagueCid,tab:fetchTab,error:typeof e==='string'?e:String(e)};
  }finally{if(seq===dqdReqSeq){dqdBusy=false;render()}}
}

async function runGlobalSearch(override){
  forceHideGameNow();
  let kw=(override!==undefined?override:$('#q').value).trim();
  if(!kw)return;
  $('#q').value=kw;
  dqdQuery=kw;
  runSceneTransition('hub:search',async()=>{
    workspace='dqd';dqdTab='search';
    updateNavActive();
    dqdBusy=true;render();
    try{dqdSearchData=await invoke('dqd_search',{keyword:kw})}
    catch(e){dqdSearchData={error:typeof e==='string'?e:String(e)}}
    finally{dqdBusy=false;render()}
  });
}

// ================================================================
// Structured Detail Loaders
// ================================================================
function parseDqdHtml(kind,html,meta={}){
  const nuxt=extractNuxtData(html);
  if(kind==='team'){
    if(nuxt?.teamInfo){
      return {
        kind:'team',title:nuxt.teamInfo.name||meta.name||'球队',info:nuxt.teamInfo,
        news:(nuxt.newsList||[]).map(n=>({id:n.id,title:n.title,time:n.time,img:n.image||n.thumb||'',comments:n.comments||n.comments_total||0,tag:n.category||''})),
        schedule:nuxt.scheduleList||[],
        meta:{...meta,img:nuxt.teamInfo.logo||meta.img,sub:(nuxt.teamInfo.englishName||'')+(nuxt.teamInfo.city?' · '+nuxt.teamInfo.city:'')}
      };
    }
    const doc=new DOMParser().parseFromString(html,'text/html');
    let title=(doc.title||'').replace(/\s*-\s*懂球帝.*/,'')||meta.name||'球队';
    let news=[...doc.querySelectorAll('.tp-news-item')].map(el=>{
      let a=el.closest('a')||el.querySelector('a');
      let am=(a?.getAttribute('href')||'').match(/\/articles\/(\d+)/);
      return {id:am?am[1]:'',title:el.querySelector('.tp-news-item__title')?.textContent?.trim()||'',time:el.querySelector('.tp-news-item__time')?.textContent?.trim()||'',img:el.querySelector('img')?.getAttribute('src')||'',comments:el.querySelector('.tp-news-item__comments')?.textContent?.trim()||''};
    }).filter(n=>n.title);
    return {kind:'team',title,info:null,news,schedule:[],meta};
  }
  if(kind==='player'){
    if(nuxt?.detail||nuxt?.ability){
      let base=nuxt.detail?.base_info||{};
      return {
        kind:'player',title:base.person_name||meta.name||'球员',base,
        honors:nuxt.detail?.honor_info||[],transfers:nuxt.detail?.transfer_info||[],injuries:nuxt.detail?.injury_info||[],
        ability:nuxt.ability||null,recentMatches:nuxt.recentMatches?.list||nuxt.recentMatches||[],statsRaw:nuxt.statsRaw||null,teammates:nuxt.teammates?.data?.list||[],
        meta:{...meta,img:base.person_logo||meta.img,sub:[base.person_en_name,base.nationality,base.team_name].filter(Boolean).join(' · ')}
      };
    }
    const doc=new DOMParser().parseFromString(html,'text/html');
    let title=(doc.title||'').replace(/\s*-\s*懂球帝.*/,'')||meta.name||'球员';
    return {kind:'player',title,base:null,tables:[],meta};
  }
  if(nuxt?.headerInfo||nuxt?.matchDetailHeaderData||nuxt?.analysisInitData){
    let hi=nuxt.headerInfo||{}, hd=nuxt.matchDetailHeaderData||{}, an=nuxt.analysisInitData||{};
    let hName=hi.team_A_name||an.team_A||meta.home||'';
    let aName=hi.team_B_name||an.team_B||meta.away||'';
    let title=(hName&&aName)?(hName+' vs '+aName):(meta.name||'比赛详情');
    return {
      kind:'match',title,header:hi,formation:hd.matchFormation||null,relatedNews:hd.relatedNews||[],
      analysis:an,
      meta:{...meta,home:hName,away:aName,homeId:normDqdTeamId(hi.team_A_id||((an.team_A_href||'').match(/(\d+)/)?.[1])||meta.homeId||''),awayId:normDqdTeamId(hi.team_B_id||((an.team_B_href||'').match(/(\d+)/)?.[1])||meta.awayId||'')}
    };
  }
  const doc=new DOMParser().parseFromString(html,'text/html');
  return {kind:'match',title:(doc.title||'').replace(/视频直播.*/,'').replace(/\s*-\s*懂球帝.*/,'')||meta.name||'比赛详情',header:null,formation:null,relatedNews:[],meta};
}

async function openDqdDetail(kind,id,meta={}){
  forceHideGameNow();
  let realId=kind==='team'?normDqdTeamId(id):String(id);
  runSceneTransition('hub:detail:'+kind+':'+realId,async()=>{
    pushHubHistory();
    workspace='dqd';dqdTab='detail';
    dqdDetailSubTab=kind==='team'?'squad':(kind==='match'?'stats':'overview');
    if(kind==='match'){mdShowAllHome=false;mdShowAllAway=false}
    if(kind==='player'){plSubTab='overview'}
    if(kind==='team'){tmPosFilter='all';tmSearchQ='';tmSortMode='num';tmSchFilter='all'}
    updateNavActive();

    // Instant 0ms hit from in-memory TTL cache!
    let seq=++dqdReqSeq;
    let cKey=kind+':'+realId;
    let ttl=kind==='match'?120000:900000;
    let cached=dqdDetailCache.get(cKey);
    if(cached&&(Date.now()-cached.ts)<ttl){
      dqdDetailData=cached.data;
      if(kind==='match'){
        let hasPlayed=!!((dqdDetailData.overview?.statistics?.list?.length)||(dqdDetailData.overview?.events&&Object.keys(dqdDetailData.overview.events).length));
        dqdDetailSubTab=hasPlayed?'stats':'preview';
        if(typeof DqdPro!=='undefined')DqdPro.hydrateMatchExtras(dqdDetailData);
      }else if(kind==='player'){
        fetchPlayerCutout(realId,dqdDetailData.base?.person_en_name||'',dqdDetailData.base?.person_logo||dqdDetailData.meta?.img||'',false);
      }
      dqdBusy=false;render();return;
    }

    dqdBusy=true;dqdDetailData={loading:true,kind,id:realId,meta};render();
    try{
      if(kind==='team'){
        let [res,sqRes,detRes]=await Promise.all([
          invoke('dqd_detail',{kind:'team',id:realId}),
          invoke('dqd_team_members',{id:realId}).catch(()=>null),
          invoke('dqd_team_detail',{id:realId}).catch(()=>null)
        ]);
        if(seq!==dqdReqSeq)return;
        let parsed=parseDqdHtml('team',res.html||'',meta);
        parsed.squad=sqRes?.data?.list||[];
        // Normalize club honors (prefer honor_info sorted by importance, fallback to trophy_info)
        let rawH=(Array.isArray(detRes?.honor_info)&&detRes.honor_info.length)
          ?detRes.honor_info.map(h=>({
            name:h.name||'',logo:h.logo||'',times:Number(h.times)||h.honor_list?.length||0,
            importance:Number(h.importance)||0,
            seasons:(h.honor_list||[]).map(x=>x.season_name).filter(Boolean)
          }))
          :(Array.isArray(detRes?.trophy_info)?detRes.trophy_info.map(t=>({
            name:t.competition_name||'',logo:t.trophy_img||'',times:Number(t.times)||t.lists?.length||0,
            importance:0,
            seasons:(t.lists||[]).map(x=>x.season_name).filter(Boolean)
          })):[]);
        parsed.honors=rawH.filter(h=>h.name&&h.times>0);
        parsed.totalTrophies=parsed.honors.reduce((s,h)=>s+(Number(h.times)||0),0);
        parsed.allTimeGoals=Array.isArray(detRes?.goals_info)?detRes.goals_info:[];
        parsed.allTimeApps=Array.isArray(detRes?.apps_info)?detRes.apps_info:[];
        parsed.historyCoaches=Array.isArray(detRes?.history_coach)?detRes.history_coach:[];
        dqdDetailData={...parsed,id:realId,url:res.url};
        lruSet(dqdDetailCache,cKey,{ts:Date.now(),data:dqdDetailData},30);
      }else if(kind==='match'){
        let [res,ovRes,lnRes]=await Promise.all([
          invoke('dqd_detail',{kind:'match',id:realId}),
          invoke('dqd_match_overview',{id:realId}).catch(()=>null),
          invoke('dqd_match_lineup',{id:realId}).catch(()=>null)
        ]);
        if(seq!==dqdReqSeq)return;
        let parsed=parseDqdHtml('match',res.html||'',meta);
        parsed.overview=ovRes||null;
        parsed.lineup=lnRes||null;

        let hasPlayedStats=!!((ovRes?.statistics?.list?.length)||(ovRes?.events&&Object.keys(ovRes.events).length));
        dqdDetailSubTab=hasPlayedStats?'stats':'preview';
        let obj={...parsed,id:realId,url:res.url};
        dqdDetailData=obj;
        lruSet(dqdDetailCache,cKey,{ts:Date.now(),data:obj},30);
        if(typeof DqdPro!=='undefined')DqdPro.hydrateMatchExtras(obj);

        // Render immediately first! Then stream both teams' last-match Starting XI non-blocking in background
        let recA=parsed.analysis?.recent_record?.team_A?.[0];
        let recB=parsed.analysis?.recent_record?.team_B?.[0];
        let lastMidA=(recA?.match_href||'').match(/(\d+)/)?.[1]||'';
        let lastMidB=(recB?.match_href||'').match(/(\d+)/)?.[1]||'';
        if(!hasPlayedStats&&(lastMidA||lastMidB)){
          Promise.all([
            lastMidA?invoke('dqd_match_lineup',{id:lastMidA}).catch(()=>null):Promise.resolve(null),
            lastMidB?invoke('dqd_match_lineup',{id:lastMidB}).catch(()=>null):Promise.resolve(null)
          ]).then(([lA,lB])=>{
            const pickTeamLineup=(ln,teamName,teamId)=>{
              if(!ln?.persons)return null;
              let ta=ln.persons.team_A, tb=ln.persons.team_B;
              let nid=teamId?normDqdTeamId(teamId):'';
              const matches=(t)=>{
                if(!t)return false;
                if(nid&&t.team_id&&normDqdTeamId(t.team_id)===nid)return true;
                if(teamName&&t.team_name&&(t.team_name===teamName||t.team_name.includes(teamName)||teamName.includes(t.team_name)))return true;
                return false;
              };
              if(matches(ta))return ta;
              if(matches(tb))return tb;
              return ta?.lineups?.length?ta:(tb?.lineups?.length?tb:null);
            };
            obj.lastXI={
              home:{rec:recA,data:pickTeamLineup(lA,parsed.meta?.home,parsed.meta?.homeId)},
              away:{rec:recB,data:pickTeamLineup(lB,parsed.meta?.away,parsed.meta?.awayId)}
            };
            if(appMode==='hub'&&dqdTab==='detail'&&dqdDetailData===obj)renderMatchDetailStage();
          });
        }
      }else{
        // For player: if enName is already known, fetch HD half-body cutout in parallel at T=0ms;
        // otherwise check ONLY the <1ms local disk cache first (never run local headshot fallback before enName loads!)
        if(kind==='player'){
          if(meta.enName)fetchPlayerCutout(realId,meta.enName,meta.img||'',false);
          else fetchPlayerCutout(realId,'','',true);
          let [res,jsonDet]=await Promise.all([
            invoke('dqd_detail',{kind,id:realId}).catch(()=>({html:'',url:''})),
            invoke('dqd_person_detail_json',{id:realId}).catch(()=>null)
          ]);
          if(seq!==dqdReqSeq)return;
          let parsed=parseDqdHtml(kind,res?.html||'',meta);
          if(jsonDet&&typeof DqdPro!=='undefined')DqdPro.mergePlayerJson(parsed,jsonDet);
          dqdDetailData={...parsed,id:realId,url:res?.url||''};
          lruSet(dqdDetailCache,cKey,{ts:Date.now(),data:dqdDetailData},30);
          let enName=parsed.base?.person_en_name||'';
          let fallbackImg=parsed.base?.person_logo||meta.img||'';
          fetchPlayerCutout(realId,enName,fallbackImg,false);
        }else{
          let res=await invoke('dqd_detail',{kind,id:realId});
          if(seq!==dqdReqSeq)return;
          let parsed=parseDqdHtml(kind,res.html||'',meta);
          dqdDetailData={...parsed,id:realId,url:res.url};
          lruSet(dqdDetailCache,cKey,{ts:Date.now(),data:dqdDetailData},30);
        }
      }
    }catch(e){
      if(seq!==dqdReqSeq)return;
      dqdDetailData={error:typeof e==='string'?e:String(e),kind,id:realId,meta};
    }finally{if(seq===dqdReqSeq){dqdBusy=false;render()}}
  });
}

// Conservative White-Studio Chroma-Keyer (ONLY for tall torso shots on pure #fff studio backdrops; never eats blond hair or square headshots!)
async function makeLocalTransparentCutout(imgUrl){
  if(!imgUrl||!imgUrl.startsWith('https://'))return '';
  try{
    let res=await invoke('dqd_fetch_img_b64',{url:imgUrl});
    let b64=res?.dataUri||'';
    if(!b64)return '';
    return await new Promise(resolve=>{
      let im=new Image();
      im.onload=()=>{
        try{
          let w=im.naturalWidth||150, h=im.naturalHeight||150;
          // Square neck-cropped headshots look far cleaner in the luminous circular broadcast medallion than blown up as floating heads
          if(h<w*1.06){resolve('');return}
          let cv=document.createElement('canvas');
          cv.width=w;cv.height=h;
          let ctx=cv.getContext('2d',{willReadFrequently:true});
          ctx.drawImage(im,0,0,w,h);
          let imgd=ctx.getImageData(0,0,w,h), d=imgd.data;
          const isBg=idx=>{
            let r=d[idx], g=d[idx+1], b=d[idx+2], a=d[idx+3];
            if(a<20)return true;
            let mx=Math.max(r,g,b), mn=Math.min(r,g,b);
            // Strict near-pure-white check so sunlit skin & pale blond hair are NEVER eroded
            return r>=243&&g>=243&&b>=243&&(mx-mn)<=9;
          };
          let topWhite=(isBg(0)?1:0)+(isBg((w-1)*4)?1:0)+(isBg((h-1)*w*4)?1:0)+(isBg(((h-1)*w+w-1)*4)?1:0);
          if(topWhite<2){resolve('');return}
          let vis=new Uint8Array(w*h), q=new Int32Array(w*h), head=0, tail=0;
          const push=(x,y)=>{
            if(x<0||x>=w||y<0||y>=h)return;
            let p=y*w+x;
            if(vis[p])return;
            if(isBg(p*4)){vis[p]=1;q[tail++]=p}
          };
          for(let x=0;x<w;x++){push(x,0);push(x,h-1)}
          for(let y=0;y<h;y++){push(0,y);push(w-1,y)}
          while(head<tail){
            let p=q[head++], x=p%w, y=(p-x)/w;
            d[p*4+3]=0;
            push(x-1,y);push(x+1,y);push(x,y-1);push(x,y+1);
          }
          if(tail/(w*h)>0.68){resolve('');return}
          for(let y=1;y<h-1;y++){
            for(let x=1;x<w-1;x++){
              let p=y*w+x;
              if(vis[p])continue;
              if(vis[p-1]||vis[p+1]||vis[p-w]||vis[p+w]){
                let idx=p*4, mx=Math.max(d[idx],d[idx+1],d[idx+2]), mn=Math.min(d[idx],d[idx+1],d[idx+2]);
                if(mx>=228&&(mx-mn)<=18)d[idx+3]=Math.round(d[idx+3]*0.38);
                else d[idx+3]=Math.round(d[idx+3]*0.82);
              }
            }
          }
          ctx.putImageData(imgd,0,0);
          resolve(cv.toDataURL('image/png'));
        }catch{resolve('')}
      };
      im.onerror=()=>resolve('');
      im.src=b64;
    });
  }catch{return ''}
}

let _cutoutVerSeq=0;
async function fetchPlayerCutout(pid,enName='',fallbackLogo='',diskOnly=false){
  let key=String(pid||'').trim();
  if(!key)return;
  let cleanEn=String(enName||'').trim();
  let cur=playerCutoutCache.get(key);
  // Already have a real HD half-body cutout
  if(cur?.cutout&&!cur.isLocal)return;
  // Disk-only hover warm-up: skip if already checked disk or currently loading
  if(diskOnly&&(cur?.checkedDisk||cur?.loading))return;
  // Already tried fetching with an English name (and not rate-limited) and still loading or finished
  if(!diskOnly&&cur?.loading&&cur.loadingWithName)return;
  if(!diskOnly&&cur?.triedWithName&&!cur.rateLimited&&(cur.cutout||!fallbackLogo||cur.triedLocal))return;

  let ver=++_cutoutVerSeq;
  lruSet(playerCutoutCache,key,{
    ...(cur||{}),
    loading:true,
    loadingWithName:!diskOnly&&!!cleanEn,
    ver,
    checkedDisk:true
  },48);

  try{
    let res=await invoke('dqd_player_cutout',{id:key,name:cleanEn,diskOnly:!!diskOnly});
    let latest=playerCutoutCache.get(key);
    if(latest&&latest.ver&&latest.ver>ver)return;

    if(res?.throttled||res?.rateLimited){
      // Never poison cache on temporary throttle / Cloudflare 1015; retry right after Rust's exact backoff window!
      lruSet(playerCutoutCache,key,{...(cur||{}),loading:false,loadingWithName:false,checkedDisk:true,triedWithName:false,rateLimited:true,ver},48);
      if(!diskOnly&&cleanEn){
        let waitMs=Math.max(2500,Number(res?.retryAfterMs)||5000);
        setTimeout(()=>{
          if(appMode==='hub'&&dqdTab==='detail'&&dqdDetailData?.kind==='player'&&String(dqdDetailData.id)===key){
            let nowRec=playerCutoutCache.get(key);
            if(!nowRec?.cutout||nowRec.isLocal)fetchPlayerCutout(key,cleanEn,fallbackLogo,false);
          }
        },waitMs);
      }
      return;
    }

    let uri=res?.dataUri||res?.cutout||'';
    let isLocalCut=false;
    let didTryName=!diskOnly&&!!cleanEn;

    // Only attempt conservative local cutout AFTER real HD query with English name genuinely returned nothing
    if(!uri&&!diskOnly&&fallbackLogo&&appMode==='hub'&&dqdTab==='detail'&&dqdDetailData?.kind==='player'&&String(dqdDetailData.id)===key){
      uri=await makeLocalTransparentCutout(fallbackLogo);
      isLocalCut=!!uri;
    }

    lruSet(playerCutoutCache,key,{
      cutout:uri||(cur?.cutout||''),
      render:'',
      isLocal:uri?isLocalCut:!!cur?.isLocal,
      loading:false,
      loadingWithName:false,
      checkedDisk:true,
      triedWithName:cur?.triedWithName||didTryName,
      triedLocal:cur?.triedLocal||(!diskOnly&&!!fallbackLogo),
      rateLimited:false,
      ver
    },48);

    if(uri&&appMode==='hub'&&dqdTab==='detail'&&dqdDetailData?.kind==='player'&&String(dqdDetailData.id)===key){
      renderPlayerProfileStage();
    }
  }catch{
    let latest=playerCutoutCache.get(key);
    if(!latest||latest.ver<=ver)playerCutoutCache.delete(key);
  }
}
function prefetchPlayerCutout(pid,enName){
  // Hover prefetch ONLY warms the <1ms local disk cache — ZERO external API calls so Cloudflare 1015 never triggers!
  if(!pid)return;
  clearTimeout(prefetchTimer);
  prefetchTimer=setTimeout(()=>fetchPlayerCutout(pid,'','',true),120);
}

async function openDqdArticle(id,meta={}){
  if(!id)return;
  forceHideGameNow();
  runSceneTransition('hub:detail:article:'+String(id),async()=>{
    pushHubHistory();
    workspace='dqd';dqdTab='detail';
    updateNavActive();
    dqdBusy=true;dqdDetailData={loading:true,kind:'article',id:String(id),meta};render();
    try{
      let bundle=await invoke('dqd_article_bundle',{id:String(id)}).catch(()=>null);
      let det=bundle?.detail||{};
      let body=det?.body||'';
      let title=det?.title||meta.title||'新闻详情';
      let author=det?.writer||det?.source||'懂球帝';
      let time=det?.time||det?.show_time||meta.time||'';
      let rel=Array.isArray(bundle?.relative)?bundle.relative.map(r=>({id:String(r.id||''),title:r.title||'',time:r.time||''})).filter(r=>r.id&&r.title):[];
      let url='https://www.dongqiudi.com/articles/'+String(id)+'.html';
      if(!body){
        let res=await invoke('dqd_article',{id:String(id)});
        let nuxt=extractNuxtData(res.html||'');
        let art=nuxt?.article||{};
        body=art.body||art.rawBody||'';
        title=art.title||title;
        author=art.author||art.source||author;
        time=art.time||art.publishedAt||time;
        if(!rel.length)rel=nuxt?.relatedNews||[];
        url=res.url||url;
      }
      let cleanBody=sanitizeArticleHtml(body);
      let topVideoSrc=meta.videoSrc||det?.video_info?.video_src||'';
      let topPoster=meta.poster||det?.video_info?.video_image||det?.thumb||'';
      if(topVideoSrc&&!cleanBody.includes('<video')){
        cleanBody=buildNativeVideoBox(topVideoSrc,topPoster)+cleanBody;
      }
      dqdDetailData={
        kind:'article',id:String(id),title,author,time,
        visits:det?.visit_total||0,
        editorWord:det?.editor_word||'',
        category:meta.tag||(topVideoSrc?'🎬 官方视频':''),
        bodyHtml:cleanBody,
        comments:bundle?.comments||null,
        relatedNews:rel,url,meta
      };
    }catch(e){dqdDetailData={error:typeof e==='string'?e:String(e),kind:'article',id:String(id),meta}}
    finally{dqdBusy=false;render()}
  });
}

// ================================================================
// Pure Local Offline Mini-Game Suite (足一把 / 看转会猜球员 / 生涯模拟器)
// 100% 本地离线同源 iframe 舞台：零外挂子 WebView 遮挡，保留游戏进度，支持一键同步官方题库
// ================================================================
const LOCAL_GAMES={
  zuyiba:{id:'zuyiba',name:'足一把',ico:'⚽',src:'games/zuyiba/index.html',syncable:true},
  playerclubs:{id:'playerclubs',name:'看转会',ico:'🔄',src:'games/playerclubs/index.html',syncable:true},
  'career-sim':{id:'career-sim',name:'生涯模拟',ico:'🏆',src:'games/career-sim/index.html',syncable:false},
  'mv-guess':{id:'mv-guess',name:'看身价',ico:'📉',src:'games/kym-arcade/index.html?mode=mv-guess',syncable:false},
  'comment-guess':{id:'comment-guess',name:'看神评',ico:'💬',src:'games/kym-arcade/index.html?mode=comment-guess',syncable:false},
  'squad-gacha':{id:'squad-gacha',name:'梦幻11人',ico:'🃏',src:'games/kym-arcade/index.html?mode=squad-gacha',syncable:false}
};
let activeLocalGame=(()=>{
  try{const g=localStorage.getItem('kym_active_local_game');return LOCAL_GAMES[g]?g:'zuyiba'}catch{return 'zuyiba'}
})();
let localGameSyncing=false;

function isAnyDialogOpen(){return !![...document.querySelectorAll('dialog')].some(d=>d.open)}
function forceHideGameNow(){
  if(dqdGameEverCreated){
    dqdGameEverCreated=false;
    invoke('close_game_view').catch(()=>{});
  }
  dqdGameActive=false;
}
function syncGameOverlay(){/* Local iframe requires zero child-webview bounds syncing */}

function renderLocalGameStage(){
  const stage=$('#gameStage');
  if(!stage)return;
  const g=LOCAL_GAMES[activeLocalGame]||LOCAL_GAMES.zuyiba;
  let bar=stage.querySelector('.game-stage-bar');
  let frame=stage.querySelector('#localGameFrame');
  if(!bar||!frame){
    stage.innerHTML='<div class="game-stage-bar"></div><iframe id="localGameFrame" class="local-game-frame" allowtransparency="true" title="足一把本地游戏厅"></iframe>';
    bar=stage.querySelector('.game-stage-bar');
    frame=stage.querySelector('#localGameFrame');
  }
  bar.innerHTML=''
    +'<div class="row" style="gap:8px">'
      +'<span class="ws-title" style="font-size:16px">🎮 足一把 · 纯本地离线版</span>'
      +'<span class="pill ok">离线秒开 · 零对战零天梯</span>'
    +'</div>'
    +'<div class="seg">'
      +Object.values(LOCAL_GAMES).map(item=>'<button type="button" class="'+(item.id===g.id?'on':'')+'" onclick="switchLocalGame(\''+item.id+'\')">'+item.ico+' '+esc(item.name)+'</button>').join('')
    +'</div>'
    +'<div class="row" style="gap:7px">'
      +(g.syncable?'<button type="button" class="btn-ghost" id="btnSyncGameDb" style="padding:5px 11px;font-size:12px" '+(localGameSyncing?'disabled':'')+' onclick="syncLocalGameDb()">'+(localGameSyncing?'⏳ 同步中…':'↻ 同步官方题库')+'</button>':'')
      +'<button type="button" class="btn-ghost" style="padding:5px 10px;font-size:12px" onclick="reloadGameView()" title="重新载入当前小游戏">↺ 重载</button>'
    +'</div>';
  if(frame.dataset.game!==g.id){
    frame.dataset.game=g.id;
    frame.src=g.src;
  }
}

function switchLocalGame(id){
  if(!LOCAL_GAMES[id])return;
  activeLocalGame=id;
  try{localStorage.setItem('kym_active_local_game',id)}catch{}
  dqdTab='game';
  workspace='dqd';
  updateNavActive();
  render();
}
function switchGameUrl(u){
  if(String(u).includes('playerclubs'))switchLocalGame('playerclubs');
  else if(String(u).includes('career-sim'))switchLocalGame('career-sim');
  else switchLocalGame('zuyiba');
}
function reloadGameView(){
  const frame=$('#localGameFrame');
  if(!frame)return;
  const g=LOCAL_GAMES[activeLocalGame]||LOCAL_GAMES.zuyiba;
  frame.src=g.src+'?r='+Date.now();
}
function closeGameView(){
  if(dqdTab==='game')openHubTab('home');
}
async function syncLocalGameDb(){
  const g=LOCAL_GAMES[activeLocalGame];
  if(!g||!g.syncable||localGameSyncing)return;
  localGameSyncing=true;
  renderLocalGameStage();
  try{
    const jsText=await invoke('fetch_local_game_db',{game:g.id});
    if(!jsText||jsText.length<5000)throw new Error('返回的官方题库内容异常');
    const stamp=new Date().toLocaleDateString('zh-CN');
    if(g.id==='zuyiba'){
      const arr=new Function(jsText+'; return typeof PLAYERS!=="undefined"?PLAYERS:null;')();
      if(!Array.isArray(arr)||arr.length<400)throw new Error('未能解析出有效的足一把球员数组');
      localStorage.setItem('kym_zuyiba_db_v1',JSON.stringify(arr));
      localStorage.setItem('kym_zuyiba_db_meta',JSON.stringify({count:arr.length,syncedAt:stamp}));
      if(typeof showToast==='function')showToast('足一把官方题库已更新','已同步最新 '+arr.length+' 名球员（本地离线缓存已生效）','⚽',{gold:true});
    }else if(g.id==='playerclubs'){
      const parsed=new Function(jsText+'; return {CLUBS:typeof CLUBS!=="undefined"?CLUBS:null,PLAYERS:typeof PLAYERS!=="undefined"?PLAYERS:null};')();
      if(!parsed?.CLUBS||!Array.isArray(parsed?.PLAYERS)||parsed.PLAYERS.length<200)throw new Error('未能解析出有效的转会题库');
      localStorage.setItem('kym_playerclubs_db_v1',JSON.stringify(parsed));
      if(typeof showToast==='function')showToast('看转会题库已更新','已同步最新 '+parsed.PLAYERS.length+' 名球员与 '+Object.keys(parsed.CLUBS).length+' 家俱乐部','🔄',{gold:true});
    }
    reloadGameView();
  }catch(e){
    if(typeof showToast==='function')showToast('题库同步失败','已保留当前本地离线题库：'+String(e?.message||e),'⚠️');
  }finally{
    localGameSyncing=false;
    renderLocalGameStage();
  }
}

async function openPlayerFromGame(cnName,enName){
  const q=String(cnName||enName||'').trim();
  if(!q)return;
  if(typeof showToast==='function')showToast('正在定位球员档案',q+' · 检索懂球帝全景资料…','🔎');
  try{
    let res=await invoke('dqd_search',{keyword:q});
    let persons=Array.isArray(res?.persons)?res.persons:(Array.isArray(res?.data?.persons)?res.data.persons:[]);
    if(!persons.length&&enName&&enName!==q){
      res=await invoke('dqd_search',{keyword:enName});
      persons=Array.isArray(res?.persons)?res.persons:(Array.isArray(res?.data?.persons)?res.data.persons:[]);
    }
    const hit=persons[0];
    const pid=hit?.id||hit?.person_id||hit?.player_id;
    if(pid){
      openDqdDetail('player',String(pid),{name:hit.name||q});
      return;
    }
  }catch{}
  runDqdSearch(q);
}
window.switchLocalGame=switchLocalGame;
window.openPlayerFromGame=openPlayerFromGame;

// ================================================================
// SVG Visualizations (Player Radar & Tactical Pitch Board)
// ================================================================
function buildRadarSvg(redar){
  if(!Array.isArray(redar)||redar.length<3)return '';
  const cx=135,cy=125,R=82,n=redar.length;
  const pt=(i,ratio)=>{let ang=(-Math.PI/2)+(i*2*Math.PI/n);return [cx+Math.cos(ang)*R*ratio,cy+Math.sin(ang)*R*ratio]};
  let rings=[0.25,0.5,0.75,1].map(r=>'<polygon points="'+Array.from({length:n},(_,i)=>pt(i,r).map(v=>v.toFixed(1)).join(',')).join(' ')+'" fill="none" stroke="rgba(255,255,255,.16)" stroke-width="1"/>').join('');
  let axes=redar.map((_,i)=>{let [x,y]=pt(i,1);return '<line x1="'+cx+'" y1="'+cy+'" x2="'+x.toFixed(1)+'" y2="'+y.toFixed(1)+'" stroke="rgba(255,255,255,.14)" stroke-width="1"/>'}).join('');
  let dataPts=redar.map((d,i)=>pt(i,Math.max(0.1,Math.min(1,(Number(d.val)||50)/100)))).map(p=>p.map(v=>v.toFixed(1)).join(',')).join(' ');
  let dots=redar.map((d,i)=>{let [x,y]=pt(i,Math.max(0.1,Math.min(1,(Number(d.val)||50)/100)));return '<circle cx="'+x.toFixed(1)+'" cy="'+y.toFixed(1)+'" r="4" fill="#4ade80" stroke="#04120c" stroke-width="1.5"/>'}).join('');
  let labels=redar.map((d,i)=>{let [x,y]=pt(i,1.26);return '<text x="'+x.toFixed(1)+'" y="'+y.toFixed(1)+'" fill="#e2f5ec" font-size="11.5" font-weight="700" text-anchor="middle" dominant-baseline="middle">'+esc(d.name)+' '+esc(d.val)+'</text>'}).join('');
  return '<svg viewBox="0 0 270 250" style="width:100%;max-width:270px;display:block;margin:0 auto">'+rings+axes+'<polygon points="'+dataPts+'" fill="rgba(74,222,128,.26)" stroke="#4ade80" stroke-width="2.2"/>'+dots+labels+'</svg>';
}

function buildPitchBoard(formation){
  let teamA=formation?.team_A, teamB=formation?.team_B;
  if(!teamA?.lineups?.length&&!teamB?.lineups?.length)return '';
  const xMapHome={GK:7,D1:19,D2:23,DM:29,M:34,AM:41,A:45};
  const xMapAway={GK:93,D1:81,D2:77,DM:71,M:66,AM:59,A:55};
  const yMap={L:14,CL:33,C:50,CR:67,R:86};

  function placeTeam(team,isHome){
    let lineups=team?.lineups||[];
    if(!lineups.length)return '';
    let hasCoords=lineups.some(p=>p.position_x&&p.position_x!=='');
    let nodes=[];

    if(hasCoords){
      let byRow=new Map();
      for(let p of lineups){let rx=p.position_x||'M';if(!byRow.has(rx))byRow.set(rx,[]);byRow.get(rx).push(p)}
      for(let [rx,arr] of byRow.entries()){
        let x=(isHome?xMapHome:xMapAway)[rx]??(isHome?32:68);
        arr.forEach((p,idx)=>{
          let y=yMap[p.position_y];
          if(y===undefined||arr.filter(q=>q.position_y===p.position_y).length>1)y=arr.length===1?50:(16+(idx/(arr.length-1))*68);
          if(!isHome)y=100-y;
          let dotInner=p.logo?'<img class="p-ava" src="'+esc(p.logo)+'" onerror="this.remove()">':esc(p.shirtnumber||'·');
          let rateBadge=p.rate&&Number(p.rate)>0?'<span class="pitch-rate">'+esc(p.rate)+'</span>':'';
          nodes.push('<div class="pitch-node" style="left:'+x+'%;top:'+y+'%" onclick="openDqdDetail(\'player\',\''+esc(p.person_id)+'\',{name:\''+qEsc(p.person)+'\',img:\''+esc(p.logo||'')+'\'})"><div class="pitch-dot '+(isHome?'home':'away')+'" style="position:relative">'+dotInner+rateBadge+'</div><div class="pitch-name">'+(p.shirtnumber?esc(p.shirtnumber)+' ':'')+esc(p.person)+'</div></div>');
        });
      }
      return nodes.join('');
    }

    // Fallback: position cleanly using formation string (e.g. "4-2-3-1" / "4-3-3") + formation_place!
    let sorted=[...lineups].sort((a,b)=>(Number(a.formation_place)||99)-(Number(b.formation_place)||99));
    let parts=(team?.formation||'').split('-').map(Number).filter(n=>n>0);
    let rows=parts.length?[1,...parts]:[1,4,4,2];
    let idx=0, rowCount=rows.length;
    rows.forEach((cnt,rIdx)=>{
      let slice=sorted.slice(idx,idx+cnt);
      idx+=cnt;
      let ratio=rowCount>1?(rIdx/(rowCount-1)):0;
      let x=isHome?(7+ratio*37):(93-ratio*37);
      slice.forEach((p,cIdx)=>{
        let y=slice.length===1?50:(16+(cIdx/(slice.length-1))*68);
        if(!isHome)y=100-y;
        let dotInner=p.logo?'<img class="p-ava" src="'+esc(p.logo)+'" onerror="this.remove()">':esc(p.shirtnumber||'·');
        let rateBadge=p.rate&&Number(p.rate)>0?'<span class="pitch-rate">'+esc(p.rate)+'</span>':'';
        nodes.push('<div class="pitch-node" style="left:'+x.toFixed(1)+'%;top:'+y.toFixed(1)+'%" onclick="openDqdDetail(\'player\',\''+esc(p.person_id)+'\',{name:\''+qEsc(p.person)+'\',img:\''+esc(p.logo||'')+'\'})"><div class="pitch-dot '+(isHome?'home':'away')+'" style="position:relative">'+dotInner+rateBadge+'</div><div class="pitch-name">'+(p.shirtnumber?esc(p.shirtnumber)+' ':'')+esc(p.person)+'</div></div>');
      });
    });
    return nodes.join('');
  }
  let svgLines='<svg class="pitch-lines" viewBox="0 0 1000 500" preserveAspectRatio="none"><rect x="20" y="20" width="960" height="460" fill="none" stroke="#fff" stroke-width="3"/><line x1="500" y1="20" x2="500" y2="480" stroke="#fff" stroke-width="3"/><circle cx="500" cy="250" r="72" fill="none" stroke="#fff" stroke-width="3"/><circle cx="500" cy="250" r="5" fill="#fff"/><rect x="20" y="120" width="135" height="260" fill="none" stroke="#fff" stroke-width="3"/><rect x="20" y="185" width="48" height="130" fill="none" stroke="#fff" stroke-width="3"/><rect x="845" y="120" width="135" height="260" fill="none" stroke="#fff" stroke-width="3"/><rect x="932" y="185" width="48" height="130" fill="none" stroke="#fff" stroke-width="3"/></svg>';
  return '<div class="pitch-board">'+svgLines+placeTeam(teamA,true)+placeTeam(teamB,false)+'</div>';
}

// Vertical Tactical Pitch Board (Expanded Broadcast Centerpiece with Full Readable Names)
function buildVerticalPitchBoard(homeTeam,awayTeam,labeled=true){
  const makeDot=(p,isHome,x,y)=>{
    let rVal=Number(p.rate);
    let hasRate=Number.isFinite(rVal)&&rVal>0;
    let tip='#'+(p.shirtnumber||'-')+' '+(p.person||'')+(hasRate?(' · ★'+rVal.toFixed(1)):'');
    let rateBadge=(labeled&&hasRate)?('<em class="vrate'+(rVal>=7.5?' hi':rVal<6.2?' lo':'')+'">'+rVal.toFixed(1)+'</em>'):'';
    return '<div class="md-vdot '+(isHome?'home':'away')+(labeled?' labeled':'')+'" style="left:'+x.toFixed(1)+'%;top:'+y.toFixed(1)+'%" onclick="openDqdDetail(\'player\',\''+esc(p.person_id)+'\',{name:\''+qEsc(p.person||'')+'\',img:\''+esc(p.logo||'')+'\'})">'
      +'<span class="vtip">'+esc(tip)+'</span>'
      +'<div class="orb">'+(labeled?esc(p.shirtnumber||''):'')+rateBadge+'</div>'
      +(labeled?'<span class="vlbl">'+esc(p.person||'')+'</span>':'')
      +'</div>';
  };
  const placeSide=(team,isHome)=>{
    let lineups=team?.lineups||[];
    if(!lineups.length)return '';
    let hasNumeric=lineups.some(p=>Number.isFinite(Number(p.position_x))&&Number(p.position_x)>0&&Number.isFinite(Number(p.position_y))&&Number(p.position_y)>0);
    let dots=[];
    if(hasNumeric){
      for(let p of lineups){
        let px=Math.max(10,Math.min(90,Number(p.position_x)||50));
        let py=Math.max(3,Math.min(97,Number(p.position_y)||50));
        let x=isHome?px:(100-px);
        let y=isHome?(4.8+(py/100)*41.2):(94.2-(py/100)*41.2);
        dots.push(makeDot(p,isHome,x,y));
      }
      return dots.join('');
    }
    let sorted=[...lineups].sort((a,b)=>(Number(a.formation_place)||99)-(Number(b.formation_place)||99));
    let parts=(team?.formation||'').split('-').map(Number).filter(n=>n>0);
    let rows=parts.length?[1,...parts]:[1,4,4,2];
    let idx=0, rCnt=rows.length;
    rows.forEach((cnt,rIdx)=>{
      let slice=sorted.slice(idx,idx+cnt);
      idx+=cnt;
      let ratio=rCnt>1?(rIdx/(rCnt-1)):0;
      let y=isHome?(7.5+ratio*37):(92.5-ratio*37);
      slice.forEach((p,cIdx)=>{
        let x=slice.length===1?50:(14+(cIdx/(slice.length-1))*72);
        if(!isHome)x=100-x;
        dots.push(makeDot(p,isHome,x,y));
      });
    });
    return dots.join('');
  };
  let svg='<svg viewBox="0 0 420 560" preserveAspectRatio="none">'
    +'<rect x="12" y="12" width="396" height="536" fill="none" stroke="#a7f3d0" stroke-width="1.8"/>'
    +'<line x1="12" y1="280" x2="408" y2="280" stroke="#a7f3d0" stroke-width="1.6"/>'
    +'<circle cx="210" cy="280" r="52" fill="none" stroke="#a7f3d0" stroke-width="1.6"/>'
    +'<circle cx="210" cy="280" r="3.6" fill="#a7f3d0"/>'
    +'<rect x="96" y="12" width="228" height="82" fill="none" stroke="#a7f3d0" stroke-width="1.6"/>'
    +'<rect x="152" y="12" width="116" height="32" fill="none" stroke="#a7f3d0" stroke-width="1.6"/>'
    +'<rect x="174" y="3" width="72" height="9" fill="none" stroke="#a7f3d0" stroke-width="1.4"/>'
    +'<path d="M164 94 A50 50 0 0 0 256 94" fill="none" stroke="#a7f3d0" stroke-width="1.4"/>'
    +'<rect x="96" y="466" width="228" height="82" fill="none" stroke="#a7f3d0" stroke-width="1.6"/>'
    +'<rect x="152" y="516" width="116" height="32" fill="none" stroke="#a7f3d0" stroke-width="1.6"/>'
    +'<rect x="174" y="548" width="72" height="9" fill="none" stroke="#a7f3d0" stroke-width="1.4"/>'
    +'<path d="M164 466 A50 50 0 0 1 256 466" fill="none" stroke="#a7f3d0" stroke-width="1.4"/>'
    +'</svg>';
  return '<div class="md-vpitch">'+svg+placeSide(homeTeam,true)+placeSide(awayTeam,false)+'</div>';
}

// ================================================================
// Shared Card Builders
// ================================================================
function renderMatchCardHtml(m,isMarq=false){
  let sc=(m.fs_A!==''&&m.fs_A!=null)?(m.fs_A+' - '+m.fs_B):'VS';
  let isLive=m.status==='Playing';
  let st=m.status==='Played'?'已完场':isLive?(m.minute?m.minute+"'":'进行中'):(m.start_play||'').slice(11,16)||'未开赛';
  let stTone=isLive?'ok':m.status==='Played'?'':'info';
  let title=m.team_A_name+' vs '+m.team_B_name;
  let aId=m.team_A_id?normDqdTeamId(m.team_A_id):'';
  let bId=m.team_B_id?normDqdTeamId(m.team_B_id):'';
  let aClick=aId?'event.stopPropagation();openDqdDetail(\'team\',\''+esc(aId)+'\',{name:\''+qEsc(m.team_A_name)+'\',img:\''+esc(m.team_A_logo||'')+'\'})':'event.stopPropagation();runGlobalSearch(\''+qEsc(m.team_A_name)+'\')';
  let bClick=bId?'event.stopPropagation();openDqdDetail(\'team\',\''+esc(bId)+'\',{name:\''+qEsc(m.team_B_name)+'\',img:\''+esc(m.team_B_logo||'')+'\'})':'event.stopPropagation();runGlobalSearch(\''+qEsc(m.team_B_name)+'\')';
  let metaArg='{name:\''+qEsc(title)+'\',sub:\''+qEsc((m.competition_name||'')+' · '+sc+' · '+(m.start_play||''))+'\',home:\''+qEsc(m.team_A_name)+'\',away:\''+qEsc(m.team_B_name)+'\',homeId:\''+esc(aId)+'\',awayId:\''+esc(bId)+'\'}';
  let lg=findLeagueByComp(m.competition_name);
  let starred=hubFavMatches.has(String(m.match_id));

  return '<div class="match-card'+(isMarq?' marquee':'')+'" onclick="openDqdDetail(\'match\',\''+esc(m.match_id)+'\','+metaArg+')">'
    +'<div class="mc-top"><span class="row" style="gap:6px">'+leagueIconHtml(lg,18)+'<b style="color:#f1f5f9">'+esc(m.competition_name||'赛事')+'</b>'+(isMarq?'<span class="pill gold">★ 豪门</span>':'')+'</span><span class="row" style="gap:5px"><button class="icon-circle" style="width:24px;height:24px;font-size:13px;color:'+(starred?'#fbbf24':'rgba(255,255,255,.5)')+'" title="关注比赛" onclick="event.stopPropagation();toggleHubFavById(\''+esc(m.match_id)+'\')">'+(starred?'★':'☆')+'</button><span class="pill '+stTone+'">'+(isLive?'<i class="dot ok pulse"></i>':'')+esc(st)+'</span></span></div>'
    +'<div class="mc-teams">'
    +'<div class="mc-side" title="点击查看球队详情" onclick="'+aClick+'"><img src="'+esc(m.team_A_logo||'')+'" onerror="this.style.display=\'none\'"><span>'+esc(m.team_A_name)+'</span></div>'
    +'<div class="mc-mid"><div class="mc-score">'+esc(sc)+'</div><div class="mc-time">'+esc((m.start_play||'').slice(5,16))+'</div></div>'
    +'<div class="mc-side" title="点击查看球队详情" onclick="'+bClick+'"><img src="'+esc(m.team_B_logo||'')+'" onerror="this.style.display=\'none\'"><span>'+esc(m.team_B_name)+'</span></div>'
    +'</div></div>';
}

function renderNewsCardHtml(a,idx=0){
  let id=a.id||a.article_id||'', img=a.thumb||a.litpic||a.image||'', time=a.display_time||a.published_at||a.time||'', cmts=a.comments_total??a.comments??'';
  return '<div class="news-card card-in" style="--i:'+idx+'" onclick="openDqdArticle(\''+esc(id)+'\',{title:\''+qEsc(a.title||'')+'\',time:\''+qEsc(time)+'\'})">'
    +(img?'<img class="news-card-img" src="'+esc(img)+'" referrerpolicy="no-referrer" onerror="this.style.display=\'none\'">':'')
    +'<div class="news-card-body"><div class="news-card-title">'+esc(stripHtml(a.title||''))+'</div>'
    +'<div class="news-card-meta"><span>'+esc(time)+'</span>'+(cmts!==''?'<span>💬 '+esc(cmts)+'</span>':'')+'</div></div></div>';
}

// ================================================================
// 1:1 CONCEPT MATCH CENTER STAGE (纯队徽迎风摇曳 + 精准北京时间滚轮切日)
// ================================================================
let mcWheelLock=0;
function getLoadedDates(){
  return [...new Set((dqdMatchesData?.list||[]).filter(isFootballMatch).map(m=>toBeijingPlay(m).iso).filter(Boolean))].sort();
}
function isDateFullyLoaded(iso){
  let loaded=getLoadedDates();
  if(!loaded.length)return false;
  if(loaded.length>=3)return iso>loaded[0]&&iso<loaded[loaded.length-1];
  return loaded.includes(iso);
}
function shiftMcDay(delta){
  let next=shiftDate(dqdDate,delta);
  switchPaneWithFade('.mc-hero-center',()=>{
    dqdDate=next;
    mcIndex=0;
    if(isDateFullyLoaded(next)){
      renderMatchCenterStage();
    }else{
      loadDqdMatches(next);
    }
  });
}
function goMcToday(){
  let t=todayStr();
  if(t===dqdDate)return;
  switchPaneWithFade('.mc-hero-center',()=>{
    dqdDate=t;
    mcIndex=0;
    if(isDateFullyLoaded(t))renderMatchCenterStage();
    else loadDqdMatches(t);
  });
}
function onMcDateWheel(e){
  e.preventDefault();
  let t=Date.now();
  if(t-mcWheelLock<180)return;
  mcWheelLock=t;
  shiftMcDay(e.deltaY>0?1:-1);
}
function onMcDateMiddleClick(e){
  if(e.button===1){
    e.preventDefault();
    shiftMcDay(e.shiftKey?-1:1);
  }
}
function onMcTickerWheel(e){
  if(Math.abs(e.deltaY)>Math.abs(e.deltaX)){
    e.preventDefault();
    e.currentTarget.scrollLeft+=e.deltaY;
  }
}

function toggleMcLgMenu(e){
  if(e)e.stopPropagation();
  mcLgMenuOpen=!mcLgMenuOpen;
  renderMatchCenterStage();
}
function setMcLeagueFilter(val){
  ClubDays.mode(false);
  if(!val){
    mcLeagueFilter='';mcIndex=0;renderMatchCenterStage();return;
  }
  // Support "LEAGUE::YYYY-MM-DD" jump for leagues playing on another loaded day in this week!
  let parts=String(val).split('::');
  mcLeagueFilter=parts[0];
  mcIndex=0;
  if(parts[1]&&parts[1]!==dqdDate){
    dqdDate=parts[1];
    if(isDateFullyLoaded(dqdDate))renderMatchCenterStage();
    else loadDqdMatches(dqdDate);
    return;
  }
  renderMatchCenterStage();
}

function getMcDayMatches(){
  let allFb=ClubDays.all();
  let dayOnly=allFb.filter(m=>toBeijingPlay(m).iso===dqdDate);
  let filtered=mcLeagueFilter?dayOnly.filter(m=>(m.competition_name||'').includes(mcLeagueFilter)):dayOnly;
  return {all:dayOnly,filtered,isDayFiltered:true};
}
function getMcList(){
  let {filtered}=getMcDayMatches();
  if(ClubDays.active())return filtered.filter(ClubDays.mine).sort((a,b)=>toBeijingPlay(a).full.localeCompare(toBeijingPlay(b).full)); if(mcLeagueFilter){
    return [...filtered].sort((a,b)=>{
      const w=x=>x.status==='Playing'?0:x.status==='Played'?2:1;
      let dw=w(a)-w(b);
      if(dw!==0)return dw;
      return toBeijingPlay(a).full.localeCompare(toBeijingPlay(b).full);
    });
  }
  let marq=filtered.filter(m=>ClubDays.mine(m)||isMarqueeMatch(m));
  let list=(mcOnlyMarquee&&marq.length)?marq:filtered;
  return [...list].sort((a,b)=>{
    const w=x=>x.status==='Playing'?0:x.status==='Played'?2:1;
    let dw=w(a)-w(b);
    if(dw!==0)return dw;
    return toBeijingPlay(a).full.localeCompare(toBeijingPlay(b).full);
  });
}
let mcFlipDir=0, mcStarTimer=null;
function toggleMcHeroStyle(){
  mcHeroStyle=mcHeroStyle==='star'?'crest':'star';
  localStorage.mcHeroStyle=mcHeroStyle;
  renderMatchCenterStage(true);
}
function scheduleSpotlightStars(matchId,aId,bId){
  clearTimeout(mcStarTimer);
  if(mcHeroStyle!=='star')return;
  const needA=aId&&!teamStarCache.get(aId)?.found;
  const needB=bId&&!teamStarCache.get(bId)?.found;
  if(!needA&&!needB)return;
  // 240ms debounce prevents rapid match-flipping from flooding TheSportsDB rate limits!
  mcStarTimer=setTimeout(()=>{
    if(appMode!=='hub'||dqdTab!=='home'||mcHeroStyle!=='star')return;
    let curM=getMcList()[mcIndex];
    if(!curM||String(curM.match_id)!==String(matchId))return;
    if(aId)fetchTeamStarForHero(aId,matchId,0);
    if(bId)fetchTeamStarForHero(bId,matchId,0);
  },240);
}
async function fetchTeamStarForHero(teamId,matchId,attempt=0){
  let tid=String(teamId||'').trim();
  if(!tid)return;
  let cur=teamStarCache.get(tid);
  if(cur&&(cur.loading||cur.found||(cur.checked&&!cur.rateLimited)))return;
  lruSet(teamStarCache,tid,{...(cur||{}),loading:true},48);
  try{
    let res=await invoke('dqd_team_star',{id:tid});
    if(res?.found&&res?.dataUri){
      let rec={
        loading:false,checked:true,found:true,rateLimited:false,
        person_id:String(res.person_id||''),
        person_name:res.person_name||'',
        person_en_name:res.person_en_name||'',
        shirtnumber:String(res.shirtnumber||''),
        position:res.position||'',
        goals:Number(res.goals||0),
        assists:Number(res.assists||0),
        mv_str:res.mv_str||'',
        cutout:res.dataUri
      };
      lruSet(teamStarCache,tid,rec,48);
      // Warm playerCutoutCache so clicking this star opens their full profile with 0ms HD cutout!
      if(rec.person_id){
        lruSet(playerCutoutCache,rec.person_id,{
          cutout:rec.cutout,render:'',isLocal:false,loading:false,loadingWithName:false,
          checkedDisk:true,triedWithName:true,triedLocal:false,rateLimited:false,ver:++_cutoutVerSeq
        },48);
      }
      if(appMode==='hub'&&dqdTab==='home'&&mcHeroStyle==='star'){
        let curList=getMcList();
        let curM=curList[mcIndex];
        if(curM&&String(curM.match_id)===String(matchId))renderMatchCenterStage(true);
      }
      return;
    }
    let rl=!!res?.rateLimited;
    lruSet(teamStarCache,tid,{loading:false,checked:true,found:false,rateLimited:rl},48);
    if(rl&&attempt<3){
      let waitMs=Math.max(2500,Number(res?.retryAfterMs)||5000);
      setTimeout(()=>{
        if(appMode==='hub'&&dqdTab==='home'&&mcHeroStyle==='star'){
          let curList=getMcList();
          let curM=curList[mcIndex];
          if(curM&&String(curM.match_id)===String(matchId))fetchTeamStarForHero(tid,matchId,attempt+1);
        }
      },waitMs);
    }
  }catch{
    teamStarCache.delete(tid);
  }
}
function stepMcSpotlight(delta){
  let list=getMcList();
  if(!list.length)return;
  mcFlipDir=delta>=0?1:-1;
  switchPaneWithFade('.mc-hero-center',()=>{
    mcIndex=(mcIndex+delta+list.length)%list.length;
    renderMatchCenterStage();
  });
}
function pickMcSpotlight(idx){
  if(idx===mcIndex)return;
  mcFlipDir=idx>mcIndex?1:-1;
  switchPaneWithFade('.mc-hero-center',()=>{
    mcIndex=idx;
    renderMatchCenterStage();
  });
}

function renderMatchCenterStage(silent=false){
  let el=$('#mcStage');
  if(!el)return;
  ClubDays.sync(); let dateLabel=formatCnDateWeekday(dqdDate);
  let isTodayDate=dqdDate===todayStr();
  let dayTitle=isTodayDate?'今日赛程':'比赛日赛程';

  if(dqdBusy&&!silent){
    el.innerHTML='<div class="mc-hero-center"><div class="mc-league-row"><i class="dot ok pulse"></i> 正在同步 '+esc(dateLabel)+' 焦点赛事…</div></div>';
    return;
  }
  let {all:dayFb,filtered:dayLgFb}=getMcDayMatches();
  let marq=dayFb.filter(m=>ClubDays.mine(m)||isMarqueeMatch(m));
  let list=getMcList(); ClubDays.focus(list);

  // Build Tiered Frosted-Glass Popover items: Today's leagues + Other loaded days' leagues
  let allLoadedFb=ClubDays.week();
  let dayCompCounts=new Map();
  for(let x of dayFb){let c=x.competition_name||'其他';dayCompCounts.set(c,(dayCompCounts.get(c)||0)+1)}
  let weekOtherComps=new Map();
  for(let x of allLoadedFb){
    let c=x.competition_name||'';
    if(!c||dayCompCounts.has(c))continue;
    let dIso=toBeijingPlay(x).iso;
    if(!weekOtherComps.has(c))weekOtherComps.set(c,{count:0,nearest:dIso});
    let rec=weekOtherComps.get(c);
    rec.count++;
    if(Math.abs(new Date(dIso)-new Date(dqdDate))<Math.abs(new Date(rec.nearest)-new Date(dqdDate)))rec.nearest=dIso;
  }
  let popItems=[
    ...[...dayCompCounts.entries()].map(([c,cnt])=>({name:c,val:c,count:cnt,dateTag:'',isOtherDay:false})),
    ...[...weekOtherComps.entries()].map(([c,info])=>({name:c,val:c+'::'+info.nearest,count:info.count,dateTag:info.nearest.slice(5),isOtherDay:true}))
  ];
  let activeLgObj=mcLeagueFilter?findLeagueByComp(mcLeagueFilter):null;
  let mcLgPopHtml='<div class="lg-pop-wrap">'
    +'<button class="lg-pop-btn'+(mcLeagueFilter?' on':'')+'" onclick="toggleMcLgMenu(event)" title="按联赛筛选赛程（高亮五大联赛与国家队）">'
    +(activeLgObj?leagueIconHtml(activeLgObj,16):'<span>∇</span>')
    +'<span>'+(mcLeagueFilter?(esc(mcLeagueFilter)+' ('+dayLgFb.length+'场)'):('全部联赛 ('+dayCompCounts.size+')'))+'</span>'
    +'<span class="chev">▴</span></button>'
    +(mcLgMenuOpen?renderLeaguePopoverMenu(popItems,mcLeagueFilter,'setMcLeagueFilter','up'):'')
    +'</div>';

  let heroHtml='';
  let tickerHtml='';

  if(!list.length){
    heroHtml='<div class="mc-hero-center ws-anim">'
      +'<div class="mc-league-row">踢你妈 KYM · '+esc(dateLabel)+(isTodayDate?' · 今天':'')+(mcLeagueFilter?' · '+esc(mcLeagueFilter):'')+'</div>'
      +'<div style="font-size:26px;font-weight:700;color:#fff;margin-bottom:14px">'+(mcLeagueFilter?('当日暂无「'+esc(mcLeagueFilter)+'」赛事'):(ClubDays.active()?(ClubDays.loading()?'正在同步主队赛程…':'当天暂无已收录的主队比赛'):'该比赛日暂无焦点足球赛事'))+'</div>'
      +'<div class="row">'
      +(mcLeagueFilter?'<button class="btn" onclick="setMcLeagueFilter(\'\')">清除联赛筛选</button><button class="btn-ghost" onclick="schLeagueFilter=mcLeagueFilter;openHubTab(\'matches\')">去本周赛程找该联赛 ↗</button>':'')
      +'<button class="btn-ghost" onclick="shiftMcDay(-1)">‹ 前一天</button>'
      +(!isTodayDate?'<button class="btn-ghost" onclick="goMcToday()">回今天</button>':'')
      +'<button class="btn-ghost" onclick="shiftMcDay(1)">后一天 ›</button></div></div>';
    tickerHtml='<div class="muted" style="padding:18px 12px;font-size:13.5px">'+(mcLeagueFilter?('当日暂无「'+esc(mcLeagueFilter)+'」比赛，可在上方下拉切换其他联赛或滚动日期。'):(esc(dateLabel)+' 暂无赛事，滚动上方日期滚轮或点击左右箭头切换其他比赛日。'))+'</div>';
  }else{
    if(mcIndex>=list.length)mcIndex=0;
    let m=list[mcIndex];
    let bj=toBeijingPlay(m);
    let isLive=m.status==='Playing';
    let isDone=m.status==='Played';
    let hasScore=m.fs_A!==''&&m.fs_A!=null&&(isLive||isDone);
    let scoreStr=hasScore?(m.fs_A+' - '+m.fs_B):'VS';
    let shortDate=formatCnDateWeekday(bj.iso)+(bj.iso===todayStr()?' · 今天':'');
    let statusText=isLive
      ?(shortDate+' · 进行中 '+(m.minute?m.minute+"'":''))
      :isDone
        ?(shortDate+' · 已完场')
        :(shortDate+' · '+(bj.hm||'待定')+' 开赛');
    let lg=findLeagueByComp(m.competition_name);
    let lgLabel=m.competition_name||lg?.full||'焦点赛事';
    let roundStr=m.gameweek?(' · 第 '+m.gameweek+' 轮'):(m.round_name?(' · '+m.round_name):'');
    let aId=m.team_A_id?normDqdTeamId(m.team_A_id):'';
    let bId=m.team_B_id?normDqdTeamId(m.team_B_id):'';
    let title=m.team_A_name+' vs '+m.team_B_name;
    let metaArg='{name:\''+qEsc(title)+'\',sub:\''+qEsc((m.competition_name||'')+' · '+scoreStr)+'\',home:\''+qEsc(m.team_A_name)+'\',away:\''+qEsc(m.team_B_name)+'\',homeId:\''+esc(aId)+'\',awayId:\''+esc(bId)+'\'}';
    let starred=hubFavMatches.has(String(m.match_id));

    let aClick=aId?'openDqdDetail(\'team\',\''+esc(aId)+'\',{name:\''+qEsc(m.team_A_name)+'\',img:\''+esc(m.team_A_logo||'')+'\'})':'runGlobalSearch(\''+qEsc(m.team_A_name)+'\')';
    let bClick=bId?'openDqdDetail(\'team\',\''+esc(bId)+'\',{name:\''+qEsc(m.team_B_name)+'\',img:\''+esc(m.team_B_logo||'')+'\'})':'runGlobalSearch(\''+qEsc(m.team_B_name)+'\')';

    let centerDisplay=hasScore
      ?'<div class="mc-big-score">'+esc(scoreStr)+'</div>'
      :renderArtVs('lg','hub');

    let flipCls=(!silent&&mcFlipDir)?(mcFlipDir>0?' mc-flip-next':' mc-flip-prev'):'';
    mcFlipDir=0;
    let txC=d=>silent?'':(' tx-in'+(d?' '+d:''));
    let betCtx='[懂球帝赛前/实时] '+lgLabel+roundStr+' · '+m.team_A_name+' vs '+m.team_B_name+' · '+statusText+' · 当前比分 '+scoreStr;

    // Auto-resolve both teams' franchise star player HD half-body cutouts for the dramatic outer flanks (debounced so rapid flipping never trips rate limits)!
    if(mcHeroStyle==='star'){
      scheduleSpotlightStars(m.match_id,aId,bId);
    }
    let starA=aId?teamStarCache.get(aId):null;
    let starB=bId?teamStarCache.get(bId):null;

    // Outer Left & Right Flanks: Star Player HD Half-Body Cutouts (fallback to atmospheric club watermark when unavailable)
    const renderFlankStar=(side,teamName,teamLogo,starRec)=>{
      let useStar=(mcHeroStyle==='star'&&starRec?.found&&starRec?.cutout);
      if(!useStar){
        return teamLogo?'<img class="mc-bg-wm '+side+'" src="'+esc(teamLogo)+'" alt="">':'';
      }
      let pClick='openDqdDetail(\'player\',\''+esc(starRec.person_id)+'\',{name:\''+qEsc(starRec.person_name)+'\',enName:\''+qEsc(starRec.person_en_name)+'\',sub:\''+qEsc(teamName)+'\'})';
      let statBit=starRec.goals>0?(starRec.goals+'球'+(starRec.assists>0?(' '+starRec.assists+'助'):'')):(starRec.mv_str||starRec.position||'');
      return '<div class="mc-flank-star '+side+'" onclick="'+pClick+'" title="点击查看当家球星「'+esc(starRec.person_name)+'」全景档案">'
        +'<div class="mc-flank-glow '+side+'"></div>'
        +'<img class="mc-flank-img" src="'+esc(starRec.cutout)+'" alt="'+esc(starRec.person_name)+'">'
        +'<div class="mc-flank-tag '+side+'">'
          +(starRec.shirtnumber?'<b>#'+esc(starRec.shirtnumber)+'</b>':'')
          +'<span>'+esc(starRec.person_name)+'</span>'
          +(statBit?'<small>'+esc(statBit)+'</small>':'')
        +'</div>'
      +'</div>';
    };

    // Center Scoreboard Sides: Big Waving Club Crests flanking VS!
    const renderHeroSide=(side,teamName,teamLogo,teamClick,starRec)=>{
      let isHome=side==='home';
      let sideTag=isHome?'HOME · 主场':'AWAY · 客场';
      return '<div class="mc-hero-team '+side+(silent?'':' hero-art-in')+'" onclick="'+teamClick+'" title="点击查看俱乐部与完整阵容">'
        +'<div class="mc-crest-stage">'
          +'<div class="mc-crest-aura '+side+'"></div>'
          +renderWavingFlagHtml(teamLogo,teamName,side,'xl')
        +'</div>'
        +'<div class="mc-team-plate '+side+txC('tx-d1')+'">'
          +'<div class="mc-plate-top">'
            +'<span class="mc-side-badge '+side+'">'+sideTag+'</span>'
            +(mcHeroStyle==='star'&&starRec?.loading?'<span class="mc-star-loading">同步球星…</span>':'')
          +'</div>'
          +'<div class="tname">'+esc(teamName)+'</div>'
        +'</div>'
      +'</div>';
    };

    // Epic Broadcast Arena Backdrop: Converging Floodlight Cones + Horizon + Floating Stadium Sparks
    let arenaVfxHtml='<div class="mc-arena-vfx" aria-hidden="true">'
      +'<div class="mc-spot-cone home"></div>'
      +'<div class="mc-spot-cone away"></div>'
      +'<div class="mc-clash-horizon"></div>'
      +'<div class="mc-embers"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div>'
      +'</div>';
    let flanksHtml=renderFlankStar('home',m.team_A_name,m.team_A_logo,starA)
      +renderFlankStar('away',m.team_B_name,m.team_B_logo,starB);
    heroHtml='<div class="mc-hero-center'+flipCls+'">'
      +arenaVfxHtml
      +flanksHtml
      +'<div class="mc-league-row'+txC('')+'">'+leagueHeroIconHtml(m.competition_name)+'<span>'+(ClubDays.mine(m)?'★ 主队 · ':'')+esc(lgLabel)+esc(roundStr)+'</span>'+(hubLastAutoSync&&isTodayDate?'<span class="live-sync-pill"><i class="dot ok pulse"></i>同步 '+esc(hubLastAutoSync)+'</span>':'')+'</div>'
      +'<div class="mc-scoreboard-row">'
      +'<button class="mc-arrow" onclick="stepMcSpotlight(-1)" title="上一场 (←)">←</button>'
      +renderHeroSide('home',m.team_A_name,m.team_A_logo,aClick,starA)
      +'<div class="mc-hero-mid'+txC('tx-d2')+'">'
      +centerDisplay
      +'<div class="mc-live-state'+txC('tx-d3')+'">'+(isLive?'<i class="dot ok pulse"></i>':'<i class="dot" style="background:'+(isDone?'#94a3b8':'#4ade80')+'"></i>')+'<span>'+esc(statusText)+'</span></div>'
      +'<div class="mc-hero-links'+txC('tx-d4')+'">'
      +'<button onclick="openDqdDetail(\'match\',\''+esc(m.match_id)+'\','+metaArg+')">比赛详情 ↗</button>'
      +'<span style="opacity:.35">|</span>'
      +'<button class="'+(starred?'star-on':'')+'" onclick="toggleHubFavById(\''+esc(m.match_id)+'\')" title="'+(starred?'取消关注':'关注此比赛并开启开赛提醒')+'">'+(starred?'★ 已关注':'☆')+'</button>'
      +'<span style="opacity:.35">|</span>'
      +'<button onclick="toggleMcHeroStyle()" title="切换两侧「当家球星半身照」或「队徽水印」背景">'+(mcHeroStyle==='star'?'⭐ 侧翼球星:开':'🛡 侧翼队徽')+'</button>'
      +'<span style="opacity:.35">|</span>'
      +'<button class="btn-bet-mini" onclick="jumpToBettingForMatch(\''+qEsc(m.team_A_name)+'\',\''+qEsc(m.team_B_name)+'\',\''+qEsc(lgLabel)+'\',\''+qEsc(betCtx)+'\')" title="一键带入「赌你妈」模块查实盘盘口">赌你妈查盘 ↗</button>'
      +'</div></div>'
      +renderHeroSide('away',m.team_B_name,m.team_B_logo,bClick,starB)
      +'<button class="mc-arrow" onclick="stepMcSpotlight(1)" title="下一场 (→)">→</button>'
      +'</div>'
      +(list.length>1?'<div class="mc-dots">'+list.slice(0,12).map((_,i)=>'<i class="'+(i===mcIndex?'on':'')+'" onclick="pickMcSpotlight('+i+')"></i>').join('')+'</div>':'')
      +'</div>';

    tickerHtml=list.map((it,idx)=>{
      let itBj=toBeijingPlay(it);
      let live=it.status==='Playing', done=it.status==='Played';
      let tLbl=live?(it.minute?it.minute+"'":'LIVE'):done?'完场':(itBj.hm||'待定');
      let tCls=live?'':done?'done':'upcoming';
      let sA=(it.fs_A!==''&&it.fs_A!=null&&(live||done))?it.fs_A:'–';
      let sB=(it.fs_B!==''&&it.fs_B!=null&&(live||done))?it.fs_B:'–';
      let itTitle=it.team_A_name+' vs '+it.team_B_name;
      let itMeta='{name:\''+qEsc(itTitle)+'\',home:\''+qEsc(it.team_A_name)+'\',away:\''+qEsc(it.team_B_name)+'\',homeId:\''+esc(it.team_A_id?normDqdTeamId(it.team_A_id):'')+'\',awayId:\''+esc(it.team_B_id?normDqdTeamId(it.team_B_id):'')+'\'}';
      return '<div class="mc-tick-item'+(ClubDays.mine(it)?' cd-mark':'')+(idx===mcIndex?' active':'')+'" onclick="pickMcSpotlight('+idx+')" ondblclick="openDqdDetail(\'match\',\''+esc(it.match_id)+'\','+itMeta+')">'
        +'<div class="mc-tick-time '+tCls+'">'+esc(tLbl)+'</div>'
        +'<div class="mc-tick-teams">'
        +'<div class="mc-tick-row"><img src="'+esc(it.team_A_logo||'')+'" onerror="this.style.display=\'none\'"><span>'+esc(it.team_A_name)+'</span><b>'+esc(sA)+'</b></div>'
        +'<div class="mc-tick-row"><img src="'+esc(it.team_B_logo||'')+'" onerror="this.style.display=\'none\'"><span>'+esc(it.team_B_name)+'</span><b>'+esc(sB)+'</b></div>'
        +'</div></div>';
    }).join('');
  }

  let bottomHtml='<div class="mc-bottom-dock"><div class="mc-bottom-inner">'
    +'<div class="mc-bottom-head">'
    +'<div class="mc-date-wheel" onwheel="onMcDateWheel(event)" onmousedown="onMcDateMiddleClick(event)" title="滚动/中键点击滚轮或点击左右箭头切换比赛日">'
    +'<button class="cd-open" onclick="ClubDays.open()" title="打开主队月历">▦ 主队赛历</button>'
    +'<button class="dw-btn" onclick="shiftMcDay(-1)" title="前一天">‹</button>'
    +'<button class="b-date" onclick="ClubDays.open()">'+esc(dateLabel)+'</button>'

    +'<button class="dw-btn" onclick="shiftMcDay(1)" title="后一天">›</button>'
    +'</div>'
    +(isTodayDate?'<span class="pill ok">今天</span>':'<button class="btn-ghost" style="padding:3px 9px;font-size:12px" onclick="goMcToday()">回今天</button>')
    +'<div class="seg" style="margin-left:4px"><button class="'+(ClubDays.active()?'on':'')+'" onclick="ClubDays.toggle()">★ 主队 ('+dayFb.filter(ClubDays.mine).length+')</button><button class="'+(!ClubDays.active()&&!mcLeagueFilter&&mcOnlyMarquee&&marq.length?'on':'')+'" onclick="ClubDays.mode(false);mcLeagueFilter=\'\';mcOnlyMarquee=true;mcIndex=0;renderMatchCenterStage()">🔥 重点豪门 ('+marq.length+')</button><button class="'+(!ClubDays.active()&&!mcLeagueFilter&&(!mcOnlyMarquee||!marq.length)?'on':'')+'" onclick="ClubDays.mode(false);mcLeagueFilter=\'\';mcOnlyMarquee=false;mcIndex=0;renderMatchCenterStage()">当日全部 ('+dayFb.length+')</button></div>'
    +mcLgPopHtml
    +(mcLeagueFilter?'<button class="pill ok" style="cursor:pointer" onclick="setMcLeagueFilter(\'\')" title="清除联赛筛选">× 清除</button>':'')
    +'<span class="sp"></span>'
    +'<button class="all-link" onclick="openHubTab(\'matches\')">全部赛程 ↗</button></div>'
    +'<div class="mc-ticker" onwheel="onMcTickerWheel(event)">'+tickerHtml+'</div></div></div>';

  MatchView.stage(el,'home:'+(list[mcIndex]?.match_id||''),heroHtml,bottomHtml);
}

// ================================================================
// 1:1 CONCEPT SCHEDULE SPLIT STAGE (本周赛程全屏球场双栏视图)
// ================================================================
function pickSchMatch(id){
  if(String(id)===schSelectedId)return;
  switchPaneWithFade('.sch-spot',()=>{
    schSelectedId=String(id);
    renderScheduleStage();
  });
}
function toggleSchLgMenu(e){
  if(e)e.stopPropagation();
  schLgMenuOpen=!schLgMenuOpen;
  renderScheduleStage();
}
function setSchLeagueFilter(val){
  schLgMenuOpen=false;
  schLeagueFilter=String(val||'');
  schSelectedId='';
  renderScheduleStage();
}
function toggleSchLeague(lgName){
  schLgMenuOpen=false;
  schLeagueFilter=(schLeagueFilter===lgName)?'':lgName;
  schSelectedId='';
  renderScheduleStage();
}

function renderScheduleStage(){
  let el=$('#schStage'); ClubDays.sync();
  if(!el)return;
  if(dqdBusy){
    el.innerHTML='<div class="sch-left"><div class="sch-spot"><div class="sch-spot-lg"><i class="dot ok pulse"></i> 正在同步本周赛程…</div></div></div><div class="sch-right"><div class="col" style="padding-top:20px"><div class="skeleton"></div><div class="skeleton"></div><div class="skeleton"></div><div class="skeleton"></div></div></div>';
    return;
  }
  if((!dqdMatchesData||dqdMatchesData.error)&&!ClubDays.week().length){
    el.innerHTML='<div class="sch-left"></div><div class="sch-right"><div class="blank"><h3>'+esc(dqdMatchesData?.error||'赛程加载失败')+'</h3><div class="row" style="justify-content:center;gap:10px;margin-top:14px"><button class="btn" onclick="loadDqdMatches(dqdDate)">↻ 重新加载</button><button class="btn-ghost" onclick="openNetworkDiagnostics()">🩺 网络诊断</button></div></div></div>';
    return;
  }

  let allFb=ClubDays.week().sort((a,b)=>toBeijingPlay(a).full.localeCompare(toBeijingPlay(b).full));
  // Apply league filter if active
  let baseList=schLeagueFilter?allFb.filter(m=>(m.competition_name||'').includes(schLeagueFilter)):allFb;
  let isFavMatch=m=>hubFavMatches.has(String(m.match_id))||hubFavTeams.has(normDqdTeamId(m.team_A_id))||hubFavTeams.has(normDqdTeamId(m.team_B_id));
  let favList=baseList.filter(isFavMatch);
  let marqueeList=baseList.filter(m=>ClubDays.mine(m)||isMarqueeMatch(m));
  let liveList=baseList.filter(m=>m.status==='Playing');
  let fixtureList=baseList.filter(m=>m.status!=='Playing'&&m.status!=='Played');
  let doneList=baseList.filter(m=>m.status==='Played');

  let shown=dqdMatchFilter==='clubs'?baseList.filter(ClubDays.mine):dqdMatchFilter==='fav'?favList:dqdMatchFilter==='marquee'?marqueeList:dqdMatchFilter==='live'?liveList:dqdMatchFilter==='fixture'?fixtureList:dqdMatchFilter==='done'?doneList:baseList;

  // Determine date range badge (Beijing Time, e.g. 12月14日 - 12月20日)
  let allDates=[...new Set(allFb.map(m=>toBeijingPlay(m).iso).filter(Boolean))].sort();
  const fmtMD=iso=>{let p=iso.split('-');return p.length===3?(Number(p[1])+'月'+Number(p[2])+'日'):iso};
  let rangeText=allDates.length>=2?(fmtMD(allDates[0])+' - '+fmtMD(allDates[allDates.length-1])):(allDates[0]?fmtMD(allDates[0]):fmtMD(dqdDate));

  // Ensure a selected match for the left spotlight
  let sel=shown.find(m=>String(m.match_id)===schSelectedId)
    ||shown.find(m=>m.status==='Playing')
    ||shown.find(m=>m.status!=='Played'&&toBeijingPlay(m).iso>=todayStr())
    ||shown[0]||null;
  if(sel)schSelectedId=String(sel.match_id);

  // ---- LEFT COLUMN: Stadium Spotlight + Bottom 常用赛事 ----
  let leftSpot='';
  if(sel){
    let selBj=toBeijingPlay(sel);
    let isLive=sel.status==='Playing', isDone=sel.status==='Played';
    let hasScore=sel.fs_A!==''&&sel.fs_A!=null&&(isLive||isDone);
    let bigMid=hasScore?(sel.fs_A+' - '+sel.fs_B):(selBj.hm||'VS');
    let dayIso=selBj.iso;
    let subMid=isLive?('进行中 '+(sel.minute?sel.minute+"'":'')):isDone?('已完场 · '+formatCnDateWeekday(dayIso)):formatCnDateWeekday(dayIso);
    let lg=findLeagueByComp(sel.competition_name);
    let lgName=sel.competition_name||'焦点赛事';
    let extraMeta=sel.venue_name||sel.round_name||(sel.gameweek?('第 '+sel.gameweek+' 轮'):'');
    let aId=sel.team_A_id?normDqdTeamId(sel.team_A_id):'';
    let bId=sel.team_B_id?normDqdTeamId(sel.team_B_id):'';
    let title=sel.team_A_name+' vs '+sel.team_B_name;
    let metaArg='{name:\''+qEsc(title)+'\',sub:\''+qEsc(lgName+' · '+bigMid)+'\',home:\''+qEsc(sel.team_A_name)+'\',away:\''+qEsc(sel.team_B_name)+'\',homeId:\''+esc(aId)+'\',awayId:\''+esc(bId)+'\'}';
    let aClick=aId?'openDqdDetail(\'team\',\''+esc(aId)+'\',{name:\''+qEsc(sel.team_A_name)+'\',img:\''+esc(sel.team_A_logo||'')+'\'})':'runGlobalSearch(\''+qEsc(sel.team_A_name)+'\')';
    let bClick=bId?'openDqdDetail(\'team\',\''+esc(bId)+'\',{name:\''+qEsc(sel.team_B_name)+'\',img:\''+esc(sel.team_B_logo||'')+'\'})':'runGlobalSearch(\''+qEsc(sel.team_B_name)+'\')';
    let starred=hubFavMatches.has(String(sel.match_id));

    leftSpot='<div class="sch-spot">'
      +'<div class="sch-spot-lg tx-in">'+leagueHeroIconHtml(lgName)+'<span>'+esc(lgName)+(extraMeta?' · '+esc(extraMeta):'')+'</span></div>'
      +'<div class="sch-spot-main">'
      +'<div class="sch-spot-team hero-art-in" onclick="'+aClick+'" title="查看主队资料与阵容"><div class="sch-crest-glow home"></div>'+renderWavingFlagHtml(sel.team_A_logo,sel.team_A_name,'home','md')+'<span class="tx-in tx-d1">'+esc(sel.team_A_name)+'</span></div>'
      +'<div class="tx-in tx-d2" style="display:flex;flex-direction:column;align-items:center;gap:2px">'+(hasScore?'':renderArtVs('xs','hub'))+'<div class="sch-spot-time">'+esc(bigMid)+'</div><div class="sch-spot-sub">'+(isLive?'<i class="dot ok pulse" style="margin-right:5px"></i>':'')+esc(subMid)+'</div></div>'
      +'<div class="sch-spot-team hero-art-in" onclick="'+bClick+'" title="查看客队资料与阵容"><div class="sch-crest-glow away"></div>'+renderWavingFlagHtml(sel.team_B_logo,sel.team_B_name,'away','md')+'<span class="tx-in tx-d1">'+esc(sel.team_B_name)+'</span></div>'
      +'</div>'
      +'<div class="sch-spot-acts tx-in tx-d3">'
      +'<button class="btn-remind'+(starred?' on':'')+'" onclick="toggleHubFavById(\''+esc(sel.match_id)+'\')">'+(starred?'🔔 已设提醒':'🔔 开赛提醒')+'</button>'
      +'<button class="sch-spot-link" onclick="openDqdDetail(\'match\',\''+esc(sel.match_id)+'\','+metaArg+')">比赛详情 ↗</button>'
      +'</div></div>';
  }else{
    leftSpot='<div class="sch-spot"><div class="sch-spot-lg">当前筛选下暂无比赛</div></div>';
  }

  // Bottom-Left 常用赛事 (英超 / 西甲 / 意甲 / 德甲 / 法甲 / 欧冠)
  let commonLeagues=HUB_LEAGUES.slice(0,6);
  let commonHtml='<div class="sch-common"><div class="sch-common-head"><b>常用赛事</b><button onclick="openLeagueDirectory(dqdLeagueCid,\'clubs\')">全部赛事 ›</button>'+(schLeagueFilter?'<button class="pill ok" style="margin-left:auto" onclick="toggleSchLeague(\'\')">'+esc(schLeagueFilter)+' ×</button>':'')+'</div>'
    +'<div class="sch-common-grid">'+commonLeagues.map(l=>{
      let on=schLeagueFilter===l.name;
      let m=l.badgeMode||'light';
      let icoHtml=m==='pl'
        ?'<div class="tile-ico"><img class="pl-true" src="'+esc(l.logo)+'" alt="'+esc(l.name)+'"></div>'
        :m==='vivid'
          ?'<div class="tile-ico"><img class="vivid-dark" src="'+esc(l.logo)+'" alt="'+esc(l.name)+'"></div>'
          :m==='dark'
            ?'<div class="tile-ico"><img style="border-radius:8px" src="'+esc(l.logo)+'" alt="'+esc(l.name)+'"></div>'
            :'<div class="tile-ico light-bg"><img src="'+esc(l.logo)+'" alt="'+esc(l.name)+'"></div>';
      return '<div class="sch-lg-tile'+(on?' on':'')+'" onclick="toggleSchLeague(\''+esc(l.name)+'\')" title="筛选'+esc(l.full)+'赛程">'+icoHtml+'<span>'+esc(l.name)+'</span></div>';
    }).join('')+'</div></div>';

  // ---- RIGHT COLUMN: 本周赛程 Editorial List ----
  let schCompCounts=new Map();
  for(let x of allFb){let c=x.competition_name||'其他';schCompCounts.set(c,(schCompCounts.get(c)||0)+1)}
  let schPopItems=[...schCompCounts.entries()].map(([c,cnt])=>({name:c,val:c,count:cnt,dateTag:'',isOtherDay:false}));
  let schActiveLg=schLeagueFilter?findLeagueByComp(schLeagueFilter):null;
  let schLgPopHtml='<div class="lg-pop-wrap" style="margin-left:auto">'
    +'<button class="lg-pop-btn'+(schLeagueFilter?' on':'')+'" onclick="toggleSchLgMenu(event)">'
    +(schActiveLg?leagueIconHtml(schActiveLg,16):'<span>∇</span>')
    +'<span>'+(schLeagueFilter?esc(schLeagueFilter):'全部联赛')+'</span><span class="chev">▾</span></button>'
    +(schLgMenuOpen?renderLeaguePopoverMenu(schPopItems,schLeagueFilter,'setSchLeagueFilter','down'):'')
    +'</div>';

  // Group shown matches by Beijing Date (YYYY-MM-DD)
  let byDay=new Map();
  for(let m of shown){
    let day=toBeijingPlay(m).iso||'待定';
    if(!byDay.has(day))byDay.set(day,[]);
    byDay.get(day).push(m);
  }
  let today=todayStr();
  let listHtml='';
  if(!shown.length){
    listHtml='<div class="blank"><h3>当前筛选下暂无比赛</h3>'
      +(dqdMatchFilter==='marquee'?'<button class="btn" style="margin-top:10px" onclick="dqdMatchFilter=\'all\';renderScheduleStage()">查看全部足球 ('+baseList.length+')</button>':'')
      +'</div>';
  }else{
    let days=[...byDay.keys()].sort();
    for(let day of days){
      let items=byDay.get(day);
      let isToday=day===today;
      let dObj=new Date(day+'T00:00:00+08:00');
      let wk=isToday?'今天':(Number.isNaN(dObj.getTime())?'':['周日','周一','周二','周三','周四','周五','周六'][dObj.getDay()]);
      listHtml+='<div class="sch-day-hdr'+(isToday?' today':'')+'"><span>'+esc(fmtMD(day))+'</span><span class="wk">'+esc(wk)+'</span></div>';
      for(let m of items){
        let mid=String(m.match_id), isSel=mid===schSelectedId;
        let mBj=toBeijingPlay(m);
        let live=m.status==='Playing', done=m.status==='Played';
        let tStr=live?(m.minute?m.minute+"'":'进行中'):(mBj.hm||'待定');
        let hasSc=m.fs_A!==''&&m.fs_A!=null&&(live||done);
        let scStr=hasSc?(m.fs_A+' - '+m.fs_B):'–';
        let starred=hubFavMatches.has(mid);
        let aId=m.team_A_id?normDqdTeamId(m.team_A_id):'';
        let bId=m.team_B_id?normDqdTeamId(m.team_B_id):'';
        let metaArg='{name:\''+qEsc(m.team_A_name+' vs '+m.team_B_name)+'\',home:\''+qEsc(m.team_A_name)+'\',away:\''+qEsc(m.team_B_name)+'\',homeId:\''+esc(aId)+'\',awayId:\''+esc(bId)+'\'}';
        listHtml+='<div class="sch-row'+(ClubDays.mine(m)?' cd-mark':'')+(isSel?' sel':'')+'" onclick="pickSchMatch(\''+esc(mid)+'\')" ondblclick="openDqdDetail(\'match\',\''+esc(mid)+'\','+metaArg+')">'
          +'<div class="sr-t'+(live?' live':'')+'">'+esc(tStr)+'</div>'
          +'<div class="sr-lg" title="'+esc(m.competition_name||'')+'">'+(ClubDays.mine(m)?'★ ':'')+esc(m.competition_name||'赛事')+'</div>'
          +'<div class="sr-team home"><span>'+esc(m.team_A_name)+'</span><img src="'+esc(m.team_A_logo||'')+'" onerror="this.style.display=\'none\'"></div>'
          +'<div class="sr-sc'+(hasSc?'':' dash')+'">'+esc(scStr)+'</div>'
          +'<div class="sr-team"><img src="'+esc(m.team_B_logo||'')+'" onerror="this.style.display=\'none\'"><span>'+esc(m.team_B_name)+'</span></div>'
          +'<div class="sr-act">'
          +'<button class="'+(starred?'on':'')+'" title="关注 / 提醒" onclick="event.stopPropagation();toggleHubFavById(\''+esc(mid)+'\')">'+(starred?'★':'☆')+'</button>'
          +'<button title="查看比赛详情" onclick="event.stopPropagation();openDqdDetail(\'match\',\''+esc(mid)+'\','+metaArg+')">›</button>'
          +'</div></div>';
      }
    }
  }

  let rightHtml='<div class="sch-right">'
    +'<div class="sch-r-head"><h1>本周赛程</h1><span class="tz">北京时间</span>'
    +'<div class="sch-date-ctrl">'
    +'<button class="icon-circle" title="前几天" onclick="loadDqdMatches(shiftDate(dqdDate,-5))">‹</button>'
    +'<button class="sch-date-pill" onclick="ClubDays.open()" title="打开主队赛历">▦ '+esc(rangeText)+'</button>'
    +'<button class="icon-circle" title="后几天" onclick="loadDqdMatches(shiftDate(dqdDate,5))">›</button>'
    +'<button class="btn-ghost" style="padding:5px 12px;font-size:12.5px;border-radius:8px" onclick="loadDqdMatches(todayStr())">今天</button>'
    +'<button class="icon-circle" title="刷新赛程" onclick="loadDqdMatches(dqdDate)">↻</button>'
    +'</div></div>'
    +'<div class="sch-tabs">'
    +'<button class="st'+(dqdMatchFilter==='clubs'?' on':'')+'" onclick="schLeagueFilter=\'\';dqdMatchFilter=\'clubs\';renderScheduleStage()">★ 主队</button>'
    +'<button class="st'+(dqdMatchFilter==='fav'?' on':'')+'" onclick="dqdMatchFilter=\'fav\';renderScheduleStage()">⭐ 仅看关注 '+favList.length+'</button>'
    +'<button class="st'+(dqdMatchFilter==='marquee'?' on':'')+'" onclick="dqdMatchFilter=\'marquee\';renderScheduleStage()">重点豪门 '+marqueeList.length+'</button>'
    +'<button class="st'+(dqdMatchFilter==='all'?' on':'')+'" onclick="dqdMatchFilter=\'all\';renderScheduleStage()">全部 '+baseList.length+'</button>'
    +'<button class="st'+(dqdMatchFilter==='live'?' on':'')+'" onclick="dqdMatchFilter=\'live\';renderScheduleStage()">进行中 '+liveList.length+'</button>'
    +'<button class="st'+(dqdMatchFilter==='fixture'?' on':'')+'" onclick="dqdMatchFilter=\'fixture\';renderScheduleStage()">未开赛 '+fixtureList.length+'</button>'
    +'<button class="st'+(dqdMatchFilter==='done'?' on':'')+'" onclick="dqdMatchFilter=\'done\';renderScheduleStage()">已完场 '+doneList.length+'</button>'
    +schLgPopHtml
    +'</div>'
    +'<div class="sch-list">'+listHtml+'</div></div>';

  MatchView.stage(el,schSelectedId,'<div class="sch-left">'+leftSpot+commonHtml+'</div>',rightHtml);
}

// ================================================================
// 1:1 CONCEPT STANDINGS & LEAGUE DIRECTORY SPLIT STAGE (积分榜 / 球队与球员)
// ================================================================
function pickDirTeam(teamName){
  if(String(teamName||'')===dirSelectedTeamKey)return;
  switchPaneWithFade('.dir-spot',()=>{
    dirSelectedTeamKey=String(teamName||'');
    renderDirStage();
  });
}
function toggleDirLeagueMenu(e){
  if(e)e.stopPropagation();
  dirLeagueMenuOpen=!dirLeagueMenuOpen;
  dirSeasonMenuOpen=false;dirRoundMenuOpen=false;
  renderDirStage();
}
function toggleDirSeasonMenu(e){
  if(e)e.stopPropagation();
  dirSeasonMenuOpen=!dirSeasonMenuOpen;
  dirLeagueMenuOpen=false;dirRoundMenuOpen=false;
  renderDirStage();
}
function pickDirSeasonPop(val){
  dirSeasonMenuOpen=false;
  selectDirSeason(val);
}
function toggleDirRoundMenu(e){
  if(e)e.stopPropagation();
  dirRoundMenuOpen=!dirRoundMenuOpen;
  dirLeagueMenuOpen=false;dirSeasonMenuOpen=false;
  renderDirStage();
}
function pickDirRoundPop(val){
  dirRoundMenuOpen=false;
  dirScheduleRound=String(val);
  renderDirStage();
}
function refreshDirLeague(){
  if(dqdSeasonId){
    dqdStandingsCache.delete(dqdLeagueCid+':season:'+dqdSeasonId);
    selectDirSeason(dqdSeasonId);
  }else{
    loadDqdLeague(dqdLeagueCid,dqdLeagueTab,true);
  }
}

document.addEventListener('click',e=>{
  if((dirLeagueMenuOpen||dirSeasonMenuOpen||dirRoundMenuOpen)&&!e.target.closest('.dir-lg-picker,.lg-pop-wrap')){
    dirLeagueMenuOpen=false;dirSeasonMenuOpen=false;dirRoundMenuOpen=false;
    if(appMode==='hub'&&dqdTab==='directory')renderDirStage();
  }
  if(mcLgMenuOpen&&!e.target.closest('.lg-pop-wrap')){
    mcLgMenuOpen=false;
    if(appMode==='hub'&&dqdTab==='home')renderMatchCenterStage();
  }
  if(schLgMenuOpen&&!e.target.closest('.lg-pop-wrap')){
    schLgMenuOpen=false;
    if(appMode==='hub'&&dqdTab==='matches')renderScheduleStage();
  }
});

function renderDirStage(){
  let el=$('#dirStage');
  if(!el)return;
  let curLg=HUB_LEAGUES.find(l=>l.cid===dqdLeagueCid)||HUB_LEAGUES[0];
  let stData=getActiveStandingsData(dqdLeagueCid);
  let entries=parseStandingsEntries(stData);
  let teamMap=new Map(entries.map(e=>[e.name,e]));

  // Pick selected club for left spotlight (default to 1st or previously picked club)
  let sel=entries.find(e=>e.name===dirSelectedTeamKey||e.id===dirSelectedTeamKey)||entries[0]||null;
  if(sel)dirSelectedTeamKey=sel.name;

  // ---- LEFT PANEL: Club Spotlight + Bottom-Left 常用赛事 ----
  let leftSpot='';
  if(dqdBusy&&!entries.length){
    leftSpot='<div class="dir-spot"><div class="sch-spot-lg"><i class="dot ok pulse"></i> 正在同步 '+esc(curLg.full)+' 数据…</div></div>';
  }else if(sel){
    let enName=CLUB_EN_NAMES[sel.name]||curLg.en.toUpperCase();
    let total=entries.length;
    let gapHtml='';
    if(sel.rank===1&&entries[1]){
      let diff=sel.pts-entries[1].pts;
      gapHtml=diff>0?('领跑积分榜 · 领先第 2 名 '+esc(entries[1].name)+' <b>'+diff+' 分</b>'):('与第 2 名 '+esc(entries[1].name)+' <b>同分</b> · 凭净胜球领跑');
    }else if(sel.rank<=4&&entries[0]){
      let diff=entries[0].pts-sel.pts;
      gapHtml='距榜首 '+esc(entries[0].name)+' 还差 <b>'+diff+' 分</b> · 欧冠席位区';
    }else if(total>=12&&sel.rank>total-3&&entries[total-4]){
      let safe=entries[total-4], diff=Math.max(0,safe.pts-sel.pts);
      gapHtml='距安全区第 '+safe.rank+' 名 '+esc(safe.name)+' 还差 <b class="warn">'+diff+' 分</b>';
    }else if(entries[3]){
      let diff=Math.max(0,entries[3].pts-sel.pts);
      gapHtml=diff>0?('距第 4 名 '+esc(entries[3].name)+' 还差 <b>'+diff+' 分</b>'):('与第 4 名 '+esc(entries[3].name)+' <b>同分</b> · 冲击欧冠区');
    }else{
      gapHtml=esc(sel.played)+' 赛 '+esc(sel.won)+' 胜 '+esc(sel.draw)+' 平 '+esc(sel.lost)+' 负 · 进/失 '+esc(sel.gaStr);
    }
    let detailClick=sel.id
      ?'openDqdDetail(\'team\',\''+esc(sel.id)+'\',{name:\''+qEsc(sel.name)+'\',img:\''+esc(sel.img||'')+'\',sub:\''+qEsc(curLg.full+' · 第 '+sel.rank+' 名')+'\'})'
      :'runGlobalSearch(\''+qEsc(sel.name)+'\')';

    leftSpot='<div class="dir-spot">'
      +'<div class="dir-spot-crest hero-art-in" onclick="'+detailClick+'" title="查看 '+esc(sel.name)+' 完整阵容与赛程">'+renderWavingFlagHtml(sel.img,sel.name,'home','lg')+'</div>'
      +'<div class="dir-spot-name tx-in tx-d1">'+esc(sel.name)+'</div>'
      +'<div class="dir-spot-en tx-in tx-d2">'+esc(enName)+'</div>'
      +'<div class="dir-spot-stats tx-in tx-d3">'
      +'<div class="dir-stat-cell"><b>'+esc(sel.rank)+'</b><span>排名</span></div>'
      +'<div class="dir-stat-cell"><b>'+esc(sel.pts)+'</b><span>积分</span></div>'
      +'<div class="dir-stat-cell"><b>'+esc(sel.gdStr)+'</b><span>净胜球</span></div>'
      +'</div>'
      +'<div class="dir-spot-gap tx-in tx-d4">'+gapHtml+'</div>'
      +'<button class="dir-spot-link tx-in tx-d4" onclick="'+detailClick+'">球队详情 ↗</button>'
      +'</div>';
  }else{
    leftSpot='<div class="dir-spot"><div class="dir-spot-name">'+esc(curLg.full)+'</div><div class="dir-spot-en">'+esc(curLg.en)+'</div></div>';
  }

  let commonLeagues=HUB_LEAGUES.slice(0,6);
  let commonHtml='<div class="sch-common"><div class="sch-common-head"><b>常用赛事</b><button onclick="toggleDirLeagueMenu(event)">全部赛事 ›</button></div>'
    +'<div class="sch-common-grid">'+commonLeagues.map(l=>{
      let on=l.cid===dqdLeagueCid;
      let m=l.badgeMode||'light';
      let icoHtml=m==='pl'
        ?'<div class="tile-ico"><img class="pl-true" src="'+esc(l.logo)+'" alt="'+esc(l.name)+'"></div>'
        :m==='vivid'
          ?'<div class="tile-ico"><img class="vivid-dark" src="'+esc(l.logo)+'" alt="'+esc(l.name)+'"></div>'
          :m==='dark'
            ?'<div class="tile-ico"><img style="border-radius:8px" src="'+esc(l.logo)+'" alt="'+esc(l.name)+'"></div>'
            :'<div class="tile-ico light-bg"><img src="'+esc(l.logo)+'" alt="'+esc(l.name)+'"></div>';
      return '<div class="sch-lg-tile dir-lg-tile'+(on?' on':'')+'" onclick="openLeagueDirectory(\''+esc(l.cid)+'\')" title="切换至'+esc(l.full)+'">'+icoHtml+'<span>'+esc(l.name)+'</span></div>';
    }).join('')+'</div></div>';

  // ---- RIGHT PANEL: League Selector + Custom Season Popover + Tabs + Editorial Data ----
  let seasons=dqdSeasonsCache.get(dqdLeagueCid)||[];
  let seasonList=seasons.length
    ?seasons.map((s,idx)=>{
      let val=idx===0?'':String(s.season_id);
      let nm=String(s.season_name||'');
      let lbl=/^\d{2}\/\d{2}$/.test(nm)?('20'+nm+' 赛季'):(nm.includes('赛季')?nm:(nm+' 赛季'));
      return {val,lbl};
    })
    :[{val:'',lbl:getCurrentSeasonStr()+' 赛季'}];
  let curSeasonLbl=seasonList.find(s=>s.val===dqdSeasonId)?.lbl||seasonList[0].lbl;
  let seasonPopHtml='<div class="lg-pop-wrap" style="margin-left:auto">'
    +'<button class="lg-pop-btn'+(dqdSeasonId?' on':'')+'" style="'+(dqdLeagueTab!=='standings'&&dqdLeagueTab!=='clubs'?'opacity:.55':'')+'" onclick="toggleDirSeasonMenu(event)" title="切换历史赛季积分榜">'
    +'<span>'+esc(curSeasonLbl)+'</span><span class="chev">▾</span></button>'
    +(dirSeasonMenuOpen?'<div class="lg-pop-menu down" style="width:196px;max-height:340px" onclick="event.stopPropagation()">'+seasonList.map(s=>'<button class="lg-pop-item'+(dqdSeasonId===s.val?' on':'')+'" onclick="event.stopPropagation();pickDirSeasonPop(\''+qEsc(s.val)+'\')"><span class="lp-nm">'+esc(s.lbl)+'</span></button>').join('')+'</div>':'')
    +'</div>';

  let lgMenuHtml=dirLeagueMenuOpen
    ?'<div class="dir-lg-menu">'+HUB_LEAGUES.map(l=>'<button class="'+(l.cid===dqdLeagueCid?'on':'')+'" onclick="openLeagueDirectory(\''+esc(l.cid)+'\')">'+leagueIconHtml(l,20)+'<span>'+esc(l.full)+'</span></button>').join('')+'</div>'
    :'';

  let rightHead='<div class="dir-r-head">'
    +'<div class="dir-lg-picker">'
    +'<button class="dir-lg-btn" onclick="toggleDirLeagueMenu(event)">'+leagueHeroIconHtml(curLg.full)+'<span>'+esc(curLg.full)+'</span><span class="chev">⌄</span></button>'
    +lgMenuHtml+'</div>'
    +seasonPopHtml
    +'<button class="icon-circle" title="刷新当前榜单" onclick="refreshDirLeague()">↻</button>'
    +'</div>';

  let scopeSeg=dqdLeagueTab==='standings'
    ?'<div class="dir-scope-seg">'
      +'<button class="'+(dirStandSort==='pts'?'on':'')+'" onclick="dirStandSort=\'pts\';renderDirStage()">总榜</button>'
      +'<button class="'+(dirStandSort==='gf'?'on':'')+'" onclick="dirStandSort=\'gf\';renderDirStage()">攻击榜</button>'
      +'<button class="'+(dirStandSort==='gd'?'on':'')+'" onclick="dirStandSort=\'gd\';renderDirStage()">净胜球</button>'
      +'</div>'
    :'';

  let tabsHtml='<div class="dir-tabs-row">'
    +'<button class="dt'+(dqdLeagueTab==='clubs'?' on':'')+'" onclick="switchPaneWithFade(\'.dir-scroll\',()=>loadDqdLeague(dqdLeagueCid,\'clubs\'))">球队墙</button>'
    +'<button class="dt'+(dqdLeagueTab==='standings'?' on':'')+'" onclick="switchPaneWithFade(\'.dir-scroll\',()=>loadDqdLeague(dqdLeagueCid,\'standings\'))">积分榜</button>'
    +'<button class="dt'+(dqdLeagueTab==='person'?' on':'')+'" onclick="switchPaneWithFade(\'.dir-scroll\',()=>loadDqdLeague(dqdLeagueCid,\'person\'))">球员榜</button>'
    +'<button class="dt'+(dqdLeagueTab==='team'?' on':'')+'" onclick="switchPaneWithFade(\'.dir-scroll\',()=>loadDqdLeague(dqdLeagueCid,\'team\'))">球队榜</button>'
    +'<button class="dt'+(dqdLeagueTab==='schedule'?' on':'')+'" onclick="switchPaneWithFade(\'.dir-scroll\',()=>loadDqdLeague(dqdLeagueCid,\'schedule\'))">联赛赛程</button>'
    +'<button class="dt'+(dqdLeagueTab==='history'?' on':'')+'" onclick="switchPaneWithFade(\'.dir-scroll\',()=>loadDqdLeague(dqdLeagueCid,\'history\'))">历史殿堂</button>'
    +'<button class="dt'+(dqdLeagueTab==='world'?' on':'')+'" onclick="switchPaneWithFade(\'.dir-scroll\',()=>loadDqdLeague(dqdLeagueCid,\'world\'))">世界榜</button>'
    +'<button class="dt" onclick="runSceneTransition(\'hub:news\',()=>loadDqdNews(\''+(curLg.newsTab||'1')+'\'))">'+esc(curLg.name)+'新闻</button>'
    +scopeSeg+'</div>';

  // ---- BODY BY SUB-TAB ----
  let bodyHtml='';
  if(dqdBusy){
    bodyHtml='<div class="col" style="padding-top:16px"><div class="skeleton"></div><div class="skeleton"></div><div class="skeleton"></div><div class="skeleton"></div><div class="skeleton"></div></div>';
  }else if(!dqdLeagueData||dqdLeagueData.error){
    bodyHtml='<div class="blank"><h3>'+(dqdLeagueData?.error||'暂无数据')+'</h3><button class="btn" style="margin-top:12px" onclick="refreshDirLeague()">重新加载</button></div>';
  }else if(dqdLeagueTab==='standings'){
    let sorted=[...entries];
    if(dirStandSort==='gf')sorted.sort((a,b)=>b.gf-a.gf||b.pts-a.pts);
    else if(dirStandSort==='gd')sorted.sort((a,b)=>b.gd-a.gd||b.pts-a.pts);
    let total=sorted.length;
    let visible=dirShowAll||total<=14?sorted:sorted.slice(0,14);
    let rowsHtml=visible.map(e=>{
      let isSel=e.name===dirSelectedTeamKey;
      let zCls=dirStandSort==='pts'
        ?(e.rank<=4?'z-ucl':e.rank<=6?'z-eu':(total>=12&&e.rank>total-3?'z-rel':''))
        :'';
      let dblClick=e.id
        ?'openDqdDetail(\'team\',\''+esc(e.id)+'\',{name:\''+qEsc(e.name)+'\',img:\''+esc(e.img||'')+'\',sub:\''+qEsc(curLg.full+' · 第 '+e.rank+' 名')+'\'})'
        :'runGlobalSearch(\''+qEsc(e.name)+'\')';
      return '<tr class="'+zCls+(isSel?' sel':'')+'" onclick="pickDirTeam(\''+qEsc(e.name)+'\')" ondblclick="'+dblClick+'" title="单击聚焦左侧球队，双击进入球队详情">'
        +'<td class="col-rk">'+esc(e.rank)+'</td>'
        +'<td class="col-team"><span class="dir-team-cell">'+(e.img?'<img src="'+esc(e.img)+'" onerror="this.style.display=\'none\'">':'')+'<span>'+esc(e.name)+'</span></span></td>'
        +'<td>'+esc(e.played)+'</td>'
        +'<td>'+esc(e.won)+'</td>'
        +'<td>'+esc(e.draw)+'</td>'
        +'<td>'+esc(e.lost)+'</td>'
        +'<td>'+esc(e.gaStr)+'</td>'
        +'<td class="col-gd '+(e.gd>0?'pos':e.gd<0?'neg':'')+'">'+esc(e.gdStr)+'</td>'
        +'<td class="col-pts">'+esc(e.pts)+'</td>'
        +'</tr>';
    }).join('');
    bodyHtml='<table class="dir-st-table"><thead><tr>'
      +'<th>排名</th><th class="col-team">球队</th><th>赛</th><th>胜</th><th>平</th><th>负</th>'
      +'<th class="'+(dirStandSort==='gf'?'col-pts':'')+'">进/失'+(dirStandSort==='gf'?' ↓':'')+'</th>'
      +'<th class="'+(dirStandSort==='gd'?'col-pts':'')+'">净胜球'+(dirStandSort==='gd'?' ↓':'')+'</th>'
      +'<th class="'+(dirStandSort==='pts'?'col-pts':'')+'">积分'+(dirStandSort==='pts'?' ↓':'')+'</th>'
      +'</tr></thead><tbody>'+rowsHtml+'</tbody></table>'
      +(total>14?'<button class="dir-more-btn" onclick="dirShowAll=!dirShowAll;renderDirStage()">'+(dirShowAll?('收起列表 ⌃'):('查看全部 '+total+' 支球队 ⌄'))+'</button>':'');
  }else if(dqdLeagueTab==='clubs'){
    bodyHtml=entries.length
      ?'<div class="club-grid" style="padding:10px 2px 16px">'+entries.map(e=>{
        let clickAttr=e.id?'openDqdDetail(\'team\',\''+esc(e.id)+'\',{name:\''+qEsc(e.name)+'\',img:\''+esc(e.img||'')+'\',sub:\''+qEsc(curLg.full+' · 第 '+e.rank+' 名')+'\'})':'runGlobalSearch(\''+qEsc(e.name)+'\')';
        return '<div class="club-card" onmouseenter="if(dirSelectedTeamKey!==\''+qEsc(e.name)+'\'){dirSelectedTeamKey=\''+qEsc(e.name)+'\'}" onclick="'+clickAttr+'"><span class="rk">#'+esc(e.rank)+'</span>'+(e.img?'<img src="'+esc(e.img)+'" onerror="this.style.display=\'none\'">':'')
          +'<div style="min-width:0"><div style="font-size:14.5px;font-weight:700;color:#fff;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">'+esc(e.name)+'</div>'
          +'<div class="muted" style="font-size:11.5px;margin-top:2px">'+esc(e.played)+'赛 · '+esc(e.won)+'胜 '+esc(e.draw)+'平 '+esc(e.lost)+'负</div>'
          +'<div class="pts" style="margin-top:3px">'+esc(e.pts)+' 分</div></div></div>';
      }).join('')+'</div>'
      :'<div class="blank"><h3>暂未获取到球队列表</h3></div>';
  }else if(dqdLeagueTab==='schedule'){
    let groups=dqdLeagueData.groups||[];
    if(!groups.length){
      bodyHtml='<div class="blank"><h3>暂未解析到联赛赛程</h3></div>';
    }else{
      // Auto-find the current / nearest upcoming round (prefers Dongqiudi's --current flag!)
      let today=todayStr();
      let recentIdx=groups.findIndex(g=>g.isCurrent);
      if(recentIdx<0)recentIdx=groups.findIndex(g=>g.items.some(it=>(it.status&&it.status!=='已结束')||(it.time&&it.time.slice(0,10)>=today)));
      if(recentIdx<0){
        let bestD=Infinity;
        groups.forEach((g,gi)=>{
          let t0=g.items[0]?.time?.slice(0,10);
          if(!t0)return;
          let diff=Math.abs(new Date(t0)-new Date(today));
          if(diff<bestD){bestD=diff;recentIdx=gi}
        });
        if(recentIdx<0)recentIdx=Math.max(0,groups.length-1);
      }

      // Decide which rounds to display based on dirScheduleRound ('recent' | 'all' | specific round index)
      let shownGroups=[];
      let activeIdx=recentIdx;
      if(dirScheduleRound==='all'){
        shownGroups=groups.map((g,i)=>({g,i}));
      }else if(dirScheduleRound==='recent'||dirScheduleRound===''){
        // Show current/recent round FIRST, followed by next 2 rounds & previous 1 round so user sees upcoming immediately!
        let idxs=[];
        for(let k=recentIdx;k<Math.min(groups.length,recentIdx+3);k++)idxs.push(k);
        if(recentIdx>0)idxs.push(recentIdx-1);
        shownGroups=idxs.map(i=>({g:groups[i],i}));
      }else{
        let idx=Number(dirScheduleRound);
        if(!Number.isInteger(idx)||idx<0||idx>=groups.length)idx=recentIdx;
        activeIdx=idx;
        shownGroups=[{g:groups[idx],i:idx}];
      }

      let curRdLbl=dirScheduleRound==='all'?('全部 '+groups.length+' 轮'):dirScheduleRound==='recent'||dirScheduleRound===''?('近期 · '+groups[recentIdx].round):(groups[activeIdx]?.round||'选择轮次');
      let roundPopHtml='<div class="lg-pop-wrap">'
        +'<button class="lg-pop-btn" style="padding:4px 11px;font-size:12.5px" onclick="toggleDirRoundMenu(event)"><span>'+esc(curRdLbl)+'</span><span class="chev">▾</span></button>'
        +(dirRoundMenuOpen?'<div class="lg-pop-menu down" style="left:0;right:auto;width:238px;max-height:360px" onclick="event.stopPropagation()">'
          +'<button class="lg-pop-item hl-big5'+(dirScheduleRound==='recent'?' on':'')+'" onclick="event.stopPropagation();pickDirRoundPop(\'recent\')"><span class="lp-nm">🎯 近期赛程 ('+esc(groups[recentIdx].round)+')</span></button>'
          +'<button class="lg-pop-item'+(dirScheduleRound==='all'?' on':'')+'" onclick="event.stopPropagation();pickDirRoundPop(\'all\')"><span class="lp-nm">📋 全部 '+groups.length+' 轮</span></button>'
          +groups.map((g,i)=>{
            let dt=g.items[0]?.time?.slice(5,10)||'';
            return '<button class="lg-pop-item'+(String(dirScheduleRound)===String(i)?' on':'')+(i===recentIdx?' hl-big5':'')+'" onclick="event.stopPropagation();pickDirRoundPop(\''+i+'\')"><span class="lp-nm">'+esc(g.round)+(dt?' · '+dt:'')+'</span>'+(i===recentIdx?'<span class="lg-tag big5">当前</span>':'')+'</button>';
          }).join('')+'</div>':'')
        +'</div>';

      let prevIdx=Math.max(0,activeIdx-1), nextIdx=Math.min(groups.length-1,activeIdx+1);
      let schBar='<div class="dir-sch-bar">'
        +'<button class="rd-pill'+(dirScheduleRound==='recent'?' on':'')+'" onclick="pickDirRoundPop(\'recent\')">🎯 近期赛程</button>'
        +'<button class="rd-pill" onclick="pickDirRoundPop(\''+prevIdx+'\')" '+(activeIdx<=0&&dirScheduleRound!=='all'?'disabled':'')+'>‹ 上一轮</button>'
        +roundPopHtml
        +'<button class="rd-pill" onclick="pickDirRoundPop(\''+nextIdx+'\')" '+(activeIdx>=groups.length-1&&dirScheduleRound!=='all'?'disabled':'')+'>下一轮 ›</button>'
        +'<button class="rd-pill'+(dirScheduleRound==='all'?' on':'')+'" onclick="pickDirRoundPop(\'all\')">全部轮次</button>'
        +'</div>';

      bodyHtml=schBar+'<div style="padding:2px 0 18px">'+shownGroups.map(({g,i})=>{
        let isCur=i===recentIdx;
        return '<div class="sch-round" style="margin:10px 0 8px">'+esc(g.round)+' ('+g.items.length+' 场)'+(isCur?' · 近期轮次':'')+'</div><div class="col">'+g.items.map(it=>{
          let hInfo=teamMap.get(it.home), aInfo=teamMap.get(it.away);
          let hClick='event.stopPropagation();'+(hInfo?.id?'openDqdDetail(\'team\',\''+esc(hInfo.id)+'\',{name:\''+qEsc(it.home)+'\',img:\''+esc(hInfo.img||'')+'\'})':'runGlobalSearch(\''+qEsc(it.home)+'\')');
          let aClick='event.stopPropagation();'+(aInfo?.id?'openDqdDetail(\'team\',\''+esc(aInfo.id)+'\',{name:\''+qEsc(it.away)+'\',img:\''+esc(aInfo.img||'')+'\'})':'runGlobalSearch(\''+qEsc(it.away)+'\')');
          let mMeta='{name:\''+qEsc(it.home+' vs '+it.away)+'\',home:\''+qEsc(it.home)+'\',away:\''+qEsc(it.away)+'\',homeId:\''+esc(hInfo?.id||'')+'\',awayId:\''+esc(aInfo?.id||'')+'\'}';
          let rowClick=it.id?'onclick="openDqdDetail(\'match\',\''+esc(it.id)+'\','+mMeta+')"':'';
          return '<div class="dqd-match-row" style="cursor:'+(it.id?'pointer':'default')+'" '+rowClick+'>'
            +'<div class="muted" style="font-size:12px">'+esc(it.time.slice(5))+'</div>'
            +'<div class="team-inline" style="justify-content:flex-end"><span class="clickable-link" onclick="'+hClick+'">'+esc(it.home)+(hInfo?.img?'<img src="'+esc(hInfo.img)+'" onerror="this.style.display=\'none\'">':'')+'</span></div>'
            +'<div style="text-align:center;font-weight:700;color:#fff">'+esc(it.score)+'</div>'
            +'<div class="team-inline"><span class="clickable-link" onclick="'+aClick+'">'+(aInfo?.img?'<img src="'+esc(aInfo.img)+'" onerror="this.style.display=\'none\'">':'')+esc(it.away)+'</span></div>'
            +'<div style="text-align:right"><span class="pill '+(it.status==='已结束'?'':'info')+'">'+esc(it.status)+'</span></div></div>';
        }).join('')+'</div>';
      }).join('')+'</div>';
    }
  }else if(['person','team','history','world'].includes(dqdLeagueTab)&&typeof DqdPro!=='undefined'){
    let activeSid=dqdSeasonId||String((dqdSeasonsCache.get(dqdLeagueCid)||[])[0]?.season_id||'');
    bodyHtml=DqdPro.renderHallTab(dqdLeagueTab,dqdLeagueCid,activeSid,curLg);
  }else{
    // 射手榜 (person) 或 球队数据 (team) — 确保所有球队行带官方队标且可交互！
    let hdr=dqdLeagueData.headers||[], rows=dqdLeagueData.rows||[];
    if(!rows.length){
      bodyHtml='<div class="blank"><h3>暂无榜单数据</h3></div>';
    }else{
      let headHtml=hdr.map((h,hi)=>'<th class="'+(hi===1||(dqdLeagueTab==='person'&&hi===2)?'col-team':(hi===hdr.length-1?'col-pts':''))+'">'+esc(h==='#'?'排名':h)+'</th>').join('');
      let tRows=rows.map(cells=>{
        let teamNameCell=dqdLeagueTab==='team'?cells[1]:cells[2];
        let matchedTeam=teamNameCell?teamMap.get(teamNameCell.text):null;
        let isSel=dqdLeagueTab==='team'&&teamNameCell&&teamNameCell.text===dirSelectedTeamKey;
        let rowClick=matchedTeam?'onclick="pickDirTeam(\''+qEsc(matchedTeam.name)+'\')"':'';
        let rowDbl=matchedTeam?.id?'ondblclick="openDqdDetail(\'team\',\''+esc(matchedTeam.id)+'\',{name:\''+qEsc(matchedTeam.name)+'\',img:\''+esc(matchedTeam.img||'')+'\',sub:\''+qEsc(curLg.full)+'\'})"':'';
        return '<tr class="'+(isSel?'sel':'')+'" '+rowClick+' '+rowDbl+'>'+cells.map((c,ci)=>{
          if(ci===0&&/^\d+$/.test(c.text)){
            return '<td class="col-rk">'+esc(c.text)+'</td>';
          }
          if(c.link){
            let lk=c.link, isP=lk.kind==='player';
            let imgUrl=lk.img||c.img||(!isP?teamMap.get(c.text)?.img:'')||'';
            return '<td class="col-team"><span class="dir-team-cell" onclick="event.stopPropagation();openDqdDetail(\''+lk.kind+'\',\''+esc(lk.id)+'\',{name:\''+qEsc(lk.name)+'\',img:\''+esc(imgUrl)+'\',sub:\''+qEsc(curLg.full)+'\'})">'+(imgUrl?'<img class="'+(isP?'round':'')+'" src="'+esc(imgUrl)+'" onerror="this.style.display=\'none\'">':'')+'<span>'+esc(c.text)+'</span></span></td>';
          }
          // Team Stats cell without <a> tag: render official team crest from c.img OR standings teamMap!
          let resolvedTeam=teamMap.get(c.text);
          let cellImg=c.img||resolvedTeam?.img||'';
          if(cellImg){
            let clickFn=resolvedTeam?.id
              ?'event.stopPropagation();openDqdDetail(\'team\',\''+esc(resolvedTeam.id)+'\',{name:\''+qEsc(resolvedTeam.name)+'\',img:\''+esc(cellImg)+'\',sub:\''+qEsc(curLg.full)+'\'})'
              :'event.stopPropagation();runGlobalSearch(\''+qEsc(c.text)+'\')';
            return '<td class="col-team"><span class="dir-team-cell" onclick="'+clickFn+'"><img src="'+esc(cellImg)+'" onerror="this.style.display=\'none\'"><span>'+esc(c.text)+'</span></span></td>';
          }
          if(ci===cells.length-1)return '<td class="col-pts">'+esc(c.text)+'</td>';
          return '<td>'+esc(c.text)+'</td>';
        }).join('')+'</tr>';
      }).join('');
      bodyHtml='<table class="dir-st-table"><thead><tr>'+headHtml+'</tr></thead><tbody>'+tRows+'</tbody></table>';
    }
  }

  let rightHtml='<div class="dir-right">'+rightHead+tabsHtml+'<div class="dir-scroll pane-enter">'+bodyHtml+'</div></div>';
  MatchView.stage(el,dqdLeagueCid,'<div class="dir-left">'+leftSpot+commonHtml+'</div>',rightHtml);
}

// ================================================================
// 1:1 CONCEPT FULL-BLEED MATCH DETAIL STAGE (比赛详情概念图重构)
// ================================================================
function openCurrentMatchInBetting(){
  let d=dqdDetailData;
  if(!d||d.kind!=='match')return;
  let hi=d.header||{}, an=d.analysis||{};
  let hName=hi.team_A_name||an.team_A||d.meta?.home||'';
  let aName=hi.team_B_name||an.team_B||d.meta?.away||'';
  let comp=hi.competition_name||'';
  let lines=['[懂球帝赛前/实时基本面] '+comp+' · '+hName+' vs '+aName];
  if(hi.fs_A!==''&&hi.fs_A!=null)lines.push('比分：'+hi.fs_A+' - '+hi.fs_B+'（'+(hi.status==='Playing'?(hi.minute?hi.minute+"' 进行中":'进行中'):hi.status==='Played'?'已完场':'未开赛')+'）');
  let sl=d.lineup?.sideline||an.sideline;
  if(sl?.team_A?.length)lines.push(hName+' 伤停：'+sl.team_A.map(x=>x.name+'('+x.reason+')').join('、'));
  if(sl?.team_B?.length)lines.push(aName+' 伤停：'+sl.team_B.map(x=>x.name+'('+x.reason+')').join('、'));
  let lt=an.league_table;
  if(lt?.team_A?.total)lines.push(hName+' 联赛排名：#'+lt.team_A.total.rank+'（'+lt.team_A.total.points+'分）');
  if(lt?.team_B?.total)lines.push(aName+' 联赛排名：#'+lt.team_B.total.rank+'（'+lt.team_B.total.points+'分）');
  if(d.pro?.odds?.avg?.now){
    let n=d.pro.odds.avg.now;
    lines.push('懂球帝百家均赔：主胜 '+n.homeWin+' / 平 '+n.draw+' / 客胜 '+n.awayWin);
  }
  let tipArr=(d.pro?.tips?.data||[]).flatMap(b=>b?.data?.tips||b?.tips||[]).slice(0,4);
  if(tipArr.length)lines.push('官方赛前情报：'+tipArr.map(t=>(t.title||'')+':'+String(t.content||'').replace(/<[^>]+>/g,'')).join('；'));
  jumpToBettingForMatch(hName,aName,comp,lines.join('\n'));
}

function toggleHubFavCurrentDetail(){
  let d=dqdDetailData;
  if(!d||d.kind!=='match'||!d.id)return;
  let sid=String(d.id);
  if(hubFavMatches.has(sid)){
    hubFavMatches.delete(sid);
    try{localStorage.hubFavMatches=JSON.stringify([...hubFavMatches.entries()])}catch{}
    render();return;
  }
  let existing=ClubDays.all().find(x=>String(x.match_id)===sid);
  if(existing){toggleHubFavMatch(existing);return}
  let hi=d.header||{}, an=d.analysis||{};
  toggleHubFavMatch({
    match_id:sid,
    competition_name:hi.competition_name||'',
    start_play:hi.start_play||an.start_time||'',
    status:hi.status||'Fixture',
    fs_A:hi.fs_A??'',fs_B:hi.fs_B??'',
    team_A_name:hi.team_A_name||an.team_A||d.meta?.home||'主队',
    team_B_name:hi.team_B_name||an.team_B||d.meta?.away||'客队',
    team_A_logo:hi.team_A_logo||an.team_A_logo||'',
    team_B_logo:hi.team_B_logo||an.team_B_logo||'',
    team_A_id:d.meta?.homeId||'',team_B_id:d.meta?.awayId||''
  });
}

function renderMatchDetailStage(){
  let el=$('#matchStage');
  if(!el)return;
  let d=dqdDetailData;
  if(!d||d.loading){
    el.innerHTML='<div class="md-inner"><div class="md-topbar"><button class="md-back-btn" onclick="goHubBack()">← 返回赛程</button><div class="md-lg-title"><i class="dot ok pulse"></i> 正在同步比赛全景数据与两队上场首发…</div><div></div></div><div style="margin-top:80px;display:grid;grid-template-columns:1fr 280px 1fr;gap:24px"><div class="skeleton" style="height:340px"></div><div class="skeleton" style="height:380px"></div><div class="skeleton" style="height:340px"></div></div></div>';
    return;
  }
  if(d.error){
    el.innerHTML='<div class="md-inner"><div class="md-topbar"><button class="md-back-btn" onclick="goHubBack()">← 返回赛程</button><div></div><div></div></div><div class="blank"><h3>比赛详情加载失败</h3>'+esc(d.error)+'</div></div>';
    return;
  }

  let hi=d.header||{}, ov=d.overview||{}, ln=d.lineup||{}, an=d.analysis||{};
  let baseLn=ln.base||{};
  let hName=hi.team_A_name||an.team_A||ln.persons?.team_A?.team_name||ov.statistics?.team_A?.name||d.meta?.home||'主队';
  let aName=hi.team_B_name||an.team_B||ln.persons?.team_B?.team_name||ov.statistics?.team_B?.name||d.meta?.away||'客队';
  let hLogo=hi.team_A_logo||an.team_A_logo||ln.persons?.team_A?.team_logo||ov.statistics?.team_A?.logo||'';
  let aLogo=hi.team_B_logo||an.team_B_logo||ln.persons?.team_B?.team_logo||ov.statistics?.team_B?.logo||'';
  let hEn=CLUB_EN_NAMES[hName]||'HOME TEAM';
  let aEn=CLUB_EN_NAMES[aName]||'AWAY TEAM';
  let hId=d.meta?.homeId||'', aId=d.meta?.awayId||'';

  let isLive=hi.status==='Playing', isDone=hi.status==='Played';
  let hasScore=hi.fs_A!==''&&hi.fs_A!=null&&(isLive||isDone);
  let rawStart=hi.start_play||'';
  let startDateIso=rawStart?rawStart.slice(0,10):(an.start_time?toBeijingPlay({start_play:an.start_time}).iso:'');
  let startHm=rawStart?rawStart.slice(11,16):(an.start_time?toBeijingPlay({start_play:an.start_time}).hm:'');
  let bigCenter=hasScore?(hi.fs_A+' - '+hi.fs_B):(startHm||'VS');
  let statusLbl=isLive?(hi.minute?(hi.minute+"' 进行中"):'进行中'):isDone?'已完场':'未开赛';
  let dateSub=(startDateIso?formatCnDateWeekday(startDateIso):'')+(startDateIso?' · ':'')+statusLbl;

  let compName=hi.competition_name||'赛事详情';
  let roundStr=hi.gameweek?(' · 第'+hi.gameweek+'轮'):(hi.round_name?(' · '+hi.round_name):'');
  let starred=hubFavMatches.has(String(d.id));

  let hClick=hId?'openDqdDetail(\'team\',\''+esc(hId)+'\',{name:\''+qEsc(hName)+'\',img:\''+esc(hLogo)+'\'})':'runGlobalSearch(\''+qEsc(hName)+'\')';
  let aClick=aId?'openDqdDetail(\'team\',\''+esc(aId)+'\',{name:\''+qEsc(aName)+'\',img:\''+esc(aLogo)+'\'})':'runGlobalSearch(\''+qEsc(aName)+'\')';

  let statsList=(ov.statistics?.list||[]).filter(s=>s.type&&s.type!=='开球');
  let evEntries=ov.events?Object.entries(ov.events).filter(([,v])=>(v?.teamAEvents?.length||v?.teamBEvents?.length)):[];
  let gifList=MatchView.clips(ov);

  let actualLineup=(ln.persons?.team_A?.lineups?.length||ln.persons?.team_B?.lineups?.length)?ln.persons:null;
  let forecastLineup=(ln.forecasts?.team_A?.lineups?.length||ln.forecasts?.team_B?.lineups?.length)?ln.forecasts:null;
  let pitchFormation=actualLineup||forecastLineup||d.formation||null;

  // Venue / Weather / Referee metadata line
  let metaItems=[];
  if(baseLn.field)metaItems.push('📍 '+esc(baseLn.field));
  if(baseLn.weather)metaItems.push('☁️ '+esc(baseLn.weather)+(baseLn.temperature?(' '+esc(baseLn.temperature)):''));
  if(baseLn.referee&&baseLn.referee!=='暂无信息')metaItems.push('主裁判 '+esc(baseLn.referee));

  let pipOdds=d.pro?.odds?.avg?.now?('均赔 '+d.pro.odds.avg.now.homeWin+'/'+d.pro.odds.avg.now.draw+'/'+d.pro.odds.avg.now.awayWin):'';
  let pipExpr='DqdPro.launchMiniPip({mid:\''+esc(d.id)+'\',home:\''+qEsc(hName)+'\',away:\''+qEsc(aName)+'\',score:\''+qEsc(bigCenter)+'\',stage:\''+qEsc(statusLbl)+'\',league:\''+qEsc(compName)+'\',hlogo:\''+esc(hLogo)+'\',alogo:\''+esc(aLogo)+'\',odds:\''+qEsc(pipOdds)+'\'})';
  let topBar='<div class="md-topbar">'
    +'<button class="md-back-btn" onclick="goHubBack()">← 返回赛程</button>'
    +'<div class="md-lg-title">'+leagueHeroIconHtml(compName)+'<span>'+esc(compName)+esc(roundStr)+'</span>'+(isLive&&hubLastAutoSync?'<span class="live-sync-pill"><i class="dot ok pulse"></i>实时 '+esc(hubLastAutoSync)+'</span>':'')+'</div>'
    +'<div class="md-top-acts">'
    +'<button class="btn-ghost" style="width:auto;height:30px;padding:0 10px;font-size:12px" onclick="KymStudio?.openCommentatorModal(\''+qEsc(hName+' '+bigCenter+' '+aName)+'\',\''+qEsc(compName+' '+statusLbl+' · '+hName+' vs '+aName+' '+pipOdds)+'\')" title="AI 毒舌解说员 + 语音播报">🎙️ 毒舌解说</button>'
    +'<button class="btn-ghost" style="width:auto;height:30px;padding:0 10px;font-size:12px" onclick="'+pipExpr+'" title="弹出置顶迷你悬浮记分牌小窗">🗗 迷你窗</button>'
    +'<button class="btn-bet-mini" style="width:auto;height:30px;padding:0 11px;font-size:12.5px" onclick="openCurrentMatchInBetting()" title="一键将本场懂球帝数据带入「赌你妈」查盘">赌你妈查盘 ↗</button>'
    +'<button class="'+(starred?'on':'')+'" onclick="toggleHubFavCurrentDetail()" title="'+(starred?'取消关注':'收藏关注此比赛')+'">'+(starred?'★':'☆')+'</button>'
    +'<button class="'+(starred?'on':'')+'" onclick="toggleHubFavCurrentDetail()" title="'+(starred?'已开启开赛前 5 分钟提醒':'设置开赛前 5 分钟提醒')+'">🔔</button>'
    +'</div></div>';

  let mdFirst=(mdLastAnimId!==String(d.id));
  mdLastAnimId=String(d.id);
  const mtx=c=>mdFirst?(' tx-in'+(c?' '+c:'')):'';
  let hero='<div class="md-hero">'
    +'<div class="md-team-box home'+(mdFirst?' hero-art-in':'')+'" onclick="'+hClick+'" title="查看主队详情与阵容">'
    +renderWavingFlagHtml(hLogo,hName,'home','md')
    +'<div class="md-team-txt"><div class="cn'+mtx('tx-d1')+'">'+esc(hName)+'</div><div class="en'+mtx('tx-d2')+'">'+esc(hEn)+'</div></div></div>'
    +'<div class="md-center-score'+mtx('tx-d2')+'">'+(hasScore?'':renderArtVs('sm','hub'))+'<div class="md-big-time">'+esc(bigCenter)+'</div>'
    +'<div class="md-date-sub'+mtx('tx-d3')+'">'+(isLive?'<i class="dot ok pulse"></i>':'')+'<span>'+esc(dateSub)+'</span></div></div>'
    +'<div class="md-team-box away'+(mdFirst?' hero-art-in':'')+'" onclick="'+aClick+'" title="查看客队详情与阵容">'
    +'<div class="md-team-txt"><div class="cn'+mtx('tx-d1')+'">'+esc(aName)+'</div><div class="en'+mtx('tx-d2')+'">'+esc(aEn)+'</div></div>'
    +renderWavingFlagHtml(aLogo,aName,'away','md')
    +'</div></div>'
    +(metaItems.length?'<div class="md-meta-line'+mtx('tx-d4')+'">'+metaItems.join('<span class="sep"></span>')+'</div>':'<div style="height:10px"></div>')
    +(typeof DqdPro!=='undefined'?DqdPro.renderMatchHeroExtras(d,hName,aName):'');

  let chatCnt=d.pro?.chat?.length||0;
  let tabs='<div class="md-tabs">'
    +'<button class="'+(dqdDetailSubTab==='ratings'?'on':'')+'" onclick="dqdDetailSubTab=\'ratings\';renderMatchDetailStage()">'+(isLive?'实时评分':'球员评分')+'</button>'
    +'<button class="'+(dqdDetailSubTab==='preview'?'on':'')+'" onclick="switchPaneWithFade(\'#mdBodyPane\',()=>{dqdDetailSubTab=\'preview\';renderMatchDetailStage()})">上场首发</button>'
    +'<button class="'+(dqdDetailSubTab==='formation'?'on':'')+'" onclick="switchPaneWithFade(\'#mdBodyPane\',()=>{dqdDetailSubTab=\'formation\';renderMatchDetailStage()})">本场阵容</button>'
    +'<button class="'+(dqdDetailSubTab==='stats'?'on':'')+'" onclick="switchPaneWithFade(\'#mdBodyPane\',()=>{dqdDetailSubTab=\'stats\';renderMatchDetailStage()})">数据与事件'+(statsList.length?' ('+statsList.length+')':'')+'</button>'
    +'<button class="'+(dqdDetailSubTab==='textlive'?'on':'')+'" onclick="switchPaneWithFade(\'#mdBodyPane\',()=>{dqdDetailSubTab=\'textlive\';renderMatchDetailStage()})">文字直播'+(chatCnt?' ('+chatCnt+')':'')+'</button>'
    +'<button class="'+(dqdDetailSubTab==='odds'?'on':'')+'" onclick="switchPaneWithFade(\'#mdBodyPane\',()=>{dqdDetailSubTab=\'odds\';renderMatchDetailStage()})">欧亚指数</button>'
    +'<button class="'+(dqdDetailSubTab==='media'?'on':'')+'" onclick="switchPaneWithFade(\'#mdBodyPane\',()=>{dqdDetailSubTab=\'media\';renderMatchDetailStage()})">动图与战报'+((gifList.length+(d.relatedNews?.length||0))?' ('+(gifList.length+(d.relatedNews?.length||0))+')':'')+'</button>'
    +'</div>';

  // Helper: 1:1 Concept XI Table Column (号码 | 球员 | 位置 | 评分 + 查看全部首发)
  const renderXiTableCol=(side,teamLbl,teamData,rec,showAll,toggleExpr)=>{
    let players=teamData?.lineups||[];
    let formStr=teamData?.formation||'';
    let lastMid=(rec?.match_href||'').match(/(\d+)/)?.[1]||'';
    let fmtRecDt=rec?.date?String(rec.date).replace(/^0?(\d+)-0?(\d+)$/,'$1月$2日'):'';
    let subTxt=rec?((fmtRecDt?fmtRecDt+'　':'')+(rec.team_A_name||'')+' '+(rec.score||'')+' '+(rec.team_B_name||'')):(players.length?'参考首发阵容':'暂无首发数据');
    let visible=showAll||players.length<=6?players:players.slice(0,6);
    let rowsHtml=visible.length?visible.map(p=>{
      let rt=Number(p.rate);
      let rtStr=rt>0?p.rate:'-';
      let posTxt=p.position||'首发';
      return '<tr onclick="openDqdDetail(\'player\',\''+esc(p.person_id)+'\',{name:\''+qEsc(p.person||'')+'\',img:\''+esc(p.logo||'')+'\',sub:\''+qEsc(teamLbl)+'\'})">'
        +'<td class="c-num">'+esc(p.shirtnumber||'-')+'</td>'
        +'<td class="c-pl"><span class="md-xi-player">'+(p.logo?'<img src="'+esc(p.logo)+'" onerror="this.style.display=\'none\'">':'')+'<span>'+esc(p.person||'')+'</span></span></td>'
        +'<td class="c-pos">'+esc(posTxt)+'</td>'
        +'<td class="c-rt'+(rt>=7.0?' hi':'')+'">'+esc(rtStr)+'</td>'
        +'</tr>';
    }).join(''):'<tr><td colspan="4" class="muted" style="padding:28px 8px;text-align:center">暂无该队首发名单</td></tr>';

    return '<div class="md-xi-col">'
      +'<div class="md-xi-head"><span class="md-xi-title"><i class="md-xi-bar '+side+'"></i>'+esc(teamLbl)+'</span><span class="md-xi-form">'+esc(formStr)+'</span></div>'
      +'<div class="md-xi-sub'+(lastMid?' link':'')+'" '+(lastMid?'onclick="openDqdDetail(\'match\',\''+esc(lastMid)+'\',{name:\''+qEsc((rec.team_A_name||'')+' vs '+(rec.team_B_name||''))+'\'})" title="点击查看该场比赛完整战报"':'')+'>'+esc(subTxt)+(lastMid?' ↗':'')+'</div>'
      +'<table class="md-xi-table"><thead><tr><th>号码</th><th class="c-pl">球员</th><th>位置</th><th class="c-rt">评分</th></tr></thead><tbody>'+rowsHtml+'</tbody></table>'
      +(players.length>6?'<button class="md-xi-expand" onclick="'+toggleExpr+'">'+(showAll?'收起首发 ⌃':'查看全部首发 ('+players.length+'人) ⌄')+'</button>':'')
      +'</div>';
  };

  let body='';
  if(dqdDetailSubTab==='ratings'){body=Ratings.roster(d)}else if(dqdDetailSubTab==='preview'){
    let homeSideData=d.lastXI?.home?.data||actualLineup?.team_A||forecastLineup?.team_A||null;
    let awaySideData=d.lastXI?.away?.data||actualLineup?.team_B||forecastLineup?.team_B||null;
    let homeRec=d.lastXI?.home?.rec||null, awayRec=d.lastXI?.away?.rec||null;
    let hasLastXi=!!(d.lastXI?.home?.data?.lineups?.length||d.lastXI?.away?.data?.lineups?.length);

    body+='<div class="md-note">'+(hasLastXi?'以下为两队上场首发，仅供赛前参考':(actualLineup?'以下为两队本场正式首发阵容':'以下为官方预测参考首发，开赛前自动更新'))+'</div>';
    body+='<div class="md-xi-layout">'
      +renderXiTableCol('home',hName,homeSideData,homeRec,mdShowAllHome,'mdShowAllHome=!mdShowAllHome;renderMatchDetailStage()')
      +buildVerticalPitchBoard(homeSideData,awaySideData,true)
      +renderXiTableCol('away',aName,awaySideData,awayRec,mdShowAllAway,'mdShowAllAway=!mdShowAllAway;renderMatchDetailStage()')
      +'</div>';

    // Additional Pre-Match Intelligence Below the 3-Column Fold (Official Tips / Future 3 Matches / Standings / Injuries / H2H / Recent)
    let extra=typeof DqdPro!=='undefined'?DqdPro.renderMatchPreIntel(d,hName,aName):'';
    let sl=ln.sideline||an.sideline;
    if(sl?.team_A?.length||sl?.team_B?.length){
      const injBox=(arr,lbl)=>'<div class="glass-panel"><div class="sec-head" style="margin-bottom:10px"><span class="bar"></span><h3>🚑 '+esc(lbl)+' 伤停名单 ('+(arr?.length||0)+')</h3></div>'
        +(arr?.length?'<div class="row" style="flex-wrap:wrap;gap:8px">'+arr.map(x=>{
          let pid=(x.href||'').match(/(\d+)/)?.[1]||x.person_id||'';
          return '<div class="inj-pill" onclick="'+(pid?'openDqdDetail(\'player\',\''+esc(pid)+'\',{name:\''+qEsc(x.name)+'\'})':'')+'"><span>#'+esc(x.shirtnumber||'-')+'</span><b>'+esc(x.name)+'</b><span class="pill hot">'+esc(x.reason||'伤停')+'</span></div>';
        }).join('')+'</div>':'<div class="muted">暂无伤停报告</div>')+'</div>';
      extra+='<div class="pre-grid">'+injBox(sl.team_A,hName)+injBox(sl.team_B,aName)+'</div>';
    }
    let lt=an.league_table;
    if(lt?.team_A?.total||lt?.team_B?.total){
      const rowOf=(nm,obj)=>{
        if(!obj)return '';
        return ['total','home','away'].filter(k=>obj[k]).map(k=>{
          let r=obj[k];
          return '<tr><td><b>'+esc(nm)+'</b> <span class="pill">'+esc(r.name||k)+'</span></td><td>#'+esc(r.rank||'-')+'</td><td>'+esc(r.matches_total||0)+'</td><td>'+esc(r.matches_won||0)+'胜 '+esc(r.matches_draw||0)+'平 '+esc(r.matches_lost||0)+'负</td><td>'+esc(r.goals_pro||0)+'/'+esc(r.goals_against||0)+'</td><td><b class="lime">'+esc(r.points||0)+'</b></td><td>'+esc(r.win_rate||'-')+'</td></tr>';
        }).join('');
      };
      extra+='<div class="glass-panel"><div class="sec-head" style="margin-bottom:10px"><span class="bar"></span><h3>🏆 两队联赛积分与主客战绩对比</h3></div>'
        +'<div style="overflow:auto"><table><thead><tr><th>球队 / 维度</th><th>排名</th><th>赛</th><th>胜/平/负</th><th>进/失</th><th>积分</th><th>胜率</th></tr></thead><tbody>'+rowOf(hName,lt.team_A)+rowOf(aName,lt.team_B)+'</tbody></table></div></div>';
    }
    let h2h=an.battle_history?.list||[], recA=an.recent_record?.team_A||[], recB=an.recent_record?.team_B||[];
    const renderMiniMatches=(arr)=>arr.slice(0,8).map(r=>{
      let mid=(r.match_href||'').match(/(\d+)/)?.[1]||'';
      return '<div class="h2h-row" onclick="'+(mid?'openDqdDetail(\'match\',\''+esc(mid)+'\',{name:\''+qEsc((r.team_A_name||'')+' vs '+(r.team_B_name||''))+'\'})':'')+'">'
        +'<span class="muted" style="font-size:11.5px">'+esc((r.year?r.year.slice(2)+'-':'')+(r.date||''))+'</span>'
        +'<span class="muted" style="font-size:11.5px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">'+esc(r.competition||'')+'</span>'
        +'<div class="team-inline" style="justify-content:flex-end"><span>'+esc(r.team_A_short_name||r.team_A_name||'')+'</span><img src="'+esc(r.team_A_logo||'')+'" onerror="this.style.display=\'none\'"></div>'
        +'<div style="text-align:center;font-weight:800;color:#fff">'+esc(r.score||'VS')+'</div>'
        +'<div class="team-inline"><img src="'+esc(r.team_B_logo||'')+'" onerror="this.style.display=\'none\'"><span>'+esc(r.team_B_short_name||r.team_B_name||'')+'</span></div></div>';
    }).join('');
    if(h2h.length)extra+='<div class="glass-panel"><div class="sec-head" style="margin-bottom:10px"><span class="bar"></span><h3>⚔️ 历史交锋记录 ('+h2h.length+' 场)</h3></div><div class="col" style="gap:6px">'+renderMiniMatches(h2h)+'</div></div>';
    if(recA.length||recB.length){
      extra+='<div class="pre-grid">'
        +'<div class="glass-panel"><div class="sec-head" style="margin-bottom:10px"><span class="bar"></span><h3>📈 '+esc(hName)+' 近期战绩</h3></div><div class="col" style="gap:6px">'+(recA.length?renderMiniMatches(recA):'<div class="muted">暂无</div>')+'</div></div>'
        +'<div class="glass-panel"><div class="sec-head" style="margin-bottom:10px"><span class="bar"></span><h3>📈 '+esc(aName)+' 近期战绩</h3></div><div class="col" style="gap:6px">'+(recB.length?renderMiniMatches(recB):'<div class="muted">暂无</div>')+'</div></div></div>';
    }
    if(extra)body+='<div class="md-extra-sec">'+extra+'</div>';
  }else if(dqdDetailSubTab==='formation'){
    let pA=pitchFormation?.team_A||null, pB=pitchFormation?.team_B||null;
    let lbl=actualLineup?'本场正式首发名单与球场站位':forecastLineup?'官方赛前预测首发阵容（开赛前1小时更新正式首发）':'参考首发阵型';
    body+='<div class="md-note">'+lbl+'</div>';
    if(pA?.lineups?.length||pB?.lineups?.length){
      body+='<div class="md-xi-layout">'
        +renderXiTableCol('home',hName,pA,null,true,'')
        +buildVerticalPitchBoard(pA,pB,true)
        +renderXiTableCol('away',aName,pB,null,true,'')
        +'</div>';
    }else{
      body+='<div class="glass-panel muted" style="text-align:center;padding:34px">本场比赛暂未公布阵型图，可先在「上场首发」查看两队上轮首发。</div>';
    }
    let subA=actualLineup?.team_A?.sub||[], subB=actualLineup?.team_B?.sub||[];
    if(subA.length||subB.length){
      const subBox=(arr,tLbl)=>'<div class="glass-panel"><div class="sec-head" style="margin-bottom:8px"><span class="bar"></span><h3>'+esc(tLbl)+' 替补名单 ('+arr.length+')</h3></div><div class="col" style="gap:6px">'+arr.map(p=>'<div class="xi-row" onclick="openDqdDetail(\'player\',\''+esc(p.person_id)+'\',{name:\''+qEsc(p.person)+'\',img:\''+esc(p.logo||'')+'\',sub:\''+qEsc(tLbl)+'\'})"><img src="'+esc(p.logo||'')+'" onerror="this.style.display=\'none\'"><span class="jersey-num">#'+esc(p.shirtnumber||'-')+'</span><div class="sp"><b style="color:#fff">'+esc(p.person)+'</b><div class="muted" style="font-size:11px">'+esc(p.position||'')+'</div></div>'+(p.rate&&Number(p.rate)>0?'<span class="pill gold">★ '+esc(p.rate)+'</span>':'')+'</div>').join('')+'</div></div>';
      body+='<div class="xi-grid">'+subBox(subA,hName)+subBox(subB,aName)+'</div>';
    }
  }else if(dqdDetailSubTab==='stats'){
    body+='<div class="md-extra-sec">';
    if(ov.archive?.title){
      let aid=(ov.archive.scheme||'').match(/(\d+)/)?.[1]||'';
      body+='<div class="news-item'+(aid?' clickable':'')+'" style="background:linear-gradient(90deg,rgba(16,185,129,.16),rgba(6,20,16,.84));border-color:rgba(74,222,128,.35)" '+(aid?'onclick="openDqdArticle(\''+esc(aid)+'\',{title:\''+qEsc(ov.archive.title)+'\'})"':'')+'>'
        +'<div class="row" style="gap:12px">'+(ov.archive.thumb?'<img src="'+esc(ov.archive.thumb)+'" style="width:68px;height:48px;object-fit:cover;border-radius:8px;flex:none">':'')+'<div><span class="pill ok" style="margin-bottom:4px">官方赛后战报</span><div style="font-size:15px;font-weight:700;color:#fff">'+esc(ov.archive.title)+'</div></div></div>'
        +(aid?'<span class="btn-ghost" style="padding:5px 12px;font-size:12px">阅读战报 ›</span>':'')+'</div>';
    }
    let pA=ov.highscorepersons?.team_A_person, pB=ov.highscorepersons?.team_B_person;
    if(pA?.person||pB?.person){
      const mvpCard=(p,teamLbl)=>{
        if(!p?.person)return '';
        return '<div class="mvp-card" onclick="openDqdDetail(\'player\',\''+esc(p.person_id)+'\',{name:\''+qEsc(p.person)+'\',img:\''+esc(p.logo||'')+'\',sub:\''+qEsc(teamLbl)+'\'})">'
          +(p.logo?'<img class="ava" src="'+esc(p.logo)+'" onerror="this.style.display=\'none\'">':'')
          +'<div class="sp" style="min-width:0"><div class="muted" style="font-size:11.5px">'+esc(teamLbl)+' · 本场最高评分</div><div style="font-size:16px;font-weight:700;color:#fff;margin-top:2px">'+esc(p.person)+'</div>'
          +(p.events?.length?'<div class="row" style="margin-top:5px;gap:5px">'+p.events.map(ev=>'<span class="pill ok">'+(ev.event_pic?'<img src="'+esc(ev.event_pic)+'" style="width:13px;height:13px">':'')+esc(ev.minute)+'\'</span>').join('')+'</div>':'')
          +'</div><div class="mvp-rate">'+esc(p.rate||'-')+'</div></div>';
      };
      body+='<div class="sec-head"><span class="bar"></span><h3>🌟 双方本场最佳球员</h3></div><div class="mvp-grid">'+mvpCard(pA,hName)+mvpCard(pB,aName)+'</div>';
    }
    let tend=ov.tendencies?.data||[];
    if(tend.length>=10){
      const W=900,H=116,mid=H/2,bw=Math.max(3,W/tend.length-1.2);
      let bars=tend.map((pt,idx)=>{
        let y=Number(pt.y)||0, x=(idx/tend.length)*W, bh=Math.max(2,(Math.abs(y)/100)*(mid-12)), top=y>=0?(mid-bh):mid, col=y>=0?'#34d399':'#38bdf8', goalDot='';
        if(pt.team_a_goal?.some(g=>g.code==='G'||g.code==='PG'))goalDot+='<circle cx="'+(x+bw/2).toFixed(1)+'" cy="8" r="4" fill="#fde047"/>';
        if(pt.team_b_goal?.some(g=>g.code==='G'||g.code==='PG'))goalDot+='<circle cx="'+(x+bw/2).toFixed(1)+'" cy="'+(H-8)+'" r="4" fill="#fde047"/>';
        return '<rect x="'+x.toFixed(1)+'" y="'+top.toFixed(1)+'" width="'+bw.toFixed(1)+'" height="'+bh.toFixed(1)+'" rx="1.5" fill="'+col+'" opacity=".86"/>'+goalDot;
      }).join('');
      body+='<div class="sec-head"><span class="bar"></span><h3>📈 90 分钟攻防压制走势</h3><span class="pill ok">上(绿)：'+esc(hName)+'</span><span class="pill info">下(蓝)：'+esc(aName)+'</span><span class="pill gold">● 进球时刻</span></div>'
        +'<svg class="tend-svg" viewBox="0 0 '+W+' '+H+'" preserveAspectRatio="none"><line x1="0" y1="'+mid+'" x2="'+W+'" y2="'+mid+'" stroke="rgba(255,255,255,.22)" stroke-width="1"/><line x1="'+(W/2)+'" y1="4" x2="'+(W/2)+'" y2="'+(H-4)+'" stroke="rgba(255,255,255,.15)" stroke-dasharray="4,4"/>'+bars+'</svg>';
    }
    if(statsList.length||evEntries.length){
      const fmtVal=(type,v)=>/率/.test(type)&&!String(v).includes('%')?(v+'%'):String(v??0);
      const sortMin=k=>{let p=String(k).split('+');return Number(p[0]||0)*100+Number(p[1]||0)};
      evEntries.sort((a,b)=>sortMin(a[0])-sortMin(b[0]));
      body+='<div class="glass-panel" data-map="match"></div>';
      let statsCard='<div class="glass-panel"><div class="sec-head" style="margin-bottom:10px"><span class="bar"></span><h3>📊 全场技术统计 ('+statsList.length+' 项)</h3></div>'
        +(statsList.length?statsList.map(s=>{
          let va=Number(s.team_A?.value)||0, vb=Number(s.team_B?.value)||0, pa=Number(s.team_A?.per), pb=Number(s.team_B?.per);
          if(!Number.isFinite(pa)||!Number.isFinite(pb)||(pa===0&&pb===0)){let tot=va+vb||1;pa=Math.round(va*100/tot);pb=100-pa}
          return '<div class="mstat-row"><div class="mstat-val'+(va>vb?' lead':'')+'" style="text-align:right">'+esc(fmtVal(s.type,s.team_A?.value))+'</div><div class="mstat-bar left"><i style="width:'+Math.min(100,pa)+'%;background:'+(va>=vb?'#4ade80':'rgba(74,222,128,.45)')+'"></i></div><div class="mstat-lbl">'+esc(s.type)+'</div><div class="mstat-bar"><i style="width:'+Math.min(100,pb)+'%;background:'+(vb>=va?'#38bdf8':'rgba(56,189,248,.45)')+'"></i></div><div class="mstat-val'+(vb>va?' lead-b':'')+'">'+esc(fmtVal(s.type,s.team_B?.value))+'</div></div>';
        }).join(''):'<div class="muted" style="padding:18px;text-align:center">暂无技术统计数据</div>')+'</div>';
      const codeTxt={G:'进球',PG:'点球',OG:'乌龙',YC:'黄牌',RC:'红牌',Y2C:'两黄变一红',SI:'换上',SO:'换下',AS:'助攻'};
      const renderSideEvs=(arr,isHome)=>{
        if(!arr?.length)return '';
        return arr.map(e=>{
          let tag=codeTxt[e.code]||e.reason||'';
          let pHtml=e.person_id?'<span class="ev-player" onclick="openDqdDetail(\'player\',\''+esc(e.person_id)+'\',{name:\''+qEsc(e.person||'')+'\'})">'+esc(e.person||'')+'</span>':'<b>'+esc(e.person||'')+'</b>';
          let pic=e.event_pic?'<img src="'+esc(e.event_pic)+'" onerror="this.style.display=\'none\'">':'';
          let scBadge=e.score?'<span class="pill gold">'+esc(e.score)+'</span>':'';
          let lbl=tag?'<small class="muted">'+esc(tag)+'</small>':'';
          return isHome?('<div>'+scBadge+' '+lbl+' '+pHtml+' '+pic+'</div>'):('<div>'+pic+' '+pHtml+' '+lbl+' '+scBadge+'</div>');
        }).join('');
      };
      let evCard='<div class="glass-panel"><div class="sec-head" style="margin-bottom:10px"><span class="bar"></span><h3>⏱ 比赛关键事件时间轴</h3></div>'
        +(evEntries.length?'<div class="ev-timeline">'+evEntries.map(([minKey,obj])=>'<div class="ev-row"><div class="ev-side home">'+renderSideEvs(obj.teamAEvents,true)+'</div><div class="ev-min">'+esc(minKey)+'\'</div><div class="ev-side">'+renderSideEvs(obj.teamBEvents,false)+'</div></div>').join('')+'</div>':'<div class="muted" style="padding:18px;text-align:center">暂无关键事件记录</div>')+'</div>';
      body+='<div class="stat-comp-grid">'+statsCard+evCard+'</div>';
    }else{
      body+='<div class="glass-panel muted" style="text-align:center;padding:34px">该场比赛尚未开赛，赛后技术统计将在开赛后自动更新。<div style="margin-top:12px"><button class="btn" onclick="dqdDetailSubTab=\'preview\';renderMatchDetailStage()">查看两队上场首发与赛前分析</button></div></div>';
    }
    body+='</div>';
  }else if(dqdDetailSubTab==='textlive'){
    body+='<div class="md-extra-sec">'+(typeof DqdPro!=='undefined'?DqdPro.renderMatchTextLive(d):'')+'</div>';
  }else if(dqdDetailSubTab==='odds'){
    body+='<div class="md-extra-sec">'+(typeof DqdPro!=='undefined'?DqdPro.renderMatchOddsPanel(d.pro?.odds,hName,aName,'openCurrentMatchInBetting()'):'')+'</div>';
  }else{
    body+='<div class="md-extra-sec">';
    if(gifList.length){
      body+='<div class="sec-head"><span class="bar"></span><h3>🎬 精彩进球与动图集锦 ('+gifList.length+')</h3><span class="muted">点击查看比赛片段</span></div><div class="gif-grid">'+gifList.map(MatchView.cards).join('')+'</div>';



    }
    if(d.relatedNews?.length){
      body+='<div class="sec-head"><span class="bar"></span><h3>📰 赛事相关战报</h3></div><div class="news-list">'+d.relatedNews.slice(0,10).map(n=>'<div class="news-item clickable" onclick="openDqdArticle(\''+esc(n.id)+'\',{title:\''+qEsc(n.title||'')+'\'})"><span>'+esc(n.title||'')+'</span><span class="muted">'+esc(n.time||'')+'</span></div>').join('')+'</div>';
    }
    if(!gifList.length&&!d.relatedNews?.length)body+='<div class="glass-panel muted" style="text-align:center;padding:30px">暂无动图集锦与相关战报。</div>';
    body+='</div>';
  }

  MatchView.stage(el,d.id,topBar+hero,tabs+'<div id="mdBodyPane" class="pane-enter">'+body+'</div>',true);
  Ratings.pitch(el.querySelector('[data-map="match"]'),d);
  if(dqdDetailSubTab==='ratings'&&typeof Ratings.hydrate==='function')Ratings.hydrate(el,d);
}

// ================================================================
// 1:1 CONCEPT FULL-BLEED PLAYER PROFILE STAGE (球员全景档案概念图)
// ================================================================
function buildPlayerRadarSvg(redar,cmpRedar=null){
  if(!Array.isArray(redar)||redar.length<3)return '<div class="muted" style="text-align:center;padding:40px 0">暂无六维能力数据</div>';
  const cx=155,cy=128,R=82,n=redar.length;
  const pt=(i,ratio)=>{let ang=(-Math.PI/2)+(i*2*Math.PI/n);return [cx+Math.cos(ang)*R*ratio,cy+Math.sin(ang)*R*ratio]};
  let rings=[0.25,0.5,0.75,1].map(r=>'<polygon points="'+Array.from({length:n},(_,i)=>pt(i,r).map(v=>v.toFixed(1)).join(',')).join(' ')+'" fill="none" stroke="rgba(110,231,183,.18)" stroke-width="1"/>').join('');
  let axes=redar.map((_,i)=>{let [x,y]=pt(i,1);return '<line x1="'+cx+'" y1="'+cy+'" x2="'+x.toFixed(1)+'" y2="'+y.toFixed(1)+'" stroke="rgba(110,231,183,.14)" stroke-width="1"/>'}).join('');
  let polyPts=redar.map((d,i)=>pt(i,Math.max(0.1,Math.min(1,(Number(d.val)||50)/100)))).map(p=>p.map(v=>v.toFixed(1)).join(',')).join(' ');
  let dots=redar.map((d,i)=>{let [x,y]=pt(i,Math.max(0.1,Math.min(1,(Number(d.val)||50)/100)));return '<circle cx="'+x.toFixed(1)+'" cy="'+y.toFixed(1)+'" r="4" fill="#6ee7b7" stroke="#022c22" stroke-width="1.6"/>'}).join('');
  let cmpSvg='';
  if(Array.isArray(cmpRedar)&&cmpRedar.length===n){
    let cPts=cmpRedar.map((d,i)=>pt(i,Math.max(0.1,Math.min(1,(Number(d.val)||50)/100)))).map(p=>p.map(v=>v.toFixed(1)).join(',')).join(' ');
    let cDots=cmpRedar.map((d,i)=>{let [x,y]=pt(i,Math.max(0.1,Math.min(1,(Number(d.val)||50)/100)));return '<circle cx="'+x.toFixed(1)+'" cy="'+y.toFixed(1)+'" r="3.6" fill="#fbbf24" stroke="#451a03" stroke-width="1.4"/>'}).join('');
    cmpSvg='<polygon points="'+cPts+'" fill="rgba(251,191,36,.22)" stroke="#fbbf24" stroke-width="2" stroke-dasharray="4,2"/>'+cDots;
  }
  let labels=redar.map((d,i)=>{
    let [x,y]=pt(i,1.27);
    let anchor=Math.abs(x-cx)<10?'middle':(x<cx?'end':'start');
    let lx=anchor==='end'?(x+8):anchor==='start'?(x-8):x;
    return '<text x="'+lx.toFixed(1)+'" y="'+y.toFixed(1)+'" fill="#d1fae5" font-size="13.5" font-weight="600" text-anchor="'+anchor+'" dominant-baseline="middle">'+esc(d.name)+' <tspan fill="#ffffff" font-weight="800">'+esc(d.val)+'</tspan></text>';
  }).join('');
  return '<svg viewBox="0 0 310 256" style="width:100%;max-width:296px;display:block;margin:0 auto">'
    +'<defs><radialGradient id="plRadGrad" cx="50%" cy="50%" r="62%"><stop offset="0%" stop-color="#34d399" stop-opacity=".46"/><stop offset="100%" stop-color="#059669" stop-opacity=".18"/></radialGradient></defs>'
    +rings+axes
    +'<polygon points="'+polyPts+'" fill="url(#plRadGrad)" stroke="#34d399" stroke-width="2.2"/>'
    +dots+cmpSvg+labels+'</svg>';
}

function toggleFavCurrentPlayer(){
  let d=dqdDetailData;
  if(!d||d.kind!=='player'||!d.id)return;
  let sid=String(d.id);
  if(hubFavPlayers.has(sid)){
    hubFavPlayers.delete(sid);
  }else{
    let b=d.base||{}, ti=b.team_info||{};
    hubFavPlayers.set(sid,{
      id:sid,name:d.title||b.person_name||'球员',img:b.person_logo||d.meta?.img||'',
      sub:[ti.team_name||b.team_name,d.ability?.good_pos?.val||ti.role,b.nationality].filter(Boolean).join(' · '),
      ovr:d.ability?.average?.val||'',
      val:fmtMarketValue(getPlayerBaseMarketWan(b))
    });
  }
  try{localStorage.hubFavPlayers=JSON.stringify([...hubFavPlayers.entries()])}catch{}
  render();
}

function pinOrCompareCurrentPlayer(){
  let d=dqdDetailData;
  if(!d||d.kind!=='player'||!d.id)return;
  if(!comparedPlayer||String(comparedPlayer.id)===String(d.id)){
    comparedPlayer=d;
    render();
    show('<div style="text-align:center"><b style="font-size:15px">已将「'+esc(d.title)+'」加入对比槽</b><div class="muted" style="margin-top:8px">现在打开任意另一名球员主页，点击顶部「⚔️ 对比 '+esc(d.title)+'」即可同屏对比六维雷达与核心数据。</div></div>');
    return;
  }
  openPlayerCompareModal(d,comparedPlayer);
}
function clearComparedPlayer(){comparedPlayer=null;render()}

function openPlayerCompareModal(a,b){
  if(typeof DqdPro!=='undefined'&&typeof DqdPro.renderUltimateCompareHtml==='function'){
    show(DqdPro.renderUltimateCompareHtml(a,b));
    const h3=document.querySelector('#info > .row > h3');
    if(h3){h3.textContent='⚔️ 双人球员全景 PK';document.querySelector('#info')?.addEventListener('close',()=>{h3.textContent='提示'},{once:true})}
    return;
  }
  let aRedar=a.ability?.redar||[], bRedar=b.ability?.redar||[];
  let aOvr=a.ability?.average?.val||'-', bOvr=b.ability?.average?.val||'-';
  let aWan=getPlayerBaseMarketWan(a.base), bWan=getPlayerBaseMarketWan(b.base);
  let maxWan=Math.max(aWan,bWan,1);
  let valCmpRow=(aWan||bWan)?'<div class="pl-cmp-row" style="margin-bottom:6px;padding-bottom:8px;border-bottom:1px solid rgba(255,255,255,.09)">'
    +'<b style="text-align:right;color:'+(aWan>=bWan?'#fcd34d':'#94a3b8')+'">'+(fmtMarketValue(aWan)||'—')+'</b>'
    +'<div class="pl-cmp-bar l"><i style="width:'+Math.round((aWan/maxWan)*100)+'%;background:#34d399"></i></div>'
    +'<span style="text-align:center;color:#fcd34d;font-weight:700">身价</span>'
    +'<div class="pl-cmp-bar"><i style="width:'+Math.round((bWan/maxWan)*100)+'%;background:#fbbf24"></i></div>'
    +'<b style="color:'+(bWan>=aWan?'#fcd34d':'#94a3b8')+'">'+(fmtMarketValue(bWan)||'—')+'</b></div>':'';
  let rowsHtml=aRedar.map((it,idx)=>{
    let va=Number(it.val)||0, vb=Number(bRedar[idx]?.val)||0;
    return '<div class="pl-cmp-row">'
      +'<b style="text-align:right;color:'+(va>=vb?'#6ee7b7':'#94a3b8')+'">'+va+'</b>'
      +'<div class="pl-cmp-bar l"><i style="width:'+Math.min(100,va)+'%;background:#34d399"></i></div>'
      +'<span style="text-align:center;color:#e2e8f0">'+esc(it.name)+'</span>'
      +'<div class="pl-cmp-bar"><i style="width:'+Math.min(100,vb)+'%;background:#fbbf24"></i></div>'
      +'<b style="color:'+(vb>=va?'#fbbf24':'#94a3b8')+'">'+vb+'</b></div>';
  }).join('');
  show('<div style="min-width:520px;max-width:660px">'
    +'<div class="row" style="justify-content:space-between;margin-bottom:10px">'
    +'<div class="row"><span class="pill ok">● '+esc(a.title)+' ('+esc(aOvr)+')</span><span class="pill gold">● '+esc(b.title)+' ('+esc(bOvr)+')</span></div>'
    +'<button class="btn-ghost" style="padding:3px 9px;font-size:12px" onclick="clearComparedPlayer();$(\'#info\').close()">清空对比槽</button></div>'
    +(aRedar.length>=3?buildPlayerRadarSvg(aRedar,bRedar):'')
    +'<div style="margin-top:10px">'+valCmpRow+rowsHtml+'</div></div>');
}

function renderPlayerProfileStage(){
  let el=$('#playerStage');
  if(!el)return;
  let d=dqdDetailData;
  if(!d||d.loading){
    el.innerHTML='<div class="pl-left"><div class="pl-top-ctrl"><button class="pl-back-btn" onclick="goHubBack()">← 返回</button><div class="sch-spot-lg"><i class="dot ok pulse"></i> 正在加载球员全景档案…</div></div></div><div class="pl-right"><div class="col" style="padding-top:26px"><div class="skeleton" style="height:220px"></div><div class="skeleton" style="height:160px"></div></div></div>';
    return;
  }
  if(d.error){
    el.innerHTML='<div class="pl-left"><div class="pl-top-ctrl"><button class="pl-back-btn" onclick="goHubBack()">← 返回</button></div></div><div class="pl-right"><div class="blank"><h3>球员档案加载失败</h3>'+esc(d.error)+'</div></div>';
    return;
  }

  let b=d.base||{}, ti=b.team_info||{}, ab=d.ability||{};
  let ovr=ab.average?.val||'';
  let posCode=ab.good_pos?.val||'';
  let posRole=ti.role||b.position||'';
  let clubName=ti.team_name||b.team_name||'';
  let clubLogo=ti.team_logo||b.team_logo||'';
  let clubId=ti.team_id?normDqdTeamId(ti.team_id):'';
  let shirtNum=ti.shirtnumber||b.shirtnumber||'';
  let accent=(b.color||ti.color||'').match(/^#[0-9a-f]{3,8}$/i)?(b.color||ti.color):'#38bdf8';

  let artRec=playerCutoutCache.get(String(d.id));
  let cutoutUrl=artRec?.cutout||artRec?.render||'';
  let isLocalCut=!!artRec?.isLocal;
  let fallbackLogo=b.person_logo||d.meta?.img||'';
  let fallbackHtml=fallbackLogo?'<div class="pl-portrait-fallback'+(artRec?.loading?' loading':'')+'"><img src="'+esc(fallbackLogo)+'" alt="'+esc(d.title)+'" onerror="this.parentElement.style.display=\'none\'"></div>':'';
  let localStyle=isLocalCut?' style="height:min(340px,54%);margin-bottom:135px;border-radius:16px"':'';
  let heroArtHtml='<div class="pl-hero-art">'
    +(cutoutUrl
      ?'<img class="pl-cutout-img"'+localStyle+' src="'+esc(cutoutUrl)+'" alt="'+esc(d.title)+'" onerror="playerCutoutCache.set(\''+esc(d.id)+'\',{cutout:\'\',render:\'\',checkedDisk:true,triedWithName:true,triedLocal:true});renderPlayerProfileStage()">'
      :fallbackHtml)
    +'</div>';

  // Format Bio fields cleanly (出生日期 | 身高 | 体重 | 惯用脚 | 合同到期) + Player Market Value (身价)!
  let dob=(b.date_of_birth||'—').replace(/-/g,'.');
  let heightStr=b.height?(String(b.height).includes('cm')?b.height:(b.height+' cm')):'—';
  let weightStr=b.weight?(String(b.weight).includes('kg')?b.weight:(b.weight+' kg')):'—';
  let footRaw=b.foot||ab.foot_info?.val||'—';
  let footStr=footRaw==='L'?'左脚':footRaw==='R'?'右脚':footRaw;
  let mvWan=getPlayerBaseMarketWan(b);
  let mvFmt=fmtMarketValue(mvWan);
  let mvCn=fmtMarketValueCn(mvWan);
  let contractStr=b.contract?String(b.contract).slice(0,7).replace(/-/g,'.'):'';

  let clubClick=clubId?'openDqdDetail(\'team\',\''+esc(clubId)+'\',{name:\''+qEsc(clubName)+'\',img:\''+esc(clubLogo)+'\'})':(clubName?'runGlobalSearch(\''+qEsc(clubName)+'\')':'');
  let shirtPos=[shirtNum?(shirtNum+'号'):'',posRole].filter(Boolean).join(' · ');

  let firstAnim=(plLastAnimId!==String(d.id));
  plLastAnimId=String(d.id);
  const tx=delayCls=>firstAnim?(' tx-in'+(delayCls?(' '+delayCls):'')):'';

  let leftHtml='<div class="pl-left">'
    +(shirtNum?'<div class="pl-jersey-bg'+tx('tx-d1')+'" data-num="'+esc(shirtNum)+'">'+esc(shirtNum)+'</div>':'')
    +'<div class="pl-top-ctrl">'
    +'<button class="pl-back-btn" onclick="goHubBack()">← 返回</button>'
    +(ovr?'<div class="pl-ovr-box'+tx('')+'"><div class="pl-ovr-num">'+esc(ovr)+'</div><div class="pl-ovr-sub">总评'+(posCode?(' / '+esc(posCode)):'')+'</div></div>':'')
    +'</div>'
    +heroArtHtml
    +'<div class="pl-id-block">'
    +'<div class="pl-name'+tx('tx-d1')+'">'+esc(d.title)+'</div>'
    +(b.person_en_name?'<div class="pl-en'+tx('tx-d2')+'">'+esc(b.person_en_name)+'</div>':'')
    +'<div class="pl-meta-strip'+tx('tx-d3')+'">'
    +(clubName?'<span class="pl-meta-club" onclick="'+clubClick+'">'+(clubLogo?'<img class="club-ic" src="'+esc(clubLogo)+'" onerror="this.style.display=\'none\'">':'')+'<span>'+esc(clubName)+'</span></span>':'')
    +(clubName&&b.nationality?'<span class="sep"></span>':'')
    +(b.nationality?'<span class="row" style="gap:7px">'+(b.nationality_logo?'<img class="flag-ic" src="'+esc(b.nationality_logo)+'" onerror="this.style.display=\'none\'">':'')+'<span>'+esc(b.nationality)+'</span></span>':'')
    +(shirtPos?'<span class="sep"></span><span>'+esc(shirtPos)+'</span>':'')
    +'</div>'
    +'<div class="pl-bio-grid'+(contractStr?' cols-5':'')+tx('tx-d4')+'">'
    +'<div class="pl-bio-item"><span>出生日期</span><b>'+esc(dob)+'</b></div>'
    +'<div class="pl-bio-item"><span>身高</span><b>'+esc(heightStr)+'</b></div>'
    +'<div class="pl-bio-item"><span>体重</span><b>'+esc(weightStr)+'</b></div>'
    +'<div class="pl-bio-item"><span>惯用脚</span><b>'+esc(footStr)+'</b></div>'
    +(contractStr?'<div class="pl-bio-item"><span>合同至</span><b>'+esc(contractStr)+'</b></div>':'')
    +'</div></div></div>';

  // ---- RIGHT PANEL: Tabs + Overview / Attributes / Career / Honors ----
  let isFav=hubFavPlayers.has(String(d.id));
  let isPinnedSelf=comparedPlayer&&String(comparedPlayer.id)===String(d.id);
  let hasOtherCmp=comparedPlayer&&!isPinnedSelf;
  let cmpLabel=hasOtherCmp?('⚔️ 对比 '+comparedPlayer.title):isPinnedSelf?'✓ 已在对比槽':'+ 加入对比';

  let tabsHtml='<div class="pl-tabs-row">'
    +'<button class="pt'+(plSubTab==='overview'?' on':'')+'" onclick="switchPaneWithFade(\'.pl-scroll\',()=>{plSubTab=\'overview\';renderPlayerProfileStage()})">球员概览</button>'
    +'<button class="pt'+(plSubTab==='attrs'?' on':'')+'" onclick="switchPaneWithFade(\'.pl-scroll\',()=>{plSubTab=\'attrs\';renderPlayerProfileStage()})">技术属性</button>'
    +'<button class="pt'+(plSubTab==='recent'?' on':'')+'" onclick="switchPaneWithFade(\'.pl-scroll\',()=>{plSubTab=\'recent\';renderPlayerProfileStage()})">近期比赛</button>'
    +'<button class="pt'+(plSubTab==='career'?' on':'')+'" onclick="switchPaneWithFade(\'.pl-scroll\',()=>{plSubTab=\'career\';renderPlayerProfileStage()})">生涯统计</button>'
    +'<button class="pt'+(plSubTab==='honors'?' on':'')+'" onclick="switchPaneWithFade(\'.pl-scroll\',()=>{plSubTab=\'honors\';renderPlayerProfileStage()})">荣誉与履历'+(d.honors?.length?' ('+d.honors.length+')':'')+'</button>'
    +'<div class="pl-tabs-acts">'
    +'<button class="pl-cmp-btn'+(hasOtherCmp||isPinnedSelf?' active':'')+'" onclick="pinOrCompareCurrentPlayer()">'+esc(cmpLabel)+'</button>'
    +(comparedPlayer?'<button class="icon-circle" style="width:28px;height:28px;font-size:12px" onclick="clearComparedPlayer()" title="清空对比">✕</button>':'')
    +'<button class="icon-circle" style="font-size:18px;color:'+(isFav?'#fbbf24':'rgba(255,255,255,.78)')+'" onclick="toggleFavCurrentPlayer()" title="'+(isFav?'取消关注该球员':'收藏关注该球员')+'">'+(isFav?'★':'☆')+'</button>'
    +'</div></div>';

  // Extract Top 6 Key Attributes from bar_info
  let allDetails=(ab.bar_info||[]).flatMap(g=>g.detail||[]).filter(it=>it&&it.name&&Number.isFinite(Number(it.val)));
  let top6=[...allDetails].sort((a,c)=>Number(c.val)-Number(a.val)).slice(0,6);
  let seasonRows=d.statsRaw?.total?.length?d.statsRaw.total:(d.statsRaw?.league||[]);
  const cols=['出场','首发','进球','助攻','黄牌','红牌'];

  const renderSeasonTable=(rowsArr,highlightFirst=false)=>{
    if(!rowsArr.length)return '<div class="muted" style="padding:18px 0">暂无生涯赛季数据</div>';
    return '<table class="pl-career-table"><thead><tr><th class="c-l">赛季</th><th class="c-l">球队</th>'+cols.map(c=>'<th>'+c+'</th>').join('')+'</tr></thead><tbody>'
      +rowsArr.map((r,ri)=>{
        let map=new Map((r.list||[]).map(x=>[x.title,x.value]));
        let tid=r.team?.id?normDqdTeamId(r.team.id):'';
        let sName=String(r.season?.name||'—').replace(/^(\d{4})\/20(\d{2})$/,'$1/$2');
        let tCell=r.team?.name?'<span class="dir-team-cell" style="cursor:pointer;font-size:14px" onclick="'+(tid?'openDqdDetail(\'team\',\''+esc(tid)+'\',{name:\''+qEsc(r.team.name)+'\',img:\''+esc(r.team.logo||'')+'\'})':'runGlobalSearch(\''+qEsc(r.team.name)+'\')')+'">'+(r.team.logo?'<img src="'+esc(r.team.logo)+'" style="width:20px;height:20px" onerror="this.style.display=\'none\'">':'')+'<span>'+esc(r.team.name)+'</span></span>':'—';
        return '<tr class="'+(highlightFirst&&ri===0?'cur-season':'')+'"><td class="c-l c-s">'+esc(sName)+'</td><td class="c-l">'+tCell+'</td>'+cols.map(c=>'<td class="'+(c==='进球'?'c-goal':'')+'">'+esc(map.get(c)??'0')+'</td>').join('')+'</tr>';
      }).join('')+'</tbody></table>';
  };

  let bodyHtml='';
  if(plSubTab==='overview'){
    // Current Season & Market Value KPI Broadcast Strip (2026/27 赛季 | 身价 €55M | 出场 21 | 首发 16 | 进球 10 | 助攻 1)
    let curSeasonHtml='';
    if(seasonRows.length||mvFmt){
      let curR=seasonRows[0];
      let cm=new Map((curR?.list||[]).map(x=>[x.title,x.value]));
      let curSName=curR?String(curR.season?.name||'本').replace(/^(\d{4})\/20(\d{2})$/,'$1/$2'):'当前';
      curSeasonHtml='<div class="pl-kpi-strip'+(mvFmt?' has-val':'')+tx('tx-d2')+'">'
        +'<div class="pl-kpi-season">'+esc(curSName)+' 赛季</div>'
        +(mvFmt?'<div class="pl-kpi-cell val" title="德转身价 '+esc(mvCn)+'"><span>身价</span><b>'+esc(mvFmt)+'</b></div>':'')
        +'<div class="pl-kpi-cell"><span>出场</span><b>'+esc(cm.get('出场')??'0')+'</b></div>'
        +'<div class="pl-kpi-cell"><span>首发</span><b>'+esc(cm.get('首发')??'0')+'</b></div>'
        +'<div class="pl-kpi-cell hi"><span>进球</span><b>'+esc(cm.get('进球')??'0')+'</b></div>'
        +'<div class="pl-kpi-cell"><span>助攻</span><b>'+esc(cm.get('助攻')??'0')+'</b></div>'
        +'</div>';
    }

    let keyAttrsHtml=top6.length
      ?'<div class="pl-key-list">'+top6.map(it=>{
        let v=Math.min(99,Math.max(0,Number(it.val)||0));
        return '<div class="pl-key-row"><span class="k-nm">'+esc(it.name)+'</span><div class="k-track"><div class="k-fill" style="width:'+v+'%"></div></div><span class="k-val">'+v+'</span></div>';
      }).join('')+'</div>'
      :'<div class="muted" style="padding:24px 0">暂无细分关键属性</div>';

    let starStrip=(ab.star_bar?.length)
      ?'<div class="pl-star-strip">'+ab.star_bar.map(st=>{
        let n=Math.max(0,Math.min(5,Number(st.val)||0));
        return '<div class="pl-star-cell"><span>'+esc(st.name)+'</span><span class="pl-stars"><span class="on">'+'★'.repeat(n)+'</span><span class="off">'+'☆'.repeat(5-n)+'</span></span></div>';
      }).join('')+'</div>'
      :'';

    bodyHtml='<div class="pane-enter">'
      +curSeasonHtml
      +'<div class="pl-ov-cards">'
      +'<div class="pl-card"><div class="pl-sec-hdr"><h3>六维能力</h3></div>'+buildPlayerRadarSvg(ab.redar||[])+'</div>'
      +'<div class="pl-card"><div class="pl-sec-hdr"><h3>关键属性</h3><button class="more" onclick="switchPaneWithFade(\'.pl-scroll\',()=>{plSubTab=\'attrs\';renderPlayerProfileStage()})">全部属性 ↗</button></div>'+keyAttrsHtml+'</div>'
      +'</div>'
      +starStrip
      +(typeof DqdPro!=='undefined'?DqdPro.renderMarketValueChart(d)+DqdPro.renderCharacterTraits(d):'')
      +'<div class="pl-sec-hdr"><h3>近期比赛</h3><button class="more" onclick="switchPaneWithFade(\'.pl-scroll\',()=>{plSubTab=\'recent\';renderPlayerProfileStage()})">查看全部 ↗</button></div>'
      +MatchView.table(d,3)
      +'<div class="pl-sec-hdr" style="margin-top:2px"><h3>生涯赛季统计<span class="sub-cnt">'+seasonRows.length+' 个赛季</span></h3>'
      +(seasonRows.length>4?'<button class="more" onclick="switchPaneWithFade(\'.pl-scroll\',()=>{plSubTab=\'career\';renderPlayerProfileStage()})">查看全部 ↗</button>':'')
      +'</div>'
      +renderSeasonTable(seasonRows.slice(0,4),true)
      +'</div>';
  }else if(plSubTab==='attrs'){
    let metaPills=[];
    if(b.crosswise)metaPills.push(b.crosswise);
    if(b.contract)metaPills.push('合同至 '+b.contract);
    if(b.age)metaPills.push(b.age);
    bodyHtml='<div class="col ws-anim" style="gap:16px">'
      +(metaPills.length?'<div class="row" style="flex-wrap:wrap;gap:8px">'+metaPills.map(x=>'<span class="pill info">'+esc(x)+'</span>').join('')+'</div>':'')
      +(ab.bar_info?.length
        ?'<div class="attr-groups" style="grid-template-columns:repeat(auto-fill,minmax(230px,1fr))">'+ab.bar_info.map(grp=>'<div class="attr-group" style="background:rgba(4,20,18,.68);border-color:rgba(52,211,153,.16)"><h4><span>'+esc(grp.title)+'</span><span class="muted">'+esc(grp.total||'')+'</span></h4>'+(grp.detail||[]).map(it=>{
          let v=Number(it.val)||0, col=v>=86?'#34d399':v>=76?'#10b981':v>=66?'#fbbf24':'#94a3b8';
          return '<div class="attr-bar-row"><span style="width:58px;color:#cbd5e1">'+esc(it.name)+'</span><div class="attr-bar-track"><div class="attr-bar-fill" style="width:'+Math.min(100,v)+'%;background:'+col+'"></div></div><b style="width:26px;text-align:right;font-family:var(--font-num);font-size:15px;font-style:italic;color:'+col+'">'+v+'</b></div>';
        }).join('')+'</div>').join('')+'</div>'
        :'<div class="blank"><h3>暂无详细技术属性</h3></div>')
      +'</div>';
  }else if(plSubTab==='recent'){
    bodyHtml='<div class="pane-enter"><div class="pl-sec-hdr"><h3>近期比赛表现</h3></div>'+MatchView.table(d)+'</div>';
  }else if(plSubTab==='career'){
    bodyHtml='<div class="col ws-anim" style="gap:18px">'
      +'<div><div class="pl-sec-hdr"><h3>完整生涯赛季统计<span class="sub-cnt">'+seasonRows.length+' 个赛季</span></h3></div>'+renderSeasonTable(seasonRows)+'</div>'
      +'</div>';



  }else{
    let mates=(d.teammates||[]).filter(g=>g.type!=='coach'&&!/教练/.test(g.title||'')).flatMap(g=>g.data||[]).filter(p=>String(p.person_id)!==String(d.id)).slice(0,12);
    let honorsBlock=typeof DqdPro!=='undefined'?DqdPro.renderPlayerHonorsSection(d):'';
    let injBlock=typeof DqdPro!=='undefined'?DqdPro.renderInjuryTimeline(d):'';
    bodyHtml='<div class="col ws-anim" style="gap:20px">'
      +honorsBlock
      +injBlock
      +(d.transfers?.length?'<div><div class="pl-sec-hdr"><h3>🔄 完整转会履历<span class="sub-cnt">'+d.transfers.length+' 笔</span></h3></div><div class="col" style="gap:6px">'+d.transfers.map(t=>'<div class="transfer-row"><span class="muted">'+esc(t.announced_date||'')+'</span><div class="team-inline" style="justify-content:flex-end"><span>'+esc(t.from_club_name||'—')+'</span>'+(t.from_team_logo?'<img src="'+esc(t.from_team_logo)+'">':'')+'</div><span class="lime" style="font-weight:800">→</span><div class="team-inline">'+(t.to_team_logo?'<img src="'+esc(t.to_team_logo)+'">':'')+'<span>'+esc(t.to_club_name||'—')+'</span></div><div style="text-align:right"><span class="pill gold">'+esc(t.money||t.type||'转会')+'</span></div></div>').join('')+'</div></div>':'')
      +(mates.length?'<div><div class="pl-sec-hdr"><h3>👥 俱乐部队友</h3></div><div class="player-grid">'+mates.map(p=>'<div class="player-card" onclick="openDqdDetail(\'player\',\''+esc(p.person_id)+'\',{name:\''+qEsc(p.person_name||'')+'\',img:\''+esc(p.person_logo||'')+'\'})"><img class="avatar" src="'+esc(p.person_logo||'')+'" onerror="this.style.display=\'none\'"><div style="min-width:0"><div class="row" style="gap:6px">'+(p.shirtnumber?'<span class="jersey-num">#'+esc(p.shirtnumber)+'</span>':'')+'<b style="color:#fff">'+esc(p.person_name||'')+'</b></div><div class="muted" style="font-size:11px;margin-top:3px">'+esc(p.type||p.nationality_name||'')+'</div></div></div>').join('')+'</div></div>':'')
      +(!d.honors?.length&&!d.injuries?.length&&!d.transfers?.length&&!mates.length?'<div class="blank"><h3>暂无荣誉与转会记录</h3></div>':'')
      +'</div>';
  }

  let rightHtml='<div class="pl-right">'+tabsHtml+'<div class="pl-scroll">'+bodyHtml+'</div></div>';
  MatchView.stage(el,d.id,leftHtml,rightHtml);
  if(plSubTab==='overview'||plSubTab==='recent')MatchView.hydrate(el,d);
}

// ================================================================
// 1:1 CONCEPT FULL-BLEED CLUB / TEAM STAGE (俱乐部与一线队阵容)
// ================================================================
function hexToRgba(hex,alpha){
  let h=String(hex||'').replace('#','').trim();
  if(h.length===3)h=h.split('').map(c=>c+c).join('');
  if(!/^[0-9a-f]{6}$/i.test(h))return 'rgba(16,185,129,'+alpha+')';
  let r=parseInt(h.slice(0,2),16), g=parseInt(h.slice(2,4),16), b=parseInt(h.slice(4,6),16);
  return 'rgba('+r+','+g+','+b+','+alpha+')';
}
function fmtCommas(s){
  return String(s||'').replace(/(\d)(?=(\d{3})+(?!\d))/g,'$1,');
}
function toggleFavCurrentTeam(){
  let d=dqdDetailData;
  if(!d||d.kind!=='team'||!d.id)return;
  let sid=String(d.id);
  if(hubFavTeams.has(sid)){
    hubFavTeams.delete(sid);
  }else{
    let info=d.info||{};
    hubFavTeams.set(sid,{
      id:sid,name:d.title||info.name||'球队',img:info.logo||d.meta?.img||'',
      sub:[info.englishName,info.city,info.stadium].filter(Boolean).join(' · '),
      val:info.marketValue||''
    });
  }
  try{localStorage.hubFavTeams=JSON.stringify([...hubFavTeams.entries()])}catch{}
  render();
}

function isTeamPlayerGroup(g){
  let ty=String(g?.type||'').toLowerCase(), tl=String(g?.title||'');
  if(ty==='coach'||ty==='manager'||/教练|工作|管理/.test(tl))return false;
  return true;
}

function buildTeamSquadMarkup(playerGroups,teamTitle,animateCards=true){
  let q=tmSearchQ.trim().toLowerCase();
  const matchPos=(g)=>{
    if(tmPosFilter==='all')return true;
    let t=String(g.title||g.type||'');
    if(tmPosFilter==='att')return /前锋|attack/i.test(t);
    if(tmPosFilter==='mid')return /中场|mid/i.test(t);
    if(tmPosFilter==='def')return /后卫|def/i.test(t);
    if(tmPosFilter==='gk')return /门将|goal/i.test(t);
    return true;
  };
  const sortPlayers=arr=>[...arr].sort((a,b)=>{
    if(tmSortMode==='val'){
      let d=extractMemberStats(b).valWan-extractMemberStats(a).valWan;
      if(d!==0)return d;
    }else if(tmSortMode==='goals'){
      let sa=extractMemberStats(a), sb=extractMemberStats(b);
      let d=(Number(sb.goals)||0)-(Number(sa.goals)||0);
      if(d!==0)return d;
      return (Number(sb.apps)||0)-(Number(sa.apps)||0);
    }
    let na=Number(a.shirtnumber)||999, nb=Number(b.shirtnumber)||999;
    return na-nb;
  });

  let filteredGroups=playerGroups.filter(matchPos).map(g=>{
    let list=(g.data||[]).filter(p=>{
      if(!q)return true;
      return (p.person_name||'').toLowerCase().includes(q)
        ||(p.person_en_name||'').toLowerCase().includes(q)
        ||String(p.shirtnumber||'').includes(q);
    });
    return {...g,data:sortPlayers(list)};
  }).filter(g=>g.data.length);

  if(!filteredGroups.length){
    return '<div class="blank"><h3>'+(q?('未找到匹配「'+esc(tmSearchQ)+'」的球员'):'该位置暂无球员数据')+'</h3></div>';
  }

  if(tmViewMode==='list'){
    let rows=filteredGroups.flatMap(g=>g.data.map(p=>({...p,_pos:g.title||''})));
    if(tmSortMode!=='num')rows=sortPlayers(rows);
    return '<table class="dir-st-table"><thead><tr><th>号码</th><th class="col-team">球员</th><th>位置</th><th>年龄</th><th>国籍</th><th>出场</th><th>进球/扑救</th><th class="col-pts">身价</th></tr></thead><tbody>'
      +rows.map(p=>{
        let st=extractMemberStats(p);
        let click='openDqdDetail(\'player\',\''+esc(p.person_id)+'\',{name:\''+qEsc(p.person_name||'')+'\',enName:\''+qEsc(p.person_en_name||'')+'\',img:\''+esc(p.person_logo||'')+'\',sub:\''+qEsc(teamTitle)+'\'})';
        let hover=p.person_en_name?'onmouseenter="prefetchPlayerCutout(\''+esc(p.person_id)+'\',\''+qEsc(p.person_en_name)+'\')"':'';
        return '<tr '+hover+' onclick="'+click+'">'
          +'<td class="col-rk" style="color:#34d399;font-family:var(--font-num);font-size:19px;font-weight:800;font-style:italic">'+esc(p.shirtnumber||'-')+'</td>'
          +'<td class="col-team"><span class="dir-team-cell">'+(p.person_logo?'<img class="round" style="background:#e2e8f0" src="'+esc(p.person_logo)+'" onerror="this.style.display=\'none\'">':'')+'<span>'+esc(p.person_name||'')+(p.person_en_name?' <small class="muted">'+esc(p.person_en_name)+'</small>':'')+'</span></span></td>'
          +'<td>'+esc(p._pos)+'</td>'
          +'<td>'+esc(p.age||'—')+'</td>'
          +'<td>'+(p.nationality_logo?'<img src="'+esc(p.nationality_logo)+'" title="'+esc(p.nationality_name||'')+'" style="width:20px;height:14px;border-radius:2px;object-fit:cover;vertical-align:middle">':'—')+'</td>'
          +'<td>'+esc(st.apps)+'</td>'
          +'<td style="color:#34d399;font-family:var(--font-num);font-size:18px;font-weight:800;font-style:italic">'+(st.isGk?(esc(st.saves)+' 扑'):esc(st.goals))+'</td>'
          +'<td class="col-pts" style="color:#fcd34d" title="'+esc(st.valCn)+'">'+esc(st.valFmt||'—')+'</td></tr>';
      }).join('')+'</tbody></table>';
  }

  let cardIdx=0;
  return filteredGroups.map(g=>{
    let cntStr=String(g.data.length).padStart(2,'0');
    let gTitle=String(g.title||g.type||'');
    let posKey=/前锋|attack/i.test(gTitle)?'att':/中场|mid/i.test(gTitle)?'mid':/后卫|def/i.test(gTitle)?'def':/门将|goal/i.test(gTitle)?'gk':'all';
    let posBtn=tmPosFilter==='all'&&posKey!=='all'
      ?'<button class="pos-act" onclick="switchPaneWithFade(\'#tmSquadGrid\',()=>{tmPosFilter=\''+posKey+'\';renderTeamDetailStage()})">仅看'+esc(g.title)+' ↗</button>'
      :(tmPosFilter!=='all'?'<button class="pos-act" onclick="switchPaneWithFade(\'#tmSquadGrid\',()=>{tmPosFilter=\'all\';renderTeamDetailStage()})">全部位置 ↗</button>':'');
    return '<div><div class="tm-pos-hdr"><span class="bar"></span><h3>'+esc(g.title||'球员')+'</h3><span class="num">'+cntStr+'</span>'+posBtn+'</div>'
      +'<div class="tm-card-grid">'+g.data.map(p=>{
        let st=extractMemberStats(p);
        let click='openDqdDetail(\'player\',\''+esc(p.person_id)+'\',{name:\''+qEsc(p.person_name||'')+'\',enName:\''+qEsc(p.person_en_name||'')+'\',img:\''+esc(p.person_logo||'')+'\',sub:\''+qEsc(teamTitle)+'\'})';
        let hover=p.person_en_name?'onmouseenter="prefetchPlayerCutout(\''+esc(p.person_id)+'\',\''+qEsc(p.person_en_name)+'\')"':'';
        let hdCut=playerCutoutCache.get(String(p.person_id))?.cutout||'';
        let photo=hdCut||p.person_logo||'';
        let isCap=!!p.captain_logo;
        let idx=cardIdx++;
        let statHtml=st.isGk
          ?'<span>出场<b>'+esc(st.apps)+'</b></span><span>扑救<b class="g">'+esc(st.saves)+'</b></span>'
          :'<span>出场<b>'+esc(st.apps)+'</b></span><span>进球<b class="g">'+esc(st.goals)+'</b></span>'+(Number(st.assists)>0?'<span>助攻<b>'+esc(st.assists)+'</b></span>':'');
        let valHtml=st.valFmt
          ?'<span class="tm-val-pill" title="身价 '+esc(st.valCn)+'">'+esc(st.valFmt)+'</span>'
          :'<span class="tm-val-pill muted-val">身价 —</span>';
        return '<div class="tm-pcard'+(animateCards?' card-in':'')+'" style="--i:'+idx+'" '+hover+' onclick="'+click+'">'
          +'<span class="p-arrow">↗</span>'
          +'<div class="tm-pcard-head">'
          +'<div class="tm-pcard-ava'+(hdCut?' hd':'')+'">'+(photo?'<img src="'+esc(photo)+'" loading="lazy" alt="'+esc(p.person_name||'')+'" onerror="this.style.display=\'none\'">':'')+'</div>'
          +'<div class="tm-pcard-main">'
          +'<div class="tm-pcard-nm-row"><span class="tm-pcard-cn">'+esc(p.person_name||'')+'</span>'
          +(p.nationality_logo?'<img class="tm-pcard-flag" src="'+esc(p.nationality_logo)+'" title="'+esc(p.nationality_name||'')+'" onerror="this.style.display=\'none\'">':'')
          +(isCap?'<span class="tm-cap-badge" title="队长">C</span>':'')
          +'</div>'
          +'<div class="tm-pcard-sub">'
          +(p.person_en_name?'<span class="tm-pcard-en">'+esc(p.person_en_name)+'</span>':'')
          +(p.age?'<span class="tm-pcard-age">'+esc(p.age)+'</span>':'')
          +'</div></div>'
          +'<div class="tm-pcard-num">'+esc(p.shirtnumber||'–')+'</div>'
          +'</div>'
          +'<div class="tm-pcard-foot"><div class="tm-pcard-stats">'+statHtml+'</div>'+valHtml+'</div>'
          +'</div>';
      }).join('')+'</div></div>';
  }).join('');
}

function updateTeamSquadBody(){
  let box=$('#tmSquadGrid');
  if(!box||!dqdDetailData||dqdDetailData.kind!=='team')return;
  let playerGroups=(dqdDetailData.squad||[]).filter(isTeamPlayerGroup);
  box.innerHTML=buildTeamSquadMarkup(playerGroups,dqdDetailData.title||'',false);
}

function renderTeamDetailStage(){
  let el=$('#teamStage');
  if(!el)return;
  let d=dqdDetailData;
  if(!d||d.loading){
    el.innerHTML='<div class="tm-hero"><div class="tm-hero-in"><button class="tm-back-btn" onclick="goHubBack()">← 返回</button><div class="sch-spot-lg" style="margin:26px 0"><i class="dot ok pulse"></i> 正在同步俱乐部资料与一线队身价阵容…</div></div></div><div class="tm-scroll"><div class="tm-body-in"><div class="tm-card-grid"><div class="skeleton" style="height:132px"></div><div class="skeleton" style="height:132px"></div><div class="skeleton" style="height:132px"></div><div class="skeleton" style="height:132px"></div></div></div></div>';
    return;
  }
  if(d.error){
    el.innerHTML='<div class="tm-hero"><div class="tm-hero-in"><button class="tm-back-btn" onclick="goHubBack()">← 返回</button></div></div><div class="tm-scroll"><div class="blank"><h3>俱乐部资料加载失败</h3>'+esc(d.error)+'</div></div>';
    return;
  }

  let info=d.info||{};
  let crest=info.logo||d.meta?.img||'';
  let enName=CLUB_EN_NAMES[d.title]||(info.englishName?info.englishName.toUpperCase():'');
  let accentHex=info.color&&/^#[0-9a-f]{3,8}$/i.test(info.color)?info.color:'#10b981';
  document.documentElement.style.setProperty('--tm-tint',hexToRgba(accentHex,0.24));
  let valFmt=info.marketValue?fmtCommas(info.marketValue):'';
  let capFmt=info.capacity?(fmtCommas(info.capacity)+' 座'):'';
  let isFav=hubFavTeams.has(String(d.id));

  let allGroups=d.squad||[];
  let staffGroups=allGroups.filter(g=>!isTeamPlayerGroup(g));
  let playerGroups=allGroups.filter(isTeamPlayerGroup);
  let playerCount=playerGroups.reduce((s,g)=>s+(g.data?.length||0),0);
  let staffCount=staffGroups.reduce((s,g)=>s+(g.data?.length||0),0);

  let firstAnim=(tmLastAnimId!==String(d.id));
  tmLastAnimId=String(d.id);
  const tx=delayCls=>firstAnim?(' tx-in'+(delayCls?(' '+delayCls):'')):'';

  const svgPin='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s-6-5.4-6-10a6 6 0 1 1 12 0c0 4.6-6 10-6 10z"/><circle cx="12" cy="11" r="2.2"/></svg>';
  const svgCal='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>';
  const svgStad='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="12" cy="8" rx="9" ry="3.5"/><path d="M3 8v8c0 1.9 4 3.5 9 3.5s9-1.6 9-3.5V8"/><path d="M7 11.2v7.5M17 11.2v7.5"/></svg>';
  const svgSearch='<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="opacity:.62;flex:none"><circle cx="11" cy="11" r="7"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>';
  const svgGrid='<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><rect x="3" y="3" width="8" height="8" rx="1.5"/><rect x="13" y="3" width="8" height="8" rx="1.5"/><rect x="3" y="13" width="8" height="8" rx="1.5"/><rect x="13" y="13" width="8" height="8" rx="1.5"/></svg>';
  const svgList='<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><line x1="4" y1="6" x2="20" y2="6"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="18" x2="20" y2="18"/></svg>';

  let metaParts=[];
  // Look up club's current league rank from cached standings if available!
  let rankPill='';
  for(let [k,st] of dqdStandingsCache.entries()){
    if(!k.endsWith(':standings'))continue;
    let cid=k.split(':')[0];
    let lg=HUB_LEAGUES.find(l=>l.cid===cid);
    let hit=parseStandingsEntries(st).find(e=>e.id===String(d.id)||e.name===d.title);
    if(hit){rankPill='<span class="tm-rank-pill">'+(lg?esc(lg.name)+' ':'')+'第 '+hit.rank+' 名 · '+hit.pts+'分</span>';break}
  }
  if(rankPill)metaParts.push(rankPill);
  if(info.city)metaParts.push('<span class="tm-meta-it">'+svgPin+esc(info.city)+'</span>');
  if(info.founded)metaParts.push('<span class="tm-meta-it">'+svgCal+'成立于 '+esc(info.founded)+' 年</span>');
  if(info.stadium)metaParts.push('<span class="tm-meta-it">'+svgStad+esc(info.stadium)+(capFmt?(' · '+esc(capFmt)):'')+'</span>');

  // Derive last 5 completed matches form strip (胜/平/负)
  let recentPlayed=(d.schedule||[]).filter(m=>m.status==='Played').slice(-5);
  if(recentPlayed.length){
    let formDots=recentPlayed.map(m=>{
      let isHome=m.home===d.title, my=Number(isHome?m.homeScore:m.awayScore), opp=Number(isHome?m.awayScore:m.homeScore);
      let f=my>opp?'W':my<opp?'L':'D';
      return '<span class="tm-form-dot '+f+'" title="'+esc(m.home+' '+m.homeScore+'-'+m.awayScore+' '+m.away)+'">'+(f==='W'?'胜':f==='L'?'负':'平')+'</span>';
    }).join('');
    metaParts.push('<span class="tm-meta-it">近'+recentPlayed.length+'场<span class="tm-form-strip">'+formDots+'</span></span>');
  }

  let totalTrophies=d.totalTrophies||(d.honors||[]).reduce((s,h)=>s+(Number(h.times)||0),0);
  let heroHtml='<div class="tm-hero"><div class="tm-hero-in">'
    +'<button class="tm-back-btn" onclick="goHubBack()">← 返回</button>'
    +'<div class="tm-hero-row">'
    +(crest?'<img class="tm-crest" src="'+esc(crest)+'" alt="'+esc(d.title)+'" onerror="this.style.display=\'none\'">':'')
    +'<div class="tm-id"><div class="tm-name'+tx('')+'">'+esc(d.title)+'</div>'
    +(enName?'<div class="tm-en'+tx('tx-d1')+'">'+esc(enName)+'</div>':'')
    +(metaParts.length?'<div class="tm-meta'+tx('tx-d2')+'">'+metaParts.join('<span class="sep"></span>')+'</div>':'')
    +'</div>'
    +'<div class="tm-val-box'+tx('tx-d3')+'">'
    +(valFmt?'<div class="tm-kpi-col gold"><small>球队总身价</small><b>'+esc(valFmt)+'</b></div>':'')
    +(totalTrophies>0?'<div class="tm-kpi-col click" title="点击查看俱乐部荣誉陈列室" onclick="switchPaneWithFade(\'.tm-body-in\',()=>{dqdDetailSubTab=\'honors\';renderTeamDetailStage()})"><small>历史冠军</small><b>'+totalTrophies+'</b></div>':'')
    +'<div class="tm-kpi-col"><small>一线队</small><b>'+playerCount+'</b></div>'
    +'<button class="tm-fav-btn'+(isFav?' on':'')+'" onclick="toggleFavCurrentTeam()">'+(isFav?'★ 已关注':'☆ 关注球队')+'</button>'
    +'</div></div></div></div>';

  let tabsHtml='<div class="tm-tabs-bar"><div class="tm-tabs-in">'
    +'<button class="tt'+(dqdDetailSubTab==='squad'?' on':'')+'" onclick="switchPaneWithFade(\'.tm-body-in\',()=>{dqdDetailSubTab=\'squad\';renderTeamDetailStage()})">一线队阵容<span class="cnt">'+playerCount+'</span></button>'
    +'<button class="tt'+(dqdDetailSubTab==='honors'?' on':'')+'" onclick="switchPaneWithFade(\'.tm-body-in\',()=>{dqdDetailSubTab=\'honors\';renderTeamDetailStage()})">历史荣誉'+(totalTrophies?'<span class="cnt">'+totalTrophies+'</span>':'')+'</button>'
    +'<button class="tt'+(dqdDetailSubTab==='coaches'?' on':'')+'" onclick="switchPaneWithFade(\'.tm-body-in\',()=>{dqdDetailSubTab=\'coaches\';renderTeamDetailStage()})">教练与管理<span class="cnt">'+staffCount+'</span></button>'
    +'<button class="tt'+(dqdDetailSubTab==='schedule'?' on':'')+'" onclick="switchPaneWithFade(\'.tm-body-in\',()=>{dqdDetailSubTab=\'schedule\';renderTeamDetailStage()})">赛季赛程<span class="cnt">'+(d.schedule?.length||0)+'</span></button>'
    +'<button class="tt'+(dqdDetailSubTab==='news'?' on':'')+'" onclick="switchPaneWithFade(\'.tm-body-in\',()=>{dqdDetailSubTab=\'news\';renderTeamDetailStage()})">俱乐部资讯<span class="cnt">'+(d.news?.length||0)+'</span></button>'
    +'<span class="tm-season-lbl">'+esc(getCurrentSeasonStr())+' SEASON</span>'
    +'</div></div>';

  let bodyHtml='';
  if(dqdDetailSubTab==='squad'){
    let ctrlBar='<div class="tm-ctrl-bar">'
      +'<div class="tm-pos-pills">'
      +'<button class="'+(tmPosFilter==='all'?'on':'')+'" onclick="switchPaneWithFade(\'#tmSquadGrid\',()=>{tmPosFilter=\'all\';renderTeamDetailStage()})">全部</button>'
      +'<button class="'+(tmPosFilter==='att'?'on':'')+'" onclick="switchPaneWithFade(\'#tmSquadGrid\',()=>{tmPosFilter=\'att\';renderTeamDetailStage()})">前锋</button>'
      +'<button class="'+(tmPosFilter==='mid'?'on':'')+'" onclick="switchPaneWithFade(\'#tmSquadGrid\',()=>{tmPosFilter=\'mid\';renderTeamDetailStage()})">中场</button>'
      +'<button class="'+(tmPosFilter==='def'?'on':'')+'" onclick="switchPaneWithFade(\'#tmSquadGrid\',()=>{tmPosFilter=\'def\';renderTeamDetailStage()})">后卫</button>'
      +'<button class="'+(tmPosFilter==='gk'?'on':'')+'" onclick="switchPaneWithFade(\'#tmSquadGrid\',()=>{tmPosFilter=\'gk\';renderTeamDetailStage()})">门将</button>'
      +'</div>'
      +'<div class="tm-sort-pills">'
      +'<button class="'+(tmSortMode==='num'?'on':'')+'" onclick="switchPaneWithFade(\'#tmSquadGrid\',()=>{tmSortMode=\'num\';renderTeamDetailStage()})">按号码</button>'
      +'<button class="'+(tmSortMode==='val'?'on':'')+'" onclick="switchPaneWithFade(\'#tmSquadGrid\',()=>{tmSortMode=\'val\';renderTeamDetailStage()})">按身价 ↓</button>'
      +'<button class="'+(tmSortMode==='goals'?'on':'')+'" onclick="switchPaneWithFade(\'#tmSquadGrid\',()=>{tmSortMode=\'goals\';renderTeamDetailStage()})">按进球 ↓</button>'
      +'</div>'
      +'<div class="tm-search-box">'+svgSearch+'<input id="tmSqSearch" value="'+esc(tmSearchQ)+'" placeholder="搜索球员（姓名/号码）" oninput="tmSearchQ=this.value;updateTeamSquadBody()">'+(tmSearchQ?'<button style="padding:0 4px;font-size:12px;opacity:.7" onclick="tmSearchQ=\'\';renderTeamDetailStage()">✕</button>':'')+'</div>'
      +'<div class="tm-view-tog">'
      +'<button class="'+(tmViewMode==='grid'?'on':'')+'" onclick="switchPaneWithFade(\'#tmSquadGrid\',()=>{tmViewMode=\'grid\';renderTeamDetailStage()})" title="卡片视图">'+svgGrid+'</button>'
      +'<button class="'+(tmViewMode==='list'?'on':'')+'" onclick="switchPaneWithFade(\'#tmSquadGrid\',()=>{tmViewMode=\'list\';renderTeamDetailStage()})" title="列表视图">'+svgList+'</button>'
      +'</div></div>';
    bodyHtml=ctrlBar+'<div id="tmSquadGrid" class="col" style="gap:26px">'+buildTeamSquadMarkup(playerGroups,d.title,true)+'</div>';
  }else if(dqdDetailSubTab==='honors'){
    let honors=d.honors||[], goalsL=d.allTimeGoals||[], appsL=d.allTimeApps||[], coachesH=d.historyCoaches||[];
    let parts=[];
    if(honors.length){
      parts.push('<div><div class="tm-pos-hdr"><span class="bar" style="background:#fbbf24;box-shadow:0 0 10px rgba(251,191,36,.6)"></span><h3>🏆 俱乐部冠军陈列室</h3><span class="num" style="color:#fcd34d">'+totalTrophies+' 座</span></div>'
        +'<div class="tm-trophy-grid">'+honors.map((h,i)=>{
          let latest=h.seasons?.[0]||'';
          let yearsHtml=(h.seasons||[]).map((y,yi)=>'<span class="'+(yi===0?'first':'')+'">'+esc(String(y).replace(/^(\d{4})\/20(\d{2})$/,'$1/$2'))+'</span>').join('');
          return '<div class="tm-trophy-card card-in" style="--i:'+i+'">'
            +'<div class="tm-trophy-head">'
            +'<div class="tm-trophy-ico">'+(h.logo?'<img src="'+esc(h.logo)+'" loading="lazy" onerror="this.style.display=\'none\'">':'<span style="font-size:28px">🏆</span>')+'</div>'
            +'<div class="tm-trophy-title"><h4>'+esc(h.name)+'</h4>'+(latest?'<div class="latest">最近夺冠 · '+esc(latest)+'</div>':'')+'</div>'
            +'<div class="tm-trophy-cnt"><small>×</small>'+esc(h.times)+'</div>'
            +'</div>'
            +(yearsHtml?'<div class="tm-trophy-years">'+yearsHtml+'</div>':'')
            +'</div>';
        }).join('')+'</div></div>');
    }
    const renderLegendBox=(title,list)=>{
      if(!list.length)return '';
      return '<div class="tm-legend-box"><div class="tm-pos-hdr" style="margin-bottom:12px"><span class="bar"></span><h3>'+title+'</h3><span class="num">TOP '+Math.min(10,list.length)+'</span></div>'
        +'<div class="tm-legend-list">'+list.slice(0,10).map((it,idx)=>{
          let p=it.person||{}, pid=p.id?normDqdTeamId(p.id):'';
          let click=pid?'openDqdDetail(\'player\',\''+esc(pid)+'\',{name:\''+qEsc(p.name||'')+'\',enName:\''+qEsc(p.en_name||'')+'\',img:\''+esc(p.logo||'')+'\',sub:\''+qEsc(d.title)+'\'})':'';
          return '<div class="tm-legend-row" '+(click?('onclick="'+click+'"'):'style="cursor:default"')+'>'
            +'<span class="tm-legend-rk'+(idx<3?' top':'')+'">'+(it.rank||(idx+1))+'</span>'
            +(p.logo?'<img class="tm-legend-ava" src="'+esc(p.logo)+'" loading="lazy" onerror="this.style.display=\'none\'">':'')
            +'<div class="tm-legend-nm"><b>'+esc(p.name||'球员')+'</b><small>'+esc(p.en_name||p.position_text||'')+'</small></div>'
            +'<span class="tm-legend-val">'+esc(it.count||'')+'</span></div>';
        }).join('')+'</div></div>';
    };
    if(goalsL.length||appsL.length){
      parts.push('<div class="tm-legends-grid">'+renderLegendBox('⚽ 队史射手榜',goalsL)+renderLegendBox('🏅 队史出场榜',appsL)+'</div>');
    }
    if(coachesH.length){
      parts.push('<div><div class="tm-pos-hdr"><span class="bar"></span><h3>📋 队史历任主帅</h3><span class="num">'+String(coachesH.length).padStart(2,'0')+'</span></div>'
        +'<div class="tm-coach-hist-grid">'+coachesH.slice(0,12).map((c,i)=>{
          let p=c.person||{};
          let span=(c.start_date||'')+' – '+(c.end_date||'至今');
          let rec=(c.win||0)+'胜 '+(c.draw||0)+'平 '+(c.loss||0)+'负';
          return '<div class="tm-coach-hist-card card-in" style="--i:'+i+'">'
            +(p.logo?'<img class="tm-legend-ava" src="'+esc(p.logo)+'" loading="lazy" onerror="this.style.display=\'none\'">':'')
            +'<div class="tm-legend-nm"><b>'+esc(p.name||'主教练')+'</b><small>'+esc(span)+(c.time?(' · '+esc(c.time)):'')+'</small><small style="color:#a7f3d0">'+esc(rec)+'</small></div>'
            +(c.win_rate?'<div class="wr"><b>'+esc(c.win_rate)+'%</b><small>胜率</small></div>':'')
            +'</div>';
        }).join('')+'</div></div>');
    }
    bodyHtml=parts.length?parts.join(''):'<div class="blank"><h3>暂无该俱乐部的历史荣誉记录</h3></div>';
  }else if(dqdDetailSubTab==='coaches'){
    let sIdx=0;
    bodyHtml=staffGroups.length
      ?staffGroups.filter(g=>g.data?.length).map(g=>'<div><div class="tm-pos-hdr"><span class="bar"></span><h3>'+esc(g.title||'教练组')+'</h3><span class="num">'+String(g.data.length).padStart(2,'0')+'</span></div>'
        +'<div class="tm-card-grid">'+g.data.map(p=>'<div class="tm-pcard card-in" style="cursor:default;--i:'+(sIdx++)+'">'
          +'<div class="tm-pcard-head">'
          +'<div class="tm-pcard-ava">'+(p.person_logo?'<img src="'+esc(p.person_logo)+'" loading="lazy" onerror="this.style.display=\'none\'">':'')+'</div>'
          +'<div class="tm-pcard-main">'
          +'<div class="tm-pcard-nm-row"><span class="tm-pcard-cn">'+esc(p.person_name||'')+'</span>'+(p.nationality_logo?'<img class="tm-pcard-flag" src="'+esc(p.nationality_logo)+'" title="'+esc(p.nationality_name||'')+'" onerror="this.style.display=\'none\'">':'')+'</div>'
          +'<div class="tm-pcard-sub">'+(p.person_en_name?'<span class="tm-pcard-en">'+esc(p.person_en_name)+'</span>':'')+(p.age?'<span class="tm-pcard-age">'+esc(p.age)+'</span>':'')+'</div>'
          +'</div></div>'
          +'<div class="tm-pcard-foot"><span class="pill ok" style="font-size:11.5px">'+esc(p.type||g.title||'团队成员')+'</span><span class="muted" style="font-size:12px">'+esc(p.nationality_name||d.title)+'</span></div>'
          +'</div>').join('')+'</div></div>').join('')
      :'<div class="blank"><h3>暂无教练组与管理层数据</h3></div>';
  }else if(dqdDetailSubTab==='schedule'){
    let allSch=d.schedule||[];
    let upCnt=allSch.filter(m=>m.status!=='Played').length, dnCnt=allSch.filter(m=>m.status==='Played').length;
    let sch=tmSchFilter==='upcoming'?allSch.filter(m=>m.status!=='Played'):tmSchFilter==='played'?allSch.filter(m=>m.status==='Played'):allSch;
    let schFilterBar='<div class="tm-ctrl-bar"><div class="tm-pos-pills">'
      +'<button class="'+(tmSchFilter==='all'?'on':'')+'" onclick="switchPaneWithFade(\'.tm-body-in\',()=>{tmSchFilter=\'all\';renderTeamDetailStage()})">全部 ('+allSch.length+')</button>'
      +'<button class="'+(tmSchFilter==='upcoming'?'on':'')+'" onclick="switchPaneWithFade(\'.tm-body-in\',()=>{tmSchFilter=\'upcoming\';renderTeamDetailStage()})">未开赛 ('+upCnt+')</button>'
      +'<button class="'+(tmSchFilter==='played'?'on':'')+'" onclick="switchPaneWithFade(\'.tm-body-in\',()=>{tmSchFilter=\'played\';renderTeamDetailStage()})">已完场 ('+dnCnt+')</button>'
      +'</div></div>';
    bodyHtml=schFilterBar+(sch.length?'<div class="col" style="gap:8px">'+sch.map((m,i)=>{
      let played=m.status==='Played', sc=played?(m.homeScore+' - '+m.awayScore):'VS', form='';
      if(played){let isHome=m.home===d.title,my=Number(isHome?m.homeScore:m.awayScore),opp=Number(isHome?m.awayScore:m.homeScore),f=my>opp?'W':my<opp?'L':'D';form='<span class="form-badge '+f+'">'+(f==='W'?'胜':f==='L'?'负':'平')+'</span>'}
      return '<div class="dqd-match-row card-in" style="--i:'+i+'" onclick="openDqdDetail(\'match\',\''+esc(m.id)+'\',{name:\''+qEsc(m.home+' vs '+m.away)+'\'})"><div class="muted" style="font-size:12px"><div>'+esc(m.competition||'')+'</div><div>'+esc((m.startTime||'').slice(0,16))+'</div></div><div class="team-inline" style="justify-content:flex-end"><span>'+esc(m.home)+'</span><img src="'+esc(m.homeLogo||'')+'" onerror="this.style.display=\'none\'"></div><div style="text-align:center;font-family:var(--font-num);font-style:italic;font-weight:800;font-size:20px;color:#fff">'+esc(sc)+'</div><div class="team-inline"><img src="'+esc(m.awayLogo||'')+'" onerror="this.style.display=\'none\'"><span>'+esc(m.away)+'</span></div><div style="text-align:right">'+(form||'<span class="pill info">未开赛</span>')+'</div></div>';
    }).join('')+'</div>':'<div class="blank"><h3>当前筛选下暂无赛程记录</h3></div>');
  }else{
    let nlist=d.news||[];
    bodyHtml=nlist.length?'<div class="news-grid">'+nlist.map((n,i)=>renderNewsCardHtml({id:n.id,title:n.title,thumb:n.img,display_time:n.time,comments_total:n.comments},i)).join('')+'</div>':'<div class="blank"><h3>暂无俱乐部资讯</h3></div>';
  }

  MatchView.stage(el,d.id,heroHtml,tabsHtml+'<div class="tm-scroll"><div class="tm-body-in pane-enter">'+bodyHtml+'</div></div>');
}

// ================================================================
// Main Hub Workspace Dispatcher
// ================================================================
function renderDqdWorkspace(){
  let isHomeStage=(appMode==='hub'&&dqdTab==='home');
  let isSchStage=(appMode==='hub'&&dqdTab==='matches');
  let isDirStage=(appMode==='hub'&&dqdTab==='directory');
  let isMatchStage=(appMode==='hub'&&dqdTab==='detail'&&dqdDetailData?.kind==='match');
  let isPlayerStage=(appMode==='hub'&&dqdTab==='detail'&&dqdDetailData?.kind==='player');
  let isTeamStage=(appMode==='hub'&&dqdTab==='detail'&&dqdDetailData?.kind==='team');
  let isCr7Stage=(appMode==='hub'&&dqdTab==='cr7');
  let isUtdStage=(appMode==='hub'&&dqdTab==='utd');
  let isMemeUniStage=(appMode==='hub'&&['spurs','chelsea'].includes(dqdTab));
  let isGameStage=(appMode==='hub'&&dqdTab==='game');
  let isImmersiveSheet=(appMode==='hub'&&(['news','fav','search'].includes(dqdTab)||(dqdTab==='detail'&&dqdDetailData?.kind==='article')));
  let hideDock=(appMode==='hub'&&['news','game','fav','search','detail','cr7','utd','spurs','chelsea'].includes(dqdTab));
  document.body.classList.toggle('sch-open',isSchStage);
  document.body.classList.toggle('dir-open',isDirStage);
  document.body.classList.toggle('match-open',isMatchStage);
  document.body.classList.toggle('player-open',isPlayerStage);
  document.body.classList.toggle('team-open',isTeamStage);
  document.body.classList.toggle('cr7-open',isCr7Stage);
  document.body.classList.toggle('utd-open',isUtdStage);
  document.body.classList.toggle('game-open',isGameStage||isMemeUniStage);
  if(!isCr7Stage&&typeof destroyCr7Effects==='function')destroyCr7Effects();
  if(!isUtdStage&&typeof destroyUtdEffects==='function')destroyUtdEffects();
  if(!isMemeUniStage&&typeof KymStudio!=='undefined')KymStudio.stopMemeTimers();
  if(typeof KymStudio!=='undefined')KymStudio.syncAmbientForTab(appMode==='hub'?dqdTab:'');
  document.body.classList.toggle('sheet-immersive',isImmersiveSheet);
  document.body.classList.toggle('dock-hidden',hideDock);
  document.body.classList.toggle('panel-open',appMode==='hub'&&!isHomeStage&&!isSchStage&&!isDirStage&&!isMatchStage&&!isPlayerStage&&!isTeamStage&&!isCr7Stage&&!isUtdStage&&!isMemeUniStage&&!isGameStage&&!isImmersiveSheet);

  if(appMode==='hub'){
    if(!isTeamStage)document.documentElement.style.removeProperty('--tm-tint');
    if(!isPlayerStage)plLastAnimId='';
    if(!isTeamStage)tmLastAnimId='';
    if(!isMatchStage)mdLastAnimId='';
    $('#mcStage').style.display=isHomeStage?'flex':'none';
    $('#schStage').style.display=isSchStage?'grid':'none';
    $('#dirStage').style.display=isDirStage?'grid':'none';
    $('#matchStage').style.display=isMatchStage?'flex':'none';
    $('#playerStage').style.display=isPlayerStage?'grid':'none';
    $('#teamStage').style.display=isTeamStage?'flex':'none';
    if($('#cr7Stage'))$('#cr7Stage').style.display=isCr7Stage?'flex':'none';
    if($('#utdStage'))$('#utdStage').style.display=isUtdStage?'flex':'none';
    if($('#memeUniStage'))$('#memeUniStage').style.display=isMemeUniStage?'block':'none';
    if($('#gameStage'))$('#gameStage').style.display=isGameStage?'flex':'none';
    let isSheetStage=(!isHomeStage&&!isSchStage&&!isDirStage&&!isMatchStage&&!isPlayerStage&&!isTeamStage&&!isCr7Stage&&!isUtdStage&&!isMemeUniStage&&!isGameStage);
    $('#hubSheet').style.display=isSheetStage?'flex':'none';
    let sceneKey=getCurrentSceneKey();
    if(isMemeUniStage){
      forceHideGameNow();
      if(typeof KymStudio!=='undefined')KymStudio.renderMemeUniStage(dqdTab);
      triggerStageEnter($('#memeUniStage'),sceneKey);
      return;
    }
    if(isGameStage){
      forceHideGameNow();
      renderLocalGameStage();
      triggerStageEnter($('#gameStage'),sceneKey);
      return;
    }
    if(isHomeStage){
      forceHideGameNow();
      renderMatchCenterStage();
      triggerStageEnter($('#mcStage'),sceneKey);
      return;
    }
    if(isSchStage){
      forceHideGameNow();
      renderScheduleStage();
      triggerStageEnter($('#schStage'),sceneKey);
      return;
    }
    if(isDirStage){
      forceHideGameNow();
      renderDirStage();
      triggerStageEnter($('#dirStage'),sceneKey);
      return;
    }
    if(isMatchStage){
      forceHideGameNow();
      renderMatchDetailStage();
      triggerStageEnter($('#matchStage'),sceneKey);
      return;
    }
    if(isPlayerStage){
      forceHideGameNow();
      renderPlayerProfileStage();
      triggerStageEnter($('#playerStage'),sceneKey);
      return;
    }
    if(isTeamStage){
      forceHideGameNow();
      renderTeamDetailStage();
      triggerStageEnter($('#teamStage'),sceneKey);
      return;
    }
    if(isCr7Stage){
      forceHideGameNow();
      renderCr7Stage();
      triggerStageEnter($('#cr7Stage'),sceneKey);
      return;
    }
    if(isUtdStage){
      forceHideGameNow();
      renderUtdStage();
      triggerStageEnter($('#utdStage'),sceneKey);
      return;
    }
    triggerStageEnter($('#hubSheet'),sceneKey);
  }

  if(appMode==='betting'&&(dqdTab==='home'||dqdTab==='game'||(dqdTab==='detail'&&!dqdDetailData))){
    dqdTab='matches';
    if(!dqdMatchesData&&!dqdBusy)loadDqdMatches();
  }
  let barTitle=dqdTab==='matches'?'📅 赛事赛程':dqdTab==='news'?'📰 足球新闻中心':dqdTab==='directory'?'🏆 联赛 / 球队与球员':dqdTab==='game'?'🎮 足一把 · 足球猜球员':dqdTab==='fav'?'⭐ 我的关注赛事':dqdTab==='search'?'🔍 全局检索':'📄 资料详情';
  let betSubNav=appMode==='betting'
    ?('<div class="seg" style="margin-left:8px">'
      +'<button class="'+(dqdTab==='matches'?'on':'')+'" onclick="dqdTab=\'matches\';if(!dqdMatchesData)loadDqdMatches();render()">赛程</button>'
      +'<button class="'+(dqdTab==='directory'?'on':'')+'" onclick="dqdTab=\'directory\';loadDqdLeague(dqdLeagueCid,dqdLeagueTab)">联赛</button>'
      +'<button class="'+(dqdTab==='news'?'on':'')+'" onclick="dqdTab=\'news\';loadDqdNews(dqdNewsTab)">资讯</button>'
      +'</div>')
    :'';
  let barRight='';
  if(dqdTab==='matches'){
    barRight='<button class="btn-ghost" style="padding:4px 9px;font-size:12px" onclick="loadDqdMatches(shiftDate(dqdDate,-1))">‹ 前一天</button>'
      +'<input type="date" value="'+esc(dqdDate)+'" onchange="loadDqdMatches(this.value)" style="padding:4px 8px;font-size:12px">'
      +'<button class="btn-ghost" style="padding:4px 9px;font-size:12px" onclick="loadDqdMatches(todayStr())">今天</button>'
      +'<button class="btn-ghost" style="padding:4px 9px;font-size:12px" onclick="loadDqdMatches(shiftDate(dqdDate,1))">后一天 ›</button>'
      +'<button class="btn" style="padding:5px 11px;font-size:12px" onclick="loadDqdMatches(dqdDate)">↻ 刷新</button>';
  }else if(dqdTab==='news'){
    barRight='<button class="btn" style="padding:5px 11px;font-size:12px" onclick="dqdNewsCache.delete(dqdNewsTab);loadDqdNews(dqdNewsTab)">↻ 刷新资讯</button>';
  }else if(dqdTab==='directory'){
    barRight='<button class="btn-ghost" style="padding:5px 11px;font-size:12px" onclick="dqdLeagueCache.delete(dqdLeagueCid+\':\'+(dqdLeagueTab===\'clubs\'?\'standings\':dqdLeagueTab));loadDqdLeague(dqdLeagueCid,dqdLeagueTab)">↻ 刷新榜单</button>';
  }else if(dqdTab==='game'){
    barRight='<div class="seg">'
      +'<button class="'+(dqdGameUrl.includes('zuyiba')?'on':'')+'" onclick="switchGameUrl(\'https://zuyiba.pages.dev/\')">⚽ 足一把</button>'
      +'<button class="'+(dqdGameUrl.includes('playerclubs')?'on':'')+'" onclick="switchGameUrl(\'https://playerclubs.pages.dev/\')">🔄 看转会猜球员</button>'
      +'<button class="'+(dqdGameUrl.includes('career-sim')?'on':'')+'" onclick="switchGameUrl(\'https://career-sim.pages.dev/\')">🏆 生涯模拟</button>'
      +'</div>'
      +'<button class="btn-ghost" style="padding:5px 10px;font-size:12px" onclick="reloadGameView()">↻ 刷新</button>'
      +'<button class="btn-ghost" style="padding:5px 10px;font-size:12px" onclick="openGamePopout()">🗗 独立窗口</button>'
      +'<button class="btn-ghost" style="padding:5px 10px;font-size:12px;color:#fb7185" onclick="closeGameView()">✕ 退出小游戏</button>';
  }else if(dqdTab==='detail'){
    barRight='<button class="btn-ghost" style="padding:5px 11px;font-size:12px" onclick="goHubBack()">← 返回上一页</button>';
  }

  let curLg=dqdTab==='directory'?HUB_LEAGUES.find(l=>l.cid===dqdLeagueCid):null;
  put(targetBar(),'<span class="ws-title">'+(curLg?leagueIconHtml(curLg,22)+esc(curLg.full):barTitle)+'</span>'+betSubNav+'<span class="sp"></span>'+barRight);

  if(dqdBusy){
    forceHideGameNow();
    put(targetBody(),'<div class="hub-wrap"><div class="skeleton" style="height:90px"></div><div class="match-cards"><div class="skeleton" style="height:110px"></div><div class="skeleton" style="height:110px"></div><div class="skeleton" style="height:110px"></div></div></div>');
    return;
  }

  if(dqdTab==='game'){
    put(targetBody(),'<div class="blank" style="padding-top:16vh"><h3>🎮 正在载入「足一把」足球猜球员小游戏…</h3>支持每日挑战、无限模式、联网对战与天梯榜；切换其他板块时会自动隐藏并保留进度。<div style="margin-top:14px"><button class="btn-ghost" onclick="openGamePopout()">如长时间未显示，点此在独立窗口打开</button></div></div>');
    syncGameOverlay();
    return;
  }

  forceHideGameNow();
  if(dqdTab==='matches'){renderHubMatches();return}
  if(dqdTab==='news'){renderHubNews();return}
  if(dqdTab==='directory'){renderHubDirectory();return}
  if(dqdTab==='fav'){renderHubFav();return}
  if(dqdTab==='search'){renderHubSearch();return}
  renderHubDetail();
}

// ---------------------------------------------------------------- View: 赛事赛程
function renderHubMatches(){
  if(!dqdMatchesData||dqdMatchesData.error){
    put(targetBody(),'<div class="blank"><h3>'+esc(dqdMatchesData?.error||'赛程加载失败')+'</h3><div class="row" style="justify-content:center;gap:10px;margin-top:14px"><button class="btn" onclick="loadDqdMatches(dqdDate)">↻ 重新加载</button><button class="btn-ghost" onclick="openNetworkDiagnostics()">🩺 网络诊断</button></div></div>');
    return;
  }
  let allFb=(dqdMatchesData.list||[]).filter(isFootballMatch);
  let marqueeList=allFb.filter(isMarqueeMatch);
  let liveList=allFb.filter(m=>m.status==='Playing');
  let fixtureList=allFb.filter(m=>m.status!=='Playing'&&m.status!=='Played');
  let doneList=allFb.filter(m=>m.status==='Played');
  let list=dqdMatchFilter==='marquee'?marqueeList:dqdMatchFilter==='live'?liveList:dqdMatchFilter==='fixture'?fixtureList:dqdMatchFilter==='done'?doneList:allFb;

  let html='<div class="hub-wrap ws-anim">'
    +'<div class="row" style="flex-wrap:wrap"><div class="seg">'
    +'<button class="'+(dqdMatchFilter==='marquee'?'on':'')+'" onclick="dqdMatchFilter=\'marquee\';render()">🔥 重点豪门 ('+marqueeList.length+')</button>'
    +'<button class="'+(dqdMatchFilter==='all'?'on':'')+'" onclick="dqdMatchFilter=\'all\';render()">全部足球 ('+allFb.length+')</button>'
    +'<button class="'+(dqdMatchFilter==='live'?'on':'')+'" onclick="dqdMatchFilter=\'live\';render()">进行中 ('+liveList.length+')</button>'
    +'<button class="'+(dqdMatchFilter==='fixture'?'on':'')+'" onclick="dqdMatchFilter=\'fixture\';render()">未开赛 ('+fixtureList.length+')</button>'
    +'<button class="'+(dqdMatchFilter==='done'?'on':'')+'" onclick="dqdMatchFilter=\'done\';render()">已完场 ('+doneList.length+')</button>'
    +'</div><span class="sp"></span>'
    +(dqdMatchFilter==='marquee'?'<span class="pill gold">流量豪门筛选：西甲仅皇马/巴萨/马竞 · 英超Big6 · 意德法豪门</span>':'<span class="muted">点击比赛看阵型与详情 · 点击队名看俱乐部阵容</span>')
    +'</div>';

  if(!list.length){
    html+='<div class="blank"><h3>'+esc(dqdDate)+' 在当前筛选下暂无比赛</h3>'
      +(dqdMatchFilter==='marquee'?'当天没有重点豪门赛事，可查看全部足球赛或切换日期。<div class="row" style="justify-content:center;margin-top:14px"><button class="btn" onclick="dqdMatchFilter=\'all\';render()">查看当日全部足球 ('+allFb.length+'场)</button><button class="btn-ghost" onclick="loadDqdMatches(shiftDate(dqdDate,1))">看明天 ›</button></div>':'可点击顶部日期切换查看其他比赛日。')
      +'</div></div>';
    put(targetBody(),html);return;
  }

  let byComp=new Map();
  for(let m of list.slice(0,120)){let c=m.competition_name||'其他赛事';if(!byComp.has(c))byComp.set(c,[]);byComp.get(c).push(m)}
  for(let [comp,items] of byComp.entries()){
    let lg=findLeagueByComp(comp);
    html+='<div class="col" style="gap:10px"><div class="lg-group-hdr">'+leagueIconHtml(lg,22)+'<span>'+esc(comp)+'</span><span class="pill">'+items.length+' 场</span></div>'
      +'<div class="match-cards">'+items.map(m=>renderMatchCardHtml(m,isMarqueeMatch(m))).join('')+'</div></div>';
  }
  html+='</div>';
  put(targetBody(),html);
}

// ---------------------------------------------------------------- View: 关注赛事、球队与球星
function batchRemindFavMatches(){
  let allFb=(dqdMatchesData?.list||[]).filter(isFootballMatch);
  let added=0;
  for(let m of allFb){
    let aId=normDqdTeamId(m.team_A_id), bId=normDqdTeamId(m.team_B_id);
    if((hubFavTeams.has(aId)||hubFavTeams.has(bId))&&m.status!=='Played'&&!hubFavMatches.has(String(m.match_id))){
      hubFavMatches.set(String(m.match_id),m);
      added++;
    }
  }
  saveHubFavs();
  renderHubFav();
  if(typeof showToast==='function')showToast('关注主队提醒同步',added?('已将 '+added+' 场主队未开赛加入 5 分钟开球提醒'):'当前所有主队近期赛程已在提醒列表中','🔔');
}

function renderHubFav(){
  let mList=[...hubFavMatches.values()], pList=[...hubFavPlayers.values()], tList=[...hubFavTeams.values()];
  // Auto-aggregate upcoming/live fixtures of favorited clubs from loaded schedule!
  let allWeek=(typeof ClubDays!=='undefined'?ClubDays.week():(dqdMatchesData?.list||[])).filter(isFootballMatch);
  let teamFixtures=tList.length?allWeek.filter(m=>hubFavTeams.has(normDqdTeamId(m.team_A_id))||hubFavTeams.has(normDqdTeamId(m.team_B_id))):[];
  if(!mList.length&&!pList.length&&!tList.length){
    put(targetBody(),'<div class="hub-wrap"><div class="blank"><h3>暂无关注的比赛、球队与球星</h3>在「比赛中心」「俱乐部」或「球员档案」中点击 ☆ 按钮即可建立你的专属主队看板。<div class="row" style="justify-content:center;gap:10px;margin-top:16px"><button class="btn" onclick="openHubTab(\'home\')">去比赛中心看看</button><button class="btn-ghost" onclick="KymStudio?.openMultiWall()">📺 打开欧冠多屏监控墙</button></div></div></div>');
    return;
  }
  let html='<div class="hub-wrap ws-anim">';
  // Top Personal Command Banner
  html+='<div class="glass-panel" style="padding:14px 18px;display:flex;align-items:center;flex-wrap:wrap;gap:12px;margin-bottom:16px">'
    +'<div><div style="font-size:17px;font-weight:800;color:#fff">⭐ 我的私人看球看板</div>'
    +'<div class="muted" style="font-size:12px;margin-top:2px">已关注 <b>'+tList.length+'</b> 支球队 · <b>'+pList.length+'</b> 名球星 · <b>'+mList.length+'</b> 场焦点提醒 · 主队近期赛程 <b>'+teamFixtures.length+'</b> 场</div></div>'
    +'<span class="sp"></span>'
    +(teamFixtures.length?'<button type="button" class="btn" style="padding:6px 12px;font-size:12px" onclick="batchRemindFavMatches()">🔔 一键同步主队开球提醒</button>':'')
    +(pList.length>=2?'<button type="button" class="btn-ghost" style="padding:6px 12px;font-size:12px" onclick="KymStudio?.quickCompareFavPlayers()">⚔ 关注球星一键全景 PK</button>':'')
    +'<button type="button" class="btn-ghost" style="padding:6px 12px;font-size:12px" onclick="KymStudio?.openPersonalProfile()">🏆 我的年度看球档案</button>'
    +'</div>';

  if(teamFixtures.length){
    html+='<div class="sec-head"><span class="bar"></span><h3>🔥 我关注球队的近期赛程 ('+teamFixtures.length+')</h3><span class="muted">支持一键开迷你窗置顶盯球</span></div><div class="match-cards">'+teamFixtures.slice(0,12).map(m=>{
      let ko=getMatchKickoffMs(m), diff=ko-Date.now();
      let cd=(m.status==='Playing')?'<span class="pill ok">⚡ 正在进行</span>':(m.status!=='Played'&&Number.isFinite(diff)&&diff>0)?('<span class="pill gold">⏱ '+(diff<3600000?(Math.max(1,Math.ceil(diff/60000))+' 分钟后开球'):(Math.ceil(diff/3600000)+' 小时后开球'))+'</span>'):'<span class="pill">已完场</span>';
      let sc=(m.status==='Playing'||m.status==='Played')?(m.fs_A+' - '+m.fs_B):'VS';
      return '<div class="col" style="gap:6px">'+renderMatchCardHtml(m,true)+'<div class="row" style="padding:0 4px">'+cd+'<span class="sp"></span><button type="button" class="btn-ghost" style="padding:3px 9px;font-size:11px" onclick="DqdPro.launchMiniPip({mid:\''+esc(m.match_id)+'\',home:\''+qEsc(m.team_A_name)+'\',away:\''+qEsc(m.team_B_name)+'\',score:\''+qEsc(sc)+'\',stage:\''+qEsc(m.status==='Playing'?(m.minute?m.minute+'\'':'进行中'):'未开赛')+'\',league:\''+qEsc(m.competition_name||'')+'\',hlogo:\''+qEsc(m.team_A_logo||'')+'\',alogo:\''+qEsc(m.team_B_logo||'')+'\'})">🗗 迷你窗</button></div></div>';
    }).join('')+'</div>';
  }
  if(tList.length){
    html+='<div class="sec-head"><span class="bar"></span><h3>⭐ 我关注的球队 ('+tList.length+')</h3></div><div class="club-grid">'+tList.map(t=>'<div class="club-card" onclick="openDqdDetail(\'team\',\''+esc(t.id)+'\',{name:\''+qEsc(t.name)+'\',img:\''+esc(t.img||'')+'\',sub:\''+qEsc(t.sub||'')+'\'})">'+(t.img?'<img src="'+esc(t.img)+'" onerror="this.style.display=\'none\'">':'')+'<div style="min-width:0"><div style="font-size:15px;font-weight:700;color:#fff">'+esc(t.name)+'</div><div class="muted" style="font-size:11.5px;margin-top:2px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">'+esc(t.sub||'')+'</div>'+(t.val?'<div class="pts" style="margin-top:3px">'+esc(t.val)+'</div>':'')+'</div></div>').join('')+'</div>';
  }
  if(pList.length){
    html+='<div class="sec-head"><span class="bar"></span><h3>⭐ 我关注的球星 ('+pList.length+')</h3></div><div class="player-grid">'+pList.map((p,i)=>'<div class="player-card card-in" style="--i:'+i+'" onclick="openDqdDetail(\'player\',\''+esc(p.id)+'\',{name:\''+qEsc(p.name)+'\',img:\''+esc(p.img||'')+'\',sub:\''+qEsc(p.sub||'')+'\'})"><img class="avatar" style="background:#e2e8f0" src="'+esc(p.img||'')+'" onerror="this.style.display=\'none\'"><div style="min-width:0;flex:1"><div class="row" style="gap:6px;flex-wrap:wrap"><b style="color:#fff;font-size:15px">'+esc(p.name)+'</b>'+(p.ovr?'<span class="pill ok">OVR '+esc(p.ovr)+'</span>':'')+(p.val?'<span class="pill gold">'+esc(p.val)+'</span>':'')+'</div><div class="muted" style="margin-top:4px">'+esc(p.sub||'')+'</div></div></div>').join('')+'</div>';
  }
  if(mList.length){
    html+='<div class="sec-head"><span class="bar"></span><h3>🔔 我关注的比赛与开赛提醒 ('+mList.length+')</h3><span class="muted">未开赛比赛将在开球前 5 分钟自动浮窗提醒</span></div><div class="match-cards">'+mList.map(m=>{
      let ko=getMatchKickoffMs(m), diff=ko-Date.now();
      let remTag=(m.status!=='Played'&&m.status!=='Playing'&&Number.isFinite(diff)&&diff>0)
        ?('<div style="margin-top:-6px;padding:0 4px 2px;font-size:11.5px;color:#fcd34d">🔔 '+(diff<3600000?('距开赛 '+Math.max(1,Math.ceil(diff/60000))+' 分钟'):('开球前 5 分钟自动提醒'))+'</div>')
        :'';
      return '<div class="col" style="gap:6px">'+renderMatchCardHtml(m,isMarqueeMatch(m))+remTag+'</div>';
    }).join('')+'</div>';
  }
  put(targetBody(),html+'</div>');
}

// ---------------------------------------------------------------- View: 足球新闻中心
function renderHubNews(){
  let chanBar='<div class="league-pills">'+NEWS_CHANNELS.map(c=>{
    let lg=c.cid?HUB_LEAGUES.find(l=>l.cid===c.cid):null;
    return '<button class="btn-ghost '+(dqdNewsTab===c.id?'on':'')+'" onclick="switchPaneWithFade(\'#newsBodyPane\',()=>loadDqdNews(\''+c.id+'\'))">'+(lg?leagueIconHtml(lg,18):'')+esc(c.name)+'</button>';
  }).join('')+'</div>';
  if(dqdNewsTab==='video'&&typeof DqdPro!=='undefined'){
    put(targetBody(),'<div class="hub-wrap">'+chanBar+'<div id="newsBodyPane" class="col pane-enter" style="gap:14px">'+DqdPro.renderVideoChannelHtml()+'</div></div>');
    return;
  }
  if(!dqdNewsData||dqdNewsData.error){
    put(targetBody(),'<div class="hub-wrap">'+chanBar+'<div class="blank"><h3>'+(dqdNewsData?.error||'新闻加载失败')+'</h3><button class="btn" style="margin-top:10px" onclick="loadDqdNews(dqdNewsTab)">重试</button></div></div>');
    return;
  }
  let articles=dqdNewsData.articles||[];
  if(!articles.length){put(targetBody(),'<div class="hub-wrap">'+chanBar+'<div class="blank"><h3>该频道暂无新闻</h3></div></div>');return}
  let lead=articles[0], rest=articles.slice(1);
  let leadImg=lead.thumb||lead.litpic||'', leadTime=lead.display_time||lead.published_at||'';
  let html='<div class="hub-wrap">'+chanBar
    +'<div id="newsBodyPane" class="col pane-enter" style="gap:18px">'
    +'<div class="news-hero" onclick="openDqdArticle(\''+esc(lead.id)+'\',{title:\''+qEsc(lead.title||'')+'\',time:\''+qEsc(leadTime)+'\'})">'
    +(leadImg?'<img class="news-hero-img" src="'+esc(leadImg)+'" referrerpolicy="no-referrer">':'<div class="news-hero-img"></div>')
    +'<div class="news-hero-body"><div class="row tx-in"><span class="pill ok">焦点头条</span><span class="muted">'+esc(leadTime)+'</span>'+(lead.comments_total!==undefined?'<span class="pill">💬 '+esc(lead.comments_total)+' 评论</span>':'')+'</div>'
    +'<h2 class="tx-in tx-d1">'+esc(stripHtml(lead.title||''))+'</h2>'
    +'<div class="muted tx-in tx-d2">'+(esc(stripHtml(lead.description||lead.b_description||'点击阅读完整图文报道…')))+'</div>'
    +'<div class="tx-in tx-d3"><span class="btn" style="padding:6px 14px;font-size:12.5px">阅读全文 ›</span></div></div></div>'
    +'<div class="news-grid">'+rest.map((a,i)=>renderNewsCardHtml(a,i)).join('')+'</div>';
  if(dqdNewsData.next)html+='<div style="text-align:center;padding:8px 0"><button class="btn-ghost" '+(dqdNewsLoadingMore?'disabled':'')+' onclick="loadDqdNews(dqdNewsTab,true)">'+(dqdNewsLoadingMore?'正在加载更多…':'加载更多新闻 ↓')+'</button></div>';
  html+='</div></div>';
  put(targetBody(),html);
}

// ---------------------------------------------------------------- View: 联赛 / 积分榜 / 球队与球员 (带官方联赛标)
function renderHubDirectory(){
  let curLg=HUB_LEAGUES.find(l=>l.cid===dqdLeagueCid)||HUB_LEAGUES[0];
  let lgBar='<div class="league-pills">'+HUB_LEAGUES.map(l=>'<button class="btn-ghost '+(l.cid===dqdLeagueCid?'on':'')+'" onclick="openLeagueDirectory(\''+l.cid+'\')">'+leagueIconHtml(l,20)+esc(l.name)+'</button>').join('')+'</div>';
  let subBar='<div class="row" style="flex-wrap:wrap"><div class="seg">'
    +'<button class="'+(dqdLeagueTab==='clubs'?'on':'')+'" onclick="loadDqdLeague(dqdLeagueCid,\'clubs\')">🏟 联赛球队墙</button>'
    +'<button class="'+(dqdLeagueTab==='standings'?'on':'')+'" onclick="loadDqdLeague(dqdLeagueCid,\'standings\')">📊 积分榜</button>'
    +'<button class="'+(dqdLeagueTab==='person'?'on':'')+'" onclick="loadDqdLeague(dqdLeagueCid,\'person\')">⚽ 射手 / 球星榜</button>'
    +'<button class="'+(dqdLeagueTab==='team'?'on':'')+'" onclick="loadDqdLeague(dqdLeagueCid,\'team\')">📈 球队数据榜</button>'
    +'<button class="'+(dqdLeagueTab==='schedule'?'on':'')+'" onclick="loadDqdLeague(dqdLeagueCid,\'schedule\')">📅 联赛赛程</button>'
    +'</div><span class="sp"></span>'
    +'<button class="btn-ghost" style="padding:5px 11px;font-size:12px" onclick="loadDqdNews(\''+(curLg.newsTab||'1')+'\')">📰 '+esc(curLg.name)+'新闻</button>'
    +'</div>';

  if(!dqdLeagueData||dqdLeagueData.error){
    put(targetBody(),'<div class="hub-wrap">'+lgBar+subBar+'<div class="blank"><h3>'+(dqdLeagueData?.error||'正在准备 '+esc(curLg.name)+' 数据…')+'</h3></div></div>');
    return;
  }

  let html='<div class="hub-wrap ws-anim">'+lgBar+subBar;

  if(dqdLeagueTab==='clubs'){
    let rows=dqdLeagueData.rows||[];
    if(!rows.length){put(targetBody(),html+'<div class="blank"><h3>暂未获取到球队列表</h3></div></div>');return}
    html+='<div class="sec-head">'+leagueIconHtml(curLg,26)+'<h3>'+esc(curLg.full)+'全部俱乐部 ('+rows.length+' 支)</h3><span class="muted">点击任意俱乐部卡片查看完整一线队阵容、赛程与资讯</span></div>'
      +'<div class="club-grid">'+rows.map(cells=>{
        let rk=cells[0]?.text||'', teamCell=cells.find(c=>c.link?.kind==='team')||cells[1], lk=teamCell?.link;
        let played=cells[2]?.text||'', w=cells[3]?.text||'', d=cells[4]?.text||'', l=cells[5]?.text||'', pts=cells[cells.length-1]?.text||'';
        let clickAttr=lk?'openDqdDetail(\'team\',\''+esc(lk.id)+'\',{name:\''+qEsc(lk.name)+'\',img:\''+esc(lk.img||'')+'\',sub:\''+qEsc(curLg.full)+' · 第 '+esc(rk)+' 名\'})':'runGlobalSearch(\''+qEsc(teamCell?.text||'')+'\')';
        return '<div class="club-card" onclick="'+clickAttr+'"><span class="rk">#'+esc(rk)+'</span>'+(lk?.img?'<img src="'+esc(lk.img)+'" onerror="this.style.display=\'none\'">':'')
          +'<div style="min-width:0"><div style="font-size:14.5px;font-weight:700;color:#fff;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">'+esc(teamCell?.text||'球队')+'</div>'
          +'<div class="muted" style="font-size:11.5px;margin-top:2px">'+esc(played)+'赛 · '+esc(w)+'胜 '+esc(d)+'平 '+esc(l)+'负</div>'
          +'<div class="pts" style="margin-top:3px">'+esc(pts)+' 分</div></div></div>';
      }).join('')+'</div></div>';
    put(targetBody(),html);return;
  }

  if(dqdLeagueTab==='schedule'){
    let groups=dqdLeagueData.groups||[];
    html+=groups.length
      ?groups.map(g=>'<div class="sch-round">'+esc(g.round)+' ('+g.items.length+' 场)</div><div class="col">'+g.items.map(it=>'<div class="dqd-match-row" style="cursor:default">'
        +'<div class="muted" style="font-size:11.5px">'+esc(it.time.slice(5))+'</div>'
        +'<div class="team-inline" style="justify-content:flex-end"><span class="clickable-link" onclick="runGlobalSearch(\''+qEsc(it.home)+'\')">'+esc(it.home)+'</span></div>'
        +'<div style="text-align:center;font-weight:700;color:#fff">'+esc(it.score)+'</div>'
        +'<div class="team-inline"><span class="clickable-link" onclick="runGlobalSearch(\''+qEsc(it.away)+'\')">'+esc(it.away)+'</span></div>'
        +'<div style="text-align:right"><span class="pill '+(it.status==='已结束'?'':'info')+'">'+esc(it.status)+'</span></div></div>').join('')+'</div>').join('')
      :'<div class="blank"><h3>暂未解析到联赛赛程</h3></div>';
    put(targetBody(),html+'</div>');return;
  }

  let hdr=dqdLeagueData.headers||[], rows=dqdLeagueData.rows||[];
  if(!rows.length){put(targetBody(),html+'<div class="blank"><h3>暂无榜单数据</h3></div></div>');return}

  if(dqdLeagueTab==='person'){
    let top8=rows.slice(0,8);
    html+='<div class="sec-head">'+leagueIconHtml(curLg,26)+'<h3>'+esc(curLg.full)+'球星与射手焦点</h3><span class="muted">点击球员查看 FIFA 六维雷达、荣誉墙与转会史</span></div>'
      +'<div class="player-grid">'+top8.map(cells=>{
        let rk=cells[0]?.text||'', pCell=cells.find(c=>c.link?.kind==='player')||cells[1], tCell=cells.find(c=>c.link?.kind==='team')||cells[2], stat=cells[cells.length-1]?.text||'', pLk=pCell?.link;
        return '<div class="player-card" onclick="'+(pLk?'openDqdDetail(\'player\',\''+esc(pLk.id)+'\',{name:\''+qEsc(pLk.name)+'\',img:\''+esc(pLk.img||'')+'\',sub:\''+qEsc((tCell?.text||'')+' · '+curLg.name)+'\'})':'runGlobalSearch(\''+qEsc(pCell?.text||'')+'\')')+'">'
          +(pLk?.img?'<img class="avatar" src="'+esc(pLk.img)+'" onerror="this.style.display=\'none\'">':'')
          +'<div style="min-width:0;flex:1"><div class="row" style="gap:6px"><span class="rank-badge '+(Number(rk)<=3?'top':'')+'">'+esc(rk)+'</span><b style="color:#fff;font-size:14px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">'+esc(pCell?.text||'')+'</b></div>'
          +'<div class="muted" style="margin-top:4px">'+esc(tCell?.text||'')+'</div>'
          +'<div class="lime" style="font-weight:800;font-size:13px;margin-top:3px">'+(hdr[hdr.length-1]||'数据')+': '+esc(stat)+'</div></div></div>';
      }).join('')+'</div>';
  }

  let totalRows=rows.length;
  let teamMap=buildLeagueTeamMap(dqdLeagueCid);
  html+='<div style="overflow:auto;border:1px solid var(--line);border-radius:12px;background:rgba(4,16,13,.66)"><table><thead><tr>'+hdr.map(h=>'<th>'+esc(h)+'</th>').join('')+'</tr></thead><tbody>'+rows.map(cells=>'<tr>'+cells.map((c,ci)=>{
    if(ci===0&&/^\d+$/.test(c.text)){
      let r=Number(c.text), cls=dqdLeagueTab==='standings'?(r<=4?'top':(r<=6?'eu':(totalRows>=12&&r>totalRows-3?'rel':''))):(r<=3?'top':'');
      return '<td><span class="rank-badge '+cls+'">'+esc(c.text)+'</span></td>';
    }
    if(c.link){
      let lk=c.link, isP=lk.kind==='player';
      let imgUrl=lk.img||c.img||(!isP?teamMap.get(c.text)?.img:'')||'';
      return '<td><span class="clickable-link" onclick="openDqdDetail(\''+lk.kind+'\',\''+esc(lk.id)+'\',{name:\''+qEsc(lk.name)+'\',img:\''+esc(imgUrl)+'\',sub:\''+qEsc(curLg.full)+'\'})">'+(imgUrl?'<img class="'+(isP?'round':'')+'" src="'+esc(imgUrl)+'" onerror="this.style.display=\'none\'">':'')+esc(c.text)+'</span></td>';
    }
    let resolvedTeam=teamMap.get(c.text);
    let cellImg=c.img||resolvedTeam?.img||'';
    if(cellImg){
      let clickFn=resolvedTeam?.id
        ?'openDqdDetail(\'team\',\''+esc(resolvedTeam.id)+'\',{name:\''+qEsc(resolvedTeam.name)+'\',img:\''+esc(cellImg)+'\',sub:\''+qEsc(curLg.full)+'\'})'
        :'runGlobalSearch(\''+qEsc(c.text)+'\')';
      return '<td><span class="clickable-link" onclick="'+clickFn+'"><img src="'+esc(cellImg)+'" onerror="this.style.display=\'none\'">'+esc(c.text)+'</span></td>';
    }
    if(ci===cells.length-1&&dqdLeagueTab==='standings')return '<td><b class="lime" style="font-size:14px">'+esc(c.text)+'</b></td>';
    return '<td>'+esc(c.text)+'</td>';
  }).join('')+'</tr>').join('')+'</tbody></table></div></div>';
  put(targetBody(),html);
}

// ---------------------------------------------------------------- View: 全局检索
function renderHubSearch(){
  let hotTeams=['皇家马德里','巴塞罗那','马德里竞技','曼城','阿森纳','利物浦','曼联','切尔西','国际米兰','AC米兰','拜仁慕尼黑','巴黎圣日耳曼'];
  let hotPlayers=['姆巴佩','哈兰德','贝林厄姆','亚马尔','维尼修斯','梅西','C罗','萨拉赫','劳塔罗','凯恩'];
  let html='<div class="hub-wrap ws-anim"><div class="glass-panel col" style="gap:10px">'
    +'<div class="row" style="flex-wrap:wrap"><span class="muted" style="min-width:70px">联赛直达：</span>'+HUB_LEAGUES.slice(0,7).map(l=>'<button class="btn-ghost" style="padding:4px 10px 4px 6px;font-size:12px" onclick="openLeagueDirectory(\''+l.cid+'\',\'clubs\')">'+leagueIconHtml(l,18)+esc(l.name)+'</button>').join('')+'</div>'
    +'<div class="row" style="flex-wrap:wrap"><span class="muted" style="min-width:70px">热门豪门：</span>'+hotTeams.map(w=>'<button class="btn-ghost" style="padding:3px 9px;font-size:11.5px" onclick="runGlobalSearch(\''+w+'\')">'+w+'</button>').join('')+'</div>'
    +'<div class="row" style="flex-wrap:wrap"><span class="muted" style="min-width:70px">热门球星：</span>'+hotPlayers.map(w=>'<button class="btn-ghost" style="padding:3px 9px;font-size:11.5px" onclick="runGlobalSearch(\''+w+'\')">'+w+'</button>').join('')+'</div></div>';

  if(!dqdSearchData){put(targetBody(),html+'<div class="blank"><h3>全局搜索球队、球员与资讯</h3>点右上角 🔍 或按 Ctrl+K 搜索任意关键词。</div></div>');return}
  if(dqdSearchData.error){put(targetBody(),html+'<div class="blank"><h3>搜索失败</h3>'+esc(dqdSearchData.error)+'</div></div>');return}
  let teams=dqdSearchData.teams||[], players=dqdSearchData.players||[], news=dqdSearchData.news||[];
  if(teams.length){
    html+='<div class="sec-head"><span class="bar"></span><h3>🏟 匹配球队 ('+teams.length+')</h3></div><div class="dqd-grid">'+teams.slice(0,12).map(t=>{
      let nm=stripHtml(t.team_name);
      return '<div class="entity-card" onclick="openDqdDetail(\'team\',\''+esc(t.team_id)+'\',{name:\''+qEsc(nm)+'\',img:\''+esc(t.team_img||'')+'\',sub:\''+qEsc((t.team_en_name||'')+' · '+(t.country||''))+'\'})"><img class="avatar" src="'+esc(t.team_img||'')+'" onerror="this.style.display=\'none\'"><div style="min-width:0"><div style="font-weight:700;color:#fff">'+esc(nm)+'</div><div class="muted" style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap">'+esc(t.team_en_name||'')+' · '+esc(t.country||'')+'</div></div></div>';
    }).join('')+'</div>';
  }
  if(players.length){
    html+='<div class="sec-head"><span class="bar"></span><h3>⚽ 匹配球员 ('+players.length+')</h3></div><div class="dqd-grid">'+players.slice(0,12).map(p=>{
      let nm=stripHtml(p.person_name);
      return '<div class="entity-card" onclick="openDqdDetail(\'player\',\''+esc(p.person_id)+'\',{name:\''+qEsc(nm)+'\',img:\''+esc(p.person_img||'')+'\',sub:\''+qEsc((p.team||'')+' · '+(p.position||'')+' · '+(p.nationality||''))+'\'})"><img class="avatar round" src="'+esc(p.person_img||'')+'" onerror="this.style.display=\'none\'"><div style="min-width:0"><div style="font-weight:700;color:#fff">'+esc(nm)+'</div><div class="muted">'+esc(p.team||'自由身')+' · '+esc(p.position||'')+'</div></div></div>';
    }).join('')+'</div>';
  }
  if(news.length){
    html+='<div class="sec-head"><span class="bar"></span><h3>📰 相关新闻 ('+news.length+')</h3></div><div class="news-list">'+news.slice(0,12).map(n=>{
      let aid=n.id||n.article_id||'';
      return '<div class="news-item'+(aid?' clickable':'')+'" '+(aid?'onclick="openDqdArticle(\''+esc(aid)+'\',{title:\''+qEsc(stripHtml(n.title||n.label||''))+'\'})"':'')+'><span>'+esc(stripHtml(n.title||n.label||''))+'</span><span class="muted">'+esc(n.published_at||n.display_time||'')+'</span></div>';
    }).join('')+'</div>';
  }
  if(!teams.length&&!players.length&&!news.length)html+='<div class="blank"><h3>未找到「'+esc(dqdQuery)+'」相关结果</h3></div>';
  put(targetBody(),html+'</div>');
}

// ---------------------------------------------------------------- View: 详情页 (Club / Player / Match / Article)
function renderHubDetail(){
  let d=dqdDetailData;
  if(!d){put(targetBody(),'<div class="blank"><h3>尚未打开详情</h3></div>');return}
  if(d.error){put(targetBody(),'<div class="blank"><h3>加载详情失败</h3>'+esc(d.error)+'<div style="margin-top:12px"><button class="btn-ghost" onclick="goHubBack()">← 返回</button></div></div>');return}

  if(d.kind==='article'){
    let html='<div class="kym-read-prog"><i id="kymReadProgBar"></i></div>'
      +'<div class="hub-wrap"><div class="article-wrap pane-enter">'
      +'<div class="row tx-in" style="flex-wrap:wrap">'+(d.category?'<span class="pill ok">'+esc(d.category)+'</span>':'')+'<span class="muted">'+esc(d.author)+' · '+esc(d.time)+(d.visits?(' · 👁 '+Number(d.visits).toLocaleString('en-US')+' 阅读'):'')+'</span><span class="sp"></span>'
      +'<div class="seg" style="padding:2px"><button type="button" onclick="setArtFontSize(14)">小</button><button type="button" onclick="setArtFontSize(16)">中</button><button type="button" onclick="setArtFontSize(18)">大</button></div>'
      +'<button class="btn-ghost" onclick="goHubBack()">← 返回</button></div>'
      +'<h1 class="article-title tx-in tx-d1">'+esc(d.title)+'</h1>'
      +(d.editorWord?'<div class="dp-editor-note">'+esc(d.editorWord)+'</div>':'')
      +'<div class="article-body tx-in tx-d2" id="kymArticleBody">'+(d.bodyHtml||'<div class="muted">正文暂不可用</div>')+'</div>'
      +(typeof DqdPro!=='undefined'?DqdPro.renderArticleCommentsHtml(d.comments):'');
    if(d.relatedNews?.length){
      html+='<div style="margin-top:24px;padding-top:16px;border-top:1px solid var(--line)"><div class="sec-head" style="margin-bottom:12px"><span class="bar"></span><h3>相关推荐</h3></div><div class="news-list">'+d.relatedNews.slice(0,6).map(r=>'<div class="news-item clickable" onclick="openDqdArticle(\''+esc(r.id)+'\',{title:\''+qEsc(r.title||'')+'\'})"><span>'+esc(r.title||'')+'</span><span class="muted">'+esc(r.time||'')+'</span></div>').join('')+'</div></div>';
    }
    put(targetBody(),html+'</div></div>');
    const sc=$(targetBody());
    if(sc){
      const updProg=()=>{
        const bar=$('#kymReadProgBar');
        if(!bar)return;
        const max=Math.max(1,sc.scrollHeight-sc.clientHeight);
        bar.style.width=Math.min(100,Math.max(0,(sc.scrollTop/max)*100)).toFixed(1)+'%';
      };
      sc.onscroll=updProg;
      updProg();
    }
    return;
  }

  if(d.kind==='team'){
    let info=d.info||{}, accent=info.color&&/^#[0-9a-f]{3,8}$/i.test(info.color)?info.color:'#059669';
    let squadCount=(d.squad||[]).reduce((s,g)=>s+(g.data?.length||0),0);
    let html='<div class="hub-wrap ws-anim">'
      +'<div class="detail-hero" style="background:linear-gradient(125deg,'+accent+'44 0%,rgba(6,22,17,.94) 52%,rgba(4,16,13,.96) 100%)">'
      +(d.meta?.img?'<img class="crest" src="'+esc(d.meta.img)+'" onerror="this.style.display=\'none\'">':'')
      +'<div class="sp"><div style="font-size:24px;font-weight:800;color:#fff">'+esc(d.title)+'</div>'
      +'<div class="muted" style="margin-top:4px;font-size:13px">'+esc(info.englishName||d.meta?.sub||'')+'</div>'
      +'<div class="row" style="margin-top:10px;flex-wrap:wrap">'
      +(info.city?'<span class="pill">📍 '+esc(info.city)+'</span>':'')
      +(info.founded?'<span class="pill">🗓 成立于 '+esc(info.founded)+'</span>':'')
      +(info.stadium?'<span class="pill ok">🏟 '+esc(info.stadium)+(info.capacity?' · '+esc(info.capacity)+'座':'')+'</span>':'')
      +(info.marketValue?'<span class="pill gold">💰 总身价 '+esc(info.marketValue)+'</span>':'')
      +(d.totalTrophies?'<span class="pill gold">🏆 历史冠军 '+d.totalTrophies+' 座</span>':'')
      +'</div></div><div class="row">'
      +(appMode==='betting'?'<button class="btn-ai" onclick="injectDqdToAi()">✦ 注入给 AI</button><button class="btn-ghost" onclick="setAppMode(\'hub\')">绿茵全屏 ↗</button>':'')
      +'<button class="btn-ghost" onclick="goHubBack()">← 返回</button></div></div>'
      +'<div class="row"><div class="seg">'
      +'<button class="'+(dqdDetailSubTab==='squad'?'on':'')+'" onclick="dqdDetailSubTab=\'squad\';render()">👥 一线队阵容 ('+squadCount+')</button>'
      +'<button class="'+(dqdDetailSubTab==='schedule'?'on':'')+'" onclick="dqdDetailSubTab=\'schedule\';render()">📅 赛季赛程 ('+(d.schedule?.length||0)+')</button>'
      +'<button class="'+(dqdDetailSubTab==='news'?'on':'')+'" onclick="dqdDetailSubTab=\'news\';render()">📰 俱乐部资讯 ('+(d.news?.length||0)+')</button>'
      +'</div></div>';

    if(dqdDetailSubTab==='squad'){
      if(d.squad?.length){
        for(let grp of d.squad){
          if(!grp.data?.length)continue;
          let isCoach=grp.type==='coach'||/教练/.test(grp.title||'');
          html+='<div class="sec-head"><span class="bar"></span><h3>'+esc(grp.title||'成员')+' ('+grp.data.length+')</h3></div><div class="player-grid">'+grp.data.map(p=>{
            let click=isCoach?'':'onclick="openDqdDetail(\'player\',\''+esc(p.person_id)+'\',{name:\''+qEsc(p.person_name||'')+'\',enName:\''+qEsc(p.person_en_name||'')+'\',img:\''+esc(p.person_logo||'')+'\',sub:\''+qEsc(d.title)+'\'})"';
            let hover=(!isCoach&&p.person_en_name)?'onmouseenter="prefetchPlayerCutout(\''+esc(p.person_id)+'\',\''+qEsc(p.person_en_name)+'\')"':'';
            return '<div class="player-card" style="'+(isCoach?'cursor:default':'')+'" '+hover+' '+click+'><img class="avatar" src="'+esc(p.person_logo||'')+'" onerror="this.style.display=\'none\'">'
              +'<div style="min-width:0;flex:1"><div class="row" style="gap:6px">'+(p.shirtnumber?'<span class="jersey-num">#'+esc(p.shirtnumber)+'</span>':'')+'<b style="color:#fff;font-size:13.5px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">'+esc(p.person_name||'')+'</b>'+(p.nationality_logo?'<img src="'+esc(p.nationality_logo)+'" style="width:16px;height:12px;object-fit:cover;border-radius:2px">':'')+'</div>'
              +'<div class="muted" style="font-size:11px;margin-top:3px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">'+esc(p.person_en_name||p.type||'')+'</div>'
              +(!isCoach&&p.appearances?'<div style="font-size:11.5px;color:#86efac;margin-top:4px">出场 '+esc(p.appearances)+' · 进球 '+esc(p.goals||'0')+'</div>':'')+'</div></div>';
          }).join('')+'</div>';
        }
      }else html+='<div class="blank"><h3>暂未获取到球队阵容</h3></div>';
    }else if(dqdDetailSubTab==='schedule'){
      let sch=d.schedule||[];
      html+=sch.length?'<div class="col">'+sch.map(m=>{
        let played=m.status==='Played', sc=played?(m.homeScore+' - '+m.awayScore):'VS', form='';
        if(played){let isHome=m.home===d.title,my=Number(isHome?m.homeScore:m.awayScore),opp=Number(isHome?m.awayScore:m.homeScore),f=my>opp?'W':my<opp?'L':'D';form='<span class="form-badge '+f+'">'+(f==='W'?'胜':f==='L'?'负':'平')+'</span>'}
        return '<div class="dqd-match-row" onclick="openDqdDetail(\'match\',\''+esc(m.id)+'\',{name:\''+qEsc(m.home+' vs '+m.away)+'\'})"><div class="muted" style="font-size:11.5px"><div>'+esc(m.competition||'')+'</div><div>'+esc((m.startTime||'').slice(0,16))+'</div></div><div class="team-inline" style="justify-content:flex-end"><span>'+esc(m.home)+'</span><img src="'+esc(m.homeLogo||'')+'" onerror="this.style.display=\'none\'"></div><div style="text-align:center;font-weight:800;font-size:15px;color:#fff">'+esc(sc)+'</div><div class="team-inline"><img src="'+esc(m.awayLogo||'')+'" onerror="this.style.display=\'none\'"><span>'+esc(m.away)+'</span></div><div style="text-align:right">'+(form||'<span class="pill info">未开赛</span>')+'</div></div>';
      }).join('')+'</div>':'<div class="blank"><h3>暂无赛程记录</h3></div>';
    }else{
      let nlist=d.news||[];
      html+=nlist.length?'<div class="news-grid">'+nlist.map(n=>renderNewsCardHtml({id:n.id,title:n.title,thumb:n.img,display_time:n.time,comments_total:n.comments})).join('')+'</div>':'<div class="blank"><h3>暂无俱乐部资讯</h3></div>';
    }
    MatchView.stage($(targetBody()),d.kind+':'+d.id,html+'</div>','');return;
  }

  if(d.kind==='player'){
    let b=d.base||{}, ab=d.ability||{}, ovr=ab.average?.val||'', pos=ab.good_pos?.val||b.position||'', foot=ab.foot_info?.val||'';
    let html='<div class="hub-wrap ws-anim"><div class="detail-hero">'
      +(d.meta?.img?'<img class="crest round" src="'+esc(d.meta.img)+'" onerror="this.style.display=\'none\'">':'')
      +(ovr?'<div class="ovr-shield"><b>'+esc(ovr)+'</b><small>'+esc(pos||'OVR')+'</small></div>':'')
      +'<div class="sp"><div class="row" style="gap:10px;flex-wrap:wrap"><span style="font-size:24px;font-weight:800;color:#fff">'+esc(d.title)+'</span>'+(b.nationality_logo?'<img src="'+esc(b.nationality_logo)+'" style="width:22px;height:15px;border-radius:2px;object-fit:cover">':'')+(pos?'<span class="pill ok">'+esc(pos)+'</span>':'')+'</div>'
      +'<div class="muted" style="margin-top:4px;font-size:13px">'+esc(b.person_en_name||d.meta?.sub||'')+'</div>'
      +'<div class="row" style="margin-top:10px;flex-wrap:wrap">'
      +(b.nationality?'<span class="pill">🌍 '+esc(b.nationality)+'</span>':'')
      +(b.date_of_birth?'<span class="pill">🎂 '+esc(b.date_of_birth)+'</span>':'')
      +(b.height?'<span class="pill">📏 '+esc(b.height)+' cm</span>':'')
      +(b.weight?'<span class="pill">⚖ '+esc(b.weight)+' kg</span>':'')
      +(foot?'<span class="pill info">👟 惯用脚 '+esc(foot)+'</span>':'')
      +(fmtMarketValue(getPlayerBaseMarketWan(b))?'<span class="pill gold">💰 身价 '+esc(fmtMarketValue(getPlayerBaseMarketWan(b)))+'</span>':'')
      +((ab.star_bar||[]).map(st=>'<span class="pill gold">'+esc(st.name)+' '+'★'.repeat(Number(st.val)||0)+'</span>').join(''))
      +'</div></div><div class="row">'+(appMode==='betting'?'<button class="btn-ai" onclick="injectDqdToAi()">✦ 注入给 AI</button><button class="btn-ghost" onclick="setAppMode(\'hub\')">绿茵全屏 ↗</button>':'')+'<button class="btn-ghost" onclick="goHubBack()">← 返回</button></div></div>';

    if(ab.redar?.length||ab.bar_info?.length){
      html+='<div class="radar-grid"><div class="glass-panel"><div class="sec-head" style="margin-bottom:8px"><span class="bar"></span><h3>六维能力雷达</h3></div>'+buildRadarSvg(ab.redar||[])+'</div>'
        +'<div class="glass-panel"><div class="sec-head" style="margin-bottom:10px"><span class="bar"></span><h3>详细技术属性</h3></div><div class="attr-groups">'
        +(ab.bar_info||[]).map(grp=>'<div class="attr-group"><h4><span>'+esc(grp.title)+'</span><span class="muted">'+esc(grp.total||'')+'</span></h4>'+(grp.detail||[]).map(it=>{
          let v=Number(it.val)||0, col=v>=85?'#4ade80':v>=75?'#34d399':v>=65?'#fbbf24':'#94a3b8';
          return '<div class="attr-bar-row"><span style="width:44px;color:#cbd5e1">'+esc(it.name)+'</span><div class="attr-bar-track"><div class="attr-bar-fill" style="width:'+Math.min(100,v)+'%;background:'+col+'"></div></div><b style="width:24px;text-align:right;color:'+col+'">'+v+'</b></div>';
        }).join('')+'</div>').join('')+'</div></div></div>';
    }

    let seasonRows=d.statsRaw?.total?.length?d.statsRaw.total:(d.statsRaw?.league||[]);
    if(seasonRows.length){
      let cols=['出场','首发','进球','助攻','黄牌','红牌'];
      html+='<div class="sec-head"><span class="bar"></span><h3>📈 生涯赛季统计 ('+seasonRows.length+' 个赛季)</h3></div><div style="overflow:auto;border:1px solid var(--line);border-radius:12px;background:rgba(4,16,13,.66)"><table><thead><tr><th>赛季</th><th>效力球队</th>'+cols.map(c=>'<th>'+c+'</th>').join('')+'</tr></thead><tbody>'
        +seasonRows.slice(0,15).map(r=>{
          let map=new Map((r.list||[]).map(x=>[x.title,x.value])), tid=r.team?.id?normDqdTeamId(r.team.id):'';
          let tCell=r.team?.name?'<span class="clickable-link" onclick="'+(tid?'openDqdDetail(\'team\',\''+esc(tid)+'\',{name:\''+qEsc(r.team.name)+'\',img:\''+esc(r.team.logo||'')+'\'})':'runGlobalSearch(\''+qEsc(r.team.name)+'\')')+'">'+(r.team.logo?'<img src="'+esc(r.team.logo)+'" onerror="this.style.display=\'none\'">':'')+esc(r.team.name)+'</span>':'—';
          return '<tr><td><b>'+esc(r.season?.name||'—')+'</b></td><td>'+tCell+'</td>'+cols.map(c=>'<td>'+(c==='进球'?'<b class="lime">'+esc(map.get(c)??'0')+'</b>':esc(map.get(c)??'0'))+'</td>').join('')+'</tr>';
        }).join('')+'</tbody></table></div>';
    }
    if(d.recentMatches?.length){
      html+='<div class="sec-head"><h3>近期比赛表现</h3></div>'+MatchView.table(d);
    }
    if(d.honors?.length){
      html+='<div class="sec-head"><span class="bar"></span><h3>🏆 职业生涯荣誉墙 ('+d.honors.length+')</h3></div><div class="honor-grid">'+d.honors.slice(0,16).map(h=>'<div class="honor-card">'+(h.logo?'<img src="'+esc(h.logo)+'" onerror="this.style.display=\'none\'">':'')+'<div style="min-width:0"><div style="font-weight:700;color:#fff;font-size:13px">'+esc(h.name||'')+'</div><div class="amber" style="font-size:12px;font-weight:700;margin-top:2px">× '+esc(h.times||'1')+' 次</div></div></div>').join('')+'</div>';
    }
    if(d.transfers?.length){
      html+='<div class="sec-head"><span class="bar"></span><h3>🔄 转会履历</h3></div><div class="col">'+d.transfers.slice(0,12).map(t=>'<div class="transfer-row"><span class="muted">'+esc(t.announced_date||'')+'</span><div class="team-inline" style="justify-content:flex-end"><span>'+esc(t.from_club_name||'—')+'</span>'+(t.from_team_logo?'<img src="'+esc(t.from_team_logo)+'">':'')+'</div><span class="lime" style="font-weight:800">→</span><div class="team-inline">'+(t.to_team_logo?'<img src="'+esc(t.to_team_logo)+'">':'')+'<span>'+esc(t.to_club_name||'—')+'</span></div><div style="text-align:right"><span class="pill gold">'+esc(t.money||t.type||'转会')+'</span></div></div>').join('')+'</div>';
    }
    if(d.teammates?.length){
      let mates=d.teammates.filter(g=>g.type!=='coach'&&!/教练/.test(g.title||'')).flatMap(g=>g.data||[]).filter(p=>String(p.person_id)!==String(d.id)).slice(0,12);
      if(mates.length)html+='<div class="sec-head"><span class="bar"></span><h3>👥 俱乐部队友</h3></div><div class="player-grid">'+mates.map(p=>'<div class="player-card" onclick="openDqdDetail(\'player\',\''+esc(p.person_id)+'\',{name:\''+qEsc(p.person_name||'')+'\',img:\''+esc(p.person_logo||'')+'\'})"><img class="avatar" src="'+esc(p.person_logo||'')+'" onerror="this.style.display=\'none\'"><div style="min-width:0"><div class="row" style="gap:6px">'+(p.shirtnumber?'<span class="jersey-num">#'+esc(p.shirtnumber)+'</span>':'')+'<b style="color:#fff">'+esc(p.person_name||'')+'</b></div><div class="muted" style="font-size:11px;margin-top:3px">'+esc(p.type||p.nationality_name||'')+'</div></div></div>').join('')+'</div>';
    }
    MatchView.stage($(targetBody()),d.kind+':'+d.id,html+'</div>','');MatchView.hydrate($(targetBody()),d);return;
  }

  // Match Detail (赛前前瞻/上轮真实首发 + 赛后全量数据/事件/走势 + 阵型图 + GIF集锦)
  let hi=d.header||{}, ov=d.overview||{}, ln=d.lineup||{}, an=d.analysis||{};
  let baseLn=ln.base||{};
  let hName=hi.team_A_name||an.team_A||ln.persons?.team_A?.team_name||ov.statistics?.team_A?.name||d.meta?.home||'主队';
  let aName=hi.team_B_name||an.team_B||ln.persons?.team_B?.team_name||ov.statistics?.team_B?.name||d.meta?.away||'客队';
  let hLogo=hi.team_A_logo||an.team_A_logo||ln.persons?.team_A?.team_logo||ov.statistics?.team_A?.logo||'';
  let aLogo=hi.team_B_logo||an.team_B_logo||ln.persons?.team_B?.team_logo||ov.statistics?.team_B?.logo||'';
  let sc=(hi.fs_A!==''&&hi.fs_A!=null&&(hi.status==='Played'||hi.status==='Playing'))?(hi.fs_A+' - '+hi.fs_B):'VS';
  let hId=d.meta?.homeId||'', aId=d.meta?.awayId||'';

  let statsList=(ov.statistics?.list||[]).filter(s=>s.type&&s.type!=='开球');
  let evEntries=ov.events?Object.entries(ov.events).filter(([,v])=>(v?.teamAEvents?.length||v?.teamBEvents?.length)):[];
  let gifList=MatchView.clips(ov);

  // Choose best available lineup for the pitch board (actual -> forecast -> nuxt formation)
  let actualLineup=(ln.persons?.team_A?.lineups?.length||ln.persons?.team_B?.lineups?.length)?ln.persons:null;
  let forecastLineup=(ln.forecasts?.team_A?.lineups?.length||ln.forecasts?.team_B?.lineups?.length)?ln.forecasts:null;
  let pitchFormation=actualLineup||forecastLineup||d.formation||null;
  let pitchLabel=actualLineup?'本场首发阵型':forecastLineup?'官方预测首发阵型':'首发参考阵型';

  let metaPills=[];
  if(baseLn.field)metaPills.push('🏟 '+baseLn.field);
  if(baseLn.weather)metaPills.push('🌤 '+baseLn.weather+(baseLn.temperature?' '+baseLn.temperature:''));
  if(baseLn.referee&&baseLn.referee!=='暂无信息')metaPills.push('哨 '+baseLn.referee);

  let html='<div class="hub-wrap ws-anim"><div class="pitch-hero" style="justify-content:center;text-align:center;flex-direction:column;gap:14px">'
    +'<div class="row" style="width:100%;justify-content:space-between;flex-wrap:wrap"><span class="row" style="gap:8px">'+leagueHeroIconHtml(hi.competition_name)+'<span class="pill ok">'+esc(hi.competition_name||'比赛详情')+(hi.gameweek?' · 第'+esc(hi.gameweek)+'轮':'')+'</span>'+metaPills.map(p=>'<span class="pill">'+esc(p)+'</span>').join('')+'</span><span class="muted">'+esc(hi.start_play||an.start_time||'')+'</span><div class="row">'+(appMode==='betting'?'<button class="btn-ai" onclick="injectDqdToAi()">✦ 注入给 AI</button><button class="btn-ghost" onclick="setAppMode(\'hub\')">绿茵全屏 ↗</button>':'')+'<button class="btn-ghost" onclick="goHubBack()">← 返回</button></div></div>'
    +'<div class="mc-teams" style="width:100%;max-width:820px">'
    +'<div class="mc-side" style="cursor:pointer" onclick="'+(hId?'openDqdDetail(\'team\',\''+esc(hId)+'\',{name:\''+qEsc(hName)+'\',img:\''+esc(hLogo)+'\'})':'runGlobalSearch(\''+qEsc(hName)+'\')')+'">'+renderWavingFlagHtml(hLogo,hName,'home',true)+'<span style="font-size:19px;font-weight:800">'+esc(hName)+'</span></div>'
    +'<div class="mc-mid" style="padding:12px 28px"><div class="mc-score" style="font-size:38px">'+esc(sc)+'</div><div class="mc-time" style="font-size:12.5px">'+(hi.status==='Played'?'已完场':hi.status==='Playing'?(hi.minute?hi.minute+"' 进行中":'进行中'):'未开赛')+'</div></div>'
    +'<div class="mc-side" style="cursor:pointer" onclick="'+(aId?'openDqdDetail(\'team\',\''+esc(aId)+'\',{name:\''+qEsc(aName)+'\',img:\''+esc(aLogo)+'\'})':'runGlobalSearch(\''+qEsc(aName)+'\')')+'">'+renderWavingFlagHtml(aLogo,aName,'away',true)+'<span style="font-size:19px;font-weight:800">'+esc(aName)+'</span></div>'
    +'</div></div>';

  // Match Detail Sub-Tabs
  html+='<div class="row" style="flex-wrap:wrap"><div class="seg">'
    +'<button class="'+(dqdDetailSubTab==='preview'?'on':'')+'" onclick="dqdDetailSubTab=\'preview\';render()">📋 赛前前瞻 / 上轮首发</button>'
    +'<button class="'+(dqdDetailSubTab==='formation'?'on':'')+'" onclick="dqdDetailSubTab=\'formation\';render()">🟢 战术阵型与名单</button>'
    +'<button class="'+(dqdDetailSubTab==='stats'?'on':'')+'" onclick="dqdDetailSubTab=\'stats\';render()">📊 赛后数据与事件 ('+statsList.length+')</button>'
    +'<button class="'+(dqdDetailSubTab==='media'?'on':'')+'" onclick="dqdDetailSubTab=\'media\';render()">🎬 动图与战报 ('+(gifList.length+(d.relatedNews?.length||0))+')</button>'
    +'</div></div>';

  // ---- TAB 1: 赛前前瞻 / 两队上一场首发 / 伤停 / 积分 / 交锋 / 近期战绩 ----
  if(dqdDetailSubTab==='preview'){
    // 1. Both Teams' Last Played Match Actual Starting XI!
    let lxi=d.lastXI;
    if(lxi&&(lxi.home?.data?.lineups?.length||lxi.away?.data?.lineups?.length)){
      const renderLastXiCard=(sideObj,teamLbl)=>{
        if(!sideObj?.data?.lineups?.length)return '<div class="glass-panel"><div class="muted">'+esc(teamLbl)+' 暂无上一场首发数据</div></div>';
        let rec=sideObj.rec||{}, td=sideObj.data;
        let lastMid=(rec.match_href||'').match(/(\d+)/)?.[1]||'';
        let matchTitle=(rec.competition||'')+' · '+esc(rec.team_A_name||'')+' '+esc(rec.score||'')+' '+esc(rec.team_B_name||'');
        return '<div class="glass-panel"><div class="sec-head" style="margin-bottom:8px"><span class="bar"></span><h3>'+esc(teamLbl)+' · 上一场首发</h3>'+(td.formation?'<span class="pill ok">'+esc(td.formation)+'</span>':'')+'</div>'
          +'<div class="muted" style="margin-bottom:10px;font-size:12px;'+(lastMid?'cursor:pointer;text-decoration:underline;text-underline-offset:3px':'')+'" '+(lastMid?'onclick="openDqdDetail(\'match\',\''+esc(lastMid)+'\',{name:\''+qEsc((rec.team_A_name||'')+' vs '+(rec.team_B_name||''))+'\'})" title="点击查看该场完整赛后数据"':'')+'>'+esc(rec.date||'')+' '+matchTitle+(lastMid?' ↗':'')+'</div>'
          +'<div class="col" style="gap:6px">'+td.lineups.map(p=>'<div class="xi-row" onclick="openDqdDetail(\'player\',\''+esc(p.person_id)+'\',{name:\''+qEsc(p.person)+'\',img:\''+esc(p.logo||'')+'\',sub:\''+qEsc(teamLbl)+'\'})">'
            +'<img src="'+esc(p.logo||'')+'" onerror="this.style.display=\'none\'">'
            +'<span class="jersey-num">#'+esc(p.shirtnumber||'-')+'</span>'
            +'<div class="sp" style="min-width:0"><b style="color:#fff;font-size:13.5px">'+esc(p.person)+'</b><div class="muted" style="font-size:11px">'+esc(p.position||p.position_x||'')+'</div></div>'
            +(p.rate&&Number(p.rate)>0?'<span class="pill gold">★ '+esc(p.rate)+'</span>':'')
            +'</div>').join('')+'</div></div>';
      };
      html+='<div class="sec-head"><span class="bar"></span><h3>🔄 两队上一场真实首发阵容</h3><span class="muted">自动拉取主客队最近一场已完赛比赛的真实首发与赛后评分</span></div>'
        +'<div class="xi-grid">'+renderLastXiCard(lxi.home,hName)+renderLastXiCard(lxi.away,aName)+'</div>';
    }else if(forecastLineup){
      // Fallback: show official predicted starting XI right here if last match lineup unavailable
      let board=buildPitchBoard(forecastLineup);
      if(board)html+='<div class="sec-head"><span class="bar"></span><h3>🟢 官方参考预测首发</h3><span class="pill ok">'+esc(hName)+' '+esc(forecastLineup.team_A?.formation||'')+'</span><span class="pill info">'+esc(aName)+' '+esc(forecastLineup.team_B?.formation||'')+'</span></div>'+board;
    }

    // 2. League Standings Comparison (总 / 主 / 客)
    let lt=an.league_table;
    if(lt?.team_A?.total||lt?.team_B?.total){
      const rowOf=(nm,obj)=>{
        if(!obj)return '';
        return ['total','home','away'].filter(k=>obj[k]).map(k=>{
          let r=obj[k];
          return '<tr><td><b>'+esc(nm)+'</b> <span class="pill">'+esc(r.name||k)+'</span></td><td>#'+esc(r.rank||'-')+'</td><td>'+esc(r.matches_total||0)+'</td><td>'+esc(r.matches_won||0)+'胜 '+esc(r.matches_draw||0)+'平 '+esc(r.matches_lost||0)+'负</td><td>'+esc(r.goals_pro||0)+'/'+esc(r.goals_against||0)+'</td><td><b class="lime">'+esc(r.points||0)+'</b></td><td>'+esc(r.win_rate||'-')+'</td></tr>';
        }).join('');
      };
      html+='<div class="glass-panel"><div class="sec-head" style="margin-bottom:10px"><span class="bar"></span><h3>🏆 两队联赛积分与主客战绩对比</h3></div>'
        +'<div style="overflow:auto"><table><thead><tr><th>球队 / 维度</th><th>排名</th><th>赛</th><th>胜/平/负</th><th>进/失</th><th>积分</th><th>胜率</th></tr></thead><tbody>'+rowOf(hName,lt.team_A)+rowOf(aName,lt.team_B)+'</tbody></table></div></div>';
    }

    // 3. Injuries & Suspensions (伤停名单)
    let sl=ln.sideline||an.sideline;
    if(sl?.team_A?.length||sl?.team_B?.length){
      const injBox=(arr,lbl)=>'<div class="glass-panel"><div class="sec-head" style="margin-bottom:10px"><span class="bar"></span><h3>🚑 '+esc(lbl)+' 伤停名单 ('+(arr?.length||0)+')</h3></div>'
        +(arr?.length?'<div class="row" style="flex-wrap:wrap;gap:8px">'+arr.map(x=>{
          let pid=(x.href||'').match(/(\d+)/)?.[1]||x.person_id||'';
          return '<div class="inj-pill" onclick="'+(pid?'openDqdDetail(\'player\',\''+esc(pid)+'\',{name:\''+qEsc(x.name)+'\'})':'')+'"><span>#'+esc(x.shirtnumber||'-')+'</span><b>'+esc(x.name)+'</b><span class="pill hot">'+esc(x.reason||'伤停')+'</span></div>';
        }).join('')+'</div>':'<div class="muted">暂无伤停报告</div>')+'</div>';
      html+='<div class="pre-grid">'+injBox(sl.team_A,hName)+injBox(sl.team_B,aName)+'</div>';
    }

    // 4. H2H + Recent Record
    let h2h=an.battle_history?.list||[], recA=an.recent_record?.team_A||[], recB=an.recent_record?.team_B||[];
    const renderMiniMatches=(arr)=>arr.slice(0,8).map(r=>{
      let mid=(r.match_href||'').match(/(\d+)/)?.[1]||'';
      return '<div class="h2h-row" onclick="'+(mid?'openDqdDetail(\'match\',\''+esc(mid)+'\',{name:\''+qEsc((r.team_A_name||'')+' vs '+(r.team_B_name||''))+'\'})':'')+'">'
        +'<span class="muted" style="font-size:11.5px">'+esc((r.year?r.year.slice(2)+'-':'')+(r.date||''))+'</span>'
        +'<span class="muted" style="font-size:11.5px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">'+esc(r.competition||'')+'</span>'
        +'<div class="team-inline" style="justify-content:flex-end"><span>'+esc(r.team_A_short_name||r.team_A_name||'')+'</span><img src="'+esc(r.team_A_logo||'')+'" onerror="this.style.display=\'none\'"></div>'
        +'<div style="text-align:center;font-weight:800;color:#fff">'+esc(r.score||'VS')+'</div>'
        +'<div class="team-inline"><img src="'+esc(r.team_B_logo||'')+'" onerror="this.style.display=\'none\'"><span>'+esc(r.team_B_short_name||r.team_B_name||'')+'</span></div></div>';
    }).join('');

    if(h2h.length){
      html+='<div class="glass-panel"><div class="sec-head" style="margin-bottom:10px"><span class="bar"></span><h3>⚔️ 历史交锋记录 ('+h2h.length+' 场)</h3></div><div class="col" style="gap:6px">'+renderMiniMatches(h2h)+'</div></div>';
    }
    if(recA.length||recB.length){
      html+='<div class="pre-grid">'
        +'<div class="glass-panel"><div class="sec-head" style="margin-bottom:10px"><span class="bar"></span><h3>📈 '+esc(hName)+' 近期战绩</h3></div><div class="col" style="gap:6px">'+(recA.length?renderMiniMatches(recA):'<div class="muted">暂无</div>')+'</div></div>'
        +'<div class="glass-panel"><div class="sec-head" style="margin-bottom:10px"><span class="bar"></span><h3>📈 '+esc(aName)+' 近期战绩</h3></div><div class="col" style="gap:6px">'+(recB.length?renderMiniMatches(recB):'<div class="muted">暂无</div>')+'</div></div></div>';
    }
    if(!lxi&&!forecastLineup&&!lt&&!sl&&!h2h.length&&!recA.length){
      html+='<div class="glass-panel muted" style="text-align:center;padding:30px">暂未获取到赛前前瞻数据，可切换至「🟢 战术阵型」或「📊 赛后数据」查看。</div>';
    }
  }else if(dqdDetailSubTab==='formation'){
    let board=buildPitchBoard(pitchFormation);
    html+=board
      ?'<div class="sec-head"><span class="bar"></span><h3>🟢 '+pitchLabel+'</h3><span class="pill ok">绿点：'+esc(hName)+(pitchFormation.team_A?.formation?' ('+esc(pitchFormation.team_A.formation)+')':'')+'</span><span class="pill info">蓝点：'+esc(aName)+(pitchFormation.team_B?.formation?' ('+esc(pitchFormation.team_B.formation)+')':'')+'</span><span class="muted">点击场上任意球员直达能力雷达</span></div>'+board
      :'<div class="glass-panel muted" style="text-align:center;padding:30px">本场比赛暂未公布阵型图。</div>';
    // Render Substitutes if available
    let subA=actualLineup?.team_A?.sub||[], subB=actualLineup?.team_B?.sub||[];
    if(subA.length||subB.length){
      const subBox=(arr,lbl)=>'<div class="glass-panel"><div class="sec-head" style="margin-bottom:8px"><span class="bar"></span><h3>'+esc(lbl)+' 替补名单 ('+arr.length+')</h3></div><div class="col" style="gap:6px">'+arr.map(p=>'<div class="xi-row" onclick="openDqdDetail(\'player\',\''+esc(p.person_id)+'\',{name:\''+qEsc(p.person)+'\',img:\''+esc(p.logo||'')+'\',sub:\''+qEsc(lbl)+'\'})"><img src="'+esc(p.logo||'')+'" onerror="this.style.display=\'none\'"><span class="jersey-num">#'+esc(p.shirtnumber||'-')+'</span><div class="sp"><b style="color:#fff">'+esc(p.person)+'</b><div class="muted" style="font-size:11px">'+esc(p.position||'')+'</div></div>'+(p.rate&&Number(p.rate)>0?'<span class="pill gold">★ '+esc(p.rate)+'</span>':'')+'</div>').join('')+'</div></div>';
      html+='<div class="xi-grid">'+subBox(subA,hName)+subBox(subB,aName)+'</div>';
    }
  }else if(dqdDetailSubTab==='stats'){
    if(ov.archive?.title){
      let aid=(ov.archive.scheme||'').match(/(\d+)/)?.[1]||'';
      html+='<div class="news-item'+(aid?' clickable':'')+'" style="background:linear-gradient(90deg,rgba(16,185,129,.16),rgba(6,20,16,.84));border-color:rgba(74,222,128,.35)" '+(aid?'onclick="openDqdArticle(\''+esc(aid)+'\',{title:\''+qEsc(ov.archive.title)+'\'})"':'')+'>'
        +'<div class="row" style="gap:12px">'+(ov.archive.thumb?'<img src="'+esc(ov.archive.thumb)+'" style="width:68px;height:48px;object-fit:cover;border-radius:8px;flex:none">':'')+'<div><span class="pill ok" style="margin-bottom:4px">官方赛后战报</span><div style="font-size:15px;font-weight:700;color:#fff">'+esc(ov.archive.title)+'</div></div></div>'
        +(aid?'<span class="btn-ghost" style="padding:5px 12px;font-size:12px">阅读战报 ›</span>':'')+'</div>';
    }
    let pA=ov.highscorepersons?.team_A_person, pB=ov.highscorepersons?.team_B_person;
    if(pA?.person||pB?.person){
      const mvpCard=(p,teamLbl)=>{
        if(!p?.person)return '';
        return '<div class="mvp-card" onclick="openDqdDetail(\'player\',\''+esc(p.person_id)+'\',{name:\''+qEsc(p.person)+'\',img:\''+esc(p.logo||'')+'\',sub:\''+qEsc(teamLbl)+'\'})">'
          +(p.logo?'<img class="ava" src="'+esc(p.logo)+'" onerror="this.style.display=\'none\'">':'')
          +'<div class="sp" style="min-width:0"><div class="muted" style="font-size:11.5px">'+esc(teamLbl)+' · 本场最高评分</div><div style="font-size:16px;font-weight:700;color:#fff;margin-top:2px">'+esc(p.person)+'</div>'
          +(p.events?.length?'<div class="row" style="margin-top:5px;gap:5px">'+p.events.map(ev=>'<span class="pill ok">'+(ev.event_pic?'<img src="'+esc(ev.event_pic)+'" style="width:13px;height:13px">':'')+esc(ev.minute)+'\'</span>').join('')+'</div>':'')
          +'</div><div class="mvp-rate">'+esc(p.rate||'-')+'</div></div>';
      };
      html+='<div class="sec-head"><span class="bar"></span><h3>🌟 双方本场最佳球员</h3></div><div class="mvp-grid">'+mvpCard(pA,hName)+mvpCard(pB,aName)+'</div>';
    }
    let tend=ov.tendencies?.data||[];
    if(tend.length>=10){
      const W=900,H=116,mid=H/2,bw=Math.max(3,W/tend.length-1.2);
      let bars=tend.map((pt,idx)=>{
        let y=Number(pt.y)||0, x=(idx/tend.length)*W, bh=Math.max(2,(Math.abs(y)/100)*(mid-12)), top=y>=0?(mid-bh):mid, col=y>=0?'#34d399':'#38bdf8', goalDot='';
        if(pt.team_a_goal?.some(g=>g.code==='G'||g.code==='PG'))goalDot+='<circle cx="'+(x+bw/2).toFixed(1)+'" cy="8" r="4" fill="#fde047"/>';
        if(pt.team_b_goal?.some(g=>g.code==='G'||g.code==='PG'))goalDot+='<circle cx="'+(x+bw/2).toFixed(1)+'" cy="'+(H-8)+'" r="4" fill="#fde047"/>';
        return '<rect x="'+x.toFixed(1)+'" y="'+top.toFixed(1)+'" width="'+bw.toFixed(1)+'" height="'+bh.toFixed(1)+'" rx="1.5" fill="'+col+'" opacity=".86"/>'+goalDot;
      }).join('');
      html+='<div class="sec-head"><span class="bar"></span><h3>📈 90 分钟攻防压制走势</h3><span class="pill ok">上(绿)：'+esc(hName)+'</span><span class="pill info">下(蓝)：'+esc(aName)+'</span><span class="pill gold">● 进球时刻</span></div>'
        +'<svg class="tend-svg" viewBox="0 0 '+W+' '+H+'" preserveAspectRatio="none"><line x1="0" y1="'+mid+'" x2="'+W+'" y2="'+mid+'" stroke="rgba(255,255,255,.22)" stroke-width="1"/><line x1="'+(W/2)+'" y1="4" x2="'+(W/2)+'" y2="'+(H-4)+'" stroke="rgba(255,255,255,.15)" stroke-dasharray="4,4"/>'+bars+'</svg>';
    }
    if(statsList.length||evEntries.length){
      const fmtVal=(type,v)=>/率/.test(type)&&!String(v).includes('%')?(v+'%'):String(v??0);
      const sortMin=k=>{let p=String(k).split('+');return Number(p[0]||0)*100+Number(p[1]||0)};
      evEntries.sort((a,b)=>sortMin(a[0])-sortMin(b[0]));
      let statsCard='<div class="glass-panel"><div class="sec-head" style="margin-bottom:10px"><span class="bar"></span><h3>📊 全场技术统计 ('+statsList.length+' 项)</h3></div>'
        +(statsList.length?statsList.map(s=>{
          let va=Number(s.team_A?.value)||0, vb=Number(s.team_B?.value)||0, pa=Number(s.team_A?.per), pb=Number(s.team_B?.per);
          if(!Number.isFinite(pa)||!Number.isFinite(pb)||(pa===0&&pb===0)){let tot=va+vb||1;pa=Math.round(va*100/tot);pb=100-pa}
          return '<div class="mstat-row"><div class="mstat-val'+(va>vb?' lead':'')+'" style="text-align:right">'+esc(fmtVal(s.type,s.team_A?.value))+'</div><div class="mstat-bar left"><i style="width:'+Math.min(100,pa)+'%;background:'+(va>=vb?'#4ade80':'rgba(74,222,128,.45)')+'"></i></div><div class="mstat-lbl">'+esc(s.type)+'</div><div class="mstat-bar"><i style="width:'+Math.min(100,pb)+'%;background:'+(vb>=va?'#38bdf8':'rgba(56,189,248,.45)')+'"></i></div><div class="mstat-val'+(vb>va?' lead-b':'')+'">'+esc(fmtVal(s.type,s.team_B?.value))+'</div></div>';
        }).join(''):'<div class="muted" style="padding:18px;text-align:center">暂无技术统计数据</div>')+'</div>';
      const codeTxt={G:'进球',PG:'点球',OG:'乌龙',YC:'黄牌',RC:'红牌',Y2C:'两黄变一红',SI:'换上',SO:'换下',AS:'助攻'};
      const renderSideEvs=(arr,isHome)=>{
        if(!arr?.length)return '';
        return arr.map(e=>{
          let tag=codeTxt[e.code]||e.reason||'';
          let pHtml=e.person_id?'<span class="ev-player" onclick="openDqdDetail(\'player\',\''+esc(e.person_id)+'\',{name:\''+qEsc(e.person||'')+'\'})">'+esc(e.person||'')+'</span>':'<b>'+esc(e.person||'')+'</b>';
          let pic=e.event_pic?'<img src="'+esc(e.event_pic)+'" onerror="this.style.display=\'none\'">':'';
          let scBadge=e.score?'<span class="pill gold">'+esc(e.score)+'</span>':'';
          let lbl=tag?'<small class="muted">'+esc(tag)+'</small>':'';
          return isHome?('<div>'+scBadge+' '+lbl+' '+pHtml+' '+pic+'</div>'):('<div>'+pic+' '+pHtml+' '+lbl+' '+scBadge+'</div>');
        }).join('');
      };
      let evCard='<div class="glass-panel"><div class="sec-head" style="margin-bottom:10px"><span class="bar"></span><h3>⏱ 比赛关键事件时间轴</h3></div>'
        +(evEntries.length?'<div class="ev-timeline">'+evEntries.map(([minKey,obj])=>'<div class="ev-row"><div class="ev-side home">'+renderSideEvs(obj.teamAEvents,true)+'</div><div class="ev-min">'+esc(minKey)+'\'</div><div class="ev-side">'+renderSideEvs(obj.teamBEvents,false)+'</div></div>').join('')+'</div>':'<div class="muted" style="padding:18px;text-align:center">暂无关键事件记录</div>')+'</div>';
      html+='<div class="stat-comp-grid">'+statsCard+evCard+'</div>';
    }else{
      html+='<div class="glass-panel muted" style="text-align:center;padding:34px">该场比赛尚未开赛，赛后技术统计将在开赛后自动更新。<div style="margin-top:12px"><button class="btn" onclick="dqdDetailSubTab=\'preview\';render()">查看赛前前瞻与两队上轮首发</button></div></div>';
    }
  }else{
    if(gifList.length){
      html+='<div class="sec-head"><span class="bar"></span><h3>🎬 精彩进球与动图集锦 ('+gifList.length+')</h3><span class="muted">点击查看比赛片段</span></div><div class="gif-grid">'+gifList.map(MatchView.cards).join('')+'</div>';



    }
    if(d.relatedNews?.length){
      html+='<div class="sec-head"><span class="bar"></span><h3>📰 赛事相关战报</h3></div><div class="news-list">'+d.relatedNews.slice(0,10).map(n=>'<div class="news-item clickable" onclick="openDqdArticle(\''+esc(n.id)+'\',{title:\''+qEsc(n.title||'')+'\'})"><span>'+esc(n.title||'')+'</span><span class="muted">'+esc(n.time||'')+'</span></div>').join('')+'</div>';
    }
    if(!gifList.length&&!d.relatedNews?.length)html+='<div class="glass-panel muted" style="text-align:center;padding:30px">暂无动图集锦与相关战报。</div>';
  }
  MatchView.stage($(targetBody()),d.kind+':'+d.id,html+'</div>','');
}

function openGifModal(idx){
  let g=MatchView.clips(dqdDetailData?.overview)[idx];
  if(!g)return;
  MatchView.play(g);
}


// ================================================================
// CINEMATIC EDITORIAL MODULE 1: 千球执念 / THE OBSESSION (CR7 · 50000356)
// ================================================================
const CR7_CLUB_CRESTS=[
  {side:'left',file:'sporting.webp',label:'SPORTING CP',cn:'葡萄牙体育',teamId:'50001448'},
  {side:'left',file:'manutd.webp',label:'MANCHESTER<br>UNITED',cn:'曼彻斯特联',teamId:'50000515'},
  {side:'left',file:'realmadrid.webp',label:'REAL<br>MADRID',cn:'皇家马德里',teamId:'50001755'},
  {side:'right',file:'juventus.webp',label:'JUVENTUS',cn:'尤文图斯',teamId:'50001040'},
  {side:'right',file:'alnassr.webp',label:'AL NASSR',cn:'利雅得胜利',teamId:'50002899'},
  {side:'right',file:'portugal.webp',label:'PORTUGAL<br>FPF',cn:'葡萄牙国家队',teamId:'50001540'}
];

let cr7MemeState={
  loading:false,ts:0,player:null,team:null,news:[],
  obsessionSvg:'',visitToken:0,lastVisitToken:-1,
  goalOverride:Number(localStorage.cr7CareerGoalsOverride||0)||0
};

// Generates 44 unique handwritten obsession numbers in 1..990 across upper-sky & lower-flank zones
// Strictly avoids CR7's face, the 6 career crests, the top title, and the central counter. Cached per visit!
function generateCr7GoalField(random=Math.random){
  const between=(low,high)=>low+random()*(high-low);
  const int=(low,high)=>Math.floor(between(low,high+1));
  const used=new Set();
  const marks=[];
  let n=0;
  // Carefully carved exclusion-safe zones:
  // Upper-sky left/right (above crests y:78..252) + lower-flank left/right (below crests y:548..708)
  const bands=[
    [60,540,84,132,4],
    [52,610,152,202,5],
    [64,565,222,262,4],
    [58,520,548,604,5],
    [78,480,626,684,4]
  ];
  for(const side of [-1,1]){
    for(const [x0,x1,y0,y1,count] of bands){
      const dx=(x1-x0)/count;
      for(let j=0;j<count;j++){
        let v;
        do{
          const range=n%7===0?[1,9]:n%3===1?[10,99]:[100,990];
          v=int(range[0],range[1]);
        }while(used.has(v));
        used.add(v);
        const x=Math.round(x0+(j+between(.26,.74))*dx);
        const size=int(20,Math.min(44,Math.floor(dx*.42)));
        const op=between(.14,.42).toFixed(2);
        const w=(String(v).length*.52+.22)*size;
        const type=int(0,10);
        const ink=type===0
          ?('<ellipse cx="0" cy="-2" rx="'+(w*.62).toFixed(1)+'" ry="'+(size*.62).toFixed(1)+'"/>')
          :type<4
            ?('<path d="M-'+(w*.54).toFixed(1)+' '+(size*.44).toFixed(1)+' q '+(w*.5).toFixed(1)+' -4 '+w.toFixed(1)+' 1"/>')
            :type===4
              ?('<path d="M-'+(w*.52).toFixed(1)+' 2 l '+w.toFixed(1)+' -9"/>')
              :'';
        const gx=side<0?x:(1920-x);
        const gy=int(y0,y1);
        const rot=int(-18,12);
        marks.push('<g transform="translate('+gx+' '+gy+') rotate('+rot+')" opacity="'+op+'"'+(n%5===2?' filter="url(#cr7GoalHaze)"':'')+'><text y=".28em" font-size="'+size+'">'+v+'</text><g stroke="#e6e1d5" stroke-width="1.05" fill="none" stroke-linecap="round">'+ink+'</g></g>');
        n++;
      }
    }
  }
  return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 840" preserveAspectRatio="none" aria-hidden="true">'
    +'<defs><filter id="cr7GoalHaze"><feGaussianBlur stdDeviation="1.35"/></filter></defs>'
    +'<g fill="#e6e2d8" text-anchor="middle" font-family="Georgia,Times New Roman,Segoe Print,serif" font-style="italic" font-weight="400">'
    +marks.join('')
    +'</g></svg>';
}

function reshuffleCr7ObsessionField(){
  cr7MemeState.obsessionSvg=generateCr7GoalField();
  let field=$('#cr7ObsessionField');
  if(field)field.innerHTML=cr7MemeState.obsessionSvg;
}

function setArtFontSize(px){
  const el=$('#kymArticleBody');
  if(el)el.style.fontSize=px+'px';
  try{localStorage.kymArtFont=String(px)}catch{}
}

function editCr7CareerGoals(){
  let cur=computeCr7CareerGoals().goals;
  show('<div class="col" style="gap:12px;min-width:360px">'
    +'<div class="row"><h3 style="margin:0;font-size:16px;color:#ddb87b">⚽ 校准 C罗 生涯总进球数</h3><span class="sp"></span><span class="pill gold">当前 '+cur+' / 1000</span></div>'
    +'<div class="muted" style="font-size:12.5px">输入最新正式比赛总进球数（留空或填 0 将恢复懂球帝实时统计）。</div>'
    +'<input id="cr7GoalInput" type="number" min="0" max="1500" value="'+cur+'" style="font-size:20px;font-weight:800;font-family:var(--font-num);text-align:center;padding:10px">'
    +'<div class="row" style="justify-content:flex-end;gap:8px">'
      +'<button type="button" class="btn-ghost" onclick="applyCr7CareerGoals(0)">恢复实时统计</button>'
      +'<button type="button" class="btn" onclick="applyCr7CareerGoals(document.querySelector(\'#cr7GoalInput\')?.value)">保存校准</button>'
    +'</div></div>');
  setTimeout(()=>{const i=$('#cr7GoalInput');if(i){i.focus();i.select()}},40);
}
function applyCr7CareerGoals(val){
  let trimmed=String(val??'').trim();
  if(!trimmed||trimmed==='0'){
    cr7MemeState.goalOverride=0;
    try{localStorage.removeItem('cr7CareerGoalsOverride')}catch{}
  }else{
    let n=Math.max(1,Math.min(1500,Math.floor(Number(trimmed))));
    if(!Number.isFinite(n))return;
    cr7MemeState.goalOverride=n;
    try{localStorage.cr7CareerGoalsOverride=String(n)}catch{}
  }
  $('#info')?.close();
  renderCr7Stage();
  if(typeof showToast==='function')showToast('千球计数已更新',cr7MemeState.goalOverride?('当前校准为 '+cr7MemeState.goalOverride+' 球'):'已恢复懂球帝实时数据','⚽');
}

function computeCr7CareerGoals(){
  let sr=cr7MemeState.player?.statsRaw||{};
  let totalRows=Array.isArray(sr.total)?sr.total:[];
  let intlRows=Array.isArray(sr.international)?sr.international:[];
  let curRow=totalRows[0]||null;
  let pick=(row,title)=>row?.list?.find(x=>x.title===title)?.value;
  let sApps=pick(curRow,'出场')||'—';
  let sGoals=Number(pick(curRow,'进球')||0)||0;
  let sAssists=Number(pick(curRow,'助攻')||0)||0;
  if(cr7MemeState.goalOverride>0){
    return {goals:cr7MemeState.goalOverride,source:'手动校准',sApps,sGoals,sAssists};
  }
  // Live exact sum from Dongqiudi: club official goals (statsRaw.total = 844) + Portugal NT goals (statsRaw.international = 147) = 991!
  let clubSum=totalRows.reduce((acc,r)=>acc+(Number(pick(r,'进球')||0)||0),0);
  let ntSum=intlRows.reduce((acc,r)=>{
    let tn=r?.team?.name||'';
    if(!tn.includes('葡萄牙'))return acc;
    return acc+(Number(r?.base_info?.goals||0)||0);
  },0);
  if(clubSum>=750&&ntSum>=100){
    return {goals:clubSum+ntSum,source:'懂球帝实时生涯('+clubSum+'俱乐部+'+ntSum+'国家队)',sApps,sGoals,sAssists};
  }
  if(clubSum>=750){
    return {goals:clubSum+147,source:'懂球帝俱乐部+葡萄牙队',sApps,sGoals,sAssists};
  }
  // Verified live official tally baseline while loading (2026-12-18: 991 goals)
  return {goals:991,source:'生涯实时基线',sApps,sGoals,sAssists};
}

function formatDqdUtcToBjShort(raw){
  if(!raw)return '—';
  let s=String(raw).trim();
  let m=s.match(/^(\d{4})[-./](\d{1,2})[-./](\d{1,2})(?:[\sT]+(\d{1,2}):(\d{1,2}))?/);
  if(!m)return s.slice(5,10).replace('-','.');
  let y=Number(m[1]),mo=Number(m[2])-1,d=Number(m[3]),hh=Number(m[4]||0),mm=Number(m[5]||0);
  // Dongqiudi Nuxt scheduleList startTime is UTC; add +8h for Beijing time display
  let bj=new Date(Date.UTC(y,mo,d,hh+8,mm));
  return String(bj.getUTCMonth()+1).padStart(2,'0')+'.'+String(bj.getUTCDate()).padStart(2,'0');
}

async function loadCr7MemeData(force=false){
  if(cr7MemeState.loading)return;
  if(!force&&!cr7MemeState.obsessionSvg){
    cr7MemeState.obsessionSvg=generateCr7GoalField();
  }
  if(!force&&cr7MemeState.ts&&(Date.now()-cr7MemeState.ts)<300000&&cr7MemeState.player&&cr7MemeState.team){
    if(dqdTab==='cr7')renderCr7Stage();
    return;
  }
  cr7MemeState.loading=true;
  if(dqdTab==='cr7')renderCr7Stage();
  try{
    let [pRes,tRes,schRes]=await Promise.all([
      invoke('dqd_detail',{kind:'player',id:'50000356'}).catch(()=>null),
      invoke('dqd_detail',{kind:'team',id:'50002899'}).catch(()=>null),
      invoke('dqd_ranking_data',{kind:'team_schedule',cid:'50002899'}).catch(()=>null)
    ]);
    if(pRes?.html)cr7MemeState.player=parseDqdHtml('player',pRes.html,{name:'C罗',enName:'Cristiano Ronaldo'});
    if(tRes?.html){
      cr7MemeState.team=parseDqdHtml('team',tRes.html,{name:'利雅得胜利'});
      let tNews=Array.isArray(cr7MemeState.team?.news)?cr7MemeState.team.news:[];
      // Prioritize CR7 / 1000-goal related articles from Al-Nassr's live Dongqiudi feed
      let cr7First=tNews.filter(n=>/C罗|罗纳尔多|千球|总裁|阿伟罗/i.test(n.title||''));
      let rest=tNews.filter(n=>!/C罗|罗纳尔多|千球|总裁|阿伟罗/i.test(n.title||''));
      cr7MemeState.news=[...cr7First,...rest].slice(0,12);
    }
    // Always merge dedicated Al-Nassr season schedule so upcoming 3 fixtures are never empty!
    let apiSched=Array.isArray(schRes?.list)?schRes.list:(Array.isArray(schRes?.data)?schRes.data:[]);
    if(apiSched.length){
      if(!cr7MemeState.team)cr7MemeState.team={schedule:[],news:[]};
      cr7MemeState.team.schedule=apiSched.map(m=>({
        matchId:String(m.match_id||m.id||''),
        competition:m.competition_name||m.competition||'',
        startTime:m.start_play||m.start_time||'',
        status:m.status||(m.fs_A!==''&&m.fs_A!=null?'Played':'Fixture'),
        home:m.team_A_name||m.home||'',
        away:m.team_B_name||m.away||'',
        team_A_name:m.team_A_name||'',
        team_B_name:m.team_B_name||''
      }));
    }
    cr7MemeState.ts=Date.now();
  }catch{}
  finally{
    cr7MemeState.loading=false;
    if(appMode==='hub'&&dqdTab==='cr7')renderCr7Stage();
  }
}

function getCr7ExactAge(){
  const dob=new Date('1985-02-05T00:00:00+08:00');
  const nowD=new Date();
  let years=nowD.getFullYear()-dob.getFullYear();
  let lastBday=new Date(nowD.getFullYear(),1,5);
  if(nowD<lastBday){years--;lastBday=new Date(nowD.getFullYear()-1,1,5)}
  let days=Math.floor((nowD-lastBday)/86400000);
  return {years,days};
}

function triggerEditorialReveal(stageId){
  let el=document.getElementById(stageId);
  if(!el)return;
  el.classList.remove('ed-reveal');
  void el.offsetWidth;
  el.classList.add('ed-reveal');
}

let cr7BreathHandle=null;
function destroyCr7Effects(){
  if(cr7BreathHandle){
    try{cr7BreathHandle.destroy()}catch{}
    cr7BreathHandle=null;
  }
}

function renderCr7Stage(){
  let el=$('#cr7Stage');
  if(!el)return;
  let st=cr7MemeState;
  if(!st.obsessionSvg)st.obsessionSvg=generateCr7GoalField();

  let age=getCr7ExactAge();
  let stat=computeCr7CareerGoals();
  let goals=stat.goals;
  let target=1000;
  let diff=Math.max(0,target-goals);
  let pct=Math.min(100,Math.max(0,(goals/target)*100)).toFixed(2);

  // Upcoming 3 Al-Nassr fixtures from live Dongqiudi scheduleList (st.team.schedule)
  let rawSched=(st.team?.schedule||st.team?.matches||[]).filter(m=>m&&(m.home||m.team_A_name||m.away||m.team_B_name));
  let upcoming=rawSched.filter(m=>{
    let status=String(m.status||'');
    if(status==='Fixture'||status==='Playing'||status==='Postponed')return true;
    let hasSc=(m.homeScore!==''&&m.homeScore!=null&&m.awayScore!==''&&m.awayScore!=null&&status==='Played');
    return !hasSc&&status!=='Played';
  });
  let displayMatches=(upcoming.length?upcoming:rawSched.slice(-3)).slice(0,3);

  let fixturesHtml='';
  if(st.loading&&!displayMatches.length){
    fixturesHtml='<div class="cr7-empty-row">正在同步利雅得胜利近期赛程…</div>';
  }else if(!displayMatches.length){
    fixturesHtml='<div class="cr7-empty-row">暂无即将开赛的利雅得胜利赛程 · 点击右上角刷新</div>';
  }else{
    fixturesHtml=displayMatches.map(m=>{
      let mid=String(m.id||m.match_id||'').replace(/\D/g,'');
      let hNm=m.home||m.team_A_name||m.home_name||'—';
      let aNm=m.away||m.team_B_name||m.away_name||'—';
      let dtShort=formatDqdUtcToBjShort(m.startTime||m.start_play||m.time||m.date||'');
      let comp=m.competition||m.competition_name||m.match_name||'沙特联';
      let isPlayed=String(m.status||'')==='Played';
      let midTxt=isPlayed?(String(m.homeScore??'')+'-'+String(m.awayScore??'')):'vs';
      let click=mid?'onclick="openDqdDetail(\'match\',\''+esc(mid)+'\',{name:\''+qEsc(hNm+' vs '+aNm)+'\',home:\''+qEsc(hNm)+'\',away:\''+qEsc(aNm)+'\'})"':'';
      return '<div class="cr7-fix-row'+(mid?' click':'')+'" '+click+'>'
        +'<span class="cr7-fix-dt">'+esc(dtShort)+'</span>'
        +'<span class="cr7-fix-comp">'+esc(comp)+'</span>'
        +'<span class="cr7-fix-home">'+esc(hNm)+'</span>'
        +'<span class="cr7-fix-vs">'+esc(midTxt)+'</span>'
        +'<span class="cr7-fix-away">'+esc(aNm)+'</span>'
      +'</div>';
    }).join('');
  }

  // Latest 3 CR7 / Al-Nassr news items from Dongqiudi
  let displayNews=(st.news||[]).slice(0,3);
  let newsHtml='';
  if(st.loading&&!displayNews.length){
    newsHtml='<div class="cr7-empty-row">正在同步阿伟罗最新场外趣闻…</div>';
  }else if(!displayNews.length){
    newsHtml='<div class="cr7-empty-row">暂无相关资讯 · 点击右上角刷新</div>';
  }else{
    newsHtml=displayNews.map(n=>{
      let id=String(n.id||n.article_id||'').replace(/\D/g,'');
      let title=stripHtml(n.title||'');
      let click=id?'onclick="openDqdArticle(\''+esc(id)+'\',{title:\''+qEsc(title)+'\'})"':'';
      return '<div class="cr7-news-row'+(id?' click':'')+'" '+click+'>'
        +'<span class="cr7-news-title">'+esc(title)+'</span>'
        +'<span class="cr7-news-arr">↗</span>'
      +'</div>';
    }).join('');
  }

  // Data can arrive several times per visit. Keep the breathing clock, GL
  // context, focused controls and random number field alive during updates.
  const meta=age.years+'岁'+age.days+'天 · 本季 '+stat.sGoals+'球 '+stat.sAssists+'助';
  const calibration='当前统计来源：'+stat.source+'（点击可手动校准）';
  const delta=diff>0?'距千球还差 <em>'+diff+'</em> 球':'千球执念达成';
  if(cr7BreathHandle && el.querySelector('#cr7PortraitWrap')){
    el.querySelector('.cr7-util-meta').textContent=meta;
    el.querySelector('[data-cr7-calibrate]').title=calibration;
    el.querySelector('#cr7GoalsNum').textContent=goals;
    el.querySelector('.cr7-track i').style.width=pct+'%';
    el.querySelector('.cr7-delta').innerHTML=delta;
    el.querySelector('.cr7-fix-list').innerHTML=fixturesHtml;
    el.querySelector('.cr7-news-list').innerHTML=newsHtml;
    return;
  }
  destroyCr7Effects();
  let leftCrests=CR7_CLUB_CRESTS.filter(c=>c.side==='left').map(c=>
    '<button type="button" class="cr7-crest" onclick="openDqdDetail(\'team\',\''+c.teamId+'\',{name:\''+qEsc(c.cn)+'\'})" title="查看'+esc(c.cn)+'俱乐部档案">'
      +'<img src="assets/cr7/crests/'+c.file+'" alt="'+esc(c.cn)+'">'
      +'<span>'+c.label+'</span>'
    +'</button>'
  ).join('');
  let rightCrests=CR7_CLUB_CRESTS.filter(c=>c.side==='right').map(c=>
    '<button type="button" class="cr7-crest" onclick="openDqdDetail(\'team\',\''+c.teamId+'\',{name:\''+qEsc(c.cn)+'\'})" title="查看'+esc(c.cn)+'俱乐部档案">'
      +'<img src="assets/cr7/crests/'+c.file+'" alt="'+esc(c.cn)+'">'
      +'<span>'+c.label+'</span>'
    +'</button>'
  ).join('');

  el.innerHTML=''
    +'<div class="cr7-canvas">'
      +'<div class="cr7-bg-layer"></div>'
      +'<div class="cr7-mist-layer"></div>'
      +'<div class="cr7-grain-layer"></div>'

      // Ultra-minimal borderless top-right secondary toolbar
      +'<div class="cr7-util-bar">'
        +'<span class="cr7-util-meta" title="当前年龄与本赛季懂球帝数据">'+esc(meta)+'</span>'
        +'<button type="button" onclick="openDqdDetail(\'player\',\'50000356\',{name:\'C罗\',enName:\'Cristiano Ronaldo\'})" title="查看 C罗 完整球员档案">档案</button>'
        +'<button type="button" data-cr7-calibrate onclick="editCr7CareerGoals()" title="'+esc(calibration)+'">校准</button>'
        +'<button type="button" onclick="reshuffleCr7ObsessionField()" title="重新生成背景手写执念数字">换数</button>'
        +'<button type="button" onclick="KymStudio?.openMemePoster(\'cr7\')" title="一键生成高清千球执念海报发群">海报</button>'
        +'<button type="button" onclick="if(window.SevenMotion)SevenMotion.playCr7({force:true})" title="重播阿伟罗入场动画">重播</button>'
        +'<button type="button" onclick="loadCr7MemeData(true)" title="刷新懂球帝实时赛程与新闻">刷新</button>'
      +'</div>'

      // Upper Hero Stage
      +'<div class="cr7-scene">'
        +'<h1 class="cr7-ed-title">阿伟罗今天进球了吗？</h1>'
        +'<div class="cr7-giant-1000" aria-hidden="true">1000</div>'
        +'<div class="cr7-obsession-field" id="cr7ObsessionField">'+st.obsessionSvg+'</div>'

        +'<div class="cr7-crests cr7-crests-left">'+leftCrests+'</div>'
        +'<div class="cr7-crests cr7-crests-right">'+rightCrests+'</div>'

        +'<div class="cr7-hero-portrait" id="cr7PortraitWrap">'
          +'<img class="cr7-hero-img" id="cr7HeroImg" src="assets/cr7/ronaldo.webp" alt="Cristiano Ronaldo">'
        +'</div>'

        +'<div class="cr7-counter">'
          +'<div class="cr7-latin">CRISTIANO&nbsp;&nbsp;&nbsp;RONALDO</div>'
          +'<div class="cr7-goal-label">生涯总进球</div>'
          +'<div class="cr7-goal-amount">'
            +'<strong id="cr7GoalsNum">'+goals+'</strong>'
            +'<span class="cr7-goal-slash">/</span>'
            +'<em class="cr7-goal-target">'+target+'</em>'
          +'</div>'
          +'<div class="cr7-track"><i style="width:'+pct+'%"></i></div>'
          +'<div class="cr7-delta">'+delta+'</div>'
        +'</div>'
      +'</div>'

      // Bottom Frosted Glass Bar (16-18% height)
      +'<div class="cr7-footer">'
        +'<div class="cr7-fcol">'
          +'<div class="cr7-fhdr">'
            +'<svg class="cr7-fico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3" y="4" width="18" height="17" rx="2"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="16" y1="2" x2="16" y2="6"/></svg>'
            +'<h2>利雅得胜利 · 近期赛程</h2>'
          +'</div>'
          +'<div class="cr7-fix-list">'+fixturesHtml+'</div>'
        +'</div>'
        +'<div class="cr7-fcol cr7-fcol-news">'
          +'<div class="cr7-fhdr">'
            +'<svg class="cr7-fico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M4 5h16v14H4z"/><line x1="8" y1="9" x2="16" y2="9"/><line x1="8" y1="13" x2="14" y2="13"/></svg>'
            +'<h2>场外趣闻</h2>'
          +'</div>'
          +'<div class="cr7-news-list">'+newsHtml+'</div>'
        +'</div>'
      +'</div>'
    +'</div>';

  if(window.KymCr7Breath){
    let wrap=$('#cr7PortraitWrap'), imgEl=$('#cr7HeroImg');
    if(wrap&&imgEl)cr7BreathHandle=window.KymCr7Breath.mount(wrap,imgEl,{strength:1.0});
  }
}

// ================================================================
// CINEMATIC EDITORIAL MODULE 2: 老特拉福德的诅咒 (Man Utd · 50000515)
// ================================================================
const UTD_PAST_MANAGERS=[
  {rank:'01',side:'left',file:'solskjaer.webp',name:'索尔斯克亚',from:'2018.12.19',to:'2021.11.21',days:'1,068',years:'2.92',cups:0},
  {rank:'02',side:'left',file:'mourinho.webp',name:'穆里尼奥',from:'2016.05.27',to:'2018.12.18',days:'935',years:'2.56',cups:3},
  {rank:'03',side:'left',file:'ten-hag.webp',name:'滕哈赫',from:'2022.05.23',to:'2024.10.28',days:'889',years:'2.43',cups:2},
  {rank:'04',side:'right',file:'van-gaal.webp',name:'范加尔',from:'2014.07.16',to:'2016.05.23',days:'677',years:'1.85',cups:1},
  {rank:'05',side:'right',file:'amorim.webp',name:'阿莫林',from:'2024.11.11',to:'2026.01.05',days:'420',years:'1.15',cups:0},
  {rank:'06',side:'right',file:'carrick.webp',name:'卡里克',from:'2026.01.13',to:'2026.11.12',days:'303',years:'0.83',cups:0}
];

let utdMemeState={
  loading:false,ts:0,
  coachName:'波切蒂诺',
  coachEn:'MAURICIO POCHETTINO',
  coachImg:'',
  coachStart:localStorage.utdCoachStart||'2026-11-18',
  history:[],news:[],
  tickerIdx:0,tickerPaused:false,lastDays:-1
};
let utdTickTimer=null;
let utdNewsTimer=null;
let utdRainHandle=null;

function destroyUtdEffects(){
  if(utdRainHandle){
    try{utdRainHandle.destroy()}catch{}
    utdRainHandle=null;
  }
}

function setUtdCoachStart(iso){
  if(!iso||!/^\d{4}-\d{2}-\d{2}$/.test(iso))return;
  utdMemeState.coachStart=iso;
  localStorage.utdCoachStart=iso;
  utdMemeState.lastDays=-1;
  updateUtdClockDom(true);
  let lbl=$('#utdStartDateText');
  if(lbl)lbl.textContent=iso.replaceAll('-','.');
}

function calcUtdTenure(iso){
  let startMs=Date.parse((iso||'2026-11-18')+'T00:00:00+08:00');
  if(!Number.isFinite(startMs))startMs=Date.parse('2026-11-18T00:00:00+08:00');
  let diff=Math.max(0,Date.now()-startMs);
  let days=Math.floor(diff/86400000);
  let hrs=Math.floor((diff%86400000)/3600000);
  let mins=Math.floor((diff%3600000)/60000);
  let secs=Math.floor((diff%60000)/1000);
  return {
    days,
    hms:String(hrs).padStart(2,'0')+' : '+String(mins).padStart(2,'0')+' : '+String(secs).padStart(2,'0')
  };
}

function buildUtdFlipDigitsHtml(days,animate){
  let n=Math.max(0,Math.floor(Number(days)||0));
  let s=String(n).padStart(3,'0');
  let rawLen=String(n).length;
  let leadCnt=Math.max(0,s.length-rawLen);
  let cls='utd-cal-multi d'+s.length;
  return '<div class="'+cls+'">'
    +[...s].map((ch,idx)=>'<i class="utd-mflap'+(idx<leadCnt?' is-lead':'')+(animate?' flipping':'')+'"><span>'+ch+'</span></i>').join('')
  +'</div>';
}

function updateUtdClockDom(forceFlip=false){
  let t=calcUtdTenure(utdMemeState.coachStart);
  let clockEl=$('#utdCalClock');
  if(clockEl)clockEl.textContent=t.hms;
  if(forceFlip||utdMemeState.lastDays!==t.days){
    let animate=(utdMemeState.lastDays!==-1&&utdMemeState.lastDays!==t.days)||forceFlip;
    utdMemeState.lastDays=t.days;
    let daysEl=$('#utdCalDigits');
    if(daysEl)daysEl.innerHTML=buildUtdFlipDigitsHtml(t.days,animate);
  }
}

function stepUtdNewsTicker(delta=1){
  let list=utdMemeState.news||[];
  if(!list.length)return;
  utdMemeState.tickerIdx=(utdMemeState.tickerIdx+delta+list.length)%list.length;
  renderUtdTickerItem();
}

function renderUtdTickerItem(){
  let slot=$('#utdTickerSlot');
  if(!slot)return;
  let list=utdMemeState.news||[];
  if(!list.length){
    slot.innerHTML='<span class="utd-ticker-text">老特拉福德的帅位，今天还稳吗？</span>';
    return;
  }
  let n=list[utdMemeState.tickerIdx%list.length];
  let id=String(n.id||n.article_id||'').replace(/\D/g,'');
  let title=stripHtml(n.title||'');
  let tm=n.display_time||n.published_at||'';
  let click=id?'onclick="openDqdArticle(\''+esc(id)+'\',{title:\''+qEsc(title)+'\'})"':'';
  slot.innerHTML='<button type="button" class="utd-ticker-btn" '+click+'>'
    +'<span class="utd-ticker-text">'+esc(title)+'</span>'
    +(tm?'<small class="utd-ticker-tm">'+esc(tm)+'</small>':'')
  +'</button>';
}

async function loadUtdMemeData(force=false){
  if(utdMemeState.loading)return;
  if(!force&&utdMemeState.ts&&(Date.now()-utdMemeState.ts)<300000&&utdMemeState.news.length){
    if(dqdTab==='utd')renderUtdStage();
    return;
  }
  utdMemeState.loading=true;
  if(dqdTab==='utd')renderUtdStage();
  try{
    let [teamRes,memRes,detRes]=await Promise.all([
      invoke('dqd_detail',{kind:'team',id:'50000515'}).catch(()=>null),
      invoke('dqd_team_members_v2',{id:'50000515'}).catch(()=>invoke('dqd_team_members',{id:'50000515'}).catch(()=>null)),
      invoke('dqd_team_detail',{id:'50000515'}).catch(()=>null)
    ]);
    if(teamRes?.html){
      let parsedTeam=parseDqdHtml('team',teamRes.html,{name:'曼联'});
      if(Array.isArray(parsedTeam?.news)&&parsedTeam.news.length){
        utdMemeState.news=parsedTeam.news.slice(0,24);
      }
    }
    let coachGrp=(memRes?.data?.list||[]).find(g=>(g.title||'').includes('教练'));
    let headCoach=coachGrp?.data?.[0];
    if(headCoach?.person_name){
      utdMemeState.liveCoachName=headCoach.person_name;
      utdMemeState.liveCoachChanged=!String(headCoach.person_name).includes('波切蒂诺');
      utdMemeState.coachName=headCoach.person_name;
      utdMemeState.coachImg=headCoach.person_logo||'';
      if(headCoach.person_en_name)utdMemeState.coachEn=String(headCoach.person_en_name).toUpperCase();
    }
    let hc=Array.isArray(detRes?.history_coach)?detRes.history_coach:[];
    utdMemeState.history=hc.slice(0,8);
    utdMemeState.ts=Date.now();
  }catch{}
  finally{
    utdMemeState.loading=false;
    if(appMode==='hub'&&dqdTab==='utd')renderUtdStage();
  }
}

function renderUtdStage(){
  let el=$('#utdStage');
  if(!el)return;
  destroyUtdEffects();
  let st=utdMemeState;
  let ten=calcUtdTenure(st.coachStart);
  st.lastDays=ten.days;

  const trophySvg='<svg class="utd-cup-ico" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6 3h12v4c0 3.1-2.2 5.7-5 6.3V17h3v2H8v-2h3v-3.7C8.2 12.7 6 10.1 6 7V3zm-3 2h2v3c0 1.4.4 2.7 1.1 3.8C4.3 11.2 3 9.5 3 7.5V5zm18 0v2.5c0 2-1.3 3.7-3.1 4.3.7-1.1 1.1-2.4 1.1-3.8V5h2z"/></svg>';

  const renderCoachCard=m=>
    '<div class="utd-coach-card">'
      +'<img class="utd-coach-img" src="assets/utd/'+m.file+'" alt="'+esc(m.name)+'">'
      +'<div class="utd-coach-info">'
        +'<div class="utd-coach-top"><em>'+m.rank+'</em><h4>'+esc(m.name)+'</h4></div>'
        +'<div class="utd-coach-dates">'+m.from+' — '+m.to+'</div>'
        +'<div class="utd-coach-stats">'
          +'<strong>'+m.days+'</strong><span class="utd-u">天</span>'
          +'<i class="utd-sep">|</i>'
          +'<span class="utd-yr">'+m.years+' 年</span>'
          +'<i class="utd-sep">|</i>'
          +'<span class="utd-cups">'+trophySvg+m.cups+'</span>'
        +'</div>'
      +'</div>'
    +'</div>';

  let leftCards=UTD_PAST_MANAGERS.filter(m=>m.side==='left').map(renderCoachCard).join('');
  let rightCards=UTD_PAST_MANAGERS.filter(m=>m.side==='right').map(renderCoachCard).join('');

  el.innerHTML=''
    +'<div class="utd-canvas">'
      // Strict Z-order back to front: stadium -> shoulder red mist & centered watermark -> Ferguson shadow -> background rain -> figures -> title/name/calendar -> controls
      +'<div class="utd-bg-layer"></div>'
      +'<div class="utd-shoulder-glow" aria-hidden="true"></div>'
      +'<img class="utd-watermark" src="assets/utd/manutd-watermark.webp" alt="" aria-hidden="true">'
      +'<img class="utd-ferguson" src="assets/utd/ferguson.webp" alt="" aria-hidden="true">'
      +'<div class="utd-rain-layer" id="utdRainHost" aria-hidden="true"></div>'

      // Minimal top-right utility toolbar
      +'<div class="utd-util-bar">'
        +'<button type="button" onclick="KymStudio?.openMemePoster(\'utd\')" title="一键生成高清生存日历海报发群">生成海报</button>'
        +'<button type="button" onclick="KymStudio?.toggleAmbient()" title="开启/关闭雨夜氛围音与翻页声">雨夜音效</button>'
        +'<button type="button" onclick="openDqdDetail(\'team\',\'50000515\',{name:\'曼联\'})" title="查看曼联俱乐部资料">曼联档案</button>'
        +'<button type="button" onclick="if(window.SevenMotion)SevenMotion.playUtd({force:true})" title="重播红魔下课入场动画">重播动画</button>'
        +'<button type="button" onclick="loadUtdMemeData(true)" title="刷新曼联主帅与新闻数据">刷新</button>'
      +'</div>'

      // Top-Center Editorial Header
      +'<div class="utd-ed-hdr">'
        +'<div class="utd-eyebrow">OLD&nbsp;&nbsp;TRAFFORD</div>'
        +'<h1 class="utd-ed-title">曼联今天换帅了吗？</h1>'
        +'<div class="utd-status-line'+(st.liveCoachChanged?' sacked':'')+'"><i class="utd-status-dot"></i><span>'+(st.liveCoachChanged?('🚨 突发！已换帅 · 现任 '+esc(st.liveCoachName)):(st.liveCoachName?('暂时没有 · 懂球帝监测在任：'+esc(st.liveCoachName)):'暂时没有'))+'</span></div>'
      +'</div>'

      // Center Hero: Pochettino cutout + Coat-Lapel Nameplate
      +'<img class="utd-hero-portrait" src="assets/utd/pochettino.webp" alt="'+esc(st.coachName)+'">'
      +'<div class="utd-manager-name">'
        +'<div class="utd-mn-cn">'+esc(st.coachName)+'</div>'
        +'<div class="utd-mn-en">'+esc(st.coachEn)+'</div>'
      +'</div>'

      // Flanking 6 Past Managers (Frosted Glass Cards with Breakout Portraits)
      +'<div class="utd-rank utd-rank-left">'
        +'<h2 class="utd-rank-hdr">执教时长排行 <em>01 — 03</em></h2>'
        +leftCards
      +'</div>'
      +'<div class="utd-rank utd-rank-right">'
        +'<h2 class="utd-rank-hdr">历任主帅 <em>04 — 06</em></h2>'
        +rightCards
      +'</div>'

      // Photorealistic Mechanical Flip Calendar (united/calendar.png 1672x941 base + live DOM overlay)
      +'<div class="utd-calendar">'
        +'<b class="utd-cal-title">曼联主帅生存日历</b>'
        +'<div class="utd-cal-digits" id="utdCalDigits">'+buildUtdFlipDigitsHtml(ten.days,false)+'</div>'
        +'<span class="utd-cal-unit">天</span>'
        +'<time class="utd-cal-clock" id="utdCalClock">'+ten.hms+'</time>'
        +'<div class="utd-cal-start">'
          +'<span>上任日期</span>'
          +'<label class="utd-start-picker" title="点击修改现任主帅上任日期">'
            +'<b id="utdStartDateText">'+esc(st.coachStart.replaceAll('-','.'))+'</b>'
            +'<input type="date" value="'+esc(st.coachStart)+'" onchange="setUtdCoachStart(this.value)">'
          +'</label>'
        +'</div>'
      +'</div>'

      // Bottom Horizontal News Ticker Bar (~54px)
      +'<div class="utd-ticker" onmouseenter="utdMemeState.tickerPaused=true" onmouseleave="utdMemeState.tickerPaused=false">'
        +'<div class="utd-ticker-badge">'
          +'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="2.2" fill="currentColor"/><path d="M8.5 8.5a5 5 0 0 0 0 7M15.5 8.5a5 5 0 0 1 0 7M5.5 5.5a9.5 9.5 0 0 0 0 13M18.5 5.5a9.5 9.5 0 0 1 0 13"/></svg>'
          +'<span>曼联趣闻</span>'
        +'</div>'
        +'<span class="utd-ticker-div"></span>'
        +'<div class="utd-ticker-slot" id="utdTickerSlot"></div>'
        +'<div class="utd-ticker-nav">'
          +'<button type="button" onclick="stepUtdNewsTicker(-1)" title="上一条">‹</button>'
          +'<button type="button" onclick="stepUtdNewsTicker(1)" title="下一条">›</button>'
        +'</div>'
      +'</div>'
    +'</div>';

  renderUtdTickerItem();

  // Mount real animated background rain strictly behind figures & cards (density scaled on smaller viewports)
  if(window.KymAtmosphere&&typeof window.KymAtmosphere.rain==='function'){
    let rainHost=$('#utdRainHost');
    if(rainHost){
      let density=window.innerWidth<=1440?0.65:1.0;
      utdRainHandle=window.KymAtmosphere.rain(rainHost,density);
    }
  }

  // DOM-only 1-second live timer (never re-renders full page!)
  if(!utdTickTimer){
    utdTickTimer=setInterval(()=>{
      if(appMode!=='hub'||dqdTab!=='utd')return;
      updateUtdClockDom(false);
    },1000);
  }
  // Auto-rotate Man Utd news ticker every 4.5s (pauses on hover)
  if(!utdNewsTimer){
    utdNewsTimer=setInterval(()=>{
      if(appMode!=='hub'||dqdTab!=='utd'||utdMemeState.tickerPaused)return;
      if((utdMemeState.news||[]).length>1)stepUtdNewsTicker(1);
    },4500);
  }
}

// openHubTab already chose the numbers. Do not reshuffle behind a clearing wipe.
window.addEventListener('kym:stage-revealed',e=>{
  if(e?.detail==='cr7'){
    if(appMode==='hub'&&dqdTab==='cr7')triggerEditorialReveal('cr7Stage');
  }else if(e?.detail==='utd'){
    if(dqdTab==='utd')triggerEditorialReveal('utdStage');
  }
});

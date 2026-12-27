// ================================================================
// DQD-PRO · 全量懂球帝数据增强 + 窗口/桌面端交互优化引擎
// ================================================================
const DqdPro=(()=>{
  const arr=v=>Array.isArray(v)?v:[];
  const fmtNum=v=>{const n=Number(v);return Number.isFinite(n)?Math.round(n).toLocaleString('en-US'):'0'};
  const fmtEur=raw=>{
    const n=Number(String(raw||'').replace(/[^\d.]/g,''));
    if(!Number.isFinite(n)||n<=0)return '';
    if(n>=1e8)return '€'+(n/1e8).toFixed(2)+'亿';
    if(n>=1e4)return '€'+Math.round(n/1e4)+'万';
    return '€'+n;
  };

  // ================================================================
  // 1. PLAYER FULL HONORS (UN-TRUNCATED), MARKET VALUE SVG, TRAITS & INJURIES
  // ================================================================
  let honorFilter='all';
  const expandedHonors=new Set();
  const INDIV_RE=/金球|世界足球先生|最佳球员|最佳射手|金靴|银靴|铜靴|最佳阵容|最佳新人|金童|普斯卡什|最佳门将|雅辛|MVP|月最佳|赛季最佳|劳伦斯|环球足球|欧洲最佳|足坛传奇|先生|射手王|助攻王|最佳前锋|最佳中场|最佳后卫|年度最佳|足球小姐/i;

  function mergePlayerJson(parsed, jsonDet){
    if(!jsonDet||typeof jsonDet!=='object')return parsed;
    const base=jsonDet.base_info||{};
    parsed.base={...(parsed.base||{}),...base};
    if(!parsed.title&&base.person_name)parsed.title=base.person_name;

    // Merge ALL honor arrays: honor_info + trophy_info + player_trophy_info + trainer_honor_info + existing HTML honors
    const byName=new Map();
    const upsert=(rawName, logo, times, imp, entries, forcedCat='')=>{
      const name=String(rawName||'').trim();
      if(!name)return;
      const key=name.replace(/\s+/g,'').toLowerCase();
      const normEntries=arr(entries).map(x=>({
        season:String(x?.season_name||x?.season||x?.year||'').trim(),
        team:String(x?.team_name||x?.team||'').trim(),
        comp:String(x?.competition_name||'').trim()
      })).filter(x=>x.season||x.team||x.comp);
      const tCount=Math.max(Number(times)||0, normEntries.length, 1);
      const cat=forcedCat||(INDIV_RE.test(name)?'individual':'team');
      const cur=byName.get(key);
      if(!cur){
        byName.set(key,{name,logo:logo||'',times:tCount,importance:Number(imp)||0,cat,entries:normEntries});
      }else{
        if(!cur.logo&&logo)cur.logo=logo;
        cur.times=Math.max(cur.times,tCount);
        cur.importance=Math.max(cur.importance,Number(imp)||0);
        if(normEntries.length>cur.entries.length)cur.entries=normEntries;
      }
    };

    const hasCanonicalHonor=arr(jsonDet.honor_info).length>0;
    for(const h of arr(jsonDet.honor_info))upsert(h.name,h.logo,h.times,h.importance,h.honor_list);
    if(!hasCanonicalHonor){
      for(const t of arr(jsonDet.trophy_info))upsert(t.competition_name||t.name,t.trophy_img||t.logo,t.times,50,t.lists||t.honor_list);
      for(const h of arr(parsed.honors))upsert(h.name||h.competition_name,h.logo||h.trophy_img,h.times,h.importance||20,h.honor_list||h.lists);
    }
    for(const t of arr(jsonDet.player_trophy_info))upsert(t.competition_name||t.name,t.trophy_img||t.logo,t.times,60,t.lists||t.honor_list,'individual');
    for(const t of arr(jsonDet.trainer_honor_info))upsert(t.name||t.competition_name,t.logo||t.trophy_img,t.times,40,t.honor_list||t.lists);

    parsed.honors=[...byName.values()].sort((a,b)=>(b.importance-a.importance)||(b.times-a.times));
    parsed.totalHonorsCount=parsed.honors.reduce((s,h)=>s+(Number(h.times)||1),0);

    // Full transfers (never slice!)
    if(arr(jsonDet.transfer_info).length)parsed.transfers=jsonDet.transfer_info;
    // Historical market values (year -> records[])
    if(jsonDet.history_market_values&&typeof jsonDet.history_market_values==='object'){
      const pts=[];
      for(const [yr,list] of Object.entries(jsonDet.history_market_values)){
        for(const r of arr(list)){
          const val=Number(r.market_value);
          if(!Number.isFinite(val)||val<=0)continue;
          pts.push({
            year:yr,date:r.record_date||yr,val,
            text:r.market_value_text||fmtEur(val),
            age:r.age||'',
            team:r.team_info?.short_name||r.team_info?.name||'',
            teamLogo:r.team_info?.logo||''
          });
        }
      }
      pts.sort((a,b)=>String(a.date).localeCompare(String(b.date)));
      parsed.marketHistory=pts;
    }
    // Complete injury records
    const inj=arr(jsonDet.injury_records?.history||jsonDet.injury_records);
    if(inj.length)parsed.injuries=inj;
    // Technical character traits (styles / strengths / weaknesses)
    if(jsonDet.character_info)parsed.character=jsonDet.character_info;
    // Salary & contract
    if(base.weekly_salary)parsed.weeklySalary=base.weekly_salary;
    if(base.contract)parsed.contract=base.contract;
    return parsed;
  }

  function renderPlayerHonorsSection(d){
    const all=arr(d.honors);
    if(!all.length)return '';
    const teamList=all.filter(h=>h.cat==='team');
    const indList=all.filter(h=>h.cat==='individual');
    const totalAll=all.reduce((s,h)=>s+(Number(h.times)||1),0);
    const totalTeam=teamList.reduce((s,h)=>s+(Number(h.times)||1),0);
    const totalInd=indList.reduce((s,h)=>s+(Number(h.times)||1),0);

    const shown=honorFilter==='team'?teamList:(honorFilter==='individual'?indList:all);
    const pills='<div class="dp-filter-pills">'
      +'<button type="button" class="'+(honorFilter==='all'?'on':'')+'" onclick="DqdPro.setHonorFilter(\'all\')">全部 ('+all.length+' 项 · '+totalAll+' 座)</button>'
      +(teamList.length?'<button type="button" class="'+(honorFilter==='team'?'on':'')+'" onclick="DqdPro.setHonorFilter(\'team\')">🏆 集体冠军 ('+totalTeam+')</button>':'')
      +(indList.length?'<button type="button" class="'+(honorFilter==='individual'?'on':'')+'" onclick="DqdPro.setHonorFilter(\'individual\')">⭐ 个人奖项 ('+totalInd+')</button>':'')
      +'</div>';

    const cards=shown.map((h,idx)=>{
      const key=String(d.id)+':'+h.name;
      const isExp=expandedHonors.has(key);
      const entries=arr(h.entries);
      const vis=isExp?entries:entries.slice(0,6);
      const moreCnt=entries.length-vis.length;
      const chipsHtml=vis.length
        ?'<div class="dp-honor-chips">'+vis.map(e=>{
            const txt=[e.season,e.team].filter(Boolean).join(' · ')||e.comp;
            return '<span class="dp-h-chip">'+esc(txt)+'</span>';
          }).join('')
          +(moreCnt>0?'<button type="button" class="dp-h-more" onclick="DqdPro.toggleHonorExp(\''+qEsc(key)+'\')">+'+moreCnt+' 个赛季 ⌄</button>':'')
          +(isExp&&entries.length>6?'<button type="button" class="dp-h-more" onclick="DqdPro.toggleHonorExp(\''+qEsc(key)+'\')">收起 ⌃</button>':'')
          +'</div>'
        :'';
      return '<div class="dp-honor-card'+(h.cat==='individual'?' is-ind':'')+'" style="--i:'+Math.min(idx,16)+'">'
        +'<div class="dp-honor-hd">'
          +'<div class="dp-honor-ico">'+(h.logo?'<img referrerpolicy="no-referrer" src="'+esc(h.logo)+'" loading="lazy" onerror="this.style.display=\'none\'">':'<span>'+(h.cat==='individual'?'🏅':'🏆')+'</span>')+'</div>'
          +'<div class="dp-honor-meta">'
            +'<div class="dp-honor-name">'+esc(h.name)+'</div>'
            +'<div class="dp-honor-cat">'+(h.cat==='individual'?'个人荣誉':'集体冠军')+(entries[0]?.season?(' · 最近 '+esc(entries[0].season)):'')+'</div>'
          +'</div>'
          +'<div class="dp-honor-cnt"><small>×</small>'+esc(h.times)+'</div>'
        +'</div>'
        +chipsHtml
      +'</div>';
    }).join('');

    return '<div class="dp-sec">'
      +'<div class="pl-sec-hdr"><h3>🏆 职业生涯全量荣誉殿堂<span class="sub-cnt">共 '+all.length+' 类 · '+totalAll+' 座奖杯/奖项</span></h3>'+pills+'</div>'
      +'<div class="dp-honor-grid">'+cards+'</div>'
    +'</div>';
  }

  function renderMarketValueChart(d){
    const pts=arr(d.marketHistory);
    if(pts.length<2)return '';
    const W=680, H=168, padL=48, padR=18, padT=22, padB=28;
    const maxV=Math.max(...pts.map(p=>p.val));
    const minV=0;
    const peak=pts.reduce((a,b)=>b.val>a.val?b:a,pts[0]);
    const latest=pts[pts.length-1];
    const xOf=i=>padL+(pts.length>1?(i/(pts.length-1))*(W-padL-padR):(W-padL-padR)/2);
    const yOf=v=>padT+(1-((v-minV)/(maxV-minV||1)))*(H-padT-padB);

    const poly=pts.map((p,i)=>xOf(i).toFixed(1)+','+yOf(p.val).toFixed(1)).join(' ');
    const area=padL+','+(H-padB)+' '+poly+' '+xOf(pts.length-1).toFixed(1)+','+(H-padB);
    const gridTicks=[0.25,0.5,0.75,1].map(r=>{
      const y=yOf(maxV*r);
      return '<line x1="'+padL+'" y1="'+y.toFixed(1)+'" x2="'+(W-padR)+'" y2="'+y.toFixed(1)+'" stroke="rgba(255,255,255,.07)" stroke-dasharray="3,4"/>'
        +'<text x="'+(padL-6)+'" y="'+(y+3.5).toFixed(1)+'" text-anchor="end" fill="#7c9699" font-size="10">'+esc(fmtEur(maxV*r))+'</text>';
    }).join('');

    // Pick ~6 evenly spaced year labels
    const step=Math.max(1,Math.floor((pts.length-1)/6));
    const xLabels=[];
    for(let i=0;i<pts.length;i+=step)xLabels.push(i);
    if(xLabels[xLabels.length-1]!==pts.length-1)xLabels.push(pts.length-1);
    const xTxt=xLabels.map(i=>'<text x="'+xOf(i).toFixed(1)+'" y="'+(H-8)+'" text-anchor="middle" fill="#829b9e" font-size="10">'+esc(String(pts[i].date).slice(0,4))+'</text>').join('');

    const dots=pts.map((p,i)=>{
      const isPeak=p===peak;
      const tip=p.date+' · '+fmtEur(p.val)+(p.team?' ('+p.team+')':'')+(p.age?' · '+p.age+'岁':'');
      return '<circle cx="'+xOf(i).toFixed(1)+'" cy="'+yOf(p.val).toFixed(1)+'" r="'+(isPeak?4.5:2.6)+'" fill="'+(isPeak?'#facc15':'#4ade80')+'" stroke="#061411" stroke-width="1.2"><title>'+esc(tip)+'</title></circle>';
    }).join('');

    return '<div class="pl-card dp-mv-card">'
      +'<div class="pl-sec-hdr" style="margin-bottom:8px">'
        +'<h3>📈 职业生涯身价走势 ('+esc(pts[0].year)+'–'+esc(latest.year)+')</h3>'
        +'<div class="row" style="gap:8px">'
          +'<span class="pill gold">巅峰 '+esc(fmtEur(peak.val))+' ('+esc(String(peak.date).slice(0,4))+')</span>'
          +'<span class="pill ok">最新 '+esc(fmtEur(latest.val))+'</span>'
        +'</div>'
      +'</div>'
      +'<svg class="dp-mv-svg" viewBox="0 0 '+W+' '+H+'" preserveAspectRatio="xMidYMid meet">'
        +'<defs><linearGradient id="dpMvArea" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#34d399" stop-opacity=".35"/><stop offset="100%" stop-color="#34d399" stop-opacity=".01"/></linearGradient></defs>'
        +gridTicks+xTxt
        +'<polygon points="'+area+'" fill="url(#dpMvArea)"/>'
        +'<polyline points="'+poly+'" fill="none" stroke="#4ade80" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>'
        +dots
      +'</svg>'
    +'</div>';
  }

  function renderCharacterTraits(d){
    const c=d.character;
    if(!c)return '';
    const styles=arr(c.styles);
    const strong=[...arr(c.strength?.very_strong).map(s=>({t:s,hi:true})),...arr(c.strength?.strong).map(s=>({t:s,hi:false}))];
    const weak=[...arr(c.weakness?.very_weak).map(s=>({t:s,hi:true})),...arr(c.weakness?.weak).map(s=>({t:s,hi:false}))];
    if(!styles.length&&!strong.length&&!weak.length)return '';
    return '<div class="pl-card dp-trait-card">'
      +'<div class="pl-sec-hdr" style="margin-bottom:10px"><h3>🎯 技术特点与优劣势</h3></div>'
      +'<div class="dp-trait-grid">'
        +(strong.length?'<div class="dp-trait-col"><small class="ok">核心优势</small><div class="dp-pills">'+strong.map(x=>'<span class="dp-pill ok'+(x.hi?' hi':'')+'">'+(x.hi?'★ ':'')+esc(x.t)+'</span>').join('')+'</div></div>':'')
        +(weak.length?'<div class="dp-trait-col"><small class="warn">相对短板</small><div class="dp-pills">'+weak.map(x=>'<span class="dp-pill warn'+(x.hi?' hi':'')+'">'+esc(x.t)+'</span>').join('')+'</div></div>':'')
        +(styles.length?'<div class="dp-trait-col"><small class="info">球风标签</small><div class="dp-pills">'+styles.map(x=>'<span class="dp-pill info">'+esc(x)+'</span>').join('')+'</div></div>':'')
      +'</div></div>';
  }

  function renderInjuryTimeline(d){
    const list=arr(d.injuries);
    if(!list.length)return '';
    const totalDays=list.reduce((s,x)=>s+(Number(x.days)||0),0);
    const totalMissed=list.reduce((s,x)=>s+(Number(x.games_missed)||0),0);
    return '<div class="dp-sec">'
      +'<div class="pl-sec-hdr"><h3>🩹 职业生涯伤病记录<span class="sub-cnt">'+list.length+' 次 · 累计休战 '+totalDays+' 天'+(totalMissed?' · 缺阵 '+totalMissed+' 场':'')+'</span></h3></div>'
      +'<div class="dp-inj-list">'+list.slice(0,18).map(it=>{
        const teams=arr(it.teams).map(t=>t.logo?'<img class="dp-inj-crest" referrerpolicy="no-referrer" src="'+esc(t.logo)+'" title="'+esc(t.name||'')+'" onerror="this.hidden=true">':'').join('');
        return '<div class="dp-inj-row">'
          +'<div class="dp-inj-date">'+esc(it.date_from||'')+(it.date_until?' → '+esc(it.date_until):'')+'</div>'
          +'<div class="dp-inj-name"><b>'+esc(it.injury||'伤病')+'</b>'+teams+'</div>'
          +'<div class="dp-inj-stat">'+(it.days?'<span class="pill warn">'+esc(it.days)+' 天</span>':'')+(it.games_missed?'<span class="pill">缺阵 '+esc(it.games_missed)+' 场</span>':'')+'</div>'
        +'</div>';
      }).join('')+'</div>'
    +'</div>';
  }

  // ================================================================
  // 2. MATCH LIVE EXTRAS: VOTE BAR, 2D TRACKER, TV, TEXT LIVE, TIPS, ODDS
  // ================================================================
  let oddsSubTab='euro';
  let textLiveRev=true;

  function hydrateMatchExtras(d){
    if(!d||d.kind!=='match'||!d.id)return;
    if(d.proLoaded||d.proLoading)return;
    d.proLoading=true;
    const id=String(d.id);
    Promise.all([
      invoke('dqd_match_vote',{id}).catch(()=>null),
      invoke('dqd_match_detail_json',{id}).catch(()=>null),
      invoke('dqd_match_tips',{id}).catch(()=>null),
      invoke('dqd_match_pre_analysis',{id}).catch(()=>null),
      invoke('dqd_match_odds',{id}).catch(()=>null),
      invoke('dqd_match_chatroom',{id}).catch(()=>null),
    ]).then(([vote,det,tips,preA,odds,chat])=>{
      d.proLoading=false;d.proLoaded=true;
      d.pro={
        vote:vote?.data||null,
        detail:det||null,
        tips:tips?.data||null,
        preAnalysis:preA||null,
        odds:odds||null,
        chat:arr(chat?.data?.data),
        tvList:det?.TVList||det?.matchSample?.livingTv||'',
        animUrl:vote?.data?.match?.animation?.['1']||''
      };
      // Fill missing analysis from pre_analysis_v1 if HTML parsing lacked it
      if(preA&&(!d.analysis||!Object.keys(d.analysis).length))d.analysis=preA;
      if(appMode==='hub'&&dqdTab==='detail'&&dqdDetailData===d&&typeof renderMatchDetailStage==='function'){
        renderMatchDetailStage();
      }
    });
  }

  async function refreshMatchChat(id){
    const d=dqdDetailData;
    if(!d||String(d.id)!==String(id))return;
    const chat=await invoke('dqd_match_chatroom',{id:String(id)}).catch(()=>null);
    if(d===dqdDetailData&&d.pro){
      d.pro.chat=arr(chat?.data?.data);
      if(typeof renderMatchDetailStage==='function')renderMatchDetailStage();
    }
  }

  function open2DTracker(url,title){
    if(!url||!/^https:\/\/tracker\.namitiyu\.com\//i.test(url))return;
    show('<div class="dp-2d-wrap">'
      +'<div class="dp-2d-bar"><span>🏟 '+esc(title||'2D 实时动画球场')+'</span><small class="muted">纳米体育实时球场轨迹</small></div>'
      +'<iframe class="dp-2d-frame" src="'+esc(url)+'" referrerpolicy="no-referrer" allowfullscreen></iframe>'
    +'</div>');
    const h3=document.querySelector('#info > .row > h3');
    if(h3){h3.textContent='2D 实时动画直播球场';document.querySelector('#info')?.addEventListener('close',()=>{h3.textContent='提示'},{once:true})}
  }

  function renderMatchHeroExtras(d,hName,aName){
    const pro=d.pro;
    if(!pro)return '';
    const v=pro.vote, m=v?.match||{};
    const mvA=fmtEur(m.team_A?.market_value), mvB=fmtEur(m.team_B?.market_value);
    const chips=[];
    if(pro.tvList)chips.push('<span class="dp-mchip tv">📺 直播：'+esc(pro.tvList)+'</span>');
    if(mvA&&mvB)chips.push('<span class="dp-mchip mv">💶 身价 '+esc(hName)+' <b>'+mvA+'</b> vs '+esc(aName)+' <b>'+mvB+'</b></span>');
    if(m.venue?.capacity)chips.push('<span class="dp-mchip">🏟 容量 '+fmtNum(m.venue.capacity)+'</span>');
    if(pro.animUrl)chips.push('<button type="button" class="dp-mchip act" onclick="DqdPro.open2DTracker(\''+qEsc(pro.animUrl)+'\',\''+qEsc(hName+' vs '+aName)+'\')">▶ 2D 实时动画球场</button>');

    // Fan Prediction Vote Bar
    let voteBar='';
    const opts=arr(v?.data);
    const tot=Number(v?.total_num||0);
    if(opts.length>=3&&tot>0){
      const [hOpt,dOpt,aOpt]=opts;
      voteBar='<div class="dp-vote-strip">'
        +'<div class="dp-vote-top"><span>🗳 懂球帝全民胜平负风向</span><small>'+fmtNum(tot)+' 人参与预测</small></div>'
        +'<div class="dp-vote-track">'
          +'<div class="seg h" style="width:'+Math.max(8,hOpt.percent||0)+'%"><span>主胜 '+esc(hOpt.percent)+'%</span></div>'
          +'<div class="seg d" style="width:'+Math.max(8,dOpt.percent||0)+'%"><span>平 '+esc(dOpt.percent)+'%</span></div>'
          +'<div class="seg a" style="width:'+Math.max(8,aOpt.percent||0)+'%"><span>客胜 '+esc(aOpt.percent)+'%</span></div>'
        +'</div>'
      +'</div>';
    }
    if(!chips.length&&!voteBar)return '';
    return '<div class="dp-hero-extras">'+(chips.length?'<div class="dp-mchips">'+chips.join('')+'</div>':'')+voteBar+'</div>';
  }

  function renderMatchPreIntel(d,hName,aName){
    const pro=d.pro;
    if(!pro)return '';
    let out='';
    // Official Tips
    const tipBlocks=arr(pro.tips?.data);
    const allTips=tipBlocks.flatMap(b=>arr(b?.data?.tips||b?.tips).map(t=>({...t,group:b.title||'赛前情报'})));
    if(allTips.length){
      out+='<div class="glass-panel"><div class="sec-head" style="margin-bottom:10px"><span class="bar"></span><h3>🔍 懂球帝官方赛前情报 ('+allTips.length+' 条)</h3></div>'
        +'<div class="dp-tips-grid">'+allTips.slice(0,10).map(t=>{
          const cleanBody=String(t.content||'').replace(/<[^>]+>/g,'');
          return '<div class="dp-tip-card"><b>'+esc(t.title||t.group)+'</b><p>'+esc(cleanBody)+'</p></div>';
        }).join('')+'</div></div>';
    }
    // Future 3 Matches (Schedule Fatigue / Rotation Intel!)
    const fm=pro.preAnalysis?.feature_matches;
    if(arr(fm?.team_A).length||arr(fm?.team_B).length){
      const col=(list,nm)=>'<div class="glass-panel"><div class="sec-head" style="margin-bottom:8px"><span class="bar"></span><h3>🗓 '+esc(nm)+' 未来三场（赛程战意）</h3></div>'
        +(arr(list).length?'<div class="col" style="gap:6px">'+arr(list).slice(0,3).map(x=>'<div class="dp-fm-row"><span class="muted">'+esc(String(x.start_time||'').slice(5,16))+'</span><span class="pill info">'+esc(x.competition_name||'')+'</span><b>'+esc(x.home_short_name||x.home||'')+' vs '+esc(x.away_short_name||x.away||'')+'</b></div>').join('')+'</div>':'<div class="muted">暂无</div>')+'</div>';
      out+='<div class="pre-grid">'+col(fm?.team_A,hName)+col(fm?.team_B,aName)+'</div>';
    }
    return out;
  }

  function renderMatchTextLive(d){
    const list=arr(d.pro?.chat);
    const ordered=textLiveRev?[...list].reverse():list;
    const hdr='<div class="dp-tl-head">'
      +'<span class="muted">共 '+list.length+' 条小懂实时播报</span>'
      +'<div class="row" style="gap:8px">'
        +'<button type="button" class="btn-ghost" style="padding:4px 10px;font-size:12px" onclick="DqdPro.toggleTextLiveOrder()">'+(textLiveRev?'↓ 最新在前':'↑ 时间正序')+'</button>'
        +'<button type="button" class="btn-ghost" style="padding:4px 10px;font-size:12px" onclick="DqdPro.refreshMatchChat(\''+esc(d.id)+'\')">↻ 刷新文字直播</button>'
      +'</div></div>';
    if(!ordered.length){
      return '<div class="glass-panel">'+hdr+'<div class="muted" style="text-align:center;padding:34px">暂无文字直播记录（开赛后自动同步小懂逐分钟播报）</div></div>';
    }
    const rowsHtml=ordered.map(it=>{
      const msg=String(it.message||'');
      const isGoal=/进球|破门|点球命中|得分/.test(msg);
      const isCard=/黄牌|红牌|罚下/.test(msg);
      const isSub=/换人|↑/.test(msg);
      const cls=isGoal?'is-goal':isCard?'is-card':isSub?'is-sub':'';
      return '<div class="dp-tl-row '+cls+'">'
        +'<span class="dp-tl-time">'+esc(it.timestamp||'')+'</span>'
        +'<span class="dp-tl-user">'+esc(it.username||'小懂')+'</span>'
        +'<div class="dp-tl-msg">'+esc(msg)+'</div>'
      +'</div>';
    }).join('');
    return '<div class="glass-panel">'+hdr+'<div class="dp-tl-list">'+rowsHtml+'</div></div>';
  }

  function renderMatchOddsPanel(odds,hName,aName,onPickAi){
    if(!odds||(!arr(odds.euro).length&&!arr(odds.asia).length&&!arr(odds.size).length)){
      return '<div class="glass-panel muted" style="text-align:center;padding:36px">该场比赛暂未收录懂球帝百家欧亚盘数据。</div>';
    }
    const euro=arr(odds.euro), asia=arr(odds.asia), size=arr(odds.size), corner=arr(odds.corner), bf=odds.bf;
    const tabs=[
      {id:'euro',lbl:'百家欧赔 ('+euro.length+')'},
      {id:'asia',lbl:'亚盘让球 ('+asia.length+')'},
      {id:'size',lbl:'大小球 ('+size.length+')'},
      ...(corner.length?[{id:'corner',lbl:'角球盘 ('+corner.length+')'}]:[]),
      ...(bf&&typeof bf==='object'&&Object.keys(bf).length?[{id:'bf',lbl:'必发指数'}]:[])
    ];
    if(!tabs.some(t=>t.id===oddsSubTab))oddsSubTab=tabs[0].id;

    // Average summary strip
    let avgStrip='';
    if(odds.avg?.now){
      const n=odds.avg.now;
      const hw=+n.homeWin||0, dw=+n.draw||0, aw=+n.awayWin||0;
      const sum=(hw>0&&dw>0&&aw>0)?(1/hw+1/dw+1/aw):0;
      const ret=sum>0?(100/sum).toFixed(1):'—';
      avgStrip='<div class="dp-odds-kpi">'
        +'<div><small>百家均赔 · 主胜</small><b class="mint">'+esc(n.homeWin||'—')+'</b></div>'
        +'<div><small>百家均赔 · 平局</small><b>'+esc(n.draw||'—')+'</b></div>'
        +'<div><small>百家均赔 · 客胜</small><b class="cyan">'+esc(n.awayWin||'—')+'</b></div>'
        +'<div><small>平均返还率</small><b class="gold">'+ret+'%</b></div>'
        +(onPickAi?'<button type="button" class="btn-ai" style="margin-left:auto" onclick="'+onPickAi+'">✦ 注入百家欧亚盘让 DeepSeek 分析</button>':'')
      +'</div>';
    }

    const tabHtml='<div class="dp-odds-tabs">'+tabs.map(t=>'<button type="button" class="'+(t.id===oddsSubTab?'on':'')+'" onclick="DqdPro.setOddsTab(\''+t.id+'\')">'+esc(t.lbl)+'</button>').join('')+'</div>';

    let tbl='';
    if(oddsSubTab==='euro'){
      tbl='<table class="dp-odds-tbl"><thead><tr><th>机构</th><th>初盘 (胜/平/负)</th><th>即时主胜</th><th>即时平局</th><th>即时客胜</th><th>凯利 (胜/平/负)</th><th>更新时间</th></tr></thead><tbody>'
        +euro.map(r=>{
          const n=r.now||{}, b=r.begin||{};
          const trend=(a,c)=>{const na=+a,nb=+c;if(!(na>0&&nb>0)||na===nb)return '';return na>nb?' up':' dn'};
          return '<tr><td><b>'+esc(r.name||'')+'</b></td>'
            +'<td class="muted">'+esc([b.homeWin||'-',b.draw||'-',b.awayWin||'-'].join(' / '))+'</td>'
            +'<td class="num'+trend(n.homeWin,b.homeWin)+'">'+esc(n.homeWin||'—')+'</td>'
            +'<td class="num'+trend(n.draw,b.draw)+'">'+esc(n.draw||'—')+'</td>'
            +'<td class="num'+trend(n.awayWin,b.awayWin)+'">'+esc(n.awayWin||'—')+'</td>'
            +'<td class="muted">'+esc([n.kelly_homeWin||'-',n.kelly_draw||'-',n.kelly_awayWin||'-'].join(' / '))+'</td>'
            +'<td class="muted">'+esc(n.ts||'')+'</td></tr>';
        }).join('')+'</tbody></table>';
    }else if(oddsSubTab==='asia'||oddsSubTab==='size'||oddsSubTab==='corner'){
      const src=oddsSubTab==='asia'?asia:(oddsSubTab==='size'?size:corner);
      const col1=oddsSubTab==='asia'?'主水':'大球';
      const col2=oddsSubTab==='asia'?'盘口':'盘线';
      const col3=oddsSubTab==='asia'?'客水':'小球';
      tbl='<table class="dp-odds-tbl"><thead><tr><th>机构</th><th>初盘 ('+col1+'/'+col2+'/'+col3+')</th><th>即时'+col1+'</th><th>即时'+col2+'</th><th>即时'+col3+'</th><th>更新时间</th></tr></thead><tbody>'
        +src.map(r=>{
          const n=r.now||{}, b=r.begin||{};
          return '<tr><td><b>'+esc(r.name||'')+'</b></td>'
            +'<td class="muted">'+esc([b.homeWin||'-',b.draw||'-',b.awayWin||'-'].join(' / '))+'</td>'
            +'<td class="num">'+esc(n.homeWin||'—')+'</td>'
            +'<td><span class="pill gold">'+esc(n.draw||'—')+'</span></td>'
            +'<td class="num">'+esc(n.awayWin||'—')+'</td>'
            +'<td class="muted">'+esc(n.ts||'')+'</td></tr>';
        }).join('')+'</tbody></table>';
    }else if(oddsSubTab==='bf'){
      tbl='<div class="dp-bf-box"><pre style="margin:0;white-space:pre-wrap;font-size:12px;color:#b8d4d0">'+esc(JSON.stringify(bf,null,2))+'</pre></div>';
    }
    return '<div class="glass-panel dp-odds-panel">'+avgStrip+tabHtml+'<div class="dp-odds-scroll">'+tbl+'</div></div>';
  }

  // ================================================================
  // 3. ARTICLE HOT COMMENTS (懂球帝神评区)
  // ================================================================
  function renderArticleCommentsHtml(cmts){
    if(!cmts)return '';
    const hot=arr(cmts.hot), latest=arr(cmts.latest), total=Number(cmts.total||0);
    if(!hot.length&&!latest.length)return '';
    const renderList=list=>list.map(c=>'<div class="rt-cmt-item'+(c.god?' is-god':'')+'">'
      +'<div class="rt-cmt-head">'
        +(c.avatar?'<img class="rt-cmt-ava" referrerpolicy="no-referrer" src="'+esc(c.avatar)+'" alt="" onerror="this.hidden=true">':'')
        +'<strong class="rt-cmt-user">'+esc(c.user||'懂球帝球迷')+'</strong>'
        +(c.god?'<span class="rt-hot-tag" style="font-size:10px;padding:1px 6px">神评</span>':'')
        +'<span class="rt-cmt-likes">👍 '+fmtNum(c.likes||0)+'</span>'
      +'</div>'
      +'<p class="rt-cmt-body">'+(typeof Ratings!=='undefined'&&Ratings.renderRichText?Ratings.renderRichText(c.content||''):esc(c.content||''))+'</p>'
      +(c.time||c.replies?'<div class="rt-cmt-foot">'+(c.time?'<span>'+esc(String(c.time).slice(5,16))+'</span>':'')+(c.replies?'<span>'+c.replies+' 条回复</span>':'')+'</div>':'')
    +'</div>').join('');

    return '<div class="dp-art-cmts">'
      +'<div class="sec-head" style="margin-bottom:12px"><span class="bar"></span><h3>🔥 懂球帝球迷热评'+(total?' ('+fmtNum(total)+' 条)':'')+'</h3></div>'
      +(hot.length?'<div class="dp-cmt-sub">精选神评 ('+hot.length+')</div><div class="rt-cmt-list">'+renderList(hot)+'</div>':'')
      +(latest.length?'<div class="dp-cmt-sub" style="margin-top:16px">最新热议 ('+latest.length+')</div><div class="rt-cmt-list">'+renderList(latest.slice(0,12))+'</div>':'')
    +'</div>';
  }

  // ================================================================
  // 4. DATA HALL (48 项球员榜 / 49 项球队榜 / 6 大历史殿堂 / 4 大世界榜)
  // ================================================================
  const PERSON_STATS=[
    ['goals','⚽ 射手榜'],['assists','👟 助攻榜'],['rating','★ 场均评分'],['market_value','💶 身价榜'],
    ['shots','射门'],['shots_on_target','射正'],['big_chance_created','创造机会'],['big_chance_missed','错失良机'],
    ['key_passes','关键传球'],['passes','传球'],['pass_accuracy','传球成功率'],['dribbles_won','成功过人'],
    ['tackles','抢断'],['interceptions','拦截'],['clearances','解围'],['aerials_won','争顶成功'],
    ['saves','扑救'],['penalty_saves','扑点'],['top_speed','最高速度'],['distance_covered','跑动距离'],
    ['error_lead_to_goal','失误致丢球'],['yellow_cards','黄牌'],['red_cards','红牌'],['fouled','被犯规']
  ];
  const TEAM_STATS=[
    ['goals','⚽ 进球'],['goal_against','🛡 失球'],['rating','★ 场均评分'],['market_value','💶 全队身价'],
    ['shots','射门'],['shots_on_target','射正'],['hit_woodwork','🎯 击中门框'],['corners','角球'],
    ['big_chance_created','创造机会'],['key_passes','关键传球'],['pass_accuracy','传球成功率'],['dribbles_won','成功过人'],
    ['tackles','抢断'],['interceptions','拦截'],['clearances','解围'],['saves','扑救'],
    ['offsides','越位'],['fouls','犯规'],['yellow_cards','黄牌'],['red_cards','红牌']
  ];
  const HISTORY_STATS=[
    ['point','🏆 历届冠军'],['golden_boot','👟 历届金靴'],['total_point','📊 历史总积分'],
    ['total_goal','⚽ 历史射手王'],['year_player','⭐ 历届最佳球员'],['year_trainer','👔 历届最佳教练']
  ];
  const WORLD_TABS=[
    ['market_value','💶 全球身价榜'],['fifa_club','🏟 世界俱乐部榜'],['fifa_nation','🌍 FIFA国家队'],['uefa_club','🇪🇺 欧战俱乐部系数'],['uefa_nation','🇪🇺 欧战国家系数']
  ];

  const hallState={
    personStat:'goals',
    teamStat:'goals',
    historyStat:'point',
    worldTab:'market_value',
    mvPos:'all',
    fifaConf:'ALL',
    cache:new Map(),
    loading:false
  };

  async function loadHall(kind,seasonId,cid,statType){
    const key=[kind,seasonId||'',cid||'',statType||''].join(':');
    if(hallState.cache.has(key))return hallState.cache.get(key);
    hallState.loading=true;
    if(typeof renderDirStage==='function')renderDirStage();
    try{
      const res=await invoke('dqd_ranking_data',{kind,seasonId:seasonId||'',cid:cid||'',statType:statType||''});
      hallState.cache.set(key,res);
      return res;
    }catch(e){
      const err={error:String(e)};
      hallState.cache.set(key,err);
      return err;
    }finally{
      hallState.loading=false;
      if(typeof renderDirStage==='function')renderDirStage();
    }
  }

  function renderHallTab(tab,cid,seasonId,curLg){
    const sid=seasonId||'';
    if(tab==='person'){
      const key=['person_ranking',sid,'',hallState.personStat].join(':');
      const data=hallState.cache.get(key);
      if(!data&&!hallState.loading&&sid)loadHall('person_ranking',sid,'',hallState.personStat);
      const pills='<div class="dp-stat-pills">'+PERSON_STATS.map(([id,lbl])=>'<button type="button" class="'+(hallState.personStat===id?'on':'')+'" onclick="DqdPro.pickHallStat(\'person\',\''+id+'\')">'+lbl+'</button>').join('')+'</div>';
      return pills+renderRankingTable(data,'person',curLg);
    }
    if(tab==='team'){
      const key=['team_ranking',sid,'',hallState.teamStat].join(':');
      const data=hallState.cache.get(key);
      if(!data&&!hallState.loading&&sid)loadHall('team_ranking',sid,'',hallState.teamStat);
      const pills='<div class="dp-stat-pills">'+TEAM_STATS.map(([id,lbl])=>'<button type="button" class="'+(hallState.teamStat===id?'on':'')+'" onclick="DqdPro.pickHallStat(\'team\',\''+id+'\')">'+lbl+'</button>').join('')+'</div>';
      return pills+renderRankingTable(data,'team',curLg);
    }
    if(tab==='history'){
      const key=['history_ranking','',cid,hallState.historyStat].join(':');
      const data=hallState.cache.get(key);
      if(!data&&!hallState.loading)loadHall('history_ranking','',cid,hallState.historyStat);
      const pills='<div class="dp-stat-pills">'+HISTORY_STATS.map(([id,lbl])=>'<button type="button" class="'+(hallState.historyStat===id?'on':'')+'" onclick="DqdPro.pickHallStat(\'history\',\''+id+'\')">'+lbl+'</button>').join('')+'</div>';
      return pills+renderRankingTable(data,'history',curLg);
    }
    if(tab==='world'){
      const wt=hallState.worldTab;
      const st=wt==='market_value'?hallState.mvPos:'';
      const key=[wt,'','',st].join(':');
      const data=hallState.cache.get(key);
      if(!data&&!hallState.loading)loadHall(wt,'','',st);
      const topPills='<div class="dp-stat-pills">'+WORLD_TABS.map(([id,lbl])=>'<button type="button" class="'+(wt===id?'on':'')+'" onclick="DqdPro.pickWorldTab(\''+id+'\')">'+lbl+'</button>').join('')+'</div>';
      let subPills='';
      if(wt==='market_value'){
        const poses=[['all','全部位置'],['attacker','前锋'],['midfielder','中场'],['defender','后卫'],['goalkeeper','门将']];
        subPills='<div class="dp-stat-pills sub">'+poses.map(([id,lbl])=>'<button type="button" class="'+(hallState.mvPos===id?'on':'')+'" onclick="DqdPro.pickMvPos(\''+id+'\')">'+lbl+'</button>').join('')+'</div>';
      }else if(wt==='fifa_nation'){
        const confs=[['ALL','世界总榜'],['UEFA','欧足联'],['CONMEBOL','南美足联'],['AFC','亚足联'],['CAF','非足联'],['CONCACAF','中北美']];
        subPills='<div class="dp-stat-pills sub">'+confs.map(([id,lbl])=>'<button type="button" class="'+(hallState.fifaConf===id?'on':'')+'" onclick="DqdPro.pickFifaConf(\''+id+'\')">'+lbl+'</button>').join('')+'</div>';
      }
      return topPills+subPills+renderRankingTable(data,wt,curLg);
    }
    return '';
  }

  function renderRankingTable(data,mode,curLg){
    if(hallState.loading&&!data)return '<div class="col" style="padding:14px 0"><div class="skeleton"></div><div class="skeleton"></div><div class="skeleton"></div></div>';
    if(!data||data.error)return '<div class="blank"><h3>'+(data?.error||'暂无榜单数据')+'</h3></div>';

    // Special shape: FIFA National Team rankings
    if(mode==='fifa_nation'){
      const lists=arr(data.data?.list||data.list||data.content?.data);
      const filtered=hallState.fifaConf==='ALL'?lists:lists.filter(x=>String(x.confederation||x.area||x.code||'').toUpperCase()===hallState.fifaConf);
      const rows=(filtered.length?filtered:lists).slice(0,80);
      if(!rows.length)return '<div class="blank"><h3>暂无 FIFA 国家队排名</h3></div>';
      return '<table class="dir-st-table"><thead><tr><th>排名</th><th class="col-team">国家队</th><th>大洲</th><th>FIFA积分</th><th class="col-pts">排名变动</th></tr></thead><tbody>'
        +rows.map((x,i)=>{
          const tid=x.team_id?String(x.team_id):'';
          const nm=x.team_name||x.name||'';
          const logo=x.team_logo||x.logo||'';
          const chg=Number(x.rank_change??x.change??0);
          const chgStr=chg>0?('<span class="mint">▲'+chg+'</span>'):chg<0?('<span style="color:#f87171">▼'+Math.abs(chg)+'</span>'):'<span class="muted">—</span>';
          return '<tr onclick="'+(tid?'openDqdDetail(\'team\',\''+esc(tid)+'\',{name:\''+qEsc(nm)+'\',img:\''+esc(logo)+'\'})':'')+'">'
            +'<td class="col-rk">'+esc(x.rank||(i+1))+'</td>'
            +'<td class="col-team"><span class="dir-team-cell">'+(logo?'<img src="'+esc(logo)+'" onerror="this.hidden=true">':'')+'<span>'+esc(nm)+'</span></span></td>'
            +'<td class="muted">'+esc(x.confederation||x.area||'')+'</td>'
            +'<td><b>'+esc(x.points||x.score||x.row_1||'')+'</b></td>'
            +'<td class="col-pts">'+chgStr+'</td></tr>';
        }).join('')+'</tbody></table>';
    }

    // Special shape: UEFA 5-year coefficient table
    if(mode==='uefa_club'||mode==='uefa_nation'){
      const rows=arr(data.content?.data).slice(0,80);
      if(!rows.length)return '<div class="blank"><h3>暂无欧战系数数据</h3></div>';
      return '<table class="dir-st-table"><thead><tr><th>排名</th><th class="col-team">'+(mode==='uefa_club'?'俱乐部':'协会/国家')+'</th><th>本季</th><th>上季</th><th>前2季</th><th>前3季</th><th class="col-pts">近5年总分</th></tr></thead><tbody>'
        +rows.map((x,i)=>{
          const total=(+x.col1||0)+(+x.col2||0)+(+x.col3||0)+(+x.col4||0)+(+x.col5||0);
          const tid=x.team_id?String(x.team_id):'';
          return '<tr onclick="'+(tid?'openDqdDetail(\'team\',\''+esc(tid)+'\',{name:\''+qEsc(x.team_name||'')+'\',img:\''+esc(x.team_logo||'')+'\'})':'')+'">'
            +'<td class="col-rk">'+esc(x.sort||x.rank||(i+1))+'</td>'
            +'<td class="col-team"><span class="dir-team-cell">'+(x.team_logo?'<img src="'+esc(x.team_logo)+'" onerror="this.hidden=true">':'')+'<span>'+esc(x.team_name||'')+'</span></span></td>'
            +'<td>'+esc(x.col1||'-')+'</td><td>'+esc(x.col2||'-')+'</td><td>'+esc(x.col3||'-')+'</td><td>'+esc(x.col4||'-')+'</td>'
            +'<td class="col-pts">'+esc(x.total||total.toFixed(3))+'</td></tr>';
        }).join('')+'</tbody></table>';
    }

    // Generic sport-data list (person_ranking, team_ranking, history_ranking, market_value, fifa_club)
    const rows=arr(data.content?.data).slice(0,80);
    if(!rows.length)return '<div class="blank"><h3>暂无榜单数据</h3></div>';
    const isPerson=mode==='person'||mode==='market_value'||!!rows[0]?.person_name;
    const isClubRank=mode==='fifa_club';
    const isHist=mode==='history';

    if(isHist){
      const hdr=arr(data.content?.header);
      return '<table class="dir-st-table"><thead><tr><th>'+(hdr[0]||'赛季/排名')+'</th><th class="col-team">'+(hdr[1]||'获奖者 / 球队')+'</th><th>'+(hdr[2]||'所属/备注')+'</th><th class="col-pts">'+(hdr[3]||'数值')+'</th></tr></thead><tbody>'
        +rows.map((x,i)=>{
          const nm=x.person_name||x.team_name||x.name||'';
          const logo=x.person_logo||x.team_logo||x.logo||'';
          const kind=x.person_id?'player':(x.team_id?'team':'');
          const id=x.person_id||x.team_id||'';
          const sub=x.team_name&&x.person_name?x.team_name:(x.season_name||x.row_1||'');
          const val=x.count||x.row_2||x.score||x.points||x.times||'';
          const rk=x.season_name&&!x.rank?x.season_name:(x.rank||(i+1));
          return '<tr onclick="'+(kind&&id?'openDqdDetail(\''+kind+'\',\''+esc(id)+'\',{name:\''+qEsc(nm)+'\',img:\''+esc(logo)+'\'})':'')+'">'
            +'<td class="col-rk">'+esc(rk)+'</td>'
            +'<td class="col-team"><span class="dir-team-cell">'+(logo?'<img class="'+(kind==='player'?'round':'')+'" src="'+esc(logo)+'" onerror="this.hidden=true">':'')+'<span>'+esc(nm)+'</span></span></td>'
            +'<td class="muted">'+esc(sub)+'</td>'
            +'<td class="col-pts">'+esc(val)+'</td></tr>';
        }).join('')+'</tbody></table>';
    }

    if(isPerson){
      const valHdr=mode==='market_value'?'身价 (EUR)':'数据';
      return '<table class="dir-st-table"><thead><tr><th>排名</th><th class="col-team">球员</th><th class="col-team">球队 / 能力值</th><th class="col-pts">'+valHdr+'</th></tr></thead><tbody>'
        +rows.map((x,i)=>{
          const pid=x.person_id?String(x.person_id):'';
          const tid=x.team_id?String(x.team_id):'';
          const extra=mode==='market_value'?(x.row_1?'能力值 '+x.row_1:''):(x.team_name||'');
          const val=x.count||x.row_2||'';
          return '<tr onclick="'+(pid?'openDqdDetail(\'player\',\''+esc(pid)+'\',{name:\''+qEsc(x.person_name||'')+'\',img:\''+esc(x.person_logo||'')+'\'})':'')+'">'
            +'<td class="col-rk">'+esc(x.rank||(i+1))+'</td>'
            +'<td class="col-team"><span class="dir-team-cell">'+(x.person_logo?'<img class="round" src="'+esc(x.person_logo)+'" onerror="this.hidden=true">':'')+'<span>'+esc(x.person_name||'')+'</span></span></td>'
            +'<td class="col-team">'+(x.team_logo?'<span class="dir-team-cell" onclick="event.stopPropagation();'+(tid?'openDqdDetail(\'team\',\''+esc(tid)+'\',{name:\''+qEsc(x.team_name||'')+'\',img:\''+esc(x.team_logo)+'\'})':'')+'"><img src="'+esc(x.team_logo)+'" onerror="this.hidden=true"><span>'+esc(extra)+'</span></span>':'<span class="muted">'+esc(extra)+'</span>')+'</td>'
            +'<td class="col-pts">'+esc(val)+'</td></tr>';
        }).join('')+'</tbody></table>';
    }

    return '<table class="dir-st-table"><thead><tr><th>排名</th><th class="col-team">球队</th>'+(isClubRank?'<th>实力积分</th><th class="col-pts">全队总身价</th>':'<th class="col-pts">总计</th>')+'</tr></thead><tbody>'
      +rows.map((x,i)=>{
        const tid=x.team_id?String(x.team_id):'';
        return '<tr onclick="'+(tid?'openDqdDetail(\'team\',\''+esc(tid)+'\',{name:\''+qEsc(x.team_name||'')+'\',img:\''+esc(x.team_logo||'')+'\'})':'')+'">'
          +'<td class="col-rk">'+esc(x.rank||(i+1))+'</td>'
          +'<td class="col-team"><span class="dir-team-cell">'+(x.team_logo?'<img src="'+esc(x.team_logo)+'" onerror="this.hidden=true">':'')+'<span>'+esc(x.team_name||'')+'</span></span></td>'
          +(isClubRank?'<td><b>'+esc(x.row_1||x.current_data||'')+'</b></td><td class="col-pts">'+esc(x.row_2||'')+'</td>':'<td class="col-pts">'+esc(x.count||x.row_1||'')+'</td>')
          +'</tr>';
      }).join('')+'</tbody></table>';
  }

  // ================================================================
  // 5. BETTING PRO: FREE DONGQIUDI ODDS WORKSPACE + AI AUTO-ENRICHMENT
  // ================================================================
  const betDqd={
    matches:[],
    loadedAt:0,
    loading:false,
    chosenId:'',
    query:'',
    leagueFilter:'',
    detailCache:new Map() // mid -> { odds, tips, preA, vote }
  };

  async function ensureBetDqdPool(force=false){
    if(betDqd.loading)return;
    if(!force&&betDqd.matches.length&&Date.now()-betDqd.loadedAt<90000)return;
    betDqd.loading=true;
    if(appMode==='betting'&&workspace==='dqd_odds'&&typeof render==='function')render();
    try{
      const [imp,lot]=await Promise.all([
        invoke('dqd_matches',{date:''}).catch(()=>null),
        invoke('dqd_lottery_matches').catch(()=>null)
      ]);
      const byId=new Map();
      for(const src of [imp?.list,lot?.list]){
        for(const m of arr(src)){
          if(!m?.match_id||!m.team_A_name||!m.team_B_name)continue;
          if(!byId.has(String(m.match_id)))byId.set(String(m.match_id),m);
        }
      }
      betDqd.matches=[...byId.values()].filter(m=>m.status!=='Played').slice(0,220);
      if(!betDqd.matches.length)betDqd.matches=[...byId.values()].slice(0,120);
      betDqd.loadedAt=Date.now();
      if(!betDqd.chosenId&&betDqd.matches[0])betDqd.chosenId=String(betDqd.matches[0].match_id);
      if(betDqd.chosenId)loadBetDqdDetail(betDqd.chosenId);
    }finally{
      betDqd.loading=false;
      if(appMode==='betting'&&workspace==='dqd_odds'&&typeof render==='function')render();
    }
  }

  async function loadBetDqdDetail(mid){
    const id=String(mid||'');
    if(!id)return null;
    if(betDqd.detailCache.has(id))return betDqd.detailCache.get(id);
    const [odds,tips,preA,vote]=await Promise.all([
      invoke('dqd_match_odds',{id}).catch(()=>null),
      invoke('dqd_match_tips',{id}).catch(()=>null),
      invoke('dqd_match_pre_analysis',{id}).catch(()=>null),
      invoke('dqd_match_vote',{id}).catch(()=>null)
    ]);
    const pack={odds,tips:tips?.data||null,preA,vote:vote?.data||null,ts:Date.now()};
    betDqd.detailCache.set(id,pack);
    if(appMode==='betting'&&(workspace==='dqd_odds'||workspace==='ana')&&typeof render==='function')render();
    return pack;
  }

  function formatAiSnippetFromPack(mName,pack){
    if(!pack)return '';
    const lines=['[懂球帝百家欧亚盘与官方情报] '+mName];
    const avg=pack.odds?.avg?.now;
    if(avg)lines.push('百家平均欧赔：主胜 '+avg.homeWin+' / 平局 '+avg.draw+' / 客胜 '+avg.awayWin);
    const euroTop=arr(pack.odds?.euro).slice(0,4).map(r=>r.name+'('+r.now?.homeWin+'/'+r.now?.draw+'/'+r.now?.awayWin+' 凯利'+[r.now?.kelly_homeWin,r.now?.kelly_draw,r.now?.kelly_awayWin].join('/')+')');
    if(euroTop.length)lines.push('主流欧赔：'+euroTop.join('；'));
    const asiaTop=arr(pack.odds?.asia).slice(0,3).map(r=>r.name+'('+r.now?.draw+' 主'+r.now?.homeWin+'/客'+r.now?.awayWin+')');
    if(asiaTop.length)lines.push('主流亚盘：'+asiaTop.join('；'));
    const sizeTop=arr(pack.odds?.size).slice(0,2).map(r=>r.name+'('+r.now?.draw+' 大'+r.now?.homeWin+'/小'+r.now?.awayWin+')');
    if(sizeTop.length)lines.push('大小球盘：'+sizeTop.join('；'));
    const voteOpts=arr(pack.vote?.data);
    if(voteOpts.length>=3&&pack.vote?.total_num>0)lines.push('全民预测('+pack.vote.total_num+'人)：主胜'+voteOpts[0].percent+'% / 平'+voteOpts[1].percent+'% / 客胜'+voteOpts[2].percent+'%');
    const tips=arr(pack.tips?.data).flatMap(b=>arr(b?.data?.tips||b?.tips)).slice(0,5);
    if(tips.length)lines.push('赛前情报：'+tips.map(t=>(t.title||'')+':'+String(t.content||'').replace(/<[^>]+>/g,'')).join(' | '));
    const fm=pack.preA?.feature_matches;
    if(arr(fm?.team_A).length)lines.push('主队未来赛程：'+arr(fm.team_A).slice(0,2).map(x=>x.competition_name+' vs '+(x.home_short_name||x.home)+'-'+(x.away_short_name||x.away)).join('，'));
    if(arr(fm?.team_B).length)lines.push('客队未来赛程：'+arr(fm.team_B).slice(0,2).map(x=>x.competition_name+' vs '+(x.home_short_name||x.home)+'-'+(x.away_short_name||x.away)).join('，'));
    return lines.join('\n');
  }

  function matchKaiyunToDqdId(km){
    if(!km||!km.home||!km.away||typeof teamNameMatch!=='function')return '';
    const pools=[betDqd.matches, typeof ClubDays!=='undefined'?ClubDays.all():[]];
    for(const pool of pools){
      for(const dm of arr(pool)){
        if((teamNameMatch(dm.team_A_name,km.home)&&teamNameMatch(dm.team_B_name,km.away))||(teamNameMatch(dm.team_A_name,km.away)&&teamNameMatch(dm.team_B_name,km.home))){
          return String(dm.match_id||'');
        }
      }
    }
    return '';
  }

  function getKaiyunEnrichmentHtml(km){
    if(!km)return '';
    if(!betDqd.matches.length&&!betDqd.loading)ensureBetDqdPool();
    const mid=matchKaiyunToDqdId(km);
    if(!mid)return '';
    const pack=betDqd.detailCache.get(mid);
    if(!pack){loadBetDqdDetail(mid);return '<div class="dp-bet-bridge muted">正在自动拉取懂球帝百家欧亚盘与赛前情报…</div>'}
    const avg=pack.odds?.avg?.now;
    const tips=arr(pack.tips?.data).flatMap(b=>arr(b?.data?.tips||b?.tips)).slice(0,3);
    return '<div class="dp-bet-bridge">'
      +'<div class="row" style="margin-bottom:8px;flex-wrap:wrap">'
        +'<b style="color:#4ade80;font-size:13px">✦ 懂球帝百家欧亚盘联动已就绪</b>'
        +(avg?'<span class="pill ok">均赔 '+esc(avg.homeWin)+' / '+esc(avg.draw)+' / '+esc(avg.awayWin)+'</span>':'')
        +(pack.odds?.asia?.[0]?.now?'<span class="pill gold">亚盘 '+esc(pack.odds.asia[0].now.draw)+' ('+esc(pack.odds.asia[0].now.homeWin)+'/'+esc(pack.odds.asia[0].now.awayWin)+')</span>':'')
        +'<span class="sp"></span>'
        +'<button type="button" class="btn-ghost" style="padding:3px 9px;font-size:11.5px" onclick="DqdPro.openBetDqdMatch(\''+esc(mid)+'\')">展开完整18家欧亚盘 ↗</button>'
      +'</div>'
      +(tips.length?'<div class="dp-bridge-tips">'+tips.map(t=>'<span>• '+esc(t.title||String(t.content||'').replace(/<[^>]+>/g,'').slice(0,55))+'</span>').join('')+'</div>':'')
    +'</div>';
  }

  function getKaiyunAiBonus(km){
    const mid=matchKaiyunToDqdId(km);
    if(!mid)return '';
    const pack=betDqd.detailCache.get(mid);
    if(!pack)return '';
    return formatAiSnippetFromPack((km.home||'')+' vs '+(km.away||''),pack);
  }

  function renderBettingDqdOddsWorkspace(){
    if(!betDqd.matches.length&&!betDqd.loading)ensureBetDqdPool();
    put('#wsBar',
      '<span class="ws-title">📊 懂球帝百家欧亚盘 · 必发指数 & 赛前情报</span>'
      +'<span class="pill ok">免登录直连</span>'
      +'<span class="sp"></span>'
      +'<input class="dp-bet-q" value="'+esc(betDqd.query)+'" placeholder="筛选联赛 / 球队…" oninput="DqdPro.setBetQuery(this.value)">'
      +'<button type="button" class="btn-ghost" onclick="DqdPro.ensureBetDqdPool(true)">↻ 刷新赛程池</button>'
    );
    const q=betDqd.query.trim().toLowerCase();
    const list=betDqd.matches.filter(m=>!q||[m.competition_name,m.team_A_name,m.team_B_name].join(' ').toLowerCase().includes(q));
    if(betDqd.loading&&!list.length){
      put('#wsBody','<div class="col" style="padding:20px"><div class="skeleton"></div><div class="skeleton"></div><div class="skeleton"></div></div>');
      return;
    }
    const sel=list.find(m=>String(m.match_id)===betDqd.chosenId)||list[0];
    if(sel&&String(sel.match_id)!==betDqd.chosenId){betDqd.chosenId=String(sel.match_id);loadBetDqdDetail(betDqd.chosenId)}
    const pack=sel?betDqd.detailCache.get(String(sel.match_id)):null;

    const leftList='<div class="dp-bet-list">'+list.slice(0,80).map(m=>{
      const on=String(m.match_id)===betDqd.chosenId;
      const tm=String(m.start_play||'').slice(5,16);
      return '<button type="button" class="dp-bet-item'+(on?' on':'')+'" onclick="DqdPro.pickBetDqdMatch(\''+esc(m.match_id)+'\')">'
        +'<div class="dp-bi-top"><span>'+esc(m.competition_name||'')+'</span><small>'+esc(tm)+'</small></div>'
        +'<div class="dp-bi-vs"><b>'+esc(m.team_A_name)+'</b><span>'+(m.status==='Playing'?(m.fs_A+':'+m.fs_B):'vs')+'</span><b>'+esc(m.team_B_name)+'</b></div>'
      +'</button>';
    }).join('')+'</div>';

    let rightPane='<div class="blank"><h3>选择左侧任意比赛</h3>查看 18 家欧赔/凯利、16 家亚盘、大小球、角球、必发与官方赛前情报</div>';
    if(sel){
      const title=sel.team_A_name+' vs '+sel.team_B_name;
      if(!pack){
        rightPane='<div class="col" style="padding:20px"><div class="muted">正在同步 '+esc(title)+' 的百家欧亚盘与赛前情报…</div><div class="skeleton" style="height:220px;margin-top:12px"></div></div>';
      }else{
        const injectExpr='DqdPro.injectPackToAi(\''+esc(sel.match_id)+'\',\''+qEsc(title)+'\')';
        const avgH=pack.odds?.avg?.now?.homeWin||pack.odds?.euro?.[0]?.now?.homeWin||'';
        const avgD=pack.odds?.avg?.now?.draw||pack.odds?.euro?.[0]?.now?.draw||'';
        const avgA=pack.odds?.avg?.now?.awayWin||pack.odds?.euro?.[0]?.now?.awayWin||'';
        const quickPickBar=(avgH&&avgA)?'<div class="row" style="gap:6px;flex-wrap:wrap">'
          +'<span class="muted" style="font-size:12px">一键存入模拟账本：</span>'
          +'<button type="button" class="btn-ghost" style="padding:3px 9px;font-size:11.5px" onclick="DqdPro.saveSingleDqdToLedger(\''+esc(sel.match_id)+'\',\''+qEsc(sel.competition_name||'')+'\',\''+qEsc(sel.team_A_name)+'\',\''+qEsc(sel.team_B_name)+'\',\'主胜\','+Number(avgH)+')">📝 主胜 @'+esc(avgH)+'</button>'
          +(avgD?'<button type="button" class="btn-ghost" style="padding:3px 9px;font-size:11.5px" onclick="DqdPro.saveSingleDqdToLedger(\''+esc(sel.match_id)+'\',\''+qEsc(sel.competition_name||'')+'\',\''+qEsc(sel.team_A_name)+'\',\''+qEsc(sel.team_B_name)+'\',\'平局\','+Number(avgD)+')">📝 平局 @'+esc(avgD)+'</button>':'')
          +'<button type="button" class="btn-ghost" style="padding:3px 9px;font-size:11.5px" onclick="DqdPro.saveSingleDqdToLedger(\''+esc(sel.match_id)+'\',\''+qEsc(sel.competition_name||'')+'\',\''+qEsc(sel.team_A_name)+'\',\''+qEsc(sel.team_B_name)+'\',\'客胜\','+Number(avgA)+')">📝 客胜 @'+esc(avgA)+'</button>'
          +'</div>':'';
        // Live Odds Anomaly Radar (临场降水 & 欧亚盘背离检测)
        let radarHtml='';
        const euro0=pack.odds?.avg||pack.odds?.euro?.[0];
        const asia0=pack.odds?.asia?.[0];
        const signals=[];
        if(euro0?.init&&euro0?.now){
          const hDrop=((Number(euro0.init.homeWin)-Number(euro0.now.homeWin))/Math.max(1,Number(euro0.init.homeWin)))*100;
          const aDrop=((Number(euro0.init.awayWin)-Number(euro0.now.awayWin))/Math.max(1,Number(euro0.init.awayWin)))*100;
          if(hDrop>=7)signals.push('⚡ 主胜欧赔临场大降 '+hDrop.toFixed(1)+'% ('+euro0.init.homeWin+'→'+euro0.now.homeWin+')');
          if(aDrop>=7)signals.push('⚡ 客胜欧赔临场大降 '+aDrop.toFixed(1)+'% ('+euro0.init.awayWin+'→'+euro0.now.awayWin+')');
          if(asia0?.init&&asia0?.now){
            const asiaHUp=Number(asia0.now.homeWin)-Number(asia0.init.homeWin);
            if(hDrop>=5&&asiaHUp>=0.08)signals.push('⚠ 欧亚背离预警：欧赔降但亚盘主队反升水 (+'+asiaHUp.toFixed(2)+')，谨防机构诱盘');
          }
        }
        if(signals.length){
          radarHtml='<div class="glass-panel" style="padding:10px 14px;border-color:rgba(244,63,94,.42);background:linear-gradient(120deg,rgba(244,63,94,.14),rgba(10,16,26,.85))">'
            +'<div class="row" style="gap:8px;flex-wrap:wrap"><span class="ks-radar-tag">⚡ 临场异动雷达</span><span style="font-size:12.5px;color:#fecdd3;font-weight:700">'+esc(signals.join(' · '))+'</span><span class="sp"></span>'
            +'<button type="button" class="btn-ai" style="padding:3px 10px;font-size:11.5px" onclick="'+injectExpr+'">✦ DeepSeek 诊断诱盘</button></div></div>';
        }
        rightPane='<div class="col" style="gap:14px">'
          +'<div class="dp-bet-hdr"><div><span class="pill info">'+esc(sel.competition_name||'')+'</span><h3>'+esc(title)+'</h3></div>'
          +'<div class="row" style="gap:8px">'
          +'<button type="button" class="btn-ghost" onclick="DqdPro.launchMiniPip({mid:\''+esc(sel.match_id)+'\',home:\''+qEsc(sel.team_A_name)+'\',away:\''+qEsc(sel.team_B_name)+'\',score:\''+(sel.status==='Playing'?(sel.fs_A+'-'+sel.fs_B):'VS')+'\',stage:\''+(sel.status==='Playing'?'进行中':'未开赛')+'\',league:\''+qEsc(sel.competition_name||'')+'\',odds:\'均赔 '+esc(avgH+'/'+avgD+'/'+avgA)+'\'})">🗗 迷你窗</button>'
          +'<button type="button" class="btn-ai" onclick="'+injectExpr+'">✦ 一键交由 DeepSeek 量化分析</button></div></div>'
          +radarHtml
          +quickPickBar
          +renderMatchOddsPanel(pack.odds,sel.team_A_name,sel.team_B_name,'')
          +renderMatchPreIntel({pro:{tips:pack.tips,preAnalysis:pack.preA}},sel.team_A_name,sel.team_B_name)
        +'</div>';
      }
    }
    put('#wsBody','<div class="dp-bet-split">'+leftList+'<div class="dp-bet-right">'+rightPane+'</div></div>');
  }

  function injectPackToAi(mid,title){
    const pack=betDqd.detailCache.get(String(mid));
    if(!pack)return;
    const ctx=formatAiSnippetFromPack(title,pack);
    if(typeof linkedDqdContext!=='undefined')linkedDqdContext=ctx;
    if(typeof updateDqdLinkBadge==='function')updateDqdLinkBadge('已注入百家盘：'+title,'ok');
    if(typeof sendAiMessage==='function'){
      sendAiMessage('请基于懂球帝 18 家欧赔/凯利指数、16 家亚盘、大小球及官方赛前情报和未来赛程战意，对【'+title+'】输出一份完整的量化研报与核心风险提示。',
        '你是一名资深足球盘口量化分析师，请严格依据下方懂球帝百家欧亚盘口、凯利离散、赛前情报与赛程战意进行分析，禁止编造数据。\n\n'+ctx,'dqd:'+mid);
    }
  }

  // ================================================================
  // 6. WINDOW & GLOBAL DESKTOP UX ENGINE
  // ================================================================
  let winPinned=false;
  let playingCount=0;
  let livePollTimer=null;

  function toggleWinPin(){
    winPinned=!winPinned;
    invoke('win_set_always_on_top',{on:winPinned}).catch(()=>{});
    const btn=document.querySelector('#winPinBtn');
    if(btn){btn.classList.toggle('on',winPinned);btn.title=winPinned?'已置顶窗口（点击取消）':'窗口置顶（边看球边干活）'}
    if(typeof showToast==='function')showToast(winPinned?'📌 窗口已置顶':'窗口已取消置顶',winPinned?'主窗口将保持在最前端':'已恢复普通层级','🖥');
  }

  // ================================================================
  // 7. WEB AUDIO GOAL CHIME + LIVE GOAL / FINAL SCORE WATCHER
  // ================================================================
  let goalAlertsOn=localStorage.kymGoalAlerts!=='0';
  let goalSoundOn=localStorage.kymGoalSound!=='0';
  const liveScoreSnap=new Map(); // match_id -> { a, b, status }

  function playGoalSound(){
    if(!goalSoundOn)return;
    try{
      const AC=window.AudioContext||window.webkitAudioContext;
      if(!AC)return;
      const ctx=new AC();
      const nowT=ctx.currentTime;
      // Crisp 2-stage stadium whistle + triumphant emerald triad chime
      const beep=(freq,start,dur,vol,type='sine')=>{
        const osc=ctx.createOscillator(), g=ctx.createGain();
        osc.type=type;osc.frequency.setValueAtTime(freq,nowT+start);
        g.gain.setValueAtTime(0.0001,nowT+start);
        g.gain.exponentialRampToValueAtTime(vol,nowT+start+0.02);
        g.gain.exponentialRampToValueAtTime(0.0001,nowT+start+dur);
        osc.connect(g);g.connect(ctx.destination);
        osc.start(nowT+start);osc.stop(nowT+start+dur+0.02);
      };
      beep(523.25,0.00,0.22,0.12,'triangle'); // C5
      beep(659.25,0.10,0.26,0.14,'triangle'); // E5
      beep(783.99,0.20,0.34,0.15,'triangle'); // G5
      beep(1046.5,0.30,0.45,0.14,'sine');     // C6
      setTimeout(()=>{try{ctx.close()}catch{}},1100);
    }catch{}
  }

  function processLiveGoalDiffs(list){
    if(!goalAlertsOn||!Array.isArray(list))return;
    const favMap=typeof hubFavMatches!=='undefined'?hubFavMatches:new Map();
    const isMarq=typeof isMarqueeMatch==='function'?isMarqueeMatch:(()=>false);
    for(const m of list){
      const id=String(m.match_id||m.relate_id||'');
      if(!id)continue;
      const a=Number(m.fs_A), b=Number(m.fs_B);
      if(!Number.isFinite(a)||!Number.isFinite(b))continue;
      const st=String(m.status||'');
      const prev=liveScoreSnap.get(id);
      liveScoreSnap.set(id,{a,b,status:st});
      if(!prev)continue;
      const watched=favMap.has(id)||isMarq(m);
      if(!watched)continue;
      const scoredA=a>prev.a, scoredB=b>prev.b;
      if(scoredA||scoredB){
        const scorerTeam=scoredA?(m.team_A_name||'主队'):(m.team_B_name||'客队');
        const head='⚽ GOAL!! '+scorerTeam+' 破门！';
        const body=(m.competition_name?m.competition_name+' · ':'')+(m.team_A_name||'')+' '+a+' - '+b+' '+(m.team_B_name||'')+(m.minute?(' ('+m.minute+'\')'):'');
        playGoalSound();
        if(typeof showToast==='function'){
          showToast(head,body,'⚽',{
            gold:true,duration:10000,actionLabel:'看现场 ↗',
            onAction:()=>openDqdDetail('match',id,{home:m.team_A_name,away:m.team_B_name})
          });
        }
        try{
          if('Notification' in window&&Notification.permission==='granted'){
            new Notification('踢你妈 KYM · '+head,{body,silent:!goalSoundOn});
          }
        }catch{}
      }else if(prev.status==='Playing'&&st==='Played'&&favMap.has(id)){
        const head='🏁 关注比赛已终场';
        const body=(m.team_A_name||'')+' '+a+' - '+b+' '+(m.team_B_name||'');
        if(typeof showToast==='function')showToast(head,body,'🏁',{duration:8000});
        try{
          if('Notification' in window&&Notification.permission==='granted'){
            new Notification('踢你妈 KYM · '+head,{body,silent:true});
          }
        }catch{}
      }
    }
  }

  // ================================================================
  // 8. MINI FLOATING PIP SCOREBOARD LAUNCHER
  // ================================================================
  function launchMiniPip(payload){
    if(!payload||!payload.home)return;
    invoke('open_pip_window',{payload}).then(()=>{
      if(typeof showToast==='function')showToast('🗗 已弹出迷你悬浮记分牌',(payload.home||'')+' vs '+(payload.away||'')+' · 始终置顶每15秒同步','📌',{duration:3000});
    }).catch(e=>{
      if(typeof showToast==='function')showToast('无法弹出迷你窗',String(e),'⚠');
    });
  }

  // Listen when user clicks "↗ 回到主窗" inside mini PiP window
  if(typeof window!=='undefined'&&window.__TAURI__?.event?.listen){
    window.__TAURI__.event.listen('pip-open-match',ev=>{
      const d=ev?.payload||{};
      if(d.mid&&typeof openDqdDetail==='function'){
        if(typeof setAppMode==='function'&&typeof appMode!=='undefined'&&appMode!=='hub')setAppMode('hub');
        openDqdDetail('match',String(d.mid),{name:d.title||''});
      }
    }).catch(()=>{});
  }

  // ================================================================
  // 9. SPOTLIGHT CTRL+K COMMAND PALETTE (FUZZY COMMANDS + LIVE DQD SEARCH)
  // ================================================================
  const CMD_ITEMS=[
    {id:'home',ico:'🏟',title:'比赛中心',sub:'今日焦点豪门与实时赛况',kw:'home bisai zhongxin 比赛 首页',run:()=>{setAppMode('hub');openHubTab('home')}},
    {id:'matches',ico:'📅',title:'赛程大厅',sub:'按日期滚轮切换全部赛程',kw:'schedule saicheng 赛程 比赛日',run:()=>{setAppMode('hub');openHubTab('matches')}},
    {id:'pl',ico:'🦁',title:'英超联赛 · 积分与数据殿堂',sub:'英超积分榜 / 48项球员榜 / 历史殿堂',kw:'英超 pl premier league 4',run:()=>{setAppMode('hub');openLeagueDirectory('4','standings')}},
    {id:'laliga',ico:'🇪🇸',title:'西甲联赛 · 积分与豪门墙',sub:'皇马 / 巴萨 / 马竞',kw:'西甲 laliga 3',run:()=>{setAppMode('hub');openLeagueDirectory('3','standings')}},
    {id:'ucl',ico:'🌟',title:'欧冠联赛 · 积分与淘汰赛',sub:'UEFA Champions League',kw:'欧冠 ucl 6',run:()=>{setAppMode('hub');openLeagueDirectory('6','standings')}},
    {id:'world',ico:'🌍',title:'世界榜 · 全球身价 / FIFA / 欧战系数',sub:'哈兰德/姆巴佩身价榜、世界俱乐部榜、欧足联5年系数',kw:'世界榜 身价 fifa uefa 欧战 market value',run:()=>{setAppMode('hub');openLeagueDirectory(dqdLeagueCid||'4','world')}},
    {id:'history',ico:'🏆',title:'联赛历史殿堂',sub:'历届冠军 / 金靴 / 历史射手王 / 最佳球员',kw:'历史 殿堂 冠军 金靴 history',run:()=>{setAppMode('hub');openLeagueDirectory(dqdLeagueCid||'4','history')}},
    {id:'videos',ico:'🎬',title:'官方视频集锦专区',sub:'英超/西甲/意甲/德甲/中超进球集锦与独家专访',kw:'视频 集锦 video highlights',run:()=>{setAppMode('hub');loadDqdNews('video')}},
    {id:'cr7',ico:'🐐',title:'阿伟罗今天进球了吗？',sub:'千球执念 · 实时生涯总进球与利雅得胜利赛程',kw:'阿伟罗 c罗 cr7 ronaldo 千球',run:()=>{setAppMode('hub');openHubTab('cr7')}},
    {id:'utd',ico:'😈',title:'曼联今天换帅了吗？',sub:'老特拉福德生存日历 · 懂球帝实时主帅监测',kw:'曼联 换帅 波切蒂诺 man utd',run:()=>{setAppMode('hub');openHubTab('utd')}},
    {id:'game',ico:'🎮',title:'足一把 · 本地离线游戏厅（6款）',sub:'足一把 / 看转会 / 生涯模拟 / 身价猜球星 / 神评猜球星 / 梦幻11人',kw:'足一把 游戏 game zuyiba 抽卡 盲盒',run:()=>{setAppMode('hub');openHubTab('game')}},
    {id:'wall',ico:'📺',title:'欧冠之夜 · 多屏实况监控墙',sub:'4格 / 6格同屏盯球，破门金光爆闪',kw:'多屏 监控 欧冠 wall live',run:()=>{setAppMode('hub');KymStudio?.openMultiWall(4)}},
    {id:'boss',ico:'🕶',title:'老板键 · 一键伪装代码终端 (Ctrl+Shift+B)',sub:'0.05秒伪装成 VS Code 编译日志，底部暗藏实时比分',kw:'老板键 摸鱼 伪装 boss code',run:()=>KymStudio?.toggleBossKey()},
    {id:'spurs',ico:'🏆',title:'热刺今天夺冠了吗？（空奖杯柜）',sub:'北伦敦奖杯柜空置机械计时器与痛失决赛编年史',kw:'热刺 夺冠 spurs 奖杯',run:()=>{setAppMode('hub');openHubTab('spurs')}},
    {id:'chelsea',ico:'🚌',title:'切尔西大巴今天超载了吗？',sub:'直连懂球帝切尔西大名单实时荷载与可凑首发套数',kw:'切尔西 大巴 chelsea 超载',run:()=>{setAppMode('hub');openHubTab('chelsea')}},
    {id:'profile',ico:'🎖️',title:'我的个人足球档案 & 隐藏成就',sub:'看球轨迹、偷看波切蒂诺次数与 8 枚隐藏勋章',kw:'档案 成就 年度 profile badge',run:()=>KymStudio?.openPersonalProfile()},
    {id:'arc_mv',ico:'📉',title:'原创小游戏 · 看身价曲线猜球星',sub:'凭德转身价过山车折线图猜球星',kw:'身价 曲线 猜球星 mv',run:()=>{setAppMode('hub');switchLocalGame('mv-guess')}},
    {id:'arc_cm',ico:'💬',title:'原创小游戏 · 看神评猜球星',sub:'凭打码高赞球迷神评猜出对应球星',kw:'神评 评论 猜球星 comment',run:()=>{setAppMode('hub');switchLocalGame('comment-guess')}},
    {id:'arc_gc',ico:'🃏',title:'原创小游戏 · 梦幻11人盲盒抽卡',sub:'1141名球星十连抽组 4-3-3 阵容 + DeepSeek 辣评',kw:'盲盒 抽卡 梦幻11人 gacha',run:()=>{setAppMode('hub');switchLocalGame('squad-gacha')}},
    {id:'bet_dqd',ico:'🏛',title:'赌你妈 · 免登录百家欧亚盘',sub:'18家欧赔/凯利 + 16家亚盘 + 必发 + DeepSeek 研报',kw:'百家 欧赔 亚盘 赌你妈 odds',run:()=>{setAppMode('betting');setWorkspace('dqd_odds')}},
    {id:'bet_ledger',ico:'📒',title:'赌你妈 · 模拟投注账本与复盘',sub:'红黑单自动结算 · 累计盈亏曲线 · AI 复盘',kw:'账本 模拟 复盘 红黑单 ledger',run:()=>{setAppMode('betting');setWorkspace('ledger')}},
    {id:'pin',ico:'📌',title:'切换窗口置顶 (Alt+P)',sub:'保持主窗口始终悬浮在屏幕最前端',kw:'置顶 pin top',run:()=>toggleWinPin()},
    {id:'fs',ico:'⛶',title:'切换真全屏模式 (F11)',sub:'沉浸式全屏看球 / 盯盘',kw:'全屏 fullscreen f11',run:()=>invoke('win_toggle_fullscreen').then(fs=>document.body.classList.toggle('win-fullscreen',!!fs)).catch(()=>{})},
    {id:'settings',ico:'⚙',title:'偏好设置 · 音效与缓存管理',sub:'进球提醒、音效试听、赌你妈开关、快捷键一览',kw:'设置 缓存 音效 settings',run:()=>openHubSettings()},
    {id:'fav',ico:'⭐',title:'我的关注列表',sub:'已关注的球队、球星与开赛提醒',kw:'关注 收藏 fav',run:()=>{setAppMode('hub');openHubTab('fav')}}
  ];

  let cmdResults=[], cmdIdx=0, cmdSearchTimer=null, cmdReqSeq=0;

  function ensureCmdModal(){
    let dlg=document.querySelector('#kymCmdModal');
    if(dlg)return dlg;
    dlg=document.createElement('dialog');
    dlg.id='kymCmdModal';
    dlg.className='dp-cmd-dlg';
    dlg.innerHTML=''
      +'<div class="dp-cmd-box">'
        +'<div class="dp-cmd-input-row">'
          +'<span class="dp-cmd-ico">⌘</span>'
          +'<input id="kymCmdInput" autocomplete="off" spellcheck="false" placeholder="搜索球队、球员、新闻，或输入指令（如：百家盘 / 世界榜 / 阿伟罗 / 置顶）…">'
          +'<kbd>ESC</kbd>'
        +'</div>'
        +'<div class="dp-cmd-list" id="kymCmdList"></div>'
        +'<div class="dp-cmd-foot"><span>↑↓ 选择</span><span>Enter 直达</span><span>支持懂球帝全站实时联想</span></div>'
      +'</div>';
    document.body.appendChild(dlg);
    dlg.addEventListener('mousedown',e=>{if(e.target===dlg)dlg.close()});
    const inp=dlg.querySelector('#kymCmdInput');
    inp.addEventListener('input',()=>onCmdInput(inp.value));
    inp.addEventListener('keydown',e=>{
      if(e.key==='ArrowDown'){e.preventDefault();if(cmdResults.length){cmdIdx=(cmdIdx+1)%cmdResults.length;paintCmdList()}}
      else if(e.key==='ArrowUp'){e.preventDefault();if(cmdResults.length){cmdIdx=(cmdIdx-1+cmdResults.length)%cmdResults.length;paintCmdList()}}
      else if(e.key==='Enter'){
        e.preventDefault();
        if(cmdResults[cmdIdx])runCmdItem(cmdIdx);
        else if(inp.value.trim()){dlg.close();if(typeof runGlobalSearch==='function')runGlobalSearch(inp.value.trim())}
      }
    });
    return dlg;
  }

  function openCmdPalette(){
    const dlg=ensureCmdModal();
    const inp=dlg.querySelector('#kymCmdInput');
    inp.value='';
    cmdIdx=0;
    onCmdInput('');
    if(!dlg.open)dlg.showModal();
    setTimeout(()=>inp.focus(),20);
  }

  function onCmdInput(raw){
    const q=String(raw||'').trim().toLowerCase();
    const local=CMD_ITEMS.filter(it=>!q||[it.title,it.sub,it.kw].join(' ').toLowerCase().includes(q)).slice(0,q?6:10);
    cmdResults=local.map(it=>({kind:'cmd',...it}));
    cmdIdx=0;
    paintCmdList(q?'正在联想懂球帝球队与球星…':'');
    clearTimeout(cmdSearchTimer);
    if(q.length>=1){
      const seq=++cmdReqSeq;
      cmdSearchTimer=setTimeout(async()=>{
        try{
          const res=await invoke('dqd_search',{keyword:raw.trim()});
          if(seq!==cmdReqSeq)return;
          const remote=[];
          for(const t of arr(res?.teams).slice(0,4)){
            const nm=stripHtml(t.team_name||'');
            remote.push({kind:'team',img:t.team_img||'',title:nm,sub:[t.team_en_name,t.country].filter(Boolean).join(' · ')||'俱乐部档案',tag:'球队',run:()=>{setAppMode('hub');openDqdDetail('team',String(t.team_id),{name:nm,img:t.team_img||''})}});
          }
          for(const p of arr(res?.players).slice(0,5)){
            const nm=stripHtml(p.person_name||'');
            remote.push({kind:'player',img:p.person_img||'',round:true,title:nm,sub:[p.team,p.position,p.nationality].filter(Boolean).join(' · ')||'球员档案',tag:'球员',run:()=>{setAppMode('hub');openDqdDetail('player',String(p.person_id),{name:nm,img:p.person_img||''})}});
          }
          for(const n of arr(res?.news).slice(0,3)){
            const aid=String(n.id||n.article_id||'');
            const nm=stripHtml(n.title||n.label||'');
            if(aid&&nm)remote.push({kind:'news',ico:'📰',title:nm,sub:n.published_at||n.display_time||'懂球帝资讯',tag:'新闻',run:()=>{setAppMode('hub');openDqdArticle(aid,{title:nm})}});
          }
          cmdResults=[...local.map(it=>({kind:'cmd',...it})),...remote];
          if(cmdIdx>=cmdResults.length)cmdIdx=0;
          paintCmdList('');
        }catch{paintCmdList('')}
      },240);
    }
  }

  function paintCmdList(hint=''){
    const host=document.querySelector('#kymCmdList');
    if(!host)return;
    if(!cmdResults.length){
      host.innerHTML='<div class="dp-cmd-empty">'+(hint||'按 Enter 键全站搜索该关键词')+'</div>';
      return;
    }
    host.innerHTML=cmdResults.map((it,i)=>{
      const ico=it.img
        ?'<img class="dp-cmd-ava'+(it.round?' round':'')+'" referrerpolicy="no-referrer" src="'+esc(it.img)+'" onerror="this.style.display=\'none\'">'
        :'<span class="dp-cmd-emoji">'+esc(it.ico||'⚡')+'</span>';
      return '<button type="button" class="dp-cmd-item'+(i===cmdIdx?' on':'')+'" onmouseenter="DqdPro.hoverCmd('+i+')" onclick="DqdPro.runCmdItem('+i+')">'
        +ico
        +'<div class="dp-cmd-txt"><b>'+esc(it.title)+'</b><small>'+esc(it.sub||'')+'</small></div>'
        +(it.tag?'<span class="dp-cmd-tag">'+esc(it.tag)+'</span>':'<span class="dp-cmd-tag cmd">快捷指令</span>')
      +'</button>';
    }).join('')+(hint?'<div class="dp-cmd-hint">'+esc(hint)+'</div>':'');
  }

  function runCmdItem(i){
    const it=cmdResults[i];
    const dlg=document.querySelector('#kymCmdModal');
    if(dlg&&dlg.open)dlg.close();
    if(it&&typeof it.run==='function')it.run();
  }

  // ================================================================
  // 10. BETTING PRO SIMULATION LEDGER (模拟投注账本 + 自动红黑结算 + 盈亏曲线)
  // ================================================================
  let simLedger=[];
  let ledgerFilter='all';
  let tkSeq=0;
  try{simLedger=JSON.parse(localStorage.betSimLedger||'[]');if(!Array.isArray(simLedger))simLedger=[]}catch{simLedger=[]}
  function saveLedgerStore(){
    try{localStorage.betSimLedger=JSON.stringify(simLedger.slice(0,200))}catch{}
    updateLedgerBadge();
  }
  function updateLedgerBadge(){
    const el=document.querySelector('#cntLedger');
    if(!el)return;
    const pend=simLedger.filter(x=>x.status==='pending').length;
    el.textContent=pend||simLedger.length;
    el.classList.toggle('has',pend>0);
  }

  function saveParlayToLedger(){
    if(typeof parlayLegs==='undefined'||!parlayLegs.length){
      if(typeof showToast==='function')showToast('串关单为空','请先选择至少 1 场比赛再存入模拟账本','📒');
      return;
    }
    const math=calcParlayMath();
    const ticket={
      id:'tk_'+Date.now().toString(36)+'_'+(++tkSeq),
      createdAt:new Date().toLocaleString('zh-CN',{hour12:false}).slice(0,16),
      modeLabel:math.mode.label,
      stake:Number(math.totalStake)||Number(parlayStake)||100,
      odd:Number(math.n1Odd)||1,
      potentialReturn:Number(math.maxReturn)||0,
      status:'pending', // 'pending' | 'won' | 'lost' | 'push'
      pnl:0,
      legs:parlayLegs.map(l=>({
        matchKey:l.matchKey,home:l.home,away:l.away,league:l.league||'足球',
        label:l.label,odd:l.odd,dqdMid:matchKaiyunToDqdId(matches.get(l.matchKey)||{home:l.home,away:l.away})
      }))
    };
    simLedger.unshift(ticket);
    saveLedgerStore();
    if(typeof showToast==='function')showToast('📒 已存入模拟账本',ticket.modeLabel+' · 模拟本金 ¥'+ticket.stake+' · 预计返还 ¥'+ticket.potentialReturn,'✅',{
      gold:true,actionLabel:'查看账本 ↗',onAction:()=>{setWorkspace('ledger')}
    });
    if(workspace==='ledger'&&typeof render==='function')render();
  }

  function saveSingleDqdToLedger(mid,league,home,away,pickLabel,odd){
    const o=Number(odd);
    if(!(o>1))return;
    const stake=100;
    const ticket={
      id:'tk_'+Date.now().toString(36)+'_'+(++tkSeq),
      createdAt:new Date().toLocaleString('zh-CN',{hour12:false}).slice(0,16),
      modeLabel:'百家盘单关',
      stake,odd:o,potentialReturn:+(stake*o).toFixed(2),
      status:'pending',pnl:0,
      legs:[{matchKey:String(mid),home,away,league:league||'足球',label:pickLabel,odd:o,dqdMid:String(mid)}]
    };
    simLedger.unshift(ticket);
    saveLedgerStore();
    if(typeof showToast==='function')showToast('📒 已记录单关模拟单',home+' vs '+away+' · '+pickLabel+' @'+o.toFixed(2),'✅');
  }

  function settleTicket(id,status){
    const tk=simLedger.find(x=>x.id===id);
    if(!tk)return;
    tk.status=status;
    if(status==='won')tk.pnl=+(tk.potentialReturn-tk.stake).toFixed(2);
    else if(status==='lost')tk.pnl=-tk.stake;
    else tk.pnl=0;
    tk.settledAt=new Date().toLocaleString('zh-CN',{hour12:false}).slice(5,16);
    saveLedgerStore();
    if(typeof render==='function')render();
  }

  function deleteTicket(id){
    simLedger=simLedger.filter(x=>x.id!==id);
    saveLedgerStore();
    if(typeof render==='function')render();
  }

  function evalLegOutcome(leg,fsA,fsB){
    const lbl=String(leg.label||'');
    if(/主胜|主赢/.test(lbl)&&!/让/.test(lbl))return fsA>fsB?'won':'lost';
    if(/客胜|客赢/.test(lbl)&&!/让/.test(lbl))return fsB>fsA?'won':'lost';
    if(/平局|^平/.test(lbl)&&!/让/.test(lbl))return fsA===fsB?'won':'lost';
    const ouM=lbl.match(/(大|小)\s*(\d+(?:\.\d+)?)/);
    if(ouM){
      const line=Number(ouM[2]), tot=fsA+fsB;
      if(tot===line)return 'push';
      return (ouM[1]==='大'?tot>line:tot<line)?'won':'lost';
    }
    return 'unknown';
  }

  async function autoSettleLedger(){
    const pend=simLedger.filter(x=>x.status==='pending');
    if(!pend.length){if(typeof showToast==='function')showToast('暂无待结算注单','所有模拟单均已结算','📒');return}
    let settled=0;
    for(const tk of pend){
      let allWon=true, anyLost=false, anyUnknown=false;
      for(const leg of arr(tk.legs)){
        const mid=leg.dqdMid||matchKaiyunToDqdId({home:leg.home,away:leg.away});
        if(!mid||!/^\d+$/.test(mid)){anyUnknown=true;continue}
        const det=await invoke('dqd_match_detail_json',{id:mid}).catch(()=>null);
        const ms=det?.matchSample;
        if(!ms||ms.status!=='Played'||ms.fs_A===''||ms.fs_B===''){anyUnknown=true;continue}
        const a=Number(ms.fs_A), b=Number(ms.fs_B);
        leg.finalScore=a+'-'+b;
        const r=evalLegOutcome(leg,a,b);
        if(r==='lost'){anyLost=true;allWon=false}
        else if(r==='unknown'){anyUnknown=true;allWon=false}
      }
      if(anyLost){settleTicket(tk.id,'lost');settled++}
      else if(allWon&&!anyUnknown){settleTicket(tk.id,'won');settled++}
    }
    saveLedgerStore();
    if(typeof render==='function')render();
    if(typeof showToast==='function')showToast('自动核对完成',settled?'已自动结算 '+settled+' 笔完场模拟单':'暂无新的完场可自动判定注单（可手动点击 ✅/❌ 标记）','📒');
  }

  function aiAuditLedger(){
    if(!simLedger.length){if(typeof showToast==='function')showToast('账本为空','先存入几笔模拟注单后再复盘','📒');return}
    const lines=simLedger.slice(0,25).map((t,i)=>(i+1)+') ['+t.status+'] '+t.modeLabel+' 本金¥'+t.stake+' @'+t.odd+' 盈亏¥'+t.pnl+' | '+t.legs.map(l=>l.league+':'+l.home+'vs'+l.away+'('+l.label+(l.finalScore?' 终场'+l.finalScore:'')+')').join(' + '));
    const sys='你是一名资深足球风控与复盘教练。请分析用户的历史模拟投注账本，指出：1) 胜率与盈亏结构；2) 哪些联赛/玩法/串关关数最容易踩坑；3) 可落地的凯利仓位与风控改进建议。严禁鼓励真实赌博。\n\n'+lines.join('\n');
    if(typeof sendAiMessage==='function')sendAiMessage('请全面复盘我的模拟投注账本，帮我找出最容易黑单的习惯和改进策略。',sys,'__ledger__');
  }

  function renderLedgerWorkspace(){
    const done=simLedger.filter(x=>x.status==='won'||x.status==='lost'||x.status==='push');
    const wins=done.filter(x=>x.status==='won').length;
    const winRate=done.length?((wins*100)/done.length).toFixed(1):'0.0';
    const totalPnl=done.reduce((s,x)=>s+(Number(x.pnl)||0),0);
    const totalStakedDone=done.reduce((s,x)=>s+(Number(x.stake)||0),0);
    const roi=totalStakedDone>0?((totalPnl*100)/totalStakedDone).toFixed(1):'0.0';
    const pendStake=simLedger.filter(x=>x.status==='pending').reduce((s,x)=>s+(Number(x.stake)||0),0);

    put('#wsBar',
      '<span class="ws-title">📒 模拟投注账本 &amp; 红黑复盘</span>'
      +'<span class="pill '+(totalPnl>=0?'ok':'warn')+'">累计模拟盈亏 '+(totalPnl>=0?'+':'')+'¥'+totalPnl.toFixed(0)+'</span>'
      +'<span class="sp"></span>'
      +'<button type="button" class="btn-ghost" onclick="DqdPro.autoSettleLedger()">↻ 自动核对完场比分</button>'
      +'<button type="button" class="btn-ai" onclick="DqdPro.aiAuditLedger()">✦ DeepSeek 复盘账本</button>'
    );

    const kpis='<div class="parlay-kpi-bar">'
      +'<div class="pk-card"><small>已结算胜率 ('+wins+'/'+done.length+')</small><b>'+winRate+'%</b></div>'
      +'<div class="pk-card '+(totalPnl>=0?'mint':'warn')+'"><small>累计模拟净盈亏</small><b>'+(totalPnl>=0?'+':'')+'¥'+totalPnl.toFixed(0)+'</b></div>'
      +'<div class="pk-card '+(Number(roi)>=0?'mint':'warn')+'"><small>模拟投资回报率 (ROI)</small><b>'+(Number(roi)>=0?'+':'')+roi+'%</b></div>'
      +'<div class="pk-card"><small>待结算在途本金</small><b>¥'+pendStake+'</b></div>'
    +'</div>';

    // Cumulative P&L curve SVG
    let curveHtml='';
    if(done.length>=2){
      const chron=[...done].reverse();
      let acc=0;
      const pts=[0,...chron.map(x=>(acc+=Number(x.pnl)||0))];
      const W=720,H=110,pad=16;
      const mx=Math.max(10,...pts), mn=Math.min(-10,...pts), span=mx-mn||1;
      const xOf=i=>pad+(i/(pts.length-1))*(W-pad*2);
      const yOf=v=>pad+(1-(v-mn)/span)*(H-pad*2);
      const zeroY=yOf(0);
      const poly=pts.map((v,i)=>xOf(i).toFixed(1)+','+yOf(v).toFixed(1)).join(' ');
      const col=acc>=0?'#4ade80':'#fb7185';
      curveHtml='<div class="glass-panel" style="padding:10px 14px"><div class="row" style="margin-bottom:6px"><b style="font-size:12.5px">📈 累计模拟盈亏曲线</b><span class="sp"></span><small class="muted">共 '+done.length+' 笔已结算</small></div>'
        +'<svg viewBox="0 0 '+W+' '+H+'" style="width:100%;height:105px;display:block">'
          +'<line x1="'+pad+'" y1="'+zeroY.toFixed(1)+'" x2="'+(W-pad)+'" y2="'+zeroY.toFixed(1)+'" stroke="rgba(255,255,255,.2)" stroke-dasharray="4,4"/>'
          +'<polyline points="'+poly+'" fill="none" stroke="'+col+'" stroke-width="2.4" stroke-linejoin="round"/>'
          +pts.map((v,i)=>'<circle cx="'+xOf(i).toFixed(1)+'" cy="'+yOf(v).toFixed(1)+'" r="3" fill="'+(v>=0?'#4ade80':'#fb7185')+'"/>').join('')
        +'</svg></div>';
    }

    const flts=[['all','全部 ('+simLedger.length+')'],['pending','待结算'],['won','红单 ✅'],['lost','黑单 ❌']];
    const fltBar='<div class="dp-filter-pills">'+flts.map(([id,lbl])=>'<button type="button" class="'+(ledgerFilter===id?'on':'')+'" onclick="DqdPro.setLedgerFilter(\''+id+'\')">'+lbl+'</button>').join('')+'</div>';

    const shown=ledgerFilter==='all'?simLedger:simLedger.filter(x=>x.status===ledgerFilter);
    const listHtml=shown.length?shown.map(tk=>{
      const stCls=tk.status==='won'?'ok':tk.status==='lost'?'hot':'info';
      const stLbl=tk.status==='won'?('红单 +¥'+tk.pnl):tk.status==='lost'?('黑单 -¥'+tk.stake):tk.status==='push'?'走水 ¥0':'待结算';
      return '<div class="dp-tk-card">'
        +'<div class="dp-tk-hd"><span class="pill '+stCls+'">'+stLbl+'</span><b>'+esc(tk.modeLabel)+' · @'+Number(tk.odd).toFixed(2)+'</b><span class="muted">模拟本金 ¥'+tk.stake+' · '+esc(tk.createdAt)+'</span><span class="sp"></span>'
          +'<div class="dp-tk-acts">'
            +'<button type="button" title="标为红单" onclick="DqdPro.settleTicket(\''+tk.id+'\',\'won\')">✅</button>'
            +'<button type="button" title="标为黑单" onclick="DqdPro.settleTicket(\''+tk.id+'\',\'lost\')">❌</button>'
            +'<button type="button" title="标为走水" onclick="DqdPro.settleTicket(\''+tk.id+'\',\'push\')">⚖</button>'
            +'<button type="button" title="删除记录" onclick="DqdPro.deleteTicket(\''+tk.id+'\')">🗑</button>'
          +'</div></div>'
        +'<div class="dp-tk-legs">'+arr(tk.legs).map(l=>'<div class="dp-tk-leg"><span class="muted">'+esc(l.league||'')+'</span><b>'+esc(l.home)+' vs '+esc(l.away)+'</b><span class="pill gold">'+esc(l.label)+' @'+Number(l.odd).toFixed(2)+'</span>'+(l.finalScore?'<span class="pill ok">终场 '+esc(l.finalScore)+'</span>':'')+'</div>').join('')+'</div>'
      +'</div>';
    }).join(''):'<div class="blank"><h3>暂无模拟账本记录</h3>在「智能打串工作台」或「免登录百家欧亚盘」中点击 <b>📝 存入模拟账本</b>，即可追踪胜率曲线并让 DeepSeek 深度复盘。</div>';

    put('#wsBody','<div class="parlay-wrap">'+kpis+curveHtml+fltBar+'<div class="col" style="gap:8px">'+listHtml+'</div></div>');
  }

  // ================================================================
  // 11. ULTIMATE DUAL PLAYER PK MODAL (六维雷达 + 荣誉/巅峰身价/伤病 + 双身价曲线叠图)
  // ================================================================
  function renderDualMarketChart(a,b){
    const pa=arr(a.marketHistory), pb=arr(b.marketHistory);
    if(pa.length<2&&pb.length<2)return '';
    const allPts=[...pa,...pb];
    const minYr=Math.min(...allPts.map(p=>Number(String(p.date).slice(0,4))||2020));
    const maxYr=Math.max(...allPts.map(p=>Number(String(p.date).slice(0,4))||2026));
    const maxV=Math.max(...allPts.map(p=>p.val),1e6);
    const W=620,H=146,padL=46,padR=16,padT=16,padB=24;
    const toYearFrac=dt=>{
      const m=String(dt).match(/^(\d{4})(?:-(\d{2}))?/);
      return m?(Number(m[1])+(Number(m[2]||6)-1)/12):minYr;
    };
    const spanYr=Math.max(1,maxYr-minYr+0.9);
    const xOf=dt=>padL+((toYearFrac(dt)-minYr)/spanYr)*(W-padL-padR);
    const yOf=v=>padT+(1-(v/maxV))*(H-padT-padB);
    const lineOf=(pts,col)=>pts.length>=2?'<polyline points="'+pts.map(p=>xOf(p.date).toFixed(1)+','+yOf(p.val).toFixed(1)).join(' ')+'" fill="none" stroke="'+col+'" stroke-width="2.3" stroke-linejoin="round"/>':'';
    const ticks=[0.5,1].map(r=>{
      const y=yOf(maxV*r);
      return '<line x1="'+padL+'" y1="'+y.toFixed(1)+'" x2="'+(W-padR)+'" y2="'+y.toFixed(1)+'" stroke="rgba(255,255,255,.08)" stroke-dasharray="3,4"/>'
        +'<text x="'+(padL-5)+'" y="'+(y+3.5).toFixed(1)+'" text-anchor="end" fill="#829b9e" font-size="10">'+esc(fmtEur(maxV*r))+'</text>';
    }).join('');
    const yrs=[];
    const step=Math.max(1,Math.ceil((maxYr-minYr)/6));
    for(let y=minYr;y<=maxYr;y+=step)yrs.push(y);
    if(yrs[yrs.length-1]!==maxYr)yrs.push(maxYr);
    const xLbl=yrs.map(y=>'<text x="'+xOf(y+'-06').toFixed(1)+'" y="'+(H-6)+'" text-anchor="middle" fill="#829b9e" font-size="10">'+y+'</text>').join('');
    return '<div class="dp-pk-chart"><div class="row" style="margin-bottom:6px"><b style="font-size:12.5px">📈 历史身价双曲线同屏对比</b><span class="sp"></span><span class="pill ok">● '+esc(a.title)+'</span><span class="pill gold">● '+esc(b.title)+'</span></div>'
      +'<svg viewBox="0 0 '+W+' '+H+'" style="width:100%;height:auto;display:block">'+ticks+xLbl+lineOf(pa,'#34d399')+lineOf(pb,'#fbbf24')+'</svg></div>';
  }

  function renderUltimateCompareHtml(a,b){
    const aRedar=a.ability?.redar||[], bRedar=b.ability?.redar||[];
    const aOvr=a.ability?.average?.val||'-', bOvr=b.ability?.average?.val||'-';
    const aWan=typeof getPlayerBaseMarketWan==='function'?getPlayerBaseMarketWan(a.base):0;
    const bWan=typeof getPlayerBaseMarketWan==='function'?getPlayerBaseMarketWan(b.base):0;
    const peakA=arr(a.marketHistory).reduce((m,p)=>Math.max(m,p.val),0);
    const peakB=arr(b.marketHistory).reduce((m,p)=>Math.max(m,p.val),0);
    const honA=arr(a.honors).reduce((s,h)=>s+(Number(h.times)||1),0);
    const honB=arr(b.honors).reduce((s,h)=>s+(Number(h.times)||1),0);
    const indA=arr(a.honors).filter(h=>h.cat==='individual').reduce((s,h)=>s+(Number(h.times)||1),0);
    const indB=arr(b.honors).filter(h=>h.cat==='individual').reduce((s,h)=>s+(Number(h.times)||1),0);
    const injA=arr(a.injuries).reduce((s,x)=>s+(Number(x.days)||0),0);
    const injB=arr(b.injuries).reduce((s,x)=>s+(Number(x.days)||0),0);

    const cmpRow=(lbl,va,vb,fmtA,fmtB,lowerBetter=false)=>{
      const mx=Math.max(va,vb,1);
      const aWin=lowerBetter?(va<=vb&&va>0):(va>=vb&&va>0);
      const bWin=lowerBetter?(vb<=va&&vb>0):(vb>=va&&vb>0);
      return '<div class="pl-cmp-row">'
        +'<b style="text-align:right;color:'+(aWin?'#6ee7b7':'#94a3b8')+'">'+esc(fmtA)+'</b>'
        +'<div class="pl-cmp-bar l"><i style="width:'+Math.round((va/mx)*100)+'%;background:#34d399"></i></div>'
        +'<span style="text-align:center;color:#e2e8f0;font-weight:600">'+esc(lbl)+'</span>'
        +'<div class="pl-cmp-bar"><i style="width:'+Math.round((vb/mx)*100)+'%;background:#fbbf24"></i></div>'
        +'<b style="color:'+(bWin?'#fbbf24':'#94a3b8')+'">'+esc(fmtB)+'</b></div>';
    };

    const hardRows=[
      (aWan||bWan)?cmpRow('当前身价',aWan,bWan,fmtMarketValue(aWan)||'—',fmtMarketValue(bWan)||'—'):'',
      (peakA||peakB)?cmpRow('巅峰身价',peakA,peakB,fmtEur(peakA)||'—',fmtEur(peakB)||'—'):'',
      (honA||honB)?cmpRow('荣誉总数',honA,honB,honA+' 座',honB+' 座'):'',
      (indA||indB)?cmpRow('个人奖项',indA,indB,indA+' 项',indB+' 项'):'',
      (injA||injB)?cmpRow('伤病休战',injA,injB,injA+' 天',injB+' 天',true):''
    ].filter(Boolean).join('');

    const radarRows=aRedar.map((it,idx)=>cmpRow(it.name,Number(it.val)||0,Number(bRedar[idx]?.val)||0,String(it.val||0),String(bRedar[idx]?.val||0))).join('');

    const pCard=(p,cls)=>'<div class="dp-pk-side '+cls+'">'
      +(p.base?.person_logo?'<img referrerpolicy="no-referrer" src="'+esc(p.base.person_logo)+'" onerror="this.hidden=true">':'')
      +'<div><b>'+esc(p.title)+'</b><small>'+esc([p.base?.team_info?.team_name||p.base?.team_name,p.base?.age].filter(Boolean).join(' · '))+'</small></div>'
      +'<span class="dp-pk-ovr">'+(p.ability?.average?.val||'—')+'</span></div>';

    return '<div class="dp-pk-modal">'
      +'<div class="dp-pk-vs">'+pCard(a,'a')+'<span class="dp-pk-mid">VS</span>'+pCard(b,'b')+'</div>'
      +'<div class="dp-pk-grid">'
        +'<div>'+(aRedar.length>=3&&typeof buildPlayerRadarSvg==='function'?buildPlayerRadarSvg(aRedar,bRedar):'')+'</div>'
        +'<div class="col" style="gap:5px;justify-content:center">'+hardRows+radarRows+'</div>'
      +'</div>'
      +renderDualMarketChart(a,b)
      +'<div class="row" style="justify-content:flex-end;margin-top:10px"><button class="btn-ghost" style="padding:4px 11px;font-size:12px" onclick="clearComparedPlayer();$(\'#info\').close()">清空对比槽</button></div>'
    +'</div>';
  }

  // ================================================================
  // 12. OFFICIAL VIDEO HIGHLIGHTS HUB (懂球帝官方视频集锦专区)
  // ================================================================
  const videoState={data:null,loading:false,cat:'yingchao_list'};
  const VIDEO_CATS=[
    ['yingchao_list','英超'],['xijia_list','西甲'],['yijia_list','意甲'],
    ['dejia_list','德甲'],['wuzhou_list','五洲足坛'],['zhongchao_list','中国足球'],['xianqing_list','闲情趣闻']
  ];

  async function ensureVideoTabs(force=false){
    if(videoState.loading)return;
    if(!force&&videoState.data)return;
    videoState.loading=true;
    if(dqdTab==='news'&&typeof renderHubNews==='function')renderHubNews();
    try{
      const res=await invoke('dqd_video_tabs');
      videoState.data=res?.data||null;
    }catch{videoState.data={error:'官方视频拉取失败'}}
    finally{
      videoState.loading=false;
      if(dqdTab==='news'&&typeof renderHubNews==='function')renderHubNews();
    }
  }

  function renderVideoChannelHtml(){
    if(!videoState.data&&!videoState.loading)ensureVideoTabs();
    const catBar='<div class="dp-stat-pills">'+VIDEO_CATS.map(([id,lbl])=>'<button type="button" class="'+(videoState.cat===id?'on':'')+'" onclick="DqdPro.pickVideoCat(\''+id+'\')">🎬 '+lbl+'</button>').join('')+'</div>';
    if(videoState.loading&&!videoState.data)return catBar+'<div class="news-grid"><div class="skeleton" style="height:200px"></div><div class="skeleton" style="height:200px"></div><div class="skeleton" style="height:200px"></div></div>';
    const grp=videoState.data?.[videoState.cat];
    const items=arr(grp?.list);
    if(!items.length)return catBar+'<div class="blank"><h3>该分类暂无视频</h3></div>';
    return catBar+'<div class="dp-vid-grid">'+items.map((v,i)=>{
      const id=String(v.id||'');
      const img=v.cover?.pic||v.video_info?.video_image||v.thumb||v.litpic||'';
      const vsrc=v.video_info?.video_src||'';
      const vdur=v.video_info?.video_time||'';
      return '<div class="dp-vid-card card-in" style="--i:'+Math.min(i,12)+'" onclick="openDqdArticle(\''+esc(id)+'\',{title:\''+qEsc(v.title||'')+'\',videoSrc:\''+qEsc(vsrc)+'\',poster:\''+qEsc(img)+'\'})">'
        +'<div class="dp-vid-thumb">'+(img?'<img loading="lazy" referrerpolicy="no-referrer" src="'+esc(img)+'" onerror="this.hidden=true">':'')+'<span class="dp-vid-play">▶</span>'+(vdur?'<span class="dp-vid-dur">'+esc(vdur)+'</span>':'')+'</div>'
        +'<div class="dp-vid-body"><h4>'+esc(stripHtml(v.title||''))+'</h4>'
        +'<div class="muted" style="font-size:11.5px;margin-top:4px">'+(v.comments_total!=null?('💬 '+v.comments_total+' 评论'):'官方高清视频')+(v.video_info?.visit_total?' · 👁 '+esc(v.video_info.visit_total):'')+'</div></div>'
      +'</div>';
    }).join('')+'</div>';
  }

  function pollPlayingCount(){
    if(typeof invoke!=='function')return;
    invoke('dqd_playing_matches').then(res=>{
      const arrList=Array.isArray(res)?res:(res&&typeof res==='object'?Object.values(res):[]);
      const cnt=arrList.length;
      playingCount=cnt;
      processLiveGoalDiffs(arrList);
      let b=document.querySelector('#liveNavBadge');
      const homeNav=document.querySelector('#hubNavHome');
      if(homeNav&&cnt>0){
        if(!b){b=document.createElement('i');b.id='liveNavBadge';b.className='dp-live-pill';homeNav.appendChild(b)}
        b.textContent=cnt>99?'99+':String(cnt);
        b.title='当前全球 '+cnt+' 场赛事正在进行';
      }else if(b){
        b.remove();
      }
    }).catch(()=>{});
  }

  function initWindowUx(){
    // 1. Native Aero-Snap / Resize maximize state sync
    if(window.__TAURI__?.event?.listen){
      window.__TAURI__.event.listen('win-state-changed',e=>{
        const p=e.payload||{};
        if(typeof applyWinMaxState==='function')applyWinMaxState(!!p.maximized);
        document.body.classList.toggle('win-fullscreen',!!p.fullscreen);
      });
    }
    let rszT=null;
    window.addEventListener('resize',()=>{
      clearTimeout(rszT);
      rszT=setTimeout(()=>{if(typeof syncWinMaxIcon==='function')syncWinMaxIcon()},120);
    });

    // 2. Global keyboard shortcuts: Ctrl+K Spotlight, F11 fullscreen, Alt+Right Forward, Alt+P Pin
    window.addEventListener('keydown',e=>{
      if(e.ctrlKey&&e.key.toLowerCase()==='k'){
        e.preventDefault();e.stopImmediatePropagation();
        openCmdPalette();
        return;
      }
      if(e.key==='F11'){
        e.preventDefault();
        invoke('win_toggle_fullscreen').then(fs=>document.body.classList.toggle('win-fullscreen',!!fs)).catch(()=>{});
        return;
      }
      if(e.altKey&&e.key==='ArrowRight'&&appMode==='hub'){
        e.preventDefault();
        if(typeof goHubForward==='function')goHubForward();
        return;
      }
      if(e.altKey&&e.key.toLowerCase()==='p'){
        e.preventDefault();toggleWinPin();return;
      }
    },true);

    // 3. Mouse forward side-button (button === 4)
    window.addEventListener('mouseup',e=>{
      if(e.button===4&&appMode==='hub'&&!document.querySelector('dialog[open]')){
        e.preventDefault();
        if(typeof goHubForward==='function')goHubForward();
      }
    });

    // 4. Backdrop click closes native <dialog> modals cleanly!
    for(const dlg of document.querySelectorAll('dialog')){
      dlg.addEventListener('mousedown',e=>{
        if(e.target===dlg)dlg.close();
      });
    }

    // 5. Floating scroll-to-top button across all scrollable stages
    let topBtn=document.querySelector('#dpScrollTop');
    if(!topBtn){
      topBtn=document.createElement('button');
      topBtn.id='dpScrollTop';
      topBtn.className='dp-scroll-top';
      topBtn.type='button';
      topBtn.title='回到顶部';
      topBtn.textContent='↑';
      document.body.appendChild(topBtn);
    }
    let activeScroller=null;
    topBtn.onclick=()=>{if(activeScroller)activeScroller.scrollTo({top:0,behavior:'smooth'})};
    document.addEventListener('scroll',e=>{
      const t=e.target;
      if(!t||!(t instanceof HTMLElement))return;
      if(t.scrollTop>380){activeScroller=t;topBtn.classList.add('show')}
      else if(t===activeScroller){topBtn.classList.remove('show')}
    },true);

    // 6. Live-match counter & background goal-alert watcher (every 20s, runs even when minimized!)
    updateLedgerBadge();
    setTimeout(pollPlayingCount,2000);
    if(!livePollTimer)livePollTimer=setInterval(pollPlayingCount,20000);
  }

  return {
    mergePlayerJson,renderPlayerHonorsSection,renderMarketValueChart,renderCharacterTraits,renderInjuryTimeline,
    setHonorFilter(f){honorFilter=f;if(typeof renderPlayerProfileStage==='function')renderPlayerProfileStage()},
    toggleHonorExp(k){if(expandedHonors.has(k))expandedHonors.delete(k);else expandedHonors.add(k);if(typeof renderPlayerProfileStage==='function')renderPlayerProfileStage()},
    hydrateMatchExtras,refreshMatchChat,open2DTracker,renderMatchHeroExtras,renderMatchPreIntel,renderMatchTextLive,renderMatchOddsPanel,
    setOddsTab(t){
      oddsSubTab=t;
      if(appMode==='betting'&&workspace==='dqd_odds'&&typeof render==='function')render();
      else if(typeof renderMatchDetailStage==='function')renderMatchDetailStage();
    },
    toggleTextLiveOrder(){textLiveRev=!textLiveRev;if(typeof renderMatchDetailStage==='function')renderMatchDetailStage()},
    renderArticleCommentsHtml,
    renderHallTab,
    pickHallStat(kind,id){
      if(kind==='person')hallState.personStat=id;
      else if(kind==='team')hallState.teamStat=id;
      else if(kind==='history')hallState.historyStat=id;
      if(typeof renderDirStage==='function')renderDirStage();
    },
    pickWorldTab(id){hallState.worldTab=id;if(typeof renderDirStage==='function')renderDirStage()},
    pickMvPos(id){hallState.mvPos=id;if(typeof renderDirStage==='function')renderDirStage()},
    pickFifaConf(id){hallState.fifaConf=id;if(typeof renderDirStage==='function')renderDirStage()},
    ensureBetDqdPool,renderBettingDqdOddsWorkspace,getKaiyunEnrichmentHtml,getKaiyunAiBonus,injectPackToAi,
    pickBetDqdMatch(id){betDqd.chosenId=String(id);loadBetDqdDetail(id);if(typeof render==='function')render()},
    openBetDqdMatch(id){betDqd.chosenId=String(id);loadBetDqdDetail(id);if(typeof setWorkspace==='function')setWorkspace('dqd_odds')},
    setBetQuery(v){betDqd.query=v;if(typeof render==='function')render()},
    // Goal alerts & audio
    getGoalAlertsOn:()=>goalAlertsOn,
    getGoalSoundOn:()=>goalSoundOn,
    toggleGoalAlerts(){goalAlertsOn=!goalAlertsOn;try{localStorage.kymGoalAlerts=goalAlertsOn?'1':'0'}catch{};if(typeof openHubSettings==='function')openHubSettings()},
    toggleGoalSound(){goalSoundOn=!goalSoundOn;try{localStorage.kymGoalSound=goalSoundOn?'1':'0'}catch{};if(goalSoundOn)playGoalSound();if(typeof openHubSettings==='function')openHubSettings()},
    playGoalSound,
    // Mini PiP window
    launchMiniPip,
    // Spotlight Command Palette
    openCmdPalette,hoverCmd(i){cmdIdx=i;paintCmdList()},runCmdItem,
    // Simulation Ledger
    saveParlayToLedger,saveSingleDqdToLedger,settleTicket,deleteTicket,autoSettleLedger,aiAuditLedger,renderLedgerWorkspace,updateLedgerBadge,
    setLedgerFilter(f){ledgerFilter=f;if(typeof render==='function')render()},
    // Ultimate Player PK
    renderUltimateCompareHtml,
    // Official Video Hub
    renderVideoChannelHtml,
    pickVideoCat(c){videoState.cat=c;if(typeof renderHubNews==='function')renderHubNews()},
    toggleWinPin,initWindowUx
  };
})();

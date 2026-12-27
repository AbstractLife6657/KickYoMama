// ================================================================
// BROADCAST PLAYER RATINGS & HOT FAN COMMENTS (球员评分 / 球评列表)
// ================================================================
const Ratings=(()=>{
  const rows=v=>Array.isArray(v)?v:[];
  const num=v=>v!=null&&v!==''&&Number.isFinite(+v)?+v:null;
  const fmt=v=>v>0&&v<=10?Number(v).toFixed(1):'—';
  const fmtInt=v=>{const n=Number(v);return Number.isFinite(n)&&n>=0?Math.round(n).toLocaleString('en-US'):''};
  const teamKey=v=>{const n=Number(v);return Number.isFinite(n)&&n>=50000000?n-50000000:n};

  const scoreTone=v=>!(v>0)?'none':v>=8.0?'high':v>=6.5?'mid':'low';
  const scoreColor=v=>!(v>0)?'#6b7e82':v>=8.0?'#3ae38c':v>=6.5?'#f5be41':'#f87171';
  const score=(v)=>'<b style="color:'+scoreColor(num(v))+'">'+fmt(num(v))+'</b>';

  // Crisp Vector Icons (matching broadcast concept)
  const ICO_CROWN='<span class="rt-mvp-badge" title="本场最佳球员 MVP"><svg viewBox="0 0 42 22" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M5 17C2.6 14.5 2 10.2 3.8 6.4" stroke="#f5c451" stroke-width="1.6" stroke-linecap="round" opacity=".82"/><path d="M8.5 18.8C6 17.5 4.4 14.6 4.8 11.2" stroke="#f5c451" stroke-width="1.3" stroke-linecap="round" opacity=".68"/><path d="M37 17C39.4 14.5 40 10.2 38.2 6.4" stroke="#f5c451" stroke-width="1.6" stroke-linecap="round" opacity=".82"/><path d="M33.5 18.8C36 17.5 37.6 14.6 37.2 11.2" stroke="#f5c451" stroke-width="1.3" stroke-linecap="round" opacity=".68"/><path d="M12.5 14.5L10.8 6.8L16.3 10.2L21 4.2L25.7 10.2L31.2 6.8L29.5 14.5H12.5Z" fill="url(#rtMvpG)" stroke="#fde68a" stroke-width=".9" stroke-linejoin="round"/><defs><linearGradient id="rtMvpG" x1="11" y1="4" x2="31" y2="16" gradientUnits="userSpaceOnUse"><stop stop-color="#fef08a"/><stop offset=".55" stop-color="#f5b832"/><stop offset="1" stop-color="#c98512"/></linearGradient></defs><text x="21" y="13.2" text-anchor="middle" fill="#2c1602" font-size="6.1" font-weight="900" font-family="system-ui,sans-serif" letter-spacing=".3">MVP</text></svg></span>';
  const ICO_BALL='<svg class="rt-ev-ico ball" viewBox="0 0 16 16" fill="none"><circle cx="8" cy="8" r="6.8" fill="#f1f5f9" stroke="#cbd5e1" stroke-width=".8"/><polygon points="8,4.6 10.8,6.6 9.7,9.9 6.3,9.9 5.2,6.6" fill="#0f172a"/><path d="M8 1.3V4.6M10.8 6.6L14.2 5.5M9.7 9.9L12.1 13.4M6.3 9.9L3.9 13.4M5.2 6.6L1.8 5.5" stroke="#0f172a" stroke-width="1"/></svg>';
  const ICO_BOOT='<svg class="rt-ev-ico boot" viewBox="0 0 18 16" fill="none"><path d="M2.2 10.4L4.2 5.4C4.6 4.5 5.6 4.4 6.2 5.1L8.4 7.4C9.4 8.3 11.4 8.5 13.8 8.8C15.1 9 16 9.8 16 10.9C16 11.6 15.4 12.1 14.6 12.1H3.2C2.3 12.1 1.8 11.2 2.2 10.4Z" fill="#e2e8f0" stroke="#94a3b8" stroke-width=".8"/><path d="M4.2 12.2V13.8M7.8 12.2V13.8M11.6 12.2V13.8M14.2 12.2V13.8" stroke="#cbd5e1" stroke-width="1.3" stroke-linecap="round"/><path d="M7.6 6.8L10 6.2" stroke="#64748b" stroke-width="1" stroke-linecap="round"/></svg>';
  const ICO_THUMB='<svg class="rt-thumb-ico" viewBox="0 0 18 18" fill="none"><path d="M5.4 8.1V14.8H3.1C2.5 14.8 2 14.3 2 13.7V9.2C2 8.6 2.5 8.1 3.1 8.1H5.4ZM5.4 8.1L8.4 3.2C8.8 2.5 9.8 2.4 10.4 2.9C10.9 3.3 11.1 4 10.9 4.7L10.2 7.2H14.2C15.3 7.2 16.1 8.2 15.8 9.3L14.7 13.5C14.5 14.3 13.8 14.8 12.9 14.8H5.4" stroke="currentColor" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const ICO_STAR='<svg viewBox="0 0 20 20" fill="none"><path d="M10 2.1L12.42 7.01L17.84 7.8L13.92 11.62L14.85 17.02L10 14.47L5.15 17.02L6.08 11.62L2.16 7.8L7.58 7.01L10 2.1Z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/></svg>';
  const ICO_CHEV='<svg width="13" height="13" viewBox="0 0 16 16" fill="none"><path d="M4 6L8 10L12 6" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  const SORT_MODES=[
    {id:'score', label:'按评分排序'},
    {id:'tech',  label:'按技术分排序'},
    {id:'votes', label:'按评分人数排序'},
    {id:'order', label:'按首发顺序'}
  ];

  // Persistent state
  let side='A', current='', sortMode='score', showDist=false, sortOpen=false;
  let players=[];

  // Global in-memory caches (persist across tab/match switches)
  const cutoutCache=new Map();   // imgUrl -> transparent PNG dataUri (or '' if unsuitable)
  const cutoutPending=new Map(); // imgUrl -> Promise
  const commentCache=new Map();  // scoreId -> { ts, total, top_likes, top_comment, hot, latest }
  const commentPending=new Map();

  function read(p,ov,mid){
    const pid=String(p.person_id??p.player_id??''), s={...p,...p.stats,...p.statistics};
    const keys=Object.fromEntries(rows(p.statistics?.keys).filter(x=>x?.type&&x.data!=null).map(x=>[x.type,x.data]));
    const time=keys['出场时间'],cardsStr=String(keys['红牌/黄牌']||'').match(/^(\d+)\/(\d+)$/);
    if(time!=null)s.minutes=String(time).replace(/['′]$/,'');
    if(cardsStr){s.red_cards=+cardsStr[1];s.yellow_cards=+cardsStr[2]}
    s.goals=keys['进球']??s.goals;
    s.assists=keys['助攻']??s.assists;
    const f=p.fan_rating??p.dqd_rating??p.dqd_rate??p.fanRate??p.dqdScore??ov?.ratings?.[pid];
    const events=Object.values(ov?.events||{}).flatMap(e=>[...rows(e?.teamAEvents),...rows(e?.teamBEvents)]).filter(e=>pid&&String(e?.person_id)===pid);
    const cnt=(...codes)=>events.filter(e=>codes.includes(e.code)).length||null;
    return {
      ...s,pid,mid,
      fan:f?.score??f?.rate??f,
      votes:f?.count??p.rate_count??p.vote_count,
      comments:rows(f?.comments??p.comments),
      dist:f?.distribution??p.distribution,
      trend:rows(f?.trend??p.trend),
      mins:s.minutes??s.play_time??s.playTime??s.minutes_played??s.time_played,
      ast:s.assists??s.assist??cnt('AS'),
      yc:s.yellow_cards??s.yellow_card??s.yellowCards??cnt('YC','Y'),
      rc:s.red_cards??s.red_card??s.redCards??cnt('RC','R'),
      goals:s.goals??s.goal??cnt('G','PG')
    };
  }

  const cards=p=>[p.yc>0?'🟨'+p.yc:'',p.rc>0?'🟥'+p.rc:''].join('')||((p.yc!=null&&p.rc!=null)?'0':'—');
  const voteKey=p=>'kym.vote.'+p.mid+'.'+p.pid;
  const likeKey=p=>'kym.rtlike.'+(p.scoreId||(p.mid+'.'+p.pid));
  const getSavedVote=p=>+localStorage.getItem(voteKey(p))||0;
  const isLiked=p=>localStorage.getItem(likeKey(p))==='1';

  function starsHtml(p,i){
    if(!/^\d+$/.test(String(p.pid||'')))return '';
    const v=getSavedVote(p);
    return [1,2,3,4,5].map(n=>{
      const on=n<=v;
      return '<button type="button" class="rt-star'+(on?' on':'')+'" data-n="'+n+'" title="评 '+n+' 星 ('+(n*2)+'分)" '
        +'onmouseenter="Ratings.hoverStar(this,'+n+')" '
        +'onclick="Ratings.vote('+i+','+n+',event)">'+ICO_STAR+'</button>';
    }).join('');
  }

  function nameOf(p){return esc(p.person||p.person_name||p.name||'球员')}
  function rawNameOf(p){return String(p.person||p.person_name||p.name||'球员')}
  function imgUrlOf(p){return String(p.logo||p.person_logo||p.player_pic||'').trim()}

  function portraitHtml(p,cls='rt-ava'){
    const url=imgUrlOf(p);
    if(!url){
      const ch=rawNameOf(p).trim().slice(0,1)||'?';
      return '<div class="'+cls+'-wrap is-empty"><span class="rt-ava-init">'+esc(ch)+'</span></div>';
    }
    const cached=cutoutCache.get(url);
    const hasCut=typeof cached==='string'&&cached.startsWith('data:image/png');
    return '<div class="'+cls+'-wrap'+(hasCut?' is-cutout':'')+'" data-cutout-box="'+esc(url)+'">'
      +'<img class="'+cls+'" referrerpolicy="no-referrer" src="'+esc(hasCut?cached:url)+'" data-cutout-src="'+esc(url)+'" alt="'+nameOf(p)+'" onerror="this.parentElement.classList.add(\'is-broken\');this.hidden=true">'
      +'</div>';
  }

  // Format role & playing time like concept: "首发 · 90分钟" / "替补 · 23分钟" / "主教练"
  function roleLine(p){
    if(p.isCoach||p.fanDesc==='主教练')return '主教练';
    if(p.fanDesc){
      const m=String(p.fanDesc).match(/^(首发|替补)\s*(\d+)\s*分钟?/);
      if(m)return m[1]+' · '+m[2]+'分钟';
      return p.fanDesc;
    }
    const base=p.start?'首发':'替补';
    const mins=p.mins!=null&&String(p.mins).trim()!==''?String(p.mins).replace(/[^\d+]/g,''):'';
    return mins?(base+' · '+mins+'分钟'):base;
  }

  // Render crisp SVG match events (goals, assists, cards) or subtle "—"
  function eventsHtml(p){
    const parts=[];
    const g=(+p.goals||0)+(+p.penalty_goals||0);
    const a=+p.ast||0;
    const yc=+p.yc||0;
    const rc=(+p.rc||0)+(+p.yellow_to_red||0);
    if(g>0)parts.push('<span class="rt-ev" title="进球 '+g+'">'+ICO_BALL+'<b>'+g+'</b></span>');
    if(a>0)parts.push('<span class="rt-ev" title="助攻 '+a+'">'+ICO_BOOT+'<b>'+a+'</b></span>');
    if(yc>0)parts.push('<span class="rt-ev" title="黄牌 '+yc+'"><i class="rt-card-yc"></i>'+(yc>1?'<b>'+yc+'</b>':'')+'</span>');
    if(rc>0)parts.push('<span class="rt-ev" title="红牌 '+rc+'"><i class="rt-card-rc"></i>'+(rc>1?'<b>'+rc+'</b>':'')+'</span>');
    if(!parts.length)return '<div class="rt-events"><span class="rt-ev-dash">—</span></div>';
    return '<div class="rt-events">'+parts.join('')+'</div>';
  }

  function primaryScoreOf(p){
    const fan=num(p.fan);
    const tech=num(p.rate??p.rating);
    return fan>0?fan:(tech>0?tech:0);
  }

  function reportId(d){
    return String(d?.overview?.archive?.scheme||'').match(/^dongqiudi:\/\/\/news\/(\d+)$/)?.[1];
  }

  async function comments(btn){
    const id=reportId(dqdDetailData);
    if(!id)return;
    btn.disabled=true;btn.textContent='正在读取战报…';
    try{
      const {html}=await invoke('dqd_article',{id});
      const template=document.createElement('template');
      template.innerHTML=html;
      let node=template.content.querySelector('.comments__label--hot')?.nextElementSibling;
      const items=[];
      while(node?.matches('.comment-item')&&items.length<12){
        const text=k=>node.querySelector('.comment-item__'+k)?.textContent.trim()||'';
        if(text('text')){
          items.push('<div class="rt-cmt-item">'
            +'<div class="rt-cmt-head"><strong class="rt-cmt-user">'+esc(text('user')||'球迷')+'</strong><span class="rt-cmt-likes">'+ICO_THUMB+' '+esc(text('likes')||'0')+'</span></div>'
            +'<p class="rt-cmt-body">'+esc(text('text'))+'</p></div>');
        }
        node=node.nextElementSibling;
      }
      if(btn.isConnected&&reportId(dqdDetailData)===id){
        show('<section class="rt-modal"><div class="rt-modal-title"><h3>懂球帝 · 本场战报热评</h3><span class="muted">共 '+items.length+' 条精选热评</span></div>'
          +(items.length?'<div class="rt-cmt-list">'+items.join('')+'</div>':'<div class="rt-empty">战报暂未返回热门评论</div>')+'</section>');
      }
    }catch{if(btn.isConnected)btn.textContent='读取失败，重试'}
    finally{btn.disabled=false;if(btn.textContent.includes('正在'))btn.textContent='战报热评'}
  }

  async function fanList(id,tab){
    const list=await invoke('dqd_fans',{id:String(id),tab});
    const index=new Map();
    for(const x of rows(list)){
      const pidKey=teamKey(x.player_id);
      if(!(pidKey>0))continue;
      const dist=Object.fromEntries(rows(x.vote_info?.options).map(o=>[o.score,o.total]));
      const cmt=typeof x.top_comment==='string'&&x.top_comment.trim()?[{content:x.top_comment.trim()}]:[];
      const ev=x.event_list||{};
      index.set(pidKey,{
        scoreId:String(x.id||''),
        fan:num(x.allscore),
        votes:num(x.total)??0,
        voteDesc:x.vote_num_desc||'',
        fanDesc:x.desc||'',
        player_pic:x.player_pic||'',
        player_name:x.player_name||'',
        isCoach:x.desc==='主教练',
        fanGoals:num(ev.goals)||0,
        fanPenGoals:num(ev.penalty_goals)||0,
        fanAst:num(ev.assists)||0,
        fanYc:num(ev.yellow_cards)||0,
        fanRc:(num(ev.red_cards)||0)+(num(ev.yellow_to_red)||0),
        dist,
        comments:cmt
      });
    }
    return index;
  }

  function buildPlayerList(d){
    const teams=d.lineup?.persons||{};
    const seen=new Set();
    const out=[];
    let orderIdx=0;
    for(const k of ['A','B']){
      const fanMap=d.fans?.[k];
      for(const t of ['lineups','sub']){
        for(const raw of rows(teams['team_'+k]?.[t])){
          if(!raw)continue;
          const base=read(raw,d.overview,d.id);
          const pk=teamKey(raw.person_id);
          const fanObj=fanMap?.get(pk)||null;
          if(pk>0)seen.add(k+':'+pk);
          const merged={
            ...base,
            ...(fanObj?{
              scoreId:fanObj.scoreId,
              fan:fanObj.fan??base.fan,
              votes:fanObj.votes??base.votes,
              voteDesc:fanObj.voteDesc,
              fanDesc:fanObj.fanDesc,
              dist:fanObj.dist||base.dist,
              comments:fanObj.comments?.length?fanObj.comments:base.comments,
              logo:base.logo||fanObj.player_pic,
              goals:base.goals??(fanObj.fanGoals||null),
              penalty_goals:fanObj.fanPenGoals||0,
              ast:base.ast??(fanObj.fanAst||null),
              yc:base.yc??(fanObj.fanYc||null),
              rc:base.rc??(fanObj.fanRc||null),
              isCoach:!!fanObj.isCoach
            }:{}),
            team:k,
            start:t==='lineups',
            orderIdx:orderIdx++
          };
          // Keep starters + subs who played/rated/voted; skip completely unused 0-vote benchwarmers if match already has ratings
          const hasActivity=merged.start||num(merged.rate)>0||num(merged.mins)>0||num(merged.fan)>0||(merged.votes>0);
          const hasAnyRates=rows(teams['team_'+k]?.lineups).some(x=>num(x?.rate)>0)||!!(fanMap&&fanMap.size>0);
          if(!hasAnyRates||hasActivity)out.push(merged);
        }
      }
      // Include scored coach (e.g. 主教练) from Dongqiudi fan list if not in lineup/sub
      if(fanMap){
        for(const [pk,f] of fanMap.entries()){
          if(seen.has(k+':'+pk))continue;
          if(f.fanDesc==='受伤'||f.fanDesc==='停赛')continue;
          if(!(f.isCoach||f.votes>=20))continue;
          out.push({
            pid:String(pk),mid:d.id,
            person:f.player_name||'主教练',
            logo:f.player_pic||'',
            scoreId:f.scoreId,
            fan:f.fan,votes:f.votes,voteDesc:f.voteDesc,fanDesc:f.fanDesc,
            dist:f.dist,comments:f.comments||[],trend:[],
            goals:f.fanGoals||null,penalty_goals:f.fanPenGoals||0,ast:f.fanAst||null,yc:f.fanYc||null,rc:f.fanRc||null,
            team:k,start:false,isCoach:!!f.isCoach,orderIdx:orderIdx++
          });
        }
      }
    }
    return out;
  }

  function findMvpKey(list,d){
    // Award golden MVP crown to #1 highest-rated played player in current view (matching broadcast concept: top card wears MVP crown)
    const eligible=list.filter(p=>!p.isCoach&&(p.start||num(p.mins)>0||num(p.rate??p.rating)>0)&&primaryScoreOf(p)>=7.0);
    if(!eligible.length)return '';
    const hiA=teamKey(d.overview?.highscorepersons?.team_A_person?.person_id);
    const hiB=teamKey(d.overview?.highscorepersons?.team_B_person?.person_id);
    const hasFans=eligible.some(p=>num(p.fan)>0&&(p.votes||0)>=20);
    if(!hasFans){
      const official=eligible.find(p=>+p.is_mvp===1);
      if(official)return official.team+':'+official.pid;
    }
    let best=null, bestVal=-1;
    for(const p of eligible){
      const sc=primaryScoreOf(p);
      const bonus=(+p.is_mvp===1||teamKey(p.pid)===hiA||teamKey(p.pid)===hiB)?0.005:0;
      const v=sc+bonus+(Math.min(p.votes||0,10000)/1000000);
      if(v>bestVal){bestVal=v;best=p}
    }
    return best?(best.team+':'+best.pid):'';
  }

  function roster(d){
    if(!d.fetchingFans&&(!d.fans||Date.now()-d.fans.time>60000)){
      d.fetchingFans=Promise.all([1,2].map(tab=>fanList(d.id,tab).catch(()=>null))).then(([A,B])=>{
        d.fans={A,B,time:Date.now()};d.fetchingFans=false;
        if(d===dqdDetailData&&dqdDetailSubTab==='ratings')renderMatchDetailStage();
      });
    }
    if(current!==d.id){current=d.id;side='A';sortOpen=false}

    const hi=d.header||{}, ln=d.lineup?.persons||{}, ov=d.overview?.statistics||{};
    const teamInfo={
      A:{
        name:hi.team_A_name||ln.team_A?.team_name||ov.team_A?.name||d.meta?.home||'主队',
        logo:hi.team_A_logo||ln.team_A?.team_logo||ov.team_A?.logo||''
      },
      B:{
        name:hi.team_B_name||ln.team_B?.team_name||ov.team_B?.name||d.meta?.away||'客队',
        logo:hi.team_B_logo||ln.team_B?.team_logo||ov.team_B?.logo||''
      }
    };

    players=buildPlayerList(d);
    const indexed=players.map((p,i)=>({p,i})).filter(({p})=>side==='all'||p.team===side);

    // Sort visible list (keep actually-played players & coach ahead of unplayed 0-min benchwarmers)
    const isPlayed=p=>p.start||p.isCoach||num(p.mins)>0||num(p.rate??p.rating)>0;
    indexed.sort((a,b)=>{
      const pa=a.p, pb=b.p;
      if(sortMode==='order'){
        if(pa.isCoach!==pb.isCoach)return pa.isCoach?1:-1;
        if(pa.start!==pb.start)return pa.start?-1:1;
        return pa.orderIdx-pb.orderIdx;
      }
      const plA=isPlayed(pa), plB=isPlayed(pb);
      if(plA!==plB)return plA?-1:1;
      if(sortMode==='tech'){
        const ta=num(pa.rate??pa.rating)||0, tb=num(pb.rate??pb.rating)||0;
        if(tb!==ta)return tb-ta;
        return primaryScoreOf(pb)-primaryScoreOf(pa);
      }
      if(sortMode==='votes'){
        const va=pa.votes||0, vb=pb.votes||0;
        if(vb!==va)return vb-va;
        return primaryScoreOf(pb)-primaryScoreOf(pa);
      }
      // Default: 'score' (primary score desc -> votes desc -> tech desc)
      const sa=primaryScoreOf(pa), sb=primaryScoreOf(pb);
      if(sb!==sa)return sb-sa;
      const va=pa.votes||0, vb=pb.votes||0;
      if(vb!==va)return vb-va;
      return (num(pb.rate??pb.rating)||0)-(num(pa.rate??pa.rating)||0);
    });

    const mvpKey=findMvpKey(indexed.map(x=>x.p),d);

    // Optional collapsible technical rating distribution
    const rated=indexed.map(({p})=>num(p.rate??p.rating)).filter(v=>v>0&&v<=10);
    const bins=[['8.0+',8,11,'high'],['7.0–7.9',7,8,'mid'],['6.0–6.9',6,7,'low'],['< 6.0',0,6,'dim']];
    const distPanel=(showDist&&rated.length)?'<div class="rt-dist-panel">'
      +'<div class="rt-dist-hd"><span>技术评分分布</span><small>共 '+rated.length+' 名已评球员</small></div>'
      +'<div class="rt-dist-bars">'+bins.map(([lbl,mn,mx,tone])=>{
        const cnt=rated.filter(v=>v>=mn&&v<mx).length;
        const pct=Math.round(cnt*100/rated.length);
        return '<div class="rt-dist-item"><div class="rt-dist-meta"><span>'+lbl+'</span><b>'+cnt+' 人</b></div><div class="rt-dist-track"><i class="'+tone+'" style="width:'+pct+'%"></i></div></div>';
      }).join('')+'</div></div>':'';

    // Top Team Switcher Pills (with real club crests!)
    const segTabs=['A','B','all'].map(k=>{
      const on=k===side;
      if(k==='all'){
        return '<button type="button" class="rt-tab'+(on?' on':'')+'" onclick="Ratings.switchTeam(\'all\')"><span>综合</span></button>';
      }
      const ti=teamInfo[k];
      return '<button type="button" class="rt-tab'+(on?' on':'')+'" onclick="Ratings.switchTeam(\''+k+'\')">'
        +(ti.logo?'<img class="rt-tab-crest" src="'+esc(ti.logo)+'" alt="" onerror="this.hidden=true">':'')
        +'<span>'+esc(ti.name)+'</span></button>';
    }).join('');

    const activeSort=SORT_MODES.find(m=>m.id===sortMode)||SORT_MODES[0];
    const sortMenu='<div class="rt-sort-wrap'+(sortOpen?' open':'')+'">'
      +'<button type="button" class="rt-sort-btn" onclick="Ratings.toggleSortMenu(event)"><span>'+esc(activeSort.label)+'</span>'+ICO_CHEV+'</button>'
      +'<div class="rt-sort-menu">'+SORT_MODES.map(m=>'<button type="button" class="'+(m.id===sortMode?'on':'')+'" onclick="Ratings.setSort(\''+m.id+'\',event)">'+esc(m.label)+(m.id===sortMode?'<i>✓</i>':'')+'</button>').join('')+'</div>'
      +'</div>';

    const toolbar='<div class="rt-toolbar">'
      +'<div class="rt-seg-tabs">'+segTabs+'</div>'
      +'<div class="rt-tools">'
        +(rated.length?'<button type="button" class="rt-tool-btn'+(showDist?' on':'')+'" onclick="Ratings.toggleDist()" title="展开/收起技术分分布">分布</button>':'')
        +(reportId(d)?'<button type="button" class="rt-tool-btn" onclick="Ratings.comments(this)" title="查看懂球帝战报精选热评">战报热评</button>':'')
        +'<button type="button" class="rt-tool-btn icon" onclick="Ratings.refresh(this)" title="刷新本场评分与球评">↻</button>'
        +sortMenu
      +'</div></div>';

    // Cards HTML
    const cardsHtml=indexed.map(({p,i},idx)=>{
      const isMvp=(p.team+':'+p.pid)===mvpKey;
      const tech=num(p.rate??p.rating);
      const fan=num(p.fan);
      const heroVal=fan>0?fan:(tech>0?tech:null);
      const heroTone=scoreTone(heroVal);
      const votesTxt=p.votes>0?(fmtInt(p.votes)+'人评分'):(fan>0?'球迷评分':(tech>0?'技术评分':'暂未评分'));
      const savedV=getSavedVote(p);

      // Cached hot comment + like count if already fetched
      const cHit=p.scoreId?commentCache.get(p.scoreId):null;
      const hotText=(cHit?.top_comment||p.hot_comment?.content||p.comments?.[0]?.content||'').trim();
      const baseLikes=cHit?.top_likes!=null?cHit.top_likes:null;
      const liked=isLiked(p);
      const dispLikes=baseLikes!=null?(baseLikes+(liked?1:0)):(liked?1:null);

      const ti=teamInfo[p.team];
      const subMeta=(side==='all'&&ti?.logo?'<img class="rt-mini-crest" src="'+esc(ti.logo)+'" alt="" onerror="this.hidden=true">':'')
        +'<span>'+esc(roleLine(p))+'</span>';

      const delay=Math.min(idx,11)*24;
      return '<article class="rt-card'+(isMvp?' is-mvp':'')+'" style="--rt-d:'+delay+'ms" onclick="Ratings.detail('+i+')">'
        +'<div class="rt-main">'
          // Column 1: Studio Cutout + Name + Role + Events
          +'<div class="rt-left">'
            +portraitHtml(p,'rt-ava')
            +'<div class="rt-info">'
              +'<div class="rt-name-row"><h4 class="rt-name">'+nameOf(p)+'</h4>'+(isMvp?ICO_CROWN:'')+'</div>'
              +'<div class="rt-meta">'+subMeta+'</div>'
              +eventsHtml(p)
            +'</div>'
          +'</div>'
          // Column 2: Interactive 5-Star My Rating
          +'<div class="rt-my-vote" onclick="event.stopPropagation()">'
            +'<div class="rt-vote-lbl'+(savedV?' rated':'')+'" data-vote-lbl="'+i+'">'+(savedV?('我的评分 '+savedV*2+'.0'):'我的评分')+'</div>'
            +'<div class="rt-stars" data-vote="'+i+'" onmouseleave="Ratings.leaveStars(this)">'+starsHtml(p,i)+'</div>'
          +'</div>'
          // Column 3: Tech Score + Big Fan Score + Voter Count
          +'<div class="rt-scores">'
            +'<div class="rt-tech">'+(tech>0?('技术分 <b>'+fmt(tech)+'</b>'):(fan>0?'球迷均分':'暂无评分'))+'</div>'
            +'<div class="rt-big-score '+heroTone+'">'+fmt(heroVal)+'</div>'
            +'<div class="rt-votes">'+esc(votesTxt)+'</div>'
          +'</div>'
        +'</div>'
        // Bottom Hot Comment Strip
        +'<div class="rt-hotbar'+(hotText?'':' is-empty')+'" data-score-id="'+esc(p.scoreId||'')+'">'
          +(hotText
            ?'<span class="rt-hot-tag">热评</span><span class="rt-hot-txt" data-hot-txt="'+esc(p.scoreId||'')+'">'+esc(hotText)+'</span>'
            :'<span class="rt-hot-tag muted">球评</span><span class="rt-hot-txt muted" data-hot-txt="'+esc(p.scoreId||'')+'">点击查看本场技术数据、热力图与全部球迷评论</span>')
          +'<button type="button" class="rt-like-btn" onclick="Ratings.poster('+i+',event)" title="一键生成高清战犯/MVP海报发群">📸</button>'
          +'<button type="button" class="rt-like-btn'+(liked?' on':'')+'" data-like-btn="'+i+'" onclick="Ratings.toggleLike('+i+',event)" title="'+(liked?'取消点赞':'点赞热评')+'">'
            +ICO_THUMB
            +'<span data-like-cnt="'+esc(p.scoreId||('i:'+i))+'">'+(dispLikes!=null?fmtInt(dispLikes):(p.scoreId&&hotText?'…':''))+'</span>'
          +'</button>'
        +'</div>'
      +'</article>';
    }).join('');

    const statusLine=d.fetchingFans
      ?'<div class="rt-sync-note"><i class="dot ok pulse"></i> 正在同步懂球帝实时球迷评分与热评…</div>'
      :(!d.fans?.A&&!d.fans?.B&&!players.length?'<div class="rt-sync-note">该场比赛暂未开启球迷评分，赛后将自动同步</div>':'');

    return '<section class="rt" data-rt-match="'+esc(String(d.id||''))+'">'
      +toolbar
      +statusLine
      +distPanel
      +(cardsHtml?'<div class="rt-grid">'+cardsHtml+'</div>':'<div class="rt-empty-box">暂无本场阵容与球员评分，开赛后点击右上角 ↻ 刷新</div>')
    +'</section>';
  }

  // Fast studio white-backdrop remover for 150x150 DQD headshots (preserves white jerseys at bottom edges!)
  function keyWhiteStudioImage(url){
    if(cutoutCache.has(url))return Promise.resolve(cutoutCache.get(url));
    if(cutoutPending.has(url))return cutoutPending.get(url);
    const job=(async()=>{
      if(typeof invoke!=='function'||!url.startsWith('https://')){cutoutCache.set(url,'');return ''}
      try{
        const res=await invoke('dqd_fetch_img_b64',{url});
        const b64=res?.dataUri||'';
        if(!b64){cutoutCache.set(url,'');return ''}
        const out=await new Promise(resolve=>{
          const im=new Image();
          im.onload=()=>{
            try{
              const w=im.naturalWidth||150, h=im.naturalHeight||150;
              const cv=document.createElement('canvas');
              cv.width=w;cv.height=h;
              const ctx=cv.getContext('2d',{willReadFrequently:true});
              ctx.drawImage(im,0,0,w,h);
              const imgd=ctx.getImageData(0,0,w,h), d=imgd.data;
              const isWhite=idx=>{
                const r=d[idx],g=d[idx+1],b=d[idx+2],a=d[idx+3];
                if(a<20)return true;
                const mx=Math.max(r,g,b), mn=Math.min(r,g,b);
                return r>=238&&g>=238&&b>=238&&(mx-mn)<=14;
              };
              // Require pure-white top studio corners
              if(!isWhite(0)&&!isWhite((w-1)*4)){resolve('');return}
              const vis=new Uint8Array(w*h);
              const q=new Int32Array(w*h);
              let head=0,tail=0;
              const push=(x,y)=>{
                if(x<0||x>=w||y<0||y>=h)return;
                const pos=y*w+x;
                if(vis[pos])return;
                if(isWhite(pos*4)){vis[pos]=1;q[tail++]=pos}
              };
              // Seed top border + upper 72% of left/right borders (so pure white kits at bottom corners stay intact!)
              for(let x=0;x<w;x++)push(x,0);
              const sideLimit=Math.floor(h*0.72);
              for(let y=0;y<sideLimit;y++){push(0,y);push(w-1,y)}
              while(head<tail){
                const pos=q[head++], x=pos%w, y=(pos-x)/w;
                d[pos*4+3]=0;
                push(x-1,y);push(x+1,y);push(x,y-1);push(x,y+1);
              }
              if(tail/(w*h)<0.04||tail/(w*h)>0.72){resolve('');return}
              // Smooth 1px anti-aliased edge feathering to remove white fringe halo
              for(let y=1;y<h-1;y++){
                for(let x=1;x<w-1;x++){
                  const pos=y*w+x;
                  if(vis[pos])continue;
                  const nearBg=vis[pos-1]||vis[pos+1]||vis[pos-w]||vis[pos+w];
                  if(!nearBg)continue;
                  const idx=pos*4, r=d[idx], g=d[idx+1], b=d[idx+2];
                  const mx=Math.max(r,g,b), mn=Math.min(r,g,b);
                  const lum=(r*0.3+g*0.59+b*0.11);
                  if(lum>=212&&(mx-mn)<=24){
                    d[idx+3]=Math.round(d[idx+3]*0.24);
                  }else if(lum>=175&&(mx-mn)<=32){
                    d[idx+3]=Math.round(d[idx+3]*0.64);
                  }else{
                    d[idx+3]=Math.round(d[idx+3]*0.86);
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
        cutoutCache.set(url,out||'');
        return out||'';
      }catch{
        cutoutCache.set(url,'');
        return '';
      }
    })().finally(()=>cutoutPending.delete(url));
    cutoutPending.set(url,job);
    return job;
  }

  async function fetchFanComments(scoreId){
    const sid=String(scoreId||'').trim();
    if(!/^\d+$/.test(sid))return null;
    const hit=commentCache.get(sid);
    if(hit&&Date.now()-hit.ts<90000)return hit;
    if(commentPending.has(sid))return commentPending.get(sid);
    const job=(async()=>{
      try{
        const res=await invoke('dqd_fan_comments',{scoreId:sid});
        const pack={ts:Date.now(),...res};
        commentCache.set(sid,pack);
        return pack;
      }catch{
        return null;
      }
    })().finally(()=>commentPending.delete(sid));
    commentPending.set(sid,job);
    return job;
  }

  // Post-render async hydration: studio cutouts + real Dongqiudi hot comment like counts (in-place patch, zero layout jump!)
  function hydrate(root){
    if(!root)return;
    const sec=root.querySelector('.rt[data-rt-match]');
    if(!sec)return;

    // 1. Cutout queue (concurrency 6)
    const boxes=[...sec.querySelectorAll('[data-cutout-box]:not(.is-cutout)')];
    const urlToBoxes=new Map();
    for(const box of boxes){
      const url=box.getAttribute('data-cutout-box');
      if(!url)continue;
      if(cutoutCache.has(url)){
        const uri=cutoutCache.get(url);
        if(uri){
          const im=box.querySelector('img');
          if(im)im.src=uri;
          box.classList.add('is-cutout');
        }
        continue;
      }
      if(!urlToBoxes.has(url))urlToBoxes.set(url,[]);
      urlToBoxes.get(url).push(box);
    }
    const urlQueue=[...urlToBoxes.keys()];
    async function cutoutWorker(){
      while(urlQueue.length){
        if(!sec.isConnected)return;
        const url=urlQueue.shift();
        const uri=await keyWhiteStudioImage(url);
        if(!uri||!sec.isConnected)continue;
        for(const box of urlToBoxes.get(url)||[]){
          if(!box.isConnected)continue;
          const im=box.querySelector('img');
          if(im)im.src=uri;
          box.classList.add('is-cutout');
        }
      }
    }
    if(urlQueue.length)for(let w=0;w<Math.min(6,urlQueue.length);w++)cutoutWorker();

    // 2. Real hot-comment likes queue (concurrency 4, top 16 cards with scoreId)
    const bars=[...sec.querySelectorAll('.rt-hotbar[data-score-id]')].filter(b=>/^\d+$/.test(b.dataset.scoreId||'')).slice(0,18);
    const sidQueue=[];
    for(const bar of bars){
      const sid=bar.dataset.scoreId;
      if(commentCache.has(sid))applyCommentToBar(bar,sid,commentCache.get(sid));
      else sidQueue.push({bar,sid});
    }
    async function likeWorker(){
      while(sidQueue.length){
        if(!sec.isConnected)return;
        const {bar,sid}=sidQueue.shift();
        const data=await fetchFanComments(sid);
        if(!sec.isConnected||!bar.isConnected)continue;
        applyCommentToBar(bar,sid,data);
      }
    }
    if(sidQueue.length)for(let w=0;w<Math.min(4,sidQueue.length);w++)likeWorker();
  }

  function applyCommentToBar(bar,sid,data){
    const cntEl=bar.querySelector('[data-like-cnt]');
    const txtEl=bar.querySelector('[data-hot-txt]');
    const p=players.find(x=>x.scoreId===sid);
    const liked=p?isLiked(p):false;
    if(data?.top_comment&&txtEl&&bar.classList.contains('is-empty')){
      bar.classList.remove('is-empty');
      const tag=bar.querySelector('.rt-hot-tag');
      if(tag){tag.textContent='热评';tag.classList.remove('muted')}
      txtEl.classList.remove('muted');
      txtEl.textContent=data.top_comment;
    }
    if(cntEl){
      if(data?.top_likes!=null){
        cntEl.textContent=fmtInt(data.top_likes+(liked?1:0));
      }else if(cntEl.textContent==='…'){
        cntEl.textContent=liked?'1':'';
      }
    }
  }

  // Close sort dropdown on outside click
  if(typeof document!=='undefined'){
    document.addEventListener('click',()=>{
      if(!sortOpen)return;
      sortOpen=false;
      document.querySelectorAll('.rt-sort-wrap.open').forEach(el=>el.classList.remove('open'));
    });
  }

  const groups={
    '基本数据':'时间:mins 进球:goals 助攻:ast 黄牌:yc 红牌:rc',
    '进攻':'预期进球:xg 射门:shots 射正:shots_on_target 射偏:shots_off_target 被封堵:blocked_shots 过人:dribbles 成功过人:successful_dribbles 被犯规:fouled',
    '传球':'预期助攻:xa 触球:touches 传球:passes 精准传球:accurate_passes 成功率:pass_accuracy 关键传球:key_passes 传中:crosses 成功传中:accurate_crosses 长传:long_balls 精准长传:accurate_long_balls',
    '防守与对抗':'争顶:aerial_duels 争顶成功:aerial_won 地面对抗:ground_duels 对抗成功:ground_won 抢断:tackles 解围:clearances 拦截:interceptions',
    '跑动':'带球距离:carry_distance 推进距离:progressive_distance 带球推进:progressive_carries 最长推进:longest_carry 冲刺:sprints 跑动距离:distance 最高速度:top_speed',
    '失误':'犯规:fouls 丢失球权:possession_lost 被过:dribbled_past'
  };

  async function pitch(el,d,p){
    if(!el||el.dataset.loaded)return;
    el.dataset.loaded='1';
    const kind=el.dataset.map,heat=kind==='heat',all=kind==='match';
    const label=heat?'球员热力图':all?'全场射门图':'个人射门图';
    el.textContent=label+' · 加载中…';
    try{
      const result=await invoke('dqd_pitch',{kind,id:String(d.id),pid:String(p?.pid||'')});
      if(!el.isConnected)return;
      const source=heat?result.heatmap:result.shots;
      if(!Array.isArray(source))throw Error();
      const valid=v=>num(v)!=null&&v>=0&&v<=100;
      const points=source.filter(q=>q&&valid(heat?q.x:q.start_x)&&valid(heat?q.y:q.start_y));
      if(!points.length){el.textContent=label+' · 暂无有效坐标';return}
      const team=k=>d.overview?.statistics?.['team_'+k]||{};
      const tid=k=>teamKey(team(k).id||d.lineup?.persons?.['team_'+k]?.team_id||d.header?.['team_'+k+'_id']);
      const title=k=>team(k).name||d.header?.['team_'+k+'_name']||(k==='A'?'主队':'客队');
      const legend=heat?({right:'进攻方向 →',left:'进攻方向 ←'}[result.direction]||'活动密度'):all?
        '◉ '+title('A')+' ←　→ '+title('B')+' ◉　金色为进球':'进攻方向 ↑　金色为进球';
      const items=[];
      const marks=points.map(q=>{
        if(heat)return '<circle cx="'+(+q.x*1.6)+'" cy="'+(+q.y)+'" r="11" fill="url(#kym-density)"/>';
        const away=all&&teamKey(q.team_id)===tid('B');
        if(all&&!away&&teamKey(q.team_id)!==tid('A'))return '';
        const x=all?(away?100-q.start_y:+q.start_y):+q.start_x;
        const y=all?(away?+q.start_x:100-q.start_x):+q.start_y;
        const text=[q.minute!=null?q.minute+(+q.minute_extra?'+'+q.minute_extra:'')+'′':'',q.shooter_name,q.outcome_text,q.shot_type_text,q.xg!=null?'xG '+q.xg:''].filter(Boolean).join(' · ');
        items.push(esc(text));
        const color=q.outcome==='goal'?'#ffca52':away?'#74baff':'#55edbd';
        return '<circle tabindex="0" data-shot="'+(items.length-1)+'" cx="'+(x*1.6)+'" cy="'+y+'" r="2.2" fill="'+color+'" stroke="#102a29" stroke-width=".6"><title>'+esc(text)+'</title></circle>';
      }).join('');
      if(!marks){el.textContent=label+' · 无法匹配球队';return}
      const field=all||heat?'M80 0V100 M0 20H25V80H0 M160 20H135V80H160 M0 36H8V64H0 M160 36H152V64H160':'M32 0V31H128V0 M58 0V10H102V0 M0 99H160';
      el.innerHTML='<h4>'+label+' · '+(heat?points.length:items.length)+'</h4><small>'+esc(legend)+'</small>'+
        '<svg viewBox="-3 -3 166 106" style="display:block;width:100%;max-width:680px;margin:8px auto;background:#104937;border-radius:10px">'+
        (heat?'<defs><radialGradient id="kym-density"><stop stop-color="#ff592b" stop-opacity=".85"/><stop offset=".45" stop-color="#ffda49" stop-opacity=".48"/><stop offset="1" stop-color="#6afe77" stop-opacity="0"/></radialGradient></defs>':'')+
        '<g fill="none" stroke="#b3dfcc" stroke-width=".5"><rect width="160" height="100"/><path d="'+field+'"/>'+(all||heat?'<circle cx="80" cy="50" r="14"/>':'')+'</g>'+marks+'</svg>'+
        (heat?'':'<p aria-live="polite">'+items[0]+'</p><details><summary>射门明细</summary>'+items.map(t=>'<p>'+t+'</p>').join('')+'</details>');
      if(!heat)el.onmouseover=el.onfocusin=el.onclick=e=>{
        const n=e.target.dataset.shot;
        if(n!=null)el.querySelector('p').innerHTML=items[n];
      };
    }catch{
      el.innerHTML=label+' · <button>加载失败，重试</button>';
      el.querySelector('button').onclick=()=>{delete el.dataset.loaded;pitch(el,d,p)};
    }
  }

  function renderCommentItems(list,emptyTxt){
    if(!list?.length)return '<div class="rt-empty">'+esc(emptyTxt)+'</div>';
    return '<div class="rt-cmt-list">'+list.map(c=>{
      const starStr=c.star>0?('★'.repeat(Math.min(5,c.star))+'☆'.repeat(Math.max(0,5-c.star))):'';
      return '<div class="rt-cmt-item'+(c.god?' is-god':'')+'">'
        +'<div class="rt-cmt-head">'
          +(c.avatar?'<img class="rt-cmt-ava" referrerpolicy="no-referrer" src="'+esc(c.avatar)+'" alt="" onerror="this.hidden=true">':'')
          +'<strong class="rt-cmt-user">'+esc(c.user||'球迷')+'</strong>'
          +(starStr?'<span class="rt-cmt-stars">'+starStr+'</span>':'')
          +(c.status?'<span class="rt-cmt-tag">'+esc(c.status)+'</span>':'')
          +'<span class="rt-cmt-likes">'+ICO_THUMB+' '+esc(fmtInt(c.likes||0))+'</span>'
        +'</div>'
        +'<p class="rt-cmt-body">'+esc(c.content||'')+'</p>'
        +(c.replies>0||c.time?'<div class="rt-cmt-foot">'+(c.time?'<span>'+esc(String(c.time).slice(5,16))+'</span>':'')+(c.replies>0?'<span>'+c.replies+' 条回复</span>':'')+'</div>':'')
      +'</div>';
    }).join('')+'</div>';
  }

  function detail(i){
    const p=players[i];if(!p)return;
    const pending=dqdDetailData?.fetchingFans;
    if(pending&&typeof pending.then==='function'){
      const d=dqdDetailData;
      pending.then(()=>{if(d===dqdDetailData&&players[i]?.pid===p.pid&&document.querySelector('#info[open] [data-wait-fans]'))detail(i)});
    }
    const hi=dqdDetailData?.header||{};
    const teamName=hi['team_'+p.team+'_name']||(p.team==='A'?'主队':'客队');
    const tech=num(p.rate??p.rating), fan=num(p.fan);
    const heroVal=fan>0?fan:(tech>0?tech:null);
    const savedV=getSavedVote(p);

    const summaries=rows(p.statistics?.summaries).map(x=>x?.data).filter(Boolean);
    const sections=[{type:'基本数据',data:p.statistics?.keys},...rows(p.statistics?.details)];
    const actual=sections.map(group=>{
      const cells=rows(group?.data).filter(x=>x?.type&&['string','number'].includes(typeof x.data)&&x.data!=='')
        .map(x=>'<span>'+esc(x.type)+'<strong>'+esc(x.data)+'</strong></span>').join('');
      return cells?'<h4>'+esc(group.type)+'</h4><div class="rt-data">'+cells+'</div>':'';
    }).join('');
    const stats=actual||Object.entries(groups).map(([title,str])=>{
      const cells=str.split(' ').map(pair=>{
        const [label,k]=pair.split(':'), v=p[k]??p[k.replace(/_(.)/g,(_,c)=>c.toUpperCase())]??p[label];
        return v==null||typeof v==='object'?'':'<span>'+label+'<strong>'+esc(v)+'</strong></span>';
      }).join('');
      return cells?'<h4>'+title+'</h4><div class="rt-data">'+cells+'</div>':'';
    }).join('');

    const dist=[5,4,3,2,1].map(n=>num(Array.isArray(p.dist)?p.dist[n-1]:p.dist?.[n]));
    const total=dist.reduce((a,b)=>a+(b||0),0);
    const distHtml=(total>0&&dist.every(v=>v!=null&&v>=0))
      ?'<h4>懂球帝球迷评分分布 · '+fmtInt(total)+' 票</h4><div class="rt-m-dist">'
        +dist.map((v,j)=>{
          const pct=(100*v/total);
          return '<div class="rt-m-dist-row"><span class="st">'+(5-j)+' ★</span><div class="bar"><i style="width:'+pct.toFixed(1)+'%"></i></div><span class="pct">'+pct.toFixed(1)+'%</span><span class="cnt">'+fmtInt(v)+'</span></div>';
        }).join('')+'</div>':'';

    const canProfile=/^\d+$/.test(String(p.pid||''))&&!p.isCoach;
    const cCached=p.scoreId?commentCache.get(p.scoreId):null;
    const initialCmt=cCached
      ?(cCached.hot?.length?'<h4>懂球帝精选热评 ('+cCached.hot.length+')</h4>'+renderCommentItems(cCached.hot,'暂无精选热评'):'')
       +(cCached.latest?.length?'<h4>最新球评'+(cCached.total?' · 共 '+fmtInt(cCached.total)+' 条':'')+'</h4>'+renderCommentItems(cCached.latest,'暂无最新球评'):'')
      :(p.scoreId?'<h4>懂球帝球迷热评</h4><div class="rt-empty" data-cmt-slot="'+esc(p.scoreId)+'">正在加载懂球帝球迷精选评论…</div>'
        :(p.comments?.length?'<h4>球迷热评</h4>'+renderCommentItems(p.comments.map(c=>({user:c?.nickname||'球迷',content:c?.content||'',likes:0})),'暂无热评'):''));

    show('<section class="rt rt-modal">'
      +'<div class="rt-m-hero">'
        +portraitHtml(p,'rt-m-ava')
        +'<div class="rt-m-id">'
          +'<div class="rt-m-name-row"><h3>'+nameOf(p)+'</h3><span class="rt-m-team">'+esc(teamName)+' · '+esc(roleLine(p))+'</span></div>'
          +eventsHtml(p)
          +'<div class="rt-m-vote-bar"><span class="rt-vote-lbl'+(savedV?' rated':'')+'" data-vote-lbl="'+i+'">'+(savedV?('我的评分 '+savedV*2+'.0'):'我的评分')+'</span><div class="rt-stars" data-vote="'+i+'" onmouseleave="Ratings.leaveStars(this)">'+starsHtml(p,i)+'</div>'
          +(canProfile?'<button type="button" class="rt-profile-btn" onclick="Ratings.openProfile(\''+esc(p.pid)+'\',\''+qEsc(rawNameOf(p))+'\',\''+esc(imgUrlOf(p))+'\',\''+qEsc(teamName)+'\')">球员完整档案 ↗</button>':'')
          +'</div>'
        +'</div>'
        +'<div class="rt-m-scores">'
          +(tech>0?'<div class="rt-tech">技术分 <b>'+fmt(tech)+'</b></div>':'')
          +'<div class="rt-big-score '+scoreTone(heroVal)+'">'+fmt(heroVal)+'</div>'
          +'<div class="rt-votes">'+(p.votes>0?fmtInt(p.votes)+'人评分':(fan>0?'球迷评分':'官方评分'))+'</div>'
        +'</div>'
      +'</div>'
      +(summaries.length?'<div class="rt-m-highlights">'+summaries.map(s=>'<span>✦ '+esc(s)+'</span>').join('')+'</div>':'')
      +distHtml
      +'<div id="rtModalComments">'+initialCmt+'</div>'
      +(p.trend?.length?'<p class="rt-trend">评分走势　'+p.trend.map(t=>fmt(t?.score??t)).join(' → ')+'</p>':'')
      +stats
      +(!p.isCoach?((pending?'<small data-wait-fans>正在读取球迷评分…</small>':'')+'<div class="rt-pitch-grid"><div data-map="heat"></div><div data-map="person"></div></div>'):'')
      +'<small class="rt-modal-foot">实时同步懂球帝官方数据 · 星级与点赞保存在本机</small>'
    +'</section>');
    const dlgTitle=document.querySelector('#info > .row > h3');
    if(dlgTitle){
      dlgTitle.textContent='球员评分 · 懂球帝球评详情';
      const dlg=document.querySelector('#info');
      dlg?.addEventListener('close',()=>{dlgTitle.textContent='提示'},{once:true});
    }

    // Hydrate modal portrait cutout & pitch maps & real comments
    const modalRoot=document.querySelector('#message');
    if(modalRoot){
      const mBox=modalRoot.querySelector('[data-cutout-box]:not(.is-cutout)');
      if(mBox){
        const u=mBox.getAttribute('data-cutout-box');
        if(u)keyWhiteStudioImage(u).then(uri=>{
          if(uri&&mBox.isConnected){const im=mBox.querySelector('img');if(im)im.src=uri;mBox.classList.add('is-cutout')}
        });
      }
      if(!p.isCoach)modalRoot.querySelectorAll('[data-map]').forEach(el=>pitch(el,{id:p.mid},p));
      if(p.scoreId&&!cCached){
        fetchFanComments(p.scoreId).then(data=>{
          const host=document.querySelector('#rtModalComments');
          if(!host||!host.isConnected)return;
          if(!data||(!data.hot?.length&&!data.latest?.length)){
            host.innerHTML=p.comments?.length
              ?'<h4>懂球帝球迷热评</h4>'+renderCommentItems(p.comments.map(c=>({user:c?.nickname||'球迷',content:c?.content||'',likes:0})),'暂无热评')
              :'<h4>懂球帝球迷热评</h4><div class="rt-empty">暂无更多球迷评论</div>';
            return;
          }
          host.innerHTML=(data.hot?.length?'<h4>懂球帝精选热评 ('+data.hot.length+')</h4>'+renderCommentItems(data.hot,'暂无精选热评'):'')
            +(data.latest?.length?'<h4>最新球评'+(data.total?' · 共 '+fmtInt(data.total)+' 条':'')+'</h4>'+renderCommentItems(data.latest,'暂无最新球评'):'');
        });
      }
    }
  }

  async function refresh(btn){
    const d=dqdDetailData,id=String(d.id);
    if(btn){btn.disabled=true;btn.classList.add('spinning')}
    const [ov,ln,res]=await Promise.all(['dqd_match_overview','dqd_match_lineup','dqd_detail'].map(cmd=>invoke(cmd,cmd==='dqd_detail'?{kind:'match',id}:{id}).catch(()=>null)));
    if(d!==dqdDetailData)return;
    d.fans=null;
    if(ov)d.overview=ov;
    if(ln)d.lineup=ln;
    if(res?.html){try{const header=parseDqdHtml('match',res.html,d.meta||{}).header;if(header?.status)d.header=header}catch{}}
    if(btn){btn.disabled=false;btn.classList.remove('spinning')}
    renderMatchDetailStage();
  }

  function hoverStar(btn,n){
    const box=btn.parentElement;
    if(!box)return;
    box.setAttribute('data-hover',String(n));
    box.querySelectorAll('.rt-star').forEach(b=>b.classList.toggle('hov',+b.dataset.n<=n));
  }
  function leaveStars(box){
    box.removeAttribute('data-hover');
    box.querySelectorAll('.rt-star.hov').forEach(b=>b.classList.remove('hov'));
  }

  function vote(i,n,ev){
    if(ev)ev.stopPropagation();
    const p=players[i];if(!p)return;
    const prev=getSavedVote(p);
    const next=prev===n?0:n;
    if(next)localStorage.setItem(voteKey(p),String(next));
    else localStorage.removeItem(voteKey(p));
    document.querySelectorAll('[data-vote="'+i+'"]').forEach(el=>{
      el.innerHTML=starsHtml(p,i);
      el.classList.remove('pop');void el.offsetWidth;el.classList.add('pop');
    });
    document.querySelectorAll('[data-vote-lbl="'+i+'"]').forEach(el=>{
      el.textContent=next?('我的评分 '+next*2+'.0'):'我的评分';
      el.classList.toggle('rated',!!next);
    });
  }

  function toggleLike(i,ev){
    if(ev)ev.stopPropagation();
    const p=players[i];if(!p)return;
    const next=!isLiked(p);
    if(next)localStorage.setItem(likeKey(p),'1');
    else localStorage.removeItem(likeKey(p));
    const cHit=p.scoreId?commentCache.get(p.scoreId):null;
    const base=cHit?.top_likes!=null?cHit.top_likes:null;
    const disp=base!=null?(base+(next?1:0)):(next?1:null);
    document.querySelectorAll('[data-like-btn="'+i+'"]').forEach(btn=>{
      btn.classList.toggle('on',next);
      btn.title=next?'取消点赞':'点赞热评';
      const sp=btn.querySelector('[data-like-cnt]');
      if(sp)sp.textContent=disp!=null?fmtInt(disp):'';
    });
  }

  function openProfile(pid,nm,img,sub){
    const dlg=document.querySelector('#info');
    if(dlg&&dlg.open)dlg.close();
    if(typeof openDqdDetail==='function')openDqdDetail('player',pid,{name:nm,img,sub});
  }

  function poster(i,ev){
    if(ev)ev.stopPropagation();
    const p=players[i];
    if(!p||typeof KymStudio==='undefined')return;
    const sc=Number(p.fan||p.tech||0);
    const barTxt=document.querySelector('[data-hot-txt="'+String(p.scoreId||'')+'"]')?.textContent||p.hot||'';
    const matchLbl=(typeof dqdDetailData!=='undefined'&&dqdDetailData?.title)?dqdDetailData.title:'赛后评分';
    KymStudio.openRatingPoster(p.name,sc>0?sc.toFixed(1):'—',p.team||'',p.avatar||'',barTxt,matchLbl);
  }

  return {
    fanList,teamKey,pitch,comments,read,cards,score,roster,hydrate,detail,refresh,
    hoverStar,leaveStars,vote,toggleLike,openProfile,poster,
    switchTeam(k){side=k;sortOpen=false;renderMatchDetailStage()},
    toggleDist(){showDist=!showDist;renderMatchDetailStage()},
    toggleSortMenu(ev){
      if(ev)ev.stopPropagation();
      sortOpen=!sortOpen;
      document.querySelectorAll('.rt-sort-wrap').forEach(el=>el.classList.toggle('open',sortOpen));
    },
    setSort(mode,ev){
      if(ev)ev.stopPropagation();
      sortMode=mode;sortOpen=false;
      renderMatchDetailStage();
    }
  };
})();

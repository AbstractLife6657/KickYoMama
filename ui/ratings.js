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
  let players=[], visibleOrder=[];
  let modalState={ idx:-1, leftTab:'stats', cmtTab:'hot', mediaFilter:'all', cmtSort:'down', replyView:null, comments:null, loadingMore:false };

  // Global in-memory caches (persist across tab/match switches)
  const cutoutCache=new Map();   // imgUrl -> transparent PNG dataUri (or '' if unsuitable)
  const cutoutPending=new Map(); // imgUrl -> Promise
  const commentCache=new Map();  // scoreId -> { ts, total, top_likes, top_comment, top_thumb, hot, latest, next_cursor }
  const commentPending=new Map();
  const replyCache=new Map();    // cid:sort -> { ts, parent, total, sort, sort_options, replies, next_cursor }

  // Official Dongqiudi Emoji Sprite Map (assets/dqd-emoji/sheet.png + map.json)
  let emojiAtlas=null, emojiAtlasPromise=null;
  function loadEmojiAtlas(){
    if(emojiAtlas)return Promise.resolve(emojiAtlas);
    if(emojiAtlasPromise)return emojiAtlasPromise;
    emojiAtlasPromise=fetch('assets/dqd-emoji/map.json')
      .then(r=>r.ok?r.json():null)
      .then(d=>{if(d&&d.map){emojiAtlas=d}return emojiAtlas})
      .catch(()=>null);
    return emojiAtlasPromise;
  }
  if(typeof fetch==='function')loadEmojiAtlas();

  function emojiSpriteHtml(key,cls='rt-em'){
    const raw=String(key||'');
    if(!emojiAtlas||!emojiAtlas.map)return esc(raw);
    let idx=emojiAtlas.map[raw];
    if(idx==null&&!raw.startsWith('['))idx=emojiAtlas.map['['+raw+']'];
    if(idx==null)return esc(raw);
    const cols=emojiAtlas.cols||16, rowsCnt=emojiAtlas.rows||9;
    const col=idx%cols, row=Math.floor(idx/cols);
    const px=cols>1?(col*100/(cols-1)).toFixed(4):'0';
    const py=rowsCnt>1?(row*100/(rowsCnt-1)).toFixed(4):'0';
    const label=raw.replace(/^\[|\]$/g,'');
    return '<i class="'+cls+'" role="img" aria-label="'+esc(label)+'" title="'+esc(label)+'" style="background-size:'+(cols*100)+'% '+(rowsCnt*100)+'%;background-position:'+px+'% '+py+'%"></i>';
  }

  function renderRichText(text){
    const s=String(text||'');
    if(!s)return '';
    const escaped=esc(s);
    if(!emojiAtlas||!emojiAtlas.map)return escaped;
    return escaped.replace(/\[[^\[\]\s]{1,12}\]/g,tok=>emojiAtlas.map[tok]!=null?emojiSpriteHtml(tok,'rt-em'):tok);
  }

  // Voice Comment Audio Player (single active player, cleans up on modal close)
  let activeAudio=null, activeAudioBtnId='', activeAudioTimer=null;
  function stopAudio(){
    if(activeAudioTimer){clearInterval(activeAudioTimer);activeAudioTimer=null}
    if(activeAudio){
      try{activeAudio.pause();activeAudio.src=''}catch{}
      activeAudio=null;
    }
    if(activeAudioBtnId){
      const old=document.querySelector('[data-aud-btn="'+activeAudioBtnId+'"]');
      if(old){
        old.classList.remove('playing','loading');
        const t=old.querySelector('.rt-aud-dur');
        if(t&&old.dataset.dur)t.textContent=old.dataset.dur+'"';
      }
      activeAudioBtnId='';
    }
  }
  function toggleAudio(btnId,url,dur,ev){
    if(ev)ev.stopPropagation();
    const same=activeAudioBtnId===btnId&&activeAudio;
    stopAudio();
    if(same)return;
    const btn=document.querySelector('[data-aud-btn="'+btnId+'"]');
    if(!btn||!url)return;
    btn.classList.add('loading');
    const a=new Audio();
    a.crossOrigin='anonymous';
    a.preload='auto';
    a.src=url;
    activeAudio=a;
    activeAudioBtnId=btnId;
    const durEl=btn.querySelector('.rt-aud-dur');
    const totalDur=Math.max(1,Number(dur)||0);
    a.onplaying=()=>{
      if(activeAudio!==a)return;
      btn.classList.remove('loading');
      btn.classList.add('playing');
      activeAudioTimer=setInterval(()=>{
        if(!activeAudio||activeAudio!==a)return;
        const left=Math.max(0,Math.ceil((a.duration||totalDur)-a.currentTime));
        if(durEl)durEl.textContent=left+'"';
      },200);
    };
    a.onended=()=>stopAudio();
    a.onerror=()=>{
      stopAudio();
      if(btn.isConnected){
        btn.classList.add('err');
        const t=btn.querySelector('.rt-aud-dur');
        if(t)t.textContent='播放失败';
        setTimeout(()=>{if(btn.isConnected){btn.classList.remove('err');if(t)t.textContent=totalDur+'"'}},1800);
      }
    };
    a.play().catch(()=>a.onerror());
  }
  function toggleTranscript(boxId,ev){
    if(ev)ev.stopPropagation();
    const el=document.getElementById(boxId);
    if(!el)return;
    el.hidden=!el.hidden;
  }

  // Top-Layer HD Image Lightbox (stacks cleanly ABOVE <dialog id="info">!)
  let rtImgScale=1;
  function openImage(url,caption,ev){
    if(ev)ev.stopPropagation();
    if(!url)return;
    let dlg=document.getElementById('rtImgLightbox');
    if(!dlg){
      dlg=document.createElement('dialog');
      dlg.id='rtImgLightbox';
      dlg.className='rt-img-lb';
      dlg.addEventListener('click',e=>{if(e.target===dlg)dlg.close()});
      document.body.appendChild(dlg);
    }
    rtImgScale=1;
    dlg.innerHTML='<div class="rt-lb-bar">'
      +'<span class="rt-lb-cap">'+esc(caption||'评论原图 · 滚轮缩放 · Esc 关闭')+'</span>'
      +'<div class="rt-lb-acts">'
        +'<button type="button" class="btn-ghost" onclick="Ratings.zoomImg(0.25)">＋</button>'
        +'<button type="button" class="btn-ghost" onclick="Ratings.zoomImg(-0.25)">－</button>'
        +'<button type="button" class="btn-ghost" onclick="document.getElementById(\'rtImgLightbox\')?.close()">✕ 关闭</button>'
      +'</div></div>'
      +'<div class="rt-lb-stage" onclick="if(event.target===this)document.getElementById(\'rtImgLightbox\')?.close()">'
        +'<img id="rtLbPic" referrerpolicy="no-referrer" src="'+esc(url)+'" alt="" style="transform:scale(1)">'
      +'</div>';
    dlg.onwheel=e=>{e.preventDefault();zoomImg(e.deltaY<0?0.18:-0.18)};
    if(!dlg.open)dlg.showModal();
  }
  function zoomImg(delta){
    rtImgScale=Math.max(0.5,Math.min(3.5,+(rtImgScale+delta).toFixed(2)));
    const im=document.getElementById('rtLbPic');
    if(im)im.style.transform='scale('+rtImgScale+')';
  }

  function fmtSmartTime(str){
    const s=String(str||'').trim();
    if(!s)return '';
    const d=new Date(s.replace(' ','T')+'+08:00');
    if(!isNaN(d.getTime())){
      const now=new Date();
      const sameDay=d.getFullYear()===now.getFullYear()&&d.getMonth()===now.getMonth()&&d.getDate()===now.getDate();
      const hh=String(d.getHours()).padStart(2,'0'), mm=String(d.getMinutes()).padStart(2,'0');
      if(sameDay)return '今天 '+hh+':'+mm;
      return String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')+' '+hh+':'+mm;
    }
    return s.slice(5,16);
  }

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
    visibleOrder=indexed.map(x=>x.i);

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
            ?'<span class="rt-hot-tag">热评</span>'+(cHit?.top_thumb?'<img class="rt-hot-thumb" referrerpolicy="no-referrer" src="'+esc(cHit.top_thumb)+'" alt="" onerror="this.remove()">':'')+'<span class="rt-hot-txt" data-hot-txt="'+esc(p.scoreId||'')+'">'+renderRichText(hotText)+'</span>'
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

  async function fetchFanComments(scoreId,opts){
    const sid=String(scoreId||'').trim();
    if(!/^\d+$/.test(sid))return null;
    const isPage=!!(opts&&opts.next);
    const sortKey=(opts&&opts.sort)||'';
    const cacheKey=sortKey?(sid+':'+sortKey):sid;
    if(!isPage&&!(opts&&opts.force)){
      const hit=commentCache.get(cacheKey);
      if(hit&&Date.now()-hit.ts<90000)return hit;
      if(commentPending.has(cacheKey))return commentPending.get(cacheKey);
    }
    const job=(async()=>{
      try{
        const args={scoreId:sid};
        if(opts?.next)args.next=String(opts.next);
        if(opts?.pn)args.pn=Number(opts.pn);
        if(sortKey)args.sort=sortKey;
        const res=await invoke('dqd_fan_comments',args);
        const pack={ts:Date.now(),...res};
        if(!isPage)commentCache.set(cacheKey,pack);
        return pack;
      }catch{
        return null;
      }
    })().finally(()=>{if(!isPage)commentPending.delete(cacheKey)});
    if(!isPage)commentPending.set(cacheKey,job);
    return job;
  }

  async function fetchCommentReplies(commentId,opts){
    const cid=String(commentId||'').trim();
    if(!/^\d+$/.test(cid))return null;
    const sortKey=(opts&&opts.sort)||'up';
    const isPage=!!(opts&&opts.next);
    const cacheKey=cid+':'+sortKey;
    if(!isPage&&!(opts&&opts.force)){
      const hit=replyCache.get(cacheKey);
      if(hit&&Date.now()-hit.ts<60000)return hit;
    }
    try{
      const args={commentId:cid,sort:sortKey};
      if(opts?.next)args.next=String(opts.next);
      if(opts?.pn)args.pn=Number(opts.pn);
      const res=await invoke('dqd_comment_replies',args);
      const pack={ts:Date.now(),...res};
      if(!isPage)replyCache.set(cacheKey,pack);
      return pack;
    }catch{
      return null;
    }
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
    if(data?.top_comment&&txtEl){
      if(bar.classList.contains('is-empty')||txtEl.classList.contains('muted')){
        bar.classList.remove('is-empty');
        const tag=bar.querySelector('.rt-hot-tag');
        if(tag){tag.textContent='热评';tag.classList.remove('muted')}
        txtEl.classList.remove('muted');
      }
      txtEl.innerHTML=renderRichText(data.top_comment);
      if(data.top_thumb&&!bar.querySelector('.rt-hot-thumb')){
        const th=document.createElement('img');
        th.className='rt-hot-thumb';
        th.referrerPolicy='no-referrer';
        th.src=data.top_thumb;
        th.alt='';
        th.onerror=()=>th.remove();
        txtEl.parentElement.insertBefore(th,txtEl);
      }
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

  function isCommentLiked(cid){return cid&&localStorage.getItem('kym.clike.'+cid)==='1'}
  function toggleCommentLike(cid,baseLikes,btn,ev){
    if(ev)ev.stopPropagation();
    if(!cid)return;
    const next=!isCommentLiked(cid);
    if(next)localStorage.setItem('kym.clike.'+cid,'1');
    else localStorage.removeItem('kym.clike.'+cid);
    if(btn){
      btn.classList.toggle('on',next);
      const sp=btn.querySelector('span');
      if(sp)sp.textContent=fmtInt((Number(baseLikes)||0)+(next?1:0));
    }
  }

  function renderStarBadge(star){
    const n=Math.max(0,Math.min(5,Number(star)||0));
    if(!n)return '';
    let html='<span class="rt-c-stars" title="球迷打分 '+n+' 星 ('+(n*2)+'分)">';
    for(let k=1;k<=5;k++)html+='<i class="rt-st'+(k<=n?' on':'')+'">'+(k<=n?'★':'☆')+'</i>';
    return html+'</span>';
  }

  function renderCommentCard(c,opts){
    const o=opts||{};
    const cid=String(c.id||'');
    const liked=isCommentLiked(cid);
    const baseLikes=Number(c.likes)||0;
    const dispLikes=baseLikes+(liked?1:0);
    const pendants=rows(c.pendants).slice(0,3).map(pd=>
      '<img class="rt-c-pendant" referrerpolicy="no-referrer" src="'+esc(pd.url)+'" title="'+esc(pd.title||'')+'" alt="" onerror="this.remove()">'
    ).join('');
    const isOwner=!!(c.is_owner||(o.ownerUid&&c.user_id&&String(c.user_id)===String(o.ownerUid)));
    const nameStyle=c.name_color&&/^#[0-9a-fA-F]{3,8}$/.test(c.name_color)?(' style="color:'+c.name_color+'"'):'';

    const metaParts=[];
    if(c.status)metaParts.push('<span class="rt-c-status">'+esc(c.status)+'</span>');
    const tm=fmtSmartTime(c.time);
    if(tm)metaParts.push('<span>'+esc(tm)+'</span>');
    if(c.iptext)metaParts.push('<span class="rt-c-ip">'+esc(c.iptext)+'</span>');
    if(c.bio)metaParts.push('<span class="rt-c-bio" title="'+esc(c.bio)+'">'+esc(c.bio)+'</span>');

    const quoteHtml=c.quote?.content
      ?'<div class="rt-c-quote"><b>@'+esc(c.quote.user||'球迷')+'</b>：'+renderRichText(c.quote.content)+'</div>'
      :'';

    const bodyHtml=c.content?'<p class="rt-c-body">'+renderRichText(c.content)+'</p>':'';

    let audioHtml='';
    if(c.audio&&c.audio.url){
      const dur=Math.max(1,Number(c.audio.duration)||0);
      const aid='aud_'+(cid||Math.random().toString(36).slice(2,8));
      const trId='tr_'+aid;
      const wPx=Math.min(220,Math.max(96,76+dur*11));
      const hasText=!!(c.audio.text&&c.audio.text.trim());
      audioHtml='<div class="rt-aud-row">'
        +'<button type="button" class="rt-aud-bubble" style="width:'+wPx+'px" data-aud-btn="'+aid+'" data-dur="'+dur+'" onclick="Ratings.toggleAudio(\''+aid+'\',\''+qEsc(c.audio.url)+'\','+dur+',event)" title="点击播放懂球帝语音评论">'
          +'<span class="rt-aud-waves"><i></i><i></i><i></i></span>'
          +'<span class="rt-aud-dur">'+dur+'"</span>'
        +'</button>'
        +(hasText?'<button type="button" class="rt-aud-tr-btn" onclick="Ratings.toggleTranscript(\''+trId+'\',event)">转文字</button>':'')
      +'</div>'
      +(hasText?'<div class="rt-aud-transcript" id="'+trId+'" hidden><small>语音转文字</small>'+renderRichText(c.audio.text)+'</div>':'');
    }

    const atts=rows(c.attachments);
    let mediaHtml='';
    if(atts.length){
      const cls=atts.length===1?'rt-c-media single':'rt-c-media multi';
      mediaHtml='<div class="'+cls+'">'+atts.map(a=>{
        const full=a.url||a.thumb||'';
        const thumb=a.thumb||a.url||'';
        const cap=(c.user||'球迷')+' 的评论配图';
        return '<button type="button" class="rt-c-img-btn" onclick="Ratings.openImage(\''+qEsc(full)+'\',\''+qEsc(cap)+'\',event)" title="点击查看大图">'
          +'<img referrerpolicy="no-referrer" loading="lazy" src="'+esc(thumb)+'" alt="" onerror="this.parentElement.remove()">'
        +'</button>';
      }).join('')+'</div>';
    }

    const stmts=rows(c.statements);
    const reactHtml=stmts.length
      ?'<div class="rt-c-reacts">'+stmts.map(st=>
        '<span class="rt-c-react" title="'+esc(st.key)+'">'+emojiSpriteHtml(st.key,'rt-em react')+'<b>'+esc(fmtInt(st.count))+'</b></span>'
      ).join('')+'</div>'
      :'';

    const replyBtn=(!o.hideRepliesBtn&&Number(c.replies)>0&&cid)
      ?'<button type="button" class="rt-c-reply-btn" onclick="Ratings.openReplies(\''+esc(cid)+'\',event)"><span>共 '+fmtInt(c.replies)+' 条回复</span><i class="rt-chev">›</i></button>'
      :'';

    const cls='rt-c-card'+(c.god?' is-god':'')+(o.isParent?' is-parent':'')+(o.isReply?' is-reply':'');
    return '<article class="'+cls+'" data-cid="'+esc(cid)+'">'
      +'<div class="rt-c-top">'
        +(c.avatar
          ?'<img class="rt-c-ava" referrerpolicy="no-referrer" src="'+esc(c.avatar)+'" alt="" onerror="this.src=\'\';this.classList.add(\'broken\')">'
          :'<span class="rt-c-ava fallback">'+esc((c.user||'球').slice(0,1))+'</span>')
        +'<div class="rt-c-who">'
          +'<div class="rt-c-name-row">'
            +'<strong class="rt-c-user"'+nameStyle+'>'+esc(c.user||'球迷')+'</strong>'
            +pendants
            +(c.god?'<span class="rt-c-badge god">神评</span>':'')
            +(isOwner&&o.isReply?'<span class="rt-c-badge owner">楼主</span>':'')
          +'</div>'
          +'<div class="rt-c-sub">'
            +renderStarBadge(c.star)
            +metaParts.join('<i class="rt-dot">·</i>')
          +'</div>'
        +'</div>'
        +'<button type="button" class="rt-c-like'+(liked?' on':'')+'" onclick="Ratings.toggleCommentLike(\''+esc(cid)+'\','+baseLikes+',this,event)" title="'+(liked?'取消点赞':'点赞')+'">'
          +'<span>'+fmtInt(dispLikes)+'</span>'+ICO_THUMB
        +'</button>'
      +'</div>'
      +'<div class="rt-c-main">'
        +quoteHtml
        +bodyHtml
        +audioHtml
        +mediaHtml
        +reactHtml
        +replyBtn
      +'</div>'
    +'</article>';
  }

  function renderRightFeed(){
    const host=document.getElementById('rtModalRight');
    if(!host||!host.isConnected)return;
    const p=players[modalState.idx];
    if(!p)return;

    if(modalState.replyView){
      const rv=modalState.replyView;
      const sortOpts=rows(rv.data?.sort_options).length?rv.data.sort_options:[
        {key:'up',value:'默认排序'},{key:'down',value:'查看最新'},{key:'hot',value:'查看最热'}
      ];
      const sortPills=sortOpts.map(s=>
        '<button type="button" class="rt-r-sort'+(rv.sort===s.key?' on':'')+'" onclick="Ratings.setReplySort(\''+esc(s.key)+'\')">'+esc(s.value)+'</button>'
      ).join('');
      const parent=rv.data?.parent||rv.fallbackParent;
      const ownerUid=parent?.user_id||'';
      const total=rv.data?.total||parent?.replies||rows(rv.replies).length;
      const hasMore=!!(rv.next_cursor&&rv.next_cursor.next);
      host.innerHTML=''
        +'<div class="rt-r-head">'
          +'<button type="button" class="rt-r-back" onclick="Ratings.backToComments()">‹ 返回评论</button>'
          +'<strong class="rt-r-title">回复详情</strong>'
          +'<div class="rt-r-sorts">'+sortPills+'</div>'
        +'</div>'
        +'<div class="rt-r-scroll" id="rtRightScroll">'
          +(parent?renderCommentCard(parent,{isParent:true,hideRepliesBtn:true}):'')
          +'<div class="rt-r-sec-bar"><span>全部回复 ('+fmtInt(total)+')</span></div>'
          +(rv.loading
            ?'<div class="rt-empty"><i class="dot ok pulse"></i> 正在加载全部楼中楼回复…</div>'
            :(rows(rv.replies).length
              ?'<div class="rt-c-list">'+rv.replies.map(r=>renderCommentCard(r,{isReply:true,hideRepliesBtn:true,ownerUid})).join('')+'</div>'
                +(hasMore?'<div class="rt-more-wrap"><button type="button" class="rt-more-btn" '+(rv.loadingMore?'disabled':'')+' onclick="Ratings.loadMoreReplies()">'+(rv.loadingMore?'正在加载更多回复…':'加载更多回复')+'</button></div>':'')
              :'<div class="rt-empty">暂无更多回复</div>'))
        +'</div>';
      return;
    }

    const data=modalState.comments;
    const hotList=rows(data?.hot);
    const allList=rows(data?.latest);
    const totalAll=data?.total||allList.length;
    const activeTab=modalState.cmtTab==='all'?'all':(hotList.length?'hot':'all');
    const rawList=activeTab==='hot'?hotList:allList;
    const filtered=rawList.filter(c=>{
      if(modalState.mediaFilter==='img')return rows(c.attachments).length>0;
      if(modalState.mediaFilter==='aud')return !!(c.audio&&c.audio.url);
      return true;
    });
    const hasImg=rawList.some(c=>rows(c.attachments).length>0);
    const hasAud=rawList.some(c=>!!(c.audio&&c.audio.url));
    const hasMore=activeTab==='all'&&!!(data?.next_cursor&&data.next_cursor.next);

    let listHtml='';
    if(!p.scoreId&&!p.comments?.length){
      listHtml='<div class="rt-empty">该球员本场暂未开启懂球帝球迷评论区</div>';
    }else if(!data&&p.scoreId){
      listHtml='<div class="rt-empty"><i class="dot ok pulse"></i> 正在同步懂球帝赛后精彩评论、热图与语音…</div>';
    }else if(!filtered.length){
      const fallback=p.comments?.length&&modalState.mediaFilter==='all'
        ?p.comments.map(c=>({id:'',user:c?.nickname||'球迷',content:c?.content||'',likes:0}))
        :[];
      listHtml=fallback.length
        ?'<div class="rt-c-list">'+fallback.map(c=>renderCommentCard(c)).join('')+'</div>'
        :'<div class="rt-empty">'+(modalState.mediaFilter!=='all'?'当前筛选项下暂无评论，可切换回「全部」':'暂无更多球迷评论')+'</div>';
    }else{
      listHtml='<div class="rt-c-list">'+filtered.map(c=>renderCommentCard(c)).join('')+'</div>'
        +(hasMore?'<div class="rt-more-wrap"><button type="button" class="rt-more-btn" '+(modalState.loadingMore?'disabled':'')+' onclick="Ratings.loadMoreComments()">'+(modalState.loadingMore?'正在加载更多球评…':'加载更多球评')+'</button></div>':'');
    }

    host.innerHTML=''
      +'<div class="rt-r-head">'
        +'<div class="rt-r-tabs">'
          +'<button type="button" class="rt-r-tab'+(activeTab==='hot'?' on':'')+'" onclick="Ratings.setCommentTab(\'hot\')">精彩评论'+(hotList.length?' <em>'+hotList.length+'</em>':'')+'</button>'
          +'<button type="button" class="rt-r-tab'+(activeTab==='all'?' on':'')+'" onclick="Ratings.setCommentTab(\'all\')">全部评论'+(totalAll?' <em>'+fmtInt(totalAll)+'</em>':'')+'</button>'
        +'</div>'
        +'<div class="rt-r-filters">'
          +'<button type="button" class="rt-r-chip'+(modalState.mediaFilter==='all'?' on':'')+'" onclick="Ratings.setCommentFilter(\'all\')">全部</button>'
          +(hasImg||modalState.mediaFilter==='img'?'<button type="button" class="rt-r-chip'+(modalState.mediaFilter==='img'?' on':'')+'" onclick="Ratings.setCommentFilter(\'img\')">🖼️ 热图</button>':'')
          +(hasAud||modalState.mediaFilter==='aud'?'<button type="button" class="rt-r-chip'+(modalState.mediaFilter==='aud'?' on':'')+'" onclick="Ratings.setCommentFilter(\'aud\')">🎙️ 语音</button>':'')
          +(activeTab==='all'
            ?'<button type="button" class="rt-r-chip'+(modalState.cmtSort==='up'?' on':'')+'" onclick="Ratings.setCommentSort(\''+(modalState.cmtSort==='up'?'down':'up')+'\')" title="切换评论排序">'+(modalState.cmtSort==='up'?'按热度':'按最新')+'</button>'
            :'')
        +'</div>'
      +'</div>'
      +'<div class="rt-r-scroll" id="rtRightScroll">'+listHtml+'</div>';
  }

  function findCommentInModal(cid){
    const d=modalState.comments;
    if(!d)return null;
    for(const arr of [rows(d.hot),rows(d.latest)]){
      const hit=arr.find(x=>String(x.id)===String(cid));
      if(hit)return hit;
    }
    return null;
  }

  async function openReplies(cid,ev){
    if(ev)ev.stopPropagation();
    stopAudio();
    const fallbackParent=findCommentInModal(cid);
    modalState.replyView={cid,sort:'up',loading:true,loadingMore:false,fallbackParent,data:null,replies:[],next_cursor:null};
    renderRightFeed();
    await loadEmojiAtlas();
    const res=await fetchCommentReplies(cid,{sort:'up'});
    if(!modalState.replyView||modalState.replyView.cid!==cid)return;
    modalState.replyView.loading=false;
    if(res){
      modalState.replyView.data=res;
      modalState.replyView.replies=rows(res.replies);
      modalState.replyView.next_cursor=res.next_cursor||null;
    }
    renderRightFeed();
  }

  async function setReplySort(sortKey){
    const rv=modalState.replyView;
    if(!rv||rv.sort===sortKey)return;
    stopAudio();
    rv.sort=sortKey;
    rv.loading=true;
    rv.replies=[];
    rv.next_cursor=null;
    renderRightFeed();
    const res=await fetchCommentReplies(rv.cid,{sort:sortKey});
    if(!modalState.replyView||modalState.replyView.cid!==rv.cid||modalState.replyView.sort!==sortKey)return;
    rv.loading=false;
    if(res){
      rv.data=res;
      rv.replies=rows(res.replies);
      rv.next_cursor=res.next_cursor||null;
    }
    renderRightFeed();
  }

  async function loadMoreReplies(){
    const rv=modalState.replyView;
    if(!rv||rv.loadingMore||!rv.next_cursor?.next)return;
    rv.loadingMore=true;
    renderRightFeed();
    const res=await fetchCommentReplies(rv.cid,{sort:rv.sort,next:rv.next_cursor.next,pn:rv.next_cursor.pn});
    if(!modalState.replyView||modalState.replyView.cid!==rv.cid)return;
    rv.loadingMore=false;
    if(res){
      const seen=new Set(rv.replies.map(x=>String(x.id)));
      for(const item of rows(res.replies)){
        if(!seen.has(String(item.id))){rv.replies.push(item);seen.add(String(item.id))}
      }
      rv.next_cursor=res.next_cursor||null;
    }else{
      rv.next_cursor=null;
    }
    renderRightFeed();
  }

  function backToComments(){
    stopAudio();
    modalState.replyView=null;
    renderRightFeed();
  }

  function setCommentTab(tab){
    stopAudio();
    modalState.cmtTab=tab;
    modalState.mediaFilter='all';
    renderRightFeed();
  }

  function setCommentFilter(f){
    modalState.mediaFilter=f;
    renderRightFeed();
  }

  async function setCommentSort(sortKey){
    const p=players[modalState.idx];
    if(!p?.scoreId)return;
    stopAudio();
    modalState.cmtSort=sortKey;
    modalState.comments=null;
    renderRightFeed();
    const res=await fetchFanComments(p.scoreId,{sort:sortKey,force:true});
    if(players[modalState.idx]?.scoreId!==p.scoreId)return;
    modalState.comments=res?{...res,hot:rows(res.hot),latest:rows(res.latest)}:{hot:[],latest:[],total:0};
    renderRightFeed();
  }

  async function loadMoreComments(){
    const p=players[modalState.idx];
    const d=modalState.comments;
    if(!p?.scoreId||!d?.next_cursor?.next||modalState.loadingMore)return;
    modalState.loadingMore=true;
    renderRightFeed();
    const res=await fetchFanComments(p.scoreId,{next:d.next_cursor.next,pn:d.next_cursor.pn,sort:modalState.cmtSort});
    if(players[modalState.idx]?.scoreId!==p.scoreId)return;
    modalState.loadingMore=false;
    if(res){
      const seen=new Set(rows(d.latest).map(x=>String(x.id)));
      for(const item of rows(res.latest)){
        if(!seen.has(String(item.id))){d.latest.push(item);seen.add(String(item.id))}
      }
      d.next_cursor=res.next_cursor||null;
    }else{
      d.next_cursor=null;
    }
    renderRightFeed();
  }

  function setLeftTab(tab){
    modalState.leftTab=tab;
    document.querySelectorAll('.rt-l-tab').forEach(b=>b.classList.toggle('on',b.dataset.ltab===tab));
    document.querySelectorAll('.rt-l-pane').forEach(el=>el.hidden=el.dataset.lpane!==tab);
    if(tab==='pitch'){
      const p=players[modalState.idx];
      if(p&&!p.isCoach)document.querySelectorAll('.rt-l-pane[data-lpane="pitch"] [data-map]').forEach(el=>pitch(el,{id:p.mid},p));
    }
  }

  function stepPlayer(delta){
    if(!visibleOrder.length)return;
    const pos=visibleOrder.indexOf(modalState.idx);
    if(pos<0)return;
    const nextPos=(pos+delta+visibleOrder.length)%visibleOrder.length;
    detail(visibleOrder[nextPos]);
  }

  async function refreshModalComments(){
    const p=players[modalState.idx];
    if(!p?.scoreId)return;
    stopAudio();
    modalState.replyView=null;
    modalState.comments=null;
    renderRightFeed();
    const res=await fetchFanComments(p.scoreId,{force:true,sort:modalState.cmtSort==='up'?'up':''});
    if(players[modalState.idx]?.scoreId!==p.scoreId)return;
    modalState.comments=res?{...res,hot:rows(res.hot),latest:rows(res.latest)}:{hot:[],latest:[],total:0};
    renderRightFeed();
  }

  function detail(i){
    const p=players[i];if(!p)return;
    stopAudio();
    const pending=dqdDetailData?.fetchingFans;
    if(pending&&typeof pending.then==='function'){
      const d=dqdDetailData;
      pending.then(()=>{if(d===dqdDetailData&&players[i]?.pid===p.pid&&document.querySelector('#info[open] [data-wait-fans]'))detail(i)});
    }
    const hi=dqdDetailData?.header||{};
    const teamA={name:hi.team_A_name||dqdDetailData?.meta?.home||'主队',logo:hi.team_A_logo||''};
    const teamB={name:hi.team_B_name||dqdDetailData?.meta?.away||'客队',logo:hi.team_B_logo||''};
    const scoreA=hi.fs_A??hi.score_A??'', scoreB=hi.fs_B??hi.score_B??'';
    const scoreTxt=(scoreA!==''&&scoreB!=='')?(scoreA+' - '+scoreB):'VS';
    const teamName=hi['team_'+p.team+'_name']||(p.team==='A'?'主队':'客队');
    const tech=num(p.rate??p.rating), fan=num(p.fan);
    const heroVal=fan>0?fan:(tech>0?tech:null);
    const savedV=getSavedVote(p);

    const summaries=rows(p.statistics?.summaries).map(x=>x?.data).filter(Boolean);
    const sections=[{type:'基本数据',data:p.statistics?.keys},...rows(p.statistics?.details)];
    const actual=sections.map(group=>{
      const cells=rows(group?.data).filter(x=>x?.type&&['string','number'].includes(typeof x.data)&&x.data!=='')
        .map(x=>'<span>'+esc(x.type)+'<strong>'+esc(x.data)+'</strong></span>').join('');
      return cells?'<h5>'+esc(group.type)+'</h5><div class="rt-data compact">'+cells+'</div>':'';
    }).join('');
    const stats=actual||Object.entries(groups).map(([title,str])=>{
      const cells=str.split(' ').map(pair=>{
        const [label,k]=pair.split(':'), v=p[k]??p[k.replace(/_(.)/g,(_,c)=>c.toUpperCase())]??p[label];
        return v==null||typeof v==='object'?'':'<span>'+label+'<strong>'+esc(v)+'</strong></span>';
      }).join('');
      return cells?'<h5>'+title+'</h5><div class="rt-data compact">'+cells+'</div>':'';
    }).join('');

    const dist=[5,4,3,2,1].map(n=>num(Array.isArray(p.dist)?p.dist[n-1]:p.dist?.[n]));
    const totalVotes=dist.reduce((a,b)=>a+(b||0),0);
    const distTones=['high','high','mid','low','bad'];
    const distHtml=(totalVotes>0&&dist.every(v=>v!=null&&v>=0))
      ?'<div class="rt-m-card"><div class="rt-m-sec-hd"><span>球迷评分分布</span><small>'+fmtInt(totalVotes)+' 票</small></div><div class="rt-m-dist">'
        +dist.map((v,j)=>{
          const pct=(100*v/totalVotes);
          return '<div class="rt-m-dist-row"><span class="st">'+(5-j)+'★</span><div class="bar"><i class="'+distTones[j]+'" style="width:'+pct.toFixed(1)+'%"></i></div><span class="pct">'+pct.toFixed(1)+'%</span><span class="cnt">'+fmtInt(v)+'</span></div>';
        }).join('')+'</div></div>':'';

    const canProfile=/^\d+$/.test(String(p.pid||''))&&!p.isCoach;
    const cCached=p.scoreId?commentCache.get(p.scoreId):null;
    const posInList=visibleOrder.indexOf(i);
    const canStep=visibleOrder.length>1&&posInList>=0;

    modalState={
      idx:i,
      leftTab:'stats',
      cmtTab:'hot',
      mediaFilter:'all',
      cmtSort:'down',
      replyView:null,
      comments:cCached?{...cCached,hot:rows(cCached.hot),latest:rows(cCached.latest)}:null,
      loadingMore:false
    };

    show('<section class="rt rt-modal rt-studio">'
      +'<header class="rt-m-topbar">'
        +'<div class="rt-m-match">'
          +(teamA.logo?'<img referrerpolicy="no-referrer" src="'+esc(teamA.logo)+'" alt="" onerror="this.hidden=true">':'')
          +'<span class="rt-m-mname">'+esc(teamA.name)+'</span>'
          +'<b class="rt-m-mscore">'+esc(scoreTxt)+'</b>'
          +'<span class="rt-m-mname">'+esc(teamB.name)+'</span>'
          +(teamB.logo?'<img referrerpolicy="no-referrer" src="'+esc(teamB.logo)+'" alt="" onerror="this.hidden=true">':'')
        +'</div>'
        +(canStep
          ?'<div class="rt-m-stepper">'
            +'<button type="button" onclick="Ratings.stepPlayer(-1)" title="上一位球员">‹</button>'
            +'<span>'+nameOf(p)+' <em>('+(posInList+1)+'/'+visibleOrder.length+')</em></span>'
            +'<button type="button" onclick="Ratings.stepPlayer(1)" title="下一位球员">›</button>'
          +'</div>'
          :'<div class="rt-m-stepper solo"><span>'+nameOf(p)+' · 懂球帝球评</span></div>')
        +'<div class="rt-m-topacts">'
          +'<button type="button" class="rt-m-act" onclick="Ratings.poster('+i+',event)" title="生成战犯/MVP海报">📸 海报</button>'
          +(p.scoreId?'<button type="button" class="rt-m-act" onclick="Ratings.refreshModalComments()" title="刷新最新评论">↻ 刷新</button>':'')
          +'<button type="button" class="rt-m-act close" onclick="$(\'#info\').close()">✕ 关闭</button>'
        +'</div>'
      +'</header>'
      +'<div class="rt-m-split">'
        +'<aside class="rt-m-left">'
          +'<div class="rt-m-hero">'
            +portraitHtml(p,'rt-m-ava')
            +'<div class="rt-m-id">'
              +'<div class="rt-m-name-row"><h3>'+nameOf(p)+'</h3></div>'
              +'<div class="rt-m-team">'+esc(teamName)+' · '+esc(roleLine(p))+'</div>'
              +eventsHtml(p)
            +'</div>'
            +'<div class="rt-m-scores">'
              +(tech>0?'<div class="rt-tech">技术分 <b>'+fmt(tech)+'</b></div>':'')
              +'<div class="rt-big-score '+scoreTone(heroVal)+'">'+fmt(heroVal)+'</div>'
              +'<div class="rt-votes">'+(p.votes>0?fmtInt(p.votes)+'人评分':(fan>0?'球迷评分':'官方评分'))+'</div>'
            +'</div>'
          +'</div>'
          +'<div class="rt-m-vote-strip">'
            +'<div class="rt-m-vote-l"><span class="rt-vote-lbl'+(savedV?' rated':'')+'" data-vote-lbl="'+i+'">'+(savedV?('我的评分 '+savedV*2+'.0'):'我的评分')+'</span><div class="rt-stars" data-vote="'+i+'" onmouseleave="Ratings.leaveStars(this)">'+starsHtml(p,i)+'</div></div>'
            +(canProfile?'<button type="button" class="rt-profile-btn" onclick="Ratings.openProfile(\''+esc(p.pid)+'\',\''+qEsc(rawNameOf(p))+'\',\''+esc(imgUrlOf(p))+'\',\''+qEsc(teamName)+'\')">完整档案 ↗</button>':'')
          +'</div>'
          +(summaries.length?'<div class="rt-m-highlights">'+summaries.map(s=>'<span>✦ '+esc(s)+'</span>').join('')+'</div>':'')
          +distHtml
          +(p.trend?.length?'<p class="rt-trend">评分走势　'+p.trend.map(t=>fmt(t?.score??t)).join(' → ')+'</p>':'')
          +((stats||!p.isCoach)?'<div class="rt-m-card rt-m-tabs-card">'
            +'<div class="rt-l-tabs">'
              +'<button type="button" class="rt-l-tab on" data-ltab="stats" onclick="Ratings.setLeftTab(\'stats\')">📊 本场技术数据</button>'
              +(!p.isCoach?'<button type="button" class="rt-l-tab" data-ltab="pitch" onclick="Ratings.setLeftTab(\'pitch\')">🔥 热力图 & 射门图</button>':'')
            +'</div>'
            +'<div class="rt-l-pane" data-lpane="stats">'+(stats||'<div class="rt-empty">暂无详细技术统计</div>')+'</div>'
            +(!p.isCoach?'<div class="rt-l-pane" data-lpane="pitch" hidden>'+(pending?'<small data-wait-fans>正在读取球迷评分…</small>':'')+'<div class="rt-pitch-stack"><div data-map="heat"></div><div data-map="person"></div></div></div>':'')
          +'</div>':'')
          +'<small class="rt-modal-foot">实时同步懂球帝官方数据 · 星级与点赞保存在本机</small>'
        +'</aside>'
        +'<main class="rt-m-right" id="rtModalRight"></main>'
      +'</div>'
    +'</section>');

    const dlg=document.querySelector('#info');
    if(dlg){
      dlg.addEventListener('close',()=>{stopAudio()},{once:true});
    }

    const modalRoot=document.querySelector('#message');
    if(modalRoot){
      const mBox=modalRoot.querySelector('[data-cutout-box]:not(.is-cutout)');
      if(mBox){
        const u=mBox.getAttribute('data-cutout-box');
        if(u)keyWhiteStudioImage(u).then(uri=>{
          if(uri&&mBox.isConnected){const im=mBox.querySelector('img');if(im)im.src=uri;mBox.classList.add('is-cutout')}
        });
      }
    }

    renderRightFeed();
    Promise.all([
      loadEmojiAtlas(),
      (p.scoreId&&!cCached)?fetchFanComments(p.scoreId):Promise.resolve(cCached)
    ]).then(([,data])=>{
      if(modalState.idx!==i)return;
      if(data){
        modalState.comments={...data,hot:rows(data.hot),latest:rows(data.latest)};
      }else if(!modalState.comments){
        modalState.comments={hot:[],latest:[],total:0};
      }
      renderRightFeed();
    });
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
    const sc=primaryScoreOf(p);
    const hi=dqdDetailData?.header||{};
    const teamLbl=hi['team_'+p.team+'_name']||(p.team==='A'?'主队':'客队');
    const cHit=p.scoreId?commentCache.get(p.scoreId):null;
    const barTxt=cHit?.top_comment||document.querySelector('[data-hot-txt="'+String(p.scoreId||'')+'"]')?.textContent||p.comments?.[0]?.content||'';
    const matchLbl=(hi.team_A_name&&hi.team_B_name)?(hi.team_A_name+' vs '+hi.team_B_name):(dqdDetailData?.title||'赛后评分');
    KymStudio.openRatingPoster(rawNameOf(p),sc>0?sc.toFixed(1):'—',teamLbl,imgUrlOf(p),barTxt,matchLbl);
  }

  return {
    fanList,teamKey,pitch,comments,read,cards,score,roster,hydrate,detail,refresh,
    hoverStar,leaveStars,vote,toggleLike,openProfile,poster,
    renderRichText,toggleAudio,stopAudio,toggleTranscript,openImage,zoomImg,
    toggleCommentLike,openReplies,backToComments,setReplySort,loadMoreReplies,
    setCommentTab,setCommentFilter,setCommentSort,loadMoreComments,
    setLeftTab,stepPlayer,refreshModalComments,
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

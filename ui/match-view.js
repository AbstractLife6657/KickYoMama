// Patch persistent areas in place. Parsed template images stay inert until inserted.
const MatchView=(()=>{
  const regions=new WeakMap();
  function sync(old,next){
    if(!old.isEqualNode(next)){
      if(old.nodeType!==next.nodeType||old.nodeName!==next.nodeName){old.replaceWith(next);return}
      if(old.nodeType!==1){old.nodeValue=next.nodeValue;return}
      if(old.matches('img')&&old.getAttribute('src')!==next.getAttribute('src')){old.replaceWith(next);return}
      for(const a of [...old.attributes]){
        if(!next.hasAttribute(a.name)&&!(old.matches('img')&&a.name==='style'))old.removeAttribute(a.name);
      }
      for(const a of next.attributes)if(old.getAttribute(a.name)!==a.value)old.setAttribute(a.name,a.value);
      const before=[...old.childNodes], after=[...next.childNodes];
      after.forEach((child,i)=>before[i]?sync(before[i],child):old.append(child));
      before.slice(after.length).forEach(n=>n.remove());
    }
  }
  function stage(root,key,head,body,wrap=false){
    let state=regions.get(root);
    if(!state||state.key!==key||!state.first||!root.contains(state.first)||state.end.parentNode!==state.host){
      root.innerHTML=wrap?'<div class="md-inner">'+head+'</div>':head;
      const host=wrap?root.firstElementChild:root;
      const end=host.appendChild(document.createComment('panel'));
      host.insertAdjacentHTML('beforeend',body);
      regions.set(root,{host,first:host.firstElementChild,end,key,head,body});
      return;
    }
    const {host,end}=state;
    if(state.head!==head){
      const t=document.createElement('template');
      t.innerHTML=head;
      const before=[];
      for(let n=host.firstChild;n&&n!==end;n=n.nextSibling)before.push(n);
      const after=[...t.content.childNodes];
      after.forEach((n,i)=>before[i]?sync(before[i],n):host.insertBefore(n,end));
      before.slice(after.length).forEach(n=>n.remove());
      state.first=host.firstElementChild;
      state.head=head;
    }
    if(state.body!==body){
      while(host.lastChild&&host.lastChild!==end)host.lastChild.remove();
      host.insertAdjacentHTML('beforeend',body);
      state.body=body;
    }
  }
  const list=v=>Array.isArray(v)?v:[];
  const id=v=>/^[1-9]\d{0,19}$/.test(String(v))?String(v):'';
  const value=(v,min,max)=>v!=null&&/^\d+(\.\d+)?$/.test(String(v).trim())&&+v>=min&&+v<=max?+v:null;
  const rating=v=>value(v,0.1,10);
  const goals=v=>Number.isInteger(value(v,0,99))?+v:null;
  function recent(d){
    const seen=new Set();
    const rows=list(d.recentMatches).filter(Boolean).map(m=>{
      const mid=id(m.matchId??m.match_id);
      const home=m.isHome==null?null:[true,1,'1','true'].includes(m.isHome);
      const a=m.homeName||m.team_A_name||'—',b=m.awayName||m.team_B_name||'—';
      const scoreA=m.homeScore??m.fs_A??(home==null?null:home?m.teamScore:m.opponentScore);
      const scoreB=m.awayScore??m.fs_B??(home==null?null:home?m.opponentScore:m.teamScore);
      return {...Ratings.read(m,null,mid),a,b,al:m.homeLogo||m.team_A_logo,bl:m.awayLogo||m.team_B_logo,mid,date:String(m.date||m.start_play||'').slice(0,10),league:m.competition?.name||m.competition||m.competition_name||'',
        side:home==null?'':home?'主':'客',opponent:m.opponentName||(home==null?a+' vs '+b:home?b:a),
        score:scoreA!=null&&scoreB!=null&&scoreA!==''&&scoreB!==''?scoreA+' : '+scoreB:'—',
        rate:rating(m.rating??m.rate??m.playerRating??m.playerScore??m.player_rate),
        goals:goals(m.goals??m.goal??m.playerGoals??m.goalCount??m.goal_num)};
    }).filter(m=>!m.mid||(!seen.has(m.mid)&&seen.add(m.mid)));
    if(rows.every(m=>/^\d{4}-\d\d-\d\d$/.test(m.date)))rows.sort((a,b)=>b.date.localeCompare(a.date));
    return rows;
  }
  function fromMatch(pid,ln,ov){
    const same=p=>Ratings.teamKey(id(p?.person_id??p?.player_id))===Ratings.teamKey(id(pid))&&!!id(pid);
    const squads=[ln?.persons?.team_A,ln?.persons?.team_B];
    const player=squads.flatMap(s=>[...list(s?.lineups),...list(s?.sub)]).find(same);
    const tab=1+squads.findIndex(s=>[...list(s?.lineups),...list(s?.sub)].some(same));
    const best=[ov?.highscorepersons?.team_A_person,ov?.highscorepersons?.team_B_person].find(same);
    const rate=rating(player?.rate??player?.rating)??rating(best?.rate);
    const parsed=Ratings.read(player||{},ov);
    const unused=ln?.match_status==='Played'&&squads.some(s=>list(s?.sub).some(same))&&
      !rate&&!list(player?.events).length&&!list(player?.statistics?.keys).length&&parsed.mins==null;
    let count=goals(parsed.goals);
    const events=Object.values(ov?.events||{}).flatMap(e=>[...list(e?.teamAEvents),...list(e?.teamBEvents)]);
    const strikes=events.filter(e=>e?.code==='G'||e?.code==='PG');
    const own=strikes.filter(same);
    if(own.length)count=Math.max(own.length,count??0);
    else if(count==null&&events.length&&strikes.every(e=>id(e.person_id??e.player_id))&&
      (rate!=null||squads.some(s=>list(s?.lineups).some(same))||events.some(e=>same(e)&&e.code==='SI')))count=0;
    return {...parsed,tab,unused,rate,goals:count};
  }
  const cache=new Map(),pending=new Map();
  function enrich(pid,m){
    const key=pid+':'+m.mid,hit=cache.get(key);
    if(hit&&hit.until>Date.now())return Promise.resolve(hit.stats);
    if(pending.has(key))return pending.get(key);
    const job=(async()=>{
      const match=dqdDetailCache.get('match:'+m.mid);
      const prev=match&&Date.now()-match.ts<120000?match.data:null;
      const request=method=>invoke(method,{id:m.mid}).catch(()=>null);
      const ln=prev?.lineup||await request('dqd_match_lineup');
      const first=fromMatch(pid,ln,null);
      const missing=(m.goals??first.goals)==null||(m.rate??first.rate)==null;
      const ov=prev?.overview||(!first.unused&&missing?await request('dqd_match_overview'):null);
      const stats=fromMatch(pid,ln,ov);
      if(stats.tab){
        const fans=await Ratings.fanList(m.mid,stats.tab).catch(()=>null);
        stats.fan=fans?.get(Ratings.teamKey(pid))?.fan??null;
      }
      if(ln||ov)lruSet(cache,key,{stats,until:Date.now()+(stats.rate!=null&&stats.goals!=null&&stats.fan!=null?900000:60000)},128);
      return stats;
    })().finally(()=>pending.delete(key));
    pending.set(key,job);return job;
  }
  function cells(m){
    return [m.unused?'替补无记录':m.mins!=null?esc(m.mins)+'′':'—',esc(m.goals??'—'),esc(m.ast??'—'),Ratings.cards(m),Ratings.score(m.rate),Ratings.score(m.fan)].map((v,i)=>'<td class="'+(['','c-goal','','','recent-rate','fan-rate'][i])+'">'+v+'</td>').join('');
  }
  function table(d,limit=Infinity){
    const rows=recent(d).slice(0,limit);
    const badge=(url,name)=>url?'<img title="'+esc(name)+'" src="'+esc(url)+'" onerror="this.hidden=true">':'';
    if(!rows.length)return '<div class="muted recent-empty">暂无近期比赛记录</div>';
    return '<div class="recent-wrap"><table class="pl-career-table recent-table"><thead><tr><th>比赛信息</th><th>对阵 · 主客比分</th><th>时间</th><th>进球</th><th>助攻</th><th>得牌</th><th>技术评分</th><th>球迷评分</th></tr></thead><tbody>'+
      rows.map((m,i)=>'<tr data-recent="'+i+'"><td>'+esc(m.date)+'<small>'+esc(m.league)+'</small></td><td><button '+(m.mid?'onclick="openDqdDetail(\'match\',\''+m.mid+'\')"':'disabled')+'>'+badge(m.al,m.a)+'<b>'+esc(m.score)+'</b>'+badge(m.bl,m.b)+'</button><small>'+esc(m.side+' '+m.opponent)+'</small></td>'+cells(m)+'</tr>').join('')+'</tbody></table></div>';
  }
  async function hydrate(root,d){
    const rows=recent(d),nodes=[...root.querySelectorAll('tr[data-recent]')];
    const active=tr=>tr.isConnected&&dqdDetailData===d&&dqdTab==='detail'&&root===document.querySelector(appMode==='hub'?'#playerStage':'#wsBody');
    async function worker(){
      while(nodes.length){
        const tr=nodes.shift(),m=rows[+tr.dataset.recent];
        if(!active(tr))return;
        if(!m?.mid||!id(d.base?.person_id||d.id)||(m.goals!=null&&m.rate!=null&&m.mins!=null&&m.fan!=null))continue;
        const a=tr.querySelector('.recent-rate'),b=tr.querySelector('.c-goal');
        if(m.rate==null)a.textContent='…';
        if(m.goals==null)b.textContent='…';
        const stats=await enrich(String(d.base?.person_id||d.id),m).catch(()=>({}));
        if(!active(tr))return;
        for(const k of ['unused','rate','goals','ast','mins','yc','rc','fan'])m[k]??=stats[k];
        while(tr.children.length>2)tr.lastElementChild.remove();tr.insertAdjacentHTML('beforeend',cells(m));
      }
    }
    await Promise.all([worker(),worker()]);
  }

  function clips(ov){
    const c=ov?.gifCollection;
    const items=Array.isArray(c)?c:c?.list||c?.data||Object.values(c||{});
    return list(items).flat().filter(Boolean).map(x=>typeof x==='string'?{url:x}:x);
  }
  function sources(g){
    if(!g)return [];
    const found=new Map();
    function add(raw,video=false,preview=false){
      if(Array.isArray(raw)){raw.forEach(x=>add(x,video,preview));return}
      if(raw&&typeof raw==='object'){add(raw.url||raw.src||raw.play_url,video,preview);return}
      if(typeof raw!=='string'||! /^(https?:)?\/\//i.test(raw))return;
      let url;try{url=new URL(raw,'https://www.dongqiudi.com/')}catch{return}
      if(url.username||url.password)return;
      const path=url.pathname;
      const movie=video||/\.(mp4|webm|m4v|mov|m3u8)(?:$|[!@])/i.test(path);
      if(!movie&&/\.(?:jpe?g|png|html?)$/i.test(path)&&!path.includes('.gif'))return;
      const clean=url.href;
      if(!movie&&/\.(gif|webp)/i.test(path)){
        const origin=clean.replace(/(\.(?:gif|webp))[!@].*$/i,'$1').replace(/\?(?:imageView2|imageMogr2|x-oss-process=image|imageView)\/.*$/i,'');
        if(origin!==clean)found.set(origin,{url:origin,video:false});
      }
      if(!preview||movie||/\.(gif|webp)/i.test(path))found.set(clean,{url:clean,video:movie});
    }
    // The cropped thumbnail is a single frame even when its filename ends in .gif.
    if(/^\/fastdfs\d+\/[\w./-]+\.(gif|webp|mp4)$/i.test(g.litpic||'')){
      try{add(new URL(g.litpic,new URL(g.thumb).origin).href)}catch{}
    }
    for(const k of ['video_url','videoUrl','mp4','mp4_url','mp4Url','video_link','play_url','playUrl','video','video_src'])add(g[k],true);
    for(const k of ['gif_url','gif_src','source','gifUrl','gif','original_url','original','origin','src','image_url','image','pic','img','url','link','content','path'])add(g[k]);
    for(const [k,v] of Object.entries(g))if(/gif|video|original|media|play|resource|file_url/i.test(k))add(v,/video|mp4/i.test(k));
    if(typeof g.thumb==='string'&&!g.thumb.includes('/crop/'))add(g.thumb.replace(/(\.gif)(?:[!@?]|\.jpg|\.png).*$/i,'$1'));
    if(!g.thumb?.includes?.('/crop/'))add(g.thumb,false,true);
    return [...found.values()].sort((a,b)=>Number(!/\.(gif|mp4|webm)(\W|$)/i.test(a.url))-Number(!/\.(gif|mp4|webm)(\W|$)/i.test(b.url)));
  }
  function cards(g,idx){
    if(!g)return "";
    const src=sources(g)[0];
    const poster=g.thumb||(!src?.video&&src?.url);
    return '<button class="gif-card" onclick="openGifModal('+idx+')">'+
      (poster?'<img loading="lazy" src="'+esc(poster)+'" referrerpolicy="no-referrer" onerror="this.hidden=true">':'')+
      '<div class="gc-t"><span>'+(src?'▶ 播放':'仅预览')+'</span>'+esc(g.title||'比赛片段')+'</div></button>';
  }
  let dispose=()=>{};
  function play(g){
    dispose();
    const queue=sources(g).flatMap(s=>[...(typeof invoke==='function'?[{...s,native:true}]:[]),s]);
    show('<div class="replay-box"><b>'+esc(g.title||'比赛片段')+'</b><div class="replay-screen"></div><div class="replay-status" role="status"></div></div>');
    const dialog=$('#info'),screen=dialog.querySelector('.replay-screen'),status=dialog.querySelector('.replay-status');
    let media,timer,index=0;
    function clear(){
      clearTimeout(timer);
      if(!media)return;
      media.onerror=media.onload=media.onloadeddata=null;
      if(media.tagName==='VIDEO'){media.pause();media.removeAttribute('src');media.load()}
      media.remove();media=null;
    }
    function stop(){seq++;clear();dialog.removeEventListener('close',stop);observer.disconnect();dispose=()=>{}}
    const observer=new MutationObserver(()=>{if(!screen.isConnected)stop()});
    observer.observe($('#message'),{childList:true});
    dispose=stop;
    dialog.addEventListener('close',stop);
    let seq=0;
    async function next(){
      const token=++seq;
      clear();
      if(!screen.isConnected)return;
      const source=queue[index++];
      if(!source){
        if(g.thumb){media=document.createElement('img');media.referrerPolicy='no-referrer';media.src=g.thumb;media.alt='比赛预览';screen.replaceChildren(media)}
        status.textContent=queue.length?'片段暂时无法播放。':'数据源未提供可播放片段。';
        if(queue.length){
          const retry=document.createElement('button');retry.textContent='重新加载';retry.className='btn-ghost';
          retry.onclick=()=>{index=0;next()};status.append(retry);
        }
        return;
      }
      status.textContent='正在加载比赛片段…';
      if(source.native){
        try{
          source.url=await invoke('dqd_replay',{url:source.url.replace(/^http:/,'https:')});
          if(token!==seq)return;
          source.video=source.url.startsWith('data:video');
          if(!source.video&&window.ImageDecoder){
            const blob=await (await fetch(source.url)).blob();
            const decoder=new ImageDecoder({data:blob.stream(),type:blob.type});
            await decoder.tracks.ready;await decoder.completed;
            const animated=decoder.tracks.selectedTrack?.frameCount>1;decoder.close();
            if(token!==seq)return;
            if(!animated){index++;return next()}
          }
        }catch{if(token===seq)return next();return}
      }
      const item=media=document.createElement(source.video?'video':'img');
      if(source.video){item.controls=true;item.loop=true;item.muted=true;item.autoplay=true;item.playsInline=true}
      else {item.referrerPolicy='no-referrer';item.alt=g.title||'动图'}
      const ready=()=>{
        if(item!==media)return;
        clearTimeout(timer);status.textContent='';
        if(index<queue.length){
          const alt=document.createElement('button');alt.className='btn-ghost';alt.textContent='切换片源';alt.onclick=next;status.append(alt);
        }
      };
      item.onerror=()=>{if(item===media)next()};
      item[source.video?'onloadeddata':'onload']=ready;
      timer=setTimeout(next,15000);
      screen.replaceChildren(item);item.src=source.url;
    }
    next();
  }
  return {clips,stage,table,hydrate,play,cards};
})();


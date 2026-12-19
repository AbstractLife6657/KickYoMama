// Followed clubs are independent of league filters and of single-match reminders.
const ClubDays=(()=>{
  const cache=new Map(), colors=['#65e1b4','#90bdff','#efbc79','#c0a6ff','#fc9393','#73daef'];
  let only=localStorage.kymClubOnly==='1', selected='', filter='', dialog, pending=false, target='';
  const teams=()=>[...hubFavTeams.values()].map((t,i)=>({...t,id:normDqdTeamId(t.id),color:colors[i%colors.length]}));
  const alias={'巴萨':'巴塞罗那','皇马':'皇家马德里','曼联':'曼彻斯特联','曼城':'曼彻斯特城','热刺':'托特纳姆热刺','拜仁':'拜仁慕尼黑','巴黎':'巴黎圣日耳曼','国米':'国际米兰','马竞':'马德里竞技'};
  function canon(n){n=String(n||'').trim();return alias[n]||n}
  function matches(m,t){
    return ['A','B'].some(k=>{
      const id=normDqdTeamId(m['team_'+k+'_id']);
      return id&&id!=='0'?id===t.id:canon(m['team_'+k+'_name'])===canon(t.name);
    }) || m.clubIds?.includes(t.id);
  }
  const mine=m=>teams().some(t=>matches(m,t));
  function fromClub(row,t){
    let start=String(row.startTime||row.start_play||'').trim().replace(/\//g,'-');
    if(!/^\d{4}-\d\d-\d\d/.test(start))return null;
    if(/[+-]\d\d:?\d\d$/.test(start)&&Number.isFinite(Date.parse(start)))start=new Date(start).toISOString();
    const m={match_id:String(row.id||row.match_id||''),start_play:start,competition_name:row.competition||row.competition_name||'',
      team_A_name:row.home||row.team_A_name,team_B_name:row.away||row.team_B_name,
      team_A_logo:row.homeLogo||row.team_A_logo,team_B_logo:row.awayLogo||row.team_B_logo,
      team_A_id:row.homeId||row.homeTeamId||row.team_A_id,team_B_id:row.awayId||row.awayTeamId||row.team_B_id,
      fs_A:row.homeScore??row.fs_A,fs_B:row.awayScore??row.fs_B,status:row.status,minute:row.minute,clubIds:[t.id]};
    if(!/^\d+$/.test(m.match_id)||!isFootballMatch(m))return null;
    for(const k of ['A','B'])if(canon(m['team_'+k+'_name'])===canon(t.name))m['team_'+k+'_id']=t.id;
    return m;
  }
  function all(){
    const byId=new Map();
    for(const t of teams())for(const m of cache.get(t.id)?.rows||[]){
      const prev=byId.get(m.match_id);
      byId.set(m.match_id,prev?{...prev,team_A_id:prev.team_A_id||m.team_A_id,team_B_id:prev.team_B_id||m.team_B_id,clubIds:[...prev.clubIds,t.id]}:m);
    }
    const seen=new Set();
    const list=(dqdMatchesData?.list||[]).filter(isFootballMatch).filter(m=>{
      const id=String(m.match_id||'');
      if(!id)return true;
      if(seen.has(id))return false;
      seen.add(id);return true;
    }).map(m=>{
      const id=String(m.match_id), extra=byId.get(id);
      if(!extra)return m;
      byId.delete(id);
      return {...extra,...m,start_play:m.start_play||(m.date_utc?'':extra.start_play),clubIds:extra.clubIds};
    });
    return list.concat([...byId.values()]);
  }
  function dayList(){
    return all().filter(m=>toBeijingPlay(m).iso===dqdDate);
  }
  function week(){
    const days=getLoadedDates();
    const lo=days[0]||dqdDate,hi=days.at(-1)||dqdDate;
    return all().filter(m=>{const d=toBeijingPlay(m).iso;return d===dqdDate||(d>=lo&&d<=hi)});
  }
  function sync(force=false){
    if(pending)return;
    const todo=teams().filter(t=>force||!(cache.get(t.id)?.next>Date.now()));
    if(!todo.length)return;
    pending=true;
    async function worker(){
      while(todo.length){
        const t=todo.shift();
        try{
          const {html}=await invoke('dqd_detail',{kind:'team',id:t.id});
          const data=parseDqdHtml('team',html,t);
          const rows=(data.schedule||[]).map(r=>fromClub(r,t)).filter(Boolean);
          if(!rows.length)throw Error('no schedule');
          cache.set(t.id,{rows,next:Date.now()+600000});
        }catch{
          cache.set(t.id,{rows:cache.get(t.id)?.rows||[],error:true,next:Date.now()+60000});
        }
      }
    }
    Promise.all([worker(),worker(),worker()]).finally(()=>{
      pending=false;
      sync();
      if(dialog?.open)paint();
      if(appMode!=='hub'||dqdBusy)return;
      if(dqdTab==='home')renderMatchCenterStage(true);
      if(dqdTab==='matches')renderScheduleStage();
    });
  }
  function mode(value){
    only=value;
    localStorage.kymClubOnly=value?'1':'0';
    mcLeagueFilter='';mcLgMenuOpen=false;mcIndex=0;target='';
  }
  function toggle(){
    if(!hubFavTeams.size){open();return}
    mode(!only);
    renderMatchCenterStage();
    if(only&&!getMcList().length)open();
  }
  function jump(date,id=''){
    dialog.close();
    if(dqdTab==='home'){mode(!!id);mcOnlyMarquee=false;target=id}
    if(dqdTab==='matches'){schLeagueFilter='';dqdMatchFilter='all';schSelectedId=id}
    loadDqdMatches(date);
  }
  function focus(list){
    if(!target)return;
    const index=list.findIndex(m=>String(m.match_id)===target);
    if(index>=0)mcIndex=index;
    target='';
  }
  function open(){
    if(!dialog){
      dialog=document.createElement('dialog');dialog.id='clubMonth';
      dialog.setAttribute('aria-label','主队赛历');
      document.body.append(dialog);
      dialog.addEventListener('click',e=>{
        if(e.target===dialog){dialog.close();return}
        const b=e.target.closest('button');if(!b)return;
        const a=b.dataset;
        if(a.close!==undefined)return dialog.close();
        if(a.add!==undefined){dialog.close();document.querySelector('#hubNavDir')?.click();return}
        if(a.go!==undefined)return jump(a.go,a.id);
        if(a.retry!==undefined)sync(true);
        if(a.club!==undefined)filter=a.club;
        if(a.date)selected=a.date;
        if(a.step){
          const d=new Date(selected.slice(0,7)+'-01T00:00:00Z');
          d.setUTCMonth(d.getUTCMonth()+Number(a.step));
          selected=d.toISOString().slice(0,10);
        }
        paint();
      });
      dialog.addEventListener('keydown',e=>{
        const offset={ArrowLeft:-1,ArrowRight:1,ArrowUp:-7,ArrowDown:7}[e.key];
        if(offset&&e.target.closest('.cd-cell')){
          e.preventDefault();e.stopPropagation();selected=shiftDate(selected,offset);paint();
          dialog.querySelector('.cd-picked')?.focus();
        }
      });
    }
    selected=dqdDate||todayStr();filter='';sync();paint();dialog.showModal();
  }
  const crest=t=>`<i style="--club:${t.color}">${esc(t.name.slice(0,1))}${t.img?`<img alt="" src="${esc(t.img)}" onerror="this.remove()">`:''}</i>`;
  function paint(){
    const month=selected.slice(0,7),first=month+'-01',start=shiftDate(first,-((new Date(first).getUTCDay()+6)%7));
    const ts=teams(),active=ts.filter(t=>!filter||t.id===filter);
    const rows=all().filter(m=>active.some(t=>matches(m,t))).map(m=>({...toBeijingPlay(m),m})).sort((a,b)=>a.full.localeCompare(b.full));
    const monthRows=rows.filter(r=>r.iso.startsWith(month)),today=todayStr();
    const day=rows.filter(r=>r.iso===selected);
    const next=rows.filter(r=>r.iso>selected&&r.m.status!=='Played').slice(0,3);
    const failed=ts.filter(t=>cache.get(t.id)?.error);
    const cells=Array.from({length:42},(_,i)=>{
      const iso=shiftDate(start,i),games=rows.filter(r=>r.iso===iso);
      const clubs=active.filter(t=>games.some(r=>matches(r.m,t)));
      const label=games.map(r=>r.hm+' '+r.m.team_A_name+' vs '+r.m.team_B_name+' · '+r.m.competition_name).join('\n');
      return `<button data-date="${iso}" title="${esc(label||iso)}" aria-label="${esc(iso+' '+label)}" class="cd-cell ${!iso.startsWith(month)?'cd-dim':''} ${iso===selected?'cd-picked':''} ${games.length?'cd-game':''}"><b>${+iso.slice(-2)}</b>${iso===today?'<small>今</small>':''}<div>${clubs.slice(0,3).map(crest).join('')}${clubs.length>3?'+'+(clubs.length-3):''}</div></button>`;
    }).join('');
    const card=({m,iso,hm})=>`<button class="cd-fixture" data-go="${iso}" data-id="${esc(String(m.match_id))}"><small>${iso.slice(5).replace('-','/')}　${hm||'时间待定'}　·　${esc(m.competition_name)}</small>${['A','B'].map(k=>`<span>${m['team_'+k+'_logo']?`<img src="${esc(m['team_'+k+'_logo'])}" alt="" onerror="this.remove()">`:''}${esc(m['team_'+k+'_name'])}<b>${m.status==='Played'||m.status==='Playing'?esc(String(m['fs_'+k]??'–')):(k==='A'?'主':'客')}</b></span>`).join('')}</button>`;
    const scroll=dialog.querySelector('.cd-clubs')?.scrollLeft||0;
    dialog.innerHTML=`<section><div class="cd-header"><strong>主队赛历</strong><span>北京时间 · 全赛事</span><button data-close aria-label="关闭">×</button></div>
    <nav class="cd-clubs"><button data-club="" class="${filter?'':'current'}">全部主队 · ${ts.length}</button>${ts.map(t=>`<button data-club="${esc(t.id)}" class="${filter===t.id?'current':''}">${crest(t)}${esc(t.name)}</button>`).join('')}<button data-add>＋ 关注球队</button></nav>
    <main><article><div class="cd-tools"><strong>${month.slice(0,4)} 年 ${+month.slice(5)} 月</strong><span>主队 ${monthRows.length} 场</span><button data-step="-1" aria-label="上个月">‹</button><button data-date="${today}">今天</button><button data-step="1" aria-label="下个月">›</button></div>
    <div class="cd-grid">${[...'一二三四五六日'].map(n=>'<span>周'+n+'</span>').join('')}${cells}</div></article>
    <aside><strong>${formatCnDateWeekday(selected)}</strong>
    ${!ts.length?'<p>在球队档案点「关注球队」，联赛、杯赛和欧战就会一起标在这里。</p><button data-add>去选主队 →</button>':day.length?day.map(card).join(''):`<p>${pending?'正在同步球队赛程…':'当前赛程中没有这天的主队比赛'}</p>`}
    ${next.length&&!day.length?'<h4>接下来</h4>'+next.map(card).join(''):''}
    </aside></main><footer><span>${pending?'正在同步…':failed.length?esc(failed.map(t=>t.name).join('、'))+' 同步失败': '队徽标记比赛日 · 点击对阵定位比赛'}</span>${!pending&&ts.length?'<button data-retry>刷新</button>':''}<button class="cd-apply" data-go="${selected}">查看当日全部 →</button></footer></section>`;
    dialog.querySelector('.cd-clubs').scrollLeft=scroll;
  }
  return {open,sync,mode,toggle,mine,focus,dayList,week,all,active:()=>only&&hubFavTeams.size>0,loading:()=>pending};
})();
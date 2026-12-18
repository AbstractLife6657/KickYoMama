/* SevenMotion · Full-Screen Module-Colored SVG Transition & Launch Intro Engine (踢你妈 KYM × 赌你妈 BYM) */
(function(root){
'use strict';
const ink='#101321',paper='#fffefa',kit='#28395c',green='#66f4ad',red='#ff3b2e',aqua='#54edff';
const CLUBS=[
  'realmadrid','barcelona','mancity','arsenal','liverpool','bayern','inter','psg',
  'manutd','chelsea','milan','juventus','dortmund','atletico','tottenham','napoli'
];
const cut=x=>Math.min(1,Math.max(0,x)), smooth=x=>(x=cut(x),x*x*(3-2*x)), ramp=(t,a,b)=>smooth((t-a)/(b-a)), n=x=>Math.round(x*100)/100;
let out='';
function path(d,c=ink,b='none',w=0){out+='<path d="'+d+'" fill="'+c+'" stroke="'+b+'" stroke-width="'+w+'"/>'}
function line(d,w=10,c=ink){path(d,'none',c,w)}
function oval(x,y,a,b,c=ink,s='none',w=0){out+='<ellipse cx="'+n(x)+'" cy="'+n(y)+'" rx="'+n(a)+'" ry="'+n(b)+'" fill="'+c+'" stroke="'+s+'" stroke-width="'+w+'"/>'}
function group(x,y,r=0,z=1,h=z){out+='<g transform="translate('+n(x)+' '+n(y)+') rotate('+n(r)+') scale('+n(z)+' '+n(h)+')">'}
function end(){out+='</g>'}
function pose(t,k){let i=1;while(i<k.length-1&&t>k[i][0])i++;let a=k[i-1],b=k[i],p=ramp(t,a[0],b[0]);return a.slice(1).map((v,j)=>n(v+(b[j+1]-v)*p))}
function ball(x,y,r){
  group(x,y,0,r/50);oval(0,0,48,48,paper,ink,7);
  for(let i=0;i<5;i++){group(0,0,72*i);line('M0 -16L0 -42',3.6);path('M-19 -44L0 -33L19 -44Q0 -53 -19 -44');end()}
  path('M0 -21L20 -6L12 17L-12 17L-20 -6Z');end()
}
function body(x,y,r,z=1){
  group(x,y,r,1,z);
  path('M-45 -30Q-51 10 -29 20Q-3 31 32 17L46 -17Z','#1b2339',ink,9);
  path('M-44 -12L-42 -84L-55 -73L-80 -98L-49 -134L-20 -142L29 -139L55 -128L76 -99L49 -79L40 -88L43 -17Q-6 -30 -44 -12Z',kit,ink,9);
  path('M-15 -84L19 -84L19 -74L0 -38L-14 -38L5 -73L-15 -73Z',paper);end()
}
function face(x,y,r,f,sh=1,size=1){
  group(x,y,r,size/sh,sh*size);oval(0,0,82,81,paper,ink,9);
  if(f==='cry'){
    line('M-42 -41Q-22 -41 -14 -57 M7 -57Q17 -43 37 -43',7);
    line('M-51 -14L-18 -8L-48 4 M51 -14L19 -8L49 4',9);
    path('M-37 43 C-42 20 -17 9 -2 18 Q5 20 13 17 C34 11 50 52 30 50 Q-1 36 -22 49 Q-34 56 -37 43Z','#3c1d33',ink,7);
    path('M-25 44Q-1 24 25 43Q2 35 -25 44','#ff7880');line('M-9 59Q1 52 13 59',5)
  }else if(f==='squish'){
    line('M-21 -11L2 0L-25 8 M54 -13L35 -3L55 6 M2 37L40 33',8)
  }else{
    const wow=f==='oops',sad=f==='sad';
    if(wow)line('M-25 -33Q-19 -53 2 -48 M31 -48Q44 -57 54 -41',6);
    else if(sad)line('M-26 -22Q-11 -20 1 -38M32 -39Q44 -24 57 -27',6);
    else line('M-28 -28L1 -20M35 -21L56 -34',7);
    oval(-1,1,7,8);oval(44,-2,7,8);
    if(wow)oval(27,30,9,16,ink);
    else if(sad)line('M-2 39Q17 22 39 35',7);
    else line('M-3 26Q19 39 40 17',7)
  }
  end()
}
function kick(t){
  const k=[
    [0,175,222,203,105,230,273,256,341,115,262,69,325,63,175,294,172],
    [.15,202,232,246,101,256,270,303,341,125,250,76,220,80,143,313,205],
    [.29,252,211,269,104,304,267,346,341,199,276,116,261,113,183,375,143],
    [.39,292,221,268,101,338,283,369,341,363,253,300,316,151,158,352,94],
    [.49,306,248,229,104,386,285,446,337,394,227,478,208,135,214,336,52],
    [.59,283,293,170,151,383,273,454,341,368,212,428,119,74,309,309,78],
    [.655,261,334,141,204,359,266,416,341,345,263,424,178,57,347,279,152],
    [.727,257,310,139,160,357,252,414,341,344,213,424,130,54,345,276,117],
    [.805,258,332,147,183,358,268,413,341,343,246,423,168,54,346,275,135],
    [.89,258,330,150,176,358,264,413,341,343,235,423,151,54,346,275,135],
    [1,258,330,151,179,358,264,413,341,343,239,423,154,54,346,275,135]];
  let [a,b,x,y,c,d,e,f,g,h,i,j,l,m,u,v]=pose(t,k),rot=Math.atan2(x-a,b-y)*180/Math.PI;
  let s=ramp(t,.36,.59),hit=Math.max(0,1-Math.abs(t-.655)/.06);
  oval(248,355,122,7,'#32c383');oval(532,355,54,6,'#32c383');
  ball(532,303,51);
  line('M'+a+' '+b+'L'+c+' '+d+'L'+e+' '+f,14);oval(e+6,f,25,13);
  line('M'+a+' '+b+'Q'+g+' '+h+' '+i+' '+j,16);
  group(i,j,-12-68*s);oval(4,0,24,14);end();
  const sx=a+(x-a)*.7,sy=b+(y-b)*.7;
  line('M'+n(sx+30)+' '+n(sy)+'L'+u+' '+v,12);oval(u,v,10,10);
  line('M'+n(a+(x-a)*.52-43)+' '+n(b+(y-b)*.59+14*s)+'Q'+n(l+12)+' '+n((sy+m)/2-8)+' '+l+' '+m,13);
  line('M'+n(l-18)+' '+n(m+4)+'Q'+l+' '+n(m-5)+' '+n(l+15)+' '+n(m+3)+' M'+l+' '+m+'l-10 9',7);
  body(a,b,rot,Math.hypot(x-a,b-y)/182);
  face(x,y,t<.42?0:-7,t<.405?'smug':hit>.48?'squish':'oops',1-hit*.15,.84+.16*s);
  if(t>.415&&t<.68){group(464,181,(.53-t)*235,.66);line('M-7 86Q36 36 3 -23M22 79Q38 57 35 37',6);end()}
  if(t>.62&&t<.778){group(182,338,0,Math.sin((t-.62)/.158*Math.PI));line('M-4 -20L-31 -50M-12 -7L-53 -17M-13 8L-43 12',8);end()}
  if(t>.73){group(x+69,y-77,-8,ramp(t,.73,.82));path('M0 -2Q5 -48 25 -32Q40 -20 0 -2ZM28 14Q53 -13 63 5Q70 21 28 14Z',paper,ink,6);end();line('M465 135Q492 141 497 166 M459 156Q474 159 479 175',5)}
}
function slip(x,y,r,cross){
  group(x,y,r);
  path('M-49 -68H49V69L34 61L19 69L4 61L-11 69L-26 61L-39 69L-49 63Z',paper,ink,8);
  line('M-28 28H27 M-28 43H9',6);
  if(cross>0){group(0,-18,0,cross);line('M-23 -23L23 23M23 -23L-23 23',16,'#f52a29');end()}
  else line('M-27 -33H29 M-27 -15H16 M-27 3H22',5,'#7e8a9e');
  end()
}
function loss(t){
  const [x0,y0,px,py,r]=pose(t,[[0,232,117,433,183,-9],[.2,257,124,424,161,-6],[.30,216,106,487,139,23],[.435,234,125,460,146,11],[.54,266,161,471,183,15],[.65,258,146,461,165,9],[1,264,158,468,174,13]]);
  let sob=ramp(t,.42,.54),x=x0+sob*3*Math.sin(t*57),y=y0+sob*4*Math.cos(t*50),flow=ramp(t,.48,.68),pool=ramp(t,.64,.93);
  oval(268,357,167,8,'#d52327');
  if(pool>0){group(285,357,0,pool,1);oval(0,0,187,17,aqua);oval(-25,4,88,3,'#c1fcff');end()}
  path('M480 339L491 309L519 304L542 287L565 307L590 304L600 333L577 345L543 341L519 353Z',paper,ink,7);
  line('M502 329L524 313L538 328L556 317L573 325',5);
  line('M213 322L330 254Q343 247 346 272L373 344',24);oval(381,343,32,13);
  line('M237 241Q340 291 '+n(px-39)+' '+n(py+44),14);
  body(192,330,Math.atan2(x-192,330-y)*180/Math.PI,1.02);
  path('M165 333Q185 309 207 308L266 246Q300 217 314 254L329 288L282 303L239 348L187 348Z','#30303e',ink,9);
  line('M307 273L322 342',15);oval(328,343,29,13);
  slip(px,py,r,t<.21?0:ramp(t,.21,.29)+.22*Math.max(0,1-Math.abs(.31-t)/.055));
  oval(px-39,py+44,16,15,paper,ink,7);
  if(t>.225&&t<.41){group(px,py,r,ramp(t,.225,.285)*(1-ramp(t,.34,.41)));line('M-25 -92L-38 -114M0 -95V-126 M26 -92L45 -113',7,paper);end()}
  face(x,y,0,t<.21?'smug':t<.37?'oops':t<.47?'sad':'cry');
  if(flow>0){
    for(const side of [-1,1]){
      const ax=x+side*36,ay=y-3,bx=ax+side*flow*56,by=ay+(355-ay)*flow;
      line('M'+n(ax)+' '+n(ay)+'Q'+n(ax+side*36*flow)+' '+n(ay+42*flow)+' '+n(bx)+' '+n(by),19*flow+3,aqua);
      if(flow>.98){group(bx,by,0,1,.8+Math.sin(t*68+side)*.22);path('M-24 2Q-53 -21 -19 -11Q-37 -53 0 -19Q27 -58 18 -12Q58 -32 29 3Z',aqua);end()}
    }
  }
  const arm='M'+n(140+(x-215)*.63)+' '+n(226+(y-100)*.14)+'Q119 323 198 301L281 280';line(arm,27);line(arm,13,paper);
}
function frame(t,mode='both',transparentBg=false){
  t=cut(t);out='';const both=mode==='both',kickTime=both?cut(t/.456):t,lossTime=both?cut((t-.476)/.524):t;
  const draw=(isK,p)=>{if(!transparentBg)path('M0 0H640V400H0Z',isK?green:red);(isK?kick:loss)(p)};
  if(!both)draw(mode==='kick',t);
  else if(t<.449)draw(true,kickTime);
  else if(t>.526)draw(false,lossTime);
  else{
    const u=ramp(t,.449,.526)*1760;
    if(u<880)draw(true,1);else draw(false,lossTime);
    if(!transparentBg){
      const left=u-989;path('M'+n(left)+' 0h990l-114 400h-990Z',ink);
      path('M'+n(left+928)+' 0h20l-114 400h-20Z',paper);
    }
  }
  return out;
}
function svg(t,mode,transparentBg=false){
  return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 400" stroke-linecap="round" stroke-linejoin="round" width="640" height="400">'+frame(t,mode,transparentBg)+'</svg>';
}

// Build scrolling diagonal marquee wall of 16 European Giant Football Club Crests
function buildCrestWallHtml(rows=4){
  let html='<div class="crest-wall" aria-hidden="true">';
  for(let r=0;r<rows;r++){
    let offset=(r*4)%CLUBS.length;
    let ordered=[...CLUBS.slice(offset),...CLUBS.slice(0,offset)];
    let imgs=ordered.concat(ordered).map(k=>'<span class="cw-chip"><img src="assets/clubs/'+k+'.png" alt=""></span>').join('');
    html+='<div class="cw-row '+(r%2===0?'dir-l':'dir-r')+'">'+imgs+'</div>';
  }
  return html+'</div>';
}

// Tactical Football Pitch Backdrop Markings SVG
const PITCH_MARKINGS_SVG='<svg class="pitch-lines-bg" viewBox="0 0 1200 720" preserveAspectRatio="xMidYMid slice" aria-hidden="true">'
  +'<rect x="44" y="44" width="1112" height="632" fill="none" stroke="currentColor" stroke-width="3" rx="6"/>'
  +'<line x1="600" y1="44" x2="600" y2="676" stroke="currentColor" stroke-width="3"/>'
  +'<circle cx="600" cy="360" r="118" fill="none" stroke="currentColor" stroke-width="3"/>'
  +'<circle cx="600" cy="360" r="7" fill="currentColor"/>'
  +'<rect x="44" y="180" width="175" height="360" fill="none" stroke="currentColor" stroke-width="3"/>'
  +'<rect x="981" y="180" width="175" height="360" fill="none" stroke="currentColor" stroke-width="3"/>'
  +'<path d="M219 266 A108 108 0 0 1 219 454" fill="none" stroke="currentColor" stroke-width="3"/>'
  +'<path d="M981 266 A108 108 0 0 0 981 454" fill="none" stroke="currentColor" stroke-width="3"/>'
  +'</svg>';

const CREST_WALL_CSS=`
  .crest-wall{
    position:absolute;inset:-32% -24%;z-index:1;pointer-events:none;
    display:flex;flex-direction:column;justify-content:center;gap:28px;
    transform:rotate(-13deg);overflow:hidden;
  }
  .cw-row{display:flex;align-items:center;gap:34px;width:max-content;will-change:transform}
  .cw-row.dir-l{animation:cwDriftL 36s linear infinite}
  .cw-row.dir-r{animation:cwDriftR 42s linear infinite}
  .cw-chip{
    width:82px;height:82px;flex:none;display:flex;align-items:center;justify-content:center;
    border-radius:20px;background:rgba(255,255,255,.07);border:1.5px solid rgba(255,255,255,.12);
    padding:10px;
  }
  .cw-chip img{width:100%;height:100%;object-fit:contain;display:block}
  .green .cw-chip{background:rgba(16,19,33,.06);border-color:rgba(16,19,33,.13)}
  .green .cw-chip img{filter:grayscale(100%) contrast(1.45) brightness(.45);opacity:.26}
  .red .cw-chip{background:rgba(255,255,255,.08);border-color:rgba(255,255,255,.16)}
  .red .cw-chip img{filter:grayscale(100%) brightness(1.9) contrast(1.35);opacity:.26}
  .pitch-lines-bg{position:absolute;inset:0;width:100%;height:100%;z-index:1;pointer-events:none;opacity:.09}
  @keyframes cwDriftL{from{transform:translate3d(0,0,0)}to{transform:translate3d(-50%,0,0)}}
  @keyframes cwDriftR{from{transform:translate3d(-50%,0,0)}to{transform:translate3d(0,0,0)}}
`;

let running=null;
function play(mode='both',options={}){
  if(!['kick','loss','both'].includes(mode))throw Error('Unknown animation mode');
  let fn=options.onCover,done=false;
  function cover(){if(done)return;done=true;if(fn)fn()}
  if(running)running();
  if(typeof document==='undefined'||document.hidden||(!options.force&&root.matchMedia?.('(prefers-reduced-motion: reduce)').matches)){cover();return Promise.resolve()}
  if(typeof root.forceHideGameNow==='function')root.forceHideGameNow();

  const ms=Math.max(500,Number(options.duration)||(mode==='both'?2650:(mode==='loss'?1720:1500)));
  const isInitGreen=(mode==='kick'||mode==='both');
  const host=document.createElement('div');
  const shadow=host.attachShadow({mode:'closed'});
  host.style.cssText='position:fixed;inset:0;z-index:2147483646;overflow:hidden;cursor:pointer;will-change:clip-path,opacity';
  host.setAttribute('role','button');host.setAttribute('aria-label','跳过转场');

  shadow.innerHTML=`<style>
    *{box-sizing:border-box}
    ${CREST_WALL_CSS}
    .fs-stage{
      position:fixed;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;
      padding:32px 24px 36px;overflow:hidden;transition:background-color .06s linear;
    }
    .fs-stage.green{background:radial-gradient(ellipse 75% 75% at 50% 44%,#86ffbe 0%,${green} 56%,#39df90 100%);color:${ink}}
    .fs-stage.red{background:radial-gradient(ellipse 75% 75% at 50% 44%,#ff5b4d 0%,${red} 56%,#d81b1f 100%);color:${paper}}
    .fs-lines{
      position:absolute;inset:-25%;z-index:2;pointer-events:none;opacity:.11;
      background:repeating-linear-gradient(-18deg,transparent 0 46px,currentColor 46px 50px,transparent 50px 118px);
      animation:speedDrift 1.4s linear infinite;
    }
    .fs-glow{
      position:absolute;z-index:2;width:min(88vw,88vh);height:min(88vw,88vh);border-radius:50%;pointer-events:none;
      background:radial-gradient(circle,rgba(255,255,255,.32) 0%,rgba(255,255,255,0) 68%);
      animation:glowPop 1.2s ease-out infinite alternate;
    }
    .fs-slash{
      position:absolute;top:-10%;bottom:-10%;width:140vw;left:-150vw;pointer-events:none;z-index:8;
      background:linear-gradient(90deg,${ink} 0 94%,${paper} 94% 97.5%,transparent 97.5%);
      transform:skewX(-16deg);will-change:transform;
    }
    .fs-art{
      position:relative;z-index:4;width:min(74vw,80vh,750px);
      filter:drop-shadow(0 22px 38px rgba(16,19,33,.28));
      animation:artPop .32s cubic-bezier(.16,1,.3,1) both;
    }
    .fs-art svg{width:100%;height:auto;display:block}
    .fs-hud{
      position:relative;z-index:5;width:min(74vw,740px);margin-top:10px;
      display:flex;flex-direction:column;gap:10px;
      animation:hudRise .36s cubic-bezier(.16,1,.3,1) .06s both;
    }
    .fs-row{display:flex;align-items:center;justify-content:space-between;gap:14px;flex-wrap:wrap}
    .fs-brand{display:flex;align-items:center;gap:14px}
    .fs-brand img{height:clamp(34px,5.2vh,52px);width:auto;display:block;filter:drop-shadow(0 6px 14px rgba(16,19,33,.28))}
    .fs-sub{font-family:"SmileySans","Smiley Sans","Segoe UI","Microsoft YaHei",sans-serif;font-size:clamp(15px,2.2vmin,21px);font-weight:800;letter-spacing:1px}
    .fs-skip{font-size:12px;font-weight:700;opacity:.72;padding:4px 10px;border-radius:999px;border:1.5px solid currentColor}
    .fs-bar{width:100%;height:6px;border-radius:999px;background:rgba(16,19,33,.18);overflow:hidden}
    .fs-stage.red .fs-bar{background:rgba(255,255,255,.22)}
    .fs-fill{height:100%;width:0%;border-radius:999px;background:currentColor}
    @keyframes speedDrift{from{transform:translateX(0)}to{transform:translateX(118px)}}
    @keyframes glowPop{from{transform:scale(.92);opacity:.55}to{transform:scale(1.08);opacity:.95}}
    @keyframes artPop{from{opacity:0;transform:scale(.9) translateY(16px)}to{opacity:1;transform:scale(1) translateY(0)}}
    @keyframes hudRise{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:translateY(0)}}
  </style>
  <div class="fs-stage ${isInitGreen?'green':'red'}">
    ${PITCH_MARKINGS_SVG}
    ${buildCrestWallHtml(5)}
    <div class="fs-lines"></div>
    <div class="fs-glow"></div>
    <div class="fs-slash"></div>
    <div class="fs-art">${svg(0,mode,true)}</div>
    <div class="fs-hud">
      <div class="fs-row">
        <div class="fs-brand">
          <img class="fs-logo" src="${isInitGreen?'assets/brand/KYM-7.png':'assets/brand/BYM-7.png'}" alt="">
          <span class="fs-sub"></span>
        </div>
        <span class="fs-skip">点击跳过 · Esc</span>
      </div>
      <div class="fs-bar"><div class="fs-fill"></div></div>
    </div>
  </div>`;

  const stage=shadow.querySelector('.fs-stage');
  const screen=shadow.querySelector('.fs-art svg');
  const slash=shadow.querySelector('.fs-slash');
  const logo=shadow.querySelector('.fs-logo');
  const caption=shadow.querySelector('.fs-sub');
  const fill=shadow.querySelector('.fs-fill');
  document.body.appendChild(host);

  let curPhase=isInitGreen?'green':'red';
  return new Promise((resolve,reject)=>{
    let id,closed=false,start=performance.now(),timer;
    function finish(e){
      if(closed)return;closed=true;clearTimeout(timer);cancelAnimationFrame(id);
      host.remove();document.removeEventListener('keydown',esc,true);document.removeEventListener('visibilitychange',hidden);
      running=null;try{cover()}catch(err){e=err}if(e)reject(e);else resolve();
    }
    function esc(e){if(e.key==='Escape'){e.preventDefault();e.stopPropagation();finish()}}
    function hidden(){if(document.hidden)finish()}
    function step(nowTs){
      try{
        let t=cut((nowTs-start)/ms);
        if(t<.11){
          let e=ramp(t,0,.11);
          let rx=(e*124).toFixed(1), lx=(e*124-24).toFixed(1);
          host.style.clipPath=`polygon(0% 0%, ${rx}% 0%, ${lx}% 100%, 0% 100%)`;
          host.style.opacity=String(Math.min(1,e*2.4));
        }else if(t>.87){
          let e=ramp(t,.87,1);
          let rx=(e*124).toFixed(1), lx=(e*124-24).toFixed(1);
          host.style.clipPath=`polygon(${rx}% 0%, 100% 0%, 100% 100%, ${lx}% 100%)`;
          host.style.opacity=String(Math.max(0,1-(e*0.35)));
        }else{
          host.style.clipPath='none';
          host.style.opacity='1';
        }

        if(t>=.13)cover();
        let p=cut((t-.05)/.84);
        fill.style.width=(Math.min(100,p*100)).toFixed(1)+'%';

        if(mode==='both'&&p>=.445&&p<=.535){
          let u=ramp(p,.445,.535);
          slash.style.transform=`translateX(${(u*300).toFixed(1)}vw) skewX(-16deg)`;
        }else{
          slash.style.transform='translateX(0) skewX(-16deg)';
        }

        let wantGreen=(mode==='kick'||(mode==='both'&&p<.488));
        let wantPhase=wantGreen?'green':'red';
        if(wantPhase!==curPhase){
          curPhase=wantPhase;
          stage.className='fs-stage '+curPhase;
          logo.src=wantGreen?'assets/brand/KYM-7.png':'assets/brand/BYM-7.png';
        }
        caption.textContent=wantGreen
          ?(options.caption||'动作很大，皮球没动 · 正在进入踢你妈绿茵中心')
          :(options.caption||'输的是钱，别再追了 · 正在进入赌你妈实盘分析');
        screen.innerHTML=frame(p,mode,true);
        if(t>=1)finish();else id=requestAnimationFrame(step);
      }catch(e){finish(e)}
    }
    running=()=>finish();host.onclick=running;
    document.addEventListener('keydown',esc,true);
    document.addEventListener('visibilitychange',hidden);
    timer=setTimeout(()=>finish(),ms+350);
    id=requestAnimationFrame(step);
  });
}

// ================================================================
// DUAL-IDENTITY APP LAUNCH INTRO (踢你妈 KYM × 赌你妈 BYM + 豪门背景墙)
// ================================================================
function launchIntro(options={}){
  if(running)running();
  if(typeof document==='undefined'||(!options.force&&root.matchMedia?.('(prefers-reduced-motion: reduce)').matches)){
    return Promise.resolve();
  }
  const ms=Math.max(1200,Number(options.duration)||2850);
  const host=document.createElement('div');
  const shadow=host.attachShadow({mode:'closed'});
  host.style.cssText='position:fixed;inset:0;z-index:2147483647;overflow:hidden;cursor:pointer';
  host.setAttribute('role','button');host.setAttribute('aria-label','跳过开场动画');

  shadow.innerHTML=`<style>
    *{box-sizing:border-box}
    ${CREST_WALL_CSS}
    .li-root{position:fixed;inset:0;overflow:hidden;font-family:"SmileySans","Smiley Sans","Segoe UI","Microsoft YaHei",sans-serif}
    .li-half{
      position:absolute;inset:0;overflow:hidden;display:flex;flex-direction:column;justify-content:center;
      will-change:transform,opacity;
    }
    .li-half.left{
      background:radial-gradient(ellipse 80% 80% at 32% 46%,#88ffc0 0%,${green} 58%,#36dc8d 100%);
      color:${ink};
      clip-path:polygon(0 0,58% 0,42% 100%,0 100%);
      align-items:flex-start;padding-left:clamp(34px,7vw,118px);
    }
    .li-half.right{
      background:radial-gradient(ellipse 80% 80% at 68% 54%,#ff5e4f 0%,${red} 58%,#d61a1e 100%);
      color:${paper};
      clip-path:polygon(58% 0,100% 0,100% 100%,42% 100%);
      align-items:flex-end;padding-right:clamp(34px,7vw,118px);
    }
    .li-panel{
      position:relative;z-index:4;width:min(37vw,480px);display:flex;flex-direction:column;align-items:center;gap:12px;
      text-align:center;
    }
    .li-half.left .li-panel{animation:liInL .68s cubic-bezier(.16,1,.3,1) both}
    .li-half.right .li-panel{animation:liInR .68s cubic-bezier(.16,1,.3,1) .08s both}
    .li-char{width:min(28vw,340px);filter:drop-shadow(0 16px 26px rgba(16,19,33,.28))}
    .li-char svg{width:100%;height:auto;display:block}
    .li-brand-row{display:flex;align-items:center;gap:12px}
    .li-badge{width:46px;height:46px;border-radius:12px;object-fit:contain;box-shadow:0 8px 20px rgba(16,19,33,.3)}
    .li-word{height:clamp(42px,6.2vh,64px);width:auto;display:block;filter:drop-shadow(0 8px 18px rgba(16,19,33,.3))}
    .li-tag{
      font-size:clamp(13px,1.5vw,16px);font-weight:800;letter-spacing:2.4px;
      padding:4px 14px;border-radius:999px;border:1.5px solid currentColor;opacity:.88;
    }
    /* Pixel-Exact Diagonal Comic Ink + White Clash Seam (Matches 58% -> 42% split at ANY aspect ratio!) */
    .li-seam{
      position:absolute;inset:0;z-index:7;pointer-events:none;
      background:${ink};
      clip-path:polygon(57.15% 0%,58.85% 0%,42.85% 100%,41.15% 100%);
      will-change:opacity;
    }
    .li-seam::after{
      content:"";position:absolute;inset:0;background:${paper};
      clip-path:polygon(57.78% 0%,58.22% 0%,42.22% 100%,41.78% 100%);
    }
    /* Center Kinetic × Clash Core */
    .li-core{
      position:absolute;left:50%;top:50%;z-index:9;transform:translate(-50%,-50%);
      display:flex;flex-direction:column;align-items:center;gap:10px;pointer-events:none;
      will-change:transform,opacity;
    }
    .li-core-ring{
      width:96px;height:96px;border-radius:50%;display:flex;align-items:center;justify-content:center;
      background:${ink};border:4px solid ${paper};
      box-shadow:0 0 0 8px rgba(16,19,33,.24),0 18px 42px rgba(0,0,0,.55);
      animation:coreBoom .56s cubic-bezier(.34,1.56,.64,1) .08s both;
    }
    .li-core-ring svg{width:54px;height:54px;display:block;animation:boltPulse 1.4s ease-in-out infinite}
    .li-core-pill{
      background:${ink};color:${paper};border:2px solid ${paper};border-radius:999px;
      padding:4px 16px;font-size:12.5px;font-weight:800;letter-spacing:2.6px;white-space:nowrap;
      box-shadow:0 10px 24px rgba(0,0,0,.45);
      animation:hudFade .45s cubic-bezier(.16,1,.3,1) .16s both;
    }
    .li-foot{
      position:absolute;left:50%;bottom:26px;transform:translateX(-50%);z-index:10;
      display:flex;flex-direction:column;align-items:center;gap:8px;width:min(360px,60vw);
      pointer-events:none;will-change:opacity;
    }
    .li-bar{width:100%;height:5px;border-radius:999px;background:rgba(16,19,33,.38);border:1px solid rgba(255,255,255,.35);overflow:hidden}
    .li-fill{height:100%;width:0%;background:linear-gradient(90deg,${green},${paper},${red});border-radius:999px}
    .li-skip{
      font-size:11.5px;font-weight:700;letter-spacing:1.2px;color:${paper};
      background:rgba(16,19,33,.72);padding:3px 12px;border-radius:999px;border:1px solid rgba(255,255,255,.25);
    }
    @keyframes liInL{from{opacity:0;transform:translate3d(-52px,-18px,0) scale(.92)}to{opacity:1;transform:none}}
    @keyframes liInR{from{opacity:0;transform:translate3d(52px,18px,0) scale(.92)}to{opacity:1;transform:none}}
    @keyframes coreBoom{0%{opacity:0;transform:scale(.25) rotate(-45deg)}65%{opacity:1;transform:scale(1.12) rotate(6deg)}100%{opacity:1;transform:scale(1) rotate(0)}}
    @keyframes boltPulse{0%,100%{transform:scale(1)}50%{transform:scale(1.1)}}
    @keyframes hudFade{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}
  </style>
  <div class="li-root">
    <div class="li-half left green">
      ${PITCH_MARKINGS_SVG}
      ${buildCrestWallHtml(4)}
      <div class="li-panel">
        <div class="li-char" id="liKick">${svg(0,'kick',true)}</div>
        <div class="li-brand-row">
          <img class="li-badge" src="assets/brand/kym-badge.png" alt="">
          <img class="li-word" src="assets/brand/KYM-7.png" alt="踢你妈">
        </div>
        <span class="li-tag">绿茵赛事 · 数据中心</span>
      </div>
    </div>
    <div class="li-half right red">
      ${PITCH_MARKINGS_SVG}
      ${buildCrestWallHtml(4)}
      <div class="li-panel">
        <div class="li-char" id="liLoss">${svg(0,'loss',true)}</div>
        <div class="li-brand-row">
          <img class="li-word" src="assets/brand/BYM-7.png" alt="赌你妈">
          <img class="li-badge" src="assets/brand/bym-badge.png" alt="">
        </div>
        <span class="li-tag">实盘盘口 · AI 研报</span>
      </div>
    </div>
    <div class="li-seam"></div>
    <div class="li-core">
      <div class="li-core-ring">
        <svg viewBox="0 0 64 64" fill="none">
          <path d="M38 4L14 35H30L25 60L50 28H34L38 4Z" fill="#fde047" stroke="#fffefa" stroke-width="2.6" stroke-linejoin="round"/>
        </svg>
      </div>
      <div class="li-core-pill">KICK YO MAMA × BET YO MAMA</div>
    </div>
    <div class="li-foot">
      <div class="li-bar"><div class="li-fill"></div></div>
      <span class="li-skip">点击任意处跳过 · Esc</span>
    </div>
  </div>`;

  const leftEl=shadow.querySelector('.li-half.left');
  const rightEl=shadow.querySelector('.li-half.right');
  const seamEl=shadow.querySelector('.li-seam');
  const coreEl=shadow.querySelector('.li-core');
  const footEl=shadow.querySelector('.li-foot');
  const fillEl=shadow.querySelector('.li-fill');
  const kickSvg=shadow.querySelector('#liKick svg');
  const lossSvg=shadow.querySelector('#liLoss svg');
  document.body.appendChild(host);

  return new Promise(resolve=>{
    let id,closed=false,start=performance.now(),timer;
    function finish(){
      if(closed)return;closed=true;clearTimeout(timer);cancelAnimationFrame(id);
      host.remove();document.removeEventListener('keydown',esc,true);
      running=null;resolve();
    }
    function esc(e){if(e.key==='Escape'){e.preventDefault();e.stopPropagation();finish()}}
    function step(ts){
      let t=cut((ts-start)/ms);
      // Unhurried, expressive character playback across 0..0.84 (~2.4s), then smooth 0.46s diagonal curtain split!
      let animP=cut(t/0.84);
      fillEl.style.width=(Math.min(100,animP*100)).toFixed(1)+'%';
      kickSvg.innerHTML=frame(animP,'kick',true);
      lossSvg.innerHTML=frame(animP,'loss',true);

      // Part the two diagonal wings wide open (0.84 -> 1.0) revealing the Match Center!
      if(t>0.84){
        let e=ramp(t,0.84,1);
        let dx=(e*108).toFixed(2);
        let dy=(e*14).toFixed(2);
        leftEl.style.transform=`translate3d(-${dx}%,-${dy}%,0)`;
        rightEl.style.transform=`translate3d(${dx}%,${dy}%,0)`;
        let fade=Math.max(0,1-e*2.4);
        seamEl.style.opacity=String(fade);
        coreEl.style.opacity=String(fade);
        coreEl.style.transform=`translate(-50%,-50%) scale(${(1+e*0.45).toFixed(3)})`;
        footEl.style.opacity=String(fade);
      }
      if(t>=1)finish();else id=requestAnimationFrame(step);
    }
    running=finish;host.onclick=finish;
    document.addEventListener('keydown',esc,true);
    timer=setTimeout(finish,ms+350);
    id=requestAnimationFrame(step);
  });
}

// Fast color-curtain module wipe for secondary sub-modules (e.g. 足一把)
function flashWipe(opts={}){
  let fn=opts.onCover,doneFn=opts.onDone,done=false,finished=false;
  function cover(){if(done)return;done=true;if(fn)fn()}
  function after(){if(finished)return;finished=true;if(doneFn)doneFn()}
  if(typeof document==='undefined'||document.hidden||root.matchMedia?.('(prefers-reduced-motion: reduce)').matches){cover();after();return Promise.resolve()}
  if(typeof root.forceHideGameNow==='function')root.forceHideGameNow();
  const bg=opts.bg||'#059669', fg=opts.fg||'#ecfdf5', title=opts.title||'', sub=opts.sub||'', icon=opts.icon||'';
  const ms=Math.max(300,Number(opts.duration)||460);
  const host=document.createElement('div'), shadow=host.attachShadow({mode:'closed'});
  host.style.cssText='position:fixed;inset:0;z-index:2147483645;overflow:hidden;pointer-events:none';
  shadow.innerHTML=`<style>
    ${CREST_WALL_CSS}
    .fw{position:fixed;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;background:${bg};color:${fg};font-family:"SmileySans","Smiley Sans","Segoe UI","Microsoft YaHei",sans-serif;overflow:hidden}
    .fw .cw-chip{background:rgba(255,255,255,.07);border-color:rgba(255,255,255,.14)}
    .fw .cw-chip img{filter:grayscale(100%) brightness(1.85);opacity:.2}
    .fw-in{position:relative;z-index:4;display:flex;flex-direction:column;align-items:center;gap:8px}
    .fw-ico{font-size:52px;line-height:1;animation:pop .24s cubic-bezier(.34,1.56,.64,1)}
    .fw-t{font-size:36px;font-weight:900;letter-spacing:2.4px;font-style:italic}
    .fw-s{font-size:13px;font-weight:700;opacity:.82;letter-spacing:1.8px}
    @keyframes pop{from{transform:scale(.6);opacity:0}to{transform:scale(1);opacity:1}}
  </style><div class="fw">${PITCH_MARKINGS_SVG}${buildCrestWallHtml(4)}<div class="fw-in">${icon?'<div class="fw-ico">'+icon+'</div>':''}<div class="fw-t">${title}</div>${sub?'<div class="fw-s">'+sub+'</div>':''}</div></div>`;
  document.body.appendChild(host);
  return new Promise(resolve=>{
    let start=performance.now();
    function step(ts){
      let t=cut((ts-start)/ms);
      if(t<.42){
        let e=ramp(t,0,.42);
        let rx=(e*124).toFixed(1), lx=(e*124-24).toFixed(1);
        host.style.clipPath=`polygon(0% 0%, ${rx}% 0%, ${lx}% 100%, 0% 100%)`;
      }else if(t>.58){
        let e=ramp(t,.58,1);
        let rx=(e*124).toFixed(1), lx=(e*124-24).toFixed(1);
        host.style.clipPath=`polygon(${rx}% 0%, 100% 0%, 100% 100%, ${lx}% 100%)`;
      }else{
        host.style.clipPath='none';
        cover();
      }
      if(t>=1){cover();host.remove();after();resolve()}else requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  });
}

// ================================================================
// SATIRICAL ANIMATION 1: 菲利克斯牵着拄拐老C罗去点球点 (960x540, 4.3s)
// ================================================================
function cr7Frame(t){
  t=cut(t);
  let walkP=ramp(t,0,.56);
  let kickP=ramp(t,.64,.76);
  let shotP=ramp(t,.73,.88);
  let celeP=ramp(t,.80,.95);
  let bob=t<.56?Math.sin(t*42)*4.5:0;
  let stepA=t<.56?Math.sin(t*42)*14:0;
  let stepB=t<.56?Math.sin(t*42+Math.PI)*14:0;

  // Positions: CR7 & Felix walk right toward penalty spot (x=695, y=432)
  let cx=135+walkP*385;
  let cy=268+bob;
  let fx=308+walkP*295-(ramp(t,.56,.70)*115);
  let fy=254+Math.sin(t*42+1.2)*(t<.56?4:0);

  // Ball position: sits on penalty spot (695,432), then rockets into top-left of goal (670,152)!
  let bx=695-shotP*28;
  let by=432-shotP*280-Math.sin(shotP*Math.PI)*36;
  let bScale=1-shotP*0.32;

  // Goalkeeper dives hilariously to the WRONG side (right)!
  let gkX=760+shotP*92;
  let gkY=212+shotP*34;
  let gkRot=shotP*68;
  let gkWave=Math.sin(t*36)*12*(1-shotP);

  let s='';
  // 1. Midnight stadium sky + curved stands + overhead floodlight bars
  s+='<rect width="960" height="540" fill="#091924"/>';
  s+='<path d="M0 0 H960 V178 Q480 215 0 178 Z" fill="#132b3a"/>';
  s+='<path d="M0 78 Q480 128 960 78 V215 H0 Z" fill="#1b3a4b"/>';
  // Floodlight bars along roof
  for(let i=0;i<7;i++){
    let lx=68+i*134, ly=18+Math.sin(i/6*Math.PI)*24;
    s+='<rect x="'+lx+'" y="'+n(ly)+'" width="76" height="14" rx="7" fill="#a7f3d0" stroke="'+ink+'" stroke-width="4"/>';
  }
  // Crowd dots
  for(let r=0;r<4;r++){
    for(let c=0;c<24;c++){
      let dx=22+c*40+(r%2)*18, dy=98+r*22+Math.sin((c/23)*Math.PI)*18;
      s+='<circle cx="'+dx+'" cy="'+n(dy)+'" r="4.5" fill="'+(r%2===0?'#3b6978':'#285260')+'"/>';
    }
  }
  // 2. Striped Green Pitch + Penalty Box + Penalty Spot
  s+='<rect y="220" width="960" height="320" fill="#22c55e"/>';
  for(let i=0;i<5;i++){
    s+='<rect y="'+(220+i*64)+'" width="960" height="32" fill="#34d399" opacity=".55"/>';
  }
  // White pitch markings
  s+='<line x1="0" y1="224" x2="960" y2="224" stroke="#e2f8ec" stroke-width="5"/>';
  s+='<path d="M440 224 L370 540 M960 335 H395" fill="none" stroke="#e2f8ec" stroke-width="5" opacity=".88"/>';
  s+='<path d="M412 454 Q695 368 955 462" fill="none" stroke="#e2f8ec" stroke-width="5" opacity=".88"/>';
  s+='<ellipse cx="695" cy="434" rx="54" ry="15" fill="#fff" opacity=".92"/>';

  // 3. Big White Goal Frame + Net + Nervous Goalkeeper
  s+='<g transform="translate(606,104)">';
  s+='<rect x="6" y="6" width="298" height="164" rx="6" fill="#0d2a38" opacity=".68"/>';
  for(let gx=24;gx<300;gx+=22)s+='<line x1="'+gx+'" y1="6" x2="'+gx+'" y2="170" stroke="#7dd3fc" stroke-width="2" opacity=".35"/>';
  for(let gy=24;gy<170;gy+=20)s+='<line x1="6" y1="'+gy+'" x2="304" y2="'+gy+'" stroke="#7dd3fc" stroke-width="2" opacity=".35"/>';
  s+='<path d="M304 10 L330 172 H304 Z" fill="#cbd5e1" stroke="'+ink+'" stroke-width="5"/>';
  s+='<path d="M6 172 V14 Q6 6 14 6 H296 Q304 6 304 14 V172" fill="none" stroke="'+ink+'" stroke-width="16"/>';
  s+='<path d="M6 172 V14 Q6 6 14 6 H296 Q304 6 304 14 V172" fill="none" stroke="#fff" stroke-width="8"/>';
  s+='</g>';

  // Goalkeeper (yellow jersey)
  s+='<g transform="translate('+n(gkX)+','+n(gkY)+') rotate('+n(gkRot)+')">';
  s+='<ellipse cx="0" cy="64" rx="34" ry="8" fill="#15803d" opacity=".6"/>';
  s+='<path d="M-12 36 L-18 58 M12 36 L18 58" stroke="'+ink+'" stroke-width="8" stroke-linecap="round"/>';
  s+='<rect x="-20" y="-2" width="40" height="40" rx="8" fill="#fbbf24" stroke="'+ink+'" stroke-width="6"/>';
  s+='<path d="M-20 8 L-42 '+n(-6+gkWave)+' M20 8 L42 '+n(-6-gkWave)+'" stroke="'+ink+'" stroke-width="8" stroke-linecap="round"/>';
  s+='<circle cx="-44" cy="'+n(-8+gkWave)+'" r="9" fill="#fff" stroke="'+ink+'" stroke-width="5"/>';
  s+='<circle cx="44" cy="'+n(-8-gkWave)+'" r="9" fill="#fff" stroke="'+ink+'" stroke-width="5"/>';
  s+='<circle cx="0" cy="-24" r="24" fill="#fffefa" stroke="'+ink+'" stroke-width="6"/>';
  s+='<circle cx="-8" cy="-26" r="3.2" fill="'+ink+'"/><circle cx="8" cy="-26" r="3.2" fill="'+ink+'"/>';
  if(shotP>0.1)s+='<ellipse cx="0" cy="-12" rx="6" ry="8" fill="'+ink+'"/>';
  else s+='<line x1="-8" y1="-13" x2="8" y2="-13" stroke="'+ink+'" stroke-width="4" stroke-linecap="round"/>';
  s+='</g>';

  // 4. João Félix (#11 Portugal Away White Jersey) — leading CR7 by the hand!
  s+='<g transform="translate('+n(fx)+','+n(fy)+')">';
  s+='<ellipse cx="0" cy="186" rx="68" ry="12" fill="#15803d" opacity=".55"/>';
  // Legs & boots
  s+='<path d="M-20 122 L'+n(-24+stepB*.6)+' 154 L'+n(-18+stepB)+' 176" fill="none" stroke="'+ink+'" stroke-width="11" stroke-linecap="round"/>';
  s+='<path d="M22 122 L'+n(26+stepA*.6)+' 154 L'+n(22+stepA)+' 176" fill="none" stroke="'+ink+'" stroke-width="11" stroke-linecap="round"/>';
  s+='<rect x="'+n(-32+stepB)+'" y="170" width="32" height="14" rx="6" fill="'+ink+'" stroke="#fbbf24" stroke-width="2"/>';
  s+='<rect x="'+n(10+stepA)+'" y="170" width="32" height="14" rx="6" fill="'+ink+'" stroke="#fbbf24" stroke-width="2"/>';
  // White Shorts + #11
  s+='<path d="M-44 84 H44 L50 128 H-50 Z" fill="#f1f5f9" stroke="'+ink+'" stroke-width="7"/>';
  s+='<text x="20" y="119" font-family="Impact,Arial Black,sans-serif" font-size="18" font-weight="900" fill="#b91c1c">11</text>';
  // Left Arm (holding CR7's hand while walking, then clapping!)
  if(t<0.58){
    let hx=cx-fx+78, hy=cy-fy+46;
    s+='<path d="M-46 28 Q'+n(hx*0.5)+' 68 '+n(hx)+' '+n(hy)+'" fill="none" stroke="'+ink+'" stroke-width="11" stroke-linecap="round"/>';
  }else{
    s+='<path d="M-46 28 L-72 '+n(6+Math.sin(t*50)*10)+'" fill="none" stroke="'+ink+'" stroke-width="11" stroke-linecap="round"/>';
    s+='<circle cx="-75" cy="'+n(4+Math.sin(t*50)*10)+'" r="11" fill="#fffefa" stroke="'+ink+'" stroke-width="5"/>';
  }
  // Right Arm (gesturing cheerfully toward the penalty spot!)
  s+='<path d="M46 28 L88 '+n(8+Math.sin(t*28)*8)+'" fill="none" stroke="'+ink+'" stroke-width="11" stroke-linecap="round"/>';
  s+='<circle cx="92" cy="'+n(6+Math.sin(t*28)*8)+'" r="11" fill="#fffefa" stroke="'+ink+'" stroke-width="5"/>';
  // Portugal Away White Jersey with JOÃO FELIX & bold #11 & Crest
  s+='<path d="M-54 10 L-76 34 L-52 54 L-44 46 V86 H44 V46 L52 54 L76 34 L54 10 Z" fill="#f8fafc" stroke="'+ink+'" stroke-width="7" stroke-linejoin="round"/>';
  s+='<text x="0" y="29" text-anchor="middle" font-family="Arial,sans-serif" font-size="13.5" font-weight="900" fill="#991b1b">JOÃO FELIX</text>';
  s+='<text x="-4" y="72" text-anchor="middle" font-family="Impact,Arial Black,sans-serif" font-size="44" font-weight="900" fill="#b91c1c">11</text>';
  s+='<path d="M22 36 H36 V48 Q29 55 22 48 Z" fill="#dc2626" stroke="#facc15" stroke-width="2.5"/>';
  // Head + curly dark-green hair + sweet smile
  s+='<circle cx="0" cy="-42" r="56" fill="#fffefa" stroke="'+ink+'" stroke-width="7"/>';
  s+='<path d="M-58 -54 Q-64 -92 -34 -96 Q-18 -114 8 -102 Q34 -112 52 -90 Q66 -74 56 -48 Q38 -62 18 -56 Q0 -70 -18 -56 Q-38 -68 -58 -54 Z" fill="#065f46" stroke="'+ink+'" stroke-width="6"/>';
  s+='<path d="M-24 -52 L-10 -55 M10 -55 L24 -52" stroke="'+ink+'" stroke-width="4.5" stroke-linecap="round"/>';
  s+='<circle cx="-17" cy="-38" r="5" fill="'+ink+'"/><circle cx="17" cy="-38" r="5" fill="'+ink+'"/>';
  s+='<path d="M-14 -18 Q0 -4 14 -18" fill="none" stroke="'+ink+'" stroke-width="5" stroke-linecap="round"/>';
  // Comic speech bubble when arriving at penalty spot
  if(t>0.55&&t<0.82){
    s+='<g transform="translate(-14,-138)"><rect x="-86" y="-26" width="172" height="36" rx="16" fill="#fffefa" stroke="'+ink+'" stroke-width="4.5"/>';
    s+='<text x="0" y="-2" text-anchor="middle" font-family="SmileySans,Microsoft YaHei,sans-serif" font-size="16" font-weight="800" fill="'+ink+'">点球点到了，请！</text></g>';
  }
  s+='</g>';

  // 5. Grandpa CR7 (#7 Portugal Red/Green Split Jersey + Captain Armband + Cane + Glasses + Mustache!)
  let crBackClutch=celeP>0.15?Math.sin(celeP*Math.PI)*-14:0;
  let crLegKick=kickP>0?Math.sin(kickP*Math.PI)*56:0;
  s+='<g transform="translate('+n(cx)+','+n(cy)+') rotate('+n(crBackClutch)+')">';
  s+='<ellipse cx="0" cy="176" rx="72" ry="12" fill="#15803d" opacity=".6"/>';
  // Wooden walking cane (held in left hand!)
  let caneTilt=t<.56?Math.sin(t*42)*9:-8;
  s+='<g transform="translate(-76,58) rotate('+n(caneTilt)+')">';
  s+='<path d="M-12 0 Q-14 -20 4 -20 Q16 -20 14 -2 V124" fill="none" stroke="'+ink+'" stroke-width="18" stroke-linecap="round"/>';
  s+='<path d="M-12 0 Q-14 -20 4 -20 Q16 -20 14 -2 V124" fill="none" stroke="#d97706" stroke-width="9" stroke-linecap="round"/>';
  s+='<rect x="7" y="114" width="14" height="14" rx="4" fill="'+ink+'"/>';
  s+='</g>';
  // Legs & boots (right leg swings to blast penalty!)
  s+='<path d="M-20 112 L'+n(-24+stepA*.5)+' 142 L'+n(-22+stepA*.8)+' 166" fill="none" stroke="'+ink+'" stroke-width="12" stroke-linecap="round"/>';
  s+='<path d="M20 112 L'+n(26+stepB*.5+crLegKick*.5)+' '+n(142-crLegKick*.35)+' L'+n(28+stepB*.8+crLegKick)+' '+n(166-crLegKick*.55)+'" fill="none" stroke="'+ink+'" stroke-width="12" stroke-linecap="round"/>';
  s+='<rect x="'+n(-38+stepA*.8)+'" y="158" width="34" height="15" rx="6" fill="'+ink+'" stroke="#facc15" stroke-width="2.5"/>';
  s+='<rect x="'+n(14+stepB*.8+crLegKick)+'" y="'+n(158-crLegKick*.55)+'" width="34" height="15" rx="6" fill="'+ink+'" stroke="#facc15" stroke-width="2.5"/>';
  // Portugal Dark Green Shorts + Gold 7
  s+='<path d="M-46 78 H46 L52 118 H-52 Z" fill="#065f46" stroke="'+ink+'" stroke-width="7"/>';
  s+='<text x="24" y="110" font-family="Impact,Arial Black,sans-serif" font-size="18" font-weight="900" fill="#facc15">7</text>';
  // Left Arm gripping walking cane (or clutching lower back after shot!)
  if(celeP>0.2){
    s+='<path d="M-48 24 Q-74 62 -36 74" fill="none" stroke="'+ink+'" stroke-width="12" stroke-linecap="round"/>';
  }else{
    s+='<path d="M-48 24 L-72 56" fill="none" stroke="'+ink+'" stroke-width="12" stroke-linecap="round"/>';
    s+='<circle cx="-74" cy="56" r="11" fill="#fffefa" stroke="'+ink+'" stroke-width="5"/>';
  }
  // Right Arm with Yellow Captain Armband 'C' (holding Felix's hand!)
  s+='<path d="M48 24 L78 46" fill="none" stroke="'+ink+'" stroke-width="12" stroke-linecap="round"/>';
  s+='<g transform="translate(59,32) rotate(34)"><rect x="-11" y="-12" width="22" height="24" rx="4" fill="#facc15" stroke="'+ink+'" stroke-width="4"/>';
  s+='<text x="0" y="6" text-anchor="middle" font-family="Arial Black,sans-serif" font-size="15" font-weight="900" fill="'+ink+'">C</text></g>';
  s+='<circle cx="80" cy="48" r="11" fill="#fffefa" stroke="'+ink+'" stroke-width="5"/>';
  // Detailed Portugal Red/Green Split Jersey: RONALDO + Gold #7 + Shield Crest!
  s+='<path d="M-56 4 L-78 28 L-54 48 L-46 40 V82 H46 V40 L54 48 L78 28 L56 4 Z" fill="#dc2626" stroke="'+ink+'" stroke-width="7" stroke-linejoin="round"/>';
  s+='<path d="M-43 44 L43 58 V79 H-43 Z" fill="#065f46"/>';
  s+='<text x="0" y="24" text-anchor="middle" font-family="Arial,sans-serif" font-size="14" font-weight="900" fill="#fef08a" letter-spacing="1">RONALDO</text>';
  s+='<text x="-4" y="68" text-anchor="middle" font-family="Impact,Arial Black,sans-serif" font-size="44" font-weight="900" fill="#facc15" stroke="'+ink+'" stroke-width="2">7</text>';
  s+='<path d="M22 30 H36 V42 Q29 49 22 42 Z" fill="#dc2626" stroke="#facc15" stroke-width="2.5"/>';
  // Grandpa Head + Grey Hair + Round Glasses + Big Grey Handlebar Mustache + Sweat Drop!
  s+='<circle cx="0" cy="-44" r="56" fill="#fffefa" stroke="'+ink+'" stroke-width="7"/>';
  s+='<path d="M-58 -52 Q-66 -88 -34 -94 Q-12 -112 18 -98 Q50 -98 58 -60 Q36 -74 12 -64 Q-12 -78 -36 -60 Q-48 -52 -58 -52 Z" fill="#cbd5e1" stroke="'+ink+'" stroke-width="6"/>';
  // Round Glasses
  s+='<circle cx="-20" cy="-42" r="20" fill="rgba(224,242,254,.72)" stroke="'+ink+'" stroke-width="5.5"/>';
  s+='<circle cx="22" cy="-42" r="20" fill="rgba(224,242,254,.72)" stroke="'+ink+'" stroke-width="5.5"/>';
  s+='<line x1="0" y1="-42" x2="2" y2="-42" stroke="'+ink+'" stroke-width="6"/>';
  s+='<circle cx="-18" cy="-42" r="4.5" fill="'+ink+'"/><circle cx="24" cy="-42" r="4.5" fill="'+ink+'"/>';
  // Determined Grandpa Eyebrows
  s+='<path d="M-40 -66 L-6 -58 M6 -58 L40 -66" stroke="'+ink+'" stroke-width="6" stroke-linecap="round"/>';
  // Big Grey Handlebar Mustache + Mouth
  s+='<path d="M0 -24 Q-18 -34 -34 -18 Q-18 -10 0 -16 Q18 -10 34 -18 Q18 -34 0 -24 Z" fill="#cbd5e1" stroke="'+ink+'" stroke-width="5"/>';
  s+='<circle cx="0" cy="-10" r="6" fill="'+ink+'"/>';
  // Sweat drop
  s+='<path d="M-54 -88 Q-64 -70 -54 -64 Q-44 -70 -54 -88 Z" fill="#38bdf8" stroke="'+ink+'" stroke-width="3.5"/>';
  // Comic back-pain sparks on SIUUU!
  if(celeP>0.18){
    s+='<g transform="translate(-62,64)"><path d="M0 0 L-22 -18 M-6 10 L-32 8 M0 20 L-22 36" stroke="#fbbf24" stroke-width="6" stroke-linecap="round"/></g>';
  }
  s+='</g>';

  // 6. Football on Penalty Spot -> Rockets into Goal!
  s+='<g transform="translate('+n(bx)+','+n(by)+') scale('+n(bScale)+')">';
  s+='<circle cx="0" cy="0" r="30" fill="#fffefa" stroke="'+ink+'" stroke-width="6"/>';
  s+='<polygon points="0,-13 13,-4 8,11 -8,11 -13,-4" fill="'+ink+'"/>';
  s+='<path d="M0 -13 V-28 M13 -4 L27 -8 M8 11 L17 24 M-8 11 L-17 24 M-13 -4 L-27 -8" stroke="'+ink+'" stroke-width="3.5"/>';
  s+='</g>';

  // 7. Giant Comic SIUUU!! (点球+1) Explosion Banner!
  if(celeP>0.05){
    let sc=Math.min(1.06,celeP*2.2);
    s+='<g transform="translate(480,104) scale('+n(sc)+')">';
    s+='<polygon points="-190,-38 -150,-52 -110,-40 -40,-58 40,-42 120,-56 190,-36 172,4 196,42 110,48 20,58 -70,46 -170,50 -164,8" fill="#facc15" stroke="'+ink+'" stroke-width="7" stroke-linejoin="round"/>';
    s+='<text x="0" y="14" text-anchor="middle" font-family="SmileySans,Impact,Microsoft YaHei,sans-serif" font-size="40" font-weight="900" font-style="italic" fill="#dc2626" stroke="'+ink+'" stroke-width="2">点球 +1 · SIUUU!!</text>';
    s+='</g>';
  }
  return s;
}

// ================================================================
// SATIRICAL ANIMATION 2: 红魔贴上「下课」标签后崩溃大哭 (960x540, 3.6s)
// ================================================================
function utdFrame(t){
  t=cut(t);
  let stampIn=ramp(t,.28,.40);
  let hit=Math.max(0,1-Math.abs(t-.41)/.06);
  let cry=ramp(t,.46,.62);
  let flow=ramp(t,.52,.72);
  let shakeX=hit*14*Math.sin(t*180)+cry*3*Math.sin(t*64);
  let shakeY=hit*10*Math.cos(t*160)+cry*4*Math.cos(t*55);
  let dayNum=t<.42?String(Math.min(99,Math.floor(1+t*90))).padStart(2,'0'):'00';

  let s='';
  // 1. Old Trafford Crimson Checkered Press Backdrop
  s+='<rect width="960" height="540" fill="#7f1d1d"/>';
  s+='<polygon points="0,0 420,0 260,540 0,540" fill="#b91c1c"/>';
  s+='<polygon points="180,0 320,0 160,540 20,540" fill="#dc2626" opacity=".65"/>';
  s+='<polygon points="740,0 960,0 960,540 580,540" fill="#991b1b"/>';
  // Subtle Old Trafford dark squares
  for(let r=0;r<4;r++)for(let c=0;c<4;c++){
    if((r+c)%2===0)s+='<rect x="'+(420+c*120)+'" y="'+(r*120)+'" width="120" height="120" fill="#450a0a" opacity=".28"/>';
  }

  // 2. Press Conference Table & Bottom Ticker
  s+='<rect y="408" width="960" height="132" fill="#1e1b2e" stroke="'+ink+'" stroke-width="6"/>';
  s+='<line x1="0" y1="408" x2="960" y2="408" stroke="#facc15" stroke-width="7"/>';
  s+='<text x="480" y="514" text-anchor="middle" font-family="BarlowCondensed,Impact,sans-serif" font-size="26" font-weight="800" fill="#fef08a" letter-spacing="6">MANCHESTER UNITED  ·  发布会现场</text>';

  // 3. Giant Golden Pitchfork (tilts crooked after 下课 slam!)
  let forkRot=10+ramp(t,.40,.52)*26;
  s+='<g transform="translate(808,330) rotate('+n(forkRot)+')">';
  s+='<line x1="0" y1="-150" x2="0" y2="95" stroke="'+ink+'" stroke-width="20" stroke-linecap="round"/>';
  s+='<line x1="0" y1="-150" x2="0" y2="95" stroke="#facc15" stroke-width="10" stroke-linecap="round"/>';
  s+='<path d="M-48 -148 V-96 Q-48 -58 0 -58 Q48 -58 48 -96 V-148 M0 -168 V-58" fill="none" stroke="'+ink+'" stroke-width="20" stroke-linecap="round"/>';
  s+='<path d="M-48 -148 V-96 Q-48 -58 0 -58 Q48 -58 48 -96 V-148 M0 -168 V-58" fill="none" stroke="#facc15" stroke-width="10" stroke-linecap="round"/>';
  s+='<polygon points="-48,-178 -62,-142 -34,-142" fill="#facc15" stroke="'+ink+'" stroke-width="5"/>';
  s+='<polygon points="0,-196 -15,-158 15,-158" fill="#facc15" stroke="'+ink+'" stroke-width="5"/>';
  s+='<polygon points="48,-178 34,-142 62,-142" fill="#facc15" stroke="'+ink+'" stroke-width="5"/>';
  s+='</g>';

  // 4. Cartoon Red Devil (Centerpiece!)
  s+='<g transform="translate('+n(540+shakeX)+','+n(252+shakeY)+')">';
  // Body (Red Man Utd Shirt with white shoulder stripes & V-collar)
  s+='<path d="M-112 156 Q-108 62 -64 46 H64 Q108 62 112 156 Z" fill="#dc2626" stroke="'+ink+'" stroke-width="8"/>';
  s+='<polygon points="-28,48 0,84 28,48" fill="#fffefa" stroke="'+ink+'" stroke-width="5"/>';
  s+='<line x1="-88" y1="88" x2="-62" y2="112" stroke="#fffefa" stroke-width="7" stroke-linecap="round"/>';
  s+='<line x1="88" y1="88" x2="62" y2="112" stroke="#fffefa" stroke-width="7" stroke-linecap="round"/>';
  // Paws on desk
  s+='<ellipse cx="-82" cy="154" rx="34" ry="22" fill="#ef4444" stroke="'+ink+'" stroke-width="7"/>';
  s+='<ellipse cx="82" cy="154" rx="34" ry="22" fill="#ef4444" stroke="'+ink+'" stroke-width="7"/>';
  // Pointy Devil Ears
  s+='<polygon points="-108,-18 -156,-42 -118,16" fill="#ef4444" stroke="'+ink+'" stroke-width="7" stroke-linejoin="round"/>';
  s+='<polygon points="108,-18 156,-42 118,16" fill="#ef4444" stroke="'+ink+'" stroke-width="7" stroke-linejoin="round"/>';
  // Round Red Head
  s+='<circle cx="0" cy="-36" r="118" fill="#ef4444" stroke="'+ink+'" stroke-width="8"/>';
  // Two Curved Golden Devil Horns
  s+='<path d="M-74 -128 Q-118 -178 -72 -226 Q-56 -172 -24 -144 Z" fill="#facc15" stroke="'+ink+'" stroke-width="7" stroke-linejoin="round"/>';
  s+='<path d="M74 -128 Q118 -178 72 -226 Q56 -172 24 -144 Z" fill="#facc15" stroke="'+ink+'" stroke-width="7" stroke-linejoin="round"/>';

  // Facial expression: Cocky Smirk -> Shocked -> Waterfall Crying!
  if(t<0.38){
    // Cocky smirk (Image 2!)
    s+='<circle cx="-42" cy="-34" r="24" fill="#fffefa" stroke="'+ink+'" stroke-width="6"/>';
    s+='<circle cx="42" cy="-34" r="24" fill="#fffefa" stroke="'+ink+'" stroke-width="6"/>';
    s+='<circle cx="-36" cy="-34" r="10" fill="'+ink+'"/><circle cx="36" cy="-34" r="10" fill="'+ink+'"/>';
    s+='<path d="M-72 -68 L-14 -54 M14 -54 L72 -68" stroke="'+ink+'" stroke-width="8" stroke-linecap="round"/>';
    s+='<path d="M-36 16 Q8 48 48 6 Q18 16 -36 16 Z" fill="#fffefa" stroke="'+ink+'" stroke-width="6"/>';
  }else if(t<0.48){
    // Shocked!
    s+='<circle cx="-42" cy="-30" r="26" fill="#fffefa" stroke="'+ink+'" stroke-width="6"/>';
    s+='<circle cx="42" cy="-30" r="26" fill="#fffefa" stroke="'+ink+'" stroke-width="6"/>';
    s+='<circle cx="-42" cy="-30" r="6" fill="'+ink+'"/><circle cx="42" cy="-30" r="6" fill="'+ink+'"/>';
    s+='<ellipse cx="0" cy="24" rx="22" ry="26" fill="#3c1d33" stroke="'+ink+'" stroke-width="6"/>';
  }else{
    // Sobbing with waterfall aqua tears!
    s+='<path d="M-74 -44 L-22 -28 L-68 -10 M74 -44 L22 -28 L68 -10" fill="none" stroke="'+ink+'" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>';
    s+='<path d="M-54 36 C-58 4 -18 -8 0 6 C18 -8 58 4 54 36 C36 22 -36 22 -54 36 Z" fill="#3c1d33" stroke="'+ink+'" stroke-width="7"/>';
    s+='<path d="M-34 32 Q0 12 34 32 Z" fill="#ff7880"/>';
    if(flow>0){
      for(const side of [-1,1]){
        let tx=side*48, ty=-20, bx=tx+side*flow*36, by=ty+(190-ty)*flow;
        s+='<path d="M'+tx+' '+ty+' Q'+n(tx+side*22)+' '+n(ty+58*flow)+' '+n(bx)+' '+n(by)+'" fill="none" stroke="'+aqua+'" stroke-width="'+n(22*flow+6)+'" stroke-linecap="round"/>';
      }
      s+='<ellipse cx="0" cy="172" rx="'+n(145*flow)+'" ry="16" fill="'+aqua+'" opacity=".92"/>';
    }
  }

  // Giant Slammed「下课！」Forehead Sticker/Stamp!
  if(stampIn>0){
    let stScale=1+(1-stampIn)*1.8;
    let stY=-108-(1-stampIn)*160;
    s+='<g transform="translate(8,'+n(stY)+') rotate(-11) scale('+n(stScale)+')">';
    s+='<rect x="-92" y="-36" width="184" height="72" rx="10" fill="#fef08a" stroke="#dc2626" stroke-width="8"/>';
    s+='<rect x="-82" y="-26" width="164" height="52" rx="6" fill="none" stroke="#dc2626" stroke-width="3" stroke-dasharray="8 4"/>';
    s+='<text x="0" y="14" text-anchor="middle" font-family="SmileySans,Microsoft YaHei,sans-serif" font-size="42" font-weight="900" fill="#dc2626" letter-spacing="4">下 课 ！</text>';
    s+='</g>';
    if(hit>0.2){
      s+='<g transform="translate(8,-108)" stroke="#fffefa" stroke-width="7" stroke-linecap="round">';
      s+='<line x1="-118" y1="-22" x2="-152" y2="-44"/><line x1="118" y1="-22" x2="152" y2="-44"/>';
      s+='<line x1="-114" y1="26" x2="-148" y2="42"/><line x1="114" y1="26" x2="148" y2="42"/></g>';
    }
  }
  s+='</g>';

  // 5. Giant Spiral Flip Calendar「任职天数」on Left of Desk!
  s+='<g transform="translate(194,302) rotate(-5)">';
  s+='<rect x="-112" y="-128" width="224" height="236" rx="18" fill="#fffefa" stroke="'+ink+'" stroke-width="8"/>';
  s+='<path d="M-112 -64 H112 V-110 Q112 -128 94 -128 H-94 Q-112 -128 -112 -110 Z" fill="#ef4444" stroke="'+ink+'" stroke-width="7"/>';
  for(const rx of [-72,-38,38,72]){
    s+='<rect x="'+(rx-7)+'" y="-148" width="14" height="36" rx="7" fill="#cbd5e1" stroke="'+ink+'" stroke-width="5"/>';
  }
  s+='<text x="0" y="-84" text-anchor="middle" font-family="SmileySans,Microsoft YaHei,sans-serif" font-size="28" font-weight="800" fill="#fffefa" letter-spacing="3">任职天数</text>';
  s+='<text x="0" y="54" text-anchor="middle" font-family="BarlowCondensed,Impact,sans-serif" font-size="112" font-weight="900" fill="'+(t>=.42?'#dc2626':ink)+'">'+dayNum+'</text>';
  s+='<line x1="-72" y1="82" x2="72" y2="82" stroke="#cbd5e1" stroke-width="4" stroke-linecap="round"/>';
  s+='</g>';

  // 6. Press Microphones (LIVE & TV)
  s+='<g transform="translate(114,432)"><line x1="0" y1="30" x2="18" y2="-38" stroke="'+ink+'" stroke-width="10" stroke-linecap="round"/>';
  s+='<rect x="-18" y="-76" width="54" height="44" rx="10" transform="rotate(-18)" fill="#fffefa" stroke="'+ink+'" stroke-width="6"/>';
  s+='<text x="12" y="-48" text-anchor="middle" transform="rotate(-18)" font-family="Arial Black,sans-serif" font-size="14" fill="'+ink+'">LIVE</text></g>';
  s+='<g transform="translate(830,432)"><line x1="0" y1="30" x2="-18" y2="-38" stroke="'+ink+'" stroke-width="10" stroke-linecap="round"/>';
  s+='<rect x="-36" y="-76" width="54" height="44" rx="10" transform="rotate(18)" fill="#facc15" stroke="'+ink+'" stroke-width="6"/>';
  s+='<text x="-10" y="-48" text-anchor="middle" transform="rotate(18)" font-family="Arial Black,sans-serif" font-size="15" fill="'+ink+'">TV</text></g>';
  return s;
}

function playCustomStage(cfg){
  let fn=cfg.onCover,done=false;
  function cover(){if(done)return;done=true;if(fn)fn()}
  if(running)running();
  if(typeof document==='undefined'||document.hidden||(!cfg.force&&root.matchMedia?.('(prefers-reduced-motion: reduce)').matches)){cover();return Promise.resolve()}
  if(typeof root.forceHideGameNow==='function')root.forceHideGameNow();

  const ms=Math.max(1200,Number(cfg.duration)||3800);
  const host=document.createElement('div');
  const shadow=host.attachShadow({mode:'closed'});
  host.style.cssText='position:fixed;inset:0;z-index:2147483646;overflow:hidden;cursor:pointer;will-change:clip-path,opacity';
  host.setAttribute('role','button');host.setAttribute('aria-label','跳过转场');

  shadow.innerHTML=`<style>
    *{box-sizing:border-box}
    .cs-stage{
      position:fixed;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;
      padding:24px 28px 28px;overflow:hidden;background:${cfg.bg};color:${cfg.fg||paper};
      font-family:"SmileySans","Smiley Sans","Segoe UI","Microsoft YaHei",sans-serif;
    }
    .cs-frame{
      position:relative;z-index:3;width:min(88vw,1080px);max-height:74vh;aspect-ratio:16/9;
      border-radius:22px;overflow:hidden;border:5px solid ${ink};
      box-shadow:0 26px 64px rgba(0,0,0,.55),0 0 0 3px rgba(255,255,255,.22);
      animation:artPop .36s cubic-bezier(.16,1,.3,1) both;
    }
    .cs-frame svg{width:100%;height:100%;display:block}
    .cs-hud{
      position:relative;z-index:4;width:min(88vw,1080px);margin-top:14px;
      display:flex;flex-direction:column;gap:10px;
    }
    .cs-row{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap}
    .cs-title{font-size:clamp(20px,2.5vw,28px);font-weight:900;letter-spacing:1.4px;text-shadow:0 3px 12px rgba(0,0,0,.35)}
    .cs-skip{font-size:12px;font-weight:700;opacity:.82;padding:4px 12px;border-radius:999px;border:1.5px solid currentColor}
    .cs-bar{width:100%;height:6px;border-radius:999px;background:rgba(0,0,0,.28);overflow:hidden}
    .cs-fill{height:100%;width:0%;border-radius:999px;background:${cfg.barColor||'#facc15'}}
    @keyframes artPop{from{opacity:0;transform:scale(.92) translateY(16px)}to{opacity:1;transform:none}}
  </style>
  <div class="cs-stage">
    <div class="cs-frame"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 540" preserveAspectRatio="xMidYMid slice"></svg></div>
    <div class="cs-hud">
      <div class="cs-row">
        <span class="cs-title">${cfg.title}</span>
        <span class="cs-skip">点击跳过 · Esc</span>
      </div>
      <div class="cs-bar"><div class="cs-fill"></div></div>
    </div>
  </div>`;

  const screen=shadow.querySelector('.cs-frame svg');
  const fill=shadow.querySelector('.cs-fill');
  document.body.appendChild(host);

  return new Promise(resolve=>{
    let id,closed=false,start=performance.now(),timer;
    function finish(){
      if(closed)return;closed=true;clearTimeout(timer);cancelAnimationFrame(id);
      host.remove();document.removeEventListener('keydown',esc,true);document.removeEventListener('visibilitychange',hidden);
      running=null;cover();resolve();
    }
    function esc(e){if(e.key==='Escape'){e.preventDefault();e.stopPropagation();finish()}}
    function hidden(){if(document.hidden)finish()}
    function step(ts){
      let t=cut((ts-start)/ms);
      if(t<.09){
        let e=ramp(t,0,.09);
        host.style.clipPath=`polygon(0% 0%, ${(e*124).toFixed(1)}% 0%, ${(e*124-24).toFixed(1)}% 100%, 0% 100%)`;
      }else if(t>.90){
        let e=ramp(t,.90,1);
        host.style.clipPath=`polygon(${(e*124).toFixed(1)}% 0%, 100% 0%, 100% 100%, ${(e*124-24).toFixed(1)}% 100%)`;
      }else{
        host.style.clipPath='none';
      }
      if(t>=.12)cover();
      let p=cut((t-.04)/.86);
      fill.style.width=(Math.min(100,p*100)).toFixed(1)+'%';
      screen.innerHTML=cfg.render(p);
      if(t>=1)finish();else id=requestAnimationFrame(step);
    }
    running=finish;host.onclick=finish;
    document.addEventListener('keydown',esc,true);
    document.addEventListener('visibilitychange',hidden);
    timer=setTimeout(finish,ms+400);
    id=requestAnimationFrame(step);
  });
}

function playCr7(options={}){
  return playCustomStage({
    bg:'radial-gradient(ellipse 80% 80% at 50% 42%,#15803d 0%,#064e3b 62%,#022c22 100%)',
    fg:'#fef08a',
    barColor:'#facc15',
    title:'👴 菲利克斯护驾中 · 阿伟罗今天进球了吗？',
    duration:options.duration||4300,
    force:options.force,
    onCover:options.onCover,
    render:cr7Frame
  });
}
function playUtd(options={}){
  return playCustomStage({
    bg:'radial-gradient(ellipse 80% 80% at 50% 42%,#dc2626 0%,#991b1b 60%,#450a0a 100%)',
    fg:'#fffefa',
    barColor:'#facc15',
    title:'👹 老特拉福德发布会 · 曼联今天换帅了吗？',
    duration:options.duration||3600,
    force:options.force,
    onCover:options.onCover,
    render:utdFrame
  });
}

const api={play,playCr7,playUtd,launchIntro,flashWipe,frame,cr7Frame,utdFrame,svg,skip:()=>{if(running)running()}};
if(typeof module!=='undefined'&&module.exports)module.exports=api;
if(typeof window!=='undefined')root.SevenMotion=api;
})(globalThis);

/* Tauri App Transition Hook — Full-screen module-colored transitions on Hub <-> 赌你妈 + CR7/ManUtd + 足一把 */
if(typeof window!=='undefined')(function(w){
  const original=w.runSceneTransition;
  if(typeof original!=='function'||original.sevenHook||!w.SevenMotion)return;
  function transition(key,apply){
    const enteringBet=key==='betting'&&document.body.classList.contains('hub-mode');
    const leavingBet=typeof key==='string'&&key.startsWith('hub:')&&document.body.classList.contains('betting-mode');
    const enteringGame=key==='hub:game'&&document.body.classList.contains('hub-mode');
    const enteringCr7=key==='hub:cr7'&&document.body.classList.contains('hub-mode');
    const enteringUtd=key==='hub:utd'&&document.body.classList.contains('hub-mode');
    if(!enteringBet&&!leavingBet&&!enteringGame&&!enteringCr7&&!enteringUtd)return original.apply(this,arguments);
    const instantCommit=()=>{
      if(typeof w.clearAllStageExits==='function')w.clearAllStageExits();
      if(typeof apply==='function')apply();
    };
    if(document.hidden||w.matchMedia?.('(prefers-reduced-motion: reduce)').matches)return instantCommit();
    if(enteringBet){
      return w.SevenMotion.play('loss',{duration:1680,onCover:instantCommit});
    }
    if(leavingBet){
      return w.SevenMotion.play('kick',{duration:1480,onCover:instantCommit});
    }
    if(enteringCr7){
      return w.SevenMotion.playCr7({duration:4300,onCover:instantCommit});
    }
    if(enteringUtd){
      return w.SevenMotion.playUtd({duration:3600,onCover:instantCommit});
    }
    if(enteringGame){
      return w.SevenMotion.flashWipe({bg:'#059669',fg:'#ecfdf5',icon:'⚽',title:'足一把 · 猜球员',sub:'DAILY FOOTBALL QUIZ',duration:460,onDone:instantCommit});
    }
    return original.apply(this,arguments);
  }
  transition.sevenHook=true;
  w.runSceneTransition=transition;
})(window);

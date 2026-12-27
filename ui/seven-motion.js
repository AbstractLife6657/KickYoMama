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
          <img class="fs-logo" src="${isInitGreen?'assets/brand/KYM-7.webp':'assets/brand/BYM-7.webp'}" alt="">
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
          logo.src=wantGreen?'assets/brand/KYM-7.webp':'assets/brand/BYM-7.webp';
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
          <img class="li-badge" src="assets/brand/kym-badge.webp" alt="">
          <img class="li-word" src="assets/brand/KYM-7.webp" alt="踢你妈">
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
          <img class="li-word" src="assets/brand/BYM-7.webp" alt="赌你妈">
          <img class="li-badge" src="assets/brand/bym-badge.webp" alt="">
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
  const dual=document.documentElement.classList.contains('bym-enabled');
  if(!dual){
    rightEl.remove(); seamEl.remove(); coreEl.remove();
    Object.assign(leftEl.style,{clipPath:'none',alignItems:'center',padding:'0'});
  }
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
      if(dual)lossSvg.innerHTML=frame(animP,'loss',true);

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
// SATIRICAL ANIMATION 1 (v2): 菲利克斯扶着拄拐阿伟罗走向点球点 (960x540)
// ================================================================
function cr7Frame(t){
  t=cut(t);
  let walkP=ramp(t,0,.58);
  let kickP=ramp(t,.64,.76);
  let shotP=ramp(t,.73,.88);
  let celeP=ramp(t,.80,.95);
  let bob=t<.58?Math.sin(t*40)*4.5:0;
  let stepA=t<.58?Math.sin(t*40)*13:0;
  let stepB=t<.58?Math.sin(t*40+Math.PI)*13:0;

  // Felix on the LEFT behind CR7, supporting CR7's cane arm toward penalty spot (x=635, y=428)
  let fx=110+walkP*185-(ramp(t,.58,.70)*36);
  let fy=276+Math.sin(t*40+1.1)*(t<.58?3.5:0);
  let cx=292+walkP*235;
  let cy=268+bob;

  // Ball sits on penalty spot (635,428), then rockets into top-left of goal (665,134)
  let bx=635+shotP*36;
  let by=428-shotP*290-Math.sin(shotP*Math.PI)*34;
  let bScale=1-shotP*0.34;

  // Goalkeeper dives the wrong way (right)
  let gkX=766+shotP*92;
  let gkY=198+shotP*36;
  let gkRot=shotP*66;
  let gkWave=Math.sin(t*34)*10*(1-shotP);

  let s='';
  // 1. Bright Mint-Emerald Comic Stadium & Stands
  s+='<rect width="960" height="540" fill="#34d399"/>';
  s+='<path d="M0 0 H960 V142 Q480 176 0 142 Z" fill="#2cc88d"/>';
  s+='<path d="M0 58 Q480 96 960 58 V178 Q480 206 0 178 Z" fill="#1fa978"/>';
  s+='<path d="M0 164 Q480 194 960 164 V234 H0 Z" fill="#17916a"/>';
  // Stadium architectural ribs & crowd dots
  s+='<path d="M0 72 Q480 108 960 72 M0 162 Q480 190 960 162" fill="none" stroke="#a7f3d0" stroke-width="5" opacity=".82"/>';
  for(let r=0;r<3;r++){
    for(let c=0;c<22;c++){
      let dx=20+c*44+(r%2)*18, dy=20+r*22+Math.sin((c/21)*Math.PI)*18;
      s+='<circle cx="'+dx+'" cy="'+n(dy)+'" r="4.8" fill="#6ee7b7" opacity=".72"/>';
    }
  }
  for(let c=0;c<18;c++){
    let dx=34+c*52, dy=118+Math.sin((c/17)*Math.PI)*20;
    s+='<circle cx="'+dx+'" cy="'+n(dy)+'" r="4.4" fill="#a7f3d0" opacity=".62"/>';
  }

  // 2. Mint-Turquoise Striped Pitch & Crisp White Lines
  s+='<rect y="232" width="960" height="308" fill="#5eead4"/>';
  for(let i=0;i<5;i++){
    s+='<rect y="'+(232+i*62)+'" width="960" height="31" fill="#43d9ad" opacity=".52"/>';
  }
  s+='<line x1="0" y1="234" x2="960" y2="234" stroke="#ecfdf5" stroke-width="5"/>';
  s+='<path d="M558 234 L506 322 H960" fill="none" stroke="#ecfdf5" stroke-width="5"/>';
  s+='<line x1="0" y1="462" x2="960" y2="462" stroke="#ecfdf5" stroke-width="5" opacity=".92"/>';
  s+='<ellipse cx="635" cy="456" rx="58" ry="15" fill="#fff" opacity=".95"/>';

  // 3. Big White Goal Frame + Teal Grid Net + Angry Goalkeeper
  s+='<g transform="translate(612,74)">';
  s+='<rect x="8" y="8" width="292" height="194" rx="8" fill="#0f766e" opacity=".86"/>';
  for(let gx=26;gx<296;gx+=20)s+='<line x1="'+gx+'" y1="8" x2="'+gx+'" y2="202" stroke="#5eead4" stroke-width="2.2" opacity=".46"/>';
  for(let gy=26;gy<202;gy+=19)s+='<line x1="8" y1="'+gy+'" x2="300" y2="'+gy+'" stroke="#5eead4" stroke-width="2.2" opacity=".46"/>';
  s+='<path d="M300 12 L332 204 H300 Z" fill="#99f6e4" opacity=".6" stroke="'+ink+'" stroke-width="5"/>';
  s+='<path d="M8 204 V14 Q8 8 16 8 H292 Q300 8 300 14 V204" fill="none" stroke="'+ink+'" stroke-width="18"/>';
  s+='<path d="M8 204 V14 Q8 8 16 8 H292 Q300 8 300 14 V204" fill="none" stroke="#fff" stroke-width="9"/>';
  s+='</g>';

  // Angry Goalkeeper (yellow jersey, furrowed brows!)
  s+='<g transform="translate('+n(gkX)+','+n(gkY)+') rotate('+n(gkRot)+')">';
  s+='<ellipse cx="0" cy="70" rx="38" ry="9" fill="#0d9488" opacity=".55"/>';
  s+='<path d="M-12 36 L-18 62 M12 36 L18 62" stroke="'+ink+'" stroke-width="9" stroke-linecap="round"/>';
  s+='<rect x="-22" y="-2" width="44" height="42" rx="8" fill="#fbbf24" stroke="'+ink+'" stroke-width="6"/>';
  s+='<path d="M-22 10 L-46 '+n(-2+gkWave)+' M22 10 L46 '+n(-2-gkWave)+'" stroke="'+ink+'" stroke-width="8" stroke-linecap="round"/>';
  s+='<circle cx="-48" cy="'+n(-4+gkWave)+'" r="10" fill="#fff" stroke="'+ink+'" stroke-width="5"/>';
  s+='<circle cx="48" cy="'+n(-4-gkWave)+'" r="10" fill="#fff" stroke="'+ink+'" stroke-width="5"/>';
  s+='<circle cx="0" cy="-28" r="28" fill="#fffefa" stroke="'+ink+'" stroke-width="6"/>';
  s+='<path d="M-14 -38 L-3 -31 M14 -38 L3 -31" stroke="'+ink+'" stroke-width="4.5" stroke-linecap="round"/>';
  s+='<circle cx="-9" cy="-27" r="3.4" fill="'+ink+'"/><circle cx="9" cy="-27" r="3.4" fill="'+ink+'"/>';
  if(shotP>0.1)s+='<ellipse cx="0" cy="-12" rx="7" ry="9" fill="'+ink+'"/>';
  else s+='<line x1="-9" y1="-13" x2="9" y2="-13" stroke="'+ink+'" stroke-width="4.5" stroke-linecap="round"/>';
  s+='</g>';

  // 4. Worried João Félix (#11 White Away Jersey) on the LEFT supporting CR7!
  s+='<g transform="translate('+n(fx)+','+n(fy)+')">';
  s+='<ellipse cx="4" cy="186" rx="72" ry="12" fill="#0f766e" opacity=".4"/>';
  // Legs & boots
  s+='<path d="M-22 118 L'+n(-26+stepB*.5)+' 152 L'+n(-20+stepB*.9)+' 174" fill="none" stroke="'+ink+'" stroke-width="11" stroke-linecap="round"/>';
  s+='<path d="M24 118 L'+n(28+stepA*.5)+' 152 L'+n(24+stepA*.9)+' 174" fill="none" stroke="'+ink+'" stroke-width="11" stroke-linecap="round"/>';
  s+='<rect x="'+n(-34+stepB*.9)+'" y="168" width="34" height="15" rx="6" fill="'+ink+'" stroke="#facc15" stroke-width="2"/>';
  s+='<rect x="'+n(12+stepA*.9)+'" y="168" width="34" height="15" rx="6" fill="'+ink+'" stroke="#facc15" stroke-width="2"/>';
  // White Shorts + #11
  s+='<path d="M-46 82 H46 L54 124 H-54 Z" fill="#f1f5f9" stroke="'+ink+'" stroke-width="7"/>';
  s+='<text x="20" y="116" font-family="Impact,Arial Black,sans-serif" font-size="18" font-weight="900" fill="#991b1b">11</text>';
  // Left Arm down worried
  s+='<path d="M-54 34 L-84 '+n(64+Math.sin(t*24)*6)+'" fill="none" stroke="'+ink+'" stroke-width="11" stroke-linecap="round"/>';
  s+='<circle cx="-87" cy="'+n(67+Math.sin(t*24)*6)+'" r="11" fill="#fffefa" stroke="'+ink+'" stroke-width="5"/>';
  // Right Arm reaching out to steady CR7's walking cane!
  let reachX=Math.min(138,(cx-fx)-64), reachY=(cy-fy)+52;
  s+='<path d="M54 34 Q'+n(reachX*0.55)+' 52 '+n(reachX)+' '+n(reachY)+'" fill="none" stroke="'+ink+'" stroke-width="11" stroke-linecap="round"/>';
  // White Portugal Away Jersey (#11 + red-teal pattern + crest)
  s+='<path d="M-58 8 L-84 34 L-58 56 L-48 48 V86 H48 V48 L58 56 L84 34 L58 8 Z" fill="#f8fafc" stroke="'+ink+'" stroke-width="7" stroke-linejoin="round"/>';
  s+='<path d="M-44 26 L44 46 L44 64 L-44 44 Z" fill="#cbd5e1" opacity=".55"/>';
  s+='<text x="-6" y="72" text-anchor="middle" font-family="Impact,Arial Black,sans-serif" font-size="48" font-weight="900" fill="#b91c1c">11</text>';
  s+='<path d="M22 22 H38 V36 Q30 44 22 36 Z" fill="#dc2626" stroke="#facc15" stroke-width="2.5"/>';
  // Large Round White Head + Fluffy Dark Curly Hair + Worried Sad Face
  s+='<circle cx="0" cy="-48" r="68" fill="#fffefa" stroke="'+ink+'" stroke-width="8"/>';
  s+='<path d="M-68 -56 Q-84 -92 -52 -106 Q-38 -134 -6 -122 Q22 -140 48 -114 Q78 -108 72 -68 Q56 -84 32 -78 Q10 -94 -16 -76 Q-44 -90 -68 -56 Z" fill="#1e293b" stroke="'+ink+'" stroke-width="7"/>';
  s+='<path d="M-34 -54 Q-20 -66 -8 -58 M8 -58 Q20 -66 34 -54" fill="none" stroke="'+ink+'" stroke-width="5.5" stroke-linecap="round"/>';
  s+='<circle cx="-20" cy="-40" r="6.5" fill="'+ink+'"/><circle cx="20" cy="-40" r="6.5" fill="'+ink+'"/>';
  s+='<path d="M-16 -12 Q0 -26 16 -12" fill="none" stroke="'+ink+'" stroke-width="5.5" stroke-linecap="round"/>';
  s+='</g>';

  // 5. Exhausted Grandpa CR7 (#7 Portugal Split Jersey + Swept Grey Hair + Sweat + Cane)
  let crLean=t<.58?5:(celeP>0.15?Math.sin(celeP*Math.PI)*-14:0);
  let crLegKick=kickP>0?Math.sin(kickP*Math.PI)*56:0;
  s+='<g transform="translate('+n(cx)+','+n(cy)+') rotate('+n(crLean)+')">';
  s+='<ellipse cx="0" cy="186" rx="76" ry="13" fill="#0f766e" opacity=".45"/>';
  // Wooden Walking Cane (on CR7's left/rear side, held by both CR7 & Felix!)
  let caneTilt=t<.58?Math.sin(t*40)*8:-6;
  s+='<g transform="translate(-74,56) rotate('+n(caneTilt)+')">';
  s+='<path d="M-14 0 Q-16 -22 4 -22 Q18 -22 16 -2 V126" fill="none" stroke="'+ink+'" stroke-width="20" stroke-linecap="round"/>';
  s+='<path d="M-14 0 Q-16 -22 4 -22 Q18 -22 16 -2 V126" fill="none" stroke="#d97706" stroke-width="10" stroke-linecap="round"/>';
  s+='<rect x="9" y="114" width="14" height="16" rx="4" fill="'+ink+'"/>';
  s+='</g>';
  // Legs & boots
  s+='<path d="M-22 114 L'+n(-26+stepA*.5)+' 148 L'+n(-22+stepA*.8)+' 174" fill="none" stroke="'+ink+'" stroke-width="12" stroke-linecap="round"/>';
  s+='<path d="M22 114 L'+n(26+stepB*.5+crLegKick*.5)+' '+n(148-crLegKick*.35)+' L'+n(28+stepB*.8+crLegKick)+' '+n(174-crLegKick*.55)+'" fill="none" stroke="'+ink+'" stroke-width="12" stroke-linecap="round"/>';
  s+='<rect x="'+n(-38+stepA*.8)+'" y="166" width="36" height="16" rx="6" fill="'+ink+'" stroke="#facc15" stroke-width="2.5"/>';
  s+='<rect x="'+n(14+stepB*.8+crLegKick)+'" y="'+n(166-crLegKick*.55)+'" width="36" height="16" rx="6" fill="'+ink+'" stroke="#facc15" stroke-width="2.5"/>';
  // Dark Green Shorts + Gold 7
  s+='<path d="M-48 80 H48 L56 122 H-56 Z" fill="#065f46" stroke="'+ink+'" stroke-width="7"/>';
  s+='<text x="24" y="112" font-family="Impact,Arial Black,sans-serif" font-size="18" font-weight="900" fill="#facc15">7</text>';
  // Left Arm gripping walking cane
  s+='<path d="M-50 26 L-72 56" fill="none" stroke="'+ink+'" stroke-width="12" stroke-linecap="round"/>';
  s+='<circle cx="-74" cy="56" r="12" fill="#fffefa" stroke="'+ink+'" stroke-width="5"/>';
  // Right Arm with Yellow Captain Armband 'C'
  s+='<path d="M52 26 L76 '+n(46-(celeP>0.15?28:0))+'" fill="none" stroke="'+ink+'" stroke-width="12" stroke-linecap="round"/>';
  s+='<g transform="translate(62,32) rotate(28)"><rect x="-12" y="-12" width="24" height="24" rx="4" fill="#facc15" stroke="'+ink+'" stroke-width="4.5"/>';
  s+='<text x="0" y="6" text-anchor="middle" font-family="Arial Black,sans-serif" font-size="15" font-weight="900" fill="'+ink+'">C</text></g>';
  s+='<circle cx="78" cy="'+n(48-(celeP>0.15?28:0))+'" r="12" fill="#fffefa" stroke="'+ink+'" stroke-width="5"/>';
  // Detailed Portugal Red/Green Diagonal Split Jersey + Gold #7 + Crest
  s+='<path d="M-58 4 L-82 30 L-56 50 L-48 42 V84 H48 V42 L56 50 L82 30 L58 4 Z" fill="#dc2626" stroke="'+ink+'" stroke-width="7" stroke-linejoin="round"/>';
  s+='<path d="M-45 36 L45 62 V81 H-45 Z" fill="#065f46"/>';
  s+='<text x="-6" y="70" text-anchor="middle" font-family="Impact,Arial Black,sans-serif" font-size="48" font-weight="900" fill="#facc15" stroke="'+ink+'" stroke-width="2">7</text>';
  s+='<path d="M22 26 H38 V40 Q30 48 22 40 Z" fill="#dc2626" stroke="#facc15" stroke-width="2.5"/>';
  // Large Round White Head + Swept Silver-Grey Hair + Cyan Sweat Drops + Tired Strained Face
  s+='<circle cx="0" cy="-48" r="70" fill="#fffefa" stroke="'+ink+'" stroke-width="8"/>';
  s+='<path d="M-70 -62 Q-68 -108 -22 -116 Q16 -136 52 -112 Q84 -106 72 -58 Q46 -78 16 -70 Q-16 -88 -46 -64 Z" fill="#cbd5e1" stroke="'+ink+'" stroke-width="7"/>';
  // Two Cyan Sweat Drops
  s+='<path d="M-64 -128 Q-76 -104 -64 -96 Q-52 -104 -64 -128 Z" fill="#38bdf8" stroke="'+ink+'" stroke-width="4.5"/>';
  s+='<path d="M-84 -102 Q-92 -86 -84 -80 Q-76 -86 -84 -102 Z" fill="#7dd3fc" stroke="'+ink+'" stroke-width="4"/>';
  // Strained Eyebrows + Half-Closed Eyes + Open Gasping Mouth
  s+='<path d="M-38 -64 Q-20 -72 -6 -62 M10 -62 Q24 -72 42 -64" fill="none" stroke="'+ink+'" stroke-width="6" stroke-linecap="round"/>';
  s+='<path d="M-34 -46 L-10 -42 M12 -42 L36 -46" stroke="'+ink+'" stroke-width="6.5" stroke-linecap="round"/>';
  s+='<circle cx="-22" cy="-42" r="5" fill="'+ink+'"/><circle cx="24" cy="-42" r="5" fill="'+ink+'"/>';
  s+='<path d="M-16 -12 Q0 -26 18 -10 Q0 -4 -16 -12 Z" fill="#fb7185" stroke="'+ink+'" stroke-width="5.5"/>';
  s+='</g>';

  // 6. Football on Penalty Spot -> Rockets into Goal!
  s+='<g transform="translate('+n(bx)+','+n(by)+') scale('+n(bScale)+')">';
  s+='<circle cx="0" cy="0" r="34" fill="#fffefa" stroke="'+ink+'" stroke-width="7"/>';
  s+='<polygon points="0,-15 15,-5 9,12 -9,12 -15,-5" fill="'+ink+'"/>';
  s+='<path d="M0 -15 V-32 M15 -5 L31 -10 M9 12 L20 27 M-9 12 L-20 27 M-15 -5 L-31 -10" stroke="'+ink+'" stroke-width="4"/>';
  s+='</g>';

  // 7. Comic SIUUU!! Banner on Goal
  if(celeP>0.05){
    let sc=Math.min(1.06,celeP*2.2);
    s+='<g transform="translate(480,96) scale('+n(sc)+')">';
    s+='<polygon points="-196,-38 -150,-52 -106,-40 -38,-58 42,-42 122,-56 196,-36 176,4 200,42 110,48 20,58 -70,46 -174,50 -166,8" fill="#facc15" stroke="'+ink+'" stroke-width="7" stroke-linejoin="round"/>';
    s+='<text x="0" y="14" text-anchor="middle" font-family="SmileySans,Impact,Microsoft YaHei,sans-serif" font-size="38" font-weight="900" font-style="italic" fill="#dc2626" stroke="'+ink+'" stroke-width="2">点球 +1 · SIUUU!!</text>';
    s+='</g>';
  }
  return s;
}

// ================================================================
// SATIRICAL ANIMATION 2 (v2): 红魔手持三叉戟与任职日历 -> 下课大哭 (960x540)
// ================================================================
function utdFrame(t){
  t=cut(t);
  let stampIn=ramp(t,.28,.40);
  let hit=Math.max(0,1-Math.abs(t-.41)/.06);
  let cry=ramp(t,.46,.62);
  let flow=ramp(t,.52,.74);
  let shakeX=hit*15*Math.sin(t*180)+cry*3.5*Math.sin(t*64);
  let shakeY=hit*11*Math.cos(t*160)+cry*4*Math.cos(t*55);
  let dayNum=t<.42?String(Math.min(30,Math.floor(1+t*70))).padStart(2,'0'):'00';

  let s='';
  // 1. Vibrant Crimson-Red Radial Sunburst Comic Backdrop + Corner Halftone Dots
  s+='<rect width="960" height="540" fill="#ef4444"/>';
  for(let i=0;i<16;i++){
    if(i%2===0){
      let a1=(i/16)*Math.PI*2, a2=((i+1)/16)*Math.PI*2;
      let x1=440+Math.cos(a1)*820, y1=260+Math.sin(a1)*820;
      let x2=440+Math.cos(a2)*820, y2=260+Math.sin(a2)*820;
      s+='<polygon points="440,260 '+n(x1)+','+n(y1)+' '+n(x2)+','+n(y2)+'" fill="#dc2626" opacity=".55"/>';
    }
  }
  // Halftone comic dots top-left & top-right
  for(let r=0;r<5;r++){
    for(let c=0;c<12;c++){
      let rad=Math.max(2,5.5-r*0.9);
      s+='<circle cx="'+(18+c*24)+'" cy="'+(18+r*22)+'" r="'+n(rad)+'" fill="#991b1b" opacity=".48"/>';
      s+='<circle cx="'+(942-c*24)+'" cy="'+(18+r*22)+'" r="'+n(rad)+'" fill="#991b1b" opacity=".48"/>';
    }
  }
  // Ground shadow oval
  s+='<ellipse cx="445" cy="480" rx="355" ry="22" fill="#450a0a" opacity=".78"/>';

  // 2. Full-Body Stick-Figure Red Devil (Matches New Concept Art!)
  s+='<g transform="translate('+n(380+shakeX)+','+n(252+shakeY)+')">';
  // Curving Red Devil Tail on the left
  s+='<path d="M-42 138 Q-118 164 -136 122 Q-148 92 -118 82" fill="none" stroke="'+ink+'" stroke-width="18" stroke-linecap="round"/>';
  s+='<path d="M-42 138 Q-118 164 -136 122 Q-148 92 -118 82" fill="none" stroke="#dc2626" stroke-width="9" stroke-linecap="round"/>';
  s+='<polygon points="-108,68 -134,82 -112,98" fill="#facc15" stroke="'+ink+'" stroke-width="5" stroke-linejoin="round"/>';

  // Stick Legs & Black Football Boots
  s+='<path d="M-36 154 L-48 212 M36 154 L48 212" stroke="'+ink+'" stroke-width="14" stroke-linecap="round"/>';
  s+='<rect x="-86" y="204" width="52" height="22" rx="10" fill="'+ink+'" stroke="#facc15" stroke-width="2.5"/>';
  s+='<rect x="34" y="204" width="52" height="22" rx="10" fill="'+ink+'" stroke="#facc15" stroke-width="2.5"/>';

  // Red Tunic Body with Yellow UNITED Badge
  s+='<path d="M-66 86 H66 L76 164 H-76 Z" fill="#dc2626" stroke="'+ink+'" stroke-width="8" stroke-linejoin="round"/>';
  s+='<rect x="-46" y="106" width="92" height="34" rx="6" fill="#facc15" stroke="'+ink+'" stroke-width="5"/>';
  s+='<text x="0" y="130" text-anchor="middle" font-family="Arial Black,Impact,sans-serif" font-size="18" font-weight="900" fill="'+ink+'" letter-spacing="1">UNITED</text>';

  // Left Arm holding Giant Golden Pitchfork!
  let forkTilt=ramp(t,.40,.54)*20;
  s+='<path d="M-66 112 Q-138 130 -184 92" fill="none" stroke="'+ink+'" stroke-width="18" stroke-linecap="round"/>';
  s+='<path d="M-66 112 Q-138 130 -184 92" fill="none" stroke="#fffefa" stroke-width="8" stroke-linecap="round"/>';
  s+='<g transform="translate(-214,68) rotate('+n(-10-forkTilt)+')">';
  s+='<line x1="0" y1="-122" x2="0" y2="162" stroke="'+ink+'" stroke-width="20" stroke-linecap="round"/>';
  s+='<line x1="0" y1="-122" x2="0" y2="162" stroke="#facc15" stroke-width="10" stroke-linecap="round"/>';
  s+='<path d="M-58 -124 V-68 Q-58 -24 0 -24 Q58 -24 58 -68 V-124 M0 -152 V-24" fill="none" stroke="'+ink+'" stroke-width="20" stroke-linecap="round"/>';
  s+='<path d="M-58 -124 V-68 Q-58 -24 0 -24 Q58 -24 58 -68 V-124 M0 -152 V-24" fill="none" stroke="#facc15" stroke-width="10" stroke-linecap="round"/>';
  s+='<polygon points="-58,-162 -74,-120 -42,-120" fill="#facc15" stroke="'+ink+'" stroke-width="5"/>';
  s+='<polygon points="0,-184 -18,-140 18,-140" fill="#facc15" stroke="'+ink+'" stroke-width="5"/>';
  s+='<polygon points="58,-162 42,-120 74,-120" fill="#facc15" stroke="'+ink+'" stroke-width="5"/>';
  s+='</g>';
  s+='<circle cx="-188" cy="88" r="18" fill="#fffefa" stroke="'+ink+'" stroke-width="6"/>';

  // Right Arm holding up Giant Spiral Calendar!
  s+='<path d="M66 112 Q158 144 214 58" fill="none" stroke="'+ink+'" stroke-width="18" stroke-linecap="round"/>';
  s+='<path d="M66 112 Q158 144 214 58" fill="none" stroke="#fffefa" stroke-width="8" stroke-linecap="round"/>';

  // Giant White Spiral Calendar「任职天数」held on viewer's right!
  let calRot=9+hit*6;
  s+='<g transform="translate(332,-12) rotate('+n(calRot)+')">';
  s+='<rect x="-112" y="-128" width="224" height="248" rx="18" fill="#fffefa" stroke="'+ink+'" stroke-width="9"/>';
  s+='<path d="M-112 -64 H112 V-110 Q112 -128 94 -128 H-94 Q-112 -128 -112 -110 Z" fill="#facc15" stroke="'+ink+'" stroke-width="8"/>';
  for(const rx of [-72,-38,38,72]){
    s+='<rect x="'+(rx-8)+'" y="-152" width="16" height="40" rx="8" fill="#e2e8f0" stroke="'+ink+'" stroke-width="6"/>';
  }
  s+='<text x="0" y="-84" text-anchor="middle" font-family="SmileySans,Microsoft YaHei,sans-serif" font-size="30" font-weight="900" fill="'+ink+'" letter-spacing="3">任职天数</text>';
  s+='<text x="0" y="54" text-anchor="middle" font-family="BarlowCondensed,Impact,sans-serif" font-size="116" font-weight="900" fill="'+(t>=.42?'#dc2626':ink)+'">'+dayNum+'</text>';
  s+='<line x1="-74" y1="86" x2="74" y2="86" stroke="#cbd5e1" stroke-width="5" stroke-linecap="round"/>';
  s+='</g>';
  s+='<circle cx="212" cy="54" r="19" fill="#fffefa" stroke="'+ink+'" stroke-width="6"/>';

  // Red Devil Hood + Pointy Ears + Golden Horns + Big Round White Face!
  s+='<polygon points="-132,-54 -182,-76 -140,-14" fill="#dc2626" stroke="'+ink+'" stroke-width="8" stroke-linejoin="round"/>';
  s+='<polygon points="132,-54 182,-76 140,-14" fill="#dc2626" stroke="'+ink+'" stroke-width="8" stroke-linejoin="round"/>';
  s+='<circle cx="0" cy="-34" r="136" fill="#dc2626" stroke="'+ink+'" stroke-width="9"/>';
  // Golden Devil Horns
  s+='<path d="M-86 -136 Q-132 -184 -92 -232 Q-68 -178 -30 -152 Z" fill="#facc15" stroke="'+ink+'" stroke-width="8" stroke-linejoin="round"/>';
  s+='<path d="M86 -136 Q132 -184 92 -232 Q68 -178 30 -152 Z" fill="#facc15" stroke="'+ink+'" stroke-width="8" stroke-linejoin="round"/>';
  // White Inner Face Circle
  s+='<circle cx="0" cy="-24" r="102" fill="#fffefa" stroke="'+ink+'" stroke-width="8"/>';

  // Facial Expression: Cocky Smirk -> Shocked -> Waterfall Tears!
  if(t<0.38){
    s+='<path d="M-58 -68 L-12 -52 M12 -52 L58 -68" stroke="'+ink+'" stroke-width="9" stroke-linecap="round"/>';
    s+='<circle cx="-34" cy="-36" r="11" fill="'+ink+'"/><circle cx="34" cy="-36" r="11" fill="'+ink+'"/>';
    s+='<path d="M-46 6 Q4 48 54 0 Q20 12 -46 6 Z" fill="'+ink+'" stroke="'+ink+'" stroke-width="6"/>';
    s+='<path d="M-36 10 Q4 32 42 6 Z" fill="#fffefa"/>';
  }else if(t<0.48){
    s+='<circle cx="-36" cy="-34" r="18" fill="#fffefa" stroke="'+ink+'" stroke-width="6"/>';
    s+='<circle cx="36" cy="-34" r="18" fill="#fffefa" stroke="'+ink+'" stroke-width="6"/>';
    s+='<circle cx="-36" cy="-34" r="6" fill="'+ink+'"/><circle cx="36" cy="-34" r="6" fill="'+ink+'"/>';
    s+='<ellipse cx="0" cy="24" rx="22" ry="26" fill="#3c1d33" stroke="'+ink+'" stroke-width="6"/>';
  }else{
    s+='<path d="M-64 -48 L-18 -32 L-60 -14 M64 -48 L18 -32 L60 -14" fill="none" stroke="'+ink+'" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>';
    s+='<path d="M-48 34 C-52 4 -16 -8 0 6 C16 -8 52 4 48 34 C32 20 -32 20 -48 34 Z" fill="#3c1d33" stroke="'+ink+'" stroke-width="7"/>';
    s+='<path d="M-30 30 Q0 12 30 30 Z" fill="#ff7880"/>';
    if(flow>0){
      for(const side of [-1,1]){
        let tx=side*42, ty=-22, bx=tx+side*flow*34, by=ty+(240-ty)*flow;
        s+='<path d="M'+tx+' '+ty+' Q'+n(tx+side*22)+' '+n(ty+68*flow)+' '+n(bx)+' '+n(by)+'" fill="none" stroke="'+aqua+'" stroke-width="'+n(22*flow+6)+'" stroke-linecap="round"/>';
      }
      s+='<ellipse cx="0" cy="218" rx="'+n(155*flow)+'" ry="16" fill="'+aqua+'" opacity=".92"/>';
    }
  }

  // Giant Slammed「下课！」Stamp on Forehead!
  if(stampIn>0){
    let stScale=1+(1-stampIn)*1.8;
    let stY=-114-(1-stampIn)*155;
    s+='<g transform="translate(0,'+n(stY)+') rotate(-10) scale('+n(stScale)+')">';
    s+='<rect x="-92" y="-36" width="184" height="72" rx="10" fill="#fef08a" stroke="#dc2626" stroke-width="8"/>';
    s+='<rect x="-82" y="-26" width="164" height="52" rx="6" fill="none" stroke="#dc2626" stroke-width="3" stroke-dasharray="8 4"/>';
    s+='<text x="0" y="14" text-anchor="middle" font-family="SmileySans,Microsoft YaHei,sans-serif" font-size="42" font-weight="900" fill="#dc2626" letter-spacing="4">下 课 ！</text>';
    s+='</g>';
    if(hit>0.2){
      s+='<g transform="translate(0,-114)" stroke="#fffefa" stroke-width="7" stroke-linecap="round">';
      s+='<line x1="-118" y1="-22" x2="-152" y2="-44"/><line x1="118" y1="-22" x2="152" y2="-44"/>';
      s+='<line x1="-114" y1="26" x2="-148" y2="42"/><line x1="114" y1="26" x2="148" y2="42"/></g>';
    }
  }
  s+='</g>';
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
      running=null;cover();
      if(cfg.revealEvent)try{root.dispatchEvent(new CustomEvent('kym:stage-revealed',{detail:cfg.revealEvent}))}catch{}
      resolve();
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

// Scrolling diagonal marquee wall of 1~991 obsession numbers for CR7 transition ("飘屏")
function buildCr7NumberWallHtml(rows=5){
  const milestones=[1,7,18,42,77,100,145,200,268,300,384,450,500,562,600,677,700,750,800,844,888,900,935,960,985,988,989,990,991];
  let html='<div class="crest-wall cr7-num-wall" aria-hidden="true">';
  for(let r=0;r<rows;r++){
    const items=[];
    for(let c=0;c<18;c++){
      let v;
      if((c+r)%3===0){
        v=milestones[(r*5+c)%milestones.length];
      }else{
        v=1+Math.floor(Math.random()*991);
      }
      const isPeak=(v===991||v===990||v===989||v===100||v===500||v===700||v===900||v===7||v===1);
      const isCircled=(v===991||(c+r)%7===0);
      const isStrike=((c+r)%9===4&&v<991);
      const cls='cw-num'+(isPeak?' peak':'')+(isCircled?' ring':'')+(isStrike?' cross':'');
      items.push('<span class="'+cls+'">'+v+'</span>');
    }
    const rowStr=items.join('');
    html+='<div class="cw-row '+(r%2===0?'dir-l':'dir-r')+'">'+rowStr+rowStr+'</div>';
  }
  return html+'</div>';
}

// Scrolling diagonal marquee wall of Man Utd crest + manager silhouettes for Man Utd transition ("飘屏")
const UTD_WALL_COACHES=[
  'ferguson.webp','solskjaer.webp','mourinho.webp','ten-hag.webp',
  'van-gaal.webp','amorim.webp','carrick.webp','pochettino.webp'
];
function buildUtdCoachWallHtml(rows=5){
  let html='<div class="crest-wall utd-sil-wall" aria-hidden="true">';
  for(let r=0;r<rows;r++){
    const items=[];
    for(let c=0;c<12;c++){
      if(c%2===0){
        items.push('<span class="cw-chip utd-crest-chip"><img src="assets/utd/manutd-watermark.webp" alt=""></span>');
      }else{
        const coach=UTD_WALL_COACHES[(r*3+Math.floor(c/2))%UTD_WALL_COACHES.length];
        items.push('<span class="cw-chip utd-coach-chip"><img src="assets/utd/'+coach+'" alt=""></span>');
      }
    }
    const rowStr=items.join('');
    html+='<div class="cw-row '+(r%2===0?'dir-l':'dir-r')+'">'+rowStr+rowStr+'</div>';
  }
  return html+'</div>';
}

function playGifStage(cfg){
  let fn=cfg.onCover,done=false;
  function cover(){if(done)return;done=true;if(fn)fn()}
  if(running)running();
  if(typeof document==='undefined'||document.hidden||(!cfg.force&&root.matchMedia?.('(prefers-reduced-motion: reduce)').matches)){cover();return Promise.resolve()}
  if(typeof root.forceHideGameNow==='function')root.forceHideGameNow();

  const ms=Math.max(1200,Number(cfg.duration)||3250);
  const host=document.createElement('div');
  const shadow=host.attachShadow({mode:'closed'});
  host.style.cssText='position:fixed;inset:0;z-index:2147483646;overflow:hidden;cursor:pointer;will-change:clip-path,opacity';
  host.setAttribute('role','button');host.setAttribute('aria-label','跳过转场');
  const srcUrl=cfg.gifSrc+(cfg.gifSrc.includes('?')?'&':'?')+'play='+Date.now();
  const wallHtml=cfg.revealEvent==='cr7'?buildCr7NumberWallHtml(5):cfg.revealEvent==='utd'?buildUtdCoachWallHtml(5):'';

  shadow.innerHTML=`<style>
    *{box-sizing:border-box}
    ${CREST_WALL_CSS}
    .gs-stage{
      position:fixed;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;
      padding:22px 28px 26px;overflow:hidden;background:${cfg.bg};color:${cfg.fg||paper};
      font-family:"Noto Sans SC","Microsoft YaHei UI","Segoe UI",sans-serif;
    }
    .gs-lines{
      position:absolute;inset:-25%;z-index:2;pointer-events:none;opacity:.09;
      background:repeating-linear-gradient(-18deg,transparent 0 46px,currentColor 46px 50px,transparent 50px 118px);
      animation:gsSpeedDrift 1.4s linear infinite;
    }
    .gs-glow{
      position:absolute;z-index:2;width:min(86vw,86vh);height:min(86vw,86vh);border-radius:50%;pointer-events:none;
      background:radial-gradient(circle,rgba(255,255,255,.22) 0%,rgba(255,255,255,0) 68%);
      animation:gsGlowPop 1.2s ease-out infinite alternate;
    }
    /* CR7 1~991 obsession marquee chips */
    .cr7-num-wall .cw-row{gap:24px}
    .cw-num{
      display:inline-flex;align-items:center;justify-content:center;flex:none;
      min-width:96px;height:66px;padding:0 18px;border-radius:16px;
      background:rgba(6,24,18,.26);border:1.5px solid rgba(255,255,255,.14);
      font-family:"Georgia","Times New Roman",serif;font-style:italic;font-weight:700;
      font-size:34px;letter-spacing:1px;color:rgba(255,250,232,.34);
    }
    .cw-num.peak{
      font-size:40px;color:rgba(253,224,71,.58);border-color:rgba(253,224,71,.38);
      background:rgba(16,38,28,.38);text-shadow:0 2px 14px rgba(250,204,21,.28);
    }
    .cw-num.ring{
      border-radius:999px;border-width:2px;border-style:dashed;
    }
    .cw-num.cross{text-decoration:line-through;text-decoration-thickness:2px;opacity:.7}
    /* Man Utd crest + coach silhouettes marquee chips */
    .utd-sil-wall .cw-row{gap:26px}
    .utd-crest-chip{
      width:92px;height:92px;border-radius:22px;padding:10px;
      background:rgba(48,6,10,.3);border:1.5px solid rgba(255,220,210,.16);
    }
    .utd-crest-chip img{
      width:100%;height:100%;object-fit:contain;
      filter:grayscale(1) brightness(1.85) contrast(1.3);opacity:.28;
    }
    .utd-coach-chip{
      width:92px;height:92px;border-radius:22px;padding:6px 6px 0;overflow:hidden;
      background:rgba(36,4,8,.34);border:1.5px solid rgba(255,220,210,.16);
      align-items:flex-end;
    }
    .utd-coach-chip img{
      width:100%;height:100%;object-fit:contain;object-position:bottom center;
      filter:brightness(0) invert(1) contrast(1.3);opacity:.28;
    }
    .gs-frame{
      position:relative;z-index:4;width:min(88vw,1120px);max-height:76vh;aspect-ratio:16/9;
      border-radius:20px;overflow:hidden;border:4px solid #101321;
      box-shadow:0 28px 72px rgba(0,0,0,.58),0 0 0 2px rgba(255,255,255,.22);
      background:${cfg.frameBg||'#0c0d10'};
      animation:gifPop .32s cubic-bezier(.16,1,.3,1) both;
    }
    .gs-frame img{width:100%;height:100%;object-fit:cover;display:block}
    .gs-hud{
      position:relative;z-index:5;width:min(88vw,1120px);margin-top:14px;
      display:flex;flex-direction:column;gap:9px;
    }
    .gs-row{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap}
    .gs-title{font-size:clamp(18px,2.1vw,25px);font-weight:800;letter-spacing:1.2px;text-shadow:0 3px 12px rgba(0,0,0,.42)}
    .gs-skip{font-size:12px;font-weight:700;opacity:.86;padding:4px 12px;border-radius:999px;border:1.5px solid currentColor}
    .gs-bar{width:100%;height:5px;border-radius:999px;background:rgba(0,0,0,.28);overflow:hidden}
    .gs-fill{height:100%;width:0%;border-radius:999px;background:${cfg.barColor||'#facc15'}}
    @keyframes gsSpeedDrift{from{transform:translateX(0)}to{transform:translateX(118px)}}
    @keyframes gsGlowPop{from{transform:scale(.92);opacity:.5}to{transform:scale(1.08);opacity:.9}}
    @keyframes gifPop{from{opacity:0;transform:scale(.94) translateY(14px)}to{opacity:1;transform:none}}
  </style>
  <div class="gs-stage">
    ${PITCH_MARKINGS_SVG}
    ${wallHtml}
    <div class="gs-lines"></div>
    <div class="gs-glow"></div>
    <div class="gs-frame"><img alt=""></div>
    <div class="gs-hud">
      <div class="gs-row">
        <span class="gs-title">${cfg.title}</span>
        <span class="gs-skip">点击跳过 · Esc</span>
      </div>
      <div class="gs-bar"><div class="gs-fill"></div></div>
    </div>
  </div>`;

  const fill=shadow.querySelector('.gs-fill');
  let realtime=null;
  const still=shadow.querySelector('.gs-frame img');
  const scene=({cr7:'siu',utd:'united'})[cfg.revealEvent];
  let layer;
  function useFallback(){
    realtime?.destroy();
    realtime=null;
    layer?.remove();
    if(still){
      if(!still.getAttribute('src'))still.src=srcUrl;
      still.style.display='';
    }
  }
  if(scene&&root.KYM240&&still){
    try{
      layer=document.createElement('canvas');
      layer.width=1152;
      layer.height=648;
      layer.style.cssText='display:block;width:100%;height:100%;pointer-events:none';
      realtime=root.KYM240.create(layer,scene);
      realtime.draw(0);
      still.style.display='none';
      still.after(layer);
    }catch(error){
      useFallback();
      console.warn('KYM Canvas fallback',error);
    }
  }else if(still){
    still.src=srcUrl;
  }

  document.body.appendChild(host);

  return new Promise(resolve=>{
    let id,closed=false,start=performance.now(),timer;
    let prevStepTs=0,deltas=[];
    function finish(){
      if(closed)return;closed=true;clearTimeout(timer);cancelAnimationFrame(id);
      realtime?.destroy();realtime=null;
      host.remove();document.removeEventListener('keydown',esc,true);document.removeEventListener('visibilitychange',hidden);
      if(deltas.length){
        const avg=deltas.reduce((a,b)=>a+b,0)/deltas.length;
        try{root.__kym240LastStats={scene,frames:deltas.length,avgMs:+avg.toFixed(2),fps:+(1000/avg).toFixed(1)}}catch{}
      }
      running=null;cover();
      if(cfg.revealEvent)try{root.dispatchEvent(new CustomEvent('kym:stage-revealed',{detail:cfg.revealEvent}))}catch{}
      resolve();
    }
    function esc(e){if(e.key==='Escape'){e.preventDefault();e.stopPropagation();finish()}}
    function hidden(){if(document.hidden)finish()}
    function step(ts){
      if(prevStepTs>0)deltas.push(ts-prevStepTs);
      prevStepTs=ts;
      let el=ts-start;
      if(realtime){
        try{realtime.draw(Math.max(0,el)/1000)}
        catch(error){useFallback()}
      }
      let t=cut(el/ms);
      const wipeIn=220, wipeOut=240;
      if(el<wipeIn){
        let e=ramp(el,0,wipeIn);
        host.style.clipPath=`polygon(0% 0%, ${(e*124).toFixed(1)}% 0%, ${(e*124-24).toFixed(1)}% 100%, 0% 100%)`;
      }else if(el>ms-wipeOut){
        let e=ramp(el,ms-wipeOut,ms);
        host.style.clipPath=`polygon(${(e*124).toFixed(1)}% 0%, 100% 0%, 100% 100%, ${(e*124-24).toFixed(1)}% 100%)`;
      }else{
        host.style.clipPath='none';
      }
      if(el>=wipeIn)cover();
      let p=cut((el-wipeIn)/(ms-wipeIn-wipeOut));
      fill.style.width=(Math.min(100,p*100)).toFixed(1)+'%';
      if(t>=1)finish();else id=requestAnimationFrame(step);
    }
    running=finish;host.onclick=finish;
    document.addEventListener('keydown',esc,true);
    document.addEventListener('visibilitychange',hidden);
    timer=setTimeout(finish,ms+350);
    id=requestAnimationFrame(step);
  });
}

function playCr7(options={}){
  return playGifStage({
    gifSrc:'assets/cr7/KYM-Siu.gif',
    frameBg:'#34d399',
    bg:'radial-gradient(ellipse 80% 80% at 50% 42%,#28c28a 0%,#0f766e 58%,#064e3b 100%)',
    fg:'#fffefa',
    barColor:'#facc15',
    title:'阿伟罗今天进球了吗？ · 千球执念 1 → 991',
    revealEvent:'cr7',
    duration:options.duration||3250,
    force:options.force,
    onCover:options.onCover
  });
}
function playUtd(options={}){
  return playGifStage({
    gifSrc:'assets/utd/KYM-United.gif',
    frameBg:'#ef4444',
    bg:'radial-gradient(ellipse 80% 80% at 50% 42%,#ef4444 0%,#b91c1c 56%,#450a0a 100%)',
    fg:'#fffefa',
    barColor:'#facc15',
    title:'曼联今天换帅了吗？ · 老特拉福德监测',
    revealEvent:'utd',
    duration:options.duration||3250,
    force:options.force,
    onCover:options.onCover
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
  function transition(key,apply,opts){
    // Never replay full-screen entrance animations when navigating back from a detail page (e.g. 曼联档案 -> 曼联换帅)
    if(opts?.isBack||w.__hubGoingBack)return original.apply(this,arguments);
    const curDqdTab=(typeof dqdTab==='string')?dqdTab:w.dqdTab;
    const enteringBet=key==='betting'&&document.body.classList.contains('hub-mode');
    const leavingBet=typeof key==='string'&&key.startsWith('hub:')&&document.body.classList.contains('betting-mode');
    const enteringGame=key==='hub:game'&&document.body.classList.contains('hub-mode')&&curDqdTab!=='game';
    const enteringCr7=key==='hub:cr7'&&document.body.classList.contains('hub-mode')&&curDqdTab!=='cr7';
    const enteringUtd=key==='hub:utd'&&document.body.classList.contains('hub-mode')&&curDqdTab!=='utd';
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
      return w.SevenMotion.playCr7({duration:3250,onCover:instantCommit});
    }
    if(enteringUtd){
      return w.SevenMotion.playUtd({duration:3250,onCover:instantCommit});
    }
    if(enteringGame){
      return w.SevenMotion.flashWipe({bg:'#059669',fg:'#ecfdf5',icon:'⚽',title:'足一把 · 猜球员',sub:'DAILY FOOTBALL QUIZ',duration:460,onDone:instantCommit});
    }
    return original.apply(this,arguments);
  }
  transition.sevenHook=true;
  w.runSceneTransition=transition;
})(window);

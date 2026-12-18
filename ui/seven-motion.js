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

const api={play,launchIntro,flashWipe,frame,svg,skip:()=>{if(running)running()}};
if(typeof module!=='undefined'&&module.exports)module.exports=api;
if(typeof window!=='undefined')root.SevenMotion=api;
})(globalThis);

/* Tauri App Transition Hook — Full-screen module-colored transitions on Hub <-> 赌你妈 + fast color slash for 足一把 */
if(typeof window!=='undefined')(function(w){
  const original=w.runSceneTransition;
  if(typeof original!=='function'||original.sevenHook||!w.SevenMotion)return;
  function transition(key,apply){
    const enteringBet=key==='betting'&&document.body.classList.contains('hub-mode');
    const leavingBet=typeof key==='string'&&key.startsWith('hub:')&&document.body.classList.contains('betting-mode');
    const enteringGame=key==='hub:game'&&document.body.classList.contains('hub-mode');
    if(!enteringBet&&!leavingBet&&!enteringGame)return original.apply(this,arguments);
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
    if(enteringGame){
      return w.SevenMotion.flashWipe({bg:'#059669',fg:'#ecfdf5',icon:'⚽',title:'足一把 · 猜球员',sub:'DAILY FOOTBALL QUIZ',duration:460,onDone:instantCommit});
    }
    return original.apply(this,arguments);
  }
  transition.sevenHook=true;
  w.runSceneTransition=transition;
})(window);

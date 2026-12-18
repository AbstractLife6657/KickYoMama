/* SevenMotion · self-contained SVG animation. No external requests. */
(function(root){
'use strict';
const ink='#101321',paper='#fffefa',kit='#28395c',green='#66f4ad',red='#ff3b2e',aqua='#54edff';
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
 // Hip, head, support knee and boot, striking knee and boot, rear hand, front hand.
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
 }}
 const arm='M'+n(140+(x-215)*.63)+' '+n(226+(y-100)*.14)+'Q119 323 198 301L281 280';line(arm,27);line(arm,13,paper);
}
function frame(t,mode='both'){
 t=cut(t);out='';const both=mode==='both',kickTime=both?cut(t/.456):t,lossTime=both?cut((t-.476)/.524):t;
 const draw=(isK,p)=>{path('M0 0H640V400H0Z',isK?green:red);(isK?kick:loss)(p)};
 if(!both)draw(mode==='kick',t);
 else if(t<.449)draw(true,kickTime);
 else if(t>.526)draw(false,lossTime);
 else{
 const u=ramp(t,.449,.526)*1760;
 if(u<880)draw(true,1);else draw(false,lossTime);
 const left=u-989;path('M'+n(left)+' 0h990l-114 400h-990Z',ink);
 path('M'+n(left+928)+' 0h20l-114 400h-20Z',paper);
 }
 return out;
}
function svg(t,mode){return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 400" stroke-linecap="round" stroke-linejoin="round" width="640" height="400">'+frame(t,mode)+'</svg>'}
let running=null;
function play(mode='both',options={}){
 if(!['kick','loss','both'].includes(mode))throw Error('Unknown animation mode');
 let fn=options.onCover,done=false;
 function cover(){if(done)return;done=true;if(fn)fn()}
 if(running)running();
 if(typeof document==='undefined'||document.hidden||(!options.force&&root.matchMedia?.('(prefers-reduced-motion: reduce)').matches)){cover();return Promise.resolve()}
 const host=document.createElement('div'),shadow=host.attachShadow({mode:'closed'}),ms=Math.max(400,Number(options.duration)||(mode==='both'?2160:1200));
 host.style.cssText='position:fixed;inset:0;z-index:2147483646;display:grid;place-items:center;background:rgba(6,10,18,.97);opacity:0;cursor:pointer';
 host.setAttribute('role','button');host.setAttribute('aria-label','跳过转场');
 shadow.innerHTML='<style>div{width:min(78vw,92vh,540px);font-family:Segoe UI,Microsoft YaHei,sans-serif}svg{width:100%;height:auto;display:block;border-radius:6% / 9.6%}footer{display:flex;justify-content:space-between;align-items:center;color:#fff;font-size:clamp(14px,2.8vmin,20px);margin:18px 4px 0}b{font-style:italic;font-weight:900}small{color:#abb7c4;font-size:12px}</style><div>'+svg(0,mode)+'<footer><b></b><small>点击跳过 · Esc</small></footer></div>';
 const screen=shadow.querySelector('svg'),caption=shadow.querySelector('b');
 document.body.appendChild(host);
 return new Promise((resolve,reject)=>{
 let id,closed=false,start=performance.now(),timer;
 function finish(e){if(closed)return;closed=true;clearTimeout(timer);cancelAnimationFrame(id);host.remove();document.removeEventListener('keydown',esc,true);document.removeEventListener('visibilitychange',hidden);running=null;try{cover()}catch(err){e=err}if(e)reject(e);else resolve()}
 function esc(e){if(e.key==='Escape'){e.preventDefault();e.stopPropagation();finish()}}
 function hidden(){if(document.hidden)finish()}
 function step(now){
 try{
 let t=cut((now-start)/ms),p=cut((t-.055)/.845);
 host.style.opacity=String(Math.min(ramp(t,0,.065),1-ramp(t,.90,1)));
 if(t>=.105)cover();
 screen.innerHTML=frame(p,mode);
 caption.textContent=(mode==='kick'||mode==='both'&&p<.49)?'KYM   /   踢你妈':'BYM   /   赌你妈　·　别追损';
 if(t>=1)finish();else id=requestAnimationFrame(step)
 }catch(e){finish(e)}
 }
 running=()=>finish();host.onclick=running;document.addEventListener('keydown',esc,true);document.addEventListener('visibilitychange',hidden);timer=setTimeout(()=>finish(),ms+300);id=requestAnimationFrame(step)
 })
}
const api={play,frame,svg,skip:()=>{if(running)running()}};
if(typeof module!=='undefined'&&module.exports)module.exports=api;
if(typeof window!=='undefined')root.SevenMotion=api;
})(globalThis);

/* Optional Tauri adapter, load after hub.js. Ordinary hub navigation keeps the original animation. */
if(typeof window!=="undefined")(function(w){
 const original=w.runSceneTransition;
 if(typeof original!=='function'||original.sevenHook||!w.SevenMotion)return;
 function transition(key,apply){
   const entering=key==='betting'&&document.body.classList.contains('hub-mode');
   const leaving=typeof key==='string'&&key.startsWith('hub:')&&document.body.classList.contains('betting-mode');
   if(!entering&&!leaving)return original.apply(this,arguments);
   const commit=()=>original.call(this,key,apply);
   if(document.hidden||w.matchMedia?.('(prefers-reduced-motion: reduce)').matches)return commit();
   return w.SevenMotion.play(entering?'both':'kick',{duration:entering?1880:1050,onCover:commit});
 }
 transition.sevenHook=true;w.runSceneTransition=transition;
})(window);

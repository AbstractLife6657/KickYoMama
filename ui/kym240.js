/* KYM · motion players. Continuous scene time in seconds, no frame cap. */
(function(root){
'use strict';
const {PI:pi,sin:Sin,cos:Cos,pow:Pow,max:Max,abs:Abs}=Math;
const K=0x10101A,W=0xFFFDF7,N=0x28375A,M=0x65F5AC,A=0x42D8FC,R=0xFF392F,Y=0xFFD54B,D=0xAB142D,B=0x122038,L=0xC4FFDF,OR=0xFF962C;
const sin=z=>Sin(pi*2*z),sat=x=>Math.max(0,Math.min(1,x)),step=(t,a,b)=>sat((t-a)/(b-a)),
  hump=(t,a,b)=>Sin(pi*step(t,a,b)),lerp=(a,b,x)=>a+(b-a)*x;
function S(t,a,b){let x=step(t,a,b);return x*x*(3-2*x)}
function pop(t,a,b){let x=step(t,a,b)-1;return 1+3*x*x*x+2*x*x}
const colors=new Map(),metrics=new Map();
function col(c){if(!colors.has(c))colors.set(c,'#'+c.toString(16).padStart(6,'0'));return colors.get(c)}
function create(canvas,mode='siu'){
 if(mode!=='siu'&&mode!=='united')throw Error('Unknown scene');
 let g=canvas.getContext('2d',{alpha:false}),bg=null,raf=null;
 if(!g)throw Error('Canvas unavailable');
 function init(){g.setTransform(canvas.width/960,0,0,canvas.height/540,0,0);g.lineJoin=g.lineCap='round'}
 function at(x,y,r=0,z=1,h=z){g.save();g.translate(x,y);if(r)g.rotate(r*pi/180);if(z!==1||h!==1)g.scale(z,h)}
 function end(){g.restore()}
 function paint(c,b=-1,w=6){
 if(c>=0){g.fillStyle=col(c);g.fill()}
 if(b>=0&&w>0){g.strokeStyle=col(b);g.lineWidth=w;g.stroke()}}
 function rect(x,y,w,h,c){g.fillStyle=col(c);g.fillRect(x,y,w,h)}
 function box(x,y,w,h,r,c,b=K,k=6){g.beginPath();g.roundRect(x,y,w,h,r);paint(c,b,k)}
 function o(x,y,a,b,c=K,l=-1,w=6){if(a<=0||b<=0)return;g.beginPath();g.ellipse(x,y,a,b,0,0,pi*2);paint(c,l,w)}
 function line(c,w,...xy){g.beginPath();g.moveTo(xy[0],xy[1]);for(let i=2;i<xy.length;i+=2)g.lineTo(xy[i],xy[i+1]);paint(-1,c,w)}
 function poly(c,b,w,...xy){g.beginPath();g.moveTo(xy[0],xy[1]);for(let i=2;i<xy.length;i+=2)g.lineTo(xy[i],xy[i+1]);g.closePath();paint(c,b,w)}
 function q(c,w,x,y,u,v,a,b){g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(u,v,a,b);paint(-1,c,w)}
 function shape(c,l,w,...xy){
 g.beginPath();g.moveTo(xy[0],xy[1]);for(let i=2;i<xy.length;i+=6)g.bezierCurveTo(xy[i],xy[i+1],xy[i+2],xy[i+3],xy[i+4],xy[i+5]);
 if(c>=0)g.closePath();paint(c,l,w)}
 function txt(s,x,y,w,h,c,l=-1,sw=5,font='100px Impact,"Arial Black",sans-serif'){
 if(w<.2||h<.2)return;
 at(x,y);g.font=font;g.textAlign='center';g.textBaseline='alphabetic';
 const key=s+font;let m=metrics.get(key);
 if(!m){m=g.measureText(s);metrics.set(key,m)}
 const sx=w/((m.actualBoundingBoxLeft+m.actualBoundingBoxRight)||m.width||1),sy=h/((m.actualBoundingBoxAscent+m.actualBoundingBoxDescent)||80);
 g.scale(sx,sy);
 const tx=(m.actualBoundingBoxLeft-m.actualBoundingBoxRight)*.5,ty=(m.actualBoundingBoxAscent-m.actualBoundingBoxDescent)*.5;
 if(l>=0){g.strokeStyle=col(l);g.lineWidth=sw/Math.sqrt(sx*sy);g.strokeText(s,tx,ty)}
 g.fillStyle=col(c);g.fillText(s,tx,ty);end()}
 function cn(s,x,y,w,h,c,l=-1,sw=5){txt(s,x,y,w,h,c,l,sw,'900 100px "Microsoft YaHei",sans-serif')}
function star(x,y,r,c=W,ang=0){if(r<1)return;at(x,y,ang);poly(c,-1,0,0,-r,r*.22,-r*.2,r*.82,0,r*.2,r*.22,0,r,-r*.2,r*.2,-r*.82,0,-r*.2,-r*.2);end();}
 function burst(x,y,r,n,c,b=-1,a=0,size=.59){
 g.beginPath();
 for(let i=0;i<2*n;i++){let k=pi*i/n+a,rr=r*(i%2==1?size:1+.09*Cos(4.5*i));g.lineTo(x+Cos(k)*rr,y+Sin(k)*rr);}g.closePath();paint(c,b,6);}
 function halftone(x,y,s,c){
 g.beginPath();
 at(x,y,0,s);for(let i=0;i<22;i++)for(let j=0;j<12;j++){
 let r=4.1-.155*i-.33*j;if(r>.25){let cx=i*13+(j%2)*6,cy=j*12;g.moveTo(cx+r,cy);g.arc(cx,cy,r,0,2*pi);}}paint(c);end();}
 function rays(x,y,a,c){
 for(let i=0;i<24;i++){at(x,y,i*15+a);let d=155+95*(1+Sin(i*34.32));poly(c,-1,0,d,0,1200,-50,1200,80);end();}}
 function speed(x,y,angle,r,c=K){at(x,y,angle);for(let j=-1;j<=1;j++){let len=r*(j==0?1:.62);line(c,5,0,j*13,len,j*19);}end();}
 function drop(x,y,size,rot,color=A){
 at(x,y,rot,size);shape(color,K,3,0,-14,3,-8,10,0,8,6,6,16,-7,16,-8,6,-10,0,-3,-8,0,-14);o(-3,5,2,3,W);end();}
 function ball(x,y,r,a){
 at(x,y,a,r/40);o(0,0,39,39,W,K,5);
 for(let i=0;i<5;i++){at(0,0,i*72);line(K,2.7,0,-15,0,-37);poly(K,-1,0,-17,-35,0,-26,17,-35,0,-40);end();}
 poly(K,-1,0,0,-17,16,-5,10,14,-10,14,-16,-5);end();}
 function eye(x,y,r,kind,blink){
 if(blink>.6||kind==2){q(K,5.5,x-r*1.6,y+1,x,y-8,x+r*1.6,y+1);return;}
 if(kind==3){line(K,6,x-10,y-8,x+10,y+7);line(K,6,x-10,y+7,x+10,y-8);return;}
 o(x,y,r,1.22*r*(1-blink));}
 function smile(x,y,scale=1){
 at(x,y,0,scale);shape(K,-1,0,-24,-2,-14,3,10,2,24,-8,21,23,-12,28,-24,-2);
 q(W,4,-15,3,7,8,18,-2);q(0xFD6368,4,-2,15,5,11,12,12);end();}
 function puff(x,y,size,a){
 if(size<.02)return;at(x,y,a,size);
 shape(W,K,3,-47,4,-66,2,-61,-25,-40,-23,-39,-48,-5,-51,1,-30,22,-40,34,-22,31,-15,50,-17,58,1,44,4,16,5,-30,6,-47,4);end();}
 function foot(x,y,angle=0,side=1,size=1){
 at(x,y,angle,size*side,size);shape(K,K,2,-9,3,-13,-11,-5,-18,6,-16,14,-14,26,-7,25,3,19,6,-4,6,-9,3);line(W,2,7,-12,4,-8);end();}
 function sleeve(color,id,back=false){
 poly(color,K,6,-20,-43,-43,-33,-55,-10,-36,1,-31,-6,-31,34,31,34,31,-6,36,1,55,-10,43,-33,20,-43);
 if(color==R)poly(0x106245,-1,0,-28,4,28,25,28,31,-28,31);
 line(color==R?Y:N,3,-49,-13,-37,-6);line(color==R?Y:N,3,49,-13,37,-6);
 if(back)txt("RONALDO",0,-19,51,8,Y);
 txt(String(id),0,back?7:0,id==11?29:22,back?34:37,color==R?Y:color==W?D:W);
 if(id==7){box(34,-16,17,11,2,Y,K,2);txt("C",42,-10,6,7,K);}
 }

 function stadium(){
 rect(0,0,960,540,M);rect(0,0,960,190,0x44E59E);
 q(0x23BF84,122,-90,35,475,250,1050,30);
 q(0x099A73,42,-90,100,475,275,1050,100);
 q(L,8,-90,0,475,211,1050,0);
 for(let i=0;i<65;i++){
 let x=i*15,y=111-0.00028*(x-480)*(x-480);
 for(let j=0;j<3;j++)o(x+(j%2)*7,y+14*j,4,4,(j+i)%3==0?L:0x10936F);
 if(i%4==0)line(0x7BFCBA,3,x,y+45,x,y+57);
 }
 rect(0,210,960,330,M);rect(0,210,960,5,L);
 for(let i=0;i<7;i++)poly(0x53EBA0,-1,0,i*172-50,215,i*172+28,215,i*290-230,550,i*290-365,550);
 line(W,5,0,335,960,335);line(W,6,376,541,668,264,960,264);q(W,6,790,540,580,395,20,472);
 halftone(0,0,.9,0x149969);at(960,0,90);halftone(0,0,.9,0x149969);end();
 }
function arena(t){
 if(!bg){bg=document.createElement("canvas");bg.width=canvas.width;bg.height=canvas.height;const old=g;g=bg.getContext("2d",{alpha:false});init();stadium();g=old;}
 g.drawImage(bg,0,0,960,540);
 for(let i=0;i<9;i++)star(66+105*i,46+i%3*43,9*Pow(Max(0,sin(t*1.65+i*.31)),5));}
 function goal(t){
 let u=step(t,1.08,1.4),net=50*hump(t,1.365,1.62)-15*hump(t,1.62,1.82);
 poly(0x168865,K,5,640,117,894,117,942,330,687,330,640,330);
 for(let i=0;i<=12;i++){
 let x=641+21*i; q(L,2.4,x,117,x+25+net*i/12,216,x+15,330);}
 for(let i=0;i<10;i++){let y=120+i*22;q(L,2.5,641,y,780,y+net*.33,896+(y-120)*.206,y);}
 line(K,15,641,330,641,118,895,118,895,330);
 line(W,7,641,330,641,118,895,118,895,330);
 o(770-89*u,334,64+14*u,7,0x168660);
 let v=S(t,.985,1.31);
 at(767-121*v,259-38*hump(t,1.05,1.55)+50*S(t,1.41,1.605)+4*sin(t*2),-87*v,.79);
 for(let j=-1;j<=1;j+=2){
 line(K,10,j*13,13,j*(41-16*v),44,j*(42-12*v),83); foot(j*(42-12*v),84,0,j);
 line(K,10,j*22,-5,j*58,-22,j*(87-38*v),-46-44*v+6*sin(t*2+j*.3));
 o(j*(87-38*v),-46-44*v+6*sin(t*2+j*.3),12,16,W,K,5);}
 box(-29,-48,58,80,8,Y,K,6);txt("1",0,3,12,30,K);
 o(0,-78,47,47,W,K,6);
 for(let j=-1;j<=1;j+=2){eye(j*17-5,-78,4,v>.8?3:0,0);line(K,4,j*9-5,-90,j*24-5,-100);}
 if(v>.5)o(-6,-57,5,8);else line(K,4,-16,-57,3,-57);end();
 if(t>=1.37){let a=pop(t,1.37,1.57);if(a>.01){at(755,71,-5,a);txt("GOAL!",0,4,184,60,K,K,10);txt("GOAL!",0,-2,184,60,Y,K,8);end();}}
 }
 function head(id,t,r,mood,back=0){
 let blink=hump(t,.23,.31);
 at(0,0,r);o(0,0,76,76,W,K,7);
 if(id==11){
 for(let i=0;i<9;i++){let ang=pi*(.94+.13*i);o(62*Cos(ang),61*Sin(ang)-3,22,22,K);}
 q(0x444157,5,-65,-43,-60,-59,-49,-55);q(0x444157,5,-37,-68,-28,-80,-16,-72);
 }else{
 if(back>.48){o(0,0,74,74,0xC9D1DE,K,5);shape(0xC9D1DE,K,5,-56,-48,-54,-93,-6,-63,10,-90,18,-76,18,-73,28,-68,45,-64,57,-78,57,-74,56,-50,43,-45,34,-43);q(W,5,-43,-57,-22,-70,4,-64);q(0x939FB0,7,-60,16,-12,71,48,36);end();return;}
 shape(0xCAD2DF,K,6,-73,1,-91,-64,-47,-78,-38,-69,-58,-95,-1,-67,4,-91,12,-82,15,-72,14,-73,44,-61,55,-67,65,-77,72,-46,47,-30,22,-36,0,-39,-3,-53,-18,-42,-38,-66,-59,-33,-55,-11,-61,-17,-66,-25,-73,1);
 q(W,5,-28,-66,18,-47,42,-54);q(0x929CAE,4,-68,-39,-63,-57,-52,-58);
 }
 let dx=id==11?18:20+back*45;
 at(dx,3,0,1-.6*back,1);
 if(mood==0){
 q(K,5,-40,-20,-27,-18,-16,-29);q(K,5,11,-29,23,-19,34,-22);
 q(K,6,-39,-4,-29,3,-16,-5);q(K,6,10,-5,20,4,32,-3);
 q(K,5,-16,35,-1,21,14,32);line(K,3,-44,5,-49,8);line(K,3,-41,11,-44,14);
 }else if(mood==1){
 for(let j=-1;j<=1;j+=2){eye(23*j+3,0,6,0,blink);q(K,5,34*j,-20,20*j,-18,11*j,-31);}
 q(K,5,-13,32,0,21,14,29);
 }else if(mood==2){
 for(let j=-1;j<=1;j+=2){line(K,6,j*9,-17,j*33,-28);eye(j*22+3,0,6,0,0);}
 q(K,6,-24,23,2,46,24,16);star(27,16,10,Y);
 }else if(mood==3){
 for(let j=-1;j<=1;j+=2){q(K,5,12*j,-31,21*j,-43,36*j,-32);eye(j*24,0,7,0,0);}o(2,32,12,16);o(3,41,7,5,0xF57484);
 }else{for(let j=-1;j<=1;j+=2){star(25*j,0,20,K);star(25*j,0,14,Y);}smile(0,26,1.15);}
 end();end();}
 function cane(x,y,angle,scale=1,morph=0){
 at(x,y,angle,scale);
 for(let j=0;j<2;j++){let c=j==0?K:Y;let w=j==0?19+22*morph:10+17*morph;
 line(c,w,-26*morph,69,26*morph,-58);
 q(c,w,26*morph,-58,-2,-76,-20,-67);
 q(c,w,-20,-67,-33,-63,-31-10*morph,-45-20*morph);}
 if(morph<.82)line(K,15,-26*morph,65,-26*morph,72);end();}
 function kickScene(t){
 arena(t);goal(t);
 let walk=S(t,.03,.34)*.47+S(t,.34,.67)*.53,load=hump(t,.72,1.00),strike=hump(t,.922,1.33),v=S(t,.64,.83),jump=hump(t,1.36,1.76);
 let x=347+walk*85+17*strike,y=320+7*load-16*v-19*jump+6*sin(t*3)*hump(t,0,.69);
 let arm=S(t,1.31,1.52),back=hump(t,.7,.965);
 let hx=x-108-22*arm,hy=y-12-125*arm;
 let fx=x-209-34*S(t,.7,1.25),fy=308+6*sin(t*3+.5)*hump(t,0,.73);
 o(fx,443,79,10,0x28BD82);o(x,443,96,11,0x28BD82);
 o(550,444,53,11,W);if(t<1.1)o(550,443,38,8,0x22B784);
 for(let j=-1;j<=1;j+=2){
 let a=j*13*(1-2*walk),lift=(j==1?hump(t,.02,.33):hump(t,.33,.68))*26;
 let xf=fx+j*34+a,yf=438-lift;
 line(K,9,fx+13*j,fy+22,fx+32*j+a*.6,fy+65-lift,xf,yf);foot(xf,yf,0,j);}
 let fhandX=fx+106-30*v,fhandY=fy-24-62*v;
 q(K,9,fx+33,fy-21,fx+62,fy+18-55*v,fhandX,fhandY);o(fhandX,fhandY,10,11);
 q(K,9,fx-36,fy-15,fx-83,fy+6,fx-54,fy+40);o(fx-54,fy+40,10,12);
 at(fx,fy,-4-10*v);sleeve(W,11);at(0,-105);head(11,t,7-8*v,t>.84?3:1);end();end();
 if(v>.2){let z=pop(t,.72,.86);if(z>.01){at(fx+72,fy-184,17,z);txt("?!",0,0,54,44,Y,K,8);end();}}
 else drop(fx-80,fy-115+sin(2*t)*7,1.1,34);
 let l1=23*hump(t,.32,.62);
 line(K,11,x-19,y+25,x-43,y+78-l1,x-34-21*walk,438-l1);foot(x-34-21*walk,438-l1,-4,-1);
 let ex=x+37+70*strike-102*back,ey=438-44*strike-47*back-29*hump(t,.02,.32);
 line(K,12,x+14,y+24,x+40+28*strike-21*back,y+70-14*strike,ex,ey);foot(ex,ey,-37*strike+32*back,1,1.13);
 if(t<1.48)cane(hx-8*arm,hy+61-4*arm,4*sin(t*3)*(1-v)+13*arm,1);
 q(K,10,x-39,y-16,x-75,y+12-46*arm,hx,hy);o(hx,hy,12,12);
 q(K,10,x+37,y-18,x+64,y+4,x+71+13*strike,y+33-62*strike-94*jump);o(x+71+13*strike,y+33-62*strike-94*jump,12,13);
 at(x,y,14-16*v-13*strike+13*back);sleeve(R,7);at(0,-104);head(7,t,13-19*v+8*strike,t<.665?0:t<1.32?2:4);end();end();
 if(t<.69){drop(x+113,y-91+step(t,.01,.69)*34,1, -35);q(K,3,x+121,y-126,x+136,y-119,x+128,y-106);}
 if(t>.64&&t<.91)speed(x+90,139,-35,36*hump(t,.64,.91));
 let u=step(t,1.032,1.375),bx=550+324*u+24*hump(t,1.375,1.58)-19*S(t,1.58,1.78),by=412-253*u-56*Sin(pi*u)+118*Pow(step(t,1.375,1.73),2);
 if(u>0&&u<1){at(bx,by,-38+27*u);poly(W,-1,0,-13,-15,-140,12,-12,8);line(W,5,-39,-15,-88,-8);end();}
 if(t>1.355&&t<1.6)burst(bx,by,65*hump(t,1.355,1.6),11,Y,K,t*5);
 ball(bx,by,31-10*u,570*u+210*S(t,1.375,1.8));
 if(t>=1.48){let a=step(t,1.48,1.78);cane(294+238*a,226-340*a,13+332*a);}
 }
 function siu(t){
 if(t<1.76){kickScene(t);return;}
 let u=t-1.76,turn=S(u,.04,.4),up=step(u,0,.575),height=4*up*(1-up),squash=hump(u,.55,.73),settle=hump(u,.73,.96);
 rect(0,0,960,540,M);rays(365,297,4*sin(u*.9),0x44E29C);halftone(0,0,1.2,0x17AB79);at(960,540,180);halftone(0,0,1.3,0x17AB79);end();
 let x=350-34*turn,y=342-80*height+14*squash-5*settle+2*sin(u*2.7)*S(u,.8,1.15);
 o(x,486,184-75*height,14-5*height,0x12956E);
 let wide=1-.36*hump(u,.02,.425),land=S(u,.32,.59);
 at(x,y,6*sin(u*1.77)*(1-land),1.27,1.27*(1-.075*squash));
 for(let j=-1;j<=1;j+=2){
 let ex=j*(20+99*land)*wide,ey=107-24*height;
 line(K,10,15*j,26,ex*.56,59-height*10,ex,ey);foot(ex,ey,j*8*height,j);
 let ar=lerp(-.87,.58,land)-.14*squash+.11*settle+.033*sin(2.4*u)*land;
 let ax=j*(44+94*Cos(ar))*(.98+.02*wide),ay=-14+122*Sin(ar);
 q(K,10,31*j*wide,-23,j*(98+10*land)*(.9+.1*wide),-36+23*land,ax,ay);o(ax,ay,12,13);
 }
 at(0,0,0,wide,1);
 if(turn<.48)sleeve(R,7);else{
 poly(R,K,6,-24,-45,-50,-33,-64,-6,-42,5,-35,-3,-39,47,38,47,35,-3,43,5,64,-6,50,-33,24,-45);
 poly(0x106245,-1,0,-35,40,33,10,35,44,-35,44);line(Y,6,-56,-14,-39,-6);txt("RONALDO",0,-17,61,10,Y);}
 end();
 at(0,-106,0,1.01);head(7,t,4*sin(u*2),4,turn);end();end();
 if(u>.7){for(let j=-1;j<=1;j+=2){let r=step(u,.7,1.23);
 at(x+j*75,y+24,0,j,1);if(r<1){q(K,4*(1-r),90,22+r*38,129,11+r*38,126,-30+r*38);q(K,3*(1-r),106,32+r*38,144,15+r*38,140,-20+r*38);}end();}}
 if(up<.9){for(let j=-1;j<=1;j+=2){q(W,6,x+j*111,y-110,x+j*244,y-38,x+j*10,y+4);q(W,3,x+j*144,y-65,x+j*203,y-15,x+j*43,y+24);}}
 if(u>.01){let a=step(u,.01,.83);
 let k=S(a,.39,1),xc=525-210*k+89*Sin(pi*a),yc=-90+(y+22+90)*(1-Pow(1-a,1.46));
 let angle=375*a-15;
 if(a<.89){at(xc,yc,angle);let leng=1.1+Sin(a*pi)*.52-1.01*k;
 if(leng>.1){q(W,5,47*leng,-70*leng,110*leng,-20*leng,83*leng,31*leng);
 q(K,3,-60*leng,68*leng,-106*leng,42*leng,-93*leng,-12*leng);}end();}
 cane(xc,yc,angle,1.04+.54*Sin(a*pi)-.68*k,S(a,.41,.95));
 if(a>=1)star(x+19,y-1,26*hump(u,.823,1.255),W,u*85);}
 if(u>.535){let a=step(u,.535,1.015);for(let j=-1;j<=1;j+=2){puff(x+j*(159+103*a),488-18*a,1.2*(1-a),j*5);puff(x+j*(170+165*a),485-65*a,.78*(1-a),j*8);}}
 let z=pop(u,.615,.875);if(z>0){at(694,260,-10,z);
 for(let j=0;j<3;j++){let off=(2-j)*7;txt("SIUUU!",off,off,392,148,j==2?W:K,K,16); }
 txt("SIUUU!",0,-1,392,148,Y);
 q(K,10,-170,110,-8,80,160,107);q(W,4,-170,106,-8,76,160,103);
 speed(170,-106,-32,50);end();}
 for(let i=0;i<13;i++){let a=step(u,.59+i*.025,1.34+i*.013);star(475+(i*163)%445,80+(i*187)%369+48*a,17*Sin(pi*a),i%3==0?Y:W,80*a);}
 }

 function trident(x,y,a){
 at(x,y,a);for(let i=0;i<2;i++){
 let c=i==0?K:Y;let w=i==0?21:10;
 line(c,w,0,-142,0,143);
 shape(-1,c,w,-41,-107,-41,-58,-39,-61,0,-61,39,-61,41,-58,41,-107);}
 for(let j=-1;j<=1;j+=2){poly(Y,K,5,j*41-16,-105,j*41,-137,j*41+16,-105);line(Y,10,j*41,-95,j*41,-107);}
 poly(Y,K,5,0,-171,18,-135,-18,-135);line(Y,10,0,-136,0,-125);end();}
 function calendar(t,x,y){
 let r=4+6*sin(t*1.55)+17*S(t,1.1,1.62)-24*S(t,1.62,1.92),f=1-S(t,1.68,1.93);
 if(f<.001)return;
 at(x,y,r,1-.11*(1-f),f);box(-107,-112,214,232,14,K,K,6);box(-107,-119,214,224,12,W,K,7);
 line(0xCCBBBB,3,-94,95,94,95);
 let flip1=step(t,.27,.53),flip2=step(t,.65,.91),a=flip1>0&&flip1<1?flip1:flip2;
 let day=t<.3?"01":t<.68?"02":t<1.07?"03":"?";
 txt(day,0,17,day=="?"?71:119,99,t<1.07?K:D);
 if(a>0&&a<1){
 let h=161*Cos(pi*a);
 poly(0xE8E6DF,K,4,-100,-63,100,-63,100+28*sin(a*.5),-63+h,-100+22*sin(a*.5),-63+h);
 if(h>12)txt(flip1==a?"01":"02",0,-63+h*.5,115,h*.64,K);}
 box(-107,-120,214,58,10,Y,K,6);cn("任职天数",0,-88,139,29,K);
 for(let j=-1;j<=1;j+=2)box(65*j-7,-134,14,34,6,W,K,4);
 end(); if(t>1.68){let fold=1-f;at(x,y,r,1,fold);poly(W,K,4,-97,0,0,-92,0,0);poly(W,K,4,0,0,0,-92,97,0);poly(W,K,5,-97,-22,0,-1,97,-22,67,24,-67,24);end();}}
 function slip(x,y,r,z,k){
 at(x,y,r,z);box(-48,-54,96,108,4,W,K,5);line(0xD7D7DE,3,-36,-40,36,-40);line(0xD7D7DE,3,-36,39,36,39);txt(k==1?"01":"02",0,0,62,49,K);end();}
 function boat(x,y,r,z){
 at(x,y,r,z);poly(0xCCCEDC,K,6,-112,-40,0,-22,116,-40,74,16,-74,16);
 poly(W,K,6,-58,-12,0,-88,58,-12);line(K,3,0,-83,0,-17);
 poly(W,K,6,-112,-40,0,-4,116,-40,70,18,-73,18);
 line(K,3,-69,14,0,-4,70,14);at(0,-34);line(R,6,-9,-11,10,9);line(R,6,9,-11,-10,9);end();end();}
 function horns(){
 for(let j=-1;j<=1;j+=2){
 at(0,0,0,j,1);shape(Y,K,6,59,-87,93,-93,113,-112,116,-138,147,-100,132,-54,96,-48,79,-51,59,-77,59,-87);
 q(OR,5,100,-72,121,-80,123,-103);
 poly(R,K,6,104,-17,143,-35,133,0,108,21);line(D,4,112,-4,127,-14);end();}}
 function tears(t,h,ramp){
 for(let j=-1;j<=1;j+=2){
 let bx=j*44,by=12,stretch=h*ramp,dx=(100+13*sin(2*t+.17*j))*ramp*j;
 for(let pass=0;pass<3;pass++){let off=pass==2?6:0;
 let yStart=by+Sin(( -6+7*sin(t*1.45)+4+sin(t*3)*2)*pi/180)*bx*ramp;shape(-1,pass==0?K:pass==1?A:0xABFAFF,pass==0?30:pass==1?24:5,bx+off,yStart,bx+dx*.53+off,yStart-39*ramp,bx+dx*.95+off,by+stretch*.27,bx+dx+off,by+stretch);}
 if(ramp>.96){for(let i=0;i<6;i++){let a=(t*2.68+i*.1667)%1;
 let u=(i%2==0?1:-1);
 o(bx+dx+u*a*66,by+stretch-54*4*a*(1-a),6.5*(1-a*.7),8.5*(1-a*.7),A,K,2);}}
 }}
 function devil(t){
 rect(0,0,960,540,0xFF473B);rays(390,241,sin(.32*t)*4,0xF53532);
 halftone(0,0,1.05,D);at(960,540,180);halftone(0,0,1.05,D);end();
 let run=S(t,.79,1.06),slam=hump(t,1.01,1.25),fall=S(t,1.11,1.46),cry=S(t,1.53,1.83),wet=S(t,1.77,2.96),yWater=500-125*wet;
 let x=389-42*fall+5*cry*sin(4*t),y=337+6*sin(1.8*t)+72*slam+30*fall-42*wet+7*cry*sin(3*t);
 let rot=-6+7*sin(t*1.45)+fall*4+cry*sin(t*3)*2;
 let cx=696+8*sin(t*1.2)+83*S(t,1.19,1.71),cy=282+11*sin(t*1.9)+132*Pow(S(t,1.18,1.85),2);
 o(397,471,312,16,0xAA1C32);
 if(t<1.58){for(let i=1;i<=2;i++){
 let a=step(t,i==1?.42:.8,i==1?1.16:1.58);if(a>0&&a<1)slip(696-380*a,182-144*Sin(a*pi)+290*a*a,310*a,1-.39*a,i);}}
 if(t>1&&t<1.42){let a=hump(t,1,1.42);burst(x,y-138,207*a,15,Y,K,t*1.15);}
 let lift=18*hump(t,.09,.42)+15*hump(t,.5,.8);
 shape(-1,K,17,x+39,y+30,x+140,y+110,x+152,y+39,x+136,y+12,x+119,y-14,x+180,y-12,x+180,y+15*sin(t*2));
 shape(-1,D,8,x+39,y+30,x+140,y+110,x+152,y+39,x+136,y+12,x+119,y-14,x+180,y-12,x+180,y+15*sin(t*2));
 at(x+180,y+15*sin(t*2),-14+sin(t*2)*18);poly(D,K,5,-5,-15,30,4,-7,15);end();
 for(let j=-1;j<=1;j+=2){
 let fx=x+j*(55+41*fall+26*slam),fy=463-lift*(j>0?1:0);
 line(K,13,x+j*20,y+47,x+j*63,(fy+y+39)*.5,fx,fy);foot(fx,fy,0,j,1.27);}
 let px=x-189-18*fall,py=y-22-20*sin(t*1.35),pr=-9+6*sin(t*1.35)-16*fall;
 trident(px,py,pr);
 q(K,13,x-40,y-12,x-119,y+44,px,py);o(px,py,16,17);
 let free=S(t,1.11,1.54);
 let handX=lerp(cx-104,x+126,free),handY=lerp(cy+18,y-43+15*sin(t*3),free);
 q(K,13,x+41,y-8,x+102,y+51,handX,handY);
 calendar(t,cx,cy);o(handX,handY,15,17);
 at(x,y,rot*.3,1.42,1.42*(1-.29*slam));poly(0xC92131,K,6,-20,-43,-43,-33,-55,-10,-36,1,-31,-6,-31,34,31,34,31,-6,36,1,55,-10,43,-33,20,-43);
 line(Y,3,-49,-13,-37,-6);line(Y,3,49,-13,37,-6);txt("UTD",0,10,45,21,W,K,2);end();
 let headY=y-135+27*slam;
 at(x,headY,rot,1+slam*.16,1-slam*.24);
 horns();o(0,0,119,117,R,K,8);o(0,3,105,100,W,K,6);
 if(t<1.03){
 at(14,4);for(let j=-1;j<=1;j+=2){eye(j*39,2,8,0,hump(t,.52,.59));line(K,7,j*16,-21,j*55,-37);}
 smile(2,40,1.68);end();star(79,38,18*hump(t,.12,.65),Y,t*150);
 }else if(t<1.28){for(let j=-1;j<=1;j+=2)eye(j*43,14,9,3,0);o(1,55,13,19);}
 else if(t<1.59){for(let j=-1;j<=1;j+=2)o(j*39,9,7,9);o(0,55,10,12);}
 else{
 for(let j=-1;j<=1;j+=2){line(K,8,60*j,-2,32*j,11,60*j,18);q(K,6,60*j,-14,44*j,-11,28*j,-25);}
 at(0,55,0,1,1+.13*sin(t*4.2));shape(0x511D39,K,7,-41,12,-38,-36,-13,-28,0,-21,17,-29,34,-27,42,12,44,35,-10,6,-35,22,-40,24,-43,19,-41,12);
 q(0xFF7992,9,-24,12,-5,-3,24,12);end();}
 if(t>=1.04){
 at(0,-55,-9,1,1);box(-118,-38,236,76,4,K,K,6);box(-119,-42,236,76,5,W,K,6);
 box(-110,-34,218,60,2,-1,D,3);cn("下课",0,-5,122,44,D);for(let j=-1;j<=1;j+=2)star(85*j,-4,13,D);end();}
 end();
 if(t>1.21&&t<1.68){let a=hump(t,1.21,1.68);if(a>.02){at(x+205,headY-104,13,a);txt("?!",0,0,96,83,Y,K,10);end();}}
 if(t>.73&&t<1.28){
 let a=step(t,.73,1.05),b=step(t,1.075,1.28);
 at(x+9,headY-57-423*(1-a*a)-431*b,-8);
 box(-145,-93,290,83,12,0x762D38,K,8);box(-145,-27,290,29,5,K,K,5);
 box(-38,-147,76,65,12,0xA84834,K,8);o(0,-155,73,44,0xAC4438,K,8);q(0xEC8864,8,-48,-171,-18,-191,19,-181);line(0xE48260,6,-126,-79,126,-79);end();}
 if(cry>.01){
 at(x,headY);tears(t,yWater-headY-12,cry);end();
 if(t>1.745){
 let a=S(t,1.745,2.04),left=x-165-640*a,right=x+165+710*a;
 g.beginPath();g.lineTo(right,550);g.lineTo(left-3,550);for(let i=0;i<=75;i++){let xx=lerp(left,right,i/75.0);g.lineTo(xx,yWater+6*sin(xx*.006+t*2)+4*sin(xx*.011-t*1.76)+61*Pow(Abs(i/37.5-1),8));}
 g.closePath();paint(A,K,5);
 for(let j=0;j<18;j++){let xx=(j*143+60*t)%1030-30; if(xx>left&&xx<right)q(j%3==0?0x12ABD6:W,4,xx,yWater+16+(j*37)%149,xx+16,yWater+20+(j*37)%149+5*sin(t*2),xx+35,yWater+16+(j*37)%149);}
 let f=S(t,1.885,1.992);
 if(f>.001){let tx=779-122*S(t,1.98,3.1),ty=414+(yWater-424)*S(t,1.89,2.22)+7*sin(t*1.6);
 boat(tx,ty,8*sin(t*1.66),.85+f*.23);star(tx+99,ty-70,18*hump(t,1.98,2.5));}
 }}
 if(t>2.0){let a=pop(t,2.01,2.28);
 if(a>.01){at(714,167+3*sin(t*2),-7+sin(t*2),a);
 txt("AGAIN?!",3,10,346,116,K,K,15);txt("AGAIN?!",0,0,346,116,Y,K,12);q(K,8,-155,88,19,59,137,87);
 speed(91,-90,-33,47);end();}}
 }

 function draw(seconds){
   if(bg&&(bg.width!==canvas.width||bg.height!==canvas.height))bg=null;
   init();const t=Math.min(3.1,Math.max(0,seconds));
   if(mode==='siu')siu(t);else devil(t);
 }
 function stop(){if(raf!==null)cancelAnimationFrame(raf);raf=null}
 function play(onEnd){
   stop();let t0=null;
   function tick(t){if(t0===null)t0=t;const elapsed=(t-t0)/1000;draw(elapsed);
    if(elapsed<3.1)raf=requestAnimationFrame(tick);
    else {raf=null;if(onEnd)onEnd()}}
   raf=requestAnimationFrame(tick);
 }
 return {draw,play,stop,destroy(){stop();bg=null}};
}
root.KYM240={create,duration:3100};
})(globalThis);

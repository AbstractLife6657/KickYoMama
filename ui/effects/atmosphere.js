/* Independent effect layers. No network requests. No automatic installation. */
(function (root) {
  'use strict';
  const TAU = Math.PI * 2;
  function layer(host, create, fps=30) {
    const canvas = document.createElement('canvas');
    canvas.setAttribute('aria-hidden','true');
    canvas.style.cssText='position:absolute;inset:0;width:100%;height:100%;pointer-events:none';
    const ctx = canvas.getContext('2d');
    host.append(canvas);
    let current=0, last=0, id=0, running=false, active=true, gone=false, shown=true;
    const pref=matchMedia('(prefers-reduced-motion: reduce)');
    const effect=create(ctx);
    function frame(t){
      if(!running)return;
      id=requestAnimationFrame(frame);
      if (last && t-last < 1000/fps-0.6) return;
      const dt=last?Math.min((t-last)/1000,.08):0;
      current+=dt;last=t;
      ctx.clearRect(0,0,host.clientWidth,host.clientHeight);
      effect(current,dt,host.clientWidth,host.clientHeight);
    }
    function update(){
      const play=!gone&&active&&shown&&!pref.matches&&!document.hidden&&host.clientWidth>0&&host.clientHeight>0;
      if(play===running)return;
      running=play;
      if(play){last=0;id=requestAnimationFrame(frame)}
      else {cancelAnimationFrame(id);ctx.clearRect(0,0,canvas.width,canvas.height)}
    }
    const ro=new ResizeObserver(()=>{
      const scale=Math.min(1.5,window.devicePixelRatio||1,2048/Math.max(1,host.clientWidth));
      canvas.width=Math.max(1,Math.round(host.clientWidth*scale));
      canvas.height=Math.max(1,Math.round(host.clientHeight*scale));
      ctx.setTransform(scale,0,0,scale,0,0);update();
    });ro.observe(host);
    const io=new IntersectionObserver(entries=>{shown=entries[0].isIntersecting;update()});
    io.observe(host);
    document.addEventListener('visibilitychange',update);
    pref.addEventListener('change',update);
    return {pause(){active=false;update()},resume(){active=true;update()},destroy(){
      gone=true;update();ro.disconnect();io.disconnect();
      document.removeEventListener('visibilitychange',update);
      pref.removeEventListener('change',update);canvas.remove()
    }};
  }
  function rain(host, density=1){
    return layer(host, ctx=>{
      const drops=Array.from({length:Math.round(510*density)},(_,i)=>{
        const z=i<310?0:i<474?1:2;
        return {x:Math.random()*1.4-.2,y:Math.random()*1.08-.04,
          speed:[.48,.84,1.23][z]*(.78+.39*Math.random()),l:[.008,.018,.032][z]*(.65+.7*Math.random()),
          alpha:[.145,.24,.29][z]*(.6+Math.random()*.65),width:[.64,.94,1.24][z],slope:.21+.06*Math.random()}
      });
      return (t,dt,w,h)=>{
        const wind=.04*Math.sin(1.4*t)+.015*Math.sin(t*3.1);
        ctx.lineCap='round';ctx.strokeStyle='#e2e4ed';
        for(const d of drops){
          const slope=d.slope+wind;
          d.y+=dt*d.speed;d.x-=dt*d.speed*slope*h/w;
          if(d.y>1.05){d.y=-.05;d.x=Math.random()*1.3}
          const x=d.x*w,y=d.y*h, length=d.l*h;
          // Floodlights reveal the streaks, middle kept dark for the title.
          const edge=Math.min(1,Math.abs(d.x-.5)*2);
          ctx.globalAlpha=d.alpha*(.33+.78*edge*edge);
          ctx.lineWidth=d.width*Math.min(1.5,Math.max(.72,h/920));
          ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+slope*length,y-length);ctx.stroke();
        }ctx.globalAlpha=1;
      }
    });
  }
  function breath(host, opt={}){
    const {period=3.65,origin=[.376,.401],strength=1,phase=null}=opt;
    return layer(host,ctx=>{
      // A soft, non-circular condensation wisp assembled once per mount.
      const tiles=Array.from({length:7},()=>{
        const s=document.createElement('canvas');s.width=s.height=96;
        const c=s.getContext('2d');
        for(let n=0;n<17;n++){
          const a=Math.random()*TAU,r=Math.random()*22,x=48+Math.cos(a)*r,y=48+Math.sin(a)*r;
          const g=c.createRadialGradient(x,y,0,x,y,14+Math.random()*12);
          g.addColorStop(0,'rgba(233,237,241,.24)');g.addColorStop(1,'rgba(233,237,241,0)');
          c.fillStyle=g;c.fillRect(0,0,96,96);
        }return s;
      });
      const motes=Array.from({length:58},(_,i)=>({
        offset:.34+.29*(i/58),life:.85+Math.random()*.69,v:.19+.13*Math.random(),
        drift:Math.random()-.5,angle:Math.random()*TAU,s:.76+.55*Math.random(),tile:tiles[i%tiles.length]
      }));
      return (t,dt,w,h)=>{
        const ph=phase?phase():t/period;
        if(!Number.isFinite(ph))return;
        const p=typeof origin==='function'?origin():origin;
        for(const m of motes){
          const age=((ph-m.offset)%1+1)%1*period;
          if(age>=m.life)continue;
          const u=age/m.life;
          const x=w*(p[0]-.005-m.v*(1-Math.exp(-1.67*age)));
          const y=h*p[1]+w*(.018*age+.088*(1-Math.exp(-2.1*age))-.058*age*age
                    +m.drift*.078*age+.012*Math.sin(m.angle+age*4)*age);
          const size=w*(.02+.18*u)*m.s;
          const pulse=.4+.6*Math.sin(Math.PI*(m.offset-.34)/.29);
          ctx.globalAlpha=Math.min(1,.068*strength*pulse*Math.min(1,u*8)*(1-u)**1.4);
          ctx.save();ctx.translate(x,y);ctx.rotate(m.angle+.63*age);ctx.drawImage(m.tile,-size/2,-size/2,size,size);ctx.restore();
        }ctx.globalAlpha=1;
      };
    });
  }
  root.KymAtmosphere={rain,breath};
})(window);


/* CR7 portrait: lip articulation, jaw, shoulders and breath share one clock. */
(function (root) {
  'use strict';

  const PERIOD = 3.85;
  function smoothstep(a,b,x) {
    const t = Math.max(0,Math.min(1,(x-a)/(b-a)));
    return t*t*(3-2*t);
  }

  function evalBreathState(ph) {
    const p = ph - Math.floor(ph);
    const pulse = (a,b,c,d) => smoothstep(a,b,p) * (1-smoothstep(c,d,p));
    // Intake, brief lip press, then a rounded exhale. The jaw follows
    // the lips and releases more slowly than the corners.
    const chest = pulse(0,.30,.32,.84);
    const lift  = pulse(.025,.32,.34,.89);
    const press = pulse(.145,.247,.268,.352);
    const round = pulse(.239,.365,.445,.684);
    const open  = .24*pulse(0,.119,.14,.228) + pulse(.275,.388,.431,.774);
    const jaw   = .18*pulse(.02,.135,.155,.245) + pulse(.285,.41,.454,.805);
    return {lift, chest, p, open, press, round, jaw};
  }

  const VERT_SRC = `
    attribute vec2 aPos;
    varying vec2 vUv;
    void main() {
      vUv = vec2(aPos.x * 0.5 + 0.5, 0.5 - aPos.y * 0.5);
      gl_Position = vec4(aPos, 0.0, 1.0);
    }
  `;

  const FRAG_SRC = `
    precision highp float;
    varying vec2 vUv;
    uniform sampler2D uTex;
    uniform vec4 uBreath; // shoulder lift, chest lift, time in cycle, mist strength
    uniform float uDrift;
    uniform vec4 uMouth; // opening, lip press, rounding, lower jaw

    // Smooth value noise advected along the plume, in portrait-width units.
    float hash(vec2 p) {
      vec3 a = fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));
      a += dot(a, a.yzx + 33.33);
      return fract((a.x+a.y)*a.z);
    }
    float noise(vec2 p) {
      vec2 i=floor(p), f=fract(p);
      f=f*f*(3.-2.*f);
      return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),
                 mix(hash(i+vec2(0.,1.)),hash(i+1.),f.x),f.y);
    }
    float condensation(vec2 uv) {
      // The air becomes visible a short distance beyond the lips. Phase
      // is delayed downstream so the last wisps detach and drift away.
      float d=.375-uv.x;
      float t=uBreath.z;
      if(d<.008 || d>.34 || uv.y<.34 || uv.y>.59 || t<.32 || t>.98) return 0.;
      float age=t-.337-.52*d-2.05*d*d;
      if(age<=0. || age>.29) return 0.;
      float flux=smoothstep(0.,.061,age)*(1.-smoothstep(.074,.29,age));
      float radius=.008+.21*d;
      float y=(uv.y-.402-.0036*uMouth.x)*1.24955;
      float jet=.53*d-1.57*d*d;
      vec2 q=vec2(d-t*.75, y-jet);
      float roll=noise(q*17.+uDrift);
      float warp=noise(q*32.-vec2(uDrift,t*.8));
      float center=jet+d*((roll-.5)*.21+(warp-.5)*.10+.036*sin(uDrift));
      float v=(y-center)/radius;
      float density=exp(-v*v*1.4)*(.28+.86*roll+.42*warp);
      float edge=smoothstep(.008,.055,d)*(1.-smoothstep(.088,.326,d));
      return clamp(.235*edge*flux*density*uBreath.w,0.,.29);
    }
    // Original portrait landmarks in pixels. Work along its inclined lip
    // seam, preserving the peaks and asymmetry of the source photograph.
    vec2 lipsAndJaw(vec2 uv) {
      vec2 size=vec2(1122.,1402.);
      vec2 pt=uv*size;
      if (pt.x<226. || pt.x>620. || pt.y<470. || pt.y>815.) return uv;
      float open=uMouth.x, press=uMouth.y, purse=uMouth.z, jaw=uMouth.w;
      float dx=pt.x-422.;
      float dy=pt.y-562.+.128*dx;
      float zone=(1.-smoothstep(58.,129.,abs(dx)))*(1.-smoothstep(15.,68.,abs(dy)));
      // Corners come inward; the slight leftward projection follows the
      // head angle. Keep the nose stationary and do not paint over the lips.
      float x=dx+zone*((.20*purse-.039*press)*dx+3.8*purse);
      float y0=562.-.128*x+2.9*smoothstep(28.,54.,-x)
               -1.2*smoothstep(8.,26.,x)+2.2*smoothstep(31.,56.,x)
               +1.15*exp(-pow(abs(x+7.)*.12,2.));
      float y=pt.y-y0;
      float edge=1.-smoothstep(16.,57.,abs(x));
      float arch=max(0.,1.-x*x/3249.);
      float gap=3.55*max(edge,arch)+.9;
      float upper=arch*(2.9*press-2.65*open);
      float lower=arch*(13.3*open-4.0*press);
      float top=-gap+upper, bottom=gap+lower;
      float chin=(8.4*jaw-2.9*press)*(1.-smoothstep(58.,180.,abs(dx-7.)));
      float displacement;
      if(y<top){
        displacement=upper*(1.-smoothstep(7.,48.,top-y));
      }else if(y>bottom){
        displacement=mix(lower,chin,smoothstep(5.,48.,y-bottom))
                     *(1.-smoothstep(117.,215.,y));
      }else{
        // Stretch only the existing inner seam. Its bounds always stay
        // ordered, even during the short nearly closed phase.
        displacement=mix(upper,lower,(y-top)/(bottom-top));
      }
      return vec2(422.+x,pt.y-displacement)/size;
    }
    void main() {
      vec2 uv=vUv;
      vec2 sampleUv=lipsAndJaw(uv);
      // Chin ends around y=.48. Constrain deformation below the jaw,
      // letting the chest lead the shoulders by a fraction of a second.
      float side=smoothstep(.075,.38,abs(uv.x-.445));
      float tissue=smoothstep(.495,.666,uv.y)*(1.-smoothstep(.74,1.,uv.y));
      float rise=mix(uBreath.y*.0046,uBreath.x*.0076,side)*tissue;
      sampleUv.y+=rise;
      sampleUv.x-=(uv.x-.45)*.004*uBreath.y*tissue;
      vec4 base=texture2D(uTex,sampleUv);
      float mono=clamp((dot(base.rgb,vec3(.299,.587,.114))-.5)*1.035+.5,0.,1.);
      float fog=condensation(uv);
      float a=base.a+(1.-base.a)*fog;
      float light=mix(mono*base.a,.925,fog);
      gl_FragColor=vec4(vec3(light/max(a,.0001)),a);
    }
  `;

  function compileShader(gl, type, src) {
    const sh = gl.createShader(type);
    gl.shaderSource(sh, src);
    gl.compileShader(sh);
    if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
      console.warn('CR7 shader compile error:', gl.getShaderInfoLog(sh));
      gl.deleteShader(sh);
      return null;
    }
    return sh;
  }

  function mount(wrap, imgEl, opt = {}) {
    if (!wrap || !imgEl) return { pause() {}, resume() {}, destroy() {}, getPhase() { return 0; } };

    const period = opt.period > 0 ? opt.period : PERIOD;
    const strength = Math.max(0, Math.min(1.5, opt.strength ?? 1));
    const pref = matchMedia('(prefers-reduced-motion: reduce)');
    let gone = false;
    let active = true;
    let shown = true;
    let running = false;
    let rafId = 0;
    let lastTs = 0;
    let elapsed = 0;
    let currentPhase = 0;
    let texReady = false;
    let glCanvas = null;
    let gl = null;
    let prog = null;
    let buf = null;
    let tex = null;
    let breathLoc, driftLoc, mouthLoc;

    // Localized WebGL breathing canvas over the exact 1122x1402 portrait box
    try {
      glCanvas = document.createElement('canvas');
      glCanvas.className = 'cr7-breath-webgl';
      glCanvas.setAttribute('aria-hidden', 'true');
      glCanvas.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;pointer-events:none;opacity:0';
      gl = glCanvas.getContext('webgl', { alpha: true, premultipliedAlpha: false, antialias: false, powerPreference: 'default' });
      if (gl) {
        const vs = compileShader(gl, gl.VERTEX_SHADER, VERT_SRC);
        const fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAG_SRC);
        if (vs && fs) {
          prog = gl.createProgram();
          gl.attachShader(prog, vs);
          gl.attachShader(prog, fs);
          gl.linkProgram(prog);
          gl.deleteShader(vs);
          gl.deleteShader(fs);
          if (gl.getProgramParameter(prog, gl.LINK_STATUS)) {
            buf = gl.createBuffer();
            gl.bindBuffer(gl.ARRAY_BUFFER, buf);
            gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
            const loc = gl.getAttribLocation(prog, 'aPos');
            gl.enableVertexAttribArray(loc);
            gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
            gl.useProgram(prog);
            breathLoc = gl.getUniformLocation(prog, 'uBreath');
            driftLoc = gl.getUniformLocation(prog, 'uDrift');
            mouthLoc = gl.getUniformLocation(prog, 'uMouth');
            tex = gl.createTexture();
            gl.bindTexture(gl.TEXTURE_2D, tex);
            gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
            gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
            gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
            gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
            gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
            wrap.appendChild(glCanvas);
          } else {
            gl = null;
          }
        } else {
          gl = null;
        }
      }
    } catch {
      gl = null;
    }

    if (!gl || !prog || !tex) {
      glCanvas?.remove();
      return {pause(){}, resume(){}, destroy(){}, getPhase(){return 0}};
    }

    function uploadTexture() {
      if (gone || !gl || !tex || texReady) return;
      if (!imgEl.complete || !imgEl.naturalWidth) return;
      try {
        gl.bindTexture(gl.TEXTURE_2D, tex);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, imgEl);
        texReady = true;
        resizeCanvas();
        drawPhase(currentPhase);
        if (!pref.matches) {
          glCanvas.style.opacity = '1';
          imgEl.style.opacity = '0';
        }
        update();
      } catch {
        texReady = false;
        imgEl.style.opacity = '1';
      }
    }

    function resizeCanvas() {
      if (!gl || !glCanvas) return;
      const w = wrap.clientWidth || 1;
      const h = wrap.clientHeight || 1;
      const dpr = Math.min(1.5, window.devicePixelRatio || 1, 1400 / Math.max(1, w));
      const cw = Math.max(1, Math.round(w * dpr));
      const ch = Math.max(1, Math.round(h * dpr));
      if (glCanvas.width !== cw || glCanvas.height !== ch) {
        glCanvas.width = cw;
        glCanvas.height = ch;
      }
      gl.viewport(0, 0, cw, ch);
    }

    function drawPhase(ph) {
      if (!gl || !texReady || !prog) return;
      const st = evalBreathState(ph);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.useProgram(prog);
      gl.uniform4f(breathLoc, st.lift, st.chest, st.p, strength);
      gl.uniform1f(driftLoc, elapsed * .52);
      gl.uniform4f(mouthLoc, st.open, st.press, st.round, st.jaw);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    }

    function step(ts) {
      if (!running) return;
      rafId = requestAnimationFrame(step);
      const dt = lastTs ? Math.min((ts - lastTs) / 1000, 0.08) : 0;
      lastTs = ts;
      elapsed += dt;
      // No quantized frame steps or hard resets between breaths.
      currentPhase = (currentPhase + dt / period *
        (1 + .052 * Math.sin(elapsed * .83) + .027 * Math.sin(elapsed * 1.39))) % 1;
      drawPhase(currentPhase);
    }

    function update() {
      const want = texReady && !gone && active && shown && !pref.matches && !document.hidden && wrap.clientWidth > 0 && wrap.clientHeight > 0;
      if (pref.matches && glCanvas) {
        glCanvas.style.opacity = '0';
        imgEl.style.opacity = '1';
      } else if (texReady && glCanvas) {
        glCanvas.style.opacity = '1';
        imgEl.style.opacity = '0';
      }
      if (want === running) return;
      running = want;
      if (running) {
        lastTs = 0;
        rafId = requestAnimationFrame(step);
      } else {
        cancelAnimationFrame(rafId);
      }
    }

    const onImgLoad = () => uploadTexture();
    const onImgErr = () => {
      texReady = false;
      update();
      if (glCanvas) glCanvas.style.opacity = '0';
      imgEl.style.opacity = '1';
    };
    const onCtxLost = (e) => {
      // Leave the source image visible if the graphics context is lost.
      texReady = false;
      update();
      if (glCanvas) glCanvas.style.opacity = '0';
      imgEl.style.opacity = '1';
    };

    imgEl.addEventListener('load', onImgLoad);
    imgEl.addEventListener('error', onImgErr);
    if (glCanvas) glCanvas.addEventListener('webglcontextlost', onCtxLost);

    const ro = new ResizeObserver(() => {
      resizeCanvas();
      if (texReady) drawPhase(currentPhase);
      update();
    });
    ro.observe(wrap);

    const io = new IntersectionObserver((entries) => {
      shown = !!entries[0]?.isIntersecting;
      update();
    });
    io.observe(wrap);

    document.addEventListener('visibilitychange', update);
    pref.addEventListener('change', update);

    if (imgEl.complete && imgEl.naturalWidth) uploadTexture();

    return {
      pause() {
        active = false;
        update();
      },
      resume() {
        active = true;
        update();
      },
      getPhase() {
        return currentPhase;
      },
      setPhaseForTest(ph) {
        elapsed = (((ph % 1) + 1) % 1) * period;
        currentPhase = (elapsed / period) % 1;
        if (texReady) drawPhase(currentPhase);
      },
      destroy() {
        gone = true;
        running = false;
        cancelAnimationFrame(rafId);
        ro.disconnect();
        io.disconnect();
        document.removeEventListener('visibilitychange', update);
        pref.removeEventListener('change', update);
        imgEl.removeEventListener('load', onImgLoad);
        imgEl.removeEventListener('error', onImgErr);
        if (glCanvas) glCanvas.removeEventListener('webglcontextlost', onCtxLost);
        if (gl) {
          try {
            if (tex) gl.deleteTexture(tex);
            if (buf) gl.deleteBuffer(buf);
            if (prog) gl.deleteProgram(prog);
          } catch {}
        }
        glCanvas.remove();
        imgEl.style.opacity = '1';
      }
    };
  }

  root.KymCr7Breath = { mount, evalBreathState, PERIOD };
})(window);


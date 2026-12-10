/* NORD VANGARD flag menu | Wix Studio Custom Element | tag name: nord-menu */
(() => {
  'use strict';
  if (customElements.get('nord-menu')) return;

  const CFG = {
    videos: {
      drop: 'https://raw.githubusercontent.com/bora-alkn/nord-assets/main/video/menu_drop.mp4',
      react: 'https://raw.githubusercontent.com/bora-alkn/nord-assets/main/video/menu_retract.mp4',
      retract: 'https://raw.githubusercontent.com/bora-alkn/nord-assets/main/video/menu_react.mp4'
    },
    mobileMaxPx: 767,
    enableNav: false,
    flagScale: 1.34,
    idleCloseSec: 4,
    tipZoneTop: 0,
    tipZoneHeight: 0.23,
    topCloseHeight: 0.14,
    tipCloseTop: 0.62,
    tipCloseHeight: 0.25,
    dragThresholdPx: 35,
    shadowX: -7,
    shadowY: 1,
    shadowBlur: 6,
    shadowAlpha: 0.15,
    keyLo: 0.4,
    keyHi: 0.44,
    spill: 0.2,
    temp: 0.16,
    vibrance: 0.9,
    contrast: 0.82,
    windStrength: 0.45,
    items: [
      { id: 'item1', label: 'ÜRÜNLER',   href: '/urunler',   top: 0.25, height: 0.12 },
      { id: 'item2', label: 'HİKAYEMİZ', href: '/hikayemiz', top: 0.39, height: 0.07 },
      { id: 'item3', label: 'İLETİŞİM',  href: '/iletisim',  top: 0.48, height: 0.11 }
    ]
  };

  const DEF_CFG = JSON.stringify(CFG);

  const CSS = `
  :host{display:block;position:relative;width:100%;height:100%;overflow:visible;pointer-events:none;user-select:none;-webkit-user-select:none}
  *{box-sizing:border-box;-webkit-tap-highlight-color:transparent}
  .wrap{
    position:relative;width:100%;height:100%;
    transform-origin:50% 0%;
    pointer-events:none;
  }
  .cv{
    display:block;width:100%;height:100%;
    pointer-events:none;
  }
  .hit{
    position:absolute;inset:0;
    pointer-events:none;
  }
  .zone{
    position:absolute;left:0;width:100%;
    pointer-events:auto;
    cursor:pointer;
    background:transparent;
    touch-action:none;
  }
  .zone.dbg-item{
    outline:1px dashed rgba(56,189,248,.9);
    background:rgba(56,189,248,.18);
  }
  .zone.dbg-close{
    outline:1px dashed rgba(248,113,113,.9);
    background:rgba(248,113,113,.18);
  }
  .zone.dbg-tip{
    outline:1px dashed rgba(52,211,153,.9);
    background:rgba(52,211,153,.18);
  }
  video{position:absolute;width:1px;height:1px;opacity:0;pointer-events:none}
  `;

  const TUNE_CSS = `
  *{box-sizing:border-box;-webkit-tap-highlight-color:transparent}
  .tune{
    position:relative;width:100%;height:44vh;max-height:44vh;
    display:flex;flex-direction:column;
    background:#10151b;color:#f2f6fa;
    font:13px/1.35 system-ui,-apple-system,sans-serif;
    border-top:2px solid #38bdf8;
    border-radius:14px 14px 0 0;
    box-shadow:0 -8px 24px rgba(0,0,0,.75);
    pointer-events:auto;touch-action:pan-y;overflow:hidden;
  }
  .tune.min{height:52px;max-height:52px;border:1px solid #38bdf8;border-radius:10px;cursor:pointer}
  .tune.min .tb{display:none}
  .th{
    display:flex;align-items:center;justify-content:space-between;gap:6px;
    padding:8px 10px;background:#182029;
    border-bottom:1px solid #2b3846;
    flex-shrink:0;width:100%;
  }
  .th-title{
    font-weight:700;font-size:11px;letter-spacing:.04em;
    color:#7dd3fc;flex:1;min-width:0;
    white-space:nowrap;overflow:hidden;text-overflow:ellipsis;
  }
  .th-btns{display:flex;gap:5px;flex-shrink:0;align-items:center}
  .tb{
    flex:1 1 auto;width:100%;
    overflow-y:auto;overflow-x:hidden;
    -webkit-overflow-scrolling:touch;overscroll-behavior:contain;
    touch-action:pan-y;
    padding:10px 16px 110px 16px;
  }
  .tune h4{
    margin:16px 0 8px;padding-bottom:4px;
    font-size:11px;font-weight:700;letter-spacing:.06em;
    color:#38bdf8;border-bottom:1px solid #273442;
  }
  .tune h4:first-child{margin-top:2px}
  .sl-row{margin:12px 0;padding:4px 0;width:100%}
  .sl-head{
    display:flex;justify-content:space-between;align-items:center;gap:8px;
    margin-bottom:6px;font-size:12px;color:#e2e8f0;
  }
  .sl-name{font-weight:600}
  .sl-val{font-variant-numeric:tabular-nums;font-weight:700;color:#7dd3fc;flex-shrink:0}

  /* ── Sadece yuvarlak ayar butonundan (thumb) sürüklenebilen slider ── */
  .tune input[type=range]{
    -webkit-appearance:none;appearance:none;
    display:block;width:100%;height:26px;margin:0;
    background:transparent;
    pointer-events:none;
    touch-action:pan-y;
  }
  .tune input[type=range]::-webkit-slider-runnable-track{
    height:6px;border-radius:999px;background:#2b3846;border:1px solid #3b4c5e;
    pointer-events:none;
  }
  .tune input[type=range]::-webkit-slider-thumb{
    -webkit-appearance:none;appearance:none;
    width:22px;height:22px;margin-top:-9px;
    border-radius:50%;background:#38bdf8;border:2px solid #0b1219;
    box-shadow:0 2px 6px rgba(0,0,0,.6);
    pointer-events:auto;cursor:grab;touch-action:none;
  }
  .tune input[type=range]::-webkit-slider-thumb:active{cursor:grabbing;background:#7dd3fc;transform:scale(1.1)}
  .tune input[type=range]::-moz-range-track{
    height:6px;border-radius:999px;background:#2b3846;border:1px solid #3b4c5e;
    pointer-events:none;
  }
  .tune input[type=range]::-moz-range-thumb{
    width:22px;height:22px;border-radius:50%;background:#38bdf8;border:2px solid #0b1219;
    box-shadow:0 2px 6px rgba(0,0,0,.6);
    pointer-events:auto;cursor:grab;touch-action:none;
  }
  .tune input[type=range]::-moz-range-thumb:active{cursor:grabbing;background:#7dd3fc}

  .tune button{
    padding:6px 9px;font-size:11px;font-weight:700;
    background:#24303c;color:#f8fafc;
    border:1px solid #475569;border-radius:7px;
    cursor:pointer;min-height:32px;
    display:inline-flex;align-items:center;justify-content:center;gap:4px;
  }
  .tune button:disabled{opacity:.38;cursor:not-allowed}
  .tune button.act{background:#2aa86b;border-color:#2aa86b;color:#08140d}
  .tune button:not(:disabled):active{background:#38bdf8;color:#081018}
  .tune .row{display:flex;gap:8px;flex-wrap:wrap;margin:6px 0 12px}
  .lc{
    background:#161e27;border:1px solid #293644;border-radius:10px;
    padding:10px 12px;margin:10px 0;width:100%;
  }
  .lc b{display:block;margin-bottom:6px;font-size:12px;color:#fdba74}
  `;

  // ── Ortak ayar paneli yöneticisi ──
  const dock = (() => {
    const g = window.__nordDock || (window.__nordDock = { items: [], active: null, z: 2147483000 });
    if (g.mount) return g;
    const BAR = 52, GAP = 4;
    g.layout = () => {
      const E = Math.round(innerHeight * 0.44);
      const act = g.items.find((i) => i.id === g.active && !i.collapsed);
      const safe = 'env(safe-area-inset-bottom,0px)';
      let y = 0;
      g.items.forEach((i) => {
        i.panel.classList.toggle('min', i !== act);
        const b = i.panel.querySelector('[data-act="min"]');
        if (b) b.textContent = i === act ? '–' : '+';
      });
      if (act) { act.host.style.bottom = safe; y = E + GAP; }
      g.items.filter((i) => i !== act).forEach((i) => {
        i.host.style.bottom = `calc(${y}px + ${safe})`;
        y += BAR + GAP;
      });
    };
    g.mount = ({ id, css }) => {
      const host = document.createElement('div');
      host.dataset.nordTune = id;
      host.style.cssText = 'position:fixed;right:0;width:min(100vw,520px);pointer-events:none;';
      host.style.zIndex = ++g.z;
      const sh = host.attachShadow({ mode: 'open' });
      sh.innerHTML = `<style>${css}</style><div class="tune"></div>`;
      const panel = sh.querySelector('.tune');
      document.body.appendChild(host);
      g.items.push({ id, host, panel, collapsed: false });
      if (g.active == null) g.active = id;
      if (!g.rz) { g.rz = true; addEventListener('resize', g.layout); }
      g.layout();
      return panel;
    };
    g.raise = (id) => { const i = g.items.find((x) => x.id === id); if (i) i.host.style.zIndex = ++g.z; };
    g.activate = (id) => {
      const i = g.items.find((x) => x.id === id);
      if (!i) return;
      g.active = id; i.collapsed = false; i.host.style.zIndex = ++g.z; g.layout();
    };
    g.toggle = (id) => {
      const i = g.items.find((x) => x.id === id);
      if (!i) return;
      if (g.active === id && !i.collapsed) { i.collapsed = true; g.layout(); } else g.activate(id);
    };
    return g;
  })();

  const clamp = (v, a, b) => Math.min(Math.max(v, a), b);

  class NordMenu extends HTMLElement {
    connectedCallback() {
      if (!this.built) { this.built = true; this.build(); }
      this.onResize = this.onResize || (() => this.layout());
      addEventListener('resize', this.onResize);
      this.lastNow = performance.now();
      this._raf = requestAnimationFrame(this.tick);
    }
    disconnectedCallback() {
      cancelAnimationFrame(this._raf);
      removeEventListener('resize', this.onResize);
      if (this._unbindWind) this._unbindWind();
      clearTimeout(this.idleTimer);
    }

    build() {
      const r = this.attachShadow({ mode: 'open' });
      r.innerHTML = `<style>${CSS}</style>
      <div class="wrap">
        <canvas class="cv"></canvas>
        <div class="hit">
          <div class="zone z-tip" data-z="tip"></div>
          <div class="zone z-top-close" data-z="topClose"></div>
          <div class="zone z-tip-close" data-z="tipClose"></div>
          ${CFG.items.map((it, i) => `<div class="zone z-item" data-z="item" data-i="${i}" title="${it.label}"></div>`).join('')}
        </div>
      </div>`;

      const q = (s) => r.querySelector(s), qa = (s) => [...r.querySelectorAll(s)];
      this.wrap = q('.wrap');
      this.cv = q('.cv');
      this.zTip = q('.z-tip');
      this.zTopClose = q('.z-top-close');
      this.zTipClose = q('.z-tip-close');
      this.zItems = qa('.z-item');

      this.state = 'closed';
      this.activeKey = 'drop';
      this.idleTimer = null;
      this.dbgZones = false;
      this.needsDraw = true;
      this.undoStack = [];
      this.sliderDragging = false;

      // Kapalı flama ucu rüzgar fiziği durumu (sağdan sola esiş)
      this.windPos = 0;
      this.windVel = 0;
      this.windPhase = 0;

      this.tick = this.tick.bind(this);

      this.vids = {};
      ['drop', 'react', 'retract'].forEach((k) => {
        const v = document.createElement('video');
        v.muted = true; v.defaultMuted = true; v.playsInline = true; v.preload = 'auto'; v.crossOrigin = 'anonymous';
        v.setAttribute('muted', ''); v.setAttribute('playsinline', ''); v.setAttribute('webkit-playsinline', '');
        v.src = CFG.videos[k];
        r.appendChild(v);
        this.vids[k] = v;

        v.addEventListener('loadedmetadata', () => {
          if (!this.cv.width && v.videoWidth) {
            this.cv.width = v.videoWidth;
            this.cv.height = v.videoHeight;
          }
          if (k === 'drop' && this.state === 'closed') {
            try { v.currentTime = 0.02; } catch (e) {}
          }
          this.needsDraw = true;
        });

        v.addEventListener('loadeddata', () => { this.needsDraw = true; });
        v.addEventListener('seeked', () => { this.needsDraw = true; });

        v.addEventListener('ended', () => {
          if (k === 'drop' && this.state === 'dropping') {
            this.state = 'open';
            this.armIdleClose();
            this.layout();
          } else if (k === 'react' && this.state === 'reacting') {
            this.state = 'open';
            this.armIdleClose();
            this.layout();
          } else if (k === 'retract' && this.state === 'retracting') {
            this.state = 'closed';
            this.activeKey = 'drop';
            try { this.vids.drop.currentTime = 0.02; } catch (e) {}
            this.needsDraw = true;
            this.layout();
          }
        });
      });

      this.setupGL();
      this.bindEvents();
      this.bindWindScroll();
      this.layout();

      this.tuneOn = /[?&]tune/.test(location.search);
      if (this.tuneOn) this.initTune();
    }

    pushUndo() {
      const snap = JSON.stringify(CFG);
      if (this.undoStack.length && this.undoStack[this.undoStack.length - 1] === snap) return;
      this.undoStack.push(snap);
      if (this.undoStack.length > 50) this.undoStack.shift();
      this.updateUndoBtn();
    }

    applyUndo() {
      if (!this.undoStack.length) return;
      const prev = JSON.parse(this.undoStack.pop());
      Object.assign(CFG, prev);
      this.needsDraw = true;
      this.layout();
      this.renderTune();
    }

    updateUndoBtn() {
      if (!this.tuneRoot) return;
      const b = this.tuneRoot.querySelector('[data-act="undo"]');
      if (b) b.disabled = this.undoStack.length === 0;
    }

    // Sağdan sola esen scroll rüzgar darbesi
    gustLeft(power) {
      if (this.state !== 'closed' || CFG.windStrength <= 0.01) return;
      const impulse = clamp(power, 0.25, 2.4) * CFG.windStrength;
      this.windVel += impulse * 1.15;
      this.windVel = clamp(this.windVel, -1.2, 2.2);
    }

    bindWindScroll() {
      let lastScrollY = window.scrollY || window.pageYOffset || 0;
      let lastTouchY = null;

      const onScroll = () => {
        const y = window.scrollY || window.pageYOffset || 0;
        const dy = Math.abs(y - lastScrollY);
        lastScrollY = y;
        if (dy > 0.2) this.gustLeft(Math.max(0.35, Math.min(dy / 22, 1.8)));
      };

      const onWheel = (e) => {
        const dy = Math.abs(e.deltaY || 0);
        if (dy > 1) this.gustLeft(Math.max(0.4, Math.min(dy / 35, 1.8)));
      };

      const onTouchStart = (e) => {
        if (e.touches && e.touches.length) lastTouchY = e.touches[0].clientY;
      };

      const onTouchMove = (e) => {
        if (lastTouchY == null || !e.touches || !e.touches.length) return;
        const y = e.touches[0].clientY;
        const dy = Math.abs(y - lastTouchY);
        lastTouchY = y;
        if (dy > 0.5) this.gustLeft(Math.max(0.4, Math.min(dy / 18, 1.8)));
      };

      window.addEventListener('scroll', onScroll, { passive: true });
      window.addEventListener('wheel', onWheel, { passive: true });
      window.addEventListener('touchstart', onTouchStart, { passive: true });
      window.addEventListener('touchmove', onTouchMove, { passive: true });

      this._unbindWind = () => {
        window.removeEventListener('scroll', onScroll);
        window.removeEventListener('wheel', onWheel);
        window.removeEventListener('touchstart', onTouchStart);
        window.removeEventListener('touchmove', onTouchMove);
      };
    }

    setupGL() {
      const gl = this.cv.getContext('webgl', { alpha: true, premultipliedAlpha: true, antialias: false });
      if (!gl) return;
      const sh = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); return s; };
      const prog = gl.createProgram();
      gl.attachShader(prog, sh(gl.VERTEX_SHADER, 'attribute vec2 p;varying vec2 v;void main(){v=vec2(p.x*.5+.5,1.-(p.y*.5+.5));gl_Position=vec4(p,0.,1.);}'));
      gl.attachShader(prog, sh(gl.FRAGMENT_SHADER,
        'precision mediump float;varying vec2 v;uniform sampler2D t;uniform vec3 k;uniform vec3 ccAdj;uniform vec2 wind;' +
        'vec2 cc(vec3 c){return vec2(-0.169*c.r-0.331*c.g+0.5*c.b,0.5*c.r-0.419*c.g-0.081*c.b);}' +
        'void main(){' +
        // Kapalı flama ucu (v.y: 0.0 -> 0.28) sağdan sola doğru esen rüzgarla sola savrulur (uv.x + offset => görüntü sola kayar)
        'float bend=smoothstep(0.0,0.26,v.y);' +
        'float flutter=sin(v.y*24.0-wind.y)*0.18*abs(wind.x)*bend;' +
        'vec2 uv=vec2(v.x+(wind.x*bend+flutter),v.y);' +
        'if(uv.x<0.0||uv.x>1.0){gl_FragColor=vec4(0.);return;}' +
        'vec4 c=texture2D(t,uv);' +
        'vec3 kc=(texture2D(t,vec2(.04,.04)).rgb+texture2D(t,vec2(.96,.04)).rgb+texture2D(t,vec2(.04,.96)).rgb+texture2D(t,vec2(.96,.96)).rgb)*.25;' +
        'float d=length(cc(c.rgb)-cc(kc));' +
        'float a=smoothstep(k.x,k.y,d);' +
        'a=a<.05?0.:a;' +
        'float m=max(c.r,c.b);' +
        'c.g=mix(c.g,min(c.g,m),k.z);' +
        'vec3 rgb=c.rgb;' +
        'rgb.r=clamp(rgb.r+ccAdj.x*0.14,0.,1.);' +
        'rgb.b=clamp(rgb.b-ccAdj.x*0.14,0.,1.);' +
        'float luma=dot(rgb,vec3(0.299,0.587,0.114));' +
        'rgb=mix(vec3(luma),rgb,ccAdj.y);' +
        'rgb=(rgb-0.5)*ccAdj.z+0.5;' +
        'rgb=clamp(rgb,0.,1.);' +
        'gl_FragColor=vec4(rgb*a,a);}'));
      gl.linkProgram(prog); gl.useProgram(prog);
      const buf = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, buf);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
      const loc = gl.getAttribLocation(prog, 'p');
      gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
      const tex = gl.createTexture();
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.uniform1i(gl.getUniformLocation(prog, 't'), 0);
      this.uK = gl.getUniformLocation(prog, 'k');
      this.uCC = gl.getUniformLocation(prog, 'ccAdj');
      this.uWind = gl.getUniformLocation(prog, 'wind');
      this.gl = gl;
    }

    draw() {
      const gl = this.gl, v = this.vids[this.activeKey];
      if (!gl || !v || v.readyState < 2 || !v.videoWidth) return;
      try {
        if (this.cv.width !== v.videoWidth || this.cv.height !== v.videoHeight) {
          this.cv.width = v.videoWidth;
          this.cv.height = v.videoHeight;
        }
        gl.uniform3f(this.uK, CFG.keyLo, CFG.keyHi, CFG.spill);
        gl.uniform3f(this.uCC, CFG.temp, CFG.vibrance, CFG.contrast);
        gl.uniform2f(this.uWind, this.state === 'closed' ? this.windPos : 0, this.windPhase);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, v);
        gl.viewport(0, 0, gl.canvas.width, gl.canvas.height);
        gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      } catch (e) {}
    }

    playClip(key, nextState) {
      const v = this.vids[key];
      if (!v) return;
      Object.values(this.vids).forEach((ov) => { if (ov !== v && !ov.paused) ov.pause(); });
      this.activeKey = key;
      this.state = nextState;
      this.windPos = 0;
      this.windVel = 0;
      this.needsDraw = true;
      try { v.currentTime = 0; } catch (e) {}
      const p = v.play();
      if (p && p.catch) p.catch(() => {});
      this.layout();
    }

    openMenu() {
      if (this.state === 'open' || this.state === 'dropping') return;
      this.playClip('drop', 'dropping');
    }

    closeMenu() {
      clearTimeout(this.idleTimer);
      if (this.state === 'closed' || this.state === 'retracting') return;
      this.playClip('retract', 'retracting');
    }

    reactMenu() {
      if (this.state !== 'open') return;
      clearTimeout(this.idleTimer);
      this.playClip('react', 'reacting');
    }

    armIdleClose() {
      clearTimeout(this.idleTimer);
      if (CFG.idleCloseSec <= 0) return;
      this.idleTimer = setTimeout(() => {
        if (this.state === 'open') this.closeMenu();
      }, CFG.idleCloseSec * 1000);
    }

    bindEvents() {
      let startY = 0, activeZone = null;

      const onDown = (e) => {
        const z = e.target && e.target.closest && e.target.closest('.zone');
        if (!z) return;
        startY = e.clientY != null ? e.clientY : (e.touches && e.touches[0] ? e.touches[0].clientY : 0);
        activeZone = z;
      };

      const onUp = (e) => {
        if (!activeZone) return;
        const z = activeZone;
        activeZone = null;
        const endY = e.clientY != null ? e.clientY : (e.changedTouches && e.changedTouches[0] ? e.changedTouches[0].clientY : startY);
        const dy = endY - startY;

        if (Math.abs(dy) >= CFG.dragThresholdPx) {
          if (dy > 0 && this.state === 'closed') { this.openMenu(); return; }
          if (dy < 0 && this.state !== 'closed') { this.closeMenu(); return; }
        }

        const type = z.dataset.z;
        if (type === 'tip') {
          if (this.state === 'closed') this.openMenu();
          else this.reactMenu();
        } else if (type === 'topClose' || type === 'tipClose') {
          this.closeMenu();
        } else if (type === 'item') {
          const it = CFG.items[+z.dataset.i];
          this.armIdleClose();
          this.dispatchEvent(new CustomEvent('nord-menu', { detail: { id: it.id, label: it.label, href: it.href }, bubbles: true, composed: true }));
          if (CFG.enableNav && it.href) location.href = it.href;
          else this.reactMenu();
        }
      };

      if (window.PointerEvent) {
        this.wrap.addEventListener('pointerdown', onDown);
        window.addEventListener('pointerup', onUp);
      } else {
        this.wrap.addEventListener('touchstart', onDown, { passive: true });
        window.addEventListener('touchend', onUp, { passive: true });
        this.wrap.addEventListener('mousedown', onDown);
        window.addEventListener('mouseup', onUp);
      }
    }

    layout() {
      this.wrap.style.transform = `scale(${CFG.flagScale})`;
      this.cv.style.filter = `drop-shadow(${CFG.shadowX}px ${CFG.shadowY}px ${CFG.shadowBlur}px rgba(0,0,0,${CFG.shadowAlpha}))`;

      const isOpen = this.state === 'open' || this.state === 'reacting';
      this.zTip.style.top = (CFG.tipZoneTop * 100) + '%';
      this.zTip.style.height = (CFG.tipZoneHeight * 100) + '%';
      this.zTip.style.display = this.state === 'closed' ? 'block' : 'none';
      this.zTip.classList.toggle('dbg-tip', this.dbgZones);

      this.zTopClose.style.top = '0%';
      this.zTopClose.style.height = (CFG.topCloseHeight * 100) + '%';
      this.zTopClose.style.display = isOpen ? 'block' : 'none';
      this.zTopClose.classList.toggle('dbg-close', this.dbgZones);

      this.zTipClose.style.top = (CFG.tipCloseTop * 100) + '%';
      this.zTipClose.style.height = (CFG.tipCloseHeight * 100) + '%';
      this.zTipClose.style.display = isOpen ? 'block' : 'none';
      this.zTipClose.classList.toggle('dbg-close', this.dbgZones);

      this.zItems.forEach((el, i) => {
        const it = CFG.items[i];
        el.style.top = (it.top * 100) + '%';
        el.style.height = (it.height * 100) + '%';
        el.style.display = isOpen ? 'block' : 'none';
        el.classList.toggle('dbg-item', this.dbgZones);
      });
      this.needsDraw = true;
    }

    tick(now) {
      this._raf = requestAnimationFrame(this.tick);
      const dt = Math.min((now - this.lastNow) / 1000, 0.05);
      this.lastNow = now;

      // Kapalı flama ucu rüzgar yay-sönümleme güncellemesi (pozitif windPos => sola doğru savrulma)
      let windActive = false;
      if (this.state === 'closed' && (Math.abs(this.windPos) > 0.0002 || Math.abs(this.windVel) > 0.001)) {
        const stiffness = 24.0;
        const damping = 4.6;
        const acc = -stiffness * this.windPos - damping * this.windVel;
        this.windVel += acc * dt;
        this.windPos += this.windVel * dt;
        this.windPos = clamp(this.windPos, -0.05, 0.16);
        this.windPhase += dt * 13.0;
        windActive = true;
      } else if (this.windPos !== 0 || this.windVel !== 0) {
        this.windPos = 0;
        this.windVel = 0;
        this.needsDraw = true;
      }

      const v = this.vids[this.activeKey];
      if (v && (!v.paused || this.needsDraw || windActive)) {
        this.draw();
        if (v.paused && !windActive) this.needsDraw = false;
      }
    }

    initTune() {
      const root = dock.mount({ id: 'flag', css: TUNE_CSS });
      this.tuneRoot = root;
      root.addEventListener('touchstart', (e) => { dock.raise('flag'); e.stopPropagation(); }, { passive: true });
      root.addEventListener('touchmove', (e) => { e.stopPropagation(); }, { passive: true });
      root.addEventListener('mousedown', () => dock.raise('flag'));

      const endDrag = () => { this.sliderDragging = false; };
      root.addEventListener('pointerdown', (e) => {
        if (e.target && e.target.matches('input[type=range]')) {
          this.sliderDragging = true;
          this.pushUndo();
        }
      });
      window.addEventListener('pointerup', endDrag);
      window.addEventListener('pointercancel', endDrag);

      root.addEventListener('input', (e) => {
        const t = e.target, d = t.dataset;
        if (!this.sliderDragging) return;
        if (d.g) {
          CFG[d.g] = +t.value;
          this.needsDraw = true;
          this.layout();
        } else if (d.item != null) {
          CFG.items[+d.item][d.f] = +t.value;
          this.layout();
        } else return;
        const row = t.closest('.sl-row'), out = row && row.querySelector('.sl-val');
        if (out) out.textContent = (+t.value).toFixed(2);
      });

      root.addEventListener('click', (e) => {
        const b = e.target.closest('button');
        if (!b) return;
        const a = b.dataset.act;
        if (a === 'min') { dock.toggle('flag'); return; }
        dock.activate('flag');
        if (a === 'undo') this.applyUndo();
        else if (a === 'open') this.openMenu();
        else if (a === 'close') this.closeMenu();
        else if (a === 'react') this.reactMenu();
        else if (a === 'windTest') this.gustLeft(1.4);
        else if (a === 'dbg') { this.dbgZones = !this.dbgZones; this.layout(); this.renderTune(); }
        else if (a === 'nav') { this.pushUndo(); CFG.enableNav = !CFG.enableNav; this.renderTune(); }
        else if (a === 'reset') { this.pushUndo(); Object.assign(CFG, JSON.parse(DEF_CFG)); this.needsDraw = true; this.layout(); this.renderTune(); }
        else if (a === 'copy') {
          const txt = JSON.stringify(CFG);
          (navigator.clipboard ? navigator.clipboard.writeText(txt) : Promise.reject()).catch(() => prompt('Kopyala:', txt));
          b.textContent = 'KOPYALANDI'; setTimeout(() => { b.textContent = 'KOPYALA'; }, 1500);
        }
      });
      this.renderTune();
    }

    renderTune() {
      const isMin = this.tuneRoot.classList.contains('min');
      const sl = (attrs, name, a, b, st, v) => `
        <div class="sl-row">
          <div class="sl-head"><span class="sl-name">${name}</span><span class="sl-val">${(+v).toFixed(2)}</span></div>
          <input type="range" ${attrs} min="${a}" max="${b}" step="${st}" value="${v}">
        </div>`;
      const GC = [
        ['temp', 'renk sıcaklığı', -1, 1, 0.02, CFG.temp],
        ['vibrance', 'canlılık', 0, 2, 0.02, CFG.vibrance],
        ['contrast', 'kontrast', 0.4, 2, 0.02, CFG.contrast]
      ];
      const G = [
        ['windStrength', 'rüzgar şiddeti (scroll)', 0, 2.5, 0.05, CFG.windStrength],
        ['flagScale', 'bayrak ölçek', 0.6, 2.0, 0.02, CFG.flagScale],
        ['idleCloseSec', 'otomatik kapanma sn', 0, 15, 0.5, CFG.idleCloseSec],
        ['dragThresholdPx', 'sürükleme eşiği px', 10, 100, 1, CFG.dragThresholdPx],
        ['tipZoneTop', 'uç açma y', 0, 0.5, 0.01, CFG.tipZoneTop],
        ['tipZoneHeight', 'uç açma yükseklik', 0.05, 0.5, 0.01, CFG.tipZoneHeight],
        ['topCloseHeight', 'üst kapatma yükseklik', 0.05, 0.4, 0.01, CFG.topCloseHeight],
        ['tipCloseTop', 'alt kapatma y', 0.4, 0.9, 0.01, CFG.tipCloseTop],
        ['tipCloseHeight', 'alt kapatma yükseklik', 0.05, 0.5, 0.01, CFG.tipCloseHeight],
        ['shadowX', 'gölge x', -30, 30, 1, CFG.shadowX],
        ['shadowY', 'gölge y', -30, 30, 1, CFG.shadowY],
        ['shadowBlur', 'gölge blur', 0, 30, 1, CFG.shadowBlur],
        ['shadowAlpha', 'gölge opaklık', 0, 1, 0.01, CFG.shadowAlpha],
        ['keyLo', 'key eşik alt', 0.05, 0.8, 0.01, CFG.keyLo],
        ['keyHi', 'key eşik üst', 0.05, 0.8, 0.01, CFG.keyHi],
        ['spill', 'yeşil sızıntı', 0, 1, 0.02, CFG.spill]
      ];
      this.tuneRoot.innerHTML = `
        <div class="th">
          <button data-act="min">${isMin ? '+' : '–'}</button>
          <span class="th-title">BAYRAK MENÜ AYARI</span>
          <div class="th-btns">
            <button data-act="undo" title="Geri Al (Undo)" ${this.undoStack.length === 0 ? 'disabled' : ''}>↶</button>
            <button data-act="reset">SIFIRLA</button>
            <button data-act="copy">KOPYALA</button>
          </div>
        </div>
        <div class="tb">
          <div class="row">
            <button data-act="open">AÇ</button>
            <button data-act="react">DALGALAN</button>
            <button data-act="close">KAPAT</button>
            <button data-act="windTest">RÜZGAR TEST</button>
            <button data-act="dbg" class="${this.dbgZones ? 'act' : ''}">ALANLAR: ${this.dbgZones ? 'AÇIK' : 'KAPALI'}</button>
            <button data-act="nav">LİNK: ${CFG.enableNav ? 'AÇIK' : 'KAPALI'}</button>
          </div>
          <h4>VİDEO RENK AYARLARI</h4>
          ${GC.map(([k, n, a, b, st, v]) => sl(`data-g="${k}"`, n, a, b, st, v)).join('')}
          <h4>GENEL & GÖLGE & KEY</h4>
          ${G.map(([k, n, a, b, st, v]) => sl(`data-g="${k}"`, n, a, b, st, v)).join('')}
          <h4>MENÜ ÖĞELERİ</h4>
          ${CFG.items.map((it, i) => `
            <div class="lc">
              <b>${it.label} (${it.href})</b>
              ${sl(`data-item="${i}" data-f="top"`, 'dikey y', 0, 0.9, 0.01, it.top)}
              ${sl(`data-item="${i}" data-f="height"`, 'yükseklik', 0.02, 0.3, 0.01, it.height)}
            </div>`).join('')}
        </div>`;
    }
  }

  customElements.define('nord-menu', NordMenu);
})();

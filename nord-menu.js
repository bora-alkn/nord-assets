/* NORD VANGARD Mobil Flama Menü | Wix Studio Custom Element | tag name: nord-menu */
(() => {
  'use strict';
  if (customElements.get('nord-menu')) return;

  const VIDEO_BASE = 'https://raw.githubusercontent.com/bora-alkn/nord-assets/main/video';

  const CFG = {
    videos: {
      drop:    VIDEO_BASE + '/menu_drop.mp4',
      react:   VIDEO_BASE + '/menu_retract.mp4',
      retract: VIDEO_BASE + '/menu_react.mp4'
    },
    mobileMaxPx: 767,
    enableNav: false,
    flagScale: 1.68,
    idleCloseSec: 13,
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
    flagSat: 1,        // bayrak canlılığı (1 = orijinal, >1 daha canlı)
    flagBright: 1,     // parlaklık
    flagContrast: 1,   // kontrast
    flagHue: 0,        // ton kaydırma (derece)
    keyLo: 0.40,
    keyHi: 0.44,
    spill: 0.20,
    items: [
      { id: 'item1', label: 'ÜRÜNLER',   href: '/urunler',   top: 0.25, height: 0.12 },
      { id: 'item2', label: 'HİKAYEMİZ', href: '/hikayemiz', top: 0.39, height: 0.07 },
      { id: 'item3', label: 'İLETİŞİM',  href: '/iletisim',  top: 0.48, height: 0.11 }
    ]
  };

  const DEF_CFG = JSON.stringify(CFG);
  const clamp = (v, a, b) => Math.min(Math.max(v, a), b);

  const CSS = `
  :host{
    display:block;position:relative;width:100%;height:100%;min-width:140px;min-height:280px;
    overflow:visible;background:transparent;
    user-select:none;-webkit-user-select:none;
    -webkit-tap-highlight-color:transparent;
    touch-action:pan-y;
    pointer-events:none;
  }
  @media (min-width: 768px){
    :host(:not(.force-show)){
      display:none !important;
      visibility:hidden !important;
      pointer-events:none !important;
    }
  }
  *{
    box-sizing:border-box;
    -webkit-tap-highlight-color:transparent;
    outline:none !important;
  }
  .wrap{
    position:relative;width:100%;height:100%;min-height:280px;
    overflow:visible;pointer-events:none;
    transform-origin:top center;
  }
  .cv{
    position:absolute;inset:0;width:100%;height:100%;object-fit:contain;
    pointer-events:none;will-change:filter;
  }
  .hit-layer{position:absolute;inset:0;pointer-events:none}
  .tip-zone{
    position:absolute;left:5%;right:5%;top:0;height:23%;
    pointer-events:auto;cursor:pointer;touch-action:none;
    background:transparent;
  }
  .close-top,.close-tip{
    position:absolute;left:8%;right:8%;
    pointer-events:none;opacity:0;cursor:pointer;
    background:transparent;
  }
  .menu-btn{
    position:absolute;left:10%;right:10%;
    pointer-events:none;opacity:0;cursor:pointer;
    background:transparent;border:none;padding:0;margin:0;
    appearance:none;-webkit-appearance:none;
  }
  .menu-btn:focus,.menu-btn:active,.tip-zone:focus,.tip-zone:active{
    outline:none !important;
    box-shadow:none !important;
    background:transparent;
  }
  .wrap.open .menu-btn,
  .wrap.open .close-top,
  .wrap.open .close-tip{pointer-events:auto}
  .wrap.open .tip-zone{pointer-events:none}

  .wrap.tune-mode{outline:1px dashed rgba(42,168,107,.6) !important}
  .wrap.tune-mode .tip-zone{background:rgba(42,168,107,.25);border:1px dashed #2aa86b}
  .wrap.tune-mode .close-top,
  .wrap.tune-mode .close-tip{opacity:1;background:rgba(92,164,255,.25);border:1px dashed #5ca4ff;color:#fff;font:700 9px/1 system-ui,sans-serif;display:flex;align-items:center;justify-content:center;text-shadow:0 1px 2px #000}
  .wrap.tune-mode .menu-btn{opacity:1;background:rgba(255,157,110,.28);border:1px dashed #ff9d6e;color:#fff;font:700 10px/1 system-ui,sans-serif;display:flex;align-items:center;justify-content:center;text-shadow:0 1px 3px #000}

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
  .tune.min .tb,.tune.min .status-bar{display:none}
  .th{
    display:flex;align-items:center;justify-content:space-between;gap:8px;
    padding:8px 12px;background:#182029;
    border-bottom:1px solid #2b3846;
    flex-shrink:0;width:100%;
  }
  .th-title{
    font-weight:700;font-size:12px;letter-spacing:.05em;
    color:#7dd3fc;flex:1;min-width:0;
    white-space:nowrap;overflow:hidden;text-overflow:ellipsis;
  }
  .th-btns{display:flex;gap:6px;flex-shrink:0}
  .status-bar{
    padding:5px 14px;background:#151d25;color:#7ee2b8;
    font-size:11px;border-bottom:1px solid #263340;
    white-space:nowrap;overflow:hidden;text-overflow:ellipsis;flex-shrink:0;
  }
  .status-bar.err{color:#ff897d}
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
    margin-bottom:4px;font-size:12px;color:#e2e8f0;
  }
  .sl-name{font-weight:600}
  .sl-val{font-variant-numeric:tabular-nums;font-weight:700;color:#7dd3fc;flex-shrink:0}
  .tune input[type=range]{
    display:block;width:100%;height:26px;margin:0;
    accent-color:#38bdf8;touch-action:pan-x;
  }
  .tune button{
    padding:6px 10px;font-size:11px;font-weight:700;
    background:#24303c;color:#f8fafc;
    border:1px solid #475569;border-radius:7px;
    cursor:pointer;min-height:34px;
  }
  .tune button.act{background:#2aa86b;border-color:#2aa86b;color:#08140d}
  .tune button:active{background:#38bdf8;color:#081018}
  .tune .row{display:flex;gap:8px;flex-wrap:wrap;margin:6px 0 12px}
  .lc{
    background:#161e27;border:1px solid #293644;border-radius:10px;
    padding:10px 12px;margin:12px 0;width:100%;
  }
  .lc-title{display:block;margin-bottom:6px;color:#fdba74;font-weight:700;font-size:12px}
  `;

  // ── Ortak ayar paneli yöneticisi (nord-menu.js ve nord-scroll.js aynı kodu taşır, hangisi önce yüklenirse o kurar) ──
  // Paneller <body>'ye taşınır: Wix'in kapsayıcılarından (sticky, transform, z-index) etkilenmez, hep aynı boyutta ve en üstte durur.
  // Aynı anda tek panel açık kalır; diğerleri başlık çubuğu olarak açık panelin üstünde dizilir. Çubuğa dokununca o panel açılır.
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

  class NordMenu extends HTMLElement {
    connectedCallback() {
      this.tuneOn = /[?&]tune/.test(location.search);
      if (this.tuneOn) this.classList.add('force-show');

      if (!this.tuneOn && window.innerWidth > CFG.mobileMaxPx) {
        this.style.display = 'none';
        return;
      }

      if (!this.built) { this.built = true; this.build(); }
      this.lastNow = performance.now();
      this._raf = requestAnimationFrame(this.tick);
    }

    disconnectedCallback() {
      cancelAnimationFrame(this._raf);
      clearTimeout(this.idleTimer);
      clearTimeout(this.stateTimer);
    }

    build() {
      const r = this.attachShadow({ mode: 'open' });
      r.innerHTML = `<style>${CSS}</style>
      <div class="wrap">
        <canvas class="cv"></canvas>
        <div class="hit-layer">
          <div class="tip-zone"></div>
          <div class="close-top">ÜST KAPAT</div>
          <div class="close-tip">UÇ KAPAT</div>
          ${CFG.items.map((it, i) => `<button type="button" class="menu-btn" data-i="${i}">${it.label}</button>`).join('')}
        </div>
      </div>`;

      this.wrap = r.querySelector('.wrap');
      this.cv = r.querySelector('.cv');
      this.tipZone = r.querySelector('.tip-zone');
      this.closeTopZone = r.querySelector('.close-top');
      this.closeTipZone = r.querySelector('.close-tip');
      this.btns = [...r.querySelectorAll('.menu-btn')];

      this.vids = {};
      ['drop', 'react', 'retract'].forEach((key) => {
        const v = document.createElement('video');
        v.muted = true; v.defaultMuted = true; v.playsInline = true;
        v.preload = 'auto'; v.crossOrigin = 'anonymous';
        v.setAttribute('muted', ''); v.setAttribute('playsinline', ''); v.setAttribute('webkit-playsinline', '');
        v.src = CFG.videos[key];
        v.style.cssText = 'position:absolute;width:1px;height:1px;opacity:0;pointer-events:none';
        r.appendChild(v);
        v.load();
        this.vids[key] = v;
      });

      this.activeKey = 'drop';
      this.state = 'closed';
      this.unlocked = false;
      this.lastDrawnTime = -1;
      this.idleTimer = null;
      this.stateTimer = null;
      this.dragStartY = 0;
      this.isDragging = false;
      this.dbg = false;
      this.statusMsg = 'Videolar hazırlanıyor...';
      this.statusErr = false;

      this.setupVideoEvents();
      this.setupGL();
      this.setupInteractions();
      this.applyLayout();

      if (this.tuneOn) {
        this.wrap.classList.add('tune-mode');
        this.initTune();
      }

      this.tick = this.tick.bind(this);
    }

    setStatus(msg, isErr = false) {
      this.statusMsg = msg;
      this.statusErr = isErr;
      if (this.statusEl) {
        this.statusEl.textContent = msg;
        this.statusEl.classList.toggle('err', isErr);
      }
    }

    unlockAllVideos() {
      if (this.unlocked) return;
      this.unlocked = true;
      Object.entries(this.vids).forEach(([key, v]) => {
        if (key === this.activeKey) return;
        try {
          const p = v.play();
          if (p && p.then) {
            p.then(() => { v.pause(); v.currentTime = 0.01; }).catch(() => {});
          }
        } catch (e) {}
      });
    }

    finishOpening() {
      clearTimeout(this.stateTimer);
      if (this.state !== 'opening') return;
      this.setState('open');
      this.setStatus('Açık');
      this.resetIdleTimer();
    }

    finishReacting() {
      clearTimeout(this.stateTimer);
      if (this.state === 'reacting') {
        this.setState('open');
        this.setStatus('Açık');
        this.resetIdleTimer();
      }
    }

    finishClosing() {
      clearTimeout(this.stateTimer);
      if (this.state !== 'closing') return;
      this.vids.retract.pause();
      this.activeKey = 'drop';
      try { this.vids.drop.currentTime = 0.05; } catch (e) {}
      this.lastDrawnTime = -1;
      this.setState('closed');
      this.setStatus('Kapalı');
    }

    setupVideoEvents() {
      const { drop, react, retract } = this.vids;
      const forceDraw = () => { this.lastDrawnTime = -1; this.draw(); };

      drop.addEventListener('loadedmetadata', () => {
        this.cv.width = drop.videoWidth || 540;
        this.cv.height = drop.videoHeight || 960;
        drop.currentTime = 0.05;
        this.setStatus(`Hazır: ${drop.videoWidth}x${drop.videoHeight}`);
      });
      drop.addEventListener('loadeddata', forceDraw);
      drop.addEventListener('seeked', forceDraw);

      react.addEventListener('loadeddata', () => { try { react.currentTime = 0.01; } catch (e) {} });
      react.addEventListener('seeked', () => { if (this.activeKey === 'react') forceDraw(); });

      retract.addEventListener('loadeddata', () => { try { retract.currentTime = 0.01; } catch (e) {} });
      retract.addEventListener('seeked', () => { if (this.activeKey === 'retract') forceDraw(); });

      drop.addEventListener('ended', () => this.finishOpening());
      react.addEventListener('ended', () => this.finishReacting());
      retract.addEventListener('ended', () => this.finishClosing());
    }

    setupGL() {
      const gl = this.cv.getContext('webgl', { alpha: true, premultipliedAlpha: true, antialias: false });
      if (!gl) { this.setStatus('HATA: WebGL desteklenmiyor', true); return; }
      const sh = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); return s; };
      const prog = gl.createProgram();
      gl.attachShader(prog, sh(gl.VERTEX_SHADER, 'attribute vec2 p;varying vec2 v;void main(){v=vec2(p.x*.5+.5,1.-(p.y*.5+.5));gl_Position=vec4(p,0.,1.);}'));
      gl.attachShader(prog, sh(gl.FRAGMENT_SHADER,
        'precision mediump float;varying vec2 v;uniform sampler2D t;uniform vec3 k;uniform float dbg;' +
        'vec2 cc(vec3 c){return vec2(-0.169*c.r-0.331*c.g+0.5*c.b,0.5*c.r-0.419*c.g-0.081*c.b);}' +
        'void main(){' +
        'vec4 c=texture2D(t,v);' +
        'if(dbg>.5){gl_FragColor=vec4(c.rgb,1.);return;}' +
        'vec3 kc=(texture2D(t,vec2(.04,.04)).rgb+texture2D(t,vec2(.96,.04)).rgb+texture2D(t,vec2(.04,.96)).rgb+texture2D(t,vec2(.96,.96)).rgb)*.25;' +
        'float d=length(cc(c.rgb)-cc(kc));' +
        'float a=smoothstep(k.x,k.y,d);' +
        'a=a<.05?0.:a;' +
        'float m=max(c.r,c.b);' +
        'c.g=mix(c.g,min(c.g,m),k.z);' +
        'gl_FragColor=vec4(c.rgb*a,a);}'));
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
      this.uD = gl.getUniformLocation(prog, 'dbg');
      this.gl = gl;
    }

    draw() {
      const gl = this.gl, v = this.vids[this.activeKey];
      if (!gl || !v || v.readyState < 2 || !v.videoWidth) return;
      if (this.cv.width !== v.videoWidth) { this.cv.width = v.videoWidth; this.cv.height = v.videoHeight; }
      try {
        gl.uniform3f(this.uK, CFG.keyLo, CFG.keyHi, CFG.spill);
        gl.uniform1f(this.uD, this.dbg ? 1 : 0);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, v);
        gl.viewport(0, 0, gl.canvas.width, gl.canvas.height);
        gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      } catch (e) {}
    }

    setState(next) {
      this.state = next;
      this.wrap.classList.toggle('open', next === 'open' || next === 'reacting');
    }

    playImmediate(key, startTime = 0, onDone = null) {
      clearTimeout(this.stateTimer);
      Object.entries(this.vids).forEach(([k, v]) => {
        if (k !== key && !v.paused) v.pause();
      });
      this.activeKey = key;
      const v = this.vids[key];
      try { v.currentTime = startTime; } catch (e) {}
      this.lastDrawnTime = -1;
      this.draw();

      const dur = (v.duration && isFinite(v.duration)) ? v.duration : 2.6;
      const remainMs = Math.max(350, (dur - startTime) * 1000 + 100);
      if (onDone) this.stateTimer = setTimeout(() => onDone(), remainMs);

      const p = v.play();
      if (p && p.catch) {
        p.catch((err) => {
          this.setStatus(`Play uyarısı (${key}): ${err.message}`, true);
          if (onDone) onDone();
        });
      }
    }

    openMenu(fromTime = 0) {
      if (this.state === 'open' || this.state === 'opening') return;
      this.unlockAllVideos();
      this.haptic(12);
      this.setState('opening');
      this.setStatus('Açılıyor...');
      this.playImmediate('drop', fromTime, () => this.finishOpening());
    }

    closeMenu() {
      if (this.state === 'closed' || this.state === 'closing') return;
      clearTimeout(this.idleTimer);
      this.setState('closing');
      this.setStatus('Kapanıyor...');
      this.playImmediate('retract', 0, () => this.finishClosing());
    }

    triggerReact(index) {
      if (this.state === 'closed' || this.state === 'closing') return;
      this.unlockAllVideos();
      clearTimeout(this.idleTimer);
      this.haptic(18);
      this.setState('reacting');
      const lbl = (index >= 0 && CFG.items[index]) ? CFG.items[index].label : 'Kumaş';
      this.setStatus(`Tepki: ${lbl}`);
      this.playImmediate('react', 0, () => this.finishReacting());
    }

    resetIdleTimer() {
      clearTimeout(this.idleTimer);
      if (this.tuneOn) return;
      this.idleTimer = setTimeout(() => {
        if (this.state === 'open' || this.state === 'reacting') this.closeMenu();
      }, CFG.idleCloseSec * 1000);
    }

    haptic(ms = 15) {
      try { if (navigator.vibrate) navigator.vibrate(ms); } catch (e) {}
    }

    setupInteractions() {
      let touchUsed = false;

      this.tipZone.addEventListener('touchstart', (e) => {
        touchUsed = true;
        this.unlockAllVideos();
        if (this.state !== 'closed') return;
        this.dragStartY = e.touches[0].clientY;
        this.isDragging = true;
        this.activeKey = 'drop';
        this.vids.drop.pause();
      }, { passive: true });

      this.tipZone.addEventListener('touchmove', (e) => {
        if (!this.isDragging || this.state !== 'closed') return;
        const dy = Math.max(0, e.touches[0].clientY - this.dragStartY);
        const drop = this.vids.drop;
        if (drop.duration) {
          const ratio = clamp(dy / 160, 0, 0.85);
          drop.currentTime = ratio * drop.duration;
          this.lastDrawnTime = -1;
        }
      }, { passive: true });

      this.tipZone.addEventListener('touchend', (e) => {
        if (!this.isDragging) return;
        this.isDragging = false;
        const dy = (e.changedTouches[0]?.clientY || this.dragStartY) - this.dragStartY;
        const drop = this.vids.drop;
        if (dy > CFG.dragThresholdPx || dy < 8) {
          this.openMenu(drop.currentTime || 0);
        } else {
          drop.currentTime = 0.05;
          this.lastDrawnTime = -1;
        }
      });

      this.tipZone.addEventListener('click', () => {
        if (touchUsed) { touchUsed = false; return; }
        this.unlockAllVideos();
        if (this.state === 'closed') this.openMenu(0);
      });

      const handleCloseTap = (e) => {
        e.stopPropagation();
        if (this.state === 'open' || this.state === 'reacting') this.closeMenu();
      };
      this.closeTopZone.addEventListener('touchstart', (e) => { touchUsed = true; handleCloseTap(e); }, { passive: true });
      this.closeTopZone.addEventListener('click', (e) => { if (touchUsed) { touchUsed = false; return; } handleCloseTap(e); });

      this.closeTipZone.addEventListener('touchstart', (e) => { touchUsed = true; handleCloseTap(e); }, { passive: true });
      this.closeTipZone.addEventListener('click', (e) => { if (touchUsed) { touchUsed = false; return; } handleCloseTap(e); });

      this.btns.forEach((btn, idx) => {
        btn.addEventListener('touchstart', (e) => {
          touchUsed = true;
          e.stopPropagation();
          this.triggerReact(idx);
        }, { passive: true });

        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          btn.blur();
          if (touchUsed) { touchUsed = false; return; }
          this.triggerReact(idx);
        });
      });

      let menuTouchY = 0;
      this.wrap.addEventListener('touchstart', (e) => {
        if (this.state !== 'open' && this.state !== 'reacting') return;
        menuTouchY = e.touches[0].clientY;
        if (!e.target.closest('.menu-btn') && !e.target.closest('.close-top') && !e.target.closest('.close-tip')) {
          this.triggerReact(-1);
        }
      }, { passive: true });

      this.wrap.addEventListener('touchend', (e) => {
        if (this.state !== 'open' && this.state !== 'reacting') return;
        const dy = (e.changedTouches[0]?.clientY || menuTouchY) - menuTouchY;
        if (dy < -45) this.closeMenu();
      });
    }

    applyLayout() {
      this.wrap.style.transform = `scale(${CFG.flagScale})`;
      this.cv.style.filter = `saturate(${CFG.flagSat}) brightness(${CFG.flagBright}) contrast(${CFG.flagContrast}) hue-rotate(${CFG.flagHue}deg) drop-shadow(${CFG.shadowX}px ${CFG.shadowY}px ${CFG.shadowBlur}px rgba(0, 0, 0, ${CFG.shadowAlpha}))`;
      this.tipZone.style.top = (CFG.tipZoneTop * 100) + '%';
      this.tipZone.style.height = (CFG.tipZoneHeight * 100) + '%';

      this.closeTopZone.style.top = '0%';
      this.closeTopZone.style.height = (CFG.topCloseHeight * 100) + '%';

      this.closeTipZone.style.top = (CFG.tipCloseTop * 100) + '%';
      this.closeTipZone.style.height = (CFG.tipCloseHeight * 100) + '%';

      CFG.items.forEach((it, i) => {
        const b = this.btns[i];
        if (!b) return;
        b.style.top = (it.top * 100) + '%';
        b.style.height = (it.height * 100) + '%';
      });
    }

    tick(now) {
      this._raf = requestAnimationFrame(this.tick);
      this.lastNow = now;
      const v = this.vids[this.activeKey];
      if (!v || v.readyState < 2) return;

      if (v.currentTime !== this.lastDrawnTime) {
        this.draw();
        this.lastDrawnTime = v.currentTime;
      }
    }

    initTune() {
      const root = dock.mount({ id: 'menu', css: TUNE_CSS });
      this.tuneRoot = root;

      const focusSelf = () => dock.raise('menu');
      root.addEventListener('touchstart', (e) => { focusSelf(); e.stopPropagation(); }, { passive: true });
      root.addEventListener('touchmove', (e) => { e.stopPropagation(); }, { passive: true });
      root.addEventListener('mousedown', focusSelf);

      root.addEventListener('input', (e) => {
        const t = e.target;
        if (!t || t.type !== 'range') return;
        const d = t.dataset, val = +t.value;
        if (d.g) {
          CFG[d.g] = val;
          this.lastDrawnTime = -1;
          this.applyLayout();
        } else if (d.idx != null) {
          CFG.items[+d.idx][d.f] = val;
          this.applyLayout();
        }
        const row = t.closest('.sl-row');
        const out = row && row.querySelector('.sl-val');
        if (out) out.textContent = val.toFixed(2);
      });

      root.addEventListener('click', (e) => {
        const b = e.target.closest('button');
        if (b && b.dataset.act === 'min') { dock.toggle('menu'); return; }
        dock.activate('menu');
        if (!b) return;
        const a = b.dataset.act;
        if (a === 'open') this.openMenu(0);
        else if (a === 'react') this.triggerReact(0);
        else if (a === 'close') this.closeMenu();
        else if (a === 'dbg') {
          this.dbg = !this.dbg;
          this.lastDrawnTime = -1;
          this.draw();
          this.renderTune();
        } else if (a === 'copy') {
          const txt = JSON.stringify(CFG);
          (navigator.clipboard ? navigator.clipboard.writeText(txt) : Promise.reject()).catch(() => prompt('Kopyala:', txt));
          b.textContent = 'KOPYALANDI';
          setTimeout(() => { b.textContent = 'KOPYALA'; }, 1500);
        } else if (a === 'reset') {
          Object.assign(CFG, JSON.parse(DEF_CFG));
          this.applyLayout();
          this.renderTune();
        }
      });

      this.renderTune();
    }

    renderTune() {
      const isMin = this.tuneRoot.classList.contains('min');
      const sl = (attrs, name, a, b, st, v) => `
        <div class="sl-row">
          <div class="sl-head">
            <span class="sl-name">${name}</span>
            <span class="sl-val">${(+v).toFixed(2)}</span>
          </div>
          <input type="range" ${attrs} min="${a}" max="${b}" step="${st}" value="${v}">
        </div>`;

      this.tuneRoot.innerHTML = `
        <div class="th">
          <button data-act="min">${isMin ? '+' : '–'}</button>
          <span class="th-title">FLAMA MENÜ AYARI</span>
          <div class="th-btns">
            <button data-act="reset">SIFIRLA</button>
            <button data-act="copy">KOPYALA</button>
          </div>
        </div>
        <div class="status-bar ${this.statusErr ? 'err' : ''}">${this.statusMsg}</div>
        <div class="tb">
          <div class="row">
            <button data-act="open">AÇ</button>
            <button data-act="react">TEPKİ</button>
            <button data-act="close">KAPAT</button>
            <button data-act="dbg" class="${this.dbg ? 'act' : ''}">HAM VİDEO: ${this.dbg ? 'AÇIK' : 'KAPALI'}</button>
          </div>
          <h4>GENEL & KAPANMA ALANLARI</h4>
          ${sl('data-g="flagScale"', 'Bayrak Ölçek', 0.8, 1.9, 0.02, CFG.flagScale)}
          ${sl('data-g="idleCloseSec"', 'Oto Kapanma (sn)', 2, 20, 0.5, CFG.idleCloseSec)}
          ${sl('data-g="tipZoneHeight"', 'Kapalı Uç Boyu', 0.08, 0.4, 0.01, CFG.tipZoneHeight)}
          ${sl('data-g="topCloseHeight"', 'Üst Kapat Boyu', 0.05, 0.3, 0.01, CFG.topCloseHeight)}
          ${sl('data-g="tipCloseTop"', 'Uç Kapat Üst %', 0.50, 0.85, 0.01, CFG.tipCloseTop)}
          ${sl('data-g="tipCloseHeight"', 'Uç Kapat Boyu', 0.08, 0.35, 0.01, CFG.tipCloseHeight)}
          <h4>BAYRAK RENGİ</h4>
          ${sl('data-g="flagSat"', 'Canlılık', 0.3, 2.8, 0.05, CFG.flagSat)}
          ${sl('data-g="flagBright"', 'Parlaklık', 0.6, 1.6, 0.02, CFG.flagBright)}
          ${sl('data-g="flagContrast"', 'Kontrast', 0.7, 1.7, 0.02, CFG.flagContrast)}
          ${sl('data-g="flagHue"', 'Ton kaydırma (°)', -40, 40, 1, CFG.flagHue)}
          <h4>GÖLGE</h4>
          ${sl('data-g="shadowX"', 'Gölge Yatay', -15, 15, 1, CFG.shadowX)}
          ${sl('data-g="shadowY"', 'Gölge Dikey', 0, 20, 1, CFG.shadowY)}
          ${sl('data-g="shadowBlur"', 'Gölge Yumuşaklık', 0, 30, 1, CFG.shadowBlur)}
          ${sl('data-g="shadowAlpha"', 'Gölge Koyuluk', 0, 1, 0.05, CFG.shadowAlpha)}
          <h4>BUTON KONUMLARI</h4>
          ${CFG.items.map((it, i) => `
            <div class="lc">
              <span class="lc-title">${i + 1}. ${it.label}</span>
              ${sl(`data-idx="${i}" data-f="top"`, 'Üstten %', 0.05, 0.85, 0.01, it.top)}
              ${sl(`data-idx="${i}" data-f="height"`, 'Yükseklik %', 0.05, 0.30, 0.01, it.height)}
            </div>`).join('')}
        </div>`;
      this.statusEl = this.tuneRoot.querySelector('.status-bar');
    }
  }

  customElements.define('nord-menu', NordMenu);
})();

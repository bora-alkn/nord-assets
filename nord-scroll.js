/* NORD VANGARD Scroll Sahnesi | Wix Studio Custom Element | tag name: nord-scroll */
(() => {
  'use strict';
  if (customElements.get('nord-scroll')) return;

  const BASE = (() => {
    try {
      const sc = document.currentScript || [...document.scripts].reverse().find(x => /nord-scroll\.js/.test(x.src));
      if (sc && sc.src) return sc.src.replace(/\/nord-scroll\.js.*$/, '');
    } catch (e) {}
    return 'https://cdn.jsdelivr.net/gh/bora-alkn/nord-assets@5.8';
  })();

  const CFG = {
    keyLo: 0.40,
    keyHi: 0.44,
    spill: 0.20,

    // Karakter + Mockup/Ürün + Katmanlar Ortak Grup Ayarı (Kartlar dahil değil)
    grpX: 0,
    grpY: 0,
    grpScale: 1.00,

    char: {
      src: BASE + '/video/walk_720.mp4',
      x: 50,
      y: 52,
      scale: 1.00,
      z: 20
    },

    layers: [
      { id: 'far',          name: 'Uzak Katman (far)',      src: BASE + '/world/far.webp',          x: 50, y: 50, scale: 1.00, speed: 0.15, z: 4 },
      { id: 'ground',       name: 'Zemin (ground)',         src: BASE + '/world/ground.webp',       x: 50, y: 55, scale: 1.00, speed: 0.35, z: 8 },
      { id: 'fog',          name: 'Sis (fog)',              src: BASE + '/world/fog.webp',          x: 50, y: 50, scale: 1.00, speed: 0.50, z: 12 },
      { id: 'urun_whey',    name: 'Ürün Whey',              src: BASE + '/world/urun_whey.webp',    x: 50, y: 50, scale: 0.85, speed: 0.60, z: 15 },
      { id: 'urun_bcaa',    name: 'Ürün BCAA',              src: BASE + '/world/urun_bcaa.webp',    x: 50, y: 50, scale: 0.85, speed: 0.60, z: 16 },
      { id: 'urun_eaa',     name: 'Ürün EAA',               src: BASE + '/world/urun_eaa.webp',     x: 50, y: 50, scale: 0.85, speed: 0.60, z: 17 },
      { id: 'urun_kreatin', name: 'Ürün Kreatin',           src: BASE + '/world/urun_kreatin.webp', x: 50, y: 50, scale: 0.85, speed: 0.60, z: 18 },
      { id: 'front',        name: 'Ön Katman (front)',      src: BASE + '/world/front.webp',        x: 50, y: 55, scale: 1.00, speed: 0.85, z: 26 }
    ],

    cards: [
      { id: 'card1', name: 'Whey Kart',    src: BASE + '/world/whey_kart.webp', x: 50, y: 25, scale: 1.00 },
      { id: 'card2', name: 'BCAA Kart',    src: BASE + '/world/bcaa_kart.webp', x: 50, y: 45, scale: 1.00 },
      { id: 'card3', name: 'EAA Kart',     src: BASE + '/world/eaa_kart.webp',  x: 50, y: 65, scale: 1.00 },
      { id: 'card4', name: 'Kreatin Kart', src: BASE + '/world/krea_kart.webp', x: 50, y: 85, scale: 1.00 }
    ]
  };

  const DEF_CFG = JSON.stringify(CFG);

  const CSS = `
  :host{
    display:block;position:relative;width:100%;height:100%;
    overflow:visible;background:transparent;
    pointer-events:none;
    user-select:none;-webkit-user-select:none;
  }
  *{box-sizing:border-box;-webkit-tap-highlight-color:transparent}
  .stage{
    position:sticky;top:0;width:100%;height:100vh;
    overflow:hidden;pointer-events:none;
  }
  .scene-group{
    position:absolute;inset:0;width:100%;height:100%;
    transform-origin:50% 50%;
    pointer-events:none;will-change:transform;
  }
  .layer-item{
    position:absolute;
    width:100%;height:100%;object-fit:contain;
    transform:translate(-50%,-50%);
    pointer-events:none;will-change:transform;
  }
  .char-cv{
    position:absolute;transform:translate(-50%,-50%);
    width:100%;height:100%;object-fit:contain;
    pointer-events:none;will-change:transform;
  }
  .cards-layer{
    position:absolute;inset:0;width:100%;height:100%;
    pointer-events:none;z-index:40;
  }
  .card-box{
    position:absolute;transform:translate(-50%,-50%);
    pointer-events:auto;
  }
  .card-img{
    display:block;max-width:85vw;max-height:22vh;object-fit:contain;
  }

  .tune{
    position:fixed;left:0;right:0;bottom:0;
    width:100vw;max-width:100vw;
    transform:none !important;
    height:44vh;max-height:44vh;
    z-index:2147483640;
    display:flex;flex-direction:column;
    background:#10151b;color:#f2f6fa;
    font:13px/1.35 system-ui,-apple-system,sans-serif;
    border-top:2px solid #38bdf8;
    border-radius:14px 14px 0 0;
    box-shadow:0 -8px 24px rgba(0,0,0,.75);
    pointer-events:auto;
    touch-action:pan-y;
    overflow:hidden;
  }
  .tune.top-panel{z-index:2147483647}
  .tune.min{
    height:auto;max-height:none;
    width:auto;max-width:92vw;
    left:10px;right:auto;bottom:10px;
    border:1px solid #38bdf8;border-radius:10px;
  }
  .tune.min .tb{display:none}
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
  .tb{
    flex:1 1 auto;width:100%;
    overflow-y:auto;overflow-x:hidden;
    -webkit-overflow-scrolling:touch;
    overscroll-behavior:contain;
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
  .tune button:active{background:#38bdf8;color:#081018}
  .lc{
    background:#161e27;border:1px solid #293644;border-radius:10px;
    padding:10px 12px;margin:12px 0;width:100%;
  }
  .lc-title{display:block;margin-bottom:6px;color:#fdba74;font-weight:700;font-size:12px}
  `;

  function bringPanelToFront(panelEl) {
    document.querySelectorAll('nord-menu, nord-scroll').forEach((host) => {
      if (host.shadowRoot) {
        const p = host.shadowRoot.querySelector('.tune');
        if (p) p.classList.remove('top-panel');
      }
    });
    panelEl.classList.add('top-panel');
  }

  class NordScroll extends HTMLElement {
    connectedCallback() {
      if (!this.built) { this.built = true; this.build(); }
      this.onScroll = this.onScroll.bind(this);
      this.tick = this.tick.bind(this);
      window.addEventListener('scroll', this.onScroll, { passive: true });
      this._raf = requestAnimationFrame(this.tick);
      this.applyLayout();
    }

    disconnectedCallback() {
      window.removeEventListener('scroll', this.onScroll);
      cancelAnimationFrame(this._raf);
    }

    build() {
      const r = this.attachShadow({ mode: 'open' });
      r.innerHTML = `<style>${CSS}</style>
      <div class="stage">
        <div class="scene-group">
          ${CFG.layers.map((l, i) => `<img class="layer-item" data-li="${i}" src="${l.src}" crossorigin="anonymous" alt="" style="z-index:${l.z}">`).join('')}
          <canvas class="char-cv" style="z-index:${CFG.char.z}"></canvas>
        </div>
        <div class="cards-layer">
          ${CFG.cards.map((c, i) => `<div class="card-box" data-ci="${i}"><img class="card-img" src="${c.src}" crossorigin="anonymous" alt="${c.name}"><slot name="${c.id}"></slot></div>`).join('')}
        </div>
      </div>`;

      this.stage = r.querySelector('.stage');
      this.sceneGroup = r.querySelector('.scene-group');
      this.cv = r.querySelector('.char-cv');
      this.layerEls = [...r.querySelectorAll('.layer-item')];
      this.cardEls = [...r.querySelectorAll('.card-box')];

      this.layerEls.forEach((img) => {
        img.addEventListener('load', () => {
          img.style.display = '';
          this.applyLayout();
        });
        img.addEventListener('error', () => {
          img.style.display = 'none';
        });
      });

      const v = document.createElement('video');
      v.muted = true; v.defaultMuted = true; v.playsInline = true;
      v.preload = 'auto'; v.crossOrigin = 'anonymous';
      v.setAttribute('muted', ''); v.setAttribute('playsinline', ''); v.setAttribute('webkit-playsinline', '');
      v.src = CFG.char.src;
      v.style.cssText = 'position:absolute;width:1px;height:1px;opacity:0;pointer-events:none';
      r.appendChild(v);
      this.vid = v;

      this.scrollP = 0;
      this.lastDrawnTime = -1;

      v.addEventListener('loadedmetadata', () => {
        this.cv.width = v.videoWidth || 720;
        this.cv.height = v.videoHeight || 1280;
        v.currentTime = 0.01;
      });
      v.addEventListener('loadeddata', () => { this.lastDrawnTime = -1; this.draw(); });
      v.addEventListener('seeked', () => { this.lastDrawnTime = -1; this.draw(); });

      this.setupGL();

      this.tuneOn = /[?&]tune/.test(location.search);
      if (this.tuneOn) this.initTune();
    }

    setupGL() {
      const gl = this.cv.getContext('webgl', { alpha: true, premultipliedAlpha: true, antialias: false });
      if (!gl) return;
      const sh = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); return s; };
      const prog = gl.createProgram();
      gl.attachShader(prog, sh(gl.VERTEX_SHADER, 'attribute vec2 p;varying vec2 v;void main(){v=vec2(p.x*.5+.5,1.-(p.y*.5+.5));gl_Position=vec4(p,0.,1.);}'));
      gl.attachShader(prog, sh(gl.FRAGMENT_SHADER,
        'precision mediump float;varying vec2 v;uniform sampler2D t;uniform vec3 k;' +
        'vec2 cc(vec3 c){return vec2(-0.169*c.r-0.331*c.g+0.5*c.b,0.5*c.r-0.419*c.g-0.081*c.b);}' +
        'void main(){' +
        'vec4 c=texture2D(t,v);' +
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
      this.gl = gl;
    }

    draw() {
      const gl = this.gl, v = this.vid;
      if (!gl || !v || v.readyState < 2 || !v.videoWidth) return;
      if (this.cv.width !== v.videoWidth) { this.cv.width = v.videoWidth; this.cv.height = v.videoHeight; }
      try {
        gl.uniform3f(this.uK, CFG.keyLo, CFG.keyHi, CFG.spill);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, v);
        gl.viewport(0, 0, gl.canvas.width, gl.canvas.height);
        gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      } catch (e) {}
    }

    onScroll() {
      const rect = this.getBoundingClientRect();
      const maxScroll = Math.max(1, rect.height - window.innerHeight);
      const scrolled = Math.min(Math.max(-rect.top, 0), maxScroll);
      this.scrollP = scrolled / maxScroll;
      this.applyLayout();
    }

    applyLayout() {
      this.sceneGroup.style.transform = `translate(${CFG.grpX}%, ${CFG.grpY}%) scale(${CFG.grpScale})`;

      this.cv.style.left = CFG.char.x + '%';
      this.cv.style.top = CFG.char.y + '%';
      this.cv.style.transform = `translate(-50%, -50%) scale(${CFG.char.scale})`;

      CFG.layers.forEach((l, i) => {
        const el = this.layerEls[i];
        if (!el) return;
        const parallaxY = (this.scrollP - 0.5) * l.speed * -20;
        el.style.left = l.x + '%';
        el.style.top = (l.y + parallaxY) + '%';
        el.style.transform = `translate(-50%, -50%) scale(${l.scale})`;
      });

      CFG.cards.forEach((c, i) => {
        const el = this.cardEls[i];
        if (!el) return;
        el.style.left = c.x + '%';
        el.style.top = c.y + '%';
        el.style.transform = `translate(-50%, -50%) scale(${c.scale})`;
      });
    }

    tick() {
      this._raf = requestAnimationFrame(this.tick);
      const v = this.vid;
      if (!v || !v.duration || v.readyState < 2) return;

      const desired = Math.min(v.duration - 0.02, Math.max(0.01, this.scrollP * v.duration));
      if (Math.abs(v.currentTime - desired) > 0.02 && !v.seeking) {
        try { v.currentTime = desired; } catch (e) {}
      }
      if (v.currentTime !== this.lastDrawnTime) {
        this.draw();
        this.lastDrawnTime = v.currentTime;
      }
    }

    initTune() {
      const root = document.createElement('div');
      root.className = 'tune top-panel';
      this.shadowRoot.appendChild(root);
      this.tuneRoot = root;

      const focusSelf = () => bringPanelToFront(root);
      root.addEventListener('touchstart', (e) => { focusSelf(); e.stopPropagation(); }, { passive: true });
      root.addEventListener('touchmove', (e) => { e.stopPropagation(); }, { passive: true });
      root.addEventListener('mousedown', focusSelf);

      root.addEventListener('input', (e) => {
        const t = e.target;
        if (!t || t.type !== 'range') return;
        const d = t.dataset, val = +t.value;
        if (d.g) CFG[d.g] = val;
        else if (d.c) CFG.char[d.c] = val;
        else if (d.li != null) CFG.layers[+d.li][d.f] = val;
        else if (d.ci != null) CFG.cards[+d.ci][d.f] = val;
        this.applyLayout();
        const row = t.closest('.sl-row');
        const out = row && row.querySelector('.sl-val');
        if (out) out.textContent = val.toFixed(2);
      });

      root.addEventListener('click', (e) => {
        focusSelf();
        const b = e.target.closest('button');
        if (!b) return;
        const a = b.dataset.act;
        if (a === 'min') {
          const isMin = root.classList.toggle('min');
          b.textContent = isMin ? '+' : '–';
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

      const layersHtml = CFG.layers.map((l, i) => `
        <div class="lc">
          <span class="lc-title">${l.name}</span>
          ${sl(`data-li="${i}" data-f="x"`, 'Yatay (%)', 0, 100, 1, l.x)}
          ${sl(`data-li="${i}" data-f="y"`, 'Dikey (%)', 0, 100, 1, l.y)}
          ${sl(`data-li="${i}" data-f="scale"`, 'Boyut', 0.20, 2.00, 0.02, l.scale)}
        </div>`).join('');

      const cardsHtml = CFG.cards.map((c, i) => `
        <div class="lc">
          <span class="lc-title">${c.name}</span>
          ${sl(`data-ci="${i}" data-f="x"`, 'Yatay (%)', 0, 100, 1, c.x)}
          ${sl(`data-ci="${i}" data-f="y"`, 'Dikey (%)', 0, 100, 1, c.y)}
          ${sl(`data-ci="${i}" data-f="scale"`, 'Boyut', 0.40, 1.60, 0.02, c.scale)}
        </div>`).join('');

      this.tuneRoot.innerHTML = `
        <div class="th">
          <button data-act="min">${isMin ? '+' : '–'}</button>
          <span class="th-title">SAHNE & GRUP AYARI</span>
          <div class="th-btns">
            <button data-act="reset">SIFIRLA</button>
            <button data-act="copy">KOPYALA</button>
          </div>
        </div>
        <div class="tb">
          <h4>SAHNE GRUBU (Karakter + Ürün + Katmanlar)</h4>
          ${sl('data-g="grpX"', 'Grup Yatay (%)', -50, 50, 1, CFG.grpX)}
          ${sl('data-g="grpY"', 'Grup Dikey (%)', -50, 50, 1, CFG.grpY)}
          ${sl('data-g="grpScale"', 'Grup Boyut', 0.40, 1.80, 0.02, CFG.grpScale)}

          <h4>KARAKTER</h4>
          ${sl('data-c="x"', 'Karakter Yatay (%)', 0, 100, 1, CFG.char.x)}
          ${sl('data-c="y"', 'Karakter Dikey (%)', 0, 100, 1, CFG.char.y)}
          ${sl('data-c="scale"', 'Karakter Boyut', 0.30, 2.00, 0.02, CFG.char.scale)}

          <h4>SAHNE & ÜRÜN KATMANLARI</h4>
          ${layersHtml}

          <h4>KARTLAR (Gruptan Bağımsız)</h4>
          ${cardsHtml}
        </div>`;
    }
  }

  customElements.define('nord-scroll', NordScroll);
})();

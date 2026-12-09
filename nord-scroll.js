/* NORD VANGARD Scroll Sahnesi | Wix Studio Custom Element | tag name: nord-scroll */
(() => {
  'use strict';
  if (customElements.get('nord-scroll')) return;

  const BASE = (() => {
    try {
      const sc = document.currentScript || [...document.scripts].reverse().find(x => /nord-scroll\.js/.test(x.src));
      if (sc && sc.src) return sc.src.replace(/\/nord-scroll\.js.*$/, '');
    } catch (e) {}
    return 'https://cdn.jsdelivr.net/gh/bora-alkn/nord-assets@5.2';
  })();

  const CFG = {
    // Sabit Chroma-Key (Ayar panelinden çıkarıldı)
    keyLo: 0.40,
    keyHi: 0.44,
    spill: 0.20,

    // YENİ: Karakter + Mockup + Katmanlar Ortak Grup Ayarı (Ürün kartları dahil değildir)
    grpX: 0,         // % yatay kaydırma (-50 .. +50)
    grpY: 0,         // % dikey kaydırma (-50 .. +50)
    grpScale: 1.00,  // grup ortak ölçeği (0.40 .. 1.80)

    // Karakter Videosu
    char: {
      src: BASE + '/video/walk_720.mp4',
      x: 50,
      y: 52,
      scale: 1.00,
      z: 20
    },

    // Mockup ve Sahne Katmanları (Gruba Dahil)
    layers: [
      { id: 'bg',     name: 'Arka Katman',  src: BASE + '/world/bg.png',     x: 50, y: 50, scale: 1.00, speed: 0.2, z: 5 },
      { id: 'mockup', name: 'Mockup / Ürün', src: BASE + '/world/mockup.png', x: 50, y: 50, scale: 1.00, speed: 0.5, z: 15 },
      { id: 'fg',     name: 'Ön Katman',    src: BASE + '/world/fg.png',     x: 50, y: 55, scale: 1.00, speed: 0.8, z: 25 }
    ],

    // Ürün Kartları (Gruba Dahil Değil - Bağımsız Kalır)
    cards: [
      { id: 'card1', name: 'Kart 1', x: 50, y: 30, scale: 1.00, at: 0.20 },
      { id: 'card2', name: 'Kart 2', x: 50, y: 55, scale: 1.00, at: 0.50 },
      { id: 'card3', name: 'Kart 3', x: 50, y: 80, scale: 1.00, at: 0.80 }
    ]
  };

  const DEF_CFG = JSON.stringify(CFG);

  const CSS = `
  :host{
    display:block;position:relative;width:100%;height:100%;
    overflow:visible;background:transparent;
    pointer-events:none; /* Boş alanlar scroll ve menüyü asla bloke etmez */
    user-select:none;-webkit-user-select:none;
  }
  *{box-sizing:border-box;-webkit-tap-highlight-color:transparent}
  .stage{
    position:sticky;top:0;width:100%;height:100vh;
    overflow:hidden;pointer-events:none;
  }
  /* Karakter, Mockup ve Katmanların Ortak Grubu */
  .scene-group{
    position:absolute;inset:0;width:100%;height:100%;
    transform-origin:50% 50%;
    pointer-events:none;will-change:transform;
  }
  .layer-item{
    position:absolute;transform:translate(-50%,-50%);
    max-width:none;pointer-events:none;will-change:transform;
  }
  .char-cv{
    position:absolute;transform:translate(-50%,-50%);
    width:100%;height:100%;object-fit:contain;
    pointer-events:none;will-change:transform;
  }
  /* Ürün Kartları (Grup Dışı) */
  .cards-layer{
    position:absolute;inset:0;width:100%;height:100%;
    pointer-events:none;z-index:40;
  }
  .card-box{
    position:absolute;transform:translate(-50%,-50%);
    pointer-events:auto;
    transition:opacity .3s ease, transform .3s ease;
  }

  /* MOBİL DOSTU AYAR PANELİ (Samsung A34 İçin Geniş ve Akıcı Kaydırmalı) */
  .tune{
    position:fixed;bottom:0;left:0;right:0;
    height:48vh;max-height:48vh;
    z-index:2147483647; /* Her şeyin en üstünde */
    display:flex;flex-direction:column;
    background:rgba(12,15,18,.96);color:#eef4f8;
    font:13px/1.4 system-ui,-apple-system,sans-serif;
    border-top:2px solid #384652;
    border-radius:14px 14px 0 0;
    box-shadow:0 -8px 28px rgba(0,0,0,.65);
    pointer-events:auto;
    touch-action:pan-y;
  }
  .tune.min{height:auto;max-height:none;right:auto;left:8px;bottom:8px;border-radius:10px;border:1px solid #384652}
  .tune.min .tb{display:none}
  .th{
    display:flex;align-items:center;justify-content:space-between;gap:10px;
    padding:10px 14px;background:#161c22;
    border-bottom:1px solid #2c3740;border-radius:14px 14px 0 0;
    flex-shrink:0;
  }
  .th-title{font-weight:700;font-size:12px;letter-spacing:.08em;color:#9fd3e8}
  .th-btns{display:flex;gap:10px}
  .tb{
    flex:1 1 auto;
    overflow-y:auto;
    overflow-x:hidden;
    -webkit-overflow-scrolling:touch;
    overscroll-behavior:contain;
    touch-action:pan-y;
    padding:10px 14px 72px 14px; /* En alttaki ayara rahat ulaşmak için ekstra alt boşluk */
  }
  .tune h4{
    margin:18px 0 10px;padding-bottom:4px;
    font-size:11px;letter-spacing:.14em;color:#7ec4cf;
    border-bottom:1px solid #26313a;
  }
  .tune h4:first-child{margin-top:4px}
  .tune label{
    display:grid;grid-template-columns:105px 1fr 48px;
    gap:10px;align-items:center;
    margin:12px 0; /* Parmakla dokunurken birbirine karışmaması için geniş aralık */
    min-height:32px;
  }
  .tune input[type=range]{
    width:100%;height:28px;margin:0;
    accent-color:#38bdf8;
    touch-action:pan-x;
  }
  .tune output{
    text-align:right;font-variant-numeric:tabular-nums;
    font-weight:600;color:#cbe3f0;font-size:12px;
  }
  .tune button{
    padding:9px 14px;font-size:11px;font-weight:700;letter-spacing:.06em;
    background:#26313b;color:#eef4f8;border:1px solid #455666;border-radius:8px;
    cursor:pointer;min-height:36px;
  }
  .tune button:active{background:#38bdf8;color:#081018}
  .tune .row{display:flex;gap:12px;flex-wrap:wrap;margin:6px 0 12px}
  .lc{
    background:rgba(255,255,255,.03);
    border:1px solid #2a353f;border-radius:10px;
    padding:10px 12px;margin:12px 0;
  }
  .lc b{display:block;margin-bottom:6px;color:#f3b37a;font-size:12px}
  `;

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
          ${CFG.layers.map((l, i) => `<img class="layer-item" data-li="${i}" src="${l.src}" alt="" style="z-index:${l.z}">`).join('')}
          <canvas class="char-cv" style="z-index:${CFG.char.z}"></canvas>
        </div>
        <div class="cards-layer">
          ${CFG.cards.map((c, i) => `<div class="card-box" data-ci="${i}"><slot name="${c.id}"></slot></div>`).join('')}
        </div>
      </div>`;

      this.stage = r.querySelector('.stage');
      this.sceneGroup = r.querySelector('.scene-group');
      this.cv = r.querySelector('.char-cv');
      this.layerEls = [...r.querySelectorAll('.layer-item')];
      this.cardEls = [...r.querySelectorAll('.card-box')];

      const v = document.createElement('video');
      v.muted = true; v.defaultMuted = true; v.playsInline = true;
      v.preload = 'auto'; v.crossOrigin = 'anonymous';
      v.setAttribute('muted', ''); v.setAttribute('playsinline', ''); v.setAttribute('webkit-playsinline', '');
      v.src = CFG.char.src;
      v.style.cssText = 'position:absolute;width:1px;height:1px;opacity:0;pointer-events:none';
      r.appendChild(v);
      this.vid = v;

      this.scrollP = 0;
      this.targetTime = 0;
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
      // 1. Karakter + Mockup + Katmanlar Ortak Grup Dönüşümü (Ürün kartları dışarıda kalır)
      this.sceneGroup.style.transform = `translate(${CFG.grpX}%, ${CFG.grpY}%) scale(${CFG.grpScale})`;

      // 2. Karakter Konumu
      this.cv.style.left = CFG.char.x + '%';
      this.cv.style.top = CFG.char.y + '%';
      this.cv.style.transform = `translate(-50%, -50%) scale(${CFG.char.scale})`;

      // 3. Katman Konumları
      CFG.layers.forEach((l, i) => {
        const el = this.layerEls[i];
        if (!el) return;
        const parallaxY = (this.scrollP - 0.5) * l.speed * -30;
        el.style.left = l.x + '%';
        el.style.top = (l.y + parallaxY) + '%';
        el.style.transform = `translate(-50%, -50%) scale(${l.scale})`;
      });

      // 4. Ürün Kartları (Gruptan tamamen bağımsız)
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
      root.className = 'tune';
      this.shadowRoot.appendChild(root);
      this.tuneRoot = root;

      // Panel içindeki dokunmaların sayfa scroll'unu kilitlemesini önle
      root.addEventListener('touchstart', (e) => e.stopPropagation(), { passive: true });
      root.addEventListener('touchmove', (e) => e.stopPropagation(), { passive: true });

      root.addEventListener('input', (e) => {
        const t = e.target, d = t.dataset, val = +t.value;
        if (d.g) {
          CFG[d.g] = val;
        } else if (d.c) {
          CFG.char[d.c] = val;
        } else if (d.li != null) {
          CFG.layers[+d.li][d.f] = val;
        } else if (d.ci != null) {
          CFG.cards[+d.ci][d.f] = val;
        }
        this.applyLayout();
        if (t.nextElementSibling) t.nextElementSibling.textContent = val.toFixed(2);
      });

      root.addEventListener('click', (e) => {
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
      const sl = (attrs, name, a, b, st, v) =>
        `<label>${name}<input type="range" ${attrs} min="${a}" max="${b}" step="${st}" value="${v}"><output>${(+v).toFixed(2)}</output></label>`;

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
          <h4>SAHNE GRUBU (Karakter + Mockup + Katmanlar)</h4>
          ${sl('data-g="grpX"', 'grup yatay %', -50, 50, 1, CFG.grpX)}
          ${sl('data-g="grpY"', 'grup dikey %', -50, 50, 1, CFG.grpY)}
          ${sl('data-g="grpScale"', 'grup boyut', 0.40, 1.80, 0.02, CFG.grpScale)}

          <h4>KARAKTER</h4>
          ${sl('data-c="x"', 'yatay %', 0, 100, 1, CFG.char.x)}
          ${sl('data-c="y"', 'dikey %', 0, 100, 1, CFG.char.y)}
          ${sl('data-c="scale"', 'boyut', 0.30, 2.00, 0.02, CFG.char.scale)}

          <h4>MOCKUP & KATMANLAR</h4>
          ${CFG.layers.map((l, i) => `
            <div class="lc">
              <b>${l.name}</b>
              ${sl(`data-li="${i}" data-f="x"`, 'yatay %', 0, 100, 1, l.x)}
              ${sl(`data-li="${i}" data-f="y"`, 'dikey %', 0, 100, 1, l.y)}
              ${sl(`data-li="${i}" data-f="scale"`, 'boyut', 0.20, 2.00, 0.02, l.scale)}
            </div>`).join('')}

          <h4>ÜRÜN KARTLARI (Gruptan Bağımsız)</h4>
          ${CFG.cards.map((c, i) => `
            <div class="lc">
              <b>${c.name}</b>
              ${sl(`data-ci="${i}" data-f="x"`, 'yatay %', 0, 100, 1, c.x)}
              ${sl(`data-ci="${i}" data-f="y"`, 'dikey %', 0, 100, 1, c.y)}
              ${sl(`data-ci="${i}" data-f="scale"`, 'boyut', 0.40, 1.60, 0.02, c.scale)}
            </div>`).join('')}
        </div>`;
    }
  }

  customElements.define('nord-scroll', NordScroll);
})();

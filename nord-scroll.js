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

    // Karakter + Mockup + Katmanlar Ortak Grup Ayarı (Ürün kartları hariç)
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
      { id: 'bg',     name: 'Arka Katman',  src: BASE + '/world/bg.png',     x: 50, y: 50, scale: 1.00, speed: 0.2, z: 5 },
      { id: 'mockup', name: 'Mockup / Ürün', src: BASE + '/world/mockup.png', x: 50, y: 50, scale: 1.00, speed: 0.5, z: 15 },
      { id: 'fg',     name: 'Ön Katman',    src: BASE + '/world/fg.png',     x: 50, y: 55, scale: 1.00, speed: 0.8, z: 25 }
    ],

    cards: [
      { id: 'card1', name: 'Kart 1', x: 50, y: 30, scale: 1.00 },
      { id: 'card2', name: 'Kart 2', x: 50, y: 55, scale: 1.00 },
      { id: 'card3', name: 'Kart 3', x: 50, y: 80, scale: 1.00 }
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

  /* MOBİLDE KESİLMEYEN VE ÇAKIŞMAYAN AYAR PANELİ */
  .tune{
    position:fixed;
    left:0;right:0;bottom:0;
    width:100vw;max-width:100vw;
    transform:none !important;
    height:44vh;max-height:44vh;
    z-index:2147483647;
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
  .tune.min{
    height:auto;max-height:none;
    width:auto;max-width:92vw;
    left:10px;right:auto;bottom:68px;
    border:1px solid #38bdf8;border-radius:10px;
  }
  .tune.min .tb{display:none}
  .th{
    display:flex;align-items:center;justify-content:space-between;gap:8px;
    padding:8px 14px;background:#182029;
    border-bottom:1px solid #2b3846;
    flex-shrink:0;width:100%;
  }
  .th-title{
    font-weight:700;font-size:12px;letter-spacing:.04em;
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
    white-space:normal;word-break:break-word;
  }
  .tune h4:first-child{margin-top:2px}
  .sl-row{margin:12px 0;padding:4px 0;width:100%}
  .sl-head{
    display:flex;justify-content:space-between;align-items:center;gap:8px;
    margin-bottom:4px;font-size:12px;color:#e2e8f0;
  }
  .sl-name{font-weight:600;white-space:nowrap}
  .sl-val{font-variant-numeric:tabular-nums;font-weight:700;color:#7dd3fc;flex-shrink:0}
  .tune input[type=range]{
    display:block;width:100%;height:26px;margin:0;
    accent-color:#38bdf8;touch-action:pan-x;
  }
  .tune button{
    padding:7px 10px;font-size:11px;font-weight:700;
    background:#24303c;color:#f8fafc;
    border:1px solid #475569;border-radius:7px;
    cursor:pointer;min-height:34px;
  }
  .tune button:active{background:#38bdf8;color:#081018}
  .lc{
    background:#161e27;
    border:1px solid #293644;border-radius:10px;
    padding:10px 12px;margin:12px 0;width:100%;
  }
  .lc-title{
    display:block;margin-bottom:6px;
    color:#fdba74;font-weight:700;font-size:12px;
  }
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
          ${CFG.layers.map((l, i) => `<img class="layer-item" data-li="${i}" src="${l.src}" crossorigin="anonymous" alt="" style="z-index:${l.z}">`).join('')}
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
        'void main(){

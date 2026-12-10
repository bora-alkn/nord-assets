/* NORD VANGARD hero | Wix Studio Custom Element | tag name: nord-scroll */
/* UYARI: jsDelivr 20 MB üstü dosya sunmaz; her güncellemede yeni Release aç ve Wix'teki URL'de sürümü değiştir. */
(() => {
  'use strict';
  if (customElements.get('nord-scroll')) return;

  const BASE = (() => {
    try {
      const sc = document.currentScript || [...document.scripts].reverse().find(x => /nord-scroll\.js/.test(x.src));
      if (sc && sc.src) return sc.src.replace(/\/nord-scroll\.js.*$/, '');
    } catch (e) {}
    return 'https://cdn.jsdelivr.net/gh/bora-alkn/nord-assets@8.0';
  })();

  // ───────── MASAÜSTÜ AYARLARI (> 820px) ─────────
  const CFG = {
    video: { desktop: BASE + '/video/walk_1080.mp4', mobile: BASE + '/video/walk_720.mp4', duration: 32 },
    theme: 'light',
    videoFeet: 0.94,
    slopeDeg: 16.3,
    charX: 0.26,

    // Açılış (İntro) & İki Adımlı Akıcı Geçiş Ayarları
    introWalkSec: 1.3,
    introClipSec: 1,
    cruiseStepSec: 1.1,

    // Kart Görseli, Zamanlama, Blur & Oval Buton Ayarları
    cardX: 0.41,
    cardY: 0.49,
    cardWidth: 550,
    cardInDist: 0.08,
    cardOutDist: 0.5,
    cardFadeSec: 1.5,
    cardBlurPx: 27,
    cardShiftPx: 0,
    btnGapTop: 8,
    btnOffsetX: 32,
    btnScale: 0.65,
    btnRadius: 32,

    baseSpeed: 400,
    speedKeys: [[0, 1], [8, 1], [10, 1.7], [16, 1.7], [18, 0.55], [24, 0.55], [27, 1], [32, 1]],
    heroX: 0.72,
    holdEnd: 0.55,
    upWalks: false,
    boost: 0.9,
    attack: 0.45,
    release: 1.15,
    backlog: 2,
    maxRate: 1.1,
    cropRight: 0.02,
    keyLo: 0.1, keyHi: 0.17, spill: 1,
    lateFrom: 24, lateLo: 0.065, lateHi: 0.155, lateSpill: 1,
    order: ['far', 'ground', 'chars', 'fog', 'products', 'front'],
    layers: {
      far:      { type: 'strip',    label: 'Dağ / orman (en arka)', src: BASE + '/world/far.webp',    speed: 0.05, y: 0.08,  size: 0.275, opacity: 0.7, tilt: 1, lag: 0,    vis: true },
      fog:      { type: 'strip',    label: 'Sis',                   src: BASE + '/world/fog.webp',    speed: 1,    y: 0.235, size: 0.335, opacity: 1,   tilt: 1, lag: 0,    vis: true },
      ground:   { type: 'strip',    label: 'Çimen zemin',           src: BASE + '/world/ground.webp', speed: 0.4,  y: 0.29,  size: 0.205, opacity: 1,   tilt: 1, lag: 0,    vis: true },
      products: { type: 'products', label: 'Ürün mockup',                                             speed: 0.55, y: 0.515, size: 0.39,  opacity: 1,   tilt: 1, lag: 0.02, vis: true },
      chars:    { type: 'chars',    label: 'Karakterler',                                                          y: 0.445, size: 0.46,  opacity: 1,   tilt: 0.85,       vis: true },
      front:    { type: 'strip',    label: 'Çakıl + çimen (en ön)', src: BASE + '/world/front.webp',  speed: 0.65, y: 0.3,   size: 0.26,  opacity: 1,   tilt: 1, lag: 0.01, vis: true }
    }
  };

  // ───────── MOBİL AYARLARI (<= 820px) ─────────
  const MOB = {
    slopeDeg: 18.2,
    charX: 0.32,
    heroX: 0.78,
    holdEnd: 0.53,
    cardX: 0.54,
    cardY: 0.68,
    cardWidth: 620,
    cardInDist: 0.36,
    cardOutDist: 0.49,
    btnGapTop: 2,
    btnOffsetX: -4,
    worldGroup: {
      x: -0.02,
      y: -0.17,
      scale: 0.73
    },
    layers: {
      far:      { y: 0.17,  size: 0.505, opacity: 0.7, tilt: 1,    vis: true },
      fog:      { y: 0.455, size: 0.415, opacity: 1,   tilt: 1,    vis: true },
      ground:   { y: 0.555, size: 0.185, opacity: 1,   tilt: 1,    vis: true },
      products: { y: 0.765, size: 0.345, opacity: 1,   tilt: 1,    vis: true },
      chars:    { y: 0.71,  size: 0.36,  opacity: 1,   tilt: 0.85, vis: true },
      front:    { y: 0.565, size: 0.265, opacity: 1,   tilt: 1,    vis: true }
    }
  };

  const DEF_CFG = JSON.stringify(CFG);
  const DEF_MOB = JSON.stringify(MOB);

  const PRODUCTS = [
    { id: 'whey',     name: 'ULTRA PURE WHEY',      img: BASE + '/world/urun_whey.webp',    cardImg: BASE + '/world/whey_kart.webp', t: 5,  href: '/whey',    buyHref: '' },
    { id: 'bcaa',     name: 'BCAA 4:1:1',           img: BASE + '/world/urun_bcaa.webp',    cardImg: BASE + '/world/bcaa_kart.webp', t: 13, href: '/bcaa',    buyHref: '' },
    { id: 'creatine', name: 'CREATINE MONOHYDRATE', img: BASE + '/world/urun_kreatin.webp', cardImg: BASE + '/world/krea_kart.webp', t: 21, href: '/kreatin', buyHref: '' },
    { id: 'eaa',      name: 'EAA ALL9',             img: BASE + '/world/urun_eaa.webp',     cardImg: BASE + '/world/eaa_kart.webp',  t: 28, href: '/eaa',     buyHref: '' }
  ];

  const D = CFG.video.duration;
  const FIRST_T = PRODUCTS[0].t;

  const CRUISE_STOPS = (() => {
    const stops = [];
    for (let i = 0; i < PRODUCTS.length - 1; i++) {
      const a = PRODUCTS[i].t;
      const b = PRODUCTS[i + 1].t;
      stops.push((a + b) * 0.5);
      stops.push(b);
    }
    stops.push(D);
    return stops;
  })();

  const STRIPS = ['far', 'fog', 'ground', 'front'];
  const MOVERS = ['far', 'fog', 'ground', 'front', 'products'];
  const clamp = (v, a, b) => Math.min(Math.max(v, a), b);
  const easeOutCubic = (u) => 1 - Math.pow(1 - u, 3);
  const easeInOutSine = (u) => -(Math.cos(Math.PI * u) - 1) * 0.5;

  const STEP = 1 / 30, N = Math.ceil(D / STEP), POS = new Float32Array(N + 1);
  const speedAt = (t) => {
    const k = CFG.speedKeys;
    if (t <= k[0][0]) return k[0][1];
    for (let i = 1; i < k.length; i++) {
      if (t <= k[i][0]) { const a = k[i - 1], b = k[i]; return a[1] + (b[1] - a[1]) * (t - a[0]) / (b[0] - a[0]); }
    }
    return k[k.length - 1][1];
  };
  const buildPos = () => { for (let i = 1; i <= N; i++) POS[i] = POS[i - 1] + speedAt((i - 0.5) * STEP) * CFG.baseSpeed * STEP; };
  buildPos();
  const pos = (t) => {
    const f = clamp(t / STEP, 0, N), i = Math.floor(f);
    return POS[i] + (POS[Math.min(i + 1, N)] - POS[i]) * (f - i);
  };

  const CSS = `
  :host{display:block;position:relative;z-index:0;width:100%;height:100%;overflow:hidden;background:transparent}
  *{box-sizing:border-box}
  .stage{--bg:transparent;--fg:#10161b;--acc:#58707f;--sub:#33414b;--stroke:rgba(16,22,27,.26);--b1:#10161b;--b1t:#fff;--veil:none;
    --card-fade:1.5s;--card-blur:27px;--card-shift:0px;--btn-gap:8px;--btn-off-x:32%;--btn-scale:.65;--btn-rad:32px;--card-w:550px;
    position:absolute;inset:0;overflow:hidden;background:transparent;color:var(--fg);font-family:'Helvetica Neue',Helvetica,Arial,sans-serif}
  .stage[data-theme=dark]{--bg:transparent;--fg:#eaf0f3;--acc:#9fb7c6;--sub:#c3d0d8;--stroke:rgba(234,240,243,.38);--b1:#eaf0f3;--b1t:#0b0f12;--veil:none}
  .scene{position:absolute;inset:0;background:transparent;will-change:filter,opacity}
  .world-group{position:absolute;inset:0;background:transparent;transform-origin:50% 60%;will-change:transform}
  .lw{position:absolute;inset:0;pointer-events:none;background:transparent}
  .strip{position:absolute;left:0;will-change:transform;background-color:transparent}

  .prod{position:absolute;left:50%;width:auto;will-change:transform;pointer-events:auto;cursor:pointer}
  .stage.mob .prod{pointer-events:none;cursor:default}
  .shadow{position:absolute;left:50%;transform:translateX(-50%);background:radial-gradient(closest-side,rgba(0,0,0,.4),rgba(0,0,0,0));will-change:transform}
  .cv{position:absolute;left:50%;transform:translateX(-50%);background:transparent;will-change:transform}
  .veil{position:absolute;inset:0;pointer-events:none;background:var(--veil)}

  /* ── Kart Görseli & Oval Butonlar ── */
  .cards{position:absolute;inset:0;pointer-events:none}
  .card{
    position:absolute;left:41%;top:49%;
    width:min(var(--card-w), 88vw);
    display:flex;flex-direction:column;align-items:flex-start;
    transform:translate3d(calc(-1 * var(--card-shift)), -50%, 0) scale(.97);
    filter:blur(var(--card-blur));opacity:0;pointer-events:none;
    will-change:transform,opacity,filter;
    transition:
      opacity var(--card-fade) cubic-bezier(.22,1,.36,1),
      transform calc(var(--card-fade) * 1.2) cubic-bezier(.22,1,.36,1),
      filter var(--card-fade) cubic-bezier(.22,1,.36,1);
  }
  .card.on{opacity:1;transform:translate3d(0, -50%, 0) scale(1);filter:blur(0px);pointer-events:auto}

  .stage.mob .card{
    align-items:center;
    transform:translate3d(-50%, calc(-50% - var(--card-shift) * .5), 0) scale(.97);
  }
  .stage.mob .card.on{
    transform:translate3d(-50%, -50%, 0) scale(1);
  }
  .stage.mob .btns{justify-content:center}

  .card-img{width:100%;height:auto;display:block;user-select:none;pointer-events:none}
  .btns{
    display:flex;
    gap:calc(12px * var(--btn-scale));
    margin-top:var(--btn-gap);
    margin-left:var(--btn-off-x);
    flex-wrap:wrap;
  }
  .card button{
    font-family:inherit;
    font-size:calc(11px * var(--btn-scale));
    font-weight:700;
    letter-spacing:.18em;
    padding:calc(14px * var(--btn-scale)) calc(26px * var(--btn-scale));
    border-radius:var(--btn-rad);
    cursor:pointer;
    border:1px solid var(--fg);
    transition:background .25s ease, color .25s ease, transform .2s ease;
  }
  .card button:active{transform:scale(.97)}
  .b1{background:var(--b1);color:var(--b1t)}
  .b1:hover{background:transparent;color:var(--fg)}
  .b2{background:transparent;color:var(--fg)}
  .b2:hover{background:var(--fg);color:#ffffff}

  .loader{position:absolute;inset:0;z-index:50;display:flex;align-items:center;justify-content:center;background:rgba(238,241,243,.92);letter-spacing:.5em;font-size:13px;color:var(--acc);transition:opacity .8s}
  .loader.hide{opacity:0;pointer-events:none}
  video{position:absolute;width:1px;height:1px;opacity:0;pointer-events:none}
  .g{position:absolute;z-index:40;pointer-events:none}
  .gh{left:0;right:0;height:1px}
  .gv{top:0;bottom:0;width:1px}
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
    padding:10px 12px;margin:12px 0;width:100%;
  }
  .lh{display:flex;align-items:center;gap:8px;margin-bottom:6px}
  .lh b{flex:1;font-size:12px;color:#fdba74}
  .lh i{font-style:normal;color:#ff897d;font-size:10px}
  .lh input[type=checkbox]{width:20px;height:20px;accent-color:#38bdf8;flex-shrink:0}
  .tune .sl-row.plain{margin:8px 0}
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


  class NordScroll extends HTMLElement {
    connectedCallback() {
      if (!this.built) { this.built = true; this.build(); }
      this.onResize = this.onResize || (() => { this.sec = null; this.resize(); });
      addEventListener('resize', this.onResize);
      this.lastNow = performance.now();
      this._raf = requestAnimationFrame(this.tick);
    }
    disconnectedCallback() {
      cancelAnimationFrame(this._raf);
      removeEventListener('resize', this.onResize);
      if (this._unbindGestures) this._unbindGestures();
    }

    isMob() {
      if (this.forceMob != null) return this.forceMob;
      return (this.clientWidth || innerWidth) <= 820;
    }
    active() {
      const m = this.isMob();
      return {
        isMob: m,
        slopeDeg: m ? MOB.slopeDeg : CFG.slopeDeg,
        charX: m ? MOB.charX : CFG.charX,
        heroX: m ? MOB.heroX : CFG.heroX,
        holdEnd: m ? MOB.holdEnd : CFG.holdEnd,
        cardX: m ? MOB.cardX : CFG.cardX,
        cardY: m ? MOB.cardY : CFG.cardY,
        cardWidth: m ? MOB.cardWidth : CFG.cardWidth,
        cardInDist: m ? MOB.cardInDist : CFG.cardInDist,
        cardOutDist: m ? MOB.cardOutDist : CFG.cardOutDist,
        btnGapTop: m ? MOB.btnGapTop : CFG.btnGapTop,
        btnOffsetX: m ? MOB.btnOffsetX : CFG.btnOffsetX,
        worldGroup: m ? MOB.worldGroup : { x: 0, y: 0, scale: 1 }
      };
    }
    layerCfg(id) {
      const base = CFG.layers[id];
      if (!this.isMob() || !MOB.layers[id]) return base;
      return Object.assign({}, base, MOB.layers[id]);
    }

    build() {
      const r = this.attachShadow({ mode: 'open' });
      const P = PRODUCTS;
      const strip = (id) => `<div class="lw" data-l="${id}"><div class="strip"></div></div>`;
      r.innerHTML = `<style>${CSS}</style>
      <div class="stage" data-theme="${CFG.theme}">
        <div class="scene">
          <div class="world-group">
            ${strip('far')}
            ${strip('fog')}
            ${strip('ground')}
            <div class="lw" data-l="products">${P.map(p => `<img class="prod" alt="" src="${p.img}">`).join('')}</div>
            <div class="lw" data-l="chars"><div class="shadow"></div><canvas class="cv"></canvas></div>
            ${strip('front')}
          </div>
        </div>
        <div class="veil"></div>
        <div class="cards">${P.map((p, i) => `
          <div class="card">
            <img class="card-img" alt="${p.name}" src="${p.cardImg}">
            <div class="btns">
              <button class="b1" data-a="buy" data-i="${i}">SEPETE EKLE</button>
              <button class="b2" data-a="view" data-i="${i}">ÜRÜNÜ İNCELE</button>
            </div>
          </div>`).join('')}
        </div>
        <div class="loader">NORD VANGARD</div>
      </div>`;

      const q = (s) => r.querySelector(s), qa = (s) => [...r.querySelectorAll(s)];
      this.stage = q('.stage'); this.scene = q('.scene'); this.worldGroupEl = q('.world-group');
      this.cv = q('.cv'); this.shadow = q('.shadow');
      this.loader = q('.loader');
      this.prods = qa('.prod'); this.cards = qa('.card');
      this.lw = {}; this.strip = {}; this.imgs = {}; this.tile = {}; this.cur = {};
      CFG.order.forEach((id) => { this.lw[id] = q(`.lw[data-l="${id}"]`); });
      STRIPS.forEach((id) => { this.strip[id] = this.lw[id].querySelector('.strip'); });
      MOVERS.forEach((id) => { this.cur[id] = 0; });

      r.addEventListener('click', (e) => {
        if (e.target.classList && e.target.classList.contains('prod')) {
          if (this.isMob()) return;
          location.href = PRODUCTS[this.prods.indexOf(e.target)].href;
          return;
        }
        const b = e.target.closest && e.target.closest('.card button');
        if (!b) return;
        const p = PRODUCTS[+b.dataset.i];
        if (b.dataset.a === 'buy') {
          this.dispatchEvent(new CustomEvent('nord-cart', { detail: { id: p.id, name: p.name }, bubbles: true, composed: true }));
          if (p.buyHref) location.href = p.buyHref;
        } else {
          location.href = p.href;
        }
      });

      this.tick = this.tick.bind(this);
      this.V = 0; this.tv = 0; this.rate = 0; this.lastP = 0; this.bl = 14;
      this.lastDrawn = -1; this.completed = false; this.ready = false; this.sec = null;
      this.manualT = null; this.dirty = true; this.snap = true; this.forceMob = null;

      // Undo geçmişi
      this.undoStack = [];
      this.sliderDragging = false;

      // Açılış yavaş soldan yürüyüş & 1. üründen sonraki 2 adımlı yumuşak geçiş durumu
      this.introActive = false;
      this.introElapsed = 0;
      this.introSeekClock = 0;
      this.lastCharOffset = null;
      this.cruiseUnlocked = false;
      this.cruiseIdx = -1;
      this.cruiseAnim = null;
      this.cruiseCooldown = 0;
      this.pendingStep = false;

      this.setupVideo(r);
      this.setupGL();
      this.bindGestures();
      this.tuneOn = /[?&]tune/.test(location.search);
      if (this.tuneOn) this.initTune();

      const loadImg = (src) => new Promise(res => { const i = new Image(); i.onload = () => res(i); i.onerror = () => res(null); i.src = src; });
      const imgsReady = Promise.all(STRIPS.map(id => loadImg(CFG.layers[id].src))).then(arr => { arr.forEach((im, k) => { this.imgs[STRIPS[k]] = im; }); });
      const vidReady = new Promise(res => { this.vid.addEventListener('canplay', res, { once: true }); this.vid.addEventListener('error', res, { once: true }); });
      const timeout = new Promise(res => setTimeout(res, 12000));
      Promise.race([Promise.all([imgsReady, vidReady]), timeout]).then(() => {
        this.resize();
        const p0 = this.progress().p;
        this.V = Math.min(D, p0 / this.active().holdEnd * D);
        try { this.vid.currentTime = this.V; } catch (e) {}
        this.tv = this.V; this.lastP = p0; this.snap = true;
        this.ready = true;
        this.loader.classList.add('hide');

        if (p0 < 0.08) {
          this.startIntro();
        } else {
          this.setCharOffset(0);
          if (this.V >= FIRST_T - 0.15) this.cruiseUnlocked = true;
        }
        if (this.tuneOn) this.renderTune();
      });
    }

    pushUndo() {
      const snap = JSON.stringify({ cfg: CFG, mob: MOB });
      if (this.undoStack.length && this.undoStack[this.undoStack.length - 1] === snap) return;
      this.undoStack.push(snap);
      if (this.undoStack.length > 50) this.undoStack.shift();
      this.updateUndoBtn();
    }

    applyUndo() {
      if (!this.undoStack.length) return;
      const prev = JSON.parse(this.undoStack.pop());
      Object.assign(CFG, prev.cfg);
      Object.assign(MOB, prev.mob);
      buildPos();
      this.lastDrawn = -1;
      this.resize();
      this.renderTune();
    }

    updateUndoBtn() {
      if (!this.tuneRoot) return;
      const b = this.tuneRoot.querySelector('[data-act="undo"]');
      if (b) b.disabled = this.undoStack.length === 0;
    }

    requestCruiseStep() {
      if (!this.cruiseUnlocked || this.manualT != null || this.completed) return;
      if (this.cruiseAnim || this.cruiseCooldown > 0 || this.pendingStep) return;
      this.pendingStep = true;
    }

    bindGestures() {
      let touchY = 0;
      let touchConsumed = false;

      const unlockVideo = () => {
        if (!this.vid) return;
        try {
          if (this.vid.paused && (this.introActive || this.cruiseAnim || this.rate > 0.04)) {
            this.vid.play().catch(() => {});
          }
        } catch (e) {}
      };

      const onTouchStart = (e) => {
        unlockVideo();
        if (!e.touches || !e.touches.length) return;
        touchY = e.touches[0].clientY;
        touchConsumed = false;
      };

      const onTouchMove = (e) => {
        if (!e.touches || !e.touches.length || touchConsumed) return;
        const dy = touchY - e.touches[0].clientY;
        if (dy > 18) {
          touchConsumed = true;
          this.requestCruiseStep();
        }
      };

      const onWheel = (e) => {
        unlockVideo();
        if (e.deltaY > 14) {
          this.requestCruiseStep();
        }
      };

      window.addEventListener('touchstart', onTouchStart, { passive: true });
      window.addEventListener('touchmove', onTouchMove, { passive: true });
      window.addEventListener('wheel', onWheel, { passive: true });

      this._unbindGestures = () => {
        window.removeEventListener('touchstart', onTouchStart);
        window.removeEventListener('touchmove', onTouchMove);
        window.removeEventListener('wheel', onWheel);
      };
    }

    setCharOffset(px) {
      if (this.lastCharOffset === px) return;
      this.lastCharOffset = px;
      const tr = `translateX(-50%) translate3d(${px.toFixed(1)}px,0,0)`;
      this.cv.style.transform = tr;
      this.shadow.style.transform = tr;
    }

    startIntro() {
      if (CFG.introWalkSec <= 0.05) {
        this.introActive = false;
        this.setCharOffset(0);
        return;
      }
      const A = this.active();
      const chL = this.layerCfg('chars');
      const startOff = -((A.charX * this.W) + (chL.size * this.H * 0.52));
      this.introActive = true;
      this.introElapsed = 0;
      this.introSeekClock = 0;
      this.setCharOffset(startOff);
      try {
        this.vid.currentTime = 0;
        this.vid.playbackRate = clamp(CFG.introClipSec / CFG.introWalkSec, 0.65, 1.0);
        this.vid.play().catch(() => {});
      } catch (e) {}
    }

    triggerNextCruiseStep() {
      if (this.cruiseAnim || this.cruiseCooldown > 0 || this.completed) return false;
      const nextIdx = this.cruiseIdx + 1;
      if (nextIdx >= CRUISE_STOPS.length) return false;

      const startT = Math.max(this.vid.currentTime, this.tv, this.V);
      const endT = CRUISE_STOPS[nextIdx];
      const distT = Math.max(endT - startT, 0.25);
      const dur = clamp((distT / 4.0) * CFG.cruiseStepSec, 0.95, 2.8);

      this.cruiseIdx = nextIdx;
      this.cruiseAnim = { from: startT, to: endT, elapsed: 0, dur };
      this.cruiseCooldown = 0.45;
      this.pendingStep = false;
      return true;
    }

    setupVideo(r) {
      const mobile = innerWidth <= 820 || (navigator.connection && navigator.connection.saveData);
      const v = document.createElement('video');
      v.muted = true; v.defaultMuted = true; v.playsInline = true; v.preload = 'auto'; v.crossOrigin = 'anonymous';
      v.setAttribute('muted', ''); v.setAttribute('playsinline', ''); v.setAttribute('webkit-playsinline', '');
      v.src = mobile ? CFG.video.mobile : CFG.video.desktop;
      r.appendChild(v);
      this.vid = v;
      v.addEventListener('loadedmetadata', () => { this.cv.width = v.videoWidth; this.cv.height = v.videoHeight; });
      v.addEventListener('loadeddata', () => { this.lastDrawn = -1; });
      v.addEventListener('seeked', () => { this.lastDrawn = -1; });
    }

    setupGL() {
      const gl = this.cv.getContext('webgl', { alpha: true, premultipliedAlpha: true, antialias: false });
      if (!gl) { console.error('nord-scroll: WebGL yok'); return; }
      const sh = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); return s; };
      const prog = gl.createProgram();
      gl.attachShader(prog, sh(gl.VERTEX_SHADER, 'attribute vec2 p;varying vec2 v;void main(){v=vec2(p.x*.5+.5,1.-(p.y*.5+.5));gl_Position=vec4(p,0.,1.);}'));
      gl.attachShader(prog, sh(gl.FRAGMENT_SHADER,
        'precision mediump float;varying vec2 v;uniform sampler2D t;uniform vec4 k;uniform float dbg;' +
        'vec2 cc(vec3 c){return vec2(-0.169*c.r-0.331*c.g+0.5*c.b,0.5*c.r-0.419*c.g-0.081*c.b);}' +
        'void main(){' +
        'if(v.x>1.-k.w){gl_FragColor=dbg>.5?vec4(1.,0.,1.,1.):vec4(0.);return;}' +
        'vec4 c=texture2D(t,v);' +
        'vec3 kc=(texture2D(t,vec2(.02,.04)).rgb+texture2D(t,vec2(.02,.96)).rgb+texture2D(t,vec2(.5,.03)).rgb+texture2D(t,vec2(.95,.04)).rgb+texture2D(t,vec2(.95,.96)).rgb)*.2;' +
        'float d=length(cc(c.rgb)-cc(kc));' +
        'float a=smoothstep(k.x,k.y,d);' +
        'a=a<.05?0.:a;' +
        'float m=max(c.r,c.b);' +
        'c.g=mix(c.g,min(c.g,m),k.z);' +
        'gl_FragColor=dbg>.5?vec4(mix(vec3(1.,0.,1.),c.rgb,a),1.):vec4(c.rgb*a,a);}'));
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
      this.uK = gl.getUniformLocation(prog, 'k'); this.uD = gl.getUniformLocation(prog, 'dbg');
      this.gl = gl;
    }

    draw() {
      const gl = this.gl, v = this.vid;
      if (!gl || v.readyState < 2 || !v.videoWidth) return;
      try {
        const w = clamp((v.currentTime - (CFG.lateFrom - 0.5)) / 1, 0, 1), mx = (a, b) => a + (b - a) * w;
        gl.uniform4f(this.uK, mx(CFG.keyLo, CFG.lateLo), mx(CFG.keyHi, CFG.lateHi), mx(CFG.spill, CFG.lateSpill), CFG.cropRight);
        gl.uniform1f(this.uD, this.dbg ? 1 : 0);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, v);
        gl.viewport(0, 0, gl.canvas.width, gl.canvas.height);
        gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      } catch (e) { console.error('nord-scroll: video çizilemedi (CORS?)', e); }
    }

    findSection() {
      let el = this.parentElement;
      while (el && el !== document.body) {
        if (el.offsetHeight > innerHeight * 2.2) return el;
        el = el.parentElement;
      }
      return null;
    }

    progress() {
      if (!this.sec) this.sec = this.findSection();
      if (!this.sec) return { p: 0, range: 1 };
      const r = this.sec.getBoundingClientRect();
      const range = Math.max(r.height - innerHeight, 1);
      return { p: clamp(-r.top / range, 0, 1), range };
    }

    restart() {
      this.V = 0; this.tv = 0; this.rate = 0; this.completed = false; this.leftEnd = false; this.snap = true; this.lastDrawn = -1;
      this.cruiseUnlocked = false; this.cruiseIdx = -1; this.cruiseAnim = null; this.cruiseCooldown = 0; this.pendingStep = false;
      try { this.vid.currentTime = 0; } catch (e) {}
      this.startIntro();
    }

    resize() {
      const W = this.W = this.clientWidth || innerWidth, H = this.H = this.clientHeight || innerHeight;
      const A = this.active();
      const chL = this.layerCfg('chars');
      const piv = chL.y * H, cx = A.charX * W;

      this.stage.dataset.theme = CFG.theme;
      this.stage.classList.toggle('mob', A.isMob);

      if (this.worldGroupEl) {
        if (A.isMob && A.worldGroup) {
          const wg = A.worldGroup;
          this.worldGroupEl.style.transform = `translate3d(${(wg.x * W).toFixed(1)}px, ${(wg.y * H).toFixed(1)}px, 0) scale(${wg.scale})`;
        } else {
          this.worldGroupEl.style.transform = '';
        }
      }

      const st = this.stage.style;
      st.setProperty('--card-w', A.cardWidth + 'px');
      st.setProperty('--card-fade', CFG.cardFadeSec + 's');
      st.setProperty('--card-blur', CFG.cardBlurPx + 'px');
      st.setProperty('--card-shift', CFG.cardShiftPx + 'px');
      st.setProperty('--btn-gap', A.btnGapTop + 'px');
      st.setProperty('--btn-off-x', A.btnOffsetX + '%');
      st.setProperty('--btn-scale', CFG.btnScale);
      st.setProperty('--btn-rad', CFG.btnRadius + 'px');

      CFG.order.forEach((id, i) => {
        const l = this.layerCfg(id), w = this.lw[id].style;
        w.zIndex = i + 1; w.display = l.vis ? 'block' : 'none'; w.opacity = l.opacity;
        w.transformOrigin = `${cx}px ${piv}px`; w.transform = `rotate(${-A.slopeDeg * l.tilt}deg)`;
      });

      for (const id of STRIPS) {
        const l = this.layerCfg(id), el = this.strip[id].style, img = this.imgs[id];
        const sizeH = l.size * H;
        const nw = img ? img.naturalWidth : 1200, nh = img ? img.naturalHeight : 600;
        const tile = this.tile[id] = nw * (sizeH / nh);
        let bg = '';
        if (img) bg = `url(${l.src}) 0 0 / auto ${sizeH}px repeat-x`;
        else if (this.tuneOn) bg = `linear-gradient(90deg,rgba(90,110,130,.35) 50%,rgba(90,110,130,.12) 50%) 0 0 / ${tile / 10}px 100% repeat-x`;
        el.top = (l.y * H) + 'px'; el.height = sizeH + 'px';
        el.width = (W + tile * 3) + 'px'; el.background = bg; el.backgroundColor = 'transparent';
      }

      const pl = this.layerCfg('products'), ph = pl.size * H;
      this.prods.forEach(p => { p.style.height = ph + 'px'; p.style.top = (pl.y * H - ph) + 'px'; });

      const ch = chL.size * H;
      Object.assign(this.cv.style, { left: cx + 'px', height: ch + 'px', top: (chL.y * H - CFG.videoFeet * ch) + 'px' });
      const sw = 0.5 * ch, sh = 0.045 * ch;
      Object.assign(this.shadow.style, { left: cx + 'px', width: sw + 'px', height: sh + 'px', top: (chL.y * H - sh * 0.5) + 'px' });

      this.cards.forEach((c) => {
        c.style.left = A.cardX * 100 + '%';
        c.style.top = A.cardY * 100 + '%';
      });

      this.dirty = true;
      if (this.updGuides) this.updGuides();
    }

    tick(now) {
      this._raf = requestAnimationFrame(this.tick);
      const dt = Math.min((now - this.lastNow) / 1000, 0.1); this.lastNow = now;
      if (!this.ready) return;
      const vid = this.vid, W = this.W, H = this.H, A = this.active(), manual = this.manualT != null;

      const { p: prog, range } = this.progress();
      const dprog = prog - this.lastP, dpx = dprog * range; this.lastP = prog;

      if (manual) {
        this.introActive = false;
        this.cruiseAnim = null;
        this.pendingStep = false;
        this.setCharOffset(0);
      }

      // 1) İntro: Karakterler yavaşça soldan girerken dünya katmanları videonun gerçek zamanıyla akıcı akar (atlama olmaz)
      let introWalking = false;
      if (!manual && this.introActive) {
        if (dpx > 2.5) {
          this.introElapsed = Math.max(this.introElapsed, CFG.introWalkSec * 0.85);
        }
        this.introElapsed += dt;
        const dur = Math.max(CFG.introWalkSec, 0.1);
        const clipSec = clamp(CFG.introClipSec, 0.25, 3.0);
        const u = clamp(this.introElapsed / dur, 0, 1);
        const e = easeOutCubic(u);
        const chL = this.layerCfg('chars');
        const startOff = -((A.charX * W) + (chL.size * H * 0.52));
        this.setCharOffset(startOff * (1 - e));

        if (u < 1) {
          introWalking = true;
          const targetIntroT = Math.min(u * clipSec, clipSec);
          if (vid.paused && vid.readyState >= 2) {
            vid.playbackRate = clamp(clipSec / dur, 0.65, 1.0);
            vid.play().catch(() => {});
          }
          if (!vid.paused && vid.currentTime >= clipSec) {
            vid.pause();
          }
          if (vid.paused && vid.readyState >= 2 && !vid.seeking) {
            this.introSeekClock += dt;
            if (this.introSeekClock >= 0.045) {
              this.introSeekClock = 0;
              try { vid.currentTime = targetIntroT; } catch (e) {}
            }
          }
          this.tv = vid.currentTime;
          this.V = this.tv;
        } else {
          this.introActive = false;
          this.setCharOffset(0);
          if (!vid.paused) vid.pause();
          const handoffT = vid.currentTime;
          this.V = handoffT;
          this.tv = handoffT;
          this.rate = 0;
          this.lastDrawn = -1;
        }
      }

      // 2) Scroll & 1. Üründen Sonra İki Ayrı Tetiklemeli Akış
      if (!manual && !introWalking) {
        if (!this.cruiseAnim && this.cruiseCooldown > 0) {
          this.cruiseCooldown = Math.max(0, this.cruiseCooldown - dt);
        }

        if (!this.completed && vid.currentTime >= D - 0.12) this.completed = true;
        if (prog >= 0.995) this.leftEnd = true;

        if ((this.completed || this.leftEnd) && prog < 0.03) {
          this.restart();
        } else if (!this.completed) {
          if (!this.cruiseUnlocked) {
            if (dpx > 1.5 || (CFG.upWalks && dpx < -1.5)) {
              this.V = Math.min(FIRST_T, this.V + Math.abs(dprog) / Math.max(A.holdEnd, 0.2) * D * CFG.boost, vid.currentTime + CFG.backlog);
            }
            if (this.V >= FIRST_T - 0.15) {
              this.V = FIRST_T;
              this.cruiseUnlocked = true;
              this.cruiseIdx = -1;
              this.cruiseCooldown = 0.55;
              this.pendingStep = false;
            }
          } else {
            if (!this.cruiseAnim && this.cruiseCooldown <= 0 && dpx > 2.5) {
              this.pendingStep = true;
            }
            if (this.pendingStep && !this.cruiseAnim && this.cruiseCooldown <= 0) {
              this.triggerNextCruiseStep();
            }
          }
        }

        if (this.cruiseAnim) {
          this.cruiseAnim.elapsed += dt;
          const u = clamp(this.cruiseAnim.elapsed / this.cruiseAnim.dur, 0, 1);
          const eased = easeInOutSine(u);
          this.V = this.cruiseAnim.from + (this.cruiseAnim.to - this.cruiseAnim.from) * eased;
          if (u >= 1) {
            this.V = this.cruiseAnim.to;
            this.cruiseAnim = null;
            this.cruiseCooldown = 0.4;
            this.pendingStep = false;
          }
        }
      }

      const waiting = this.completed && prog >= 0.03;

      if (!introWalking) {
        const gap = this.V - vid.currentTime;
        const allowed = !manual && !this.completed;
        const cap = allowed ? clamp(gap / Math.max(CFG.release, 0.05), 0, CFG.maxRate) : 0;
        if (allowed) this.rate = cap >= this.rate ? Math.min(cap, this.rate + dt / Math.max(CFG.attack, 0.02)) : cap;
        else this.rate += (0 - this.rate) * (1 - Math.exp(-dt / Math.max(CFG.release * 0.6, 0.05)));

        const minPlayRate = A.isMob ? 0.78 : 0.25;
        if (manual) {
          if (!vid.paused) vid.pause();
        } else if (gap > 0.035 && this.rate > 0.05 && vid.currentTime < D - 0.03) {
          vid.playbackRate = clamp(Math.max(this.rate, minPlayRate), 0.25, 4);
          if (vid.paused) vid.play().catch(() => {});
        } else if (!vid.paused) {
          vid.pause();
        }

        if (!manual && !vid.paused && !vid.seeking) {
          this.tv += dt * vid.playbackRate;
          const e = vid.currentTime - this.tv;
          this.tv += Math.abs(e) > 0.25 ? e : e * 0.12;
        } else {
          this.tv += (vid.currentTime - this.tv) * 0.35;
        }
      }

      if (vid.currentTime !== this.lastDrawn) { this.draw(); this.lastDrawn = vid.currentTime; }

      const s = H / 1080, Pp = pos(this.tv) * s;
      let changed = this.dirty; this.dirty = false;
      for (const id of MOVERS) {
        const l = this.layerCfg(id), tgt = Pp * l.speed;
        const k = (l.lag > 0 && !this.snap && !introWalking) ? 1 - Math.exp(-dt / l.lag) : 1;
        const nc = this.cur[id] + (tgt - this.cur[id]) * k;
        if (Math.abs(nc - this.cur[id]) > 0.004) changed = true;
        this.cur[id] = nc;
      }
      this.snap = false;

      const hx = (A.heroX - 0.5) * W;
      const pSpd = this.layerCfg('products').speed;
      const dxP = PRODUCTS.map(p => pos(p.t) * s * pSpd - this.cur.products);
      if (changed) {
        for (const id of STRIPS) this.strip[id].style.transform = `translate3d(${-(this.cur[id] % this.tile[id])}px,0,0)`;
        PRODUCTS.forEach((p, i) => {
          this.prods[i].style.transform = `translate3d(${hx + dxP[i]}px,0,0) translateX(-50%)`;
        });
      }

      const inDist = W * A.cardInDist;
      const outDist = Math.max(W * A.cardOutDist, inDist + 10);
      this.cards.forEach((c, i) => {
        const a = Math.abs(dxP[i]);
        let on = c.classList.contains('on') ? a < outDist : a < inDist;
        if (waiting || introWalking) on = false;
        c.classList.toggle('on', on);
      });

      let tb = 0;
      if (!manual && !introWalking) {
        const lastT = PRODUCTS[PRODUCTS.length - 1].t;
        const exitT = clamp((this.tv - (lastT + 1.5)) / Math.max(D - lastT - 1.5, 0.5), 0, 1);
        tb = Math.max(tb, exitT * 14);
        if (waiting) tb = 14;
      }
      this.bl += (tb - this.bl) * (1 - Math.exp(-dt / 0.28));
      const sc = this.scene.style;
      if (this.bl > 0.05) { sc.filter = `blur(${this.bl.toFixed(2)}px)`; sc.opacity = (1 - 0.1 * this.bl / 14).toFixed(3); }
      else if (sc.filter) { sc.filter = ''; sc.opacity = ''; }
    }

    // ───────── Wix Canlı Layout Paneli (Sadece Thumb Sürüklemeli & Undo Destekli) ─────────
    initTune() {
      const root = dock.mount({ id: 'scroll', css: TUNE_CSS });
      this.tuneRoot = root;
      const focusSelf = () => dock.raise('scroll');
      root.addEventListener('touchstart', (e) => { focusSelf(); e.stopPropagation(); }, { passive: true });
      root.addEventListener('touchmove', (e) => { e.stopPropagation(); }, { passive: true });
      root.addEventListener('mousedown', focusSelf);

      const endDrag = () => { this.sliderDragging = false; };
      root.addEventListener('pointerdown', (e) => {
        if (e.target && e.target.matches('input[type=range]')) {
          this.sliderDragging = true;
          if (!e.target.dataset.time) this.pushUndo();
        }
      });
      window.addEventListener('pointerup', endDrag);
      window.addEventListener('pointercancel', endDrag);

      const gf = document.createElement('div'), gh = document.createElement('div'), gc = document.createElement('div');
      gf.className = 'g gh'; gh.className = 'g gv'; gc.className = 'g gv';
      gf.style.background = '#ff4d4d'; gh.style.background = '#e0a800'; gc.style.background = '#2aa86b';
      this.stage.append(gf, gh, gc);
      this.updGuides = () => {
        const A = this.active(), chL = this.layerCfg('chars');
        gf.style.top = chL.y * this.H + 'px';
        gh.style.left = A.heroX * this.W + 'px';
        gc.style.left = A.charX * this.W + 'px';
      };

      root.addEventListener('input', (e) => {
        const t = e.target, d = t.dataset, m = this.isMob();
        if (!this.sliderDragging) return;
        if (d.time != null) {
          this.manualT = +t.value; this.vid.currentTime = this.manualT; this.tv = this.manualT; this.snap = true;
        } else if (d.wg) {
          MOB.worldGroup[d.wg] = +t.value;
          this.resize();
        } else if (d.g) {
          const val = +t.value;
          const mobKeys = ['slopeDeg', 'charX', 'heroX', 'holdEnd', 'cardX', 'cardY', 'cardWidth', 'cardInDist', 'cardOutDist', 'btnGapTop', 'btnOffsetX'];
          if (m && mobKeys.includes(d.g)) MOB[d.g] = val;
          else CFG[d.g] = val;
          this.lastDrawn = -1;
          if (d.g === 'baseSpeed') buildPos();
          this.resize();
        } else if (d.l) {
          const val = +t.value;
          if (m && MOB.layers[d.l] && (d.f in MOB.layers[d.l])) MOB.layers[d.l][d.f] = val;
          else CFG.layers[d.l][d.f] = val;
          this.resize();
        } else return;
        const row = t.closest('.sl-row'), out = row && row.querySelector('.sl-val');
        if (out) out.textContent = (+t.value).toFixed(2);
      });

      root.addEventListener('click', (e) => {
        const b = e.target.closest('button'), t = e.target, m = this.isMob();
        if (b && b.dataset.act === 'min') { dock.toggle('scroll'); return; }
        dock.activate('scroll');
        if (t.dataset.vis) {
          this.pushUndo();
          if (m && MOB.layers[t.dataset.vis]) MOB.layers[t.dataset.vis].vis = t.checked;
          else CFG.layers[t.dataset.vis].vis = t.checked;
          this.resize(); return;
        }
        if (!b) return;
        const a = b.dataset.act, id = b.dataset.l, o = CFG.order, i = o.indexOf(id);
        if (a === 'undo') { this.applyUndo(); }
        else if (a === 'modeDesk') { this.forceMob = false; this.resize(); this.renderTune(); }
        else if (a === 'modeMob') { this.forceMob = true; this.resize(); this.renderTune(); }
        else if (a === 'jump') { this.manualT = +b.dataset.v; this.vid.currentTime = this.manualT; this.tv = this.manualT; this.snap = true; this.renderTune(); }
        else if (a === 'live') {
          this.manualT = null;
          this.V = this.vid.currentTime;
          this.completed = false;
          this.lastP = this.progress().p;
          this.cruiseUnlocked = this.V >= FIRST_T - 0.15;
          this.cruiseIdx = CRUISE_STOPS.findIndex(st => st > this.V + 0.2) - 1;
          this.cruiseAnim = null;
          this.pendingStep = false;
          this.renderTune();
        }
        else if (a === 'up') { this.pushUndo(); CFG.upWalks = !CFG.upWalks; this.renderTune(); }
        else if (a === 'dbg') { this.dbg = !this.dbg; this.lastDrawn = -1; this.renderTune(); }
        else if (a === 'theme') { this.pushUndo(); CFG.theme = CFG.theme === 'light' ? 'dark' : 'light'; this.resize(); this.renderTune(); }
        else if (a === 'front' && i < o.length - 1) { this.pushUndo(); [o[i], o[i + 1]] = [o[i + 1], o[i]]; this.resize(); this.renderTune(); }
        else if (a === 'back' && i > 0) { this.pushUndo(); [o[i], o[i - 1]] = [o[i - 1], o[i]]; this.resize(); this.renderTune(); }
        else if (a === 'reset') {
          this.pushUndo();
          Object.assign(CFG, JSON.parse(DEF_CFG));
          Object.assign(MOB, JSON.parse(DEF_MOB));
          buildPos(); this.resize(); this.renderTune();
        }
        else if (a === 'copy') {
          const out = { desktop: CFG, mobile: MOB };
          const txt = JSON.stringify(out);
          (navigator.clipboard ? navigator.clipboard.writeText(txt) : Promise.reject()).catch(() => prompt('Kopyala:', txt));
          b.textContent = 'KOPYALANDI'; setTimeout(() => { b.textContent = 'KOPYALA'; }, 1500);
        }
      });
      this.renderTune();
    }

    renderTune() {
      const m = this.isMob(), A = this.active(), isMin = this.tuneRoot.classList.contains('min');
      const sl = (attrs, name, a, b, st, v) => `
        <div class="sl-row">
          <div class="sl-head"><span class="sl-name">${name}</span><span class="sl-val">${(+v).toFixed(2)}</span></div>
          <input type="range" ${attrs} min="${a}" max="${b}" step="${st}" value="${v}">
        </div>`;
      const WG_HTML = m ? `
        <h4>MOBİL — DÜNYA GRUBU (karakter + ürünler + arka plan)</h4>
        ${sl('data-wg="x"', 'grup yatay x', -0.5, 0.5, 0.01, MOB.worldGroup.x)}
        ${sl('data-wg="y"', 'grup dikey y', -0.5, 0.5, 0.01, MOB.worldGroup.y)}
        ${sl('data-wg="scale"', 'grup ölçek', 0.5, 1.6, 0.01, MOB.worldGroup.scale)}
      ` : '';
      const GC = [
        ['cardX', 'kart yatay x', 0, 1, 0.01, A.cardX],
        ['cardY', 'kart dikey y', 0.1, 0.98, 0.01, A.cardY],
        ['cardWidth', 'kart genişlik', 180, 620, 10, A.cardWidth],
        ['cardInDist', 'belirme eşiği', 0.03, 0.4, 0.01, A.cardInDist],
        ['cardOutDist', 'kaybolma eşiği', 0.08, 0.7, 0.01, A.cardOutDist],
        ['cardFadeSec', 'geçiş süresi', 0.1, 1.5, 0.05, CFG.cardFadeSec],
        ['cardBlurPx', 'kart blur px', 0, 30, 1, CFG.cardBlurPx],
        ['cardShiftPx', 'kayma mesafe', 0, 80, 2, CFG.cardShiftPx],
        ['btnGapTop', 'buton boşluk', -20, 48, 2, A.btnGapTop],
        ['btnOffsetX', 'buton sağa %', -20, 40, 1, A.btnOffsetX],
        ['btnScale', 'buton ölçek', 0.4, 1.2, 0.05, CFG.btnScale],
        ['btnRadius', 'buton ovallik', 0, 999, 2, CFG.btnRadius]
      ];
      const GF = [
        ['introWalkSec', 'giriş yürüyüş sn', 0, 4, 0.05, CFG.introWalkSec],
        ['introClipSec', 'giriş video kesit sn', 0.25, 3.0, 0.05, CFG.introClipSec],
        ['cruiseStepSec', 'otomatik adım sn', 0.6, 3.5, 0.05, CFG.cruiseStepSec],
        ['slopeDeg', 'eğim °', 0, 28, 0.1, A.slopeDeg],
        ['charX', 'karakter x', 0.1, 0.7, 0.01, A.charX],
        ['heroX', 'ürün durağı', 0.4, 0.9, 0.01, A.heroX],
        ['baseSpeed', 'dünya hızı', 150, 900, 10, CFG.baseSpeed],
        ['holdEnd', 'bitiş noktası', 0.4, 0.95, 0.01, A.holdEnd],
        ['boost', 'scroll gücü', 0.5, 3, 0.05, CFG.boost],
        ['attack', 'kalkış sn', 0.05, 1, 0.05, CFG.attack],
        ['release', 'duruş sn', 0.2, 2, 0.05, CFG.release],
        ['backlog', 'maks süre sn', 1, 10, 0.5, CFG.backlog],
        ['maxRate', 'maks tempo', 1, 2, 0.05, CFG.maxRate]
      ];
      const GK = [
        ['cropRight', 'sağ kırpma', 0, 0.1, 0.005, CFG.cropRight],
        ['keyLo', 'eşik alt', 0.02, 0.4, 0.005, CFG.keyLo],
        ['keyHi', 'eşik üst', 0.05, 0.6, 0.005, CFG.keyHi],
        ['spill', 'yeşil sızıntı', 0, 1, 0.05, CFG.spill],
        ['lateFrom', 'son klip sn', 16, 32, 0.5, CFG.lateFrom],
        ['lateLo', 'son: eşik alt', 0.02, 0.4, 0.005, CFG.lateLo],
        ['lateHi', 'son: eşik üst', 0.05, 0.6, 0.005, CFG.lateHi],
        ['lateSpill', 'son: sızıntı', 0, 1, 0.05, CFG.lateSpill]
      ];
      const S = { speed: ['speed', 'hız ×', 0, 4, 0.05], y: ['y', 'dikey konum', 0, 1.2, 0.005], size: ['size', 'boyut', 0.05, 1.5, 0.005], opacity: ['opacity', 'opaklık', 0, 1, 0.05], tilt: ['tilt', 'eğim ×', 0, 1.2, 0.05], lag: ['lag', 'gecikme sn', 0, 0.6, 0.01] };
      const F = {
        strip: ['speed', 'y', 'size', 'opacity', 'tilt', 'lag'],
        products: ['speed', 'y', 'size', 'opacity', 'tilt', 'lag'],
        chars: ['y', 'size', 'opacity', 'tilt']
      };
      const NAME = { products: { y: 'taban y', size: 'boy' }, chars: { y: 'ayak y', size: 'boyut' } };
      const layers = [...CFG.order].reverse().map((id) => {
        const l = this.layerCfg(id);
        const miss = l.type === 'strip' && !this.imgs[id] ? '<i>görsel yok</i>' : '';
        const rows = F[l.type].map((f) => { const d = S[f]; return sl(`data-l="${id}" data-f="${f}"`, (NAME[l.type] && NAME[l.type][f]) || d[1], d[2], d[3], d[4], l[f]); }).join('');
        return `<div class="lc"><div class="lh"><input type="checkbox" data-vis="${id}" ${l.vis ? 'checked' : ''}><b>${l.label}</b>${miss}<button data-act="front" data-l="${id}">▲</button><button data-act="back" data-l="${id}">▼</button></div>${rows}</div>`;
      }).join('');
      this.tuneRoot.innerHTML = `
        <div class="th">
          <button data-act="min">${isMin ? '+' : '–'}</button>
          <span class="th-title">SAHNE (${m ? 'MOBİL' : 'MASAÜSTÜ'})</span>
          <div class="th-btns">
            <button data-act="undo" title="Geri Al (Undo)" ${this.undoStack.length === 0 ? 'disabled' : ''}>↶</button>
            <button data-act="reset">SIFIRLA</button>
            <button data-act="copy">KOPYALA</button>
          </div>
        </div>
        <div class="tb">
          <div class="row">
            <button data-act="modeDesk" class="${!m ? 'act' : ''}">MASAÜSTÜ AYARI</button>
            <button data-act="modeMob" class="${m ? 'act' : ''}">MOBİL AYARI</button>
          </div>
          ${WG_HTML}
          <h4>ZAMAN (sahneyi scroll'suz gör)</h4>
          <div class="sl-row plain"><input type="range" data-time min="0" max="${D}" step="0.05" value="${this.manualT == null ? this.tv : this.manualT}"></div>
          <div class="row">${PRODUCTS.map((p, i) => `<button data-act="jump" data-v="${p.t}">ÜRÜN ${i + 1}</button>`).join('')}<button data-act="live">SCROLL'A DÖN</button></div>
          <h4>${m ? 'MOBİL' : 'MASAÜSTÜ'} — KART, BLUR & BUTONLAR</h4>
          ${GC.map(([k, n, a, b, st, v]) => sl(`data-g="${k}"`, n, a, b, st, v)).join('')}
          <h4>${m ? 'MOBİL' : 'MASAÜSTÜ'} — GENEL SAHNE</h4>
          ${GF.map(([k, n, a, b, st, v]) => sl(`data-g="${k}"`, n, a, b, st, v)).join('')}
          <div class="row"><button data-act="up">YUKARI SCROLL YÜRÜTSÜN: ${CFG.upWalks ? 'EVET' : 'HAYIR'}</button></div>
          <div class="row"><button data-act="theme">TEMA: ${CFG.theme === 'light' ? 'AÇIK' : 'KOYU'}</button></div>
          <h4>CHROMAKEY (karakter arka planı)</h4>
          ${GK.map(([k, n, a, b, st, v]) => sl(`data-g="${k}"`, n, a, b, st, v)).join('')}
          <div class="row"><button data-act="dbg">KEY KONTROL: ${this.dbg ? 'AÇIK' : 'KAPALI'}</button></div>
          <h4>${m ? 'MOBİL' : 'MASAÜSTÜ'} — KATMANLAR</h4>
          ${layers}
          <div class="row"><button data-act="copy">DEĞERLERİ KOPYALA</button><button data-act="reset">SIFIRLA</button></div>
        </div>`;
    }
  }

  customElements.define('nord-scroll', NordScroll);
})();

/* NORD VANGARD hero | Wix Studio Custom Element | tag name: nord-scroll */
/* UYARI: jsDelivr 20 MB üstü dosya sunmaz; her güncellemede yeni Release aç ve Wix'teki URL'de sürümü değiştir. */
(() => {
  'use strict';
  if (customElements.get('nord-scroll')) return;

  // Görseller ve video, bu dosyanın yüklendiği sürümle (örn. @1.8) aynı adresten okunur; elle sürüm yazmana gerek kalmaz.
  const BASE = (() => {
    try {
      const sc = document.currentScript || [...document.scripts].reverse().find(x => /nord-scroll\.js/.test(x.src));
      if (sc && sc.src) return sc.src.replace(/\/nord-scroll\.js.*$/, '');
    } catch (e) {}
    return 'https://cdn.jsdelivr.net/gh/bora-alkn/nord-assets@2.5';
  })();

  // ───────── AYARLAR (?tune=1 paneli bu değerleri canlı değiştirir, KOPYALA ile alırsın) ─────────
  const CFG = {
    video: { desktop: BASE + '/video/walk_1080.mp4', mobile: BASE + '/video/walk_720.mp4', duration: 32 },
    theme: 'light',          // 'light' | 'dark'
    videoFeet: 0.94,         // videoda ayakların kadrajın üstünden konumu (alttan %6)
    slopeDeg: 16.3,          // yokuş eğimi (derece)
    charX: 0.19,             // karakterlerin yatay konumu (ekran genişliği oranı, 0.5 = tam orta)
    cardX: 0.30,             // ürün kartının sol kenarı (ekran genişliği oranı)
    cardY: 0.20,             // ürün kartının dikey ortası (ekran yüksekliği oranı)
    baseSpeed: 440,          // dünya hızı px/sn (1080p) → ayaklar kayıyorsa ayarla
    speedKeys: [[0, 1], [8, 1], [10, 1.7], [16, 1.7], [18, 0.55], [24, 0.55], [27, 1], [32, 1]], // [sn, hız çarpanı] klip 1-4
    heroX: 0.72,             // ürünün durağı (ekran genişliği oranı)
    holdEnd: 0.7,            // video bu scroll noktasında biter; kalan %30 videonun yetişmesi için tampon
    upWalks: false,          // true: yukarı scroll da yürütür. false: yukarı scroll hiçbir şey yapmaz
    boost: 1,                 // scroll başına yürüyüş gücü (section kısaldıkça etkisi artar)
    attack: 0.25,            // kalkış yumuşaklığı (sn)
    release: 0.45,           // duruş yumuşaklığı (sn)
    backlog: 2,              // scroll bıraktıktan sonra yürüyüşün sürebileceği en fazla süre (sn)
    maxRate: 1.4,            // sert scroll'da en yüksek tempo
    cropRight: 0.02,         // videonun sağ kenarından kırpılan pay (0.02 = %2)
    keyLo: 0.1, keyHi: 0.17, spill: 1,                      // chromakey: alt eşik, üst eşik, yeşil sızıntı temizliği (0-1)
    lateFrom: 24, lateLo: 0.065, lateHi: 0.155, lateSpill: 1, // son klip (24. sn sonrası) için ayrı eşikler
    order: ['far', 'titles', 'ground', 'fog', 'chars', 'products', 'front'],   // arkadan öne
    layers: {
      far:      { type: 'strip',    label: 'Dağ / orman (en arka)', src: BASE + '/world/far.webp',    speed: 0.05, y: 0.08,  size: 0.275, opacity: 0.7, tilt: 1, lag: 0,    vis: true },
      titles:   { type: 'titles',   label: 'Dev ürün başlığı',                                        speed: 0.35, y: 0.105, size: 1,     opacity: 1,   tilt: 0,          vis: true },
      fog:      { type: 'strip',    label: 'Sis',                   src: BASE + '/world/fog.webp',    speed: 1,    y: 0.215, size: 0.195, opacity: 1,   tilt: 1, lag: 0,    vis: true },
      ground:   { type: 'strip',    label: 'Çimen zemin',           src: BASE + '/world/ground.webp', speed: 0.4,  y: 0.29,  size: 0.205, opacity: 1,   tilt: 1, lag: 0,    vis: true },
      products: { type: 'products', label: 'Ürün mockup',                                             speed: 0.55, y: 0.515, size: 0.39,  opacity: 1,   tilt: 1, lag: 0.02, vis: true },
      chars:    { type: 'chars',    label: 'Karakterler',                                                          y: 0.445, size: 0.46,  opacity: 1,   tilt: 0.85,       vis: true },
      front:    { type: 'strip',    label: 'Çakıl + çimen (en ön)', src: BASE + '/world/front.webp',  speed: 0.65, y: 0.30,  size: 0.26,  opacity: 1,   tilt: 1, lag: 0.01, vis: true }
    }
  };
  const DEF = JSON.stringify(CFG);

  const PRODUCTS = [
    { id: 'whey',     name: 'ULTRA PURE WHEY',      sub: 'ISOLATE & CONCENTRATE',             img: BASE + '/world/urun_whey.webp',    t: 5,  href: '/whey',    buyHref: '' },
    { id: 'bcaa',     name: 'BCAA 4:1:1',           sub: 'BRANCHED CHAIN AMINO ACID COMPLEX', img: BASE + '/world/urun_bcaa.webp',    t: 13, href: '/bcaa',    buyHref: '' },
    { id: 'creatine', name: 'CREATINE MONOHYDRATE', sub: '100% PURE',                         img: BASE + '/world/urun_kreatin.webp', t: 21, href: '/kreatin', buyHref: '' },
    { id: 'eaa',      name: 'EAA ALL9',             sub: 'ESSENTIAL AMINO ACID',              img: BASE + '/world/urun_eaa.webp',     t: 28, href: '/eaa',     buyHref: '' }
  ];
  // "Sepete ekle" → 'nord-cart' olayı gönderir (Velo: $w('#nordScroll').on('nord-cart', e => e.detail.id)). buyHref doluysa o sayfaya da gider.

  const D = CFG.video.duration;
  const STRIPS = ['far', 'fog', 'ground', 'front'];
  const MOVERS = ['far', 'fog', 'ground', 'front', 'products', 'titles'];
  const clamp = (v, a, b) => Math.min(Math.max(v, a), b);

  // Hız profilinin integrali: video saniyesi -> dünya konumu (px, 1080p)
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
  :host{display:block;position:relative;z-index:0;width:100%;height:100%;overflow:hidden;background:#eef1f3}
  *{box-sizing:border-box}
  .stage{--bg:#eef1f3;--fg:#10161b;--acc:#58707f;--sub:#33414b;--stroke:rgba(16,22,27,.26);--b1:#10161b;--b1t:#fff;--veil:none;
    position:absolute;inset:0;overflow:hidden;background:var(--bg);color:var(--fg);font-family:'Helvetica Neue',Helvetica,Arial,sans-serif}
  .stage[data-theme=dark]{--bg:#090c0f;--fg:#eaf0f3;--acc:#9fb7c6;--sub:#c3d0d8;--stroke:rgba(234,240,243,.38);--b1:#eaf0f3;--b1t:#0b0f12;
    --veil:radial-gradient(ellipse at 50% 55%,rgba(0,0,0,0) 55%,rgba(0,0,0,.55) 100%)}
  .scene{position:absolute;inset:0;will-change:filter,opacity}
  .lw{position:absolute;inset:0;pointer-events:none}
  .strip{position:absolute;left:0;will-change:transform}
  .title{position:absolute;left:50%;white-space:nowrap;font-weight:800;letter-spacing:-.02em;line-height:.9;color:transparent;-webkit-text-stroke:1.5px var(--stroke);opacity:0;will-change:transform,opacity}
  .prod{position:absolute;left:50%;width:auto;will-change:transform;pointer-events:auto;cursor:pointer}
  .shadow{position:absolute;left:50%;transform:translateX(-50%);background:radial-gradient(closest-side,rgba(0,0,0,.4),rgba(0,0,0,0))}
  .cv{position:absolute;left:50%;transform:translateX(-50%)}
  .veil{position:absolute;inset:0;pointer-events:none;background:var(--veil)}
  .spot{position:absolute;right:9%;top:50%;height:64%;transform:translateY(-50%) scale(.9);opacity:0;transition:opacity .6s,transform .8s;pointer-events:none}
  .spot img{height:100%;width:auto;display:block}
  .stage.focus .spot{opacity:1;transform:translateY(-50%) scale(1)}
  .cards{position:absolute;inset:0;pointer-events:none}
  .card{position:absolute;left:6%;top:50%;width:min(420px,38%);transform:translate(-24px,-50%);opacity:0;pointer-events:none;transition:opacity .45s,transform .6s}
  .card.on{opacity:1;transform:translate(0,-50%);pointer-events:auto}
  .idx{font-size:12px;letter-spacing:.32em;color:var(--acc);margin-bottom:14px}
  .cn{font-size:clamp(26px,3.2vw,48px);font-weight:700;letter-spacing:.04em;line-height:1.05}
  .cs{margin-top:12px;font-size:clamp(12px,1.1vw,15px);letter-spacing:.24em;color:var(--sub);line-height:1.6}
  .btns{display:flex;gap:12px;margin-top:26px;flex-wrap:wrap}
  .card button{font-family:inherit;font-size:12px;font-weight:600;letter-spacing:.22em;padding:15px 22px;cursor:pointer;border:1px solid var(--fg);transition:background .25s,color .25s}
  .b1{background:var(--b1);color:var(--b1t)}
  .b1:hover{background:transparent;color:var(--fg)}
  .b2{background:transparent;color:var(--fg)}
  .b2:hover{background:var(--fg);color:var(--bg)}
  .loader{position:absolute;inset:0;z-index:50;display:flex;align-items:center;justify-content:center;background:var(--bg);letter-spacing:.5em;font-size:13px;color:var(--acc);transition:opacity .8s}
  .loader.hide{opacity:0;pointer-events:none}
  video{position:absolute;width:1px;height:1px;opacity:0;pointer-events:none}
  .g{position:absolute;z-index:40;pointer-events:none}
  .gh{left:0;right:0;height:1px}
  .gv{top:0;bottom:0;width:1px}
  .tune{position:absolute;top:8px;right:8px;bottom:8px;width:300px;z-index:60;display:flex;flex-direction:column;background:rgba(10,12,14,.93);color:#eaf0f3;font:11px/1.3 system-ui,sans-serif}
  .tune.min{bottom:auto}
  .tune.min .tb{display:none}
  .th{display:flex;justify-content:space-between;align-items:center;padding:8px 10px;font-weight:700;letter-spacing:.14em}
  .tb{overflow:auto;padding:0 10px 12px}
  .tune h4{margin:14px 0 6px;font-size:10px;letter-spacing:.2em;color:#9fb7c6}
  .tune label{display:grid;grid-template-columns:74px 1fr 40px;gap:6px;align-items:center;margin:3px 0}
  .tune input[type=range]{width:100%;margin:0}
  .tune output{text-align:right;color:#9fb7c6}
  .tune button{padding:5px 8px;font-size:10px;letter-spacing:.08em;background:#2b333a;color:#eaf0f3;border:1px solid #46525c;cursor:pointer}
  .tune .row{display:flex;gap:4px;flex-wrap:wrap;margin-top:6px}
  .lc{border:1px solid #2f3a42;padding:6px 8px;margin:6px 0}
  .lh{display:flex;gap:4px;align-items:center;margin-bottom:4px}
  .lh b{flex:1;font-size:11px}
  .lh i{font-style:normal;color:#ff9d6e;font-size:9px}
  @media (max-width:820px){
    .card{left:6%;right:6%;width:auto;top:4%;transform:translate(0,-18px)}
    .card.on{transform:none}
    .btns{margin-top:16px}
    .spot{right:50%;height:48%;transform:translate(50%,-50%) scale(.9)}
    .stage.focus .spot{transform:translate(50%,-50%) scale(1)}
    .tune{width:230px}
  }`;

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
    }

    build() {
      const r = this.attachShadow({ mode: 'open' });
      const P = PRODUCTS;
      const strip = (id) => `<div class="lw" data-l="${id}"><div class="strip"></div></div>`;
      r.innerHTML = `<style>${CSS}</style>
      <div class="stage" data-theme="${CFG.theme}">
        <div class="scene">
          ${strip('far')}
          <div class="lw" data-l="titles">${P.map(p => `<div class="title">${p.name}</div>`).join('')}</div>
          ${strip('fog')}
          ${strip('ground')}
          <div class="lw" data-l="products">${P.map(p => `<img class="prod" alt="" src="${p.img}">`).join('')}</div>
          <div class="lw" data-l="chars"><div class="shadow"></div><canvas class="cv"></canvas></div>
          ${strip('front')}
        </div>
        <div class="veil"></div>
        <div class="cards">${P.map((p, i) => `
          <div class="card"><div class="idx">0${i + 1} / 0${P.length}</div><div class="cn">${p.name}</div><div class="cs">${p.sub}</div>
          <div class="btns"><button class="b1" data-a="buy" data-i="${i}">SEPETE EKLE</button><button class="b2" data-a="view" data-i="${i}">ÜRÜNÜ İNCELE</button></div></div>`).join('')}
        </div>
        <div class="loader">NORD VANGARD</div>
      </div>`;

      const q = (s) => r.querySelector(s), qa = (s) => [...r.querySelectorAll(s)];
      this.stage = q('.stage'); this.scene = q('.scene'); this.cv = q('.cv'); this.shadow = q('.shadow');
      this.loader = q('.loader');
      this.titles = qa('.title'); this.prods = qa('.prod'); this.cards = qa('.card');
      this.lw = {}; this.strip = {}; this.imgs = {}; this.tile = {}; this.cur = {};
      CFG.order.forEach((id) => { this.lw[id] = q(`.lw[data-l="${id}"]`); });
      STRIPS.forEach((id) => { this.strip[id] = this.lw[id].querySelector('.strip'); });
      MOVERS.forEach((id) => { this.cur[id] = 0; });

      r.addEventListener('click', (e) => {
        if (e.target.classList && e.target.classList.contains('prod')) { location.href = PRODUCTS[this.prods.indexOf(e.target)].href; return; }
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
      this.V = 0; this.tv = 0; this.rate = 0; this.lastP = 0; this.focusT = 0; this.bl = 14;
      this.lastDrawn = -1; this.nearest = -1; this.completed = false; this.ready = false; this.sec = null;
      this.manualT = null; this.dirty = true; this.snap = true;

      this.setupVideo(r);
      this.setupGL();
      this.tuneOn = /[?&]tune/.test(location.search);
      if (this.tuneOn) this.initTune();

      const loadImg = (src) => new Promise(res => { const i = new Image(); i.onload = () => res(i); i.onerror = () => res(null); i.src = src; });
      const imgsReady = Promise.all(STRIPS.map(id => loadImg(CFG.layers[id].src))).then(arr => { arr.forEach((im, k) => { this.imgs[STRIPS[k]] = im; }); });
      const vidReady = new Promise(res => { this.vid.addEventListener('canplay', res, { once: true }); this.vid.addEventListener('error', res, { once: true }); });
      const timeout = new Promise(res => setTimeout(res, 12000));
      Promise.race([Promise.all([imgsReady, vidReady]), timeout]).then(() => {
        this.resize();
        const p0 = this.progress().p;
        this.V = Math.min(D, p0 / CFG.holdEnd * D);
        try { this.vid.currentTime = this.V; } catch (e) {}
        this.tv = this.V; this.lastP = p0; this.snap = true;
        if (this.tuneOn) this.renderTune();
        this.ready = true;
        this.loader.classList.add('hide');
      });
    }

    setupVideo(r) {
      const mobile = innerWidth < 820 || (navigator.connection && navigator.connection.saveData);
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
      this.V = 0; this.tv = 0; this.rate = 0; this.completed = false; this.leftEnd = false; this.focusT = 0; this.snap = true; this.lastDrawn = -1;
      try { this.vid.currentTime = 0; } catch (e) {}
    }

    resize() {
      const W = this.W = this.clientWidth || innerWidth, H = this.H = this.clientHeight || innerHeight;
      const Ls = CFG.layers, piv = Ls.chars.y * H, cx = (W > 820 ? CFG.charX : 0.5) * W;
      this.stage.dataset.theme = CFG.theme;

      CFG.order.forEach((id, i) => {
        const l = Ls[id], w = this.lw[id].style;
        w.zIndex = i + 1; w.display = l.vis ? 'block' : 'none'; w.opacity = l.opacity;
        w.transformOrigin = `${cx}px ${piv}px`; w.transform = `rotate(${-CFG.slopeDeg * l.tilt}deg)`;
      });

      for (const id of STRIPS) {
        const l = Ls[id], el = this.strip[id].style, img = this.imgs[id];
        const sizeH = l.size * H;
        const nw = img ? img.naturalWidth : 1200, nh = img ? img.naturalHeight : 600;
        const tile = this.tile[id] = nw * (sizeH / nh);
        let bg = '';
        if (img) bg = `url(${l.src}) 0 0 / auto ${sizeH}px repeat-x`;
        else if (this.tuneOn) bg = `linear-gradient(90deg,rgba(90,110,130,.35) 50%,rgba(90,110,130,.12) 50%) 0 0 / ${tile / 10}px 100% repeat-x`;
        if (l.fill) bg = [bg, `linear-gradient(${l.fill},${l.fill}) 0 ${sizeH - 2}px / 100% 100% no-repeat`].filter(Boolean).join(',');
        el.top = (l.y * H) + 'px'; el.height = (sizeH + (l.fill ? H * 0.5 : 0)) + 'px';
        el.width = (W + tile * 3) + 'px'; el.background = bg;
      }

      const pl = Ls.products, ph = pl.size * H;
      this.prods.forEach(p => { p.style.height = ph + 'px'; p.style.top = (pl.y * H - ph) + 'px'; });

      const tl = Ls.titles;
      this.titles.forEach((t, i) => {
        t.style.fontSize = Math.min(W * 0.14, W * 0.96 / (PRODUCTS[i].name.length * 0.64)) * tl.size + 'px';
        t.style.top = (tl.y * H) + 'px';
      });

      const ch = Ls.chars.size * H;
      Object.assign(this.cv.style, { left: cx + 'px', height: ch + 'px', top: (Ls.chars.y * H - CFG.videoFeet * ch) + 'px' });
      const sw = 0.5 * ch, sh = 0.045 * ch;
      Object.assign(this.shadow.style, { left: cx + 'px', width: sw + 'px', height: sh + 'px', top: (Ls.chars.y * H - sh * 0.5) + 'px' });

      this.cards.forEach((c) => {
        if (W > 820) { c.style.left = CFG.cardX * 100 + '%'; c.style.top = CFG.cardY * 100 + '%'; }
        else { c.style.left = ''; c.style.top = ''; }
      });

      this.dirty = true;
      if (this.updGuides) this.updGuides();
    }

    tick(now) {
      this._raf = requestAnimationFrame(this.tick);
      const dt = Math.min((now - this.lastNow) / 1000, 0.1); this.lastNow = now;
      if (!this.ready) return;
      const vid = this.vid, W = this.W, H = this.H, Ls = CFG.layers, manual = this.manualT != null;

      // ── scroll durumu
      const { p: prog, range } = this.progress();
      const dprog = prog - this.lastP, dpx = dprog * range; this.lastP = prog;
      if (!manual) {
        if (!this.completed && vid.currentTime >= D - 0.1) this.completed = true;     // video bitti → sahne blurda bekler
        if (prog >= 0.995) this.leftEnd = true;                                       // banner'ı aşağıdan terk etti
        if ((this.completed || this.leftEnd) && prog < 0.03) this.restart();         // sayfa başına dönünce 1. üründen yeniden başla
        else if (!this.completed && (dpx > 1.5 || (CFG.upWalks && dpx < -1.5))) {
          this.V = Math.min(D, this.V + Math.abs(dprog) / Math.max(CFG.holdEnd, 0.2) * D * CFG.boost, vid.currentTime + CFG.backlog);
        }
      }
      const waiting = this.completed && prog >= 0.03;

      // ── tempo: ödenmiş süreye (V) doğru yumuşak kalkış, üstel duruş
      const gap = this.V - vid.currentTime;
      const allowed = !manual && !this.completed;
      const cap = allowed ? clamp(gap / Math.max(CFG.release, 0.05), 0, CFG.maxRate) : 0;
      if (allowed) this.rate = cap >= this.rate ? Math.min(cap, this.rate + dt / Math.max(CFG.attack, 0.02)) : cap;
      else this.rate += (0 - this.rate) * (1 - Math.exp(-dt / Math.max(CFG.release * 0.6, 0.05)));
      if (manual) { if (!vid.paused) vid.pause(); }
      else if (this.rate > 0.04 && vid.currentTime < D - 0.03) {
        vid.playbackRate = clamp(this.rate, 0.0625, 4);
        if (vid.paused) vid.play().catch(() => {});
      } else if (!vid.paused) vid.pause();

      // ── 60 fps akıcılık için video zamanını interpole et
      if (!manual && !vid.paused && !vid.seeking) {
        this.tv += dt * this.rate;
        const e = vid.currentTime - this.tv;
        this.tv += Math.abs(e) > 0.3 ? e : e * 0.08;
      } else this.tv += (vid.currentTime - this.tv) * 0.35;

      if (vid.currentTime !== this.lastDrawn) { this.draw(); this.lastDrawn = vid.currentTime; }

      // ── katmanlar: her biri kendi hızında, ön katmanlar gecikmeli durur
      const s = H / 1080, Pp = pos(this.tv) * s;
      let changed = this.dirty; this.dirty = false;
      for (const id of MOVERS) {
        const l = Ls[id], tgt = Pp * l.speed;
        const k = (l.lag > 0 && !this.snap) ? 1 - Math.exp(-dt / l.lag) : 1;
        const nc = this.cur[id] + (tgt - this.cur[id]) * k;
        if (Math.abs(nc - this.cur[id]) > 0.004) changed = true;
        this.cur[id] = nc;
      }
      this.snap = false;

      const hx = (CFG.heroX - 0.5) * W;
      const dxP = PRODUCTS.map(p => pos(p.t) * s * Ls.products.speed - this.cur.products);
      if (changed) {
        for (const id of STRIPS) this.strip[id].style.transform = `translate3d(${-(this.cur[id] % this.tile[id])}px,0,0)`;
        PRODUCTS.forEach((p, i) => {
          this.prods[i].style.transform = `translate3d(${hx + dxP[i]}px,0,0) translateX(-50%)`;
          const pr = 1 - Math.min(Math.abs(dxP[i]) / (W * 0.8), 1);
          this.titles[i].style.opacity = (pr * pr * (3 - 2 * pr)) * 0.95;
          this.titles[i].style.transform = `translate(calc(-50% + ${pos(p.t) * s * Ls.titles.speed - this.cur.titles}px),0)`;
        });
      }

      // ── yakın ürün, kartlar, odak
      let bi = 0, best = 1e9;
      dxP.forEach((d, i) => { if (Math.abs(d) < best) { best = Math.abs(d); bi = i; } });
      this.cards.forEach((c, i) => {
        const a = Math.abs(dxP[i]);
        let on = c.classList.contains('on') ? a < W * 0.2 : a < W * 0.12;
        if (waiting) on = false;
        c.classList.toggle('on', on);
      });

      // ── blur: odak modu, final çıkışı (son üründen sonra), bekleme (geri dönüşte) ve giriş
      let tb = 0;
      if (!manual) {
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

    // ───────── Layout paneli: sitenin adresinin sonuna ?tune=1 ekle ─────────
    initTune() {
      const root = document.createElement('div');
      root.className = 'tune';
      this.stage.appendChild(root);
      this.tuneRoot = root;
      const gf = document.createElement('div'), gh = document.createElement('div'), gc = document.createElement('div');
      gf.className = 'g gh'; gh.className = 'g gv'; gc.className = 'g gv';
      gf.style.background = '#ff4d4d'; gh.style.background = '#e0a800'; gc.style.background = '#2aa86b';
      this.stage.append(gf, gh, gc);
      this.updGuides = () => { gf.style.top = CFG.layers.chars.y * this.H + 'px'; gh.style.left = CFG.heroX * this.W + 'px'; gc.style.left = (this.W > 820 ? CFG.charX : 0.5) * this.W + 'px'; };

      root.addEventListener('input', (e) => {
        const t = e.target, d = t.dataset;
        if (d.time != null) {
          this.manualT = +t.value; this.vid.currentTime = this.manualT; this.tv = this.manualT; this.snap = true;
        } else if (d.g) {
          CFG[d.g] = +t.value; this.lastDrawn = -1;
          if (d.g === 'baseSpeed') buildPos();
          this.resize();
        } else if (d.l) {
          CFG.layers[d.l][d.f] = +t.value;
          this.resize();
        } else return;
        if (t.nextElementSibling) t.nextElementSibling.textContent = (+t.value).toFixed(2);
      });
      root.addEventListener('click', (e) => {
        const b = e.target.closest('button'), t = e.target;
        if (t.dataset.vis) { CFG.layers[t.dataset.vis].vis = t.checked; this.resize(); return; }
        if (!b) return;
        const a = b.dataset.act, id = b.dataset.l, o = CFG.order, i = o.indexOf(id);
        if (a === 'min') root.classList.toggle('min');
        else if (a === 'jump') { this.manualT = +b.dataset.v; this.vid.currentTime = this.manualT; this.tv = this.manualT; this.snap = true; this.renderTune(); }
        else if (a === 'live') { this.manualT = null; this.V = this.vid.currentTime; this.completed = false; this.lastP = this.progress().p; this.renderTune(); }
        else if (a === 'up') { CFG.upWalks = !CFG.upWalks; this.renderTune(); }
        else if (a === 'dbg') { this.dbg = !this.dbg; this.lastDrawn = -1; this.renderTune(); }
        else if (a === 'theme') { CFG.theme = CFG.theme === 'light' ? 'dark' : 'light'; this.resize(); this.renderTune(); }
        else if (a === 'front' && i < o.length - 1) { [o[i], o[i + 1]] = [o[i + 1], o[i]]; this.resize(); this.renderTune(); }
        else if (a === 'back' && i > 0) { [o[i], o[i - 1]] = [o[i - 1], o[i]]; this.resize(); this.renderTune(); }
        else if (a === 'reset') { Object.assign(CFG, JSON.parse(DEF)); buildPos(); this.resize(); this.renderTune(); }
        else if (a === 'copy') {
          const out = { cropRight: CFG.cropRight, keyLo: CFG.keyLo, keyHi: CFG.keyHi, spill: CFG.spill, lateFrom: CFG.lateFrom, lateLo: CFG.lateLo, lateHi: CFG.lateHi, lateSpill: CFG.lateSpill, theme: CFG.theme, slopeDeg: CFG.slopeDeg, charX: CFG.charX, cardX: CFG.cardX, cardY: CFG.cardY, baseSpeed: CFG.baseSpeed, heroX: CFG.heroX, holdEnd: CFG.holdEnd, upWalks: CFG.upWalks, boost: CFG.boost, attack: CFG.attack, release: CFG.release, backlog: CFG.backlog, maxRate: CFG.maxRate, order: CFG.order, layers: {} };
          CFG.order.forEach((k) => { const l = CFG.layers[k]; out.layers[k] = { speed: l.speed, y: l.y, size: l.size, opacity: l.opacity, tilt: l.tilt, lag: l.lag, vis: l.vis }; });
          const txt = JSON.stringify(out);
          (navigator.clipboard ? navigator.clipboard.writeText(txt) : Promise.reject()).catch(() => prompt('Kopyala:', txt));
          b.textContent = 'KOPYALANDI'; setTimeout(() => { b.textContent = 'DEĞERLERİ KOPYALA'; }, 1500);
        }
      });
      this.renderTune();
    }

    renderTune() {
      const sl = (attrs, name, a, b, st, v) => `<label>${name}<input type="range" ${attrs} min="${a}" max="${b}" step="${st}" value="${v}"><output>${(+v).toFixed(2)}</output></label>`;
      const GF = [['slopeDeg', 'eğim °', 0, 20, 0.1], ['charX', 'karakter x', 0.15, 0.6, 0.01], ['cardX', 'kart x', 0, 0.7, 0.01], ['cardY', 'kart y', 0.2, 0.85, 0.01], ['baseSpeed', 'dünya hızı', 150, 900, 10], ['heroX', 'ürün durağı', 0.55, 0.9, 0.01], ['holdEnd', 'bitiş noktası', 0.4, 0.95, 0.01], ['boost', 'scroll gücü', 0.5, 3, 0.05], ['attack', 'kalkış sn', 0.05, 1, 0.05], ['release', 'duruş sn', 0.2, 2, 0.05], ['backlog', 'maks süre sn', 1, 10, 0.5], ['maxRate', 'maks tempo', 1, 2, 0.05]];
      const GK = [['cropRight', 'sağ kırpma', 0, 0.1, 0.005], ['keyLo', 'eşik alt', 0.02, 0.4, 0.005], ['keyHi', 'eşik üst', 0.05, 0.6, 0.005], ['spill', 'yeşil sızıntı', 0, 1, 0.05], ['lateFrom', 'son klip sn', 16, 32, 0.5], ['lateLo', 'son: eşik alt', 0.02, 0.4, 0.005], ['lateHi', 'son: eşik üst', 0.05, 0.6, 0.005], ['lateSpill', 'son: sızıntı', 0, 1, 0.05]];
      const S = { speed: ['speed', 'hız ×', 0, 4, 0.05], y: ['y', 'dikey konum', 0, 1.2, 0.005], size: ['size', 'boyut', 0.05, 1.5, 0.005], opacity: ['opacity', 'opaklık', 0, 1, 0.05], tilt: ['tilt', 'eğim ×', 0, 1.2, 0.05], lag: ['lag', 'gecikme sn', 0, 0.6, 0.01] };
      const F = {
        strip: ['speed', 'y', 'size', 'opacity', 'tilt', 'lag'],
        products: ['speed', 'y', 'size', 'opacity', 'tilt', 'lag'],
        titles: ['speed', 'y', 'size', 'opacity'],
        chars: ['y', 'size', 'opacity', 'tilt']
      };
      const NAME = { products: { y: 'taban y', size: 'boy' }, chars: { y: 'ayak y', size: 'boyut' }, titles: { speed: 'paralaks' } };
      const layers = [...CFG.order].reverse().map((id) => {
        const l = CFG.layers[id];
        const miss = l.type === 'strip' && !this.imgs[id] ? '<i>görsel yok</i>' : '';
        const rows = F[l.type].map((f) => { const d = S[f]; return sl(`data-l="${id}" data-f="${f}"`, (NAME[l.type] && NAME[l.type][f]) || d[1], d[2], d[3], d[4], l[f]); }).join('');
        return `<div class="lc"><div class="lh"><input type="checkbox" data-vis="${id}" ${l.vis ? 'checked' : ''}><b>${l.label}</b>${miss}<button data-act="front" data-l="${id}">▲</button><button data-act="back" data-l="${id}">▼</button></div>${rows}</div>`;
      }).join('');
      this.tuneRoot.innerHTML = `
        <div class="th">LAYOUT PANELİ<button data-act="min">–</button></div>
        <div class="tb">
          <h4>ZAMAN (sahneyi scroll'suz gör)</h4>
          <input type="range" data-time min="0" max="${D}" step="0.05" value="${this.manualT == null ? this.tv : this.manualT}" style="width:100%">
          <div class="row">${PRODUCTS.map((p, i) => `<button data-act="jump" data-v="${p.t}">ÜRÜN ${i + 1}</button>`).join('')}<button data-act="live">SCROLL'A DÖN</button></div>
          <h4>GENEL</h4>
          ${GF.map(([k, n, a, b, st]) => sl(`data-g="${k}"`, n, a, b, st, CFG[k])).join('')}
          <div class="row"><button data-act="up">YUKARI SCROLL YÜRÜTSÜN: ${CFG.upWalks ? 'EVET' : 'HAYIR'}</button></div>
          <div class="row"><button data-act="theme">TEMA: ${CFG.theme === 'light' ? 'AÇIK' : 'KOYU'}</button></div>
          <h4>CHROMAKEY (karakter arka planı)</h4>
          ${GK.map(([k, n, a, b, st]) => sl(`data-g="${k}"`, n, a, b, st, CFG[k])).join('')}
          <div class="row"><button data-act="dbg">KEY KONTROL: ${this.dbg ? 'AÇIK' : 'KAPALI'}</button></div>
          <h4>KATMANLAR (üstteki = en önde)</h4>
          ${layers}
          <div class="row"><button data-act="copy">DEĞERLERİ KOPYALA</button><button data-act="reset">SIFIRLA</button></div>
        </div>`;
    }
  }

  customElements.define('nord-scroll', NordScroll);
})();

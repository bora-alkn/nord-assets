/* NORD VANGARD hero | Wix Studio Custom Element | tag name: nord-scroll */
/* UYARI: jsDelivr 20 MB üstü dosya sunmaz; kod/dosya güncellemesinde Release numarasını (@1.0 → @1.1) artırıp BASE'i değiştir. */
(() => {
  'use strict';
  if (customElements.get('nord-scroll')) return;

  const BASE = 'https://cdn.jsdelivr.net/gh/bora-alkn/nord-assets@1.1';

  const CFG = {
    video: { desktop: BASE + '/video/walk_1080.mp4', mobile: BASE + '/video/walk_720.mp4', duration: 32 },
    charScale: 0.5,          // karakter boyutu (1 = tam kadraj, 0.5 = yarı boyut)
    videoFeet: 0.94,         // videoda ayakların kadrajın üstünden konumu (alttan %6)
    feetLine: 0.80,          // ekranda ayak çizgisi (ekran yüksekliğinin üstünden)
    groundTop: 0.795,        // zemin şeridinin üst kenarı (feetLine'dan hafif yukarı)
    groundFill: '#0b0e10',   // zemin görselinin altını dolduran renk
    slopeDeg: 5.7,           // %10 eğim
    baseSpeed: 450,          // dünya hızı px/sn (1080p) → ayaklar kayıyorsa bunu ayarla
    speedKeys: [[0, 1], [8, 1], [10, 1.7], [16, 1.7], [18, 0.55], [24, 0.55], [27, 1], [32, 1]], // [sn, hız çarpanı] klip 1-4
    heroX: 0.74,             // ürünün "hero" durağı (ekran genişliği oranı)
    productH: 0.30,          // ürün yüksekliği (ekran yüksekliği oranı)
    holdEnd: 0.9,            // scroll'un son %10'u video bitişi için tampon
    lead: 0.5,               // scroll bırakıldıktan sonra videonun fazladan oynayacağı sn
    maxRate: 1.5,            // sert scroll'da yetişme hızı üst sınırı (1 = tam sabit tempo, yetişme yok)
    key: [0.12, 0.40],       // chromakey eşikleri (yeşil kalıyorsa ikinciyi düşür, kenar yiyorsa artır)
    layers: [
      { id: 'bg',     src: BASE + '/world/bg.webp',     f: 0.12 },
      { id: 'mid',    src: BASE + '/world/mid.webp',    f: 0.5 },
      { id: 'ground', src: BASE + '/world/ground.webp', f: 1 }
    ]
  };

  const PRODUCTS = [
    { id: 'whey',     name: 'ULTRA PURE WHEY',       sub: 'ISOLATE & CONCENTRATE',              img: BASE + '/world/urun_whey.webp',     t: 5,  href: '/whey',     buyHref: '' },
    { id: 'bcaa',     name: 'BCAA 4:1:1',            sub: 'BRANCHED CHAIN AMINO ACID COMPLEX',  img: BASE + '/world/urun_bcaa.webp',     t: 13, href: '/bcaa',     buyHref: '' },
    { id: 'creatine', name: 'CREATINE MONOHYDRATE',  sub: '100% PURE',                          img: BASE + '/world/urun_kreatin.webp',  t: 21, href: '/kreatin',  buyHref: '' },
    { id: 'eaa',      name: 'EAA ALL9',              sub: 'ESSENTIAL AMINO ACID',               img: BASE + '/world/urun_eaa.webp',      t: 28, href: '/eaa',      buyHref: '' }
  ];
  // "Sepete ekle" tıklanınca 'nord-cart' olayı gönderilir (Velo: $w('#nordScroll').on('nord-cart', e => e.detail.id)). buyHref doluysa o sayfaya da gider.

  const D = CFG.video.duration;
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
  :host{display:block;position:relative;width:100%;height:100%;overflow:hidden;background:#090c0f}
  *{box-sizing:border-box}
  .stage{position:absolute;inset:0;overflow:hidden;font-family:'Helvetica Neue',Helvetica,Arial,sans-serif;color:#eaf0f3}
  .bgw{position:absolute;inset:0;overflow:hidden}
  .layer{position:absolute;left:0;will-change:transform}
  .tilt{position:absolute;inset:0}
  .titles{position:absolute;inset:0;pointer-events:none}
  .title{position:absolute;left:50%;top:20%;white-space:nowrap;font-weight:800;letter-spacing:-.02em;line-height:.9;color:transparent;-webkit-text-stroke:1.5px rgba(234,240,243,.38);opacity:0;will-change:transform,opacity}
  .prod{position:absolute;left:50%;width:auto;pointer-events:none;will-change:transform}
  .shadow{position:absolute;left:50%;transform:translateX(-50%);background:radial-gradient(closest-side,rgba(0,0,0,.5),rgba(0,0,0,0));pointer-events:none}
  .cv{position:absolute;left:50%;top:0;height:100%;transform:translateX(-50%);pointer-events:none}
  .veil{position:absolute;inset:0;pointer-events:none;background:radial-gradient(ellipse at 50% 55%,rgba(0,0,0,0) 55%,rgba(0,0,0,.55) 100%)}
  .spot{position:absolute;right:9%;top:50%;height:64%;transform:translateY(-50%) scale(.9);opacity:0;transition:opacity .6s,transform .8s;pointer-events:none}
  .spot img{height:100%;width:auto;display:block}
  .cards{position:absolute;inset:0;pointer-events:none}
  .card{position:absolute;left:6%;top:50%;width:min(420px,38%);transform:translate(-24px,-50%);opacity:0;pointer-events:none;transition:opacity .45s,transform .6s}
  .card.on{opacity:1;transform:translate(0,-50%);pointer-events:auto}
  .idx{font-size:12px;letter-spacing:.32em;color:#9fb7c6;margin-bottom:14px}
  .cn{font-size:clamp(26px,3.2vw,48px);font-weight:700;letter-spacing:.04em;line-height:1.05}
  .cs{margin-top:12px;font-size:clamp(12px,1.1vw,15px);letter-spacing:.24em;color:#c3d0d8;line-height:1.6}
  .btns{display:flex;gap:12px;margin-top:26px;flex-wrap:wrap}
  button{font-family:inherit;font-size:12px;font-weight:600;letter-spacing:.22em;padding:15px 22px;cursor:pointer;border:1px solid #eaf0f3;transition:background .25s,color .25s}
  .b1{background:#eaf0f3;color:#0b0f12}
  .b1:hover{background:transparent;color:#eaf0f3}
  .b2{background:transparent;color:#eaf0f3}
  .b2:hover{background:#eaf0f3;color:#0b0f12}
  .bgw,.titles,.tilt,.shadow,.cv{transition:filter .6s,opacity .6s}
  .stage.focus .bgw,.stage.focus .titles,.stage.focus .tilt,.stage.focus .shadow{filter:blur(9px) brightness(.5)}
  .stage.focus .cv{opacity:.12;filter:blur(9px)}
  .stage.focus .spot{opacity:1;transform:translateY(-50%) scale(1)}
  .loader{position:absolute;inset:0;z-index:9;display:flex;align-items:center;justify-content:center;background:#090c0f;letter-spacing:.5em;font-size:13px;color:#9fb7c6;transition:opacity .8s}
  .loader.hide{opacity:0;pointer-events:none}
  video{position:absolute;width:1px;height:1px;opacity:0;pointer-events:none}
  .tune{position:absolute;right:12px;bottom:12px;z-index:20;width:250px;padding:12px;background:rgba(0,0,0,.78);font-size:11px;letter-spacing:.06em}
  .tune label{display:grid;grid-template-columns:78px 1fr 38px;gap:6px;align-items:center;margin-bottom:6px}
  .tune button{width:100%;margin-top:6px;padding:10px;font-size:11px;background:#eaf0f3;color:#0b0f12}
  .g{position:absolute;z-index:15;pointer-events:none}
  .gh{left:0;right:0;height:1px}
  .gv{top:0;bottom:0;width:1px}
  @media (max-width:820px){
    .card{left:6%;right:6%;width:auto;top:4%;transform:translate(0,-18px)}
    .card.on{transform:none}
    .btns{margin-top:16px}
    .spot{right:50%;height:48%;transform:translate(50%,-50%) scale(.9)}
    .stage.focus .spot{transform:translate(50%,-50%) scale(1)}
    .title{top:34%}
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
      r.innerHTML = `<style>${CSS}</style>
      <div class="stage">
        <div class="bgw"><div class="layer" data-l="bg"></div></div>
        <div class="titles">${P.map(p => `<div class="title">${p.name}</div>`).join('')}</div>
        <div class="tilt">
          <div class="layer" data-l="mid"></div>
          <div class="layer" data-l="ground"></div>
          ${P.map(p => `<img class="prod" alt="" src="${p.img}">`).join('')}
        </div>
        <div class="shadow"></div>
        <canvas class="cv"></canvas>
        <div class="veil"></div>
        <div class="spot"><img alt=""></div>
        <div class="cards">${P.map((p, i) => `
          <div class="card"><div class="idx">0${i + 1} / 0${P.length}</div><div class="cn">${p.name}</div><div class="cs">${p.sub}</div>
          <div class="btns"><button class="b1" data-a="buy" data-i="${i}">SEPETE EKLE</button><button class="b2" data-a="view" data-i="${i}">ÜRÜNÜ İNCELE</button></div></div>`).join('')}
        </div>
        <div class="loader">NORD VANGARD</div>
      </div>`;

      const q = (s) => r.querySelector(s), qa = (s) => [...r.querySelectorAll(s)];
      this.stage = q('.stage'); this.tilt = q('.tilt'); this.shadow = q('.shadow'); this.cv = q('.cv');
      this.loader = q('.loader'); this.spotImg = q('.spot img');
      this.titles = qa('.title'); this.prods = qa('.prod'); this.cards = qa('.card');
      this.layers = CFG.layers.map(l => ({ ...l, el: q(`[data-l="${l.id}"]`), tile: 1, img: null }));

      r.addEventListener('click', (e) => {
        const b = e.target.closest && e.target.closest('button');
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
      this.V = 0; this.tv = 0; this.lastP = 0; this.focusT = 0; this.activeUntil = 0;
      this.lastDrawn = -1; this.lastPp = -1; this.nearest = -1; this.done = false; this.ready = false; this.sec = null;

      this.setupVideo(r);
      this.setupGL();
      if (/[?&]tune/.test(location.search)) this.initTune();

      const loadImg = (src) => new Promise(res => { const i = new Image(); i.onload = () => res(i); i.onerror = () => res(null); i.src = src; });
      const imgsReady = Promise.all(CFG.layers.map(l => loadImg(l.src))).then(arr => { arr.forEach((im, k) => { this.layers[k].img = im; }); });
      const vidReady = new Promise(res => { this.vid.addEventListener('canplay', res, { once: true }); this.vid.addEventListener('error', res, { once: true }); });
      const timeout = new Promise(res => setTimeout(res, 12000));
      Promise.race([Promise.all([imgsReady, vidReady]), timeout]).then(() => {
        this.resize();
        const p0 = this.progress().p;
        this.V = Math.min(D, p0 / CFG.holdEnd * D);
        try { this.vid.currentTime = this.V; } catch (e) {}
        this.tv = this.V; this.lastP = p0;
        this.ready = true;
        this.loader.classList.add('hide');
      });
    }

    // Canlı ayar paneli: sitenin adresinin sonuna ?tune=1 ekle
    initTune() {
      const defs = [['charScale', 0.2, 1, 0.01], ['feetLine', 0.5, 0.95, 0.005], ['groundTop', 0.5, 0.95, 0.005], ['productH', 0.1, 0.7, 0.01], ['heroX', 0.55, 0.9, 0.01], ['baseSpeed', 150, 900, 10], ['slopeDeg', 0, 12, 0.1]];
      const box = document.createElement('div');
      box.className = 'tune';
      box.innerHTML = defs.map(([k, a, b, st]) => `<label>${k}<input type="range" data-k="${k}" min="${a}" max="${b}" step="${st}" value="${CFG[k]}"><output>${CFG[k]}</output></label>`).join('') + '<button data-copy>DEĞERLERİ KOPYALA</button>';
      const gf = document.createElement('div'), gg = document.createElement('div'), gh = document.createElement('div');
      gf.className = 'g gh'; gg.className = 'g gh'; gh.className = 'g gv';
      gf.style.background = '#ff4d4d'; gg.style.background = '#35e0e0'; gh.style.background = '#ffd84d';
      this.stage.append(gf, gg, gh, box);
      const upd = () => { gf.style.top = CFG.feetLine * this.H + 'px'; gg.style.top = CFG.groundTop * this.H + 'px'; gh.style.left = CFG.heroX * this.W + 'px'; };
      this.updGuides = upd;
      box.addEventListener('input', (e) => {
        const k = e.target.dataset.k;
        if (!k) return;
        CFG[k] = +e.target.value;
        e.target.nextElementSibling.textContent = e.target.value;
        if (k === 'baseSpeed') buildPos();
        this.resize(); upd();
      });
      box.addEventListener('click', (e) => {
        if (!e.target.dataset.copy) return;
        const o = {}; defs.forEach(d => { o[d[0]] = CFG[d[0]]; });
        const txt = JSON.stringify(o, null, 1);
        (navigator.clipboard ? navigator.clipboard.writeText(txt) : Promise.reject()).catch(() => prompt('Kopyala:', txt));
        e.target.textContent = 'KOPYALANDI';
        setTimeout(() => { e.target.textContent = 'DEĞERLERİ KOPYALA'; }, 1500);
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
        'precision mediump float;varying vec2 v;uniform sampler2D t;uniform vec2 k;' +
        'void main(){vec4 c=texture2D(t,v);float m=max(c.r,c.b);float g=c.g-m;' +
        'float a=1.-smoothstep(k.x,k.y,g);c.g=min(c.g,m);gl_FragColor=vec4(c.rgb*a,a);}'));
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
      gl.uniform2f(gl.getUniformLocation(prog, 'k'), CFG.key[0], CFG.key[1]);
      this.gl = gl;
    }

    draw() {
      const gl = this.gl, v = this.vid;
      if (!gl || v.readyState < 2 || !v.videoWidth) return;
      try {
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

    resize() {
      const W = this.W = this.clientWidth || innerWidth, H = this.H = this.clientHeight || innerHeight;
      this.tilt.style.transformOrigin = `50% ${CFG.feetLine * 100}%`;
      this.tilt.style.transform = `rotate(${-CFG.slopeDeg}deg)`;
      const ch = CFG.charScale * H;
      Object.assign(this.cv.style, { height: ch + 'px', top: (CFG.feetLine * H - CFG.videoFeet * ch) + 'px' });
      for (const L of this.layers) {
        let top = 0, h = H, sizeH = H, bg;
        if (L.id === 'mid') h = H * 1.4;
        if (L.id === 'ground') { top = CFG.groundTop * H; sizeH = (1 - CFG.groundTop) * H; h = sizeH + H * 0.45; }
        const nw = L.img ? L.img.naturalWidth : 1200, nh = L.img ? L.img.naturalHeight : 600;
        L.tile = nw * (sizeH / nh);
        const img = L.img ? `url(${L.src}) 0 0 / auto ${sizeH}px repeat-x` : '';
        if (L.id === 'ground') bg = [img, `linear-gradient(${CFG.groundFill},${CFG.groundFill}) 0 ${sizeH - 2}px / 100% 100% no-repeat`].filter(Boolean).join(',');
        else if (L.id === 'bg') bg = img || 'linear-gradient(#1a2733,#0b0e10)';
        else bg = img;
        const e = L.el.style;
        e.top = top + 'px'; e.height = h + 'px'; e.width = (W + L.tile * 3) + 'px'; e.background = bg;
      }
      const ph = CFG.productH * H, bottomY = CFG.groundTop * H + 0.012 * H;
      this.prods.forEach(p => { p.style.height = ph + 'px'; p.style.top = (bottomY - ph) + 'px'; });
      this.titles.forEach((t, i) => { t.style.fontSize = Math.min(W * 0.14, W * 0.96 / (PRODUCTS[i].name.length * 0.64)) + 'px'; });
      const sw = 0.5 * ch, sh = 0.045 * ch;
      Object.assign(this.shadow.style, { width: sw + 'px', height: sh + 'px', top: (CFG.feetLine * H - sh * 0.5) + 'px' });
      this.lastPp = -1;
      if (this.updGuides) this.updGuides();
    }

    tick(now) {
      this._raf = requestAnimationFrame(this.tick);
      const dt = Math.min((now - this.lastNow) / 1000, 0.1); this.lastNow = now;
      if (!this.ready) return;
      const vid = this.vid, W = this.W;

      // scroll durumu
      const { p: prog, range } = this.progress();
      const dprog = prog - this.lastP, dpx = dprog * range; this.lastP = prog;
      if (dpx > 1.5) { this.focusT = 0; this.activeUntil = now + 220; this.V = Math.min(D, this.V + dprog / CFG.holdEnd * D); }
      else if (dpx < -1.5) this.focusT = 1;
      if (prog < 0.005 || prog >= 0.995) this.focusT = 0;

      // video: aşağı scroll = sabit hızda oynat, durunca/yukarı scroll = dur
      const target = Math.min(this.V + CFG.lead, D - 0.03), gap = target - vid.currentTime;
      const want = now < this.activeUntil && this.focusT === 0 && gap > 0 && prog < 0.995;
      if (want) {
        vid.playbackRate = clamp(1 + (gap - 1.5) * 0.1, 1, CFG.maxRate);
        if (vid.paused) vid.play().catch(() => {});
      } else if (!vid.paused) vid.pause();
      if (prog >= 0.995) { if (!this.done) { this.done = true; vid.pause(); try { vid.currentTime = D - 0.04; } catch (e) {} } }
      else if (prog < 0.98) this.done = false;

      // 60 fps akıcılık için video zamanını interpole et
      if (!vid.paused && !vid.seeking) {
        this.tv += dt * vid.playbackRate;
        const e = vid.currentTime - this.tv;
        this.tv += Math.abs(e) > 0.3 ? e : e * 0.08;
      } else this.tv += (vid.currentTime - this.tv) * 0.35;

      if (vid.currentTime !== this.lastDrawn) { this.draw(); this.lastDrawn = vid.currentTime; }

      const s = this.H / 1080, Pp = pos(this.tv) * s;
      if (Math.abs(Pp - this.lastPp) > 0.01) {
        this.lastPp = Pp;
        for (const L of this.layers) L.el.style.transform = `translate3d(${-((Pp * L.f) % L.tile)}px,0,0)`;
        const hx = (CFG.heroX - 0.5) * W;
        let best = 1e9, bi = 0;
        PRODUCTS.forEach((p, i) => {
          const dxh = pos(p.t) * s - Pp, a = Math.abs(dxh);
          this.prods[i].style.transform = `translate3d(${hx + dxh}px,0,0) translateX(-50%)`;
          const pr = 1 - Math.min(a / (W * 0.8), 1);
          this.titles[i].style.opacity = (pr * pr * (3 - 2 * pr)) * 0.95;
          this.titles[i].style.transform = `translate(calc(-50% + ${dxh * 0.3}px),0)`;
          if (a < best) { best = a; bi = i; }
          this._a = this._a || []; this._a[i] = a;
        });
        this.nearestIdx = bi;
      }

      // kartlar + odak modu
      const bi = this.nearestIdx || 0;
      this.stage.classList.toggle('focus', this.focusT === 1);
      this.cards.forEach((c, i) => {
        const a = (this._a && this._a[i]) || 1e9;
        let on = c.classList.contains('on') ? a < W * 0.2 : a < W * 0.12;
        if (this.focusT === 1) on = i === bi;
        c.classList.toggle('on', on);
      });
      if (this.nearest !== bi) { this.nearest = bi; this.spotImg.src = PRODUCTS[bi].img; }
    }
  }

  customElements.define('nord-scroll', NordScroll);
})();

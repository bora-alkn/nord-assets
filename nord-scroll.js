/* NORD VANGARD hero | Wix Studio Custom Element | tag name: nord-scroll */
/* UYARI: jsDelivr 20 MB üstü dosya sunmaz; her güncellemede yeni Release aç ve Wix'teki URL'de sürümü değiştir. */
(() => {
  'use strict';
  if (customElements.get('nord-scroll')) return;

  // Görseller ve video, bu dosyanın yüklendiği sürümle (örn. @2.8) aynı adresten okunur; elle sürüm yazmana gerek kalmaz.
  const BASE = (() => {
    try {
      const sc = document.currentScript || [...document.scripts].reverse().find(x => /nord-scroll\.js/.test(x.src));
      if (sc && sc.src) return sc.src.replace(/\/nord-scroll\.js.*$/, '');
    } catch (e) {}
    return 'https://cdn.jsdelivr.net/gh/bora-alkn/nord-assets@2.8';
  })();

  // ───────── AYARLAR (?tune=1 paneli bu değerleri canlı değiştirir, DEĞERLERİ KOPYALA ile alırsın) ─────────
  const CFG = {
    video: { desktop: BASE + '/video/walk_1080.mp4', mobile: BASE + '/video/walk_720.mp4', duration: 32 },
    theme: 'light',          // 'light' | 'dark'
    videoFeet: 0.94,         // videoda ayakların kadrajın üstünden konumu (alttan %6)
    slopeDeg: 16.3,          // yokuş eğimi (derece)
    charX: 0.19,             // karakterlerin yatay konumu (ekran genişliği oranı, 0.5 = tam orta)

    // ── Kart Görseli, Zamanlama, Blur & Oval Buton Ayarları ──
    cardX: 0.42,             // kartın sol kenarı (ekran genişliği oranı, 0.0 - 0.7)
    cardY: 0.44,             // kartın dikey ortası (ekran yüksekliği oranı, 0.1 - 0.9)
    cardWidth: 620,          // masaüstünde kart görseli genişliği (px)
    cardInDist: 0.08,        // ürün durağa ne kadar yaklaşınca kart belirsin (ekran genişliği oranı)
    cardOutDist: 0.5,        // ürün duraktan ne kadar uzaklaşınca kart kaybolsun (ekran genişliği oranı)
    cardFadeSec: 0.95,       // kart belirme / kaybolma geçiş süresi (sn)
    cardBlurPx: 30,          // kart belirirken/kaybolurken uygulanacak başlangıç/bitiş blur şiddeti (px)
    cardShiftPx: 80,         // kart belirirken/kaybolurken dikey/yatay kayma mesafesi (px)
    btnGapTop: 26,           // kart görseli ile altındaki butonlar arasındaki boşluk (px)
    btnRadius: 32,           // buton köşe ovalliği (px)

    baseSpeed: 440,          // dünya hızı px/sn (1080p) → ayaklar kayıyorsa ayarla
    speedKeys: [[0, 1], [8, 1], [10, 1.7], [16, 1.7], [18, 0.55], [24, 0.55], [27, 1], [32, 1]], // [sn, hız çarpanı] klip 1-4
    heroX: 0.72,             // ürünün durağı (ekran genişliği oranı)
    holdEnd: 0.7,            // video bu scroll noktasında biter; kalan %30 videonun yetişmesi için tampon
    upWalks: false,          // true: yukarı scroll da yürütür. false: yukarı scroll hiçbir şey yapmaz
    boost: 1,                // scroll başına yürüyüş gücü (section kısaldıkça etkisi artar)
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
      titles:   { type: 'titles',   label: 'Dev ürün başlığı',                                        speed: 0.35, y: 0.105, size: 1,     opacity: 0,   tilt: 0,          vis: true },
      fog:      { type: 'strip',    label: 'Sis',                   src: BASE + '/world/fog.webp',    speed: 1,    y: 0.215, size: 0.195, opacity: 1,   tilt: 1, lag: 0,    vis: true },
      ground:   { type: 'strip',    label: 'Çimen zemin',           src: BASE + '/world/ground.webp', speed: 0.4,  y: 0.29,  size: 0.205, opacity: 1,   tilt: 1, lag: 0,    vis: true },
      products: { type: 'products', label: 'Ürün mockup',                                             speed: 0.55, y: 0.515, size: 0.39,  opacity: 1,   tilt: 1, lag: 0.02, vis: true },
      chars:    { type: 'chars',    label: 'Karakterler',                                                          y: 0.445, size: 0.46,  opacity: 1,   tilt: 0.85,       vis: true },
      front:    { type: 'strip',    label: 'Çakıl + çimen (en ön)', src: BASE + '/world/front.webp',  speed: 0.65, y: 0.30,  size: 0.26,  opacity: 1,   tilt: 1, lag: 0.01, vis: true }
    }
  };
  const DEF = JSON.stringify(CFG);

  // Ürünler, dev motivasyon başlıkları (motto) ve /world/ klasöründeki kart görselleri
  const PRODUCTS = [
    { id: 'whey',     name: 'ULTRA PURE WHEY',      motto: 'GÜÇLEN',  img: BASE + '/world/urun_whey.webp',    cardImg: BASE + '/world/whey_kart.webp', t: 5,  href: '/whey',    buyHref: '' },
    { id: 'bcaa',     name: 'BCAA 4:1:1',           motto: 'KORU',    img: BASE + '/world/urun_bcaa.webp',    cardImg: BASE + '/world/bcaa_kart.webp', t: 13, href: '/bcaa',    buyHref: '' },
    { id: 'creatine', name: 'CREATINE MONOHYDRATE', motto: 'ZORLA',   img: BASE + '/world/urun_kreatin.webp', cardImg: BASE + '/world/krea_kart.webp', t: 21, href: '/kreatin', buyHref: '' },
    { id: 'eaa',      name: 'EAA ALL9',             motto: 'YENİLEN', img: BASE + '/world/urun_eaa.webp',     cardImg: BASE + '/world/eaa_kart.webp',  t: 28, href: '/eaa',     buyHref: '' }
  ];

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
  @import url('https://fonts.googleapis.com/css2?family=Cinzel:wght@800;900&display=swap');
  :host{display:block;position:relative;z-index:0;width:100%;height:100%;overflow:hidden;background:transparent}
  *{box-sizing:border-box}
  .stage{--bg:transparent;--fg:#10161b;--acc:#58707f;--sub:#33414b;--stroke:rgba(16,22,27,.26);--b1:#10161b;--b1t:#fff;--veil:none;
    --card-fade:.95s;--card-blur:30

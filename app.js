/* Komşu Devletler Yarışması - 5. Sınıf Sosyal Bilgiler (SB.5.2.4) */
(function () {
'use strict';

/* ======================= VERİ ======================= */
const NEIGHBORS = [
  { id:'GRC', dirLoc:'batısında / kuzeybatısında', name:'Yunanistan', capital:'Atina', dir:'Batı / Kuzeybatı', dirArrow:'↖️', km:203,
    gates:['İpsala','Pazarkule','Uzunköprü (demir yolu)'], gatesShort:'İpsala, Pazarkule, Uzunköprü',
    lang:'Yunanca', money:'Avro (€)', color:'#7fb3f5',
    capXY:[47.6,252], capLabel:[56,266], label:[62,300],
    facts:['Türkiye\'nin batısında yer alır; Ege Denizi\'ndeki birçok ada Yunanistan\'a aittir.','Sınırımızın büyük bölümünü Meriç Nehri oluşturur.','Uzunköprü Sınır Kapısı demir yolu bağlantılıdır.'],
    fun:'Antik Olimpiyat Oyunları ilk kez Yunanistan\'da düzenlenmiştir. Bugünkü olimpiyatların ilki de 1896\'da Atina\'da yapılmıştır!' },
  { id:'BGR', dirLoc:'kuzeybatısında', name:'Bulgaristan', capital:'Sofya', dir:'Kuzeybatı', dirArrow:'↖️', km:269,
    gates:['Kapıkule','Hamzabeyli','Dereköy'], gatesShort:'Kapıkule, Hamzabeyli, Dereköy',
    lang:'Bulgarca', money:'Avro (€)', color:'#8fd18f',
    capXY:[34.1,51.2], capLabel:[12,66], label:[100,26],
    facts:['Türkiye\'nin kuzeybatısında, Trakya\'da yer alır.','Kapıkule, Türkiye\'nin Avrupa\'ya açılan en işlek kara sınır kapılarından biridir.','Bulgaristan 1 Ocak 2026\'da para birimi olarak avroya geçmiştir; eski para birimi "leva" idi.'],
    fun:'Bulgaristan\'daki Madara Süvarisi, kayaya oyulmuş dev bir atlı kabartmasıdır ve UNESCO Dünya Mirası Listesi\'ndedir.' },
  { id:'GEO', dirLoc:'kuzeydoğusunda', name:'Gürcistan', capital:'Tiflis', dir:'Kuzeydoğu', dirArrow:'↗️', km:276,
    gates:['Sarp','Türkgözü','Aktaş','Muratlı','Canbaz (demir yolu)'], gatesShort:'Sarp, Türkgözü, Aktaş, Muratlı, Canbaz',
    lang:'Gürcüce', money:'Lari', color:'#ffd166',
    capXY:[750.9,93.1], capLabel:[724,84], label:[700,52],
    facts:['Türkiye\'nin kuzeydoğusunda, Karadeniz kıyısında yer alır.','Sarp Sınır Kapısı (Artvin), Doğu Karadeniz\'in en işlek kapılarındandır.','Bakü-Tiflis-Kars demir yolu, Canbaz Sınır Kapısı\'ndan geçer.'],
    fun:'Karadeniz kıyısındaki Sarp köyü, sınır çizgisiyle ikiye ayrılır: bir yarısı Türkiye\'de, diğer yarısı Gürcistan\'dadır!' },
  { id:'ARM', dirLoc:'doğusunda', name:'Ermenistan', capital:'Erivan', dir:'Doğu', dirArrow:'➡️', km:328,
    gates:['Akyaka (Doğu Kapı)','Alican'], gatesShort:'Akyaka, Alican (kapalı)',
    lang:'Ermenice', money:'Dram', color:'#ff9f80',
    capXY:[740.5,158.1], capLabel:[748,172], label:[800,92], leader:[[757,135],[792,98]],
    facts:['Türkiye\'nin doğusunda yer alır.','Akyaka ve Alican sınır kapıları uzun süredir kapalıdır.','Ülkenin en büyük gölü Sevan Gölü\'dür.'],
    fun:'Ermenistan\'ın sınır kapıları siyasi nedenlerle kapalıdır. Sınır kapılarının açık ya da kapalı olması ülkeler arasındaki ilişkilere göre değişebilir.' },
  { id:'AZE', dirLoc:'doğusunda', name:'Azerbaycan', short:'Azerbaycan', capital:'Bakü', dir:'Doğu', dirArrow:'➡️', km:18,
    gates:['Dilucu (Iğdır)'], gatesShort:'Dilucu',
    lang:'Azerbaycan Türkçesi', money:'Manat', color:'#c79bea',
    capXY:[918.9,148.7], capLabel:[922,168], label:[838,140],
    naxLabel:[772,226], naxLeader:[[771,205],[772,219]], naxXY:[771,196],
    facts:['Azerbaycan ile kara sınırımız, Azerbaycan\'a bağlı Nahçıvan Özerk Cumhuriyeti üzerindendir.','18 km ile en kısa kara sınırımız Azerbaycan (Nahçıvan) iledir.','Tek sınır kapımız Iğdır\'daki Dilucu Sınır Kapısı\'dır; buradan Hasret Köprüsü ile geçilir.'],
    fun:'Azerbaycan\'a "Odlar Yurdu" denir. Başkenti Bakü, Hazar Denizi kıyısındadır ve Azerbaycan Türkçesi ile Türkçe birbirine çok benzer!' },
  { id:'IRN', dirLoc:'doğusunda', name:'İran', capital:'Tahran', dir:'Doğu', dirArrow:'➡️', km:560,
    gates:['Gürbulak','Kapıköy (demir yolu)','Esendere'], gatesShort:'Gürbulak, Kapıköy, Esendere',
    lang:'Farsça', money:'İran riyali', color:'#6fd3c7',
    capXY:[969.6,349.7], capLabel:[944,368], label:[880,380],
    facts:['Türkiye\'nin doğusunda yer alır.','560 km ile Suriye\'den sonra en uzun kara sınırlarımızdan biridir.','En eski kara sınırımızdır; büyük ölçüde 1639 Kasr-ı Şirin Antlaşması ile çizilmiştir.'],
    fun:'Ağrı\'daki Gürbulak Sınır Kapısı, İran üzerinden Asya\'ya uzanan transit ticarette çok önemlidir.' },
  { id:'IRQ', dirLoc:'güneydoğusunda', name:'Irak', capital:'Bağdat', dir:'Güneydoğu', dirArrow:'↘️', km:384,
    gates:['Habur','Üzümlü','Derecik'], gatesShort:'Habur, Üzümlü, Derecik',
    lang:'Arapça ve Kürtçe', money:'Irak dinarı', color:'#c9b29b',
    capXY:[735.5,450.8], capLabel:[744,455], label:[690,395],
    facts:['Türkiye\'nin güneydoğusunda yer alır.','Şırnak\'taki Habur Sınır Kapısı, Orta Doğu ticaretinin ana kapılarındandır.','Irak\'ın içinden Dicle ve Fırat nehirleri geçer; bu nehirler Türkiye\'den doğar.'],
    fun:'Dicle ve Fırat nehirleri ülkemizden doğup Irak topraklarından geçerek Basra Körfezi\'ne dökülür. Bu yüzden iki ülke arasında su konusu önemlidir.' },
  { id:'SYR', dirLoc:'güneyinde', name:'Suriye', capital:'Şam', dir:'Güney', dirArrow:'⬇️', km:911,
    gates:['Cilvegözü','Öncüpınar','Yayladağı','Akçakale','Nusaybin','Karkamış'], gatesShort:'Cilvegözü, Öncüpınar, Yayladağı, Akçakale, Nusaybin',
    lang:'Arapça', money:'Suriye lirası', color:'#f3e37c',
    capXY:[465.9,442.4], capLabel:[474,447], label:[555,400],
    facts:['Türkiye\'nin güneyinde yer alır.','911 km ile en uzun kara sınırımız Suriye iledir.','En çok sınır kapımızın bulunduğu komşumuzdur.'],
    fun:'Şam, dünyanın kesintisiz yerleşim görmüş en eski şehirlerinden biri olarak kabul edilir. Suriye sınırımız, 1939\'da Hatay\'ın ana vatana katılmasıyla son şeklini almıştır.' }
];
const BY_ID = Object.fromEntries(NEIGHBORS.map(n => [n.id, n]));
// Saat yönünde sınır turu
const TOUR_ORDER = ['BGR','GEO','ARM','AZE','IRN','IRQ','SYR','GRC'];

const GATES = [
  { name:'Kapıkule', xy:[135.3,92.9], label:[143,90], anchor:'start', c:'BGR' },
  { name:'İpsala', xy:[136,126.9], label:[128,132], anchor:'end', c:'GRC' },
  { name:'Sarp', xy:[641.7,101.4], label:[636,96], anchor:'end', c:'GEO' },
  { name:'Dilucu', xy:[750,180.6], label:[757,176], anchor:'start', c:'AZE', small:true },
  { name:'Gürbulak', xy:[736,190.8], label:[730,199], anchor:'end', c:'IRN', small:true },
  { name:'Habur', xy:[674,287.1], label:[681,293], anchor:'start', c:'IRQ' },
  { name:'Cilvegözü', xy:[478.3,326.3], label:[472,337], anchor:'end', c:'SYR' }
];

const OTHER = { RUS:'Rusya', CYP:'Kıbrıs', ROU:'Romanya' };

/* ======================= BAYRAKLAR (SVG) ======================= */
function star(cx, cy, r, fill, rot) {
  const pts = [];
  for (let i = 0; i < 10; i++) {
    const rr = i % 2 === 0 ? r : r * 0.382;
    const a = -Math.PI / 2 + i * Math.PI / 5;
    pts.push((cx + rr * Math.cos(a)).toFixed(2) + ',' + (cy + rr * Math.sin(a)).toFixed(2));
  }
  return '<polygon points="' + pts.join(' ') + '" fill="' + fill + '"' + (rot ? ' transform="rotate(' + rot + ' ' + cx + ' ' + cy + ')"' : '') + '/>';
}
function crescent(cx, cy, r, fill, bg) {
  return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + fill + '"/><circle cx="' + (cx + r * 0.38) + '" cy="' + cy + '" r="' + (r * 0.8) + '" fill="' + bg + '"/>';
}
const FLAGS = {
  TUR: () => '<rect width="90" height="60" fill="#e30a17"/>' + crescent(33, 30, 15, '#fff', '#e30a17') + star(52, 30, 6.5, '#fff', 18),
  GRC: () => { let s = '<rect width="90" height="60" fill="#fff"/>'; for (let i = 0; i < 9; i += 2) s += '<rect y="' + (i * 60 / 9) + '" width="90" height="' + (60 / 9) + '" fill="#0d5eaf"/>'; s += '<rect width="33.3" height="' + (60 * 5 / 9) + '" fill="#0d5eaf"/><rect x="13.3" width="6.7" height="' + (60 * 5 / 9) + '" fill="#fff"/><rect y="13.3" width="33.3" height="6.7" fill="#fff"/>'; return s; },
  BGR: () => '<rect width="90" height="20" fill="#fff"/><rect y="20" width="90" height="20" fill="#00966e"/><rect y="40" width="90" height="20" fill="#d62612"/>',
  GEO: () => { let s = '<rect width="90" height="60" fill="#fff"/><rect x="38" width="14" height="60" fill="#ff0000"/><rect y="23" width="90" height="14" fill="#ff0000"/>';
    [[19, 11.5], [71, 11.5], [19, 48.5], [71, 48.5]].forEach(([x, y]) => { s += '<rect x="' + (x - 1.6) + '" y="' + (y - 6) + '" width="3.2" height="12" fill="#ff0000"/><rect x="' + (x - 5) + '" y="' + (y - 1.6) + '" width="10" height="3.2" fill="#ff0000"/>'; }); return s; },
  ARM: () => '<rect width="90" height="20" fill="#d90012"/><rect y="20" width="90" height="20" fill="#0033a0"/><rect y="40" width="90" height="20" fill="#f2a800"/>',
  AZE: () => '<rect width="90" height="20" fill="#00b5e2"/><rect y="20" width="90" height="20" fill="#ef3340"/><rect y="40" width="90" height="20" fill="#509e2f"/>' + crescent(42, 30, 8, '#fff', '#ef3340') + star(52, 30, 3.8, '#fff', 18),
  IRN: () => '<rect width="90" height="20" fill="#239f40"/><rect y="20" width="90" height="20" fill="#fff"/><rect y="40" width="90" height="20" fill="#da0000"/><circle cx="45" cy="30" r="5" fill="none" stroke="#da0000" stroke-width="1.6"/>',
  IRQ: () => '<rect width="90" height="20" fill="#ce1126"/><rect y="20" width="90" height="20" fill="#fff"/><rect y="40" width="90" height="20" fill="#000"/><text x="45" y="35" font-size="11" font-weight="700" fill="#007a3d" text-anchor="middle" font-family="Nunito, sans-serif">الله أكبر</text>',
  SYR: () => '<rect width="90" height="20" fill="#007a3d"/><rect y="20" width="90" height="20" fill="#fff"/><rect y="40" width="90" height="20" fill="#000"/>' + star(27, 30, 5.5, '#ce1126') + star(45, 30, 5.5, '#ce1126') + star(63, 30, 5.5, '#ce1126')
};
function flagSVG(id) { return '<svg viewBox="0 0 90 60" preserveAspectRatio="none" role="img" aria-label="bayrak">' + (FLAGS[id] ? FLAGS[id]() : '') + '</svg>'; }

/* ======================= YARDIMCILAR ======================= */
const $ = (s, r) => (r || document).querySelector(s);
const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
const SVGNS = 'http://www.w3.org/2000/svg';
function esc(s) { return String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])); }
function shuffle(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
function store(key, val) { try { if (val === undefined) { const v = localStorage.getItem(key); return v ? JSON.parse(v) : null; } localStorage.setItem(key, JSON.stringify(val)); } catch (e) { return null; } }
const lower = s => s.toLocaleLowerCase('tr-TR');

/* ======================= SES (Web Audio) ======================= */
const Sound = {
  on: store('kd_sound') !== false, ctx: null,
  init() { if (!this.ctx) { try { this.ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { this.ctx = null; } } if (this.ctx && this.ctx.state === 'suspended') this.ctx.resume(); },
  tone(freq, start, dur, type, vol) {
    if (!this.on || !this.ctx) return;
    const t = this.ctx.currentTime + start; const o = this.ctx.createOscillator(); const g = this.ctx.createGain();
    o.type = type || 'sine'; o.frequency.setValueAtTime(freq, t);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol || 0.18, t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g).connect(this.ctx.destination); o.start(t); o.stop(t + dur + 0.05);
  },
  click() { this.tone(660, 0, 0.08, 'triangle', 0.08); },
  pop() { this.tone(520, 0, 0.1, 'sine', 0.12); this.tone(780, 0.06, 0.12, 'sine', 0.1); },
  correct() { [523, 659, 784, 1047].forEach((f, i) => this.tone(f, i * 0.08, 0.22, 'triangle', 0.16)); },
  wrong() { this.tone(220, 0, 0.25, 'sawtooth', 0.1); this.tone(165, 0.18, 0.35, 'sawtooth', 0.1); },
  tick() { this.tone(1200, 0, 0.04, 'square', 0.04); },
  fanfare() { const seq = [[523, 0], [659, .15], [784, .3], [1047, .45], [784, .65], [1047, .8], [1319, 1.0]]; seq.forEach(([f, t]) => { this.tone(f, t, 0.35, 'triangle', 0.18); this.tone(f / 2, t, 0.35, 'sine', 0.08); }); },
  badge() { [880, 1109, 1319, 1760].forEach((f, i) => this.tone(f, i * 0.09, 0.3, 'sine', 0.14)); }
};

/* ======================= ROZETLER ======================= */
const BADGES = [
  { id:'kasif', ico:'🧭', name:'Sınır Kaşifi', desc:'Keşfet modunda 8 komşunun hepsini incele.' },
  { id:'tur', ico:'🚌', name:'Sınır Turu Rehberi', desc:'Sınır Turu\'nu sonuna kadar izle.' },
  { id:'harita', ico:'🗺️', name:'Harita Şampiyonu', desc:'Haritada Bul yarışmasını en az 8/10 doğru ile bitir.' },
  { id:'baskent', ico:'🏛️', name:'Başkent Ustası', desc:'Başkent sorularında toplam 10 doğru yap.' },
  { id:'bilgi', ico:'🎤', name:'Bilgi Şovu Yıldızı', desc:'Büyük Bilgi Yarışması\'nda en az 10/12 doğru yap.' },
  { id:'seri', ico:'🔥', name:'Seri Avcısı', desc:'Bir yarışmada üst üste 5 doğru yap.' },
  { id:'takim', ico:'🤝', name:'Takım Ruhu', desc:'Sınıf Yarışması (2 takım) modunda bir oyun bitir.' },
  { id:'mukemmel', ico:'👑', name:'Kusursuz Komşu', desc:'Bir yarışmayı hiç yanlış yapmadan bitir.' }
];
const Progress = {
  badges: store('kd_badges') || {},
  best: store('kd_best') || 0,
  capitalCorrect: store('kd_capital') || 0,
  save() { store('kd_badges', this.badges); store('kd_best', this.best); store('kd_capital', this.capitalCorrect); },
  earn(id) {
    if (this.badges[id]) return;
    this.badges[id] = Date.now(); this.save();
    const b = BADGES.find(x => x.id === id); if (!b) return;
    Sound.badge();
    const t = document.createElement('div'); t.className = 'badge-toast';
    t.innerHTML = '<span class="b-ico">' + b.ico + '</span><div>Yeni rozet kazandın!<br>' + esc(b.name) + '</div>';
    document.body.appendChild(t); setTimeout(() => t.remove(), 3800);
  },
  count() { return Object.keys(this.badges).length; }
};

/* ======================= HARİTA ======================= */
function buildMap(opts) {
  opts = opts || {};
  const P = window.MAP_PATHS || {};
  let s = '<svg viewBox="0 0 1000 482" xmlns="' + SVGNS + '" class="' + (opts.cls || '') + '" role="img" aria-label="Türkiye ve komşu ülkeler haritası">';
  s += '<defs><linearGradient id="seaGrad' + opts.key + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c9efff"/><stop offset="1" stop-color="#7fc9ee"/></linearGradient>' +
       '<filter id="softShadow' + opts.key + '" x="-10%" y="-10%" width="120%" height="120%"><feDropShadow dx="0" dy="2" stdDeviation="2" flood-opacity=".25"/></filter></defs>';
  s += '<rect width="1000" height="482" fill="url(#seaGrad' + opts.key + ')"/>';
  // dalgalar
  s += '<g class="sea-waves">';
  for (let y = 30; y < 482; y += 55) s += '<path d="M0 ' + y + ' q 15 -6 30 0 t 30 0 t 30 0 t 30 0 t 30 0 t 30 0 t 30 0 t 30 0 t 30 0 t 30 0 t 30 0 t 30 0 t 30 0 t 30 0 t 30 0 t 30 0 t 30 0 t 30 0 t 30 0 t 30 0 t 30 0 t 30 0 t 30 0 t 30 0 t 30 0 t 30 0 t 30 0 t 30 0 t 30 0 t 30 0 t 30 0 t 30 0 t 30 0 t 30 0"/>';
  s += '</g>';
  // diğer ülkeler
  s += '<g class="others">';
  Object.keys(P).forEach(c => { if (c !== 'TUR' && !BY_ID[c]) s += '<path class="land-other" d="' + P[c] + '"/>'; });
  s += '</g>';
  // Türkiye
  s += '<g filter="url(#softShadow' + opts.key + ')">';
  s += '<path class="country turkey" data-id="TUR" d="' + P.TUR + '"/>';
  // komşular
  NEIGHBORS.forEach(n => { s += '<path class="country nb" data-id="' + n.id + '" d="' + P[n.id] + '" style="--c:' + n.color + '" tabindex="0" role="button" aria-label="' + n.name + '"/>'; });
  s += '</g>';
  // göller
  s += '<g class="lakes">'; (window.MAP_LAKES || []).forEach(l => { s += '<path class="lake" d="' + l.d + '"/>'; }); s += '</g>';
  // parlayan sınırlar
  s += '<g class="borders">'; NEIGHBORS.forEach(n => { s += '<path class="border-glow" data-border="' + n.id + '" d="' + P[n.id] + '"/>'; }); s += '</g>';
  // deniz adları
  const seas = [['KARADENİZ', 440, 45, 22], ['EGE\nDENİZİ', 92, 215, 16], ['AKDENİZ', 255, 420, 22], ['MARMARA', 203, 140, 8], ['HAZAR\nDENİZİ', 968, 120, 13]];
  seas.forEach(([t, x, y, fs]) => { const lines = t.split('\n'); s += '<text class="sea-label" x="' + x + '" y="' + y + '" font-size="' + fs + '">' + lines.map((l, i) => '<tspan x="' + x + '" dy="' + (i ? fs * 1.1 : 0) + '">' + l + '</tspan>').join('') + '</text>'; });
  // diğer ülke adları
  s += '<text class="country-label dim" x="712" y="20">RUSYA</text>';
  s += '<text class="country-label dim" x="362" y="390" font-size="10">Kıbrıs</text>';
  // Türkiye etiketi
  s += '<text class="country-label tr" x="410" y="215">TÜRKİYE</text>';
  s += capitalMarkup('Ankara', [352, 168.9], [360, 173]);
  // komşu etiketleri
  NEIGHBORS.forEach(n => {
    if (n.leader) s += '<line class="leader" x1="' + n.leader[0][0] + '" y1="' + n.leader[0][1] + '" x2="' + n.leader[1][0] + '" y2="' + n.leader[1][1] + '"/>';
    s += '<text class="country-label' + (n.id === 'ARM' ? ' small' : '') + '" data-label="' + n.id + '" x="' + n.label[0] + '" y="' + n.label[1] + '">' + esc(n.name.toLocaleUpperCase('tr-TR')) + '</text>';
    if (n.naxLabel) {
      s += '<line class="leader" x1="' + n.naxLeader[0][0] + '" y1="' + n.naxLeader[0][1] + '" x2="' + n.naxLeader[1][0] + '" y2="' + n.naxLeader[1][1] + '"/>';
      s += '<text class="country-label small" data-label="AZE" x="' + n.naxLabel[0] + '" y="' + n.naxLabel[1] + '">NAHÇIVAN</text>';
    }
    s += capitalMarkup(n.capital, n.capXY, n.capLabel, n.id);
  });
  // sınır kapıları
  if (opts.gates !== false) {
    GATES.forEach(g => {
      s += '<g class="gate" data-gate="' + g.c + '"><circle class="ring" cx="' + g.xy[0] + '" cy="' + g.xy[1] + '" r="5"/><circle class="dot" cx="' + g.xy[0] + '" cy="' + g.xy[1] + '" r="3.6"/></g>';
      s += '<text class="gate-label" x="' + g.label[0] + '" y="' + g.label[1] + '" text-anchor="' + g.anchor + '">' + g.name + '</text>';
    });
  }
  // küçük ülkeler için tıklanabilir pin (Nahçıvan ve Ermenistan)
  s += '<g class="hit-pins">';
  s += '<circle class="hit-pin" data-id="AZE" cx="771" cy="196" r="17"/>';
  s += '<circle class="hit-pin" data-id="ARM" cx="757" cy="150" r="16"/>';
  s += '</g>';
  // pusula
  s += '<g transform="translate(62,420)">' + compassMarkup() + '</g>';
  s += '</svg>';
  return s;
}
function capitalMarkup(name, xy, lab, id) {
  return '<g class="capital"' + (id ? ' data-cap="' + id + '"' : '') + '><circle class="pulse" cx="' + xy[0] + '" cy="' + xy[1] + '" r="6"/>' + star(xy[0], xy[1], 6.5, '#ffe14d').replace('<polygon', '<polygon class="star"') + '</g>' +
    '<text class="cap-label" x="' + lab[0] + '" y="' + lab[1] + '">' + esc(name) + '</text>';
}
function compassMarkup() {
  return '<g class="compass"><circle class="ring" r="30"/><g class="rotor"><polygon class="needle-n" points="0,-24 6,0 -6,0"/><polygon class="needle-s" points="0,24 6,0 -6,0" stroke="#1d2450" stroke-width=".6"/><polygon points="-24,0 0,-5 0,5" fill="#9aa3c7"/><polygon points="24,0 0,-5 0,5" fill="#9aa3c7"/></g><circle r="3" fill="#1d2450"/>' +
    '<text y="-33">K</text><text y="44">G</text><text x="39" y="5">D</text><text x="-39" y="5">B</text></g>';
}

const Maps = {};
function mountMap(containerId, key, opts) {
  const el = document.getElementById(containerId);
  const legend = $('.map-legend', el), banner = $('.tour-banner', el);
  el.innerHTML = buildMap(Object.assign({ key: key }, opts || {}));
  if (legend) el.appendChild(legend);
  if (banner) el.appendChild(banner);
  const svg = $('svg', el);
  Maps[key] = svg;
  svg.addEventListener('click', e => {
    const t = e.target.closest('[data-id]'); if (!t) return;
    const id = t.getAttribute('data-id'); if (id === 'TUR') { Sound.pop(); return; }
    if (svg._onCountry) svg._onCountry(id);
  });
  svg.addEventListener('keydown', e => {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    const t = e.target.closest('.country.nb'); if (!t) return;
    e.preventDefault(); if (svg._onCountry) svg._onCountry(t.getAttribute('data-id'));
  });
  return svg;
}
function countryEls(svg, id) { return $$('[data-id="' + id + '"]', svg); }
function setCountryClass(svg, id, cls, on) { countryEls(svg, id).forEach(el => { if (el.classList.contains('country')) el.classList[on ? 'add' : 'remove'](cls); }); }
function clearCountryClasses(svg, classes) { $$('.country', svg).forEach(el => classes.forEach(c => el.classList.remove(c))); }

/* ======================= EKRANLAR ======================= */
let currentScreen = 'home';
const timers = [];
function clearTimers() { while (timers.length) { const t = timers.pop(); clearInterval(t); clearTimeout(t); } }
function later(fn, ms) { const t = setTimeout(fn, ms); timers.push(t); return t; }
function showScreen(name) {
  clearTimers(); stopTour(true);
  $$('.screen').forEach(s => s.classList.remove('active'));
  $('#screen-' + name).classList.add('active');
  currentScreen = name;
  $('#btnHomeTop').hidden = name === 'home';
  window.scrollTo({ top: 0, behavior: 'smooth' });
  if (name === 'home') updateHomeBest();
}

/* ======================= KONFETİ ======================= */
function confetti(n, duration) {
  const box = $('#confetti'); const colors = ['#ffd23f', '#ff5fa2', '#2f80ff', '#2ecc71', '#ff8a3d', '#c79bea', '#fff'];
  for (let i = 0; i < (n || 120); i++) {
    const c = document.createElement('i');
    c.style.left = Math.random() * 100 + 'vw';
    c.style.background = colors[i % colors.length];
    c.style.animationDuration = (2 + Math.random() * 2.2) + 's';
    c.style.animationDelay = (Math.random() * 0.8) + 's';
    c.style.transform = 'rotate(' + Math.random() * 360 + 'deg)';
    if (Math.random() > .5) c.style.borderRadius = '50%';
    box.appendChild(c);
  }
  setTimeout(() => { box.innerHTML = ''; }, duration || 5200);
}

/* ======================= MODALLAR ======================= */
function openModal(html) {
  const root = $('#modalRoot');
  root.innerHTML = '<div class="modal-backdrop"><div class="modal" role="dialog" aria-modal="true"><button class="close" aria-label="Kapat">✕</button>' + html + '</div></div>';
  $('.close', root).onclick = closeModal;
  $('.modal-backdrop', root).addEventListener('click', e => { if (e.target.classList.contains('modal-backdrop')) closeModal(); });
  return $('.modal', root);
}
function closeModal() { $('#modalRoot').innerHTML = ''; }
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

function outcomeModal() {
  Sound.click();
  openModal('<h2>🎯 Kazanım Köşesi</h2>' +
    '<p><span class="code-badge">SB.5.2.4</span></p>' +
    '<p style="font-size:20px"><b>Ülkemize kara sınırı olan komşu devletler hakkında bilgi toplayabilme</b></p>' +
    '<p>Türkiye Yüzyılı Maarif Modeli · Sosyal Bilgiler Dersi 5. Sınıf · 2. Öğrenme Alanı: <b>Evimiz Dünya</b></p>' +
    '<h3>Süreç Bileşenleri</h3><ol class="outcome-list">' +
    '<li>Ülkemize kara sınırı olan komşu devletlerle ilgili bilgilere ulaşmak amacıyla kullanacağı kaynakları belirler.</li>' +
    '<li>Ülkemize kara sınırı olan komşu devletlerle ilgili bilgileri belirlediği kaynaklardan bulur.</li>' +
    '<li>Ülkemize kara sınırı olan komşu devletlerle ilgili belirlediği kaynaklardan edindiği bilgileri doğrular.</li>' +
    '<li>Ülkemize kara sınırı olan komşu devletlerle ilgili belirlediği kaynaklardan edindiği bilgileri kaydeder.</li></ol>' +
    '<h3>Bu uygulamada neler öğreniyoruz?</h3><ul class="outcome-list">' +
    '<li>Türkiye\'nin 8 kara komşusu: Yunanistan, Bulgaristan, Gürcistan, Ermenistan, Azerbaycan (Nahçıvan), İran, Irak ve Suriye.</li>' +
    '<li>Komşularımızın başkentleri, Türkiye\'ye göre yönleri, resmî dilleri ve para birimleri.</li>' +
    '<li>Sınır kapılarımız (İpsala, Kapıkule, Sarp, Dilucu, Gürbulak, Habur, Cilvegözü...) ve sınır uzunlukları.</li>' +
    '<li>En uzun kara sınırımız Suriye (911 km), en kısa kara sınırımız Azerbaycan-Nahçıvan (18 km) iledir.</li></ul>' +
    '<p style="font-size:13px;color:#5b6490">Kaynak: MEB, Türkiye Yüzyılı Maarif Modeli Sosyal Bilgiler Dersi Öğretim Programı (tymm.meb.gov.tr).</p>');
}
function badgesModal() {
  Sound.click();
  openModal('<h2>🏅 Rozetlerim <small style="font-size:18px;color:#5b6490">(' + Progress.count() + '/' + BADGES.length + ')</small></h2><div class="badge-grid">' +
    BADGES.map(b => '<div class="badge' + (Progress.badges[b.id] ? ' earned' : '') + '"><span class="b-ico">' + (Progress.badges[b.id] ? b.ico : '🔒') + '</span><div class="b-name">' + esc(b.name) + '</div><div class="b-desc">' + esc(b.desc) + '</div></div>').join('') + '</div>');
}
function modeModal(mode) {
  Sound.click();
  const title = mode === 'find' ? '📍 Haritada Bul' : '🎤 Büyük Bilgi Yarışması';
  const m = openModal('<h2>' + title + '</h2><p>Nasıl oynamak istersin?</p><div class="mode-pick">' +
    '<button class="btn-blue" data-play="single" style="background:linear-gradient(135deg,#2f80ff,#6a5cff)">🧍 Tek Oyuncu<small>Tek başına oyna, rekorunu kır!</small></button>' +
    '<button data-play="team" style="background:linear-gradient(135deg,#1f5fd1,#ff8a3d)">🔵 Mavi vs 🟠 Turuncu<small>Sınıf Yarışması: sorular sırayla takımlara gelir.</small></button></div>');
  $$('[data-play]', m).forEach(b => b.onclick = () => { closeModal(); Sound.pop(); startGame(mode, b.getAttribute('data-play')); });
}

/* ======================= KEŞFET ======================= */
const Explore = { visited: new Set(), selected: null, tour: false, tourIdx: 0 };
function renderInfoPanel(id) {
  const p = $('#infoPanel');
  if (!id) {
    p.innerHTML = '<div class="welcome-card"><span class="big">🧭</span><h3>Bir komşu ülkeye tıkla!</h3><p>Haritadaki renkli komşu ülkelerden birine tıklayarak bilgi kartını aç. 8 komşunun hepsini keşfedince "Sınır Kaşifi" rozetini kazanırsın.</p>' +
      '<div class="mini-list">' + NEIGHBORS.map(n => '<button data-go="' + n.id + '" class="' + (Explore.visited.has(n.id) ? 'done' : '') + '"><span class="fl">' + flagSVG(n.id) + '</span>' + esc(n.name) + (Explore.visited.has(n.id) ? ' ✓' : '') + '</button>').join('') + '</div></div>';
    $$('[data-go]', p).forEach(b => b.onclick = () => selectCountry(b.getAttribute('data-go')));
    return;
  }
  const n = BY_ID[id];
  p.innerHTML = '<div class="info-card" style="border-top:8px solid ' + n.color + ';margin:-18px -18px 0;padding:18px;border-radius:26px 26px 0 0">' +
    '<div class="flag-wrap"><div class="flag">' + flagSVG(n.id) + '</div><div><div class="info-title">' + esc(n.name) + '</div>' +
    (n.id === 'AZE' ? '<div class="info-sub">Sınırımız Nahçıvan Özerk Cumhuriyeti iledir</div>' : '') +
    '<span class="dir-badge">' + n.dirArrow + ' Türkiye\'nin ' + esc(n.dirLoc) + '</span></div></div></div>' +
    '<div class="info-grid">' +
    '<div class="info-item"><div class="k">🏛️ Başkent</div><div class="v">' + esc(n.capital) + '</div></div>' +
    '<div class="info-item"><div class="k">🧭 Yönü</div><div class="v">' + esc(n.dir) + '</div></div>' +
    '<div class="info-item"><div class="k">🗣️ Resmî Dil</div><div class="v">' + esc(n.lang) + '</div></div>' +
    '<div class="info-item"><div class="k">💰 Para Birimi</div><div class="v">' + esc(n.money) + '</div></div>' +
    '<div class="info-item wide"><div class="k">🚧 Sınır Kapıları</div><div class="v">' + esc(n.gates.join(', ')) + '</div></div>' +
    '<div class="info-item wide"><div class="k">📏 Kara Sınırı Uzunluğu</div><div class="v">Yaklaşık ' + n.km + ' km' + (n.km === 911 ? ' (en uzun kara sınırımız)' : n.km === 18 ? ' (en kısa kara sınırımız)' : '') + '</div></div>' +
    '</div>' +
    '<ul class="fun-list">' + n.facts.map(f => '<li>' + esc(f) + '</li>').join('') + '</ul>' +
    '<div class="didyou"><b>💡 Biliyor muydun?</b><br>' + esc(n.fun) + '</div>' +
    '<div class="btn-row"><button class="btn btn-ghost" id="infoPrev">← Önceki</button><button class="btn btn-primary" id="infoNext">Sonraki komşu →</button></div>';
  const idx = TOUR_ORDER.indexOf(id);
  $('#infoPrev').onclick = () => selectCountry(TOUR_ORDER[(idx + TOUR_ORDER.length - 1) % TOUR_ORDER.length]);
  $('#infoNext').onclick = () => selectCountry(TOUR_ORDER[(idx + 1) % TOUR_ORDER.length]);
}
function updateExploreProgress() {
  const c = Explore.visited.size;
  $('#exploreProgressText').textContent = c + '/8';
  $('#exploreProgressBar').style.width = (c / 8 * 100) + '%';
  if (c === 8) Progress.earn('kasif');
}
function selectCountry(id, fromTour) {
  const svg = Maps.explore; const n = BY_ID[id]; if (!n) return;
  if (!fromTour && Explore.tour) stopTour();
  clearCountryClasses(svg, ['selected']);
  setCountryClass(svg, id, 'selected', true);
  Explore.selected = id;
  const wasNew = !Explore.visited.has(id);
  Explore.visited.add(id); setCountryClass(svg, id, 'visited', true);
  renderInfoPanel(id); updateExploreProgress();
  Sound.pop();
  if (wasNew && Explore.visited.size === 8) { confetti(90); Sound.fanfare(); }
}
let tourTimer = null;
function startTour() {
  Sound.click();
  Explore.tour = true; Explore.tourIdx = 0;
  $('#btnTour').hidden = true; $('#btnTourStop').hidden = false;
  tourStep();
}
function tourStep() {
  if (!Explore.tour) return;
  const svg = Maps.explore;
  if (Explore.tourIdx >= TOUR_ORDER.length) {
    $('#tourBanner').textContent = '🎉 Sınır turu tamamlandı! 8 komşumuzu da gezdik.';
    Progress.earn('tur'); confetti(120); Sound.fanfare();
    tourTimer = later(() => stopTour(), 3500);
    return;
  }
  const id = TOUR_ORDER[Explore.tourIdx];
  clearCountryClasses(svg, ['tour']); setCountryClass(svg, id, 'tour', true);
  selectCountry(id, true);
  $('#tourBanner').hidden = false;
  $('#tourBanner').textContent = '🚌 Sınır Turu ' + (Explore.tourIdx + 1) + '/8 · ' + BY_ID[id].name;
  Explore.tourIdx++;
  tourTimer = later(tourStep, 4800);
}
function stopTour(silent) {
  if (tourTimer) { clearTimeout(tourTimer); tourTimer = null; }
  const wasTour = Explore.tour;
  Explore.tour = false;
  const b1 = $('#btnTour'), b2 = $('#btnTourStop'), bn = $('#tourBanner');
  if (b1) b1.hidden = false; if (b2) b2.hidden = true;
  if (bn && (!silent || !wasTour)) bn.hidden = true;
  if (bn && silent) bn.hidden = true;
  if (Maps.explore) clearCountryClasses(Maps.explore, ['tour']);
}
function initExplore() {
  const svg = mountMap('exploreMap', 'explore', { cls: 'explore' });
  svg._onCountry = id => selectCountry(id);
  renderInfoPanel(null); updateExploreProgress();
  $('#btnTour').onclick = startTour;
  $('#btnTourStop').onclick = () => { Sound.click(); stopTour(); };
}

/* ======================= SORU ÜRETİMİ ======================= */
function findQuestions() {
  const qs = [];
  NEIGHBORS.forEach(n => {
    qs.push({ text: 'Başkenti ' + n.capital + ' olan komşumuzu haritada bul!', ans: n.id, cap: true });
    const dirLoc = { GRC: 'batısındaki', BGR: 'kuzeybatısındaki', GEO: 'kuzeydoğusundaki', ARM: 'doğusundaki', AZE: 'doğusundaki', IRN: 'doğusundaki', IRQ: 'güneydoğusundaki', SYR: 'güneyindeki' };
    qs.push({ text: n.id === 'AZE' ? "Türkiye'nin doğusunda, Nahçıvan üzerinden komşu olduğumuz Azerbaycan'ı haritada bul!" : "Türkiye'nin " + dirLoc[n.id] + ' komşumuz ' + n.name + accSuffix(n.name) + ' haritada bul!', ans: n.id });
  });
  const gateQs = [
    ['Kapıkule Sınır Kapısı', 'BGR'], ['İpsala Sınır Kapısı', 'GRC'], ['Sarp Sınır Kapısı', 'GEO'], ['Dilucu Sınır Kapısı', 'AZE'],
    ['Gürbulak Sınır Kapısı', 'IRN'], ['Habur Sınır Kapısı', 'IRQ'], ['Cilvegözü Sınır Kapısı', 'SYR'], ['Pazarkule Sınır Kapısı', 'GRC'], ['Hamzabeyli Sınır Kapısı', 'BGR']
  ];
  gateQs.forEach(([g, c]) => qs.push({ text: g + ' ile bağlandığımız komşumuz hangisi? Haritada bul!', ans: c }));
  NEIGHBORS.forEach(n => {
    qs.push({ text: 'Resmî dili ' + n.lang + ' olan komşumuzu haritada bul!', ans: n.id });
    if (!['Avro (€)'].includes(n.money)) qs.push({ text: 'Para birimi ' + n.money + ' olan komşumuzu haritada bul!', ans: n.id });
  });
  qs.push({ text: 'En uzun kara sınırımızın olduğu komşumuzu haritada bul!', ans: 'SYR' });
  qs.push({ text: 'En kısa kara sınırımızın olduğu komşumuzu (Nahçıvan) haritada bul!', ans: 'AZE' });
  qs.push({ text: 'Türkiye ile sınırı Nahçıvan Özerk Cumhuriyeti üzerinden olan ülkeyi haritada bul!', ans: 'AZE' });
  qs.push({ text: 'Sınır kapıları (Akyaka ve Alican) kapalı olan doğu komşumuzu haritada bul!', ans: 'ARM' });
  qs.push({ text: 'En eski kara sınırımızın olduğu komşumuzu haritada bul!', ans: 'IRN' });
  qs.push({ text: 'Sınırının büyük bölümünü Meriç Nehri\'nin oluşturduğu komşumuzu haritada bul!', ans: 'GRC' });
  qs.push({ text: '1 Ocak 2026\'da avroya geçen kuzeybatı komşumuzu haritada bul!', ans: 'BGR' });
  qs.push({ text: '"Odlar Yurdu" olarak bilinen, başkenti Bakü olan komşumuzu haritada bul!', ans: 'AZE' });
  // Yön sorularını doğal yaz
  qs.forEach(q => { q.text = fixSuffix(q.text); });
  // her ülkeden en az bir soru olacak şekilde 10 soru seç
  const picked = [];
  shuffle(NEIGHBORS).slice(0, 4).forEach(n => { const c = shuffle(qs.filter(q => q.ans === n.id)); picked.push(c[0]); });
  shuffle(qs).forEach(q => { if (picked.length < 10 && !picked.includes(q)) picked.push(q); });
  return shuffle(picked).slice(0, 10);
}
function fixSuffix(t) {
  // "Bulgaristan'ı/Bulgaristan'i" gibi kaba ekleri düzelt
  return t.replace(/([\p{L}]+)'ı\/\1'i/gu, (m, w) => w + accSuffix(w));
}
function accSuffix(word) {
  const v = word.toLocaleLowerCase('tr-TR').split('').reverse().find(ch => 'aıoueiöü'.includes(ch)) || 'a';
  const map = { a: "'ı", ı: "'ı", o: "'u", u: "'u", e: "'i", i: "'i", ö: "'ü", ü: "'ü" };
  const endsVowel = 'aeıioöuü'.includes(word.slice(-1).toLocaleLowerCase('tr-TR'));
  return (endsVowel ? "'y" : "'") + map[v].slice(1);
}

function quizQuestions() {
  const qs = [];
  const others = n => shuffle(NEIGHBORS.filter(x => x.id !== n.id));
  NEIGHBORS.forEach(n => {
    qs.push({ text: n.name + '\'ın başkenti neresidir?', opts: [n.capital].concat(others(n).slice(0, 3).map(x => x.capital)), ans: n.capital, map: n.id, cap: true, why: n.name + '\'ın başkenti ' + n.capital + '\'dır.' });
    const rc = others(n)[0];
    qs.push({ text: 'Başkenti ' + n.capital + ' olan komşu ülkemiz hangisidir?', opts: [n.name].concat(others(n).slice(0, 3).map(x => x.name)), ans: n.name, map: n.id, cap: true, why: n.capital + ', ' + n.name + '\'ın başkentidir.' });
    void rc;
  });
  const add = (text, ans, wrong, map, why) => qs.push({ text, opts: [ans].concat(wrong), ans, map, why });
  add('Kapıkule Sınır Kapısı hangi komşumuzla aramızdadır?', 'Bulgaristan', ['Yunanistan', 'Gürcistan', 'İran'], 'BGR', 'Kapıkule, Edirne\'de Bulgaristan sınırındadır ve Avrupa\'ya açılan en işlek kapılarımızdandır.');
  add('İpsala Sınır Kapısı hangi komşumuza açılır?', 'Yunanistan', ['Bulgaristan', 'Suriye', 'Irak'], 'GRC', 'İpsala (Edirne), Yunanistan\'a açılan sınır kapımızdır.');
  add('Sarp Sınır Kapısı hangi komşumuzla aramızdadır?', 'Gürcistan', ['Ermenistan', 'İran', 'Bulgaristan'], 'GEO', 'Sarp (Artvin), Gürcistan\'a açılan sınır kapımızdır.');
  add('Dilucu Sınır Kapısı ile hangi ülkeye (Nahçıvan) bağlanırız?', 'Azerbaycan', ['Ermenistan', 'İran', 'Irak'], 'AZE', 'Iğdır\'daki Dilucu, Azerbaycan\'a bağlı Nahçıvan\'a açılan tek sınır kapımızdır.');
  add('Gürbulak Sınır Kapısı ile bağlandığımız komşumuz hangisidir?', 'İran', ['Irak', 'Gürcistan', 'Suriye'], 'IRN', 'Ağrı\'daki Gürbulak, İran\'a açılan önemli bir ticaret kapısıdır.');
  add('Habur Sınır Kapısı hangi komşumuza açılır?', 'Irak', ['İran', 'Suriye', 'Azerbaycan'], 'IRQ', 'Şırnak\'taki Habur, Irak\'a açılan sınır kapımızdır.');
  add('Cilvegözü Sınır Kapısı hangi komşumuzla aramızdadır?', 'Suriye', ['Irak', 'İran', 'Yunanistan'], 'SYR', 'Hatay\'daki Cilvegözü, Suriye\'ye açılan sınır kapımızdır.');
  add('Türkiye\'nin en uzun kara sınırı hangi komşusu iledir?', 'Suriye', ['İran', 'Irak', 'Yunanistan'], 'SYR', 'En uzun kara sınırımız 911 km ile Suriye iledir.');
  add('Türkiye\'nin en kısa kara sınırı hangi komşusu iledir?', 'Azerbaycan', ['Yunanistan', 'Bulgaristan', 'Ermenistan'], 'AZE', 'En kısa kara sınırımız 18 km ile Azerbaycan\'a bağlı Nahçıvan iledir.');
  add('Türkiye\'nin kaç kara komşusu vardır?', '8', ['6', '7', '9'], null, 'Türkiye\'nin 8 kara komşusu vardır.');
  add('Gürcistan, Türkiye\'nin hangi yönündedir?', 'Kuzeydoğu', ['Kuzeybatı', 'Güney', 'Güneydoğu'], 'GEO', 'Gürcistan kuzeydoğu komşumuzdur.');
  add('Suriye, Türkiye\'nin hangi yönündedir?', 'Güney', ['Kuzey', 'Doğu', 'Batı'], 'SYR', 'Suriye güney komşumuzdur.');
  add('Irak, Türkiye\'nin hangi yönündedir?', 'Güneydoğu', ['Kuzeybatı', 'Kuzeydoğu', 'Batı'], 'IRQ', 'Irak güneydoğu komşumuzdur.');
  add('Bulgaristan, Türkiye\'nin hangi yönündedir?', 'Kuzeybatı', ['Kuzeydoğu', 'Güneydoğu', 'Güney'], 'BGR', 'Bulgaristan kuzeybatı komşumuzdur.');
  add('Azerbaycan ile kara sınırımız hangi özerk cumhuriyet üzerinden sağlanır?', 'Nahçıvan', ['Acara', 'Dağlık Karabağ', 'Gagavuzya'], 'AZE', 'Azerbaycan ile kara bağlantımız Nahçıvan Özerk Cumhuriyeti üzerindendir.');
  add('Azerbaycan\'ın para birimi nedir?', 'Manat', ['Lari', 'Dram', 'Dinar'], 'AZE', 'Azerbaycan\'ın (ve Nahçıvan\'ın) para birimi manattır.');
  add('Gürcistan\'ın para birimi nedir?', 'Lari', ['Manat', 'Dram', 'Avro'], 'GEO', 'Gürcistan\'ın para birimi laridir.');
  add('2026 yılı itibarıyla Bulgaristan\'ın para birimi nedir?', 'Avro', ['Leva', 'Dinar', 'Lari'], 'BGR', 'Bulgaristan 1 Ocak 2026\'da avroya geçmiştir.');
  add('Ermenistan\'ın para birimi nedir?', 'Dram', ['Manat', 'Riyal', 'Lari'], 'ARM', 'Ermenistan\'ın para birimi dramdır.');
  add('İran\'ın resmî dili aşağıdakilerden hangisidir?', 'Farsça', ['Arapça', 'Yunanca', 'Gürcüce'], 'IRN', 'İran\'ın resmî dili Farsçadır.');
  add('Yunanistan\'ın resmî dili aşağıdakilerden hangisidir?', 'Yunanca', ['Bulgarca', 'Ermenice', 'Arapça'], 'GRC', 'Yunanistan\'ın resmî dili Yunancadır.');
  add('Aşağıdaki ülkelerden hangisinin resmî dili Arapçadır?', 'Suriye', ['İran', 'Ermenistan', 'Gürcistan'], 'SYR', 'Suriye\'nin resmî dili Arapçadır (Irak\'ta Arapça ve Kürtçe resmî dillerdir).');
  add('Azerbaycan Türkçesi ile Türkçe birbirine çok benzer. Azerbaycan\'ın başkenti neresidir?', 'Bakü', ['Tiflis', 'Erivan', 'Tahran'], 'AZE', 'Azerbaycan\'ın başkenti, Hazar Denizi kıyısındaki Bakü\'dür.');
  add('Sınır kapıları uzun süredir kapalı olan doğu komşumuz hangisidir?', 'Ermenistan', ['Gürcistan', 'İran', 'Irak'], 'ARM', 'Ermenistan ile Akyaka ve Alican sınır kapılarımız kapalıdır.');
  add('Türkiye\'nin Avrupa\'ya açılan en işlek kara sınır kapısı hangisidir?', 'Kapıkule', ['Dilucu', 'Habur', 'Sarp'], 'BGR', 'Kapıkule (Edirne), Avrupa\'ya açılan en işlek kapılarımızdandır.');
  add('Dicle ve Fırat nehirleri Türkiye\'den doğup hangi komşumuzun topraklarından geçer?', 'Irak', ['Yunanistan', 'Bulgaristan', 'Gürcistan'], 'IRQ', 'Dicle ve Fırat, Türkiye\'den doğar ve Irak topraklarından geçerek Basra Körfezi\'ne ulaşır.');
  add('Sınırının büyük bölümünü Meriç Nehri\'nin oluşturduğu komşumuz hangisidir?', 'Yunanistan', ['İran', 'Irak', 'Ermenistan'], 'GRC', 'Yunanistan ile sınırımızın büyük bölümünü Meriç Nehri oluşturur.');
  add('Aşağıdakilerden hangisi Türkiye\'nin kara komşusu DEĞİLDİR?', 'Rusya', ['Gürcistan', 'İran', 'Bulgaristan'], null, 'Rusya ile aramızda Karadeniz vardır; kara sınırımız yoktur.');
  // düzeltmeler: kesme işaretleri
  qs.forEach(q => { q.text = fixGenitive(q.text); q.why = fixGenitive(q.why || ''); });
  // seçim: başkent sorularından 4, diğerlerinden 8 => 12
  const caps = shuffle(qs.filter(q => q.cap)).slice(0, 4);
  const rest = shuffle(qs.filter(q => !q.cap)).slice(0, 8);
  return shuffle(caps.concat(rest));
}
function fixGenitive(t) {
  return t.replace(/([\p{L}]+)'ın/gu, (m, w) => {
    const v = w.toLocaleLowerCase('tr-TR').split('').reverse().find(ch => 'aıoueiöü'.includes(ch)) || 'a';
    const lastVowel = 'aeıioöuü'.includes(w.slice(-1).toLocaleLowerCase('tr-TR'));
    const suf = { a: 'ın', ı: 'ın', o: 'un', u: 'un', e: 'in', i: 'in', ö: 'ün', ü: 'ün' }[v];
    return w + '\'' + (lastVowel ? 'n' : '') + suf;
  }).replace(/([\p{L}]+)'dır/gu, (m, w) => {
    const v = w.toLocaleLowerCase('tr-TR').split('').reverse().find(ch => 'aıoueiöü'.includes(ch)) || 'a';
    const hard = 'fstkçşhp'.includes(w.slice(-1).toLocaleLowerCase('tr-TR'));
    const d = hard ? 't' : 'd';
    const suf = { a: 'ır', ı: 'ır', o: 'ur', u: 'ur', e: 'ir', i: 'ir', ö: 'ür', ü: 'ür' }[v];
    return w + '\'' + d + suf;
  });
}

/* ======================= OYUN DURUMU ======================= */
const Game = { mode: null, play: 'single', qs: [], idx: 0, score: 0, combo: 0, maxCombo: 0, correct: 0, wrong: 0, team: 0, teams: [0, 0], teamCorrect: [0, 0], log: [], locked: false, timeLeft: 0, timer: null, jokers: { fifty: true, map: true }, capitalHits: 0 };

function startGame(mode, play) {
  Game.mode = mode; Game.play = play; Game.idx = 0; Game.score = 0; Game.combo = 0; Game.maxCombo = 0; Game.correct = 0; Game.wrong = 0;
  Game.team = 0; Game.teams = [0, 0]; Game.teamCorrect = [0, 0]; Game.log = []; Game.locked = false; Game.jokers = { fifty: true, map: true }; Game.capitalHits = 0;
  Game.qs = mode === 'find' ? findQuestions() : quizQuestions();
  showScreen(mode);
  if (mode === 'find') { const svg = Maps.find; svg._onCountry = onFindClick; nextFind(); }
  else { nextQuiz(); }
}
function renderScoreboard(prefix) {
  const sb = $('#' + prefix + 'Scoreboard');
  if (Game.play === 'team') {
    sb.innerHTML = '<div class="team blue' + (Game.team === 0 ? ' active' : '') + '">🔵 Mavi<b>' + Game.teams[0] + '</b></div><div class="team orange' + (Game.team === 1 ? ' active' : '') + '">🟠 Turuncu<b>' + Game.teams[1] + '</b></div>';
    $('#' + prefix + 'Score').hidden = true;
  } else { sb.innerHTML = ''; $('#' + prefix + 'Score').hidden = false; $('#' + prefix + 'Score').textContent = '⭐ ' + Game.score; }
  const cb = $('#' + prefix + 'Combo'); cb.textContent = '🔥 x' + Math.max(1, Math.min(Game.combo, 5));
}
function turnTag() { return Game.play === 'team' ? '<span class="turn-tag ' + (Game.team === 0 ? 'turn-blue' : 'turn-orange') + '">' + (Game.team === 0 ? '🔵 Mavi Takım' : '🟠 Turuncu Takım') + ' cevaplıyor</span>' : ''; }
function award(ok) {
  let pts = 0;
  if (ok) {
    Game.combo++; Game.maxCombo = Math.max(Game.maxCombo, Game.combo); Game.correct++;
    pts = 100 + Math.min(Game.combo - 1, 4) * 25 + Math.max(0, Math.floor(Game.timeLeft)) * 2;
    Game.score += pts; Game.teams[Game.team] += pts; Game.teamCorrect[Game.team]++;
    if (Game.maxCombo >= 5) Progress.earn('seri');
  } else { Game.combo = 0; Game.wrong++; }
  return pts;
}
function startTimer(seconds, barId, textId, onEnd) {
  stopTimer();
  Game.timeLeft = seconds; const total = seconds;
  const bar = $('#' + barId), txt = textId ? $('#' + textId) : null;
  const upd = () => {
    $('i', bar).style.width = Math.max(0, Game.timeLeft / total * 100) + '%';
    bar.classList.toggle('low', Game.timeLeft <= 5);
    if (txt) txt.textContent = '⏱ ' + Math.max(0, Math.ceil(Game.timeLeft));
  };
  upd();
  Game.timer = setInterval(() => {
    Game.timeLeft -= 0.1;
    if (Game.timeLeft <= 5 && Game.timeLeft > 0 && Math.abs(Game.timeLeft - Math.round(Game.timeLeft)) < 0.05) Sound.tick();
    upd();
    if (Game.timeLeft <= 0) { stopTimer(); onEnd(); }
  }, 100);
  timers.push(Game.timer);
}
function stopTimer() { if (Game.timer) { clearInterval(Game.timer); Game.timer = null; } }

/* ---------- Haritada Bul ---------- */
function nextFind() {
  if (Game.idx >= Game.qs.length) return finishGame();
  const q = Game.qs[Game.idx]; Game.locked = false;
  const svg = Maps.find; svg.classList.remove('locked');
  clearCountryClasses(svg, ['correct', 'wrong', 'hint', 'selected']);
  $('#findQNum').textContent = 'Soru ' + (Game.idx + 1) + '/' + Game.qs.length;
  $('#findTurn').innerHTML = turnTag();
  const qt = $('#findQText'); qt.textContent = q.text; qt.style.animation = 'none'; void qt.offsetWidth; qt.style.animation = '';
  $('#findFeedback').innerHTML = '';
  renderScoreboard('find');
  startTimer(20, 'findTimerBar', 'findTimer', () => onFindAnswer(null));
}
function onFindClick(id) { if (currentScreen !== 'find' || Game.locked) return; onFindAnswer(id); }
function onFindAnswer(id) {
  if (Game.locked) return; Game.locked = true; stopTimer();
  const q = Game.qs[Game.idx]; const svg = Maps.find; svg.classList.add('locked');
  const n = BY_ID[q.ans];
  const ok = id === q.ans;
  const pts = award(ok);
  if (ok && q.cap) { Game.capitalHits++; Progress.capitalCorrect++; }
  if (ok) { setCountryClass(svg, id, 'correct', true); Sound.correct(); }
  else { if (id) setCountryClass(svg, id, 'wrong', true); setCountryClass(svg, q.ans, 'hint', true); Sound.wrong(); }
  Game.log.push({ q: q.text, ok, your: id ? BY_ID[id].name : 'Süre doldu', ans: n.name, team: Game.team });
  $('#findFeedback').innerHTML = '<div class="feedback ' + (ok ? 'ok' : 'bad') + '">' + (ok ? '🎉 Doğru! ' + esc(n.name) + ' · +' + pts + ' puan' + (Game.combo > 1 ? ' · 🔥 ' + Game.combo + ' seri!' : '') : (id ? '❌ Yanlış! Tıkladığın ülke: ' + esc(BY_ID[id].name) + '. ' : '⏰ Süre doldu! ') + 'Doğru cevap: <b>' + esc(n.name) + '</b> (haritada parlıyor).') + '</div>';
  renderScoreboard('find');
  if (Game.play === 'team') Game.team = 1 - Game.team;
  Game.idx++;
  later(nextFind, ok ? 1600 : 2800);
}

/* ---------- Bilgi Yarışması ---------- */
function nextQuiz() {
  if (Game.idx >= Game.qs.length) return finishGame();
  const q = Game.qs[Game.idx]; Game.locked = false; Game.qOpts = shuffle(q.opts);
  const svg = Maps.quiz; clearCountryClasses(svg, ['hint', 'correct', 'wrong', 'selected']);
  if (Game.idx === 0) { NEIGHBORS.forEach(n => setCountryClass(svg, n.id, 'selected', false)); }
  $('#quizQNum').textContent = 'Soru ' + (Game.idx + 1) + '/' + Game.qs.length;
  $('#quizTurn').innerHTML = turnTag();
  const qt = $('#quizQText'); qt.textContent = q.text; qt.style.animation = 'none'; void qt.offsetWidth; qt.style.animation = '';
  $('#quizFeedback').innerHTML = '';
  const L = ['A', 'B', 'C', 'D'];
  $('#quizOptions').innerHTML = Game.qOpts.map((o, i) => '<button class="opt" data-opt="' + esc(o) + '"><span class="ltr">' + L[i] + '</span><span>' + esc(o) + '</span></button>').join('');
  $$('.opt', $('#quizOptions')).forEach(b => b.onclick = () => onQuizAnswer(b.getAttribute('data-opt')));
  $('#jokerFifty').disabled = !Game.jokers.fifty;
  $('#jokerMap').disabled = !Game.jokers.map || !q.map;
  renderScoreboard('quiz');
  startTimer(20, 'quizTimerBar', 'quizTimerText', () => onQuizAnswer(null));
}
function onQuizAnswer(val) {
  if (Game.locked) return; Game.locked = true; stopTimer();
  const q = Game.qs[Game.idx]; const ok = val === q.ans;
  const pts = award(ok);
  if (ok && q.cap) { Game.capitalHits++; Progress.capitalCorrect++; }
  $$('.opt', $('#quizOptions')).forEach(b => {
    b.disabled = true;
    const v = b.getAttribute('data-opt');
    if (v === q.ans) b.classList.add('correct');
    else if (v === val) b.classList.add('wrong');
  });
  const svg = Maps.quiz;
  if (q.map) setCountryClass(svg, q.map, ok ? 'correct' : 'hint', true);
  if (ok) { Sound.correct(); if (Game.combo >= 3) confetti(40, 3500); } else Sound.wrong();
  Game.log.push({ q: q.text, ok, your: val === null ? 'Süre doldu' : val, ans: q.ans, team: Game.team });
  $('#quizFeedback').innerHTML = '<div class="feedback ' + (ok ? 'ok' : 'bad') + '">' + (ok ? '🎉 Doğru! +' + pts + ' puan' + (Game.combo > 1 ? ' · 🔥 ' + Game.combo + ' seri!' : '') : (val === null ? '⏰ Süre doldu! ' : '❌ Yanlış! ') + 'Doğru cevap: <b>' + esc(q.ans) + '</b>.') + ' <br>' + esc(q.why) + '</div>';
  $('#jokerFifty').disabled = true; $('#jokerMap').disabled = true;
  renderScoreboard('quiz');
  if (Game.play === 'team') Game.team = 1 - Game.team;
  Game.idx++;
  later(nextQuiz, ok ? 2200 : 3600);
}
function useFifty() {
  if (!Game.jokers.fifty || Game.locked) return;
  Game.jokers.fifty = false; Sound.pop();
  const q = Game.qs[Game.idx];
  const wrong = shuffle($$('.opt', $('#quizOptions')).filter(b => b.getAttribute('data-opt') !== q.ans)).slice(0, 2);
  wrong.forEach(b => { b.classList.add('elim'); b.disabled = true; });
  $('#jokerFifty').disabled = true;
}
function useMapHint() {
  if (!Game.jokers.map || Game.locked) return;
  const q = Game.qs[Game.idx]; if (!q.map) return;
  Game.jokers.map = false; Sound.pop();
  const svg = Maps.quiz; setCountryClass(svg, q.map, 'hint', true);
  later(() => { if (!Game.locked) setCountryClass(svg, q.map, 'hint', false); }, 3500);
  $('#jokerMap').disabled = true;
}

/* ---------- Final ---------- */
function finishGame() {
  stopTimer();
  const total = Game.qs.length; const ratio = Game.correct / total;
  const stars = ratio >= 0.9 ? 3 : ratio >= 0.6 ? 2 : ratio >= 0.3 ? 1 : 0;
  if (Game.mode === 'find' && Game.correct >= 8) Progress.earn('harita');
  if (Game.mode === 'quiz' && Game.correct >= 10) Progress.earn('bilgi');
  if (Game.wrong === 0) Progress.earn('mukemmel');
  if (Game.play === 'team') Progress.earn('takim');
  if (Progress.capitalCorrect >= 10) Progress.earn('baskent');
  if (Game.play === 'single' && Game.score > Progress.best) { Progress.best = Game.score; }
  Progress.save();
  let winner = '';
  if (Game.play === 'team') {
    const [b, o] = Game.teams;
    if (b === o) winner = '<div class="winner-banner" style="background:linear-gradient(90deg,#2f80ff,#ff8a3d)">🤝 Berabere! İki takım da harika!</div>';
    else if (b > o) winner = '<div class="winner-banner" style="background:linear-gradient(90deg,#1f5fd1,#2f80ff)">🏆 Kazanan: 🔵 Mavi Takım!</div>';
    else winner = '<div class="winner-banner" style="background:linear-gradient(90deg,#e06a16,#ff8a3d)">🏆 Kazanan: 🟠 Turuncu Takım!</div>';
  }
  const titles = ['Tekrar deneyelim! 💪', 'Güzel başlangıç! 👍', 'Çok iyi! 🌟', 'Muhteşem! Komşuları çok iyi tanıyorsun! 🏆'];
  const box = $('#finalBox');
  box.innerHTML = '<span class="trophy">' + (stars === 3 ? '🏆' : stars === 2 ? '🥈' : stars === 1 ? '🥉' : '💪') + '</span>' +
    '<h2>' + titles[stars] + '</h2>' +
    '<div class="stars">' + [0, 1, 2].map(i => '<span class="' + (i < stars ? 'on' : '') + '">⭐</span>').join('') + '</div>' +
    winner +
    '<div class="final-stats">' +
    '<div><b>' + Game.correct + '/' + total + '</b><span>Doğru</span></div>' +
    (Game.play === 'team' ? '<div><b style="color:#2f80ff">' + Game.teams[0] + '</b><span>🔵 Mavi Takım</span></div><div><b style="color:#ff8a3d">' + Game.teams[1] + '</b><span>🟠 Turuncu Takım</span></div>' : '<div><b>' + Game.score + '</b><span>Puan</span></div><div><b>' + Progress.best + '</b><span>En İyi Skor</span></div>') +
    '<div><b>' + Game.maxCombo + '</b><span>En Uzun Seri</span></div>' +
    '<div><b>' + Progress.count() + '/' + BADGES.length + '</b><span>Rozet</span></div></div>' +
    '<div class="btn-row" style="justify-content:center"><button class="btn btn-primary" id="finalAgain">🔁 Tekrar Oyna</button><button class="btn btn-blue" id="finalBadges">🏅 Rozetlerim</button><button class="btn btn-ghost" id="finalHome">🏠 Ana Menü</button></div>' +
    '<div class="review"><b>📝 Soruların özeti</b>' + Game.log.map((l, i) => '<div>' + (l.ok ? '✅' : '❌') + ' ' + (i + 1) + '. ' + esc(l.q) + (Game.play === 'team' ? ' <small>(' + (l.team === 0 ? '🔵' : '🟠') + ')</small>' : '') + (l.ok ? '' : ' <small>— Cevap: ' + esc(l.your) + ' · Doğrusu: <b>' + esc(l.ans) + '</b></small>') + '</div>').join('') + '</div>';
  const mode = Game.mode, play = Game.play;
  showScreen('final');
  $('#finalAgain').onclick = () => { Sound.click(); startGame(mode, play); };
  $('#finalBadges').onclick = badgesModal;
  $('#finalHome').onclick = () => { Sound.click(); showScreen('home'); };
  Sound.fanfare(); confetti(stars >= 2 ? 180 : 80);
}

/* ======================= BAŞLAT ======================= */
function updateHomeBest() { $('#homeBest').textContent = '⭐ En iyi skor: ' + Progress.best + ' · 🏅 ' + Progress.count() + '/' + BADGES.length + ' rozet'; }
function updateSoundBtn() { const b = $('#btnSound'); b.textContent = Sound.on ? '🔊 Ses Açık' : '🔇 Ses Kapalı'; b.setAttribute('aria-pressed', String(Sound.on)); }

document.addEventListener('DOMContentLoaded', () => {
  // ana menü haritası
  const hero = $('#heroMap'); hero.innerHTML = buildMap({ key: 'hero', cls: 'locked' });
  mountMap; 
  initExplore();
  const findSvg = mountMap('findMap', 'find', { cls: 'find-mode' });
  const quizSvg = mountMap('quizMap', 'quiz', { cls: 'quiz-mode locked', gates: false });
  void findSvg; void quizSvg;

  $$('.mode-card').forEach(b => b.onclick = () => {
    Sound.init(); Sound.click();
    const m = b.getAttribute('data-mode');
    if (m === 'explore') { showScreen('explore'); renderInfoPanel(Explore.selected); }
    else modeModal(m);
  });
  $('#btnHomeTop').onclick = () => { Sound.click(); stopTimer(); showScreen('home'); };
  ['#btnOutcome', '#btnOutcome2'].forEach(s => $(s).onclick = outcomeModal);
  ['#btnBadges', '#btnBadges2'].forEach(s => $(s).onclick = badgesModal);
  $('#btnSound').onclick = () => { Sound.init(); Sound.on = !Sound.on; store('kd_sound', Sound.on); updateSoundBtn(); Sound.click(); };
  $('#jokerFifty').onclick = useFifty;
  $('#jokerMap').onclick = useMapHint;
  document.addEventListener('pointerdown', () => Sound.init(), { once: true });
  updateSoundBtn(); updateHomeBest();

  // test/hata ayıklama için
  window.KD = { NEIGHBORS, findQuestions, quizQuestions, Explore, Game, Progress, selectCountry, startGame, fixGenitive, startTour };
});
})();

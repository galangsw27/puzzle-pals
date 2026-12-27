// Puzzle Pals v2 — 6 game x 10 level. Semua artwork SVG prosedural orisinal,
// dino loading 3D prosedural dari primitif Three.js lokal. Tanpa CDN.
const $ = (id) => document.getElementById(id);
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
const rng = (seed) => { let a = seed >>> 0; return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; };
const shuffle = (arr, r) => { const a = [...arr]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const say = (t) => { $("live").textContent = t; };

/* ================= ART PROSEDURAL ================= */
const eye = (x, y, s = 7) => `<circle cx="${x}" cy="${y}" r="${s}" fill="#333"/><circle cx="${x + s * .35}" cy="${y - s * .35}" r="${s * .38}" fill="#fff"/>`;
const smile = (x, y, w = 26) => `<path d="M${x - w / 2} ${y} Q${x} ${y + w * .55} ${x + w / 2} ${y}" stroke="#333" stroke-width="5" fill="none" stroke-linecap="round"/>`;
const cloud = (x, y, s = 1) => `<g fill="#ffffff" opacity=".92"><ellipse cx="${x}" cy="${y}" rx="${42 * s}" ry="${20 * s}"/><ellipse cx="${x + 30 * s}" cy="${y + 4 * s}" rx="${32 * s}" ry="${16 * s}"/><ellipse cx="${x - 32 * s}" cy="${y + 6 * s}" rx="${28 * s}" ry="${14 * s}"/></g>`;
const sun = (x = 338, y = 62) => `<g><circle cx="${x}" cy="${y}" r="34" fill="#ffd23f"/><g stroke="#ffb340" stroke-width="7" stroke-linecap="round">${[0,45,90,135,180,225,270,315].map(a=>{const r=a*Math.PI/180;return `<line x1="${x+Math.cos(r)*42}" y1="${y+Math.sin(r)*42}" x2="${x+Math.cos(r)*56}" y2="${y+Math.sin(r)*56}"/>`}).join("")}</g>${eye(x-11,y-3,4.5)}${eye(x+11,y-3,4.5)}${smile(x,y+8,20)}</g>`;

function sceneInner(kind) {
  const skies = { fox:"#aee7ff", rocket:"#2b2a6b", fish:"#7fd8f7", dino:"#b8f0c8", cat:"#ffe3f1", car:"#aee7ff", boat:"#aee7ff", flower:"#fff3b0", bird:"#c8f7ff", house:"#aee7ff", cow:"#c8f7c5", owl:"#3a3a7a" };
  let bg = `<rect width="400" height="400" fill="${skies[kind] || "#aee7ff"}"/>`;
  if (kind === "rocket" || kind === "owl") bg += Array.from({length:26},(_,i)=>`<circle cx="${(i*67)%400}" cy="${(i*43)%300}" r="${2+(i%3)}" fill="#fff"/>`).join("") + `<circle cx="330" cy="70" r="30" fill="#fff3b0"/><circle cx="318" cy="62" r="26" fill="${skies[kind]}"/>`;
  else bg += sun();
  bg += cloud(90, 66) + cloud(250, 44, .7);
  if (kind === "fish" || kind === "boat") bg += `<path d="M0 290 Q60 262 120 290 T240 290 T360 290 T480 290 V400 H0Z" fill="#2bb3e0"/><path d="M0 330 Q60 306 120 330 T240 330 T360 330 T480 330 V400 H0Z" fill="#1d8fc2"/>`;
  else if (kind !== "rocket") bg += `<ellipse cx="70" cy="420" rx="230" ry="120" fill="#7ed957"/><ellipse cx="350" cy="430" rx="240" ry="130" fill="#4fc94f"/>`;
  const c = {
    fox: `<path d="M118 300 Q60 250 92 196 Q140 226 150 282Z" fill="#e8722a"/><path d="M92 196 Q112 214 118 238 Q96 232 92 196Z" fill="#fff"/>
      <ellipse cx="212" cy="292" rx="78" ry="66" fill="#f28c38"/><ellipse cx="212" cy="312" rx="44" ry="42" fill="#fff3e0"/>
      <path d="M146 168 L132 96 L196 132Z" fill="#f28c38"/><path d="M278 168 L292 96 L228 132Z" fill="#f28c38"/>
      <path d="M152 152 L144 114 L182 134Z" fill="#7a3b12"/><path d="M272 152 L280 114 L242 134Z" fill="#7a3b12"/>
      <circle cx="212" cy="196" r="72" fill="#f28c38"/><ellipse cx="212" cy="228" rx="42" ry="34" fill="#fff"/>
      ${eye(182,190,8)}${eye(242,190,8)}<ellipse cx="212" cy="216" rx="13" ry="9" fill="#333"/>${smile(212,232,30)}
      <circle cx="152" cy="222" r="13" fill="#ffb3ba"/><circle cx="272" cy="222" r="13" fill="#ffb3ba"/>`,
    rocket: `<ellipse cx="200" cy="368" rx="150" ry="34" fill="#4a4a9e"/>
      <path d="M200 52 Q262 130 252 248 L148 248 Q138 130 200 52Z" fill="#f4f6fb"/>
      <path d="M200 52 Q232 92 244 140 L156 140 Q168 92 200 52Z" fill="#ff5a5f"/>
      <circle cx="200" cy="186" r="34" fill="#7fd8f7" stroke="#b9c4d6" stroke-width="9"/>${eye(188,182,6)}${eye(212,182,6)}${smile(200,198,24)}
      <path d="M150 222 Q102 262 104 318 L154 282Z" fill="#ff5a5f"/><path d="M250 222 Q298 262 296 318 L246 282Z" fill="#ff5a5f"/>
      <path d="M176 252 Q200 340 224 252 Q212 276 200 276 Q188 276 176 252Z" fill="#ffb340"/>
      <path d="M188 254 Q200 308 212 254Z" fill="#ffd23f"/>`,
    fish: `<path d="M96 210 L30 150 Q52 210 30 272Z" fill="#ff8a3d"/>
      <ellipse cx="208" cy="212" rx="118" ry="82" fill="#ffb340"/>
      <path d="M168 140 Q208 104 252 140 Q208 158 168 140Z" fill="#ff8a3d"/>
      <path d="M150 150 Q128 212 150 276" stroke="#ff8a3d" stroke-width="17" fill="none"/>
      <path d="M206 138 Q186 212 206 288" stroke="#ff8a3d" stroke-width="17" fill="none"/>
      ${eye(262,192,10)}${smile(292,224,30)}<circle cx="238" cy="230" r="14" fill="#ffb3ba"/>
      <circle cx="330" cy="120" r="13" fill="#ffffff88"/><circle cx="356" cy="88" r="9" fill="#ffffff88"/><circle cx="318" cy="72" r="7" fill="#ffffff88"/>
      <path d="M52 400 Q40 340 62 306 Q78 348 70 400Z" fill="#2bb34a"/><path d="M344 400 Q356 336 334 302 Q318 350 326 400Z" fill="#2bb34a"/>`,
    dino: `<path d="M96 300 Q30 286 44 224 Q96 244 128 272Z" fill="#43b581"/>
      <ellipse cx="196" cy="282" rx="86" ry="74" fill="#5ad66f"/><ellipse cx="208" cy="300" rx="46" ry="50" fill="#eaffd0"/>
      <path d="M150 222 L172 186 L194 222Z" fill="#ffb340"/><path d="M196 212 L218 176 L240 212Z" fill="#ffb340"/>
      <circle cx="272" cy="176" r="58" fill="#5ad66f"/><ellipse cx="310" cy="198" rx="40" ry="30" fill="#7ee08a"/>
      ${eye(262,162,9)}<circle cx="326" cy="188" r="5" fill="#2b7a4a"/><path d="M292 214 Q316 226 338 210" stroke="#2b7a4a" stroke-width="5" fill="none" stroke-linecap="round"/>
      <path d="M300 218 l7 14 8-13Z" fill="#fff"/><circle cx="240" cy="196" r="13" fill="#ffb3ba"/>
      <rect x="140" y="338" width="34" height="42" rx="14" fill="#43b581"/><rect x="226" y="338" width="34" height="42" rx="14" fill="#43b581"/>
      <ellipse cx="282" cy="282" rx="16" ry="30" fill="#43b581" transform="rotate(-24 282 282)"/>`,
    cat: `<path d="M292 320 Q356 300 344 236" stroke="#8a7bd8" stroke-width="26" fill="none" stroke-linecap="round"/>
      <ellipse cx="200" cy="300" rx="80" ry="62" fill="#a593e8"/><ellipse cx="200" cy="316" rx="44" ry="40" fill="#efeaff"/>
      <path d="M138 160 L126 88 L192 124Z" fill="#a593e8"/><path d="M262 160 L274 88 L208 124Z" fill="#a593e8"/>
      <path d="M146 142 L140 108 L176 126Z" fill="#ffb3d9"/><path d="M254 142 L260 108 L224 126Z" fill="#ffb3d9"/>
      <circle cx="200" cy="196" r="74" fill="#b3a4f0"/>
      ${eye(170,190,8)}${eye(230,190,8)}<path d="M192 214 h16 l-8 10Z" fill="#ff7aa8"/>${smile(200,232,28)}
      <g stroke="#6b5ca8" stroke-width="4" stroke-linecap="round"><line x1="112" y1="212" x2="152" y2="220"/><line x1="114" y1="234" x2="152" y2="230"/><line x1="288" y1="212" x2="248" y2="220"/><line x1="286" y1="234" x2="248" y2="230"/></g>
      <circle cx="140" cy="226" r="12" fill="#ffb3d9"/><circle cx="260" cy="226" r="12" fill="#ffb3d9"/>`,
    car: `<rect x="58" y="238" width="284" height="78" rx="34" fill="#ff5a5f"/>
      <path d="M112 244 Q136 168 200 164 Q272 168 296 244Z" fill="#ff7a7e"/>
      <path d="M132 236 Q148 184 192 180 L192 236Z" fill="#b8ecff"/><path d="M208 180 Q254 184 274 236 L208 236Z" fill="#b8ecff"/>
      ${eye(164,212,7)}${eye(240,212,7)}${smile(200,268,34)}
      <circle cx="116" cy="318" r="36" fill="#333"/><circle cx="116" cy="318" r="17" fill="#dfe6f2"/>
      <circle cx="288" cy="318" r="36" fill="#333"/><circle cx="288" cy="318" r="17" fill="#dfe6f2"/>
      <circle cx="76" cy="272" r="13" fill="#ffd23f"/><circle cx="328" cy="272" r="13" fill="#ffd23f"/>
      <rect x="30" y="352" width="340" height="16" rx="8" fill="#8a8a9e"/>`,
    boat: `<path d="M200 84 L200 258 L306 258Z" fill="#ffffff"/><path d="M186 120 L186 258 L104 258Z" fill="#ffd23f"/>
      <rect x="194" y="70" width="12" height="196" rx="6" fill="#8a5a2b"/>
      <path d="M206 70 l44 14 -44 16Z" fill="#ff5a5f"/>
      <path d="M66 272 L334 272 L296 338 Q200 362 104 338Z" fill="#e8722a"/>
      <rect x="66" y="262" width="268" height="20" rx="10" fill="#c25a1e"/>
      ${eye(176,306,7)}${eye(224,306,7)}${smile(200,320,28)}`,
    flower: `<path d="M200 400 Q192 300 200 226" stroke="#2bb34a" stroke-width="16" fill="none"/>
      <path d="M198 322 Q130 300 116 248 Q182 252 198 322Z" fill="#43c94f"/><path d="M202 348 Q270 326 284 274 Q218 278 202 348Z" fill="#43c94f"/>
      ${[0,60,120,180,240,300].map(a=>{const r=a*Math.PI/180;return `<ellipse cx="${200+Math.cos(r)*72}" cy="${158+Math.sin(r)*72}" rx="46" ry="34" fill="#ff7aa8" transform="rotate(${a} ${200+Math.cos(r)*72} ${158+Math.sin(r)*72})"/>`}).join("")}
      <circle cx="200" cy="158" r="56" fill="#ffd23f"/>${eye(180,150,8)}${eye(220,150,8)}${smile(200,168,30)}
      <circle cx="158" cy="176" r="11" fill="#ffb3ba"/><circle cx="242" cy="176" r="11" fill="#ffb3ba"/>`,
    bird: `<path d="M116 282 L52 330 L128 330Z" fill="#2b8fd8"/>
      <ellipse cx="208" cy="252" rx="88" ry="96" fill="#4db8ff"/><ellipse cx="216" cy="282" rx="50" ry="60" fill="#eaf7ff"/>
      <path d="M150 220 Q96 262 138 322 Q188 292 186 232Z" fill="#2b8fd8"/>
      <path d="M186 128 Q200 92 228 108 Q210 118 214 140Z" fill="#ff5a5f"/>
      ${eye(238,196,10)}<path d="M282 214 L332 232 L280 252Z" fill="#ffb340"/>
      <circle cx="206" cy="232" r="14" fill="#ffb3ba"/>
      <path d="M186 348 v24 M226 348 v24" stroke="#e08a1f" stroke-width="8" stroke-linecap="round"/>`,
    house: `<rect x="104" y="196" width="192" height="150" rx="10" fill="#fff3d6"/>
      <path d="M78 206 L200 104 L322 206Z" fill="#ff5a5f"/>
      <rect x="262" y="116" width="34" height="58" fill="#c25a1e"/>
      <rect x="176" y="262" width="52" height="84" rx="24" fill="#8a5a2b"/><circle cx="216" cy="306" r="6" fill="#ffd23f"/>
      <rect x="122" y="228" width="42" height="42" rx="10" fill="#b8ecff" stroke="#8a5a2b" stroke-width="6"/>
      <rect x="238" y="228" width="42" height="42" rx="10" fill="#b8ecff" stroke="#8a5a2b" stroke-width="6"/>
      ${eye(143,246,5)}${eye(259,246,5)}${smile(200,240,26)}
      <circle cx="86" cy="338" r="20" fill="#ff7aa8"/><circle cx="322" cy="338" r="20" fill="#ffd23f"/>`,
    cow: `<ellipse cx="200" cy="286" rx="96" ry="72" fill="#fff"/><ellipse cx="156" cy="262" rx="34" ry="26" fill="#5a4a42"/><ellipse cx="252" cy="306" rx="30" ry="24" fill="#5a4a42"/>
      <path d="M128 150 Q100 118 76 132 Q92 168 126 172Z" fill="#ffe9c9"/><path d="M272 150 Q300 118 324 132 Q308 168 274 172Z" fill="#ffe9c9"/>
      <ellipse cx="112" cy="196" rx="34" ry="20" fill="#ffb3d9" transform="rotate(-24 112 196)"/><ellipse cx="288" cy="196" rx="34" ry="20" fill="#ffb3d9" transform="rotate(24 288 196)"/>
      <circle cx="200" cy="196" r="76" fill="#fff"/><ellipse cx="200" cy="240" rx="48" ry="36" fill="#ffc9d9"/>
      ${eye(168,186,8)}${eye(232,186,8)}<circle cx="182" cy="238" r="7" fill="#c25a7a"/><circle cx="218" cy="238" r="7" fill="#c25a7a"/>${smile(200,256,26)}
      <rect x="176" y="262" width="48" height="30" rx="12" fill="#ffd23f"/><circle cx="200" cy="292" r="10" fill="#ffb340"/>`,
    owl: `<path d="M120 348 Q200 322 280 348 L280 368 Q200 344 120 368Z" fill="#8a5a2b"/>
      <ellipse cx="200" cy="238" rx="92" ry="112" fill="#8a6bd8"/><ellipse cx="200" cy="282" rx="54" ry="62" fill="#efeaff"/>
      <path d="M124 150 L104 96 L162 122Z" fill="#8a6bd8"/><path d="M276 150 L296 96 L238 122Z" fill="#8a6bd8"/>
      <circle cx="162" cy="196" r="36" fill="#fff"/><circle cx="238" cy="196" r="36" fill="#fff"/>
      ${eye(162,196,13)}${eye(238,196,13)}<path d="M186 232 h28 l-14 18Z" fill="#ffb340"/>
      <path d="M112 238 Q74 286 112 330 Q140 282 132 244Z" fill="#6b4fc0"/><path d="M288 238 Q326 286 288 330 Q260 282 268 244Z" fill="#6b4fc0"/>`,
  };
  return bg + (c[kind] || c.fox);
}
const sceneSVG = (kind, vb = "0 0 400 400") => `<svg viewBox="${vb}" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${sceneInner(kind)}</svg>`;

const SHAPES = {
  circle: "M50 4 a46 46 0 1 1 -0.1 0Z",
  heart: "M50 88 C20 62 6 44 6 28 C6 12 18 4 30 4 C40 4 47 10 50 18 C53 10 60 4 70 4 C82 4 94 12 94 28 C94 44 80 62 50 88Z",
  diamond: "M50 2 L96 50 L50 98 L4 50Z",
  star: "M50 2 L62 36 L98 38 L70 60 L80 96 L50 74 L20 96 L30 60 L2 38 L38 36Z",
  triangle: "M50 6 L96 90 L4 90Z",
  square: "M10 10 H90 V90 H10Z",
  hexagon: "M50 2 L92 26 V74 L50 98 L8 74 V26Z",
  moon: "M66 4 A46 46 0 1 0 66 96 A36 36 0 1 1 66 4Z",
  flower: "M50 34 a16 16 0 1 1 0.1 0 M50 66 a16 16 0 1 1 0.1 0 M34 50 a16 16 0 1 1 0.1 0 M66 50 a16 16 0 1 1 0.1 0",
};
const shapeSVG = (name, fill, size = 76) => name === "flower"
  ? `<svg viewBox="0 0 100 100" width="${size}" height="${size}" aria-hidden="true">${[0,72,144,216,288].map(deg=>{const r=deg*Math.PI/180;return `<circle cx="${50+Math.cos(r)*27}" cy="${50+Math.sin(r)*27}" r="21" fill="${fill}"/>`}).join("")}<circle cx="50" cy="50" r="17" fill="#ffd23f"/></svg>`
  : `<svg viewBox="0 0 100 100" width="${size}" height="${size}" aria-hidden="true"><path d="${SHAPES[name]}" fill="${fill}" stroke="#00000022" stroke-width="3" stroke-linejoin="round"/><ellipse cx="36" cy="30" rx="13" ry="8" fill="#ffffff55" transform="rotate(-24 36 30)"/></svg>`;
const SHAPE_NAMES = { circle:"lingkaran", heart:"hati", diamond:"belah ketupat", star:"bintang", triangle:"segitiga", square:"persegi", hexagon:"segi enam", moon:"bulan", flower:"bunga" };

const FACES = {
  pig: `<circle cx="50" cy="54" r="40" fill="#ffb3d9"/><path d="M22 30 L16 8 L40 20Z" fill="#ffb3d9"/><path d="M78 30 L84 8 L60 20Z" fill="#ffb3d9"/><ellipse cx="50" cy="62" rx="17" ry="13" fill="#ff8fc0"/><circle cx="44" cy="62" r="3.4" fill="#c25a7a"/><circle cx="56" cy="62" r="3.4" fill="#c25a7a"/>${eye(34,44,5)}${eye(66,44,5)}`,
  cow: `<circle cx="50" cy="54" r="40" fill="#fff"/><ellipse cx="30" cy="34" rx="15" ry="11" fill="#5a4a42"/><path d="M18 26 Q6 12 2 22 Q10 36 20 36Z" fill="#ffe9c9"/><path d="M82 26 Q94 12 98 22 Q90 36 80 36Z" fill="#ffe9c9"/><ellipse cx="50" cy="70" rx="20" ry="15" fill="#ffc9d9"/><circle cx="43" cy="70" r="3.4" fill="#c25a7a"/><circle cx="57" cy="70" r="3.4" fill="#c25a7a"/>${eye(34,48,5)}${eye(66,48,5)}`,
  lion: `${[0,45,90,135,180,225,270,315].map(a=>{const r=a*Math.PI/180;return `<circle cx="${50+Math.cos(r)*38}" cy="${52+Math.sin(r)*38}" r="15" fill="#e8722a"/>`}).join("")}<circle cx="50" cy="52" r="36" fill="#ffd23f"/>${eye(37,47,5)}${eye(63,47,5)}<path d="M44 60 h12 l-6 7Z" fill="#c25a1e"/>${smile(50,70,20)}`,
  frog: `<circle cx="50" cy="58" r="38" fill="#5ad66f"/><circle cx="30" cy="26" r="15" fill="#5ad66f"/><circle cx="70" cy="26" r="15" fill="#5ad66f"/><circle cx="30" cy="26" r="10" fill="#fff"/><circle cx="70" cy="26" r="10" fill="#fff"/>${eye(30,26,5.5)}${eye(70,26,5.5)}${smile(50,64,34)}<circle cx="26" cy="64" r="8" fill="#ffb3ba"/><circle cx="74" cy="64" r="8" fill="#ffb3ba"/>`,
  cat: `<path d="M24 36 L18 8 L44 24Z" fill="#a593e8"/><path d="M76 36 L82 8 L56 24Z" fill="#a593e8"/><circle cx="50" cy="56" r="39" fill="#b3a4f0"/>${eye(35,50,5)}${eye(65,50,5)}<path d="M45 62 h10 l-5 6Z" fill="#ff7aa8"/>${smile(50,72,20)}`,
  bear: `<circle cx="24" cy="26" r="15" fill="#b07a45"/><circle cx="76" cy="26" r="15" fill="#b07a45"/><circle cx="24" cy="26" r="7" fill="#e8c39a"/><circle cx="76" cy="26" r="7" fill="#e8c39a"/><circle cx="50" cy="56" r="39" fill="#c98d54"/><ellipse cx="50" cy="68" rx="18" ry="14" fill="#e8c39a"/>${eye(35,48,5)}${eye(65,48,5)}<ellipse cx="50" cy="62" rx="7" ry="5" fill="#5a3a1e"/>${smile(50,72,20)}`,
  panda: `<circle cx="24" cy="26" r="15" fill="#333"/><circle cx="76" cy="26" r="15" fill="#333"/><circle cx="50" cy="56" r="39" fill="#fff"/><ellipse cx="34" cy="48" rx="11" ry="14" fill="#333" transform="rotate(-18 34 48)"/><ellipse cx="66" cy="48" rx="11" ry="14" fill="#333" transform="rotate(18 66 48)"/>${eye(34,48,4.5)}${eye(66,48,4.5)}<ellipse cx="50" cy="64" rx="7" ry="5" fill="#333"/>${smile(50,74,20)}`,
  chick: `<path d="M42 18 Q50 2 58 18 Q50 12 42 18Z" fill="#ffb340"/><circle cx="50" cy="56" r="39" fill="#ffe873"/>${eye(35,50,5)}${eye(65,50,5)}<path d="M40 62 L60 62 L50 76Z" fill="#ff8a3d"/><circle cx="26" cy="66" r="8" fill="#ffb3ba"/><circle cx="74" cy="66" r="8" fill="#ffb3ba"/>`,
};
const faceSVG = (name) => `<svg viewBox="0 0 100 100" aria-hidden="true">${FACES[name]}</svg>`;
const FACE_NAMES = { pig:"babi", cow:"sapi", lion:"singa", frog:"katak", cat:"kucing", bear:"beruang", panda:"panda", chick:"anak ayam" };

/* ================= STATE & SUARA ================= */
const GAMES = [
  { id:"jigsaw", name:"Susun Jigsaw", art:"fox", instruction:"Seret potongan dari nampan kanan ke papan. Bisa juga sentuh potongan, lalu sentuh tempatnya." },
  { id:"match", name:"Cocokkan Bentuk", art:"match", instruction:"Seret bentuk dari nampan kuning ke lubang yang sama di gambar." },
  { id:"part", name:"Susun Bagian", art:"dino", instruction:"Seret bagian tubuh ke bayangan hewan sampai hewannya utuh!" },
  { id:"path", name:"Cari Jalan", art:"path", instruction:"Sentuh petak berikutnya untuk berjalan sampai ke bintang. Hati-hati pohon!" },
  { id:"sudoku", name:"Sudoku Hewan", art:"sudoku", instruction:"Pilih wajah hewan, lalu sentuh kotak kosong. Setiap baris dan kolom harus beda semua." },
  { id:"clock", name:"Putar Gambar", art:"cow", instruction:"Sentuh potongan untuk memutarnya sampai gambarnya utuh dan benar." },
];
let state = { sound:true, games:{} };
try { const s = JSON.parse(localStorage.getItem("puzzle-pals-v2")); if (s && s.games) state = s; } catch {}
for (const g of GAMES) state.games[g.id] ||= { unlocked:1, stars:{} };
const save = () => localStorage.setItem("puzzle-pals-v2", JSON.stringify(state));
const doneCount = (id) => Object.keys(state.games[id].stars).length;
const totalStars = () => GAMES.reduce((n,g)=>n+Object.values(state.games[g.id].stars).reduce((a,b)=>a+b,0),0);

let audioCtx = null;
function tone(freq, t0, dur, type="sine", vol=.16) {
  if (!state.sound) return;
  try {
    audioCtx ||= new (window.AudioContext || window.webkitAudioContext)();
    const o = audioCtx.createOscillator(), g = audioCtx.createGain();
    o.type = type; o.frequency.value = freq;
    g.gain.setValueAtTime(vol, audioCtx.currentTime + t0);
    g.gain.exponentialRampToValueAtTime(.001, audioCtx.currentTime + t0 + dur);
    o.connect(g).connect(audioCtx.destination);
    o.start(audioCtx.currentTime + t0); o.stop(audioCtx.currentTime + t0 + dur);
  } catch {}
}
const sfx = {
  good: () => { tone(660,0,.14); tone(880,.1,.2); },
  bad: () => tone(220,0,.22,"triangle",.1),
  tap: () => tone(520,0,.07,"triangle",.08),
  win: () => [523,659,784,1047].forEach((f,i)=>tone(f,i*.13,.3)),
};

/* ================= LOADING DINO 3D ================= */
let dinoAnim = null;
async function startDino(canvas = $("dino-canvas"), W = 280, H = 210) {
  if (!canvas) return;
  if (canvas.id === "dino-canvas") $("dino-fallback").innerHTML = sceneSVG("dino");
  try {
    const THREE = await import("./vendor/three.module.min.js");
    const renderer = new THREE.WebGLRenderer({ canvas, alpha:true, antialias:true });
    renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
    renderer.setSize(W, H, false);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    const scene = new THREE.Scene();
    const cam = new THREE.PerspectiveCamera(34, W/H, .1, 50);
    cam.position.set(.05, 1.25, 6.7); cam.lookAt(.15, .85, 0);
    scene.add(new THREE.HemisphereLight(0xeaffff, 0x6b4fc0, 1.8));
    const key = new THREE.DirectionalLight(0xffffff, 2.4); key.position.set(3, 5, 5); scene.add(key);
    const rim = new THREE.DirectionalLight(0xffd23f, 1.2); rim.position.set(-4, 2, -3); scene.add(rim);
    const mat = (c, roughness=.58) => new THREE.MeshStandardMaterial({ color:c, roughness, metalness:.02 });
    const make = (geo, material, pos, scale) => {
      const m = new THREE.Mesh(geo, material); m.position.set(...pos); if (scale) m.scale.set(...scale); return m;
    };
    const dino = new THREE.Group();
    const green = mat(0x45c96a), darkGreen = mat(0x269d61), bellyMat = mat(0xfff1c7),
      mint = mat(0x8be58a), orange = mat(0xffa83d), pink = mat(0xff9fb7), black = mat(0x24243a),
      white = mat(0xffffff), tooth = mat(0xfff8dc);
    const body = make(new THREE.SphereGeometry(1.05, 32, 24), green, [0,.94,0], [1.18,.98,.92]); dino.add(body);
    const belly = make(new THREE.SphereGeometry(.78, 28, 20), bellyMat, [.28,.82,.58], [.88,.92,.52]); dino.add(belly);
    const neck = make(new THREE.SphereGeometry(.58, 26, 20), green, [.7,1.55,0], [1,.95,.9]); dino.add(neck);
    const head = make(new THREE.SphereGeometry(.72, 32, 24), green, [1.12,2.04,0], [1.03,1,.92]); dino.add(head);
    const snout = make(new THREE.SphereGeometry(.43, 26, 18), mint, [1.68,1.86,0], [1.22,.7,.9]); dino.add(snout);
    const jaw = make(new THREE.SphereGeometry(.28, 22, 16), bellyMat, [1.78,1.70,0], [1.05,.48,.78]); dino.add(jaw);
    // Eyes have white sclera, glossy pupils, and catchlights.
    for (const z of [-.33,.33]) {
      dino.add(make(new THREE.SphereGeometry(.16,18,14), white, [1.56,2.28,z*1.25]));
      dino.add(make(new THREE.SphereGeometry(.085,16,12), black, [1.67,2.29,z*1.34]));
      dino.add(make(new THREE.SphereGeometry(.026,10,8), white, [1.73,2.35,z*1.38]));
      dino.add(make(new THREE.SphereGeometry(.13,16,12), pink, [1.43,1.92,z*1.42], [.7,.45,.3]));
    }
    // Friendly smile, nostrils, and tiny teeth.
    dino.add(make(new THREE.TorusGeometry(.18,.025,8,16,Math.PI), black, [1.96,1.75,.01], [1,.8,.7]));
    for (const z of [-.18,.18]) dino.add(make(new THREE.SphereGeometry(.035,10,8), black, [1.99,1.99,z]));
    for (const z of [-.16,.16]) { const t=make(new THREE.ConeGeometry(.045,.12,8), tooth, [1.92,1.61,z]); t.rotation.z=Math.PI; dino.add(t); }
    // Orange back plates give silhouette and depth.
    for (let i=0;i<6;i++) {
      const plate = make(new THREE.ConeGeometry(.16-i*.012,.42-i*.025,10), orange, [.68-i*.28,2.25-i*.13,0]);
      plate.rotation.z = Math.PI/2; dino.add(plate);
    }
    // Tail uses overlapping tapered segments instead of one blunt cone.
    const tail = new THREE.Group();
    for (let i=0;i<4;i++) {
      const seg = make(new THREE.SphereGeometry(.42-i*.085,20,14), darkGreen, [-1.05-i*.38,.82-i*.08,0], [1.7,.72,.7]);
      seg.rotation.z = -.18-i*.08; tail.add(seg);
    }
    dino.add(tail);
    const legs=[];
    for (const z of [-.42,.42]) {
      const leg = make(new THREE.CylinderGeometry(.25,.32,.78,18), darkGreen, [z>.0?.48:-.45,.30,z]);
      const foot = make(new THREE.SphereGeometry(.28,18,12), mint, [.48+(z>.0?.08:-.08),-.02,z+.08], [1.2,.45,1.35]);
      dino.add(leg,foot); legs.push(leg,foot);
      const arm = make(new THREE.CylinderGeometry(.11,.16,.58,14), darkGreen, [.96,1.12,z*1.5]);
      arm.rotation.z = -.72; dino.add(arm);
      for (const dz of [-.07,0,.07]) dino.add(make(new THREE.ConeGeometry(.025,.16,8), tooth, [.98, .83, z*1.5+dz]));
    }
    scene.add(dino);
    $("dino-fallback").style.display = "none";
    const t0 = performance.now();
    const loop = (t) => {
      const s = (t-t0)/1000;
      dino.rotation.y = -.34 + Math.sin(s*1.35)*.28;
      dino.rotation.z = reduced ? 0 : Math.sin(s*1.8)*.025;
      dino.position.y = reduced ? 0 : Math.abs(Math.sin(s*2.7))*.16;
      tail.rotation.y = reduced ? 0 : Math.sin(s*3.8)*.18;
      legs.forEach((part,i) => { if (!reduced) part.rotation.x = Math.sin(s*3.2+i)*.035; });
      renderer.render(scene,cam);
      dinoAnim=requestAnimationFrame(loop);
    };
    dinoAnim=requestAnimationFrame(loop);
  } catch { /* fallback SVG tetap tampil */ }
}
function showLoading(text, ms) {
  return new Promise((res) => {
    const el = $("loading");
    $("loading-text").textContent = text;
    el.classList.remove("fade"); el.style.display = "grid";
    const fill = $("load-fill"); fill.style.width = "12%";
    requestAnimationFrame(()=> fill.style.width = "92%");
    setTimeout(() => {
      fill.style.width = "100%";
      setTimeout(() => { el.classList.add("fade"); setTimeout(()=>{ el.style.display="none"; }, reduced?30:460); res(); }, 90);
    }, ms);
  });
}

/* ================= NAVIGASI ================= */
let cur = { game:null, level:1, mistakes:0, hints:0 };
function showScreen(name) {
  for (const s of ["home","levels","game"]) $("screen-"+s).hidden = s !== name;
}
function cardArt(game) {
  if (game.art === "match") return `<svg viewBox="0 0 400 300" aria-hidden="true"><rect width="400" height="300" fill="#b8f0c8"/><rect x="52" y="70" width="52" height="190" rx="16" fill="#8a5a2b"/><circle cx="78" cy="66" r="58" fill="#2bb34a"/><rect x="252" y="70" width="52" height="190" rx="16" fill="#8a5a2b"/><circle cx="278" cy="66" r="58" fill="#2bb34a"/><path d="${SHAPES.heart}" transform="translate(238 118) scale(0.8)" fill="#3a2a1a"/><rect x="60" y="238" width="280" height="46" rx="23" fill="#ffe873" stroke="#fff" stroke-width="5"/><path d="${SHAPES.diamond}" transform="translate(96 242) scale(0.38)" fill="#e8722a"/><path d="${SHAPES.heart}" transform="translate(176 242) scale(0.38)" fill="#ff5a5f"/><path d="${SHAPES.circle}" transform="translate(256 242) scale(0.38)" fill="#2b8fd8"/></svg>`;
  if (game.art === "path") return `<svg viewBox="0 0 400 300" aria-hidden="true"><rect width="400" height="300" fill="#a8e6ff"/><path d="M40 250 H150 V150 H260 V70 H360" stroke="#ffe873" stroke-width="52" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M40 250 H150 V150 H260 V70 H360" stroke="#fff" stroke-width="6" fill="none" stroke-dasharray="2 26" stroke-linecap="round"/><text x="18" y="272" font-size="54">🏠</text><text x="322" y="92" font-size="54">⭐</text><text x="118" y="178" font-size="48">🦕</text><circle cx="320" cy="220" r="34" fill="#2bb34a"/><rect x="310" y="238" width="20" height="42" fill="#8a5a2b"/></svg>`;
  if (game.art === "sudoku") return `<svg viewBox="0 0 400 300" aria-hidden="true"><rect width="400" height="300" fill="#ffe9f4"/>${["pig","cow","lion","frog","cat","bear","panda","chick","pig"].map((f,i)=>`<g transform="translate(${58+(i%3)*104} ${18+Math.floor(i/3)*92})"><rect width="92" height="84" rx="18" fill="#fff"/>${FACES[f].replace('viewBox','data-vb') ? `<g transform="translate(8 4) scale(0.76)">${FACES[f]}</g>` : ""}</g>`).join("")}</svg>`;
  return sceneSVG(game.art, "0 30 400 320");
}
function renderHome() {
  $("total-stars").textContent = totalStars();
  const order = [GAMES[0], [GAMES[1], GAMES[2]], GAMES[3], [GAMES[4], GAMES[5]]];
  $("carousel").innerHTML = order.map(item => {
    const card = (g, size) => `<button type="button" class="game-card ${size}" data-game="${g.id}" aria-label="${g.name}, selesai ${doneCount(g.id)} dari 10 level">
      <span class="card-art">${cardArt(g)}<span class="card-progress">${doneCount(g.id)}/10</span></span>
      <span class="card-name">${g.name}</span></button>`;
    return Array.isArray(item) ? `<div class="card-col">${item.map(g=>card(g,"small")).join("")}</div>` : card(item, "big");
  }).join("");
  document.querySelectorAll("[data-game]").forEach(b => b.onclick = () => { sfx.tap(); openLevels(b.dataset.game); });
}
const LEVEL_THUMB = {
  jigsaw: (lv) => sceneSVG(JIGSAW_LEVELS[lv-1].kind, "40 40 320 320"),
  match: (lv) => `<svg viewBox="0 0 400 300">${matchSceneBg(MATCH_LEVELS[lv-1].theme)}</svg>`,
  part: (lv) => animalSVG(PART_LEVELS[lv-1], null, true),
  path: (lv) => `<svg viewBox="0 0 400 300"><rect width="400" height="300" fill="${PATH_THEMES[lv-1].sky}"/><path d="M40 250 H${120+lv*8} V150 H${240+lv*6} V70 H360" stroke="#ffe873" stroke-width="46" fill="none" stroke-linecap="round" stroke-linejoin="round"/><text x="16" y="274" font-size="52">🏠</text><text x="320" y="94" font-size="52">⭐</text></svg>`,
  sudoku: (lv) => `<svg viewBox="0 0 400 300"><rect width="400" height="300" fill="#ffe9f4"/>${sudokuFaces(lv).map((f,i)=>`<g transform="translate(${66+(i%2)*150} ${22+Math.floor(i/2)*140})"><rect width="118" height="118" rx="24" fill="#fff"/><g transform="translate(12 10) scale(0.94)">${FACES[f]}</g></g>`).join("")}</svg>`,
  clock: (lv) => sceneSVG(CLOCK_LEVELS[lv-1].kind, "40 40 320 320"),
};
function openLevels(gameId) {
  cur.game = gameId;
  const g = GAMES.find(x=>x.id===gameId), st = state.games[gameId];
  $("levels-title").textContent = g.name;
  $("levels-progress").textContent = `Selesai ${doneCount(gameId)} dari 10 level · ⭐ ${Object.values(st.stars).reduce((a,b)=>a+b,0)}`;
  $("level-grid").innerHTML = Array.from({length:10},(_,i)=>{
    const lv = i+1, locked = lv > st.unlocked, stars = st.stars[lv] || 0;
    return `<button type="button" class="level-card ${locked?"locked":""}" data-level="${lv}" ${locked?"disabled":""}
      aria-label="Level ${lv}${locked?", terkunci":stars?", selesai":""}">
      <span class="thumb">${LEVEL_THUMB[gameId](lv)}</span>
      <span class="level-num">${lv}</span>
      ${stars?`<span class="level-check">✓</span><span class="level-stars">${"⭐".repeat(stars)}</span>`:""}
      ${locked?`<span class="level-lock"><svg viewBox="0 0 64 72" aria-hidden="true"><path d="M16 32 V22 a16 16 0 0 1 32 0 V32" fill="none" stroke="#c9d4e2" stroke-width="9"/><rect x="8" y="30" width="48" height="38" rx="11" fill="#ffd23f" stroke="#e0a81f" stroke-width="4"/><circle cx="32" cy="46" r="6" fill="#8a5a00"/><rect x="29" y="48" width="6" height="11" rx="3" fill="#8a5a00"/></svg></span>`:""}
    </button>`;
  }).join("");
  document.querySelectorAll("[data-level]").forEach(b => b.onclick = () => startLevel(gameId, +b.dataset.level));
  showScreen("levels");
}
async function startLevel(gameId, level) {
  cur = { game:gameId, level, mistakes:0, hints:0 };
  const g = GAMES.find(x=>x.id===gameId);
  await showLoading(`${g.name} · Level ${level}`, reduced ? 150 : 600);
  $("game-title").textContent = `${g.name} · Level ${level}`;
  $("game-instruction").textContent = g.instruction;
  showScreen("game");
  RENDER[gameId](level);
  say(`${g.name} level ${level}. ${g.instruction}`);
}
function winLevel() {
  const { game, level, mistakes, hints } = cur;
  const stars = mistakes + hints <= 1 ? 3 : mistakes + hints <= 4 ? 2 : 1;
  const st = state.games[game];
  st.stars[level] = Math.max(st.stars[level] || 0, stars);
  st.unlocked = Math.min(10, Math.max(st.unlocked, level + 1));
  save(); sfx.win(); confetti();
  $("win-stars").textContent = "⭐".repeat(stars) + "☆".repeat(3 - stars);
  $("win-text").textContent = level === 10 ? "Kamu menyelesaikan semua level! 🏆" : `Level ${level} selesai! Level ${level+1} terbuka.`;
  $("win-next").hidden = level === 10;
  const d = $("win-dialog"); if (!d.open) d.showModal();
  say(`Hebat! Level ${level} selesai, dapat ${stars} bintang.`);
}
function confetti() {
  if (reduced) return;
  const box = $("confetti"), colors = ["#ff5a5f","#ffd23f","#2bb3a3","#5b8def","#ff7aa8"];
  box.innerHTML = Array.from({length:70},(_,i)=>
    `<span class="confetti-bit" style="left:${Math.random()*100}%;background:${colors[i%5]};animation-delay:${Math.random()*.5}s"></span>`).join("");
  setTimeout(()=> box.innerHTML = "", 3000);
}
const wrong = (el, msg) => { cur.mistakes++; sfx.bad(); if (el) { el.classList.remove("shake"); void el.offsetWidth; el.classList.add("shake"); } if (msg) say(msg); };
const right = (msg) => { sfx.good(); if (msg) say(msg); };

/* Drag/tap/keyboard bersama: piece [data-piece], target [data-target] */
let dragAbort = null;
function wireDrag(stage, onDrop) {
  dragAbort?.abort(); dragAbort = new AbortController();
  const sig = { signal: dragAbort.signal };
  let selected = null, drag = null, suppressClick = 0;
  const select = (el) => {
    stage.querySelectorAll(".selected").forEach(e=>e.classList.remove("selected"));
    selected = el; if (el) el.classList.add("selected");
  };
  stage.addEventListener("pointerdown", (e) => {
    const p = e.target.closest("[data-piece]"); if (!p) return;
    drag = { el:p, x:e.clientX, y:e.clientY, ghost:null };
  }, sig);
  stage.addEventListener("pointermove", (e) => {
    if (!drag) return;
    if (!drag.ghost && Math.hypot(e.clientX-drag.x, e.clientY-drag.y) > 10) {
      drag.ghost = drag.el.cloneNode(true);
      drag.ghost.classList.add("drag-ghost");
      drag.ghost.style.width = drag.el.offsetWidth + "px";
      document.body.appendChild(drag.ghost);
    }
    if (drag.ghost) { drag.ghost.style.left = e.clientX+"px"; drag.ghost.style.top = e.clientY+"px"; }
  }, sig);
  stage.addEventListener("pointerup", (e) => {
    if (!drag) return;
    const wasDrag = !!drag.ghost, el = drag.el;
    drag.ghost?.remove(); drag = null;
    if (wasDrag) {
      suppressClick = Date.now();
      const t = document.elementFromPoint(e.clientX, e.clientY)?.closest?.("[data-target]");
      if (t && stage.contains(t)) onDrop(el.dataset.piece, t.dataset.target, el, t);
      else select(el);
    }
  }, sig);
  stage.addEventListener("click", (e) => {
    if (Date.now() - suppressClick < 250) return;
    const p = e.target.closest("[data-piece]");
    const t = e.target.closest("[data-target]");
    if (p) { sfx.tap(); select(selected === p ? null : p); if (selected) say("Dipilih. Sekarang sentuh tempatnya."); return; }
    if (t && selected) { const el = selected; select(null); onDrop(el.dataset.piece, t.dataset.target, el, t); }
  }, sig);
  return { clearSelection: () => select(null) };
}

/* ================= 1. JIGSAW ================= */
const JIGSAW_LEVELS = [
  {kind:"fox",grid:2},{kind:"rocket",grid:2},{kind:"fish",grid:3},{kind:"dino",grid:3},{kind:"cat",grid:3},
  {kind:"car",grid:3},{kind:"boat",grid:4},{kind:"flower",grid:4},{kind:"bird",grid:4},{kind:"house",grid:4},
];
function jigsawTab(row, col, grid, side) {
  if (side === "top") return row === 0 ? 0 : ((row + col) % 2 ? 1 : -1);
  if (side === "right") return col === grid - 1 ? 0 : ((row + col) % 2 ? -1 : 1);
  if (side === "bottom") return row === grid - 1 ? 0 : ((row + col) % 2 ? -1 : 1);
  return col === 0 ? 0 : ((row + col) % 2 ? 1 : -1);
}
function jigsawPath(row, col, grid) {
  const t = (side) => jigsawTab(row, col, grid, side);
  let d = "M0 0 L35 0";
  d += t("top") ? ` C35 ${-t("top") * 10} 42 ${-t("top") * 14} 50 ${-t("top") * 14} C58 ${-t("top") * 14} 65 ${-t("top") * 10} 65 0` : " L65 0";
  d += " L100 0 L100 35";
  d += t("right") ? ` C${100 + t("right") * 10} 35 ${100 + t("right") * 14} 42 ${100 + t("right") * 14} 50 C${100 + t("right") * 14} 58 ${100 + t("right") * 10} 65 100 65` : " L100 65";
  d += " L100 100 L65 100";
  d += t("bottom") ? ` C65 ${100 + t("bottom") * 10} 58 ${100 + t("bottom") * 14} 50 ${100 + t("bottom") * 14} C42 ${100 + t("bottom") * 14} 35 ${100 + t("bottom") * 10} 35 100` : " L35 100";
  d += " L0 100 L0 65";
  d += t("left") ? ` C${-t("left") * 10} 65 ${-t("left") * 14} 58 ${-t("left") * 14} 50 C${-t("left") * 14} 42 ${-t("left") * 10} 35 0 35` : " L0 35";
  return `${d} Z`;
}
function jigsawPieceSVG(kind, i, grid, outline = true) {
  const row = Math.floor(i / grid), col = i % grid, cell = 400 / grid;
  const path = jigsawPath(row, col, grid);
  const x = col * cell, y = row * cell, scale = 100 / cell;
  return `<svg viewBox="-16 -16 132 132" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
    <defs><clipPath id="jig-clip-${grid}-${i}"><path d="${path}"/></clipPath></defs>
    <g clip-path="url(#jig-clip-${grid}-${i})" transform="scale(${scale}) translate(${-x} ${-y})">${sceneInner(kind)}</g>
    ${outline ? `<path d="${path}" fill="none" stroke="#553d2a" stroke-width="2.4" stroke-linejoin="round"/>` : ""}
  </svg>`;
}
function jigsawSlotSVG(row, col, grid) {
  return `<svg viewBox="-16 -16 132 132" aria-hidden="true"><path d="${jigsawPath(row,col,grid)}" fill="#ffffff1f" stroke="#ffffffcc" stroke-width="2.4" stroke-dasharray="4 3"/></svg>`;
}
function renderJigsaw(level) {
  const { kind, grid } = JIGSAW_LEVELS[level-1], n = grid*grid, r = rng(level*777+grid);
  const order = shuffle([...Array(n).keys()], r);
  const pieceSVG = (i) => jigsawPieceSVG(kind, i, grid);
  $("game-stage").innerHTML = `
    <div class="side-tools">
      <button type="button" class="tool-btn" id="jig-picture"><span class="ic">🖼️</span>Gambar</button>
      <button type="button" class="tool-btn" id="jig-hint"><span class="ic">🔍</span>Petunjuk</button>
    </div>
    <div class="jigsaw-wrap">
      <div class="jigsaw-board"><div class="jigsaw-inner" id="jig-board">
        <div class="jigsaw-guide">${sceneSVG(kind)}</div>
        ${[...Array(n).keys()].map(i=>`<button type="button" class="jigsaw-slot" data-target="${i}" aria-label="Tempat potongan ${i+1}"
          style="left:${(i%grid)*100/grid}%;top:${Math.floor(i/grid)*100/grid}%;width:${100/grid}%;height:${100/grid}%">${jigsawSlotSVG(Math.floor(i/grid), i%grid, grid)}</button>`).join("")}
        <div class="jigsaw-full" id="jig-full" hidden>${sceneSVG(kind)}</div>
      </div></div>
      <div class="jigsaw-tray" id="jig-tray" aria-label="Nampan potongan">
        ${order.map(i=>`<button type="button" class="piece" data-piece="${i}" aria-label="Potongan puzzle">${pieceSVG(i)}</button>`).join("")}
      </div>
    </div>`;
  let placed = 0;
  const stage = $("game-stage");
  wireDrag(stage, (piece, target, el, t) => {
    if (piece === target) {
      t.innerHTML = pieceSVG(+piece); t.classList.add("pop"); t.removeAttribute("data-target");
      el.remove(); placed++; right(`Benar! ${placed} dari ${n} potongan terpasang.`);
      if (placed === n) setTimeout(winLevel, 450);
    } else wrong(el, "Belum tepat, coba tempat lain ya.");
  });
  $("jig-picture").onclick = () => { const f = $("jig-full"); f.hidden = !f.hidden; sfx.tap(); say(f.hidden ? "Gambar disembunyikan." : "Ini gambar utuhnya."); };
  $("jig-hint").onclick = () => {
    cur.hints++;
    const first = stage.querySelector("[data-piece]");
    if (!first) return;
    const slot = stage.querySelector(`[data-target="${first.dataset.piece}"]`);
    first.classList.add("hint-glow"); slot?.classList.add("hint-glow");
    say("Petunjuk: potongan yang bercahaya masuk ke tempat yang bercahaya.");
    setTimeout(()=>{ first.classList.remove("hint-glow"); slot?.classList.remove("hint-glow"); }, 2200);
  };
}

/* ================= 2. COCOKKAN BENTUK ================= */
const MATCH_LEVELS = [
  {theme:"hutan",count:3},{theme:"pantai",count:3},{theme:"taman",count:4},{theme:"peternakan",count:4},{theme:"salju",count:4},
  {theme:"laut",count:5},{theme:"hutan",count:5},{theme:"pantai",count:5},{theme:"taman",count:6},{theme:"peternakan",count:6},
];
function matchSceneBg(theme) {
  const sky = { hutan:"#b8ecff", pantai:"#aee7ff", taman:"#fff3b0", peternakan:"#c8f7c5", salju:"#dff2ff", laut:"#7fd8f7" }[theme];
  let s = `<rect width="400" height="300" fill="${sky}"/>` + cloud(80,44,.8) + cloud(300,36,.65);
  if (theme === "hutan" || theme === "taman") {
    s += `<rect y="218" width="400" height="82" fill="#7ed957"/>`;
    for (const x of [36,150,268,352]) s += `<rect x="${x}" y="96" width="34" height="140" rx="12" fill="#8a5a2b"/><circle cx="${x+17}" cy="82" r="52" fill="#2bb34a"/><circle cx="${x-16}" cy="108" r="34" fill="#43c94f"/>`;
    if (theme === "taman") s += [40,120,300,366].map((x,i)=>`<circle cx="${x}" cy="${262+(i%2)*18}" r="11" fill="${["#ff7aa8","#ffd23f","#ff5a5f","#a593e8"][i]}"/><rect x="${x-2}" y="${268+(i%2)*18}" width="5" height="22" fill="#2bb34a"/>`).join("");
  } else if (theme === "pantai" || theme === "laut") {
    s += `<rect y="150" width="400" height="76" fill="#2bb3e0"/><path d="M0 226 Q60 206 120 226 T240 226 T360 226 T480 226 V300 H0Z" fill="#ffe3a3"/>`;
    s += `<path d="M322 226 Q330 160 306 122" stroke="#8a5a2b" stroke-width="13" fill="none"/><path d="M306 122 Q262 92 228 116 M306 122 Q322 82 362 88 M306 122 Q352 104 378 132" stroke="#2bb34a" stroke-width="13" fill="none" stroke-linecap="round"/>`;
    if (theme === "laut") s += `<text x="36" y="196" font-size="44">🐠</text><text x="300" y="196" font-size="40">🐢</text>`;
  } else if (theme === "peternakan") {
    s += `<rect y="216" width="400" height="84" fill="#7ed957"/><rect x="268" y="118" width="104" height="104" fill="#e05252"/><path d="M256 122 L320 66 L384 122Z" fill="#b03a3a"/><rect x="298" y="164" width="44" height="58" fill="#fff"/><path d="M298 164 L342 222 M342 164 L298 222" stroke="#e05252" stroke-width="7"/>`;
    s += [20,90,160].map(x=>`<rect x="${x}" y="206" width="10" height="42" fill="#c98d54"/>`).join("") + `<rect x="8" y="218" width="210" height="9" fill="#c98d54"/>`;
  } else { /* salju */
    s += `<rect y="222" width="400" height="78" fill="#ffffff"/>`;
    for (const x of [46,330]) s += `<path d="M${x} 226 L${x+34} 128 L${x+68} 226Z" fill="#2b8f6e"/><path d="M${x+12} 168 L${x+34} 104 L${x+56} 168Z" fill="#35a87e"/>`;
    s += `<circle cx="196" cy="238" r="30" fill="#fff" stroke="#d6ecff" stroke-width="4"/><circle cx="196" cy="196" r="21" fill="#fff" stroke="#d6ecff" stroke-width="4"/>${eye(189,192,3.4)}${eye(203,192,3.4)}<path d="M196 198 l18 4 -18 5Z" fill="#ff8a3d"/>`;
  }
  return s;
}
function renderMatch(level) {
  const { theme, count } = MATCH_LEVELS[level-1], r = rng(level*331+7);
  const shapes = shuffle(Object.keys(SHAPES), r).slice(0, count);
  const colors = ["#ff5a5f","#ffb340","#2bb3a3","#5b8def","#ff7aa8","#a593e8"];
  const spots = count <= 3 ? [[20,46],[50,36],[80,46]] : count === 4 ? [[15,44],[38,34],[62,44],[86,34]]
    : count === 5 ? [[14,46],[32,34],[50,46],[68,34],[87,46]] : [[12,42],[27,32],[42,42],[58,32],[73,42],[88,32]];
  const trayOrder = shuffle(shapes.map((s,i)=>({s,c:colors[i]})), r);
  $("game-stage").innerHTML = `<div class="scene">
    <svg class="bg" viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${matchSceneBg(theme)}</svg>
    ${shapes.map((s,i)=>`<button type="button" class="target" data-target="${s}" aria-label="Lubang bentuk ${SHAPE_NAMES[s]}"
      style="left:${spots[i][0]}%;top:${spots[i][1]}%">${shapeSVG(s, "#3a2a1acc", 84)}</button>`).join("")}
    <div class="tray-pill" aria-label="Nampan bentuk">
      ${trayOrder.map(({s,c})=>`<button type="button" class="piece" data-piece="${s}" aria-label="Bentuk ${SHAPE_NAMES[s]}">${shapeSVG(s,c,72)}</button>`).join("")}
    </div></div>`;
  let placed = 0;
  wireDrag($("game-stage"), (piece, target, el, t) => {
    if (piece === target) {
      const color = trayOrder.find(x=>x.s===piece).c;
      t.innerHTML = shapeSVG(piece, color, 88); t.classList.add("pop"); t.removeAttribute("data-target");
      el.remove(); placed++; right(`Benar, ${SHAPE_NAMES[piece]}! ${placed} dari ${count}.`);
      if (placed === count) setTimeout(winLevel, 450);
    } else wrong(el, `Itu lubang ${SHAPE_NAMES[target]}, bukan ${SHAPE_NAMES[piece]}.`);
  });
}

/* ================= 3. SUSUN BAGIAN ================= */
const PART_LEVELS = [
  {name:"Dino",body:"#5ad66f",dark:"#43b581",belly:"#eaffd0",head:"spikes",tail:"long"},
  {name:"Rubah",body:"#f28c38",dark:"#d96f1e",belly:"#fff3e0",head:"ears",tail:"bushy"},
  {name:"Ikan",body:"#ffb340",dark:"#ff8a3d",belly:"#fff3d6",head:"fin",tail:"fish"},
  {name:"Burung",body:"#4db8ff",dark:"#2b8fd8",belly:"#eaf7ff",head:"beak",tail:"feather"},
  {name:"Kucing",body:"#a593e8",dark:"#8a7bd8",belly:"#efeaff",head:"ears",tail:"curl"},
  {name:"Kelinci",body:"#ffc9d9",dark:"#ff9fc0",belly:"#fff0f5",head:"longears",tail:"puff"},
  {name:"Sapi",body:"#ffffff",dark:"#5a4a42",belly:"#ffe9f0",head:"horns",tail:"thin"},
  {name:"Gajah",body:"#a8b8d8",dark:"#8494b8",belly:"#dfe8f7",head:"trunk",tail:"thin"},
  {name:"Kura-kura",body:"#43b581",dark:"#2b8f6e",belly:"#eaffd0",head:"shell",tail:"short"},
  {name:"Kupu-kupu",body:"#a593e8",dark:"#8a7bd8",belly:"#efeaff",head:"antenna",tail:"wings"},
];
function animalParts(a) {
  const headExtra = {
    spikes:`<path d="M238 96 L256 62 L274 96Z" fill="#ffb340"/><path d="M272 104 L292 74 L306 108Z" fill="#ffb340"/>`,
    ears:`<path d="M240 104 L232 58 L274 84Z" fill="${a.body}"/><path d="M306 104 L314 58 L272 84Z" fill="${a.body}"/><path d="M246 94 L242 70 L264 84Z" fill="#ffb3d9"/><path d="M300 94 L304 70 L282 84Z" fill="#ffb3d9"/>`,
    fin:`<path d="M252 92 Q276 56 304 88 Q278 104 252 92Z" fill="${a.dark}"/>`,
    beak:`<path d="M314 128 L356 144 L312 162Z" fill="#ffb340"/><path d="M258 84 Q268 52 292 64 Q274 74 278 92Z" fill="#ff5a5f"/>`,
    longears:`<ellipse cx="252" cy="52" rx="15" ry="46" fill="${a.body}"/><ellipse cx="294" cy="52" rx="15" ry="46" fill="${a.body}"/><ellipse cx="252" cy="56" rx="7" ry="32" fill="#ff7aa8"/><ellipse cx="294" cy="56" rx="7" ry="32" fill="#ff7aa8"/>`,
    horns:`<path d="M238 98 Q212 72 196 88 Q212 116 240 118Z" fill="#ffe9c9"/><path d="M308 98 Q334 72 350 88 Q334 116 306 118Z" fill="#ffe9c9"/><ellipse cx="226" cy="128" rx="24" ry="14" fill="#ffb3d9"/><ellipse cx="320" cy="128" rx="24" ry="14" fill="#ffb3d9"/>`,
    trunk:`<ellipse cx="238" cy="130" rx="30" ry="42" fill="${a.dark}"/><path d="M316 140 Q348 176 332 226 Q322 248 300 240 Q318 196 300 156Z" fill="${a.body}"/>`,
    shell:`<path d="M96 196 Q200 96 304 196 Q200 226 96 196Z" fill="${a.dark}"/><path d="M150 150 Q200 126 250 150 M132 182 Q200 156 268 182" stroke="#1d6e52" stroke-width="7" fill="none"/>`,
    antenna:`<path d="M262 92 Q240 52 214 46 M284 92 Q306 52 332 46" stroke="${a.dark}" stroke-width="6" fill="none" stroke-linecap="round"/><circle cx="212" cy="46" r="10" fill="#ffd23f"/><circle cx="334" cy="46" r="10" fill="#ffd23f"/>`,
  }[a.head] || "";
  const tail = {
    long:`<path d="M104 210 Q34 196 44 138 Q100 158 130 188Z" fill="${a.dark}"/>`,
    bushy:`<path d="M108 224 Q28 214 44 140 Q112 150 132 196Z" fill="${a.body}"/><path d="M44 140 Q76 152 88 182 Q56 178 44 140Z" fill="#fff"/>`,
    fish:`<path d="M116 178 L44 122 Q66 178 44 236Z" fill="${a.dark}"/>`,
    feather:`<path d="M112 216 L44 262 L126 262Z" fill="${a.dark}"/>`,
    curl:`<path d="M110 224 Q44 214 58 146" stroke="${a.dark}" stroke-width="24" fill="none" stroke-linecap="round"/>`,
    puff:`<circle cx="102" cy="216" r="30" fill="#fff"/>`,
    thin:`<path d="M106 196 Q76 238 92 272" stroke="${a.dark}" stroke-width="11" fill="none" stroke-linecap="round"/><circle cx="94" cy="278" r="13" fill="${a.dark}"/>`,
    short:`<path d="M104 214 L66 232 L106 244Z" fill="${a.dark}"/>`,
    wings:`<ellipse cx="118" cy="140" rx="74" ry="48" fill="#ff7aa8" transform="rotate(-28 118 140)"/><ellipse cx="118" cy="226" rx="62" ry="42" fill="#5b8def" transform="rotate(24 118 226)"/><circle cx="104" cy="134" r="15" fill="#ffd23f"/><circle cx="110" cy="222" r="12" fill="#ffd23f"/>`,
  }[a.tail] || "";
  return [
    { id:"ekor", label:"ekor", vb:"25 125 120 115", svg:tail, zone:[16,58] },
    { id:"kaki", label:"kaki", vb:"130 225 145 65", zone:[50,86],
      svg:`<rect x="140" y="232" width="34" height="52" rx="15" fill="${a.dark}"/><rect x="228" y="232" width="34" height="52" rx="15" fill="${a.dark}"/>` },
    { id:"badan", label:"badan", vb:"90 120 220 170", zone:[50,62],
      svg:`<ellipse cx="200" cy="200" rx="104" ry="76" fill="${a.body}"/><ellipse cx="212" cy="218" rx="56" ry="50" fill="${a.belly}"/>${a.name==="Sapi"?`<ellipse cx="156" cy="176" rx="30" ry="22" fill="${a.dark}"/><ellipse cx="252" cy="224" rx="26" ry="20" fill="${a.dark}"/>`:""}` },
    { id:"sayap", label: a.head==="shell" ? "tempurung" : "sayap/tangan", vb:"150 130 95 130", zone:[42,58],
      svg: a.head==="shell" ? headExtra : a.tail==="wings"
        ? `<ellipse cx="282" cy="140" rx="74" ry="48" fill="#ff7aa8" transform="rotate(28 282 140)"/><ellipse cx="282" cy="226" rx="62" ry="42" fill="#5b8def" transform="rotate(-24 282 226)"/><circle cx="296" cy="134" r="15" fill="#ffd23f"/>`
        : `<ellipse cx="196" cy="196" rx="30" ry="52" fill="${a.dark}" transform="rotate(18 196 196)"/>` },
    { id:"kepala", label:"kepala", vb:"200 40 165 165", zone:[70,42],
      svg:`${a.head==="shell"?"":headExtra}<circle cx="274" cy="136" r="56" fill="${a.body}"/><ellipse cx="296" cy="156" rx="34" ry="26" fill="${a.belly}"/>${eye(260,126,8)}<circle cx="310" cy="148" r="6" fill="#333"/>${smile(292,164,24)}<circle cx="238" cy="156" r="11" fill="#ffb3ba"/>` },
  ];
}
function animalSVG(a, placed, thumb=false) {
  const parts = animalParts(a);
  const inner = parts.map(p => `<g data-part-svg="${p.id}" opacity="${!placed || placed.has(p.id) ? 1 : 0}">${p.svg}</g>`).join("");
  const sil = thumb ? "" : `<g class="part-silhouette">${parts.map(p=>p.svg).join("")}</g>`;
  return `<svg class="animal" viewBox="0 0 400 300" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
    ${thumb?`<rect width="400" height="300" fill="#d8f7ff"/><ellipse cx="200" cy="300" rx="240" ry="60" fill="#7ed957"/>`:""}${sil}${inner}</svg>`;
}
function renderPart(level) {
  const a = PART_LEVELS[level-1], parts = animalParts(a), r = rng(level*991+3);
  const placed = new Set();
  $("game-stage").innerHTML = `<div class="scene">
    <svg class="bg" viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <rect width="400" height="300" fill="#c8f7ff"/>${cloud(76,42,.8)}${cloud(316,34,.65)}
      <ellipse cx="60" cy="318" rx="220" ry="76" fill="#7ed957"/><ellipse cx="356" cy="326" rx="220" ry="84" fill="#4fc94f"/></svg>
    <div class="part-wrap"><div class="part-stage" id="part-stage"></div>
    <div class="part-tray" aria-label="Nampan bagian tubuh">
      ${shuffle(parts, r).map(p=>`<button type="button" class="piece" data-piece="${p.id}" aria-label="Bagian ${p.label}">
        <svg viewBox="${p.vb}" aria-hidden="true">${p.svg}</svg></button>`).join("")}
    </div></div></div>`;
  const draw = () => {
    $("part-stage").innerHTML = animalSVG(a, placed) + parts.filter(p=>!placed.has(p.id)).map(p=>
      `<button type="button" class="target" data-target="${p.id}" aria-label="Tempat ${p.label}"
        style="left:${p.zone[0]}%;top:${p.zone[1]}%;width:22%;height:34%"></button>`).join("");
  };
  draw();
  wireDrag($("game-stage"), (piece, target, el) => {
    if (piece === target) {
      placed.add(piece); el.remove(); draw();
      right(`Benar! ${placed.size} dari ${parts.length} bagian terpasang.`);
      if (placed.size === parts.length) setTimeout(winLevel, 500);
    } else wrong(el, "Bagian itu bukan di situ. Coba bayangan yang lain.");
  });
}

/* ================= 4. CARI JALAN ================= */
const PATH_THEMES = [
  {sky:"#a8e6ff",char:"🦕",wall:"🌳"},{sky:"#ffe9c9",char:"🐰",wall:"🌻"},{sky:"#c8f7c5",char:"🦊",wall:"🌲"},
  {sky:"#dff2ff",char:"🐧",wall:"⛄"},{sky:"#ffe3f1",char:"🐱",wall:"🌷"},{sky:"#fff3b0",char:"🐥",wall:"🌾"},
  {sky:"#d8f7ff",char:"🐢",wall:"🪨"},{sky:"#e6ddff",char:"🦉",wall:"🌙"},{sky:"#ffe0d6",char:"🐷",wall:"🍄"},
  {sky:"#c8fff2",char:"🦄",wall:"🌈"},
];
function makePath(level) {
  const size = level <= 3 ? 4 : level <= 7 ? 5 : 6;
  const r = rng(level*613+11);
  // jalur acak dari kiri-bawah ke kanan-atas, selalu bergerak kanan/atas (+ sesekali turun aman)
  let x = 0, y = size-1; const path = [[x,y]];
  const seen = new Set([x+","+y]);
  while (x < size-1 || y > 0) {
    const opts = [];
    if (x < size-1) opts.push([x+1,y]);
    if (y > 0) opts.push([x,y-1]);
    const [nx,ny] = opts[Math.floor(r()*opts.length)];
    x = nx; y = ny;
    if (!seen.has(x+","+y)) { path.push([x,y]); seen.add(x+","+y); }
  }
  const walls = new Set();
  const wallCount = Math.min(size*size - path.length - 2, 2 + level);
  let guard = 0;
  while (walls.size < wallCount && guard++ < 300) {
    const wx = Math.floor(r()*size), wy = Math.floor(r()*size);
    if (!seen.has(wx+","+wy)) walls.add(wx+","+wy);
  }
  return { size, path, walls };
}
function renderPath(level) {
  const theme = PATH_THEMES[level-1], { size, path, walls } = makePath(level);
  let step = 0;
  const cellPx = `clamp(52px, ${Math.floor(62/size)}vmin, 92px)`;
  $("game-stage").innerHTML = `<div class="scene">
    <svg class="bg" viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <rect width="400" height="300" fill="${theme.sky}"/>${cloud(80,40,.8)}${cloud(320,32,.6)}
      <ellipse cx="200" cy="330" rx="300" ry="70" fill="#7ed957"/></svg>
    <div class="path-wrap"><div class="path-grid" id="path-grid" role="grid" aria-label="Peta jalan"
      style="grid-template-columns:repeat(${size},${cellPx})"></div></div></div>`;
  const grid = $("path-grid");
  const draw = () => {
    grid.innerHTML = Array.from({length:size*size},(_,i)=>{
      const x = i%size, y = Math.floor(i/size), key = x+","+y;
      const idx = path.findIndex(([px,py])=>px===x&&py===y);
      const isGoal = idx === path.length-1, isStart = idx === 0;
      const cls = walls.has(key) ? "wall" : idx >= 0 && idx <= step ? "trail" : idx === step+1 ? "next" : "";
      const content = walls.has(key) ? theme.wall : isGoal ? "⭐" : isStart && step>0 ? "🏠" : idx>0 && idx<step ? "•" : "";
      return `<button type="button" class="path-cell ${cls}" data-x="${x}" data-y="${y}" style="width:${cellPx};height:${cellPx}"
        aria-label="Petak ${x+1},${y+1}${walls.has(key)?", ada rintangan":isGoal?", tujuan bintang":""}">${content}
        ${idx===step?`<span class="path-char">${theme.char}</span>`:""}</button>`;
    }).join("");
    grid.querySelectorAll(".path-cell").forEach(c => c.onclick = () => tapCell(+c.dataset.x, +c.dataset.y, c));
  };
  const tapCell = (x, y, el) => {
    const [nx,ny] = path[step+1] || [];
    if (x === nx && y === ny) {
      step++; sfx.tap(); draw();
      if (step === path.length-1) { right("Sampai di bintang!"); setTimeout(winLevel, 500); }
      else say(`Langkah ${step} dari ${path.length-1}. Terus ikuti petak bercahaya.`);
    } else if (walls.has(x+","+y)) wrong(el, "Ada rintangan di situ. Ikuti petak bercahaya ya.");
    else wrong(el, "Bukan ke situ. Sentuh petak bercahaya di sebelahmu.");
  };
  draw();
}

/* ================= 5. SUDOKU HEWAN ================= */
const sudokuFaces = (level) => {
  const sets = [["pig","cow","lion","frog"],["cat","bear","panda","chick"],["lion","frog","pig","cow"],
    ["panda","chick","cat","bear"],["cow","lion","frog","pig"],["bear","panda","chick","cat"],
    ["frog","pig","cow","lion"],["chick","cat","bear","panda"],["pig","lion","cow","frog"],["cat","panda","bear","chick"]];
  return sets[level-1];
};
function renderSudoku(level) {
  const faces = sudokuFaces(level), r = rng(level*427+5);
  const base = [[0,1,2,3],[2,3,0,1],[1,0,3,2],[3,2,1,0]];
  const sym = shuffle([0,1,2,3], r);
  const solution = base.map(row => row.map(v => sym[v]));
  const emptyCount = Math.min(13, 3 + level);
  const cells = shuffle([...Array(16).keys()], r);
  const empty = new Set(cells.slice(0, emptyCount));
  const filled = new Set();
  let selectedFace = null;
  $("game-stage").innerHTML = `<div class="sudoku-wrap">
    <div class="sudoku-grid" id="sudoku-grid" role="grid" aria-label="Papan sudoku hewan"></div>
    <div class="sudoku-tray" aria-label="Pilihan wajah hewan">
      ${faces.map((f,i)=>`<button type="button" class="piece" data-face="${i}" aria-label="Wajah ${FACE_NAMES[f]}">${faceSVG(f)}</button>`).join("")}
    </div></div>`;
  const grid = $("sudoku-grid");
  const draw = () => {
    grid.innerHTML = solution.flatMap((row,y)=>row.map((v,x)=>{
      const i = y*4+x, isEmpty = empty.has(i) && !filled.has(i);
      return `<button type="button" class="sudoku-cell ${empty.has(i)?"":"given"}" data-cell="${i}"
        aria-label="Kotak baris ${y+1} kolom ${x+1}${isEmpty?", kosong":", "+FACE_NAMES[faces[v]]}">
        ${isEmpty ? "" : faceSVG(faces[v])}</button>`;
    })).join("");
    grid.querySelectorAll("[data-cell]").forEach(c => c.onclick = () => tapCell(+c.dataset.cell, c));
  };
  const tapCell = (i, el) => {
    if (!empty.has(i) || filled.has(i)) { say("Kotak itu sudah terisi."); return; }
    if (selectedFace === null) { say("Pilih wajah hewan di bawah dulu ya."); return; }
    const y = Math.floor(i/4), x = i%4;
    if (solution[y][x] === selectedFace) {
      filled.add(i); right(`Benar, ${FACE_NAMES[faces[selectedFace]]}! ${filled.size} dari ${emptyCount} kotak terisi.`);
      draw();
      grid.querySelector(`[data-cell="${i}"]`)?.classList.add("pop");
      if (filled.size === emptyCount) setTimeout(winLevel, 500);
    } else wrong(el, `${FACE_NAMES[faces[selectedFace]]} tidak cocok di kotak itu. Coba wajah lain.`);
  };
  document.querySelectorAll("[data-face]").forEach(b => b.onclick = () => {
    selectedFace = +b.dataset.face; sfx.tap();
    document.querySelectorAll("[data-face]").forEach(e=>e.classList.toggle("selected", e===b));
    say(`Wajah ${FACE_NAMES[faces[selectedFace]]} dipilih. Sentuh kotak kosongnya.`);
  });
  draw();
}

/* ================= 6. PUTAR GAMBAR ================= */
const CLOCK_LEVELS = [
  {kind:"cow",grid:2},{kind:"owl",grid:2},{kind:"dino",grid:2},{kind:"fox",grid:3},{kind:"cat",grid:3},
  {kind:"bird",grid:3},{kind:"flower",grid:3},{kind:"rocket",grid:3},{kind:"house",grid:4},{kind:"boat",grid:4},
];
function renderClock(level) {
  const { kind, grid } = CLOCK_LEVELS[level-1], n = grid*grid, r = rng(level*859+9);
  const cell = 400/grid;
  const rots = Array.from({length:n},()=> [90,180,270][Math.floor(r()*3)]);
  $("game-stage").innerHTML = `<div class="clock-wrap">
    <div class="clock-board" id="clock-board" style="grid-template-columns:repeat(${grid},1fr)" aria-label="Papan putar gambar">
      ${rots.map((rot,i)=>`<button type="button" class="clock-piece" data-clock="${i}" aria-label="Potongan ${i+1}, sentuh untuk memutar">
        <span style="display:block;width:100%;height:100%;transform:rotate(${rot}deg);transition:transform .35s">
        ${sceneSVG(kind, `${(i%grid)*cell} ${Math.floor(i/grid)*cell} ${cell} ${cell}`)}</span></button>`).join("")}
    </div>
    <button type="button" class="tool-btn" id="clock-hint" style="width:auto;min-height:56px;padding:6px 22px;flex-direction:row">
      <span class="ic">🔍</span> Petunjuk</button></div>`;
  const stage = $("game-stage");
  stage.querySelectorAll("[data-clock]").forEach(b => b.onclick = () => {
    const i = +b.dataset.clock;
    rots[i] = (rots[i] + 90) % 360; sfx.tap();
    b.firstElementChild.style.transform = `rotate(${rots[i]}deg)`;
    const correct = rots.filter(v=>v===0).length;
    say(`${correct} dari ${n} potongan sudah benar.`);
    if (correct === n) { right("Gambarnya utuh!"); setTimeout(winLevel, 550); }
  });
  $("clock-hint").onclick = () => {
    cur.hints++;
    const i = rots.findIndex(v=>v!==0);
    if (i < 0) return;
    const b = stage.querySelector(`[data-clock="${i}"]`);
    b.classList.add("hint-glow"); say("Petunjuk: potongan yang bercahaya masih terputar.");
    setTimeout(()=>b.classList.remove("hint-glow"), 2200);
  };
}

const RENDER = { jigsaw:renderJigsaw, match:renderMatch, part:renderPart, path:renderPath, sudoku:renderSudoku, clock:renderClock };

/* ================= DIALOG & INIT ================= */
let gateAnswer = 0;
function openParents() {
  const a = 3 + Math.floor(Math.random()*7), b = 2 + Math.floor(Math.random()*7);
  gateAnswer = a + b;
  $("gate-question").textContent = `Berapa hasil ${a} + ${b}?`;
  $("gate-answer").value = ""; $("gate-msg").textContent = "";
  $("parent-gate").hidden = false; $("parent-panel").hidden = true;
  $("parent-dialog").showModal();
}
function init() {
  document.querySelector("[data-back-home]").onclick = () => { renderHome(); showScreen("home"); };
  $("btn-game-back").onclick = () => openLevels(cur.game);
  $("btn-game-reset").onclick = () => startLevel(cur.game, cur.level);
  $("btn-parents").onclick = openParents;
  $("parent-close").onclick = () => $("parent-dialog").close();
  $("gate-check").onclick = () => {
    if (+$("gate-answer").value === gateAnswer) {
      $("parent-gate").hidden = true; $("parent-panel").hidden = false;
      $("btn-sound").textContent = state.sound ? "🔊 Suara: Nyala" : "🔇 Suara: Mati";
    } else $("gate-msg").textContent = "Belum tepat, coba lagi ya.";
  };
  $("btn-sound").onclick = () => {
    state.sound = !state.sound; save();
    $("btn-sound").textContent = state.sound ? "🔊 Suara: Nyala" : "🔇 Suara: Mati";
    if (state.sound) sfx.good();
  };
  $("btn-reset-progress").onclick = () => {
    for (const g of GAMES) state.games[g.id] = { unlocked:1, stars:{} };
    save(); renderHome(); $("parent-msg").textContent = "Progres sudah dihapus. Mulai dari awal lagi!";
  };
  $("btn-collection").onclick = () => {
    $("collection-list").innerHTML = GAMES.map(g =>
      `<div>${doneCount(g.id)===10?"🏆":doneCount(g.id)>0?"⭐":"🔒"} ${g.name} — ${doneCount(g.id)}/10 level</div>`).join("") +
      `<div style="margin-top:8px">Total bintang: ⭐ ${totalStars()} / 180</div>`;
    $("collection-dialog").showModal();
  };
  $("collection-close").onclick = () => $("collection-dialog").close();
  $("win-home").onclick = () => { $("win-dialog").close(); renderHome(); showScreen("home"); };
  $("win-replay").onclick = () => { $("win-dialog").close(); startLevel(cur.game, cur.level); };
  $("win-next").onclick = () => { $("win-dialog").close(); startLevel(cur.game, Math.min(10, cur.level+1)); };
  let installPrompt = null;
  addEventListener("beforeinstallprompt", (e) => { e.preventDefault(); installPrompt = e; $("btn-install").hidden = false; });
  $("btn-install").onclick = async () => { if (installPrompt) { installPrompt.prompt(); await installPrompt.userChoice; installPrompt = null; $("btn-install").hidden = true; } };
  if ("serviceWorker" in navigator) navigator.serviceWorker.register("./sw.js").catch(()=>{});
  window.__puzzlePals = { state, GAMES, startLevel, openLevels, makePath, get cur(){ return cur; } };
}
(async () => {
  init(); renderHome();
  const t0 = Date.now();
  startDino();
  await new Promise(r => setTimeout(r, reduced ? 200 : 950));
  $("app").hidden = false; showScreen("home");
  await showLoading("Menyiapkan permainan…", Math.max(60, 1050 - (Date.now()-t0)));
})();

// Seluruh ilustrasi Puzzle Pals: SVG orisinal yang digambar lewat kode.
// Gradien didaftarkan sekali di <svg id="art-defs"> lalu dipakai ulang semua gambar.

const known = new Map();
function lg(top, bottom) {
  const key = top + bottom;
  if (!known.has(key)) {
    const id = "g" + known.size;
    known.set(key, id);
    document.getElementById("art-defs").insertAdjacentHTML("beforeend",
      `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${top}"/><stop offset="1" stop-color="${bottom}"/></linearGradient>`);
  }
  return `url(#${known.get(key)})`;
}
const at = (x, y, s, inner, rot = 0) => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})">${inner}</g>`;
const mirror = (s) => `${s}<g transform="scale(-1 1)">${s}</g>`;
const oval = (x, y, rx, ry, fill, rot = 0, extra = "") => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${fill}"${rot ? ` transform="rotate(${rot} ${x} ${y})"` : ""} ${extra}/>`;
const dot = (x, y, r, fill, extra = "") => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" ${extra}/>`;
const path = (d, fill, extra = "") => `<path d="${d}" fill="${fill}" ${extra}/>`;
const line = (d, color, w, extra = "") => `<path d="${d}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;

const INK = "#3a2b35";
const eye = (x, y, r = 9) => oval(x, y, r, r * 1.2, INK) + dot(x + r * .32, y - r * .42, r * .38, "#fff") + dot(x - r * .3, y + r * .45, r * .18, "#fff");
const smile = (x, y, w = 20) => line(`M${x - w / 2} ${y} Q${x} ${y + w * .55} ${x + w / 2} ${y}`, INK, 3.6);
const laugh = (x, y, w = 22) => path(`M${x - w / 2} ${y} Q${x} ${y + 4} ${x + w / 2} ${y} Q${x + w * .4} ${y + w * .8} ${x} ${y + w * .8} Q${x - w * .4} ${y + w * .8} ${x - w / 2} ${y}Z`, "#8c2f3c") + oval(x, y + w * .58, w * .26, w * .17, "#ff8a94");

/* ================= WAJAH ================= */
const ANIMALS = {
  fox:     { c: ["#ffb163", "#ee7527"], b: "#fff1df", ear: "point", inner: "#8a4322", mask: "fox", tail: "bushy", limb: "#d9621b" },
  cat:     { c: ["#c4b5fa", "#9480e0"], b: "#f3eeff", ear: "point", inner: "#ffb3d4", mask: "cat", tail: "curl", limb: "#8571d4" },
  rabbit:  { c: ["#ffffff", "#e9dff0"], b: "#fff", ear: "long", inner: "#ffb0cb", mask: "muzzle", muz: "#fff", tail: "puff", limb: "#dccfe6" },
  cow:     { c: ["#ffffff", "#f0e6e2"], b: "#fff", ear: "cow", inner: "#ffb9cf", mask: "cow", tail: "thin", limb: "#e6d9d4" },
  pig:     { c: ["#ffc6dc", "#ff9cbf"], b: "#ffdce9", ear: "flop", inner: "#ff86ae", mask: "pig", tail: "curl", limb: "#fb8bb2" },
  lion:    { c: ["#ffd873", "#fbb83a"], b: "#ffeebc", ear: "mane", inner: "#e07a2a", mask: "muzzle", muz: "#fff0c9", tail: "thin", limb: "#eda52b" },
  frog:    { c: ["#93e07c", "#4fbb58"], b: "#eaffd2", ear: "frog", mask: "none", limb: "#43a84d" },
  bear:    { c: ["#d69c66", "#b0723f"], b: "#f1d3ae", ear: "round", inner: "#f1d3ae", mask: "muzzle", muz: "#f1d3ae", limb: "#9c6233" },
  panda:   { c: ["#ffffff", "#ece9f2"], b: "#fff", ear: "round", inner: "#5b5266", earFill: "#453c50", mask: "panda", limb: "#453c50" },
  chick:   { c: ["#fff08a", "#ffd23a"], b: "#fff8cd", ear: "tuft", mask: "beak", limb: "#ffbf2b" },
  penguin: { c: ["#6d86d9", "#4358b5"], b: "#fff", ear: "none", mask: "owl", limb: "#3a4da3" },
  owl:     { c: ["#c69a78", "#94643f"], b: "#f6dfc2", ear: "point", inner: "#7b4f2f", mask: "owl", limb: "#7f5333" },
  dino:    { c: ["#7fdcb4", "#38b08d"], b: "#fdf3c4", ear: "crest", mask: "dino", tail: "dino", limb: "#2d9c7c" },
  elephant:{ c: ["#b9cbef", "#8ba2d6"], b: "#dfe8fb", ear: "ele", inner: "#ffc3d6", mask: "ele", tail: "thin", limb: "#7a91c8" },
  turtle:  { c: ["#b9e67e", "#7fc252"], b: "#f4fbd3", ear: "none", mask: "none", limb: "#6fb145" },
};
export const FACE_NAMES = { fox: "rubah", cat: "kucing", rabbit: "kelinci", cow: "sapi", pig: "babi", lion: "singa", frog: "katak", bear: "beruang", panda: "panda", chick: "anak ayam", penguin: "penguin", owl: "burung hantu", dino: "dino", elephant: "gajah", turtle: "kura-kura" };

function ears(k) {
  const p = ANIMALS[k], c = lg(...p.c);
  switch (p.ear) {
    case "point": return mirror(path("M-61 -8 Q-68 -62 -54 -84 Q-28 -76 -8 -48Z", c) + path("M-51 -30 Q-56 -58 -50 -68 Q-34 -60 -22 -46Z", p.inner));
    case "round": return mirror(dot(-45, -42, 22, p.earFill || c) + dot(-45, -42, 12, p.inner));
    case "long": return mirror(oval(-25, -72, 16, 42, c, -9) + oval(-25, -70, 8, 30, p.inner, -9));
    case "cow": return mirror(oval(-70, -20, 24, 13, "#8a6a5c", 22) + oval(-69, -19, 15, 7, p.inner, 22) + path("M-44 -40 Q-56 -62 -44 -78 Q-34 -64 -22 -52Z", lg("#fff3d6", "#e6c48f")));
    case "flop": return mirror(path("M-58 -18 Q-66 -62 -52 -72 Q-28 -70 -14 -48Z", c) + path("M-50 -34 Q-54 -56 -48 -61 Q-34 -58 -26 -48Z", p.inner));
    case "mane": return Array.from({ length: 12 }, (_, i) => { const a = i * Math.PI / 6; return dot((Math.cos(a) * 58).toFixed(1), (Math.sin(a) * 53).toFixed(1), 21, i % 2 ? "#e8812f" : "#f2943c"); }).join("");
    case "frog": return mirror(dot(-32, -46, 21, c));
    case "tuft": return path("M-3 -48 Q-22 -66 -14 -80 Q-4 -76 0 -64 Q6 -84 20 -80 Q22 -62 4 -48Z", "#ffbf2b");
    case "crest": return [[-34, -44, -28], [0, -54, 0], [34, -44, 28]].map(([x, y, r]) => at(x, y, 1, path("M-15 10 Q-4 -30 2 -30 Q10 -18 15 10Z", lg("#ffc766", "#ff9440")), r)).join("");
    case "ele": return mirror(oval(-70, -4, 38, 46, c, 10) + oval(-68, 0, 25, 32, p.inner, 10));
    default: return "";
  }
}
function headBase(k) {
  const p = ANIMALS[k];
  let s = oval(0, 0, 64, 56, lg(...p.c)), eyes = mirror(""), y = 0;
  const e = (dx, dy, r = 9) => eye(-dx, dy, r) + eye(dx, dy, r);
  const nose = (c = INK) => oval(0, 15, 8, 5.5, c);
  eyes = e(27, 0);
  switch (p.mask) {
    case "fox": s += path("M-63 8 Q-40 -8 -14 10 Q0 20 14 10 Q40 -8 63 8 Q56 56 0 56 Q-56 56 -63 8Z", "#fff6ea") + eyes + nose() + laugh(0, 25, 20); break;
    case "cat": s += path("M-6 -55 h12 l-6 20Z", p.limb) + path("M-24 -51 l10 -3 0 15Z M24 -51 l-10 -3 0 15Z", p.limb) + oval(0, 24, 25, 17, "#f3eeff") + eyes + path("M-7 12 h14 l-7 8Z", "#ff7fa8") + line("M0 20 Q-2 29 -10 28 M0 20 Q2 29 10 28", INK, 3) + mirror(line("M-46 16 L-70 11 M-46 24 L-70 27", "#7462bd", 2.6)); break;
    case "cow": s += path("M10 -55 Q52 -52 60 -12 Q44 12 22 -6 Q6 -24 10 -55Z", "#8a6a5c") + oval(0, 29, 38, 24, "#ffc7d6") + eyes + oval(-13, 25, 4.5, 6, "#c9718c") + oval(13, 25, 4.5, 6, "#c9718c") + smile(0, 38, 20); break;
    case "pig": s += eyes + oval(0, 18, 21, 15, "#ff86ae") + oval(-7, 18, 3.6, 5.4, "#b94a74") + oval(7, 18, 3.6, 5.4, "#b94a74") + smile(0, 37, 16); break;
    case "panda": s += oval(-28, 0, 17, 20, "#453c50", 24) + oval(28, 0, 17, 20, "#453c50", -24) + dot(-26, 1, 9, "#fff") + dot(26, 1, 9, "#fff") + dot(-25, 2, 6.5, INK) + dot(25, 2, 6.5, INK) + dot(-23, 0, 2.4, "#fff") + dot(27, 0, 2.4, "#fff") + nose() + laugh(0, 25, 18); break;
    case "beak": s += eyes + path("M-13 12 Q0 4 13 12 Q6 28 0 28 Q-6 28 -13 12Z", lg("#ffa94a", "#f47a2a")); break;
    case "owl": s += dot(-24, 4, 31, p.b) + dot(24, 4, 31, p.b) + e(24, 0, 11) + path("M-9 12 Q0 6 9 12 L0 28Z", lg("#ffc04a", "#f58f2a")); break;
    case "dino": s += oval(0, 27, 42, 25, "#b7efd2") + eyes + oval(-9, 18, 3, 4, "#2d8a6e") + oval(9, 18, 3, 4, "#2d8a6e") + laugh(0, 28, 26) + path("M-9 30 l4 7 4 -6Z M9 30 l-4 7 -4 -6Z", "#fff"); break;
    case "ele": s += eyes + path("M-17 6 Q-20 50 -6 72 Q6 88 24 80 Q32 72 24 66 Q12 68 14 50 Q18 30 17 6Z", lg("#aec2ec", "#8ba2d6")) + line("M-13 32 Q0 37 14 32 M-10 46 Q0 51 12 46", "#7a91c8", 3); break;
    case "none": if (k === "frog") { s += mirror(dot(-32, -46, 13, "#fff")) + eye(-32, -46, 7.5) + eye(32, -46, 7.5) + line("M-34 14 Q0 44 34 14", INK, 4); } else s += eyes + laugh(0, 20, 22); break;
    default: s += oval(0, 24, 27, 19, p.muz) + eyes + nose() + laugh(0, 25, 18);
  }
  if (k !== "owl" && k !== "penguin") s += mirror(oval(-46, 19, 11, 7.5, "#ff7f9b", 0, 'opacity=".5"'));
  return s + oval(-28, -36, 17, 7, "#fff", -24, 'opacity=".35"');
}
const head = (k) => ears(k) + headBase(k);
export const faceSVG = (k) => `<svg viewBox="-96 -106 192 192" aria-hidden="true">${head(k)}</svg>`;

/* Badan tokoh berdiri. Titik nol di pusat badan. */
function critter(k, x, y, s, front = "") {
  const p = ANIMALS[k], c = lg(...p.c);
  const tail = {
    bushy: path("M26 44 Q92 66 104 6 Q106 -22 90 -34 Q92 0 64 6 Q44 8 26 22Z", c) + path("M104 6 Q106 -22 90 -34 Q92 -8 78 2 Q92 14 104 6Z", "#fff6ea"),
    curl: line("M30 40 Q86 44 80 2 Q76 -18 62 -8", p.limb, 13),
    puff: dot(44, 40, 17, "#fff"),
    thin: line("M34 34 Q76 40 74 2", p.limb, 7) + dot(74, 0, 9, "#8a6a5c"),
    dino: path("M20 60 Q84 66 104 14 Q84 30 30 14Z", c),
  }[p.tail] || "";
  return at(x, y, s, oval(0, 82, 66, 9, "#1d3a3a", 0, 'opacity=".18"') + tail +
    mirror(oval(-22, 68, 19, 15, p.limb)) + path("M-40 20 Q-38 -26 0 -26 Q38 -26 40 20 Q44 72 0 72 Q-44 72 -40 20Z", c) + oval(0, 34, 26, 32, p.b) +
    oval(-46, 14, 11, 27, p.limb, 32) + oval(50, -8, 11, 28, p.limb, 140) + front + at(0, -68, 1, head(k)));
}
const scarf = (a, b) => path("M-38 -20 Q0 4 38 -20 Q42 -8 34 0 Q0 18 -34 0 Q-42 -8 -38 -20Z", a) + path("M14 2 L32 -2 L36 34 L18 36Z", b);

/* ================= UNSUR ALAM ================= */
const sky = (a, b, h = 400) => `<rect width="400" height="${h}" fill="${lg(a, b)}"/>`;
const cloud = (x, y, s = 1, o = .95) => at(x, y, s, `<g fill="#fff" opacity="${o}"><circle cx="-26" cy="2" r="17"/><circle cx="0" cy="-9" r="24"/><circle cx="27" cy="1" r="18"/><rect x="-43" y="1" width="88" height="18" rx="9"/></g>`);
const sun = (x, y, s = 1) => at(x, y, s, dot(0, 0, 58, "#fff3b0", 'opacity=".35"') + dot(0, 0, 44, "#ffe680", 'opacity=".55"') + dot(0, 0, 31, lg("#ffe45c", "#ffbd2e")) + dot(-10, -10, 8, "#fff", 'opacity=".5"'));
const tree = (x, y, s = 1, a = "#8fdc6a", b = "#3fae5a") => at(x, y, s, oval(0, 2, 34, 6, "#1d4a3a", 0, 'opacity=".18"') + path("M-9 0 Q-5 -36 -8 -62 H8 Q5 -36 10 0Z", lg("#b77b4b", "#8a5532")) + `<g fill="${lg(a, b)}"><circle cx="-24" cy="-68" r="25"/><circle cx="24" cy="-66" r="26"/><circle cx="0" cy="-92" r="31"/></g>` + dot(-12, -102, 9, "#fff", 'opacity=".25"') + dot(20, -76, 6, "#fff", 'opacity=".2"'));
const pine = (x, y, s = 1, snow = false) => at(x, y, s, `<rect x="-6" y="-14" width="12" height="16" fill="#8a5532"/>` + [[0, 40], [-26, 33], [-50, 25]].map(([dy, w]) => path(`M${-w} ${dy - 12} Q0 ${dy - 2} ${w} ${dy - 12} L0 ${dy - 58}Z`, lg("#5cc48c", "#2b8c6c")) + (snow ? path(`M${-w * .42} ${dy - 38} Q0 ${dy - 28} ${w * .42} ${dy - 38} L0 ${dy - 58}Z`, "#fff") : "")).join(""));
const bush = (x, y, s = 1, a = "#7ed672", b = "#36a35c") => at(x, y, s, `<g fill="${lg(a, b)}"><circle cx="-30" cy="0" r="23"/><circle cx="0" cy="-12" r="30"/><circle cx="31" cy="1" r="22"/><rect x="-52" y="0" width="105" height="30" rx="14"/></g>` + dot(-9, -24, 6, "#fff", 'opacity=".25"'));
const bloom = (x, y, c = "#ff8fb4", s = 1) => at(x, y, s, line("M0 6 V24", "#3f9e55", 3) + [0, 72, 144, 216, 288].map(a => oval(0, -8, 5, 7.5, c, 0, `transform="rotate(${a})"`)).join("") + dot(0, 0, 4.5, "#ffd84d"));
const mush = (x, y, s = 1, c = "#ff6b6b") => at(x, y, s, path("M-10 0 Q-6 -16 -9 -26 H9 Q6 -16 10 0Z", "#fff3df") + path("M-28 -24 Q-24 -58 0 -58 Q24 -58 28 -24 Q0 -14 -28 -24Z", c) + dot(-10, -40, 5, "#fff") + dot(8, -46, 4, "#fff") + dot(15, -32, 4.5, "#fff"));
const rock = (x, y, s = 1) => at(x, y, s, path("M-34 0 Q-38 -26 -16 -36 Q8 -48 26 -28 Q40 -16 34 0Z", lg("#cdd5e6", "#95a1bd")) + line("M-14 -26 Q-4 -32 6 -30", "#fff", 4, 'opacity=".6"'));
const hill = (y, a, b, k = 0) => path(`M0 ${y} Q100 ${y - 46 + k} 200 ${y} T400 ${y - 8} V400 H0Z`, lg(a, b));
const butterfly = (x, y, c, s = 1, r = -14) => at(x, y, s, mirror(oval(-9, -6, 9, 11, c, -24) + oval(-7, 8, 6, 7, "#ffd84d", 20)) + oval(0, 0, 2.4, 10, INK), r);
const flowersRow = (list) => list.map(([x, y, c, s]) => bloom(x, y, c, s)).join("");
const starShape = "M0 -20 L6 -7 L20 -6 L9 4 L13 18 L0 10 L-13 18 L-9 4 L-20 -6 L-6 -7Z";
const twinkle = (x, y, s = 1, c = "#fff6c4") => at(x, y, s, path("M0 -12 Q2 -2 12 0 Q2 2 0 12 Q-2 2 -12 0 Q-2 -2 0 -12Z", c));
const frac = (v) => v - Math.floor(v);
const night = (n = 26) => Array.from({ length: n }, (_, i) => dot(Math.round(frac(i * .618 + .07) * 400), Math.round(frac(Math.sin(i * 12.9 + 1) * 437.5) * 250), 1.2 + i % 3 * .7, "#fff", 'opacity=".8"')).join("");
const foreground = (a = "#6cc968", b = "#2f9a57") => bush(28, 392, 1, a, b) + bush(376, 396, 1.05, a, b) + flowersRow([[78, 366, "#ff8fb4", 1.1], [108, 380, "#fff", .9], [306, 370, "#ffd1e3", 1], [334, 360, "#ff9f5a", .9]]);
const meadow = (a = "#9fe0ff", b = "#e8f9ff") => sky(a, b) + sun(334, 66) + cloud(86, 66, 1.05) + cloud(222, 42, .7, .8) + hill(238, "#bfeba0", "#8fd884", 10) + tree(44, 262, .8) + tree(364, 254, .72, "#ffd071", "#f49a48") + tree(318, 246, .5) + hill(276, "#a4e07c", "#57bd62", -14);

/* ================= 12 PEMANDANGAN (400×400) ================= */
const SCENES = {
  fox: () => meadow() + path("M160 400 Q190 330 172 290 Q210 280 234 290 Q230 340 290 400Z", "#ffe6ad") +
    line("M264 250 Q312 210 300 130", "#fff", 2.5) + at(300, 112, 1, path("M0 -34 L24 0 L0 34 L-24 0Z", lg("#ff8a80", "#f4517a")) + line("M0 -34 V34 M-24 0 H24", "#fff", 2.5) + line("M0 34 Q12 48 0 60 Q-10 70 2 82", "#ffd84d", 4), 18) +
    critter("fox", 196, 278, 1.12, scarf("#36b8b0", "#24a19a")) + mush(56, 340, .8) + butterfly(96, 176, "#a78bfa", 1.2) + foreground(),
  rocket: () => sky("#33307f", "#8d5cc4") + night(34) + twinkle(70, 90, 1.3) + twinkle(330, 210, 1.1) + twinkle(150, 40, .9) +
    at(326, 90, 1, dot(0, 0, 40, lg("#ffd58a", "#ff9660")) + oval(0, 4, 62, 13, "none", -16, 'stroke="#ffe9b8" stroke-width="7"') + path("M-39 -8 A40 40 0 0 1 39 -8 Q0 -2 -39 -8Z", "#ffd58a")) +
    at(64, 246, 1, dot(0, 0, 27, lg("#8ff0e0", "#3aa7c9")) + dot(-8, -8, 6, "#fff", 'opacity=".35"') + dot(9, 8, 8, "#2f8fb3", 'opacity=".5"')) +
    path("M0 400 V350 Q100 306 210 340 T400 326 V400Z", lg("#c9b5f5", "#9379d6")) + oval(90, 366, 28, 9, "#7f65c4") + oval(312, 368, 36, 10, "#7f65c4") +
    at(200, 190, 1.12, path("M-26 92 Q-20 150 0 172 Q20 150 26 92Z", lg("#ffe45c", "#ff7a3d")) + path("M-12 92 Q-8 126 0 142 Q8 126 12 92Z", "#fff6c4") +
      mirror(path("M-42 36 Q-86 62 -78 116 Q-58 92 -34 92Z", lg("#ff7f8f", "#e84768"))) + path("M0 -128 Q58 -70 46 74 Q42 96 0 96 Q-42 96 -46 74 Q-58 -70 0 -128Z", lg("#ffffff", "#d7dcf5")) +
      path("M0 -128 Q32 -96 43 -52 Q0 -38 -43 -52 Q-32 -96 0 -128Z", lg("#ff8a94", "#f0506e")) + path("M-47 58 Q0 74 47 58 L46 76 Q0 92 -46 76Z", "#ffc93d") +
      dot(0, 2, 40, "#ffc93d") + dot(0, 2, 32, lg("#b9efff", "#6cc6ee")) + at(0, 7, .42, head("bear")) + line("M-20 -10 Q-14 -20 -4 -23", "#fff", 5, 'opacity=".8"'), 8),
  fish: () => sky("#8ff0f2", "#2e8fd0") + [60, 170, 290].map((x, i) => path(`M${x} 0 h46 l${40 + i * 20} 340 h-90Z`, "#fff", 'opacity=".13"')).join("") +
    path("M0 330 Q90 296 200 322 T400 310 V400 H0Z", lg("#ffeab8", "#f5c67a")) +
    [[36, "#ff8fa8", "#e8557f"], [350, "#ffb46b", "#f07d3e"]].map(([x, a, b]) => at(x, 350, 1, `<g stroke="${lg(a, b)}" stroke-width="15" stroke-linecap="round" fill="none"><path d="M0 0 V-74 M0 -20 Q-26 -26 -26 -54 M0 -34 Q28 -36 26 -70"/></g>`)).join("") +
    [[92, 14], [300, -12], [318, 10]].map(([x, k]) => line(`M${x} 372 Q${x + k * 2} 330 ${x} 300 T${x + k} 240`, "#4cc38a", 11)).join("") +
    [[106, 116, 13], [128, 82, 8], [322, 96, 12], [344, 62, 7], [306, 54, 5]].map(([x, y, r]) => dot(x, y, r, "#fff", 'fill-opacity=".25" stroke="#fff" stroke-width="2.5"')).join("") +
    at(204, 206, 1.25, path("M-78 0 Q-128 -52 -120 -4 Q-128 50 -78 8Z", lg("#ffb84d", "#f47a2a")) + path("M-34 -52 Q0 -98 46 -48Z", lg("#ffb84d", "#f47a2a")) + path("M-14 54 Q10 92 40 48Z", "#f47a2a") +
      oval(0, 0, 86, 60, lg("#ffd66b", "#ff9a3d")) + `<g stroke="#fff6df" stroke-width="13" stroke-linecap="round" fill="none"><path d="M-40 -46 Q-20 0 -40 46"/><path d="M2 -54 Q22 0 2 54"/></g>` + path("M-14 4 Q-44 14 -34 36 Q-8 34 2 14Z", "#f47a2a") + eye(48, -10, 11) + oval(36, 16, 11, 7, "#ff7f7f", 0, 'opacity=".6"') + laugh(64, 12, 18) + oval(-8, -40, 24, 7, "#fff", -8, 'opacity=".35"')) +
    at(94, 186, .4, path("M-78 0 Q-120 -46 -114 0 Q-120 46 -78 6Z", "#7d6be0") + oval(0, 0, 80, 54, lg("#b7a6ff", "#7d6be0")) + eye(40, -8, 13)) + at(214, 366, 1.1, path(starShape, lg("#ff9f7a", "#f0607a")), 14),
  dino: () => sky("#ffd9a8", "#fff3cf") + sun(78, 70, .9) + cloud(214, 56, .8, .8) + path("M210 262 L272 118 Q290 106 308 118 L384 262Z", lg("#c98f8f", "#9b6a86")) + path("M266 134 Q290 150 314 134 L308 118 Q290 106 272 118Z", "#ff7a4d") + cloud(292, 82, .6, .7) +
    hill(260, "#c4e88e", "#8fd07a") + [[40, 1], [360, -1]].map(([x, d]) => line(`M${x} 290 Q${x + 6 * d} 220 ${x + 18 * d} 176`, "#a9713f", 13) + at(x + 18 * d, 174, 1, [-150, -110, -60, -20, 30, 190].map(a => path("M0 -6 Q36 -22 62 6 Q30 0 0 6Z", lg("#7ed672", "#2f9a57"), `transform="rotate(${a})"`)).join(""))).join("") +
    hill(296, "#a4e07c", "#4fb560", -10) + critter("dino", 200, 280, 1.16) + at(86, 356, 1, oval(0, 0, 22, 27, lg("#fff", "#dff3e6")) + dot(-7, -6, 5, "#7fdcb4") + dot(8, 5, 6, "#ffc766") + dot(4, -14, 3.5, "#ff8fb4")) + foreground("#5cc48c", "#2b8c6c"),
  cat: () => sky("#ffe3d1", "#ffd0c4") + Array.from({ length: 10 }, (_, i) => `<rect x="${i * 44}" width="20" height="286" fill="#fff" opacity=".22"/>`).join("") +
    `<rect x="42" y="44" width="136" height="128" rx="14" fill="#fff"/><rect x="54" y="56" width="112" height="104" rx="6" fill="${lg("#9fe0ff", "#e8f9ff")}"/>` + cloud(92, 90, .5) + oval(110, 160, 54, 18, "#8fd884") + line("M110 56 V160 M54 108 H166", "#fff", 7) + path("M32 38 H188 Q184 92 170 130 Q160 70 110 62 Q60 70 50 130 Q36 92 32 38Z", lg("#ff9fb8", "#f47a9c"), 'opacity=".9"') +
    `<rect x="250" y="112" width="122" height="11" rx="5" fill="#b77b4b"/>` + [["#6cc6ee", 262, 40], ["#ffc93d", 280, 32], ["#a78bfa", 297, 44]].map(([c, x, h]) => `<rect x="${x}" y="${112 - h}" width="15" height="${h}" rx="3" fill="${c}"/>`).join("") + at(342, 112, .8, `<rect x="-15" y="-24" width="30" height="24" rx="5" fill="#f0805a"/>` + mirror(oval(-9, -38, 7, 18, "#57bd62", -28)) + oval(0, -42, 7, 19, "#7ed672")) +
    `<rect y="286" width="400" height="114" fill="${lg("#e8b483", "#cf8f5c")}"/>` + line("M0 322 H400 M0 362 H400 M90 286 V322 M250 286 V322 M170 322 V362 M330 322 V362", "#bd7d4c", 3, 'opacity=".5"') + oval(200, 352, 158, 38, "#7ed0c8") + oval(200, 352, 130, 29, "#a9e6df") +
    critter("cat", 200, 268, 1.15, path("M-37 -20 Q0 4 37 -20 L34 -6 Q0 14 -34 -6Z", "#ff6b8a") + dot(0, 4, 8, "#ffd84d")) + at(92, 344, 1, dot(0, 0, 25, lg("#ff9fb8", "#f0608a")) + line("M-20 -8 Q0 4 21 -8 M-24 4 Q0 16 23 6 M-10 -22 Q4 0 -8 22 M22 12 Q46 30 70 20", "#fff", 2.8, 'opacity=".75"')),
  car: () => meadow() + path("M0 312 Q200 286 400 306 V372 Q200 352 0 380Z", lg("#8d93ad", "#6d7391")) + line("M8 344 Q200 318 394 338", "#fff", 5, 'stroke-dasharray="24 20"') +
    at(202, 256, 1.22, oval(0, 66, 124, 9, "#1d3a3a", 0, 'opacity=".22"') + path("M-62 -6 Q-50 -66 -6 -68 Q48 -68 66 -6Z", lg("#ff9a8f", "#ef5b67")) + path("M-48 -8 Q-40 -54 -6 -56 V-8Z", lg("#d9f6ff", "#9fdcf5")) + path("M6 -56 Q40 -54 52 -8 H6Z", lg("#d9f6ff", "#9fdcf5")) + at(26, -20, .34, head("rabbit")) +
      path("M-108 44 Q-114 -2 -78 -8 H70 Q108 -4 110 28 Q110 50 96 52 H-98Z", lg("#ff8078", "#e24a5e")) + path("M-108 26 Q0 36 110 24 V36 Q0 48 -108 38Z", "#fff", 'opacity=".85"') + oval(98, 12, 10, 12, "#fff3a8") + oval(-101, 12, 7, 11, "#ffb84d") + line("M-2 -2 V32 M12 8 H24", "#b83249", 3.5) +
      [-60, 62].map(x => dot(x, 48, 27, "#40384d") + dot(x, 48, 14, "#e9edf7") + dot(x, 48, 5, "#9aa3bd")).join("")) + foreground(),
  boat: () => sky("#a5e2ff", "#f0fbff") + sun(74, 74) + cloud(196, 52, .8) + cloud(330, 96, .7, .8) + path("M290 236 Q340 196 400 214 V250 H290Z", lg("#a4e07c", "#57bd62")) + at(350, 214, 1, path("M-15 0 L-11 -78 H11 L15 0Z", "#fff") + path("M-14 -20 L-12.500 -44 H12.500 L14 -20Z", "#f4616e") + `<rect x="-13" y="-96" width="26" height="18" rx="4" fill="#ffe45c"/>` + path("M-18 -95 L0 -114 L18 -95Z", "#f4616e")) +
    `<rect y="240" width="400" height="160" fill="${lg("#6fd3ee", "#2f8fd0")}"/>` + line("M30 270 q14 -9 28 0 t28 0 M300 268 q14 -9 28 0 t28 0", "#fff", 4, 'opacity=".6"') +
    at(196, 232, 1.15, line("M0 46 V-116", "#a9713f", 9) + path("M8 -110 Q82 -46 76 28 H8Z", lg("#fff", "#ffe3ea")) + path("M9 -72 Q42 -52 58 -34 L68 -14 L9 -30Z", "#ff8a94") + path("M-8 -86 Q-62 -30 -64 28 H-8Z", lg("#ffe07a", "#ffba3d")) + path("M0 -116 L34 -126 L30 -112 L36 -100 L0 -104Z", "#f4616e") +
      at(-34, 22, .4, head("penguin")) + path("M-106 40 H108 Q100 92 62 98 H-60 Q-98 92 -106 40Z", lg("#e8955a", "#bd6136")) + path("M-108 34 H110 V48 H-108Z", "#fff1df") + [-46, 0, 46].map(x => dot(x, 70, 11, "#fff1df") + dot(x, 70, 7, "#6cc6ee")).join("")) +
    path("M0 332 Q33 314 66 332 T132 332 T198 332 T264 332 T330 332 T396 332 T462 332 V400 H0Z", lg("#4fb4e4", "#2477bd")) + path("M0 366 Q40 350 80 366 T160 366 T240 366 T320 366 T400 366 V400 H0Z", "#1f69ad") + at(330, 344, .5, path("M-50 20 Q-20 -40 34 -6 Q52 6 60 -12 Q66 14 40 20Z", lg("#c5d5f7", "#8ba2d6")) + eye(-22, 2, 6)),
  flower: () => meadow("#8fd8ff", "#fdf6d8") + line("M200 400 Q190 320 200 210", "#49ab5b", 15) + path("M197 338 Q124 334 104 280 Q176 270 197 338Z", lg("#8fdc6a", "#3fae5a")) + path("M199 318 Q268 316 292 262 Q222 252 199 318Z", lg("#8fdc6a", "#3fae5a")) +
    at(200, 176, 1.12, Array.from({ length: 12 }, (_, i) => path("M0 0 Q-24 -52 0 -98 Q24 -52 0 0Z", i % 2 ? "#ffb52e" : "#ffcf3f", `transform="rotate(${i * 30})"`)).join("") + dot(0, 0, 52, lg("#b5713f", "#8a5030")) + mirror(dot(-21, -6, 8.5, "#2b1c22") + dot(-18, -10, 3.2, "#fff") + oval(-33, 12, 9, 6, "#ff7f9b", 0, 'opacity=".7"')) + laugh(0, 9, 26)) +
    at(80, 160, 1.1, mirror(oval(-10, -18, 9, 14, "#e8f7ff", -30, 'opacity=".9"')) + oval(0, 0, 22, 16, "#ffd23a") + path("M-6 -15 V15 M6 -15 V15", "none", 'stroke="#4a3440" stroke-width="6"') + eye(14, -2, 3.4) + line("M-22 0 Q-46 10 -40 30 T-60 52", "#fff", 2.5, 'stroke-dasharray="3 7"')) + butterfly(330, 176, "#ff7fb0", 1.5, 18) + bloom(56, 336, "#ff8fb4", 1.7) + bloom(338, 330, "#a78bfa", 1.7) + foreground(),
  bird: () => sky("#a9e8f5", "#f2fdf0") + sun(330, 70, .9) + cloud(110, 70, .9) + hill(300, "#c6efa8", "#8fd884") + tree(330, 330, .8) + path("M0 262 Q120 280 210 296 T400 280 V304 Q300 326 200 320 T0 298Z", lg("#b77b4b", "#8a5532")) + [[34, 252, -30], [80, 262, 20], [322, 282, -14], [364, 270, 16]].map(([x, y, r]) => path("M0 0 Q-24 -22 0 -52 Q24 -22 0 0Z", lg("#9ae274", "#3fae5a"), `transform="translate(${x} ${y}) rotate(${r})"`)).join("") +
    at(200, 208, 1.18, path("M-52 26 Q-104 30 -128 68 Q-84 76 -44 56Z", lg("#4f9be8", "#2f6fc4")) + line("M-14 76 V92 M16 76 V92", "#f58f2a", 7) + path("M-66 14 Q-64 -70 14 -76 Q74 -72 72 0 Q70 80 0 80 Q-60 78 -66 14Z", lg("#7cc6ff", "#3d8fe0")) + path("M10 80 Q70 74 70 10 Q46 -10 18 10 Q-8 40 10 80Z", "#fff6df") + path("M-48 4 Q-8 -8 6 24 Q-4 60 -52 56 Q-34 40 -48 4Z", lg("#4f9be8", "#2f6fc4")) + path("M4 -72 Q-6 -100 14 -104 Q12 -92 20 -92 Q34 -98 34 -84 Q22 -80 22 -70Z", "#ff8a5a") + eye(34, -26, 11) + path("M58 -22 Q92 -14 96 -4 Q80 8 56 2Z", lg("#ffc04a", "#f58f2a")) + oval(24, 0, 11, 7, "#ff7f9b", 0, 'opacity=".6"')) +
    [[294, 112, 1], [326, 150, .75]].map(([x, y, s]) => at(x, y, s, oval(-7, 14, 9, 7, "#8d5cc4", -18) + line("M1 13 V-16 Q12 -12 16 0", "#8d5cc4", 4.5))).join("") + foreground(),
  house: () => meadow("#ffd9c4", "#fff6de") + path("M168 400 Q196 358 186 330 H222 Q232 362 276 400Z", "#ffe6ad") +
    at(202, 244, 1.2, path("M-54 78 Q-46 20 -52 -16 H52 Q46 20 56 78 Q0 88 -54 78Z", lg("#fffaf0", "#f3dcc0")) + path("M-108 -10 Q-96 -112 0 -116 Q96 -112 108 -10 Q0 20 -108 -10Z", lg("#ff8a80", "#e6496a")) + [[-58, -44, 14], [-8, -78, 17], [48, -52, 14], [6, -30, 10], [82, -20, 9], [-88, -18, 8]].map(([x, y, r]) => dot(x, y, r, "#fff6ea")).join("") +
      path("M-20 80 V40 Q-20 18 0 18 Q20 18 20 40 V80Z", lg("#c08355", "#94603a")) + dot(11, 52, 3.5, "#ffd84d") + mirror(dot(-37, 30, 12, "#c08355") + dot(-37, 30, 8.5, "#bdeeff") + line("M-37 22 V38 M-45 30 H-29", "#c08355", 2.5)) + `<rect x="46" y="-124" width="20" height="38" rx="4" fill="#c08355"/>`) + cloud(282, 72, .5, .8) + cloud(306, 40, .35, .7) +
    critter("rabbit", 98, 336, .5) + mush(330, 350, .9, "#ffa94a") + mush(362, 358, .6) + foreground(),
  cow: () => sky("#a5e2ff", "#f3fcf0") + sun(70, 70) + cloud(194, 48, .8) + hill(244, "#cdefa2", "#94d87f") + at(312, 258, .95, `<rect x="-58" y="-84" width="116" height="88" fill="${lg("#f27a6c", "#cc4a54")}"/>` + path("M-70 -78 L-48 -122 L0 -148 L48 -122 L70 -78Z", lg("#b0525c", "#8c3a4a")) + path("M-58 -84 L-42 -116 L0 -136 L42 -116 L58 -84Z", "#ee7468") + `<rect x="-26" y="-54" width="52" height="58" fill="#fff"/><rect x="-21" y="-49" width="42" height="53" fill="#d9565c"/>` + line("M-21 -49 L21 4 M21 -49 L-21 4", "#fff", 5) + dot(0, -98, 13, "#fff") + dot(0, -98, 8, "#6a4656")) +
    tree(36, 268, .75) + hill(284, "#a4e07c", "#57bd62", -12) + [20, 66, 112, 288, 334, 380].map(x => `<rect x="${x - 6}" y="278" width="12" height="46" rx="5" fill="#fff"/>`).join("") + `<rect y="288" width="128" height="8" fill="#fff"/><rect x="272" y="288" width="128" height="8" fill="#fff"/>` +
    critter("cow", 198, 284, 1.14, path("M-37 -20 Q0 4 37 -20 L34 -8 Q0 14 -34 -8Z", "#4fb4e4") + at(0, 10, 1, path("M-11 12 Q-10 -8 0 -8 Q10 -8 11 12Z", "#ffc93d") + dot(0, 14, 4, "#d9902a"))) + critter("chick", 330, 354, .36) + foreground(),
  owl: () => sky("#2f3576", "#7a6bc0") + night(30) + at(320, 82, 1, dot(0, 0, 62, "#fff3b8", 'opacity=".18"') + dot(0, 0, 42, lg("#fff6c9", "#ffdf8a")) + dot(-12, -8, 8, "#f5cf74", 'opacity=".6"') + dot(14, 12, 6, "#f5cf74", 'opacity=".6"')) + hill(260, "#5a6ab8", "#46509b") + pine(56, 296, 1.1) + pine(104, 288, .8) + pine(356, 300, 1) + hill(306, "#4a8a94", "#2d5f7d", -10) +
    path("M0 330 Q140 310 240 324 T400 312 V338 Q300 352 200 346 T0 360Z", lg("#a9713f", "#74482c")) + critter("owl", 196, 254, 1.16, [[-12, 24], [10, 24], [-1, 38], [-14, 50], [12, 50]].map(([x, y]) => line(`M${x - 6} ${y} q6 7 12 0`, "#c69a78", 3)).join("")) + [[70, 180], [120, 228], [300, 196], [340, 236], [258, 130]].map(([x, y]) => dot(x, y, 9, "#fff3a8", 'opacity=".25"') + dot(x, y, 3.5, "#fff6b8")).join("") + mush(54, 390, .9, "#b98cf0") + bush(376, 396, 1, "#3f9a8c", "#256a72") + bush(120, 404, .7, "#3f9a8c", "#256a72"),
};
export const sceneInner = (kind) => SCENES[kind]();
export const sceneSVG = (kind, vb = "0 0 400 400") => `<svg viewBox="${vb}" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${sceneInner(kind)}</svg>`;

/* ================= BENTUK ================= */
const SHAPES = {
  circle: "M50 6 A44 44 0 1 1 49.900 6Z",
  heart: "M50 90 C18 64 6 48 6 30 C6 14 18 7 29 7 C39 7 47 13 50 22 C53 13 61 7 71 7 C82 7 94 14 94 30 C94 48 82 64 50 90Z",
  diamond: "M50 4 L88 50 L50 96 L12 50Z",
  star: "M50 5 L63 35 L96 38 L71 60 L79 93 L50 75 L21 93 L29 60 L4 38 L37 35Z",
  triangle: "M50 10 L94 88 H6Z",
  square: "M12 12 H88 V88 H12Z",
  hexagon: "M50 5 L90 28 V72 L50 95 L10 72 V28Z",
  moon: "M62 6 A45 45 0 1 0 94 68 A37 37 0 0 1 62 6Z",
  flower: "M50 50 m-14 -14 a19 19 0 1 1 28 0 a19 19 0 1 1 0 28 a19 19 0 1 1 -28 0 a19 19 0 1 1 0 -28Z",
};
export const SHAPE_NAMES = { circle: "lingkaran", heart: "hati", diamond: "belah ketupat", star: "bintang", triangle: "segitiga", square: "persegi", hexagon: "segi enam", moon: "bulan", flower: "bunga" };
export const SHAPE_COLORS = [["#ff9a94", "#ee4f62"], ["#ffd86a", "#f7a22c"], ["#7fe3cf", "#27a896"], ["#93b9ff", "#4f79e0"], ["#ffaccb", "#f0649a"], ["#c9b6ff", "#8c6fe0"]];
export const shapeSVG = (name, color) => `<svg viewBox="-4 -4 108 108" aria-hidden="true"><path d="${SHAPES[name]}" fill="${lg(...color)}" stroke="#fff" stroke-width="5" stroke-linejoin="round"/>${name === "flower" ? dot(50, 50, 10, "#ffe680") : ""}<ellipse cx="38" cy="32" rx="11" ry="6" fill="#fff" opacity=".5" transform="rotate(-24 38 32)"/></svg>`;
export const holeSVG = (name) => `<svg viewBox="-4 -4 108 108" aria-hidden="true"><path d="${SHAPES[name]}" fill="${lg("#6b4a3a", "#936a50")}" stroke="#fff8ea" stroke-width="4" stroke-linejoin="round"/></svg>`;

/* ================= LATAR COCOKKAN BENTUK (400×300) ================= */
const ground = (y, a, b) => path(`M0 ${y} Q100 ${y - 26} 200 ${y} T400 ${y - 6} V300 H0Z`, lg(a, b));
const THEMES = {
  hutan: () => sky("#a9e6f7", "#eefcef", 300) + cloud(70, 42, .8) + cloud(300, 34, .7) + ground(196, "#bfeba0", "#8fd884") + pine(90, 206, .9) + pine(306, 204, .9) + tree(30, 236, 1.1) + tree(368, 234, 1.15) + ground(236, "#a4e07c", "#57bd62") + mush(76, 268, .7) + mush(330, 270, .8, "#ffa94a"),
  pantai: () => sky("#9fe0ff", "#fdf6dc", 300) + sun(60, 50, .9) + cloud(250, 40, .8) + `<rect y="150" width="400" height="90" fill="${lg("#6fd3ee", "#3aa0d8")}"/>` + line("M40 176 q12 -8 24 0 t24 0 M280 186 q12 -8 24 0 t24 0", "#fff", 3.5, 'opacity=".7"') + path("M0 224 Q100 204 200 222 T400 214 V300 H0Z", lg("#ffeab8", "#f5c67a")) + line("M368 262 Q360 190 336 146", "#a9713f", 11) + at(336, 146, .85, [-160, -120, -70, -20, 25, 160].map(a => path("M0 -6 Q36 -22 62 6 Q30 0 0 6Z", lg("#7ed672", "#2f9a57"), `transform="rotate(${a})"`)).join("")) + at(48, 262, 1, path(starShape, "#ff8a7a"), 12) + at(92, 272, 1, path("M-16 4 Q-18 -16 0 -18 Q18 -16 16 4Z", "#ffb0cb") + line("M-7 2 L-4 -14 M7 2 L4 -14 M0 3 V-15", "#f07fa6", 2.5)),
  taman: () => sky("#a5e2ff", "#fff3df", 300) + sun(338, 52, .85) + cloud(90, 44, .9) + ground(200, "#cdefa2", "#94d87f") + tree(36, 224, 1, "#ffc9de", "#f58fb6") + tree(366, 224, 1.05, "#ffc9de", "#f58fb6") + tree(300, 210, .6) + ground(232, "#a4e07c", "#57bd62") + flowersRow([[40, 256, "#ff8fb4", 1.2], [70, 270, "#fff", 1.1], [116, 252, "#ffb84d", 1], [292, 254, "#a78bfa", 1.1], [332, 268, "#ff8fb4", 1.3], [366, 254, "#fff", 1]]) + butterfly(128, 88, "#ff8fb4", 1.2),
  peternakan: () => sky("#a5e2ff", "#f3fcf0", 300) + sun(56, 48, .85) + cloud(196, 36, .7) + ground(200, "#cdefa2", "#94d87f") + at(322, 222, .95, `<rect x="-52" y="-78" width="104" height="80" fill="${lg("#f27a6c", "#cc4a54")}"/>` + path("M-64 -74 L0 -128 L64 -74Z", "#9b4353") + path("M-46 -78 L0 -116 L46 -78Z", "#ee7468") + `<rect x="-22" y="-46" width="44" height="48" fill="#fff"/><rect x="-17" y="-41" width="34" height="43" fill="#d9565c"/>` + line("M-17 -41 L17 2 M17 -41 L-17 2", "#fff", 4)) + ground(234, "#f7dd8a", "#dcae4e") + [18, 60, 102].map(x => `<rect x="${x}" y="206" width="10" height="42" rx="4" fill="#fff"/>`).join("") + `<rect x="6" y="216" width="118" height="8" rx="3" fill="#fff"/>` + critter("chick", 60, 262, .3),
  salju: () => sky("#b8defc", "#f4fbff", 300) + path("M-20 210 L80 96 L170 210Z M140 210 L246 80 L370 210Z", lg("#dfeafc", "#b7cdf0")) + path("M54 126 L80 96 L104 126 L88 134 L76 124 L66 136Z M218 114 L246 80 L280 116 L258 124 L244 112 L232 126Z", "#fff") + ground(204, "#fff", "#dcebfb") + pine(36, 236, 1.05, true) + pine(366, 236, 1.1, true) + pine(94, 218, .7, true) + ground(240, "#fff", "#cfe2f7") + critter("penguin", 330, 258, .34) + Array.from({ length: 22 }, (_, i) => dot((i * 71 + 20) % 400, (i * 47 + 12) % 220, 2 + i % 3, "#fff", 'opacity=".9"')).join(""),
  laut: () => sky("#8ff0f2", "#2e8fd0", 300) + [50, 170, 290].map(x => path(`M${x} 0 h40 l40 260 h-80Z`, "#fff", 'opacity=".13"')).join("") + path("M0 246 Q100 222 200 242 T400 234 V300 H0Z", lg("#ffeab8", "#f5c67a")) + [[40, "#ff9fb8", "#e8557f"], [360, "#ffb46b", "#f07d3e"]].map(([x, a, b]) => at(x, 268, .9, `<g stroke="${lg(a, b)}" stroke-width="14" stroke-linecap="round" fill="none"><path d="M0 0 V-68 M0 -18 Q-24 -24 -24 -50 M0 -30 Q26 -32 24 -62"/></g>`)).join("") + [84, 312].map(x => line(`M${x} 276 Q${x + 16} 246 ${x} 220 T${x + 6} 170`, "#4cc38a", 9)).join("") + [[120, 60, 9], [138, 36, 6], [286, 70, 8]].map(([x, y, r]) => dot(x, y, r, "#fff", 'fill-opacity=".25" stroke="#fff" stroke-width="2"')).join("") + at(48, 40, .26, path("M-78 0 Q-120 -46 -114 0 Q-120 46 -78 6Z", "#f47a2a") + oval(0, 0, 80, 54, lg("#ffd66b", "#ff9a3d")) + eye(40, -8, 13)),
};
export const themeInner = (theme) => THEMES[theme]();
export const themeSVG = (theme, cls = "") => `<svg class="${cls}" viewBox="0 0 400 300" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${themeInner(theme)}</svg>`;

/* ================= SUSUN BAGIAN (400×300) =================
   Urutan daftar = urutan tumpuk gambar dari belakang ke depan. */
const legs4 = (k) => { const c = ANIMALS[k].limb; return [112, 146, 204, 238].map((x, i) => `<rect x="${x - 13}" y="212" width="27" height="62" rx="13" fill="${i % 2 ? c : lg(...ANIMALS[k].c)}" stroke="${c}" stroke-width="2"/>`).join(""); };
const torso = (k, extra = "") => oval(176, 186, 90, 56, lg(...ANIMALS[k].c)) + oval(182, 214, 58, 24, ANIMALS[k].b) + extra;
const P = (id, label, svg) => ({ id, label, svg });
export const CREATURES = [
  { name: "Dino", theme: "hutan", parts: () => { const c = lg(...ANIMALS.dino.c); return [
    P("ekor", "ekor", path("M112 158 Q50 160 14 226 Q70 236 126 214Z", c)),
    P("sirip", "sirip punggung", [[122, 134, -24], [154, 118, -10], [188, 114, 4], [220, 124, 20]].map(([x, y, r]) => at(x, y, 1.25, path("M-15 12 Q-4 -28 2 -28 Q10 -16 15 12Z", lg("#ffc766", "#ff9440")), r)).join("")),
    P("kaki", "kaki", legs4("dino")), P("badan", "badan", torso("dino", dot(140, 166, 8, "#2d9c7c", 'opacity=".45"') + dot(166, 154, 6, "#2d9c7c", 'opacity=".45"') + dot(196, 164, 9, "#2d9c7c", 'opacity=".45"'))),
    P("kepala", "leher dan kepala", path("M216 190 Q262 168 268 96 L322 104 Q318 196 252 222Z", c) + at(302, 82, .78, headBase("dino")))]; } },
  { name: "Rubah", theme: "taman", parts: () => [
    P("ekor", "ekor", path("M104 196 Q44 206 24 146 Q16 104 44 84 Q50 128 82 138 Q108 146 118 168Z", lg(...ANIMALS.fox.c)) + path("M24 146 Q16 104 44 84 Q46 116 62 128 Q46 152 24 146Z", "#fff6ea")),
    P("kaki", "kaki", legs4("fox")), P("badan", "badan", torso("fox")), P("syal", "syal", path("M214 158 Q252 200 306 182 L304 206 Q248 224 206 184Z", "#36b8b0") + path("M236 196 L262 204 L250 248 L226 238Z", "#24a19a")), P("kepala", "kepala", at(278, 124, .95, head("fox")))] },
  { name: "Ikan", theme: "laut", parts: () => { const f = lg("#ffb84d", "#f47a2a"); return [
    P("ekor", "ekor", path("M112 150 Q36 66 38 146 Q34 234 112 162Z", f)), P("atas", "sirip atas", path("M134 92 Q190 20 262 88 Q200 104 134 92Z", f)), P("bawah", "sirip bawah", path("M162 214 Q206 280 246 212Z", f)),
    P("badan", "badan", oval(206, 154, 118, 78, lg("#ffd66b", "#ff9a3d")) + eye(278, 138, 14) + oval(258, 172, 14, 9, "#ff7f7f", 0, 'opacity=".6"') + laugh(300, 168, 22)),
    P("samping", "sirip samping", path("M218 160 Q156 164 158 210 Q214 214 232 176Z", "#e8661f"))]; } },
  { name: "Burung", theme: "taman", parts: () => { const w = lg("#4f9be8", "#2f6fc4"); return [
    P("ekor", "ekor", path("M130 176 Q66 180 30 232 Q90 246 146 216Z", w)), P("kaki", "kaki", line("M182 232 V272 M168 274 H198 M224 232 V272 M210 274 H240", "#f58f2a", 9)),
    P("badan", "badan", oval(200, 176, 82, 68, lg("#7cc6ff", "#3d8fe0")) + oval(226, 196, 48, 44, "#fff6df")), P("sayap", "sayap", path("M136 150 Q190 128 212 172 Q200 222 132 218 Q152 190 136 150Z", w)),
    P("kepala", "kepala", path("M246 42 Q236 14 256 12 Q256 22 264 22 Q278 16 278 30 Q266 36 266 46Z", "#ff8a5a") + dot(262, 94, 54, lg("#8fd0ff", "#4f9fe8")) + eye(276, 86, 11) + path("M306 84 Q346 92 350 104 Q330 118 304 110Z", lg("#ffc04a", "#f58f2a")) + oval(258, 112, 12, 8, "#ff7f9b", 0, 'opacity=".6"'))]; } },
  { name: "Kucing", theme: "peternakan", parts: () => [
    P("ekor", "ekor", line("M102 190 Q34 190 42 118 Q48 84 74 98", ANIMALS.cat.limb, 21)), P("kaki", "kaki", legs4("cat")), P("badan", "badan", torso("cat", line("M140 138 V160 M166 132 V156 M192 132 V156", ANIMALS.cat.limb, 9))),
    P("kalung", "kalung", path("M218 160 Q252 196 306 182 L304 200 Q250 214 210 178Z", "#ff6b8a") + dot(258, 208, 14, "#ffd84d") + dot(258, 211, 4, INK)), P("kepala", "kepala", at(278, 124, .95, head("cat")))] },
  { name: "Kelinci", theme: "salju", parts: () => [
    P("ekor", "ekor", dot(88, 184, 30, lg("#ffd3e2", "#ffb0cb"))), P("telinga", "telinga", at(278, 130, .95, ears("rabbit"))), P("kaki", "kaki", legs4("rabbit")), P("badan", "badan", torso("rabbit")), P("kepala", "kepala", at(278, 130, .95, headBase("rabbit")))] },
  { name: "Sapi", theme: "peternakan", parts: () => [
    P("ekor", "ekor", line("M98 170 Q48 176 52 234", "#cbb6ad", 10) + oval(52, 240, 13, 19, "#8a6a5c")), P("kaki", "kaki", legs4("cow")), P("badan", "badan", torso("cow", oval(134, 172, 28, 23, "#8a6a5c", -14) + oval(196, 152, 24, 16, "#8a6a5c", 10))),
    P("lonceng", "lonceng", path("M218 160 Q252 196 306 182 L304 198 Q250 212 210 176Z", "#4fb4e4") + path("M238 240 Q240 200 260 200 Q280 200 282 240Z", lg("#ffe07a", "#f7a22c")) + dot(260, 244, 8, "#c9801f")), P("kepala", "kepala", at(280, 120, .95, head("cow")))] },
  { name: "Gajah", theme: "hutan", parts: () => [
    P("ekor", "ekor", line("M94 166 Q50 176 48 222", ANIMALS.elephant.limb, 10) + dot(48, 226, 11, "#6579ad")), P("telinga", "telinga", at(276, 120, 1, ears("elephant"))), P("kaki", "kaki", legs4("elephant")), P("badan", "badan", torso("elephant")), P("kepala", "kepala dan belalai", at(276, 120, 1, headBase("elephant")))] },
  { name: "Kura-kura", theme: "pantai", parts: () => [
    P("ekor", "ekor", path("M96 214 Q48 214 32 238 Q72 250 106 236Z", lg(...ANIMALS.turtle.c))), P("kaki", "kaki", [[124, 244, 14], [220, 244, -14]].map(([x, y, r]) => oval(x, y, 21, 32, ANIMALS.turtle.limb, r)).join("")), P("perut", "perut", path("M78 212 H268 Q262 250 172 250 Q86 250 78 212Z", lg("#fff6c9", "#eed98f"))),
    P("kepala", "kepala", path("M236 236 Q266 220 270 170 L320 176 Q312 246 250 250Z", lg(...ANIMALS.turtle.c)) + at(306, 142, .82, headBase("turtle"))),
    P("tempurung", "tempurung", path("M66 216 Q70 92 172 88 Q274 92 278 216 Q172 238 66 216Z", lg("#d99a5e", "#9c5f38")) + path("M172 116 L206 136 V172 L172 192 L138 172 V136Z M100 150 L124 140 V174 L98 192 Q92 170 100 150Z M244 150 L220 140 V174 L246 192 Q252 170 244 150Z", "#f0bd7e"))] },
  { name: "Kupu-kupu", theme: "taman", parts: () => { const wing = (a, b, spot) => oval(130, 104, 78, 56, lg(a, b), 28) + dot(112, 94, 20, spot) + dot(154, 118, 11, "#fff", 'opacity=".8"'), low = (a, b, spot) => oval(142, 204, 56, 44, lg(a, b), -32) + dot(134, 210, 14, spot), flip = (s) => `<g transform="matrix(-1 0 0 1 400 0)">${s}</g>`; return [
    P("antena", "antena", line("M190 84 Q176 40 150 32 M210 84 Q224 40 250 32", "#6b4a78", 7) + dot(148, 32, 10, "#ffd84d") + dot(252, 32, 10, "#ffd84d")),
    P("sayapkiri", "sayap kiri atas", wing("#ff9fc4", "#f0649a", "#ffe07a")), P("sayapkanan", "sayap kanan atas", flip(wing("#93b9ff", "#5a7fe6", "#ffe07a"))),
    P("bawah", "sayap bawah", low("#ffc766", "#ff9440", "#fff3c4") + flip(low("#ffc766", "#ff9440", "#fff3c4"))),
    P("badan", "badan", oval(200, 178, 22, 72, lg("#b58ae0", "#7d57b8")) + line("M182 176 Q200 184 218 176 M182 200 Q200 208 218 200", "#6b4a9c", 5) + dot(200, 104, 34, lg("#c9a4ee", "#9a72d0")) + eye(188, 102, 7) + eye(212, 102, 7) + smile(200, 115, 16))]; } },
];
export const creatureSVG = (i) => `<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${themeInner(CREATURES[i].theme)}<rect width="400" height="300" fill="#fff" opacity=".28"/>${CREATURES[i].parts().map(p => p.svg).join("")}</svg>`;

/* ================= PETA CARI JALAN ================= */
const tile = (inner) => `<svg viewBox="-50 -50 100 100" aria-hidden="true">${inner}</svg>`;
export const WALLS = {
  pohon: ["pohon", () => tile(tree(0, 42, .72))], bunga: ["semak bunga", () => tile(bush(0, 14, .8) + bloom(-20, 0, "#ff8fb4", 1.1) + bloom(18, 4, "#ffd1e3", 1.1) + bloom(0, -14, "#ffb84d", 1.1))],
  cemara: ["cemara", () => tile(pine(0, 42, .86))], salju: ["cemara bersalju", () => tile(pine(0, 42, .86, true))],
  jamur: ["jamur", () => tile(mush(0, 34, 1.2))], batu: ["batu", () => tile(rock(0, 26, 1.15))],
  musimgugur: ["pohon jingga", () => tile(tree(0, 42, .72, "#ffd071", "#f08a48"))],
  karang: ["karang", () => tile(at(0, 40, .95, `<g stroke="${lg("#ff9fb8", "#e8557f")}" stroke-width="15" stroke-linecap="round" fill="none"><path d="M0 0 V-68 M0 -18 Q-26 -24 -26 -50 M0 -30 Q28 -32 26 -60"/></g>`))],
};
export const houseTile = () => tile(path("M-26 -2 H26 V34 H-26Z", "#fff1df") + path("M-38 0 L0 -36 L38 0Z", lg("#ff8a80", "#e6496a")) + path("M-9 34 V14 Q0 4 9 14 V34Z", "#a9713f"));
export const starTile = () => tile(dot(0, 0, 40, "#fff3a8", 'opacity=".7"') + at(0, 1, 1.75, path(starShape, lg("#ffe45c", "#ffab2e"), 'stroke="#fff" stroke-width="2.500" stroke-linejoin="round"')));
export const starIcon = (on = true) => `<svg class="star" viewBox="-24 -24 48 48" aria-hidden="true">${path(starShape, on ? lg("#ffe45c", "#ffab2e") : "#e6dccb", `stroke="${on ? "#f08f1f" : "#cfc2ab"}" stroke-width="2" stroke-linejoin="round"`)}</svg>`;

/* ================= KARTU BERANDA & UI ================= */
const nest = (x, y, w, svg) => svg.replace("<svg ", `<svg x="${x}" y="${y}" width="${w}" height="${w}" `);
const wrap = (vb, inner) => `<svg viewBox="${vb}" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${inner}</svg>`;
const KNOB = "M0 0 H37 C42 0 42 -4 40 -8 C36 -16 42 -22 50 -22 C58 -22 64 -16 60 -8 C58 -4 58 0 63 0 H100 V37 C100 42 104 42 108 40 C116 36 122 42 122 50 C122 58 116 64 108 60 C104 58 100 58 100 63 V100 H63 C58 100 58 96 60 92 C64 84 58 78 50 78 C42 78 36 84 40 92 C42 96 42 100 37 100 H0 V63 C0 58 4 58 8 60 C16 64 22 58 22 50 C22 42 16 36 8 40 C4 42 0 42 0 37Z";
export const bigPiece = (a, b) => `<svg viewBox="-12 -34 146 146" aria-hidden="true"><path d="${KNOB}" fill="${b}" transform="translate(0 7)" stroke="${b}" stroke-width="9" stroke-linejoin="round"/><path d="${KNOB}" fill="${lg(a, b)}" stroke="${a}" stroke-width="9" stroke-linejoin="round"/><path d="M6 8 H34" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".5"/></svg>`;
const finger = (x, y, s, r = 0) => at(x, y, s, path("M-9 -34 Q-9 -46 0 -46 Q9 -46 9 -34 V-10 Q28 -10 28 6 Q28 34 4 34 Q-20 34 -26 4 Q-20 -6 -9 2Z", lg("#ffe07a", "#ffb52e"), 'stroke="#fff" stroke-width="4" stroke-linejoin="round"'), r);
const CARDS = {
  jigsaw: () => wrap("0 0 300 340", `<g transform="translate(-50 -30)">${sceneInner("fox")}</g>` +
    line("M150 0 V60 C150 66 146 66 142 64 C132 60 126 66 126 76 C126 86 132 92 142 88 C146 86 150 86 150 92 V340 M0 170 H52 C58 170 58 166 56 162 C52 152 58 146 68 146 C78 146 84 152 80 162 C78 166 78 170 84 170 H300", "#fff", 5, 'opacity=".85"') + at(238, 262, .82, `<g transform="translate(-50 -50)">${path(KNOB, "#1d3a3a", 'opacity=".25" transform="translate(4 9)"')}${path(KNOB, lg("#ffe07a", "#ff9f45"), 'stroke="#fff" stroke-width="6" stroke-linejoin="round"')}</g>`, -14) + finger(262, 318, .8, -24)),
  part: () => { const ps = CREATURES[0].parts(), get = (id) => ps.find(p => p.id === id).svg; return wrap("0 0 300 340", sky("#bfe4ff", "#f1e8ff", 340) + sun(250, 52, .8) + cloud(70, 48, .7) + path("M0 270 Q150 236 300 266 V340 H0Z", lg("#b9ec9a", "#6cc968")) +
    `<g transform="translate(-28 28) scale(.92)"><g fill="none" stroke="#fff" stroke-width="5" stroke-dasharray="9 9"><path d="M112 158 Q50 160 34 210 Q70 236 126 214"/></g>${get("sirip")}${get("kaki")}${get("badan")}${get("kepala")}</g><g transform="translate(24 -96) scale(.78)" style="filter:drop-shadow(0 0 7px #ffe45c)">${get("ekor")}</g>` + finger(112, 116, .72, 190) + bush(20, 330, .8) + bush(286, 332, .8)); },
  path: () => wrap("0 0 240 200", `<rect width="240" height="200" fill="${lg("#c6efa8", "#8fd884")}"/>` + line("M34 160 H100 V96 H164 V46 H214", "#fff3cf", 38) + line("M34 160 H100 V96 H164 V46 H200", "#f2cf8a", 5, 'stroke-dasharray="2 14"') + `${nest(4, 118, 62, houseTile())}${nest(176, 10, 62, starTile())}` + at(102, 92, .42, head("rabbit")) + tree(40, 88, .62) + mush(204, 168, .8) + rock(154, 176, .7) + bush(98, 22, .5)),
  match: () => wrap("0 0 240 200", `<g transform="translate(-30 -40) scale(.85)">${themeInner("hutan")}</g>` + [[24, "star"], [88, "heart"], [152, "circle"]].map(([x, s], i) => `<rect x="${x}" y="30" width="62" height="62" rx="16" fill="${lg("#fff6e3", "#f3d9ae")}"/>${nest(x + 9, 39, 44, i === 1 ? shapeSVG(s, SHAPE_COLORS[0]) : holeSVG(s))}`).join("") + `<rect x="42" y="132" width="156" height="50" rx="25" fill="#ffe57a" stroke="#fff" stroke-width="5"/>${nest(62, 137, 40, shapeSVG("circle", SHAPE_COLORS[3]))}${nest(138, 137, 40, shapeSVG("star", SHAPE_COLORS[2]))}` + line("M156 128 Q186 118 182 100", "#fff", 4, 'stroke-dasharray="5 8"')),
  sudoku: () => wrap("0 0 240 200", `<rect width="240" height="200" fill="${lg("#a9b8ff", "#7f8fe8")}"/>` + ["cow", "pig", "lion", "lion", "", "cow", "pig", "lion", "frog"].map((f, i) => { const x = 9 + i % 3 * 76, y = -8 + Math.floor(i / 3) * 74; return `<rect x="${x}" y="${y}" width="70" height="68" rx="17" fill="${f ? lg("#fff", "#eef0ff") : "#6474d8"}"/>` + (f ? at(x + 35, y + 38, .4, head(f)) : at(x + 35, y + 40, .56, head("frog")) + twinkle(x + 4, y + 4, 1)); }).join("")),
  clock: () => wrap("0 0 240 200", `<rect width="240" height="200" fill="${lg("#8fe6d6", "#48bfae")}"/>` + dot(120, 100, 88, "#fff", 'opacity=".9"') + `<svg x="40" y="20" width="160" height="160" viewBox="0 0 400 400">${`<clipPath id="card-clip"><circle cx="200" cy="200" r="198"/></clipPath><g clip-path="url(#card-clip)">${sceneInner("cow")}</g>`}</svg><g transform="rotate(90 160 140)"><svg x="121" y="101" width="78" height="78" viewBox="200 200 200 200">${sceneInner("cow")}</svg><rect x="121" y="101" width="78" height="78" rx="8" fill="none" stroke="#fff" stroke-width="6"/></g>` + at(206, 52, 1, path("M-24 14 A28 28 0 0 1 14 -22 L20 -34 L32 -4 L0 -2 L7 -11 A15 15 0 0 0 -11 14Z", lg("#ffe07a", "#ffb52e"), 'stroke="#fff" stroke-width="4" stroke-linejoin="round"'))),
};
export const cardArt = (id) => CARDS[id]();
export const mapThumb = (th, lv) => wrap("0 0 200 200", `<rect width="200" height="200" fill="${lg("#c6efa8", "#8fd884")}"/>` + line(lv % 2 ? "M34 160 H100 V96 H164 V44" : "M34 160 V100 H110 V44 H164", "#fff3cf", 34) + `${nest(6, 126, 58, houseTile())}${nest(134, 12, 60, starTile())}` + `${nest(8, 14, 66, WALLS[th.wall][1]())}${nest(130, 126, 62, WALLS[th.wall][1]())}${nest(lv % 2 ? 72 : 76, 66, 62, faceSVG(th.char))}`);
export const facesThumb = (faces) => wrap("0 0 200 200", `<rect width="200" height="200" fill="${lg("#a9b8ff", "#7f8fe8")}"/>` + faces.map((f, i) => { const x = 12 + i % 2 * 90, y = 12 + Math.floor(i / 2) * 90; return `<rect x="${x}" y="${y}" width="84" height="84" rx="20" fill="${lg("#fff", "#eef0ff")}"/>` + at(x + 42, y + 47, .5, head(f)); }).join(""));

export const deskSVG = () => `<svg class="desk" viewBox="0 0 1280 800" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="1280" height="800" fill="${lg("#a6ebdc", "#6fd0c4")}"/><path d="M1280 330 Q1130 420 1090 560 Q1040 700 900 800 H1280Z" fill="${lg("#f8b679", "#e8935a")}"/>${line("M1280 440 Q1180 500 1140 640 M1280 560 Q1210 620 1180 800", "#d9804a", 5, 'opacity=".45"')}
  ${[["#ff8a94", "#e84768", 70, 720, -24], ["#ffd66b", "#f7a22c", 140, 760, -12], ["#93b9ff", "#4f79e0", 1206, 690, 28]].map(([a, b, x, y, r]) => at(x, y, 1.5, `<rect x="-14" y="-60" width="28" height="100" rx="5" fill="${lg(a, b)}"/><path d="M-14 -58 L-6 -84 H6 L14 -58Z" fill="${a}"/><rect x="-14" y="-40" width="28" height="7" fill="#fff" opacity=".6"/>`, r)).join("")}
  ${at(90, 140, 1.5, path("M0 40 Q-46 0 0 -56 Q46 0 0 40Z", lg("#9ae274", "#3fae5a")) + line("M0 40 V-30", "#fff", 3, 'opacity=".5"'), -30)}${at(1190, 190, 2.4, path(starShape, lg("#ffe45c", "#ffab2e")), 14)}${at(1230, 420, 1.5, bloom(0, 0, "#fff", 2))}</svg>`;

// Bingkai level bergelombang: deretan bulatan mengikuti persegi bersudut tumpul.
export const frameSVG = (blue) => {
  const bumps = [];
  for (let i = 0; i < 24; i++) { const a = i / 24 * Math.PI * 2, c = Math.cos(a), s = Math.sin(a), k = 40 / (Math.abs(c) ** 5 + Math.abs(s) ** 5) ** .2; bumps.push(dot((50 + c * k).toFixed(1), (50 + s * k).toFixed(1), 8.6, "currentColor")); }
  const [a, b] = blue ? ["#a7c4ff", "#7095f2"] : ["#ffc56a", "#ff9145"];
  return `<svg viewBox="0 0 100 100" aria-hidden="true"><g style="color:${b}">${bumps.join("")}</g><rect x="8" y="8" width="84" height="84" rx="17" fill="${lg(a, b)}"/><path d="M22 12 H78" stroke="#fff" stroke-width="2.4" stroke-linecap="round" opacity=".6"/></svg>`;
};
const icon = (inner) => `<svg viewBox="0 0 48 48" aria-hidden="true">${inner}</svg>`;
export const ICONS = {
  back: icon(line("M36 24 H14 M23 13 L12 24 L23 35", "#fff", 7)),
  reset: icon(line("M34 14 A15 15 0 1 0 39 27", "#fff", 6.5) + path("M27 17 L41 19 L40 4Z", "#fff")),
  picture: icon(`<rect x="6" y="9" width="36" height="30" rx="7" fill="#fff"/>` + path("M10 35 L20 21 L27 30 L31 25 L38 35Z", "#ff8a5a") + dot(32, 17, 4, "#ffc93d")),
  hint: icon(line("M29 30 L41 42", "#ff9a3d", 9) + dot(20, 20, 15, "#ffb84d") + dot(20, 20, 10, lg("#d9f6ff", "#7fd0f5")) + line("M14 18 Q15 14 19 13", "#fff", 3)),
  collection: icon(path("M5 14 Q14 8 24 14 Q34 8 43 14 V40 Q34 34 24 40 Q14 34 5 40Z", lg("#ff9a94", "#ee4f62")) + path("M9 14 Q16 10 23 15 V36 Q16 31 9 35Z M39 14 Q32 10 25 15 V36 Q32 31 39 35Z", "#fff8ea") + at(16, 23, .36, path(starShape, "#ffb52e")) + at(32, 23, .36, path(starShape, "#5ac8b8"))),
  lock: `<svg viewBox="0 0 64 72" aria-hidden="true">${line("M18 34 V22 a14 14 0 0 1 28 0 V34", "#d5ddea", 8)}<rect x="7" y="30" width="50" height="38" rx="13" fill="${lg("#ffe27a", "#f9b32c")}"/>${dot(32, 46, 5.5, "#8a5216")}<rect x="29.500" y="47" width="5" height="11" rx="2.500" fill="#8a5216"/></svg>`,
  check: icon(line("M12 25 L21 34 L37 15", "#fff", 7)),
};

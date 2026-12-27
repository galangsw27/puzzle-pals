// Penghubung game dengan aset gambar di assets/. Semua gambar dirender dari model 3D orisinal di tools/assets/.
import { PARTS } from "./assets/parts.js";

const url = (name) => `./assets/${name}.webp`;
export const img = (name, cls = "") => `<img src="${url(name)}" alt="" draggable="false" decoding="sync"${cls ? ` class="${cls}"` : ""}>`;
const image = (name, x, y, w, h = w) => `<image href="${url(name)}" x="${x}" y="${y}" width="${w}" height="${h}"/>`;

export const FACE_NAMES = { fox: "rubah", cat: "kucing", rabbit: "kelinci", cow: "sapi", pig: "babi", lion: "singa", frog: "katak", bear: "beruang", panda: "panda", chick: "anak ayam", penguin: "penguin", owl: "burung hantu", dino: "dino", elephant: "gajah", turtle: "kura-kura" };
export const face = (k) => img("face/" + k);
export const hero = (k) => img("hero/" + k);

/* Pemandangan 400x400 untuk jigsaw dan putar gambar */
export const sceneInner = (kind) => image("scene/" + kind, 0, 0, 400);
export const sceneThumb = (kind) => img("thumb/scene-" + kind);

/* Bentuk */
export const SHAPE_NAMES = { circle: "lingkaran", heart: "hati", diamond: "belah ketupat", star: "bintang", triangle: "segitiga", square: "persegi", hexagon: "segi enam", moon: "bulan", flower: "bunga" };
export const shape = (name) => img("shape/" + name);
export const hole = (name) => img("hole/" + name);
export const backdrop = (theme) => img("back/" + theme, "bg");
export const backThumb = (theme) => img("thumb/back-" + theme);

/* Susun Bagian. Urutan = urutan tumpuk dari belakang ke depan; box = [kiri, atas, lebar, tinggi] dalam persen. */
const part = (i, pairs) => pairs.map(([id, label]) => ({ id, label, box: PARTS[`${i}-${id}`], img: img(`part/${i}-${id}`) }));
export const CREATURES = [
  ["Dino", "hutan", [["ekor", "ekor"], ["sirip", "sirip punggung"], ["kaki", "kaki"], ["badan", "badan"], ["kepala", "leher dan kepala"]]],
  ["Rubah", "taman", [["ekor", "ekor"], ["kaki", "kaki"], ["badan", "badan"], ["syal", "syal"], ["kepala", "kepala"]]],
  ["Ikan", "laut", [["ekor", "ekor"], ["atas", "sirip atas"], ["bawah", "sirip bawah"], ["badan", "badan"], ["samping", "sirip samping"]]],
  ["Burung", "taman", [["ekor", "ekor"], ["kaki", "kaki"], ["badan", "badan"], ["sayap", "sayap"], ["kepala", "kepala"]]],
  ["Kucing", "peternakan", [["ekor", "ekor"], ["kaki", "kaki"], ["badan", "badan"], ["kalung", "kalung"], ["kepala", "kepala"]]],
  ["Kelinci", "salju", [["ekor", "ekor"], ["telinga", "telinga"], ["kaki", "kaki"], ["badan", "badan"], ["kepala", "kepala"]]],
  ["Sapi", "peternakan", [["ekor", "ekor"], ["kaki", "kaki"], ["badan", "badan"], ["lonceng", "lonceng"], ["kepala", "kepala"]]],
  ["Gajah", "hutan", [["ekor", "ekor"], ["telinga", "telinga"], ["kaki", "kaki"], ["badan", "badan"], ["kepala", "kepala dan belalai"]]],
  ["Kura-kura", "pantai", [["ekor", "ekor"], ["kaki", "kaki"], ["perut", "perut"], ["kepala", "kepala"], ["tempurung", "tempurung"]]],
  ["Kupu-kupu", "taman", [["antena", "antena"], ["bawah", "sayap bawah"], ["sayapkiri", "sayap kiri atas"], ["sayapkanan", "sayap kanan atas"], ["badan", "badan"]]],
].map(([name, theme, pairs], i) => ({ name, theme, parts: part(i, pairs) }));
export const creatureThumb = (i) => img("thumb/creature-" + i);

/* Cari Jalan */
export const WALLS = { pohon: "pohon", bunga: "semak bunga", cemara: "cemara", salju: "cemara bersalju", jamur: "jamur", batu: "batu", musimgugur: "pohon jingga", sakura: "pohon sakura" };
export const wall = (k) => img("tile/" + k);
export const houseTile = () => img("tile/rumah");
export const star = (on = true) => img(on ? "ui/star" : "ui/star-off", "star");
export const mapThumb = ({ char, wall: w }, flip) => `<svg viewBox="0 0 200 200" aria-hidden="true"><rect width="200" height="200" fill="#8bd668"/>
  <path d="${flip ? "M38 162 H100 V100 H164 V44" : "M38 162 V100 H112 V44 H164"}" fill="none" stroke="#ffe9b8" stroke-width="42" stroke-linejoin="round" stroke-linecap="round"/>
  ${image("tile/" + w, 4, 8, 78)}${image("tile/" + w, 124, 118, 78)}${image("tile/rumah", 2, 124, 66)}${image("ui/star", 136, 14, 56)}${image("hero/" + char, 62, 46, 88)}</svg>`;
export const facesThumb = (faces) => `<svg viewBox="0 0 200 200" aria-hidden="true"><rect width="200" height="200" fill="#8399f4"/>${faces.map((f, i) => { const x = 11 + i % 2 * 91, y = 11 + (i >> 1) * 91; return `<rect x="${x}" y="${y}" width="87" height="87" rx="22" fill="#fffaf0"/>${image("face/" + f, x + 6, y + 6, 75)}`; }).join("")}</svg>`;

/* Dimuat diam-diam setelah beranda tampil supaya daftar level langsung terisi. */
const SCENE_NAMES = ["fox", "rocket", "fish", "dino", "cat", "car", "boat", "flower", "bird", "house", "cow", "owl"];
const THEME_NAMES = ["hutan", "pantai", "taman", "peternakan", "salju", "laut"];
export const preload = () => [...SCENE_NAMES.map(k => "thumb/scene-" + k), ...THEME_NAMES.map(k => "thumb/back-" + k), ...CREATURES.map((_, i) => "thumb/creature-" + i), "ui/frame-orange", "ui/frame-blue", "ui/lock", "ui/check", "ui/star-off", "ui/desk", ...Object.keys(FACE_NAMES).map(k => "face/" + k), ...Object.keys(WALLS).map(k => "tile/" + k), "tile/rumah"].map(n => { const i = new Image(); i.src = url(n); return i; });

/* Beranda dan antarmuka */
export const card = (id) => img("card/" + id);
export const ui = (name) => img("ui/" + name);
export const frame = (blue) => img(blue ? "ui/frame-blue" : "ui/frame-orange");

// Puzzle Pals v3: navigasi, progres, suara, dan enam game x 10 level.
// Gambar ada di art.js, dino loading 3D di dino.js.
import * as Art from "./art.js";
import { playDino, stopDino } from "./dino.js";

const $ = (id) => document.getElementById(id);
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
const LEVELS = 10;
const range = (n) => Array.from({ length: n }, (_, i) => i);
const wait = (ms) => new Promise(r => setTimeout(r, ms));
const rng = (seed) => { let a = seed >>> 0; return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; };
const shuffle = (arr, r) => { const a = [...arr]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const say = (t) => { $("live").textContent = t; };
const cap = (t) => t[0].toUpperCase() + t.slice(1);

/* ================= PROGRES ================= */
const GAMES = [
  { id: "part", name: "Susun Bagian", instruction: "Seret bagian tubuh ke bayangannya sampai hewannya utuh!" },
  { id: "path", name: "Cari Jalan", instruction: "Sentuh petak di sebelahmu untuk berjalan ke bintang. Hindari rintangan!" },
  { id: "match", name: "Cocokkan Bentuk", instruction: "Seret bentuk ke lubang yang sama." },
  { id: "sudoku", name: "Sudoku Hewan", instruction: "Pilih hewan, lalu sentuh kotak kosong. Tiap baris, kolom, dan kotak warna harus beda semua." },
  { id: "clock", name: "Putar Gambar", instruction: "Sentuh potongan untuk memutarnya sampai gambarnya pas." },
  { id: "jigsaw", name: "Susun Jigsaw", instruction: "Seret potongan ke papan. Bisa juga sentuh potongan, lalu sentuh tempatnya." },
];
const gameOf = (id) => GAMES.find(g => g.id === id);
const STORE = "puzzle-pals-v2"; // nama lama dipertahankan supaya progres pemain tidak hilang
function loadState() {
  let raw = null;
  try { raw = JSON.parse(localStorage.getItem(STORE)); } catch { /* data rusak atau storage diblokir */ }
  const games = {};
  for (const g of GAMES) {
    const saved = raw?.games?.[g.id], stars = {};
    for (let lv = 1; lv <= LEVELS; lv++) {
      const n = Number(saved?.stars?.[lv]);
      if (n >= 1) stars[lv] = Math.min(3, Math.floor(n));
    }
    games[g.id] = { unlocked: Math.min(LEVELS, Math.max(1, Math.floor(Number(saved?.unlocked)) || 1)), stars };
  }
  return { sound: raw?.sound !== false, games };
}
const state = loadState();
const save = () => { try { localStorage.setItem(STORE, JSON.stringify(state)); } catch { /* mode privat: main tanpa simpan */ } };
const starsOf = (id) => Object.values(state.games[id].stars).reduce((a, b) => a + b, 0);
const doneCount = (id) => Object.keys(state.games[id].stars).length;
const totalStars = () => GAMES.reduce((n, g) => n + starsOf(g.id), 0);

/* ================= SUARA ================= */
let audio = null;
function tone(freq, delay, dur, type = "sine", vol = .16) {
  if (!state.sound) return;
  try {
    audio ||= new (window.AudioContext || window.webkitAudioContext)();
    if (audio.state === "suspended") audio.resume();
    const t = audio.currentTime + delay, o = audio.createOscillator(), g = audio.createGain();
    o.type = type; o.frequency.value = freq;
    g.gain.setValueAtTime(.001, t);
    g.gain.linearRampToValueAtTime(vol, t + .012);
    g.gain.exponentialRampToValueAtTime(.001, t + dur);
    o.connect(g).connect(audio.destination);
    o.start(t); o.stop(t + dur);
  } catch { /* tanpa suara */ }
}
const sfx = {
  good: () => { tone(660, 0, .14); tone(880, .1, .2); },
  bad: () => tone(220, 0, .22, "triangle", .1),
  tap: () => tone(520, 0, .07, "triangle", .08),
  win: () => [523, 659, 784, 1047].forEach((f, i) => tone(f, i * .13, .3)),
};

/* ================= LAYAR ================= */
let loadingRun = 0;
async function showLoading(text, ms) {
  const run = ++loadingRun, el = $("loading"), fill = $("load-fill");
  $("loading-text").textContent = text;
  el.style.display = "grid"; el.classList.remove("fade");
  fill.style.transitionDuration = "0s"; fill.style.width = "10%";
  void fill.offsetWidth;
  fill.style.transitionDuration = ms + "ms"; fill.style.width = "100%";
  playDino($("dino-canvas"), reduced, () => { $("dino-fallback").style.display = "none"; });
  await wait(ms);
  if (run !== loadingRun) return;
  el.classList.add("fade");
  setTimeout(() => { if (run === loadingRun) { el.style.display = "none"; stopDino(); } }, reduced ? 30 : 420);
}
let session = 0; // naik tiap pindah layar; aksi tertunda dari level lama jadi batal
let cur = { game: null, level: 1, mistakes: 0, hints: 0 };
let game = {};   // level yang sedang dimainkan: { hint, picture }
function showScreen(name) {
  for (const s of ["home", "levels", "game"]) $("screen-" + s).hidden = s !== name;
  if (name !== "game") { session++; unwireDrag(); game = {}; $("game-stage").innerHTML = ""; $("shared-scene").innerHTML = ""; }
}
function goHome() {
  $("total-stars").textContent = totalStars();
  const card = (id, size) => { const g = gameOf(id); return `<button type="button" class="game-card ${size}" data-game="${id}" aria-label="${g.name}, selesai ${doneCount(id)} dari ${LEVELS} level">
      <span class="card-art">${Art.cardArt(id)}<span class="card-progress">${doneCount(id)}/${LEVELS}</span></span><span class="card-name">${g.name}</span></button>`; };
  $("carousel").innerHTML = card("part", "big") + ["path", "match", "sudoku", "clock"].map(id => card(id, "small")).join("") + card("jigsaw", "big");
  showScreen("home");
}
const LEVEL_THUMB = {
  jigsaw: (i) => Art.sceneSVG(JIGSAW_LEVELS[i].kind),
  match: (i) => Art.themeSVG(MATCH_LEVELS[i].theme),
  part: (i) => Art.creatureSVG(i),
  path: (i) => Art.mapThumb(PATH_THEMES[i], i + 1),
  sudoku: (i) => Art.facesThumb(SUDOKU_FACES[i]),
  clock: (i) => Art.sceneSVG(CLOCK_LEVELS[i].kind),
};
function openLevels(id) {
  const st = state.games[id];
  cur = { ...cur, game: id };
  $("levels-title").textContent = gameOf(id).name;
  $("levels-progress").textContent = `Selesai ${doneCount(id)} dari ${LEVELS} level`;
  $("level-grid").className = "level-grid " + (["match", "part"].includes(id) ? "blue" : "orange");
  $("level-grid").innerHTML = range(LEVELS).map(i => {
    const lv = i + 1, locked = lv > st.unlocked, stars = st.stars[lv] || 0;
    return `<button type="button" class="level-card ${locked ? "locked" : ""}" data-level="${lv}" ${locked ? "disabled" : ""}
      aria-label="Level ${lv}${locked ? ", terkunci" : stars ? `, selesai, ${stars} bintang` : ""}">
      <span class="frame">${Art.frameSVG(["match", "part"].includes(id))}</span><span class="thumb">${LEVEL_THUMB[id](i)}</span><span class="level-num">${lv}</span>
      ${stars ? `<span class="level-check">${Art.ICONS.check}</span><span class="level-stars">${range(3).map(n => Art.starIcon(n < stars)).join("")}</span>` : ""}
      ${locked ? `<span class="level-lock">${Art.ICONS.lock}</span>` : ""}</button>`;
  }).join("");
  showScreen("levels");
}
async function startLevel(id, level) {
  const mine = ++session, g = gameOf(id);
  unwireDrag();
  // Isi level diganti di balik layar loading, jadi tidak ada kedipan level lama.
  setTimeout(() => {
    if (mine !== session) return;
    cur = { game: id, level, mistakes: 0, hints: 0 };
    game = {};
    $("game-title").innerHTML = `<span>${g.name}</span> <span>Level ${level}</span>`;
    $("game-instruction").textContent = g.instruction;
    $("game-stage").innerHTML = ""; $("shared-scene").innerHTML = "";
    $("screen-game").dataset.game = id;
    showScreen("game");
    game = RENDER[id](level, $("game-stage")) || {};
    $("btn-picture").hidden = !game.picture;
    $("btn-picture").setAttribute("aria-pressed", "false");
  }, 60);
  await showLoading(`${g.name}, level ${level}`, reduced ? 150 : 650);
  if (mine === session) say(`${g.name} level ${level}. ${g.instruction}`);
}
function finish(message) {
  const mine = session;
  unwireDrag();
  say(message);
  setTimeout(() => { if (mine === session) winLevel(); }, reduced ? 300 : 900);
}
function winLevel() {
  const { game: id, level, mistakes, hints } = cur, slips = mistakes + hints;
  const stars = slips <= 1 ? 3 : slips <= 4 ? 2 : 1, st = state.games[id];
  const before = stickerCount();
  st.stars[level] = Math.max(st.stars[level] || 0, stars);
  st.unlocked = Math.min(LEVELS, Math.max(st.unlocked, level + 1));
  save(); sfx.win(); confetti();
  const gotSticker = stickerCount() > before;
  $("win-stars").innerHTML = range(3).map(i => Art.starIcon(i < stars)).join("");
  $("win-stars").setAttribute("aria-label", `${stars} dari 3 bintang`);
  $("win-text").textContent = (level === LEVELS ? "Semua level di game ini selesai!" : `Level ${level} selesai!`) + (gotSticker ? " Ada stiker baru di Koleksi." : "");
  $("win-next").hidden = level === LEVELS;
  $("win-dialog").showModal();
  $(level === LEVELS ? "win-home" : "win-next").focus();
}
function confetti() {
  if (reduced) return;
  const colors = ["#ff7f8f", "#ffd84d", "#4ccfb8", "#7fa8ff", "#ff9fc4"];
  $("confetti").innerHTML = range(60).map(i => `<span style="left:${Math.random() * 100}%;background:${colors[i % 5]};animation-delay:${Math.random() * .5}s"></span>`).join("");
  setTimeout(() => { $("confetti").innerHTML = ""; }, 3000);
}
const replay = (el, cls) => { if (!el) return; el.classList.remove(cls); void el.offsetWidth; el.classList.add(cls); };
const wrong = (el, msg) => { cur.mistakes++; sfx.bad(); replay(el, "shake"); say(msg); };
const right = (msg) => { sfx.good(); say(msg); };
const glow = (...els) => els.forEach(el => { if (!el) return; replay(el, "hint-glow"); setTimeout(() => el.classList.remove("hint-glow"), 2400); });

/* ================= SERET / SENTUH / KEYBOARD =================
   Potongan memakai [data-piece], tempatnya [data-target]. Mengembalikan pembatal. */
let dragAbort = null, dragGhost = null;
function unwireDrag() { dragAbort?.abort(); dragAbort = null; dragGhost?.remove(); dragGhost = null; }
function wireDrag(stage, onDrop, { ghostWidth } = {}) {
  unwireDrag();
  dragAbort = new AbortController();
  const opt = { signal: dragAbort.signal };
  let selected = null, drag = null, suppressClick = 0;
  const select = (el) => {
    selected?.classList.remove("selected"); selected?.setAttribute("aria-pressed", "false");
    selected = el;
    el?.classList.add("selected"); el?.setAttribute("aria-pressed", "true");
  };
  // Jari anak jarang tepat: tempat yang benar menang bila titik lepas ada di dalam atau sedikit di luarnya.
  const targetAt = (x, y, piece) => {
    const hits = [...stage.querySelectorAll("[data-target]")].map(el => {
      const r = el.getBoundingClientRect(), pad = Math.max(12, Math.min(r.width, r.height) * .18);
      const inside = x > r.left - pad && x < r.right + pad && y > r.top - pad && y < r.bottom + pad;
      return inside && { el, d: Math.hypot(x - (r.left + r.right) / 2, y - (r.top + r.bottom) / 2) };
    }).filter(Boolean).sort((a, b) => a.d - b.d);
    return (hits.find(h => h.el.dataset.target === piece) || hits[0])?.el;
  };
  const drop = (el, target) => { select(null); onDrop(el.dataset.piece, target.dataset.target, el, target); };
  const cancel = () => { drag?.el.classList.remove("dragging"); dragGhost?.remove(); dragGhost = null; drag = null; };

  stage.addEventListener("pointerdown", (e) => {
    const el = e.target.closest("[data-piece]");
    if (!el || drag || e.button > 0) return;
    drag = { el, id: e.pointerId, x: e.clientX, y: e.clientY };
  }, opt);
  addEventListener("pointermove", (e) => {
    if (!drag || e.pointerId !== drag.id) return;
    if (!dragGhost && Math.hypot(e.clientX - drag.x, e.clientY - drag.y) > 8) {
      const box = drag.el.getBoundingClientRect(), w = ghostWidth?.() || box.width;
      dragGhost = document.createElement("div");
      dragGhost.className = "drag-ghost";
      dragGhost.innerHTML = drag.el.innerHTML;
      dragGhost.style.width = w + "px"; dragGhost.style.height = w * box.height / box.width + "px";
      document.body.append(dragGhost);
      drag.el.classList.add("dragging"); select(null);
    }
    if (dragGhost) dragGhost.style.translate = `${e.clientX}px ${e.clientY}px`;
  }, opt);
  addEventListener("pointerup", (e) => {
    if (!drag || e.pointerId !== drag.id) return;
    const { el } = drag, moved = !!dragGhost;
    cancel();
    if (!moved) return;
    suppressClick = performance.now();
    const t = targetAt(e.clientX, e.clientY, el.dataset.piece);
    if (t) drop(el, t);
  }, opt);
  addEventListener("pointercancel", (e) => { if (drag && e.pointerId === drag.id) cancel(); }, opt);
  addEventListener("blur", cancel, opt);
  stage.addEventListener("click", (e) => {
    if (performance.now() - suppressClick < 80) return;
    const p = e.target.closest("[data-piece]");
    if (p) { sfx.tap(); select(selected === p ? null : p); if (selected) say(`${p.getAttribute("aria-label")} dipilih. Sekarang sentuh tempatnya.`); return; }
    if (!selected) return;
    // detail 0 = ditekan lewat keyboard, jadi tidak ada koordinat jari.
    const t = e.detail ? targetAt(e.clientX, e.clientY, selected.dataset.piece) : e.target.closest("[data-target]");
    if (t) drop(selected, t);
  }, opt);
}
const nextFocus = (el) => { const all = [...el.parentElement.querySelectorAll("[data-piece]")], i = all.indexOf(el); return document.activeElement === el ? all[i + 1] || all[i - 1] : null; };
const dropHint = (stage) => () => {
  const piece = stage.querySelector("[data-piece]");
  if (!piece) return false;
  piece.scrollIntoView({ block: "nearest", inline: "nearest" });
  glow(piece, stage.querySelector(`[data-target="${piece.dataset.piece}"]`));
  say(`Petunjuk: ${piece.getAttribute("aria-label")} masuk ke tempat yang bercahaya.`);
};

/* ================= 1. SUSUN JIGSAW ================= */
const JIGSAW_LEVELS = [
  { kind: "fox", grid: 2 }, { kind: "rocket", grid: 2 }, { kind: "fish", grid: 3 }, { kind: "dino", grid: 3 }, { kind: "cat", grid: 3 },
  { kind: "car", grid: 3 }, { kind: "boat", grid: 4 }, { kind: "flower", grid: 4 }, { kind: "bird", grid: 4 }, { kind: "house", grid: 4 },
];
// Setiap sisi dalam punya satu arah tonjolan yang dipakai bersama dua tetangganya, jadi selalu mengunci.
function jigsawEdges(grid, r) {
  const flip = () => r() < .5 ? 1 : -1;
  const down = range(grid).map(() => range(grid).map(flip)), across = range(grid).map(() => range(grid).map(flip));
  return (row, col) => [row ? -down[row - 1][col] : 0, col < grid - 1 ? across[row][col] : 0, row < grid - 1 ? down[row][col] : 0, col ? -across[row][col - 1] : 0];
}
const KNOB = [[.37, 0], [.43, 0], [.42, .04], [.4, .08], [.36, .16], [.42, .22], [.5, .22], [.58, .22], [.64, .16], [.6, .08], [.58, .04], [.57, 0], [.63, 0], [1, 0]];
function jigsawPath(sides) {
  const map = [(a, n) => [a, -n], (a, n) => [1 + n, a], (a, n) => [1 - a, 1 + n], (a, n) => [-n, 1 - a]]; // atas, kanan, bawah, kiri
  return "M0 0 " + sides.map((s, i) => {
    const p = KNOB.map(([a, n]) => map[i](a, n * s).map(v => +(v * 100).toFixed(2)).join(" "));
    return s ? `L${p[0]} C${p.slice(1, 4).join(" ")} C${p.slice(4, 7).join(" ")} C${p.slice(7, 10).join(" ")} C${p.slice(10, 13).join(" ")} L${p[13]}` : `L${p[13]}`;
  }).join(" ") + "Z";
}
function renderJigsaw(level, stage) {
  const { kind, grid } = JIGSAW_LEVELS[level - 1], n = grid * grid, r = rng(level * 777 + grid), cell = 400 / grid;
  const edges = jigsawEdges(grid, r), at = (i) => [Math.floor(i / grid), i % grid];
  const paths = range(n).map(i => jigsawPath(edges(...at(i))));
  // Gambar cukup ada sekali di halaman; tiap potongan menunjuk ke sana lewat <use>.
  $("shared-scene").innerHTML = `<g id="jig-scene">${Art.sceneInner(kind)}</g>` + paths.map((d, i) => `<clipPath id="jig-${i}"><path d="${d}"/></clipPath>`).join("");
  const pieceSVG = (i) => { const [row, col] = at(i); return `<svg viewBox="-25 -25 150 150" aria-hidden="true"><g clip-path="url(#jig-${i})"><use href="#jig-scene" transform="scale(${100 / cell}) translate(${-col * cell} ${-row * cell})"/></g><path d="${paths[i]}" fill="none" stroke="#fff" stroke-width="3" stroke-linejoin="round"/><path d="${paths[i]}" fill="none" stroke="#7a5230" stroke-width="1" stroke-linejoin="round" opacity=".55"/></svg>`; };
  const scene = `<svg viewBox="0 0 400 400" aria-hidden="true"><use href="#jig-scene"/></svg>`;
  stage.innerHTML = `<div class="jigsaw">
    <div class="jig-board"><div class="jig-inner" id="jig-inner">
      <div class="jig-guide">${scene}</div>
      ${range(n).map(i => { const [row, col] = at(i); return `<button type="button" class="jig-slot" data-target="${i}" aria-label="Tempat baris ${row + 1} kolom ${col + 1}"
        style="left:${col * 100 / grid}%;top:${row * 100 / grid}%;width:${100 / grid}%;height:${100 / grid}%"><svg viewBox="-25 -25 150 150" aria-hidden="true"><path d="${paths[i]}"/></svg></button>`; }).join("")}
      <div class="jig-full" id="jig-full" hidden>${scene}</div>
    </div></div>
    <div class="jig-tray"><button type="button" class="tray-arrow prev" aria-label="Potongan sebelumnya"></button>
      <div class="jig-pieces" id="jig-pieces" role="group" aria-label="Nampan potongan">${shuffle(range(n), r).map((i, k) => `<button type="button" class="piece" data-piece="${i}" aria-label="Potongan ${k + 1}">${pieceSVG(i)}</button>`).join("")}</div>
      <button type="button" class="tray-arrow next" aria-label="Potongan berikutnya"></button></div></div>`;
  const pieces = $("jig-pieces"), inner = $("jig-inner"), [prev, next] = stage.querySelectorAll(".tray-arrow");
  const arrows = () => {
    const max = Math.max(pieces.scrollHeight - pieces.clientHeight, pieces.scrollWidth - pieces.clientWidth), pos = pieces.scrollTop + pieces.scrollLeft;
    prev.disabled = pos < 4; next.disabled = pos > max - 4;
  };
  const slide = (d) => { sfx.tap(); pieces.scrollBy({ top: d * 200, left: d * 200, behavior: reduced ? "auto" : "smooth" }); };
  prev.onclick = () => slide(-1); next.onclick = () => slide(1);
  pieces.onscroll = arrows; new ResizeObserver(arrows).observe(pieces);
  let placed = 0;
  wireDrag(stage, (piece, target, el, slot) => {
    if (piece !== target) return wrong(el, "Belum tepat, coba tempat lain ya.");
    const focus = nextFocus(el);
    slot.innerHTML = pieceSVG(+piece); slot.classList.add("filled", "pop"); slot.disabled = true; delete slot.dataset.target;
    el.remove(); focus?.focus(); arrows();
    right(`Benar! ${++placed} dari ${n} potongan terpasang.`);
    if (placed === n) { $("jig-full").hidden = false; $("jig-full").classList.add("reveal"); finish("Gambarnya utuh!"); }
  }, { ghostWidth: () => inner.clientWidth / grid * 1.5 });
  return {
    hint: dropHint(stage),
    picture: () => { const f = $("jig-full"); f.hidden = !f.hidden; say(f.hidden ? "Gambar disembunyikan." : "Ini gambar utuhnya."); return !f.hidden; },
  };
}

/* ================= 2. COCOKKAN BENTUK ================= */
const MATCH_LEVELS = [
  { theme: "hutan", count: 3 }, { theme: "pantai", count: 3 }, { theme: "taman", count: 4 }, { theme: "peternakan", count: 4 }, { theme: "salju", count: 4 },
  { theme: "laut", count: 5 }, { theme: "hutan", count: 5 }, { theme: "pantai", count: 5 }, { theme: "taman", count: 6 }, { theme: "peternakan", count: 6 },
];
function renderMatch(level, stage) {
  const { theme, count } = MATCH_LEVELS[level - 1], r = rng(level * 331 + 7);
  const shapes = shuffle(Object.keys(Art.SHAPE_NAMES), r).slice(0, count), colorOf = Object.fromEntries(shapes.map((s, i) => [s, Art.SHAPE_COLORS[i]]));
  stage.innerHTML = `<div class="scene match">${Art.themeSVG(theme, "bg")}
    <div class="holes n${count}">${shapes.map(s => `<button type="button" class="hole" data-target="${s}" aria-label="Lubang ${Art.SHAPE_NAMES[s]}">${Art.holeSVG(s)}</button>`).join("")}</div>
    <div class="shape-tray n${count}" role="group" aria-label="Nampan bentuk">${shuffle(shapes, r).map(s => `<button type="button" class="piece" data-piece="${s}" aria-label="${cap(Art.SHAPE_NAMES[s])}">${Art.shapeSVG(s, colorOf[s])}</button>`).join("")}</div></div>`;
  let placed = 0;
  wireDrag(stage, (piece, target, el, hole) => {
    if (piece !== target) return wrong(el, `Itu lubang ${Art.SHAPE_NAMES[target]}, bukan ${Art.SHAPE_NAMES[piece]}.`);
    const focus = nextFocus(el);
    hole.innerHTML = Art.shapeSVG(piece, colorOf[piece]); hole.classList.add("pop", "filled"); hole.disabled = true; delete hole.dataset.target;
    el.remove(); focus?.focus();
    right(`Benar, ${Art.SHAPE_NAMES[piece]}! ${++placed} dari ${count}.`);
    if (placed === count) finish("Semua bentuk sudah cocok!");
  });
  return { hint: dropHint(stage) };
}

/* ================= 3. SUSUN BAGIAN ================= */
function renderPart(level, stage) {
  const creature = Art.CREATURES[level - 1], parts = creature.parts(), r = rng(level * 991 + 3);
  stage.innerHTML = `<div class="scene part">${Art.themeSVG(creature.theme, "bg")}
    <div class="creature-area"><div class="creature"><svg viewBox="0 0 400 300" aria-hidden="true">${parts.map(p => `<g class="part-shape" data-shape="${p.id}">${p.svg}</g>`).join("")}</svg></div></div>
    <div class="part-tray" role="group" aria-label="Nampan bagian tubuh"></div></div>`;
  const box = stage.querySelector(".creature"), shape = (id) => box.querySelector(`[data-shape="${id}"]`);
  // Ukuran tempat dihitung dari gambarnya sendiri, jadi selalu pas dengan bayangan.
  const bounds = Object.fromEntries(parts.map(p => { const b = shape(p.id).getBBox(); return [p.id, b]; }));
  const bySize = [...parts].sort((a, b) => bounds[b.id].width * bounds[b.id].height - bounds[a.id].width * bounds[a.id].height);
  box.insertAdjacentHTML("beforeend", bySize.map(({ id, label }) => { const b = bounds[id]; return `<button type="button" class="part-target" data-target="${id}" aria-label="Tempat ${label}" style="left:${b.x / 4}%;top:${b.y / 3}%;width:${b.width / 4}%;height:${b.height / 3}%"></button>`; }).join(""));
  stage.querySelector(".part-tray").innerHTML = shuffle(parts, r).map(({ id, label, svg }) => { const b = bounds[id]; return `<button type="button" class="piece" data-piece="${id}" aria-label="${cap(label)}"><svg viewBox="${b.x - 8} ${b.y - 8} ${b.width + 16} ${b.height + 16}" aria-hidden="true">${svg}</svg></button>`; }).join("");
  const mark = (id) => { const s = shape(id); s.classList.add("hint-part"); setTimeout(() => s.classList.remove("hint-part"), 2400); };
  let placed = 0;
  wireDrag(stage, (piece, target, el, spot) => {
    if (piece !== target) return wrong(el, "Bagian itu bukan di situ. Coba bayangan yang lain.");
    const focus = nextFocus(el);
    shape(piece).classList.add("on"); spot.remove(); el.remove(); focus?.focus();
    right(`Benar! ${++placed} dari ${parts.length} bagian terpasang.`);
    if (placed === parts.length) { box.classList.add("cheer"); finish(`${creature.name} sudah utuh!`); }
  });
  const hint = dropHint(stage);
  return { hint: () => { const p = stage.querySelector("[data-piece]"); if (p) mark(p.dataset.piece); return hint(); } };
}

/* ================= 4. CARI JALAN ================= */
const PATH_THEMES = [
  { char: "dino", wall: "pohon" }, { char: "rabbit", wall: "bunga" }, { char: "fox", wall: "musimgugur" }, { char: "penguin", wall: "salju" }, { char: "cat", wall: "jamur" },
  { char: "chick", wall: "bunga" }, { char: "frog", wall: "batu" }, { char: "owl", wall: "cemara" }, { char: "pig", wall: "jamur" }, { char: "elephant", wall: "pohon" },
];
const DIRS = [[1, 0], [-1, 0], [0, 1], [0, -1]];
function makePath(level) {
  const size = level <= 3 ? 4 : level <= 7 ? 5 : 6, r = rng(level * 613 + 11), key = (x, y) => y * size + x;
  // Jalur berliku dari kiri bawah ke kanan atas; petak ini tidak pernah diberi rintangan.
  const route = [[0, size - 1]], seen = new Set([key(0, size - 1)]);
  const walk = ([x, y]) => {
    if (x === size - 1 && y === 0) return true;
    for (const [dx, dy] of shuffle(DIRS, r)) {
      const a = x + dx, b = y + dy;
      if (a < 0 || b < 0 || a >= size || b >= size || seen.has(key(a, b))) continue;
      if (DIRS.filter(([p, q]) => a + p >= 0 && a + p < size && b + q >= 0 && b + q < size && route.some(([m, n]) => m === a + p && n === b + q)).length > 1) continue;
      seen.add(key(a, b)); route.push([a, b]);
      if (walk([a, b])) return true;
      route.pop(); // petak buntu tetap ditandai supaya pencarian cepat selesai
    }
    return false;
  };
  let tries = 0;
  while (!walk([0, size - 1]) && tries++ < 50) { route.length = 1; seen.clear(); seen.add(key(0, size - 1)); }
  const on = new Set(route.map(([x, y]) => key(x, y))), free = shuffle(range(size * size).filter(i => !on.has(i)), r);
  return { size, start: key(0, size - 1), goal: key(size - 1, 0), walls: new Set(free.slice(0, Math.round(free.length * (.45 + level * .03)))) };
}
function routeTo({ size, walls }, from, goal) {
  const prev = new Map([[from, null]]), queue = [from];
  for (const c of queue) {
    if (c === goal) { const out = []; for (let p = c; p !== from; p = prev.get(p)) out.unshift(p); return out; }
    for (const [dx, dy] of DIRS) {
      const x = c % size + dx, y = Math.floor(c / size) + dy, k = y * size + x;
      if (x >= 0 && y >= 0 && x < size && y < size && !walls.has(k) && !prev.has(k)) { prev.set(k, c); queue.push(k); }
    }
  }
  return null;
}
function renderPath(level, stage) {
  const theme = PATH_THEMES[level - 1], map = makePath(level), { size, walls, start, goal } = map, [wallName, wallArt] = Art.WALLS[theme.wall];
  stage.innerHTML = `<div class="path-board" style="--n:${size}">${range(size * size).map(i => `<button type="button" class="path-cell ${walls.has(i) ? "wall" : ""} ${(i + Math.floor(i / size)) % 2 && size % 2 === 0 || size % 2 && i % 2 ? "alt" : ""}" data-cell="${i}">${walls.has(i) ? wallArt() : i === goal ? Art.starTile() : i === start ? Art.houseTile() : ""}</button>`).join("")}<span class="path-char">${Art.faceSVG(theme.char)}</span></div>`;
  const board = stage.firstElementChild, cells = [...board.querySelectorAll(".path-cell")], hero = board.lastElementChild;
  let pos = start, over = false;
  const near = (i) => Math.abs(i % size - pos % size) + Math.abs(Math.floor(i / size) - Math.floor(pos / size)) === 1;
  const draw = () => {
    hero.style.translate = `${pos % size * 100}% ${Math.floor(pos / size) * 100}%`;
    cells[pos].classList.add("trail");
    cells.forEach((c, i) => {
      c.classList.toggle("near", !walls.has(i) && near(i));
      c.setAttribute("aria-label", `Baris ${Math.floor(i / size) + 1} kolom ${i % size + 1}, ${i === pos ? "posisimu" : walls.has(i) ? wallName : i === goal ? "bintang tujuan" : near(i) ? "bisa dilewati" : "jalan"}`);
    });
  };
  const step = (i) => {
    if (over || i === pos) return;
    if (walls.has(i)) return wrong(cells[i], `Ada ${wallName} di situ. Cari jalan lain ya.`);
    if (!near(i)) { replay(hero, "wiggle"); return say("Petak itu masih jauh. Sentuh petak di sebelahmu."); }
    pos = i; sfx.tap(); draw(); replay(hero, "hop");
    if (pos === goal) { over = true; right("Sampai di bintang!"); finish("Sampai di bintang!"); }
  };
  board.onclick = (e) => { const c = e.target.closest(".path-cell"); if (c) step(+c.dataset.cell); };
  board.onkeydown = (e) => {
    const d = { ArrowRight: [1, 0], ArrowLeft: [-1, 0], ArrowDown: [0, 1], ArrowUp: [0, -1] }[e.key];
    if (!d) return;
    e.preventDefault();
    const x = pos % size + d[0], y = Math.floor(pos / size) + d[1];
    if (x >= 0 && y >= 0 && x < size && y < size) { step(y * size + x); cells[pos].focus(); }
  };
  draw();
  return { hint: () => { const way = routeTo(map, pos, goal); if (over || !way) return false; glow(...way.slice(0, 3).map(i => cells[i])); say("Petunjuk: ikuti petak yang bercahaya."); } };
}

/* ================= 5. SUDOKU HEWAN ================= */
const SUDOKU_FACES = [
  ["pig", "cow", "lion", "frog"], ["cat", "bear", "panda", "chick"], ["fox", "rabbit", "owl", "dino"], ["penguin", "pig", "cat", "lion"], ["cow", "chick", "frog", "bear"],
  ["elephant", "fox", "panda", "chick"], ["rabbit", "lion", "penguin", "frog"], ["owl", "pig", "dino", "cat"], ["bear", "elephant", "rabbit", "cow"], ["panda", "fox", "frog", "lion"],
];
const PEERS = range(16).map(i => range(16).filter(j => j !== i && (i % 4 === j % 4 || i >> 2 === j >> 2 || (i % 4 >> 1 === j % 4 >> 1 && i >> 3 === j >> 3))));
function countSolutions(grid, limit = 2) {
  const i = grid.indexOf(-1);
  if (i < 0) return 1;
  let n = 0;
  for (let v = 0; v < 4 && n < limit; v++) if (!PEERS[i].some(p => grid[p] === v)) { grid[i] = v; n += countSolutions(grid, limit - n); grid[i] = -1; }
  return n;
}
// Kotak hanya dikosongkan bila jawabannya tetap satu-satunya, jadi jawaban anak tidak pernah disalahkan tanpa alasan.
function makeSudoku(level) {
  const want = level + 2, base = [0, 1, 2, 3, 2, 3, 0, 1, 1, 0, 3, 2, 3, 2, 1, 0];
  let best = null;
  for (let t = 0; t < 40; t++) {
    const r = rng(level * 427 + 5 + t * 1009), sym = shuffle([0, 1, 2, 3], r), band = () => shuffle([[0, 1], [2, 3]], r).flatMap(b => shuffle(b, r)), rows = band(), cols = band();
    const solution = range(16).map(i => sym[base[rows[i >> 2] * 4 + cols[i % 4]]]), puzzle = [...solution];
    let holes = 0;
    for (const i of shuffle(range(16), r)) {
      if (holes === want) break;
      puzzle[i] = -1;
      if (countSolutions([...puzzle]) === 1) holes++; else puzzle[i] = solution[i];
    }
    if (!best || holes > best.holes) best = { solution, puzzle, holes };
    if (holes === want) break;
  }
  return best;
}
function renderSudoku(level, stage) {
  const faces = SUDOKU_FACES[level - 1], { solution, puzzle, holes } = makeSudoku(level), name = (v) => Art.FACE_NAMES[faces[v]];
  stage.innerHTML = `<div class="sudoku"><div class="sudoku-grid" role="group" aria-label="Papan sudoku hewan">${[0, 1, 2, 3].map(b => `<div class="sudoku-block">${range(16).filter(i => (i >> 3) * 2 + (i % 4 >> 1) === b).map(i => `<button type="button" class="sudoku-cell ${puzzle[i] < 0 ? "empty" : ""}" data-cell="${i}" aria-label="Baris ${(i >> 2) + 1} kolom ${i % 4 + 1}, ${puzzle[i] < 0 ? "kosong" : name(puzzle[i])}">${puzzle[i] < 0 ? "" : Art.faceSVG(faces[puzzle[i]])}</button>`).join("")}</div>`).join("")}</div>
    <div class="sudoku-tray" role="group" aria-label="Pilihan hewan">${faces.map((f, v) => `<button type="button" class="face-btn" data-face="${v}" aria-pressed="false" aria-label="${cap(name(v))}">${Art.faceSVG(f)}</button>`).join("")}</div></div>`;
  const faceBtns = [...stage.querySelectorAll("[data-face]")], cellOf = (i) => stage.querySelector(`[data-cell="${i}"]`);
  let chosen = null, filled = 0;
  const choose = (v) => { chosen = v; faceBtns.forEach((b, i) => { b.classList.toggle("selected", i === v); b.setAttribute("aria-pressed", i === v); }); };
  stage.firstElementChild.onclick = (e) => {
    const f = e.target.closest("[data-face]"), c = e.target.closest("[data-cell]");
    if (f) { sfx.tap(); choose(+f.dataset.face); return say(`${cap(name(chosen))} dipilih. Sentuh kotak kosongnya.`); }
    if (!c || filled === holes) return;
    const i = +c.dataset.cell;
    if (puzzle[i] >= 0) return say(`Kotak itu sudah berisi ${name(puzzle[i])}.`);
    if (chosen === null) { faceBtns.forEach(b => replay(b, "wiggle")); return say("Pilih hewan dulu ya."); }
    if (solution[i] !== chosen) {
      const twin = PEERS[i].find(p => puzzle[p] === chosen);
      if (twin !== undefined) glow(cellOf(twin));
      return wrong(c, twin !== undefined ? `Sudah ada ${name(chosen)} di baris, kolom, atau kotak warna itu.` : `Belum tepat. Coba hewan lain.`);
    }
    puzzle[i] = chosen; c.innerHTML = Art.faceSVG(faces[chosen]); c.classList.remove("empty"); c.classList.add("pop", "mine");
    c.setAttribute("aria-label", `Baris ${(i >> 2) + 1} kolom ${i % 4 + 1}, ${name(chosen)}`);
    right(`Benar, ${name(chosen)}! ${++filled} dari ${holes} kotak terisi.`);
    if (filled === holes) finish("Semua kotak terisi!");
  };
  return { hint: () => {
    // Pilih kotak yang paling mudah: pilihan hewannya paling sedikit.
    const open = range(16).filter(i => puzzle[i] < 0).sort((a, b) => new Set(PEERS[b].map(p => puzzle[p])).size - new Set(PEERS[a].map(p => puzzle[p])).size);
    if (!open.length) return false;
    choose(solution[open[0]]); glow(cellOf(open[0]), faceBtns[chosen]); say(`Petunjuk: taruh ${name(chosen)} di kotak yang bercahaya.`);
  } };
}

/* ================= 6. PUTAR GAMBAR ================= */
const CLOCK_LEVELS = [
  { kind: "cow", grid: 2 }, { kind: "owl", grid: 2 }, { kind: "dino", grid: 2 }, { kind: "fox", grid: 3 }, { kind: "cat", grid: 3 },
  { kind: "bird", grid: 3 }, { kind: "flower", grid: 3 }, { kind: "rocket", grid: 3 }, { kind: "house", grid: 4 }, { kind: "boat", grid: 4 },
];
function renderClock(level, stage) {
  const { kind, grid } = CLOCK_LEVELS[level - 1], n = grid * grid, r = rng(level * 859 + 9), cell = 400 / grid;
  const turns = range(n).map(() => 1 + Math.floor(r() * 3));
  $("shared-scene").innerHTML = `<g id="clock-scene">${Art.sceneInner(kind)}</g>`;
  const label = (i) => `Potongan baris ${Math.floor(i / grid) + 1} kolom ${i % grid + 1}, ${turns[i] % 4 ? "masih terputar" : "sudah pas"}`;
  stage.innerHTML = `<div class="clock-board" style="--n:${grid}">${turns.map((t, i) => `<button type="button" class="clock-piece" data-clock="${i}" aria-label="${label(i)}"><svg viewBox="${i % grid * cell} ${Math.floor(i / grid) * cell} ${cell} ${cell}" style="rotate:${t * 90}deg" aria-hidden="true"><use href="#clock-scene"/></svg></button>`).join("")}</div>`;
  const board = stage.firstElementChild;
  let done = 0;
  board.onclick = (e) => {
    const b = e.target.closest("[data-clock]");
    if (!b) return;
    const i = +b.dataset.clock;
    if (turns[i] % 4 === 0) return say("Potongan ini sudah pas.");
    turns[i]++; b.firstElementChild.style.rotate = turns[i] * 90 + "deg"; b.setAttribute("aria-label", label(i));
    if (turns[i] % 4) { sfx.tap(); return say("Belum pas, putar lagi."); }
    // Potongan yang pas dikunci: potongan langit polos pun jelas kapan benarnya.
    b.classList.add("fixed"); right(`Pas! ${++done} dari ${n} potongan benar.`);
    if (done === n) { board.classList.add("complete"); finish("Gambarnya utuh!"); }
  };
  return { hint: () => { const i = turns.findIndex(t => t % 4); if (i < 0) return false; const k = 4 - turns[i] % 4; glow(board.children[i]); say(`Petunjuk: putar potongan yang bercahaya ${k} kali.`); } };
}
const RENDER = { jigsaw: renderJigsaw, match: renderMatch, part: renderPart, path: renderPath, sudoku: renderSudoku, clock: renderClock };

/* ================= KOLEKSI ================= */
const STICKERS = ["fox", "cat", "chick", "frog", "pig", "rabbit", "bear", "cow", "penguin", "panda", "owl", "lion", "elephant", "turtle", "dino"];
const PER_STICKER = 3 * LEVELS * GAMES.length / STICKERS.length; // 180 bintang / 15 stiker = 12
const stickerCount = () => Math.floor(totalStars() / PER_STICKER);
function openCollection() {
  const got = stickerCount(), left = PER_STICKER - totalStars() % PER_STICKER;
  $("collection-text").textContent = got === STICKERS.length ? "Semua stiker sudah terkumpul!" : `Kumpulkan ${left} bintang lagi untuk stiker berikutnya.`;
  $("collection-list").innerHTML = STICKERS.map((k, i) => `<div class="sticker ${i < got ? "" : "off"}" role="img" aria-label="${i < got ? cap(Art.FACE_NAMES[k]) : "Stiker belum terbuka"}">${Art.faceSVG(k)}</div>`).join("");
  $("collection-dialog").showModal();
}

/* ================= ORANG TUA ================= */
let gateAnswer = 0;
const newQuestion = () => { const a = 6 + Math.floor(Math.random() * 4), b = 5 + Math.floor(Math.random() * 5); gateAnswer = a * b; $("gate-question").textContent = `Berapa hasil ${a} × ${b}?`; $("gate-answer").value = ""; };
const soundLabel = () => { $("btn-sound").textContent = `Suara: ${state.sound ? "Nyala" : "Mati"}`; };
const RESET_LABEL = "Hapus Semua Progres";
function openParents() {
  newQuestion();
  $("gate-msg").textContent = $("parent-msg").textContent = "";
  $("btn-reset-progress").textContent = RESET_LABEL;
  $("parent-gate").hidden = false; $("parent-panel").hidden = true;
  $("parent-dialog").showModal();
}

/* ================= MULAI ================= */
function init() {
  $("btn-levels-back").innerHTML = $("btn-game-back").innerHTML = Art.ICONS.back;
  $("btn-game-reset").innerHTML = Art.ICONS.reset;
  $("picture-icon").innerHTML = Art.ICONS.picture; $("hint-icon").innerHTML = Art.ICONS.hint; $("collection-icon").innerHTML = Art.ICONS.collection;
  $("parents-avatar").innerHTML = Art.faceSVG("bear"); $("stars-icon").innerHTML = Art.starIcon();
  $("decor-left").innerHTML = Art.bigPiece("#ffe07a", "#ffb52e"); $("decor-right").innerHTML = Art.bigPiece("#ffc3da", "#f58fb6");
  $("game-bg").innerHTML = Art.deskSVG();
  $("dino-fallback").innerHTML = Art.faceSVG("dino");

  $("carousel").onclick = (e) => { const c = e.target.closest("[data-game]"); if (c) { sfx.tap(); openLevels(c.dataset.game); } };
  $("level-grid").onclick = (e) => { const c = e.target.closest("[data-level]"); if (c && !c.disabled) { sfx.tap(); startLevel(cur.game, +c.dataset.level); } };
  $("btn-levels-back").onclick = () => { sfx.tap(); goHome(); };
  $("btn-game-back").onclick = () => { sfx.tap(); openLevels(cur.game); };
  $("btn-game-reset").onclick = () => { sfx.tap(); startLevel(cur.game, cur.level); };
  $("btn-hint").onclick = () => { sfx.tap(); if (game.hint && game.hint() !== false) cur.hints++; };
  $("btn-picture").onclick = () => { sfx.tap(); $("btn-picture").setAttribute("aria-pressed", String(!!game.picture?.())); };

  $("win-home").onclick = () => { $("win-dialog").close(); goHome(); };
  $("win-replay").onclick = () => { $("win-dialog").close(); startLevel(cur.game, cur.level); };
  $("win-next").onclick = () => { $("win-dialog").close(); startLevel(cur.game, Math.min(LEVELS, cur.level + 1)); };
  $("win-dialog").addEventListener("cancel", () => openLevels(cur.game)); // tombol Kembali / Esc

  $("btn-parents").onclick = openParents;
  $("parent-close").onclick = () => $("parent-dialog").close();
  $("parent-gate").onsubmit = (e) => {
    e.preventDefault();
    if (Number($("gate-answer").value) !== gateAnswer) { newQuestion(); $("gate-msg").textContent = "Belum tepat, coba soal baru ini ya."; return; }
    $("parent-gate").hidden = true; $("parent-panel").hidden = false; soundLabel(); $("btn-sound").focus();
  };
  $("btn-sound").onclick = () => { state.sound = !state.sound; save(); soundLabel(); sfx.good(); };
  let armed = 0;
  $("btn-reset-progress").onclick = () => {
    if (performance.now() - armed > 5000) {
      armed = performance.now();
      $("btn-reset-progress").textContent = "Yakin? Sentuh sekali lagi"; $("parent-msg").textContent = "Semua bintang dan level terbuka akan hilang.";
      setTimeout(() => { $("btn-reset-progress").textContent = RESET_LABEL; }, 5000);
      return;
    }
    armed = 0;
    for (const g of GAMES) state.games[g.id] = { unlocked: 1, stars: {} };
    save(); goHome(); $("btn-reset-progress").textContent = RESET_LABEL; $("parent-msg").textContent = "Progres sudah dihapus.";
  };
  $("btn-collection").onclick = () => { sfx.tap(); openCollection(); };
  $("collection-close").onclick = () => $("collection-dialog").close();

  let installPrompt = null;
  addEventListener("beforeinstallprompt", (e) => { e.preventDefault(); installPrompt = e; $("btn-install").hidden = false; });
  $("btn-install").onclick = async () => { if (!installPrompt) return; installPrompt.prompt(); await installPrompt.userChoice; installPrompt = null; $("btn-install").hidden = true; };
  addEventListener("contextmenu", (e) => { if (e.target.closest("#app")) e.preventDefault(); }); // tekan lama di HP jangan memunculkan menu
  try { navigator.serviceWorker?.register("./sw.js").catch(() => {}); } catch { /* tidak didukung */ }
  window.__puzzlePals = { state, GAMES, startLevel, openLevels, makePath, routeTo, makeSudoku, countSolutions, jigsawEdges, rng, get cur() { return cur; } };
}
init();
$("app").hidden = false;
goHome();
showLoading("Menyiapkan permainan…", reduced ? 300 : 1300);

// Puzzle Pals — dua mini-game puzzle 3D untuk anak (Three.js lokal, tanpa CDN).
import * as THREE from "./vendor/three.module.min.js";

const $ = (id) => document.getElementById(id);
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const STORAGE_KEY = "puzzle-pals-progress-v1";

/* ---------------- Progress & suara ---------------- */
const defaultProgress = () => ({ stars: 0, sound: true, best: { jigsaw: {}, shapes: {} } });
let progress = defaultProgress();
try {
  const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
  if (saved && typeof saved === "object") progress = { ...defaultProgress(), ...saved, best: { ...defaultProgress().best, ...(saved.best || {}) } };
} catch { /* abaikan data rusak */ }
function saveProgress() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(progress)); } catch { /* mode privat */ }
  $("star-count").textContent = String(progress.stars);
  updateBestLabels();
}
function bestText(game) {
  const values = Object.values(progress.best[game] || {});
  if (!values.length) return "Belum dimainkan";
  const best = Math.max(...values);
  return `Bintang terbaik: ${"★".repeat(best)}${"☆".repeat(3 - best)}`;
}
function updateBestLabels() {
  $("jigsaw-best").textContent = bestText("jigsaw");
  $("shape-best").textContent = bestText("shapes");
}

let audioCtx = null;
function tone(freq, start, dur, type = "sine", gain = 0.12) {
  if (!progress.sound) return;
  try {
    audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
    if (audioCtx.state === "suspended") audioCtx.resume();
    const osc = audioCtx.createOscillator();
    const amp = audioCtx.createGain();
    osc.type = type; osc.frequency.value = freq;
    const t = audioCtx.currentTime + start;
    amp.gain.setValueAtTime(0.0001, t);
    amp.gain.exponentialRampToValueAtTime(gain, t + 0.02);
    amp.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    osc.connect(amp).connect(audioCtx.destination);
    osc.start(t); osc.stop(t + dur + 0.05);
  } catch { /* audio tidak tersedia */ }
}
const sfx = {
  pick: () => tone(520, 0, 0.12, "triangle", 0.06),
  good: () => { tone(659, 0, 0.16, "triangle"); tone(880, 0.1, 0.22, "triangle"); },
  bad: () => tone(220, 0, 0.22, "sine", 0.08),
  win: () => [523, 659, 784, 1047].forEach((f, i) => tone(f, i * 0.13, 0.3, "triangle", 0.13)),
};

function confetti() {
  if (reducedMotion) return;
  const layer = $("confetti-layer");
  const colors = ["#FF5A5F", "#FFD23F", "#167A6E", "#63CCFF", "#FF9F1C", "#9B5DE5"];
  for (let i = 0; i < 70; i++) {
    const el = document.createElement("span");
    el.className = "confetti";
    el.style.left = `${Math.random() * 100}%`;
    el.style.background = colors[i % colors.length];
    el.style.animationDelay = `${Math.random() * 0.5}s`;
    el.style.animationDuration = `${2.2 + Math.random() * 1.4}s`;
    layer.appendChild(el);
    setTimeout(() => el.remove(), 4500);
  }
}

/* ---------------- Util ---------------- */
const shuffle = (arr) => {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
};
const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);
const easeOutBack = (t) => { const c = 1.70158; return 1 + (c + 1) * Math.pow(t - 1, 3) + c * Math.pow(t - 1, 2); };

const tweens = new Set();
function tween({ dur = 350, ease = easeOutCubic, update, done }) {
  if (reducedMotion) dur = Math.min(dur, 60);
  const start = performance.now();
  const item = { step(now) {
    const t = Math.min(1, (now - start) / dur);
    update(ease(t), t);
    if (t >= 1) { tweens.delete(item); done && done(); }
  } };
  tweens.add(item);
  return item;
}
function moveTo(obj, target, dur = 350, done) {
  const from = obj.position.clone();
  tween({ dur, update: (e) => obj.position.lerpVectors(from, target, e), done });
}
function pop(obj) {
  const base = obj.userData.baseScale || 1;
  tween({ dur: 380, ease: easeOutBack, update: (e) => {
    const s = base * (0.8 + 0.2 * e);
    obj.scale.set(s, base * (1.14 - 0.14 * e), base);
  }, done: () => obj.scale.setScalar(base) });
}

/* ---------------- Scene dasar ---------------- */
function makeScene(canvas) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  const scene = new THREE.Scene();
  scene.background = new THREE.Color("#63CCFF");
  const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
  camera.position.set(0, 0, 16);
  scene.add(new THREE.AmbientLight(0xffffff, 1.15));
  const sun = new THREE.DirectionalLight(0xffffff, 1.6);
  sun.position.set(5, 8, 10);
  scene.add(sun);
  decorate(scene);
  return { renderer, scene, camera, canvas };
}
function decorate(scene) {
  const g = new THREE.Group();
  const sunMesh = new THREE.Mesh(new THREE.CircleGeometry(0.85, 40), new THREE.MeshBasicMaterial({ color: "#FFD23F" }));
  sunMesh.position.set(6.4, 3.6, -3); g.add(sunMesh);
  const cloudMat = new THREE.MeshBasicMaterial({ color: "#FFFFFF", transparent: true, opacity: 0.92 });
  [[-5.8, 3.7], [0.6, 4.15], [-2.6, 3.2]].forEach(([x, y]) => {
    const cloud = new THREE.Group();
    [[0, 0, 0.62], [0.62, 0.08, 0.48], [-0.6, 0.05, 0.45]].forEach(([cx, cy, r]) => {
      const m = new THREE.Mesh(new THREE.SphereGeometry(r, 24, 16), cloudMat);
      m.position.set(cx, cy, 0); m.scale.z = 0.35; cloud.add(m);
    });
    cloud.position.set(x, y, -3); g.add(cloud);
  });
  const hill = (color, y, z, sx) => {
    const m = new THREE.Mesh(new THREE.SphereGeometry(6, 40, 20), new THREE.MeshBasicMaterial({ color }));
    m.position.set(0, y, z); m.scale.set(sx, 0.42, 0.2); g.add(m);
  };
  hill("#8BE08B", -6.4, -2.6, 1.7);
  hill("#54C46E", -7.1, -2.2, 1.9);
  scene.add(g);
}
function panel(w, h, color = "#FFF4E0") {
  const group = new THREE.Group();
  const border = new THREE.Mesh(new THREE.BoxGeometry(w + 0.18, h + 0.18, 0.12),
    new THREE.MeshStandardMaterial({ color: "#2A2A4A", roughness: 0.7 }));
  border.position.z = -0.08;
  const face = new THREE.Mesh(new THREE.BoxGeometry(w, h, 0.14),
    new THREE.MeshStandardMaterial({ color, roughness: 0.85 }));
  group.add(border, face);
  return group;
}
function fitCamera(game, viewW, viewH) {
  const { camera, renderer, canvas } = game;
  const w = canvas.clientWidth || 1, h = canvas.clientHeight || 1;
  renderer.setSize(w, h, false);
  camera.aspect = w / h;
  const fov = THREE.MathUtils.degToRad(camera.fov / 2);
  const distH = (viewH / 2) / Math.tan(fov);
  const distW = (viewW / 2) / (Math.tan(fov) * camera.aspect);
  camera.position.z = Math.max(distH, distW) + 0.4;
  camera.updateProjectionMatrix();
}

/* ---------------- Engine drag/tap/keyboard bersama ----------------
   pieces: [{mesh, id, name, home:Vector3, placed}]
   slots:  [{mesh, id, name, pos:Vector3}]  — cocok bila id sama.     */
class BoardGame {
  constructor(canvas, statusEl, progressEl, opts) {
    this.canvas = canvas; this.statusEl = statusEl; this.progressEl = progressEl;
    this.opts = opts;
    Object.assign(this, makeScene(canvas));
    this.raycaster = new THREE.Raycaster();
    this.pointer = new THREE.Vector2();
    this.pieces = []; this.slots = [];
    this.selected = null; this.dragging = null; this.hintOn = false; this.hintTarget = null;
    this.mistakes = 0; this.hintsUsed = 0; this.finished = false;
    this.kbPiece = 0; this.kbSlot = 0; this.kbMode = "piece";
    this.active = false; this.raf = 0;
    this.bindPointer(); this.bindKeyboard();
    new ResizeObserver(() => { if (this.active && this.layout) this.layout(); }).observe(canvas.parentElement);
  }
  say(msg) { this.statusEl.textContent = msg; }
  placedCount() { return this.pieces.filter((p) => p.placed).length; }
  syncProgress() {
    this.progressEl.textContent = `${this.placedCount()} dari ${this.pieces.length} ${this.opts.unit}`;
    this.canvas.dataset.placed = String(this.placedCount());
    this.canvas.dataset.total = String(this.pieces.length);
  }
  resetState() {
    this.selected = null; this.dragging = null; this.mistakes = 0; this.hintsUsed = 0;
    this.finished = false; this.kbMode = "piece"; this.kbPiece = 0; this.kbSlot = 0;
    delete this.canvas.dataset.selected; delete this.canvas.dataset.kbFocus;
  }
  start() { this.active = true; this.layout(); cancelAnimationFrame(this.raf); this.loop(); }
  stop() { this.active = false; cancelAnimationFrame(this.raf); }
  loop = () => {
    if (!this.active) return;
    this.raf = requestAnimationFrame(this.loop);
    const now = performance.now();
    [...tweens].forEach((t) => t.step(now));
    if (!reducedMotion) {
      const t = now / 1000;
      this.pieces.forEach((p, i) => {
        if (!p.placed && p !== this.dragging && p !== this.selected)
          p.mesh.position.y = p.home.y + Math.sin(t * 2 + i * 1.3) * 0.045;
      });
      if (this.hintTarget && this.hintOn)
        this.hintTarget.scale.setScalar((this.hintTarget.userData.baseScale || 1) * (1 + Math.sin(t * 5) * 0.09));
    }
    this.renderer.render(this.scene, this.camera);
  };
  setPointer(event) {
    const rect = this.canvas.getBoundingClientRect();
    this.pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    this.pointer.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
    this.raycaster.setFromCamera(this.pointer, this.camera);
  }
  pointerWorld(event) {
    this.setPointer(event);
    const out = new THREE.Vector3();
    this.raycaster.ray.intersectPlane(new THREE.Plane(new THREE.Vector3(0, 0, 1), 0), out);
    return out;
  }
  pick(event, items) {
    this.setPointer(event);
    const hits = this.raycaster.intersectObjects(items.map((i) => i.mesh), true);
    if (!hits.length) return null;
    let obj = hits[0].object;
    while (obj && !items.some((i) => i.mesh === obj)) obj = obj.parent;
    return items.find((i) => i.mesh === obj) || null;
  }
  openSlots() { return this.slots.filter((s) => !this.pieces.some((p) => p.placed && p.id === s.id)); }
  nearestSlot(pos, maxDist) {
    let best = null, bestD = maxDist;
    this.openSlots().forEach((s) => {
      const d = Math.hypot(pos.x - s.pos.x, pos.y - s.pos.y);
      if (d < bestD) { bestD = d; best = s; }
    });
    return best;
  }
  select(piece) {
    if (this.selected && this.selected !== piece) this.deselect(false);
    this.selected = piece;
    piece.mesh.scale.setScalar((piece.mesh.userData.baseScale || 1) * 1.1);
    piece.mesh.position.z = 0.85;
    this.canvas.dataset.selected = piece.name;
    this.say(`${piece.name} dipilih. Sekarang sentuh tempatnya.`);
    this.refreshHint();
  }
  deselect(announce = true) {
    if (!this.selected) return;
    const p = this.selected; this.selected = null;
    p.mesh.scale.setScalar(p.mesh.userData.baseScale || 1);
    if (!p.placed) moveTo(p.mesh, p.home.clone().setZ(0.45), 260);
    delete this.canvas.dataset.selected;
    if (announce) this.say("Pilihan dibatalkan.");
  }
  clearSelection(piece) {
    if (this.selected === piece) this.selected = null;
    piece.mesh.scale.setScalar(piece.mesh.userData.baseScale || 1);
    delete this.canvas.dataset.selected;
  }
  tryPlace(piece, slot) {
    if (!piece || !slot || piece.placed) return false;
    if (piece.id === slot.id) {
      piece.placed = true;
      this.clearSelection(piece);
      const target = slot.pos.clone(); target.z = this.opts.snapZ;
      moveTo(piece.mesh, target, 280, () => pop(piece.mesh));
      sfx.good();
      this.say(`Benar! ${piece.name} sudah terpasang. ${this.placedCount()} dari ${this.pieces.length} selesai.`);
      this.syncProgress(); this.refreshHint();
      if (this.placedCount() === this.pieces.length) this.finish();
      return true;
    }
    this.mistakes++;
    sfx.bad();
    this.say(`Belum pas. ${piece.name} bukan untuk ${slot.name}. Coba tempat lain ya.`);
    const home = piece.home.clone(); home.z = 0.45;
    const from = piece.mesh.position.clone();
    const mid = from.clone(); mid.x += (from.x < slot.pos.x ? -0.35 : 0.35);
    tween({ dur: 340, update: (e) => {
      if (e < 0.4) piece.mesh.position.lerpVectors(from, mid, e / 0.4);
      else piece.mesh.position.lerpVectors(mid, home, (e - 0.4) / 0.6);
    } });
    this.clearSelection(piece);
    return false;
  }
  finish() {
    if (this.finished) return;
    this.finished = true;
    const stars = this.mistakes === 0 && this.hintsUsed === 0 ? 3 : (this.mistakes <= 3 ? 2 : 1);
    setTimeout(() => { sfx.win(); confetti(); this.opts.onWin(stars); }, reducedMotion ? 150 : 650);
  }
  refreshHint() { /* di-override per game */ }
  toggleHint(btn) {
    this.hintOn = !this.hintOn;
    btn.setAttribute("aria-pressed", String(this.hintOn));
    if (this.hintOn) this.hintsUsed++;
    this.refreshHint(true);
  }
  bindPointer() {
    let downAt = 0, downPos = null, moved = false;
    this.canvas.addEventListener("pointerdown", (event) => {
      if (this.finished) return;
      try { this.canvas.setPointerCapture(event.pointerId); } catch { /* noop */ }
      downAt = performance.now(); downPos = { x: event.clientX, y: event.clientY }; moved = false;
      const piece = this.pick(event, this.pieces.filter((p) => !p.placed));
      if (piece) {
        this.dragging = piece;
        this.dragOffset = piece.mesh.position.clone().sub(this.pointerWorld(event));
        piece.mesh.position.z = 0.95;
        sfx.pick();
        return;
      }
      const slot = this.pick(event, this.openSlots()) || this.nearestSlot(this.pointerWorld(event), this.opts.tapRadius);
      if (slot && this.selected) this.tryPlace(this.selected, slot);
    });
    this.canvas.addEventListener("pointermove", (event) => {
      if (!this.dragging) return;
      if (downPos && Math.hypot(event.clientX - downPos.x, event.clientY - downPos.y) > 9) moved = true;
      if (!moved) return;
      const w = this.pointerWorld(event).add(this.dragOffset);
      this.dragging.mesh.position.set(w.x, w.y, 0.95);
    });
    const release = () => {
      if (!this.dragging) return;
      const piece = this.dragging; this.dragging = null;
      if (!moved && performance.now() - downAt < 450) {
        if (this.selected === piece) this.deselect(); else this.select(piece);
        return;
      }
      const slot = this.nearestSlot(piece.mesh.position, this.opts.snapRadius);
      if (slot) this.tryPlace(piece, slot);
      else {
        this.say(`${piece.name} kembali ke tempat semula.`);
        moveTo(piece.mesh, piece.home.clone().setZ(0.45), 300);
        this.clearSelection(piece);
      }
    };
    this.canvas.addEventListener("pointerup", release);
    this.canvas.addEventListener("pointercancel", release);
  }
  bindKeyboard() {
    this.canvas.addEventListener("keydown", (event) => {
      if (this.finished) return;
      const free = this.pieces.filter((p) => !p.placed);
      if (!free.length) return;
      if (["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(event.key)) {
        event.preventDefault();
        const dir = (event.key === "ArrowRight" || event.key === "ArrowDown") ? 1 : -1;
        if (this.kbMode === "piece") {
          this.kbPiece = ((this.kbPiece + dir) % free.length + free.length) % free.length;
          const p = free[this.kbPiece];
          this.say(`${p.name}. Tekan Enter untuk memilih.`);
          this.canvas.dataset.kbFocus = p.name;
          if (!reducedMotion) pop(p.mesh);
        } else {
          const open = this.openSlots();
          this.kbSlot = ((this.kbSlot + dir) % open.length + open.length) % open.length;
          const s = open[this.kbSlot];
          this.say(`${s.name}. Tekan Enter untuk memasang ${this.selected ? this.selected.name : ""} di sini.`);
          this.canvas.dataset.kbFocus = s.name;
          this.flashSlot(s);
        }
      } else if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        if (this.kbMode === "piece") {
          const p = free[Math.min(this.kbPiece, free.length - 1)];
          this.select(p); this.kbMode = "slot"; this.kbSlot = 0;
          const open = this.openSlots();
          if (open[0]) {
            this.say(`${p.name} dipilih. ${open[0].name}. Gunakan panah untuk memilih tempat, Enter untuk memasang.`);
            this.canvas.dataset.kbFocus = open[0].name;
            this.flashSlot(open[0]);
          }
        } else {
          const open = this.openSlots();
          const slot = open[Math.min(this.kbSlot, open.length - 1)];
          const piece = this.selected;
          this.kbMode = "piece"; this.kbPiece = 0;
          if (piece && slot) this.tryPlace(piece, slot);
        }
      } else if (event.key === "Escape") {
        this.deselect(); this.kbMode = "piece";
      }
    });
  }
  flashSlot(slot) {
    if (reducedMotion) return;
    const prevTarget = this.hintTarget, prevOn = this.hintOn;
    this.hintTarget = slot.mesh; this.hintOn = true;
    setTimeout(() => { slot.mesh.scale.setScalar(slot.mesh.userData.baseScale || 1); this.hintTarget = prevTarget; this.hintOn = prevOn; }, 900);
  }
}

/* ---------------- Susun Jigsaw ---------------- */
const PICTURES = {
  fox: { label: "Rubah", src: "./assets/fox.svg" },
  rocket: { label: "Roket", src: "./assets/rocket.svg" },
  fish: { label: "Ikan", src: "./assets/fish.svg" },
};
const textureCache = {};
function loadTexture(src) {
  if (!textureCache[src]) {
    textureCache[src] = new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => {
        const c = document.createElement("canvas");
        c.width = c.height = 1024;
        c.getContext("2d").drawImage(img, 0, 0, 1024, 1024);
        const tex = new THREE.CanvasTexture(c);
        tex.colorSpace = THREE.SRGBColorSpace;
        tex.anisotropy = 4;
        resolve(tex);
      };
      img.onerror = reject;
      img.src = src;
    });
  }
  return textureCache[src];
}

class JigsawGame extends BoardGame {
  constructor(onWin) {
    super($("jigsaw-canvas"), $("jigsaw-status"), $("jigsaw-progress"),
      { unit: "potongan", snapZ: 0.32, snapRadius: 1.05, tapRadius: 1.15, onWin });
    this.size = 2; this.picture = "fox";
    this.boardGroup = new THREE.Group(); this.scene.add(this.boardGroup);
    this.guide = null;
  }
  async build() {
    this.resetState();
    $("jigsaw-loading").hidden = false;
    const tex = await loadTexture(PICTURES[this.picture].src);
    this.boardGroup.clear();
    this.pieces = []; this.slots = [];
    const n = this.size;
    this.boardPanel = panel(5.6, 5.6); this.boardGroup.add(this.boardPanel);
    this.trayPanel = panel(3.6, 5.6, "#FFE3EC"); this.boardGroup.add(this.trayPanel);
    // Gambar panduan samar (muncul saat petunjuk menyala)
    this.guide = new THREE.Mesh(new THREE.PlaneGeometry(5.2, 5.2),
      new THREE.MeshBasicMaterial({ map: tex, transparent: true, opacity: 0 }));
    this.guide.position.z = 0.1;
    this.boardGroup.add(this.guide);
    const sideMat = new THREE.MeshStandardMaterial({ color: "#FFF4E0", roughness: 0.8 });
    const order = shuffle([...Array(n * n).keys()]);
    for (let idx = 0; idx < n * n; idx++) {
      const row = Math.floor(idx / n), col = idx % n;
      const name = `Potongan baris ${row + 1} kolom ${col + 1}`;
      const slotName = `Tempat baris ${row + 1} kolom ${col + 1}`;
      const crop = tex.clone();
      crop.needsUpdate = true;
      crop.repeat.set(1 / n, 1 / n);
      crop.offset.set(col / n, 1 - (row + 1) / n);
      // Slot: bayangan samar potongan + bingkai
      const slotGroup = new THREE.Group();
      const ghost = new THREE.Mesh(new THREE.PlaneGeometry(1, 1),
        new THREE.MeshBasicMaterial({ map: crop, transparent: true, opacity: 0.22 }));
      const frame = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.PlaneGeometry(1, 1)),
        new THREE.LineBasicMaterial({ color: "#2A2A4A", transparent: true, opacity: 0.45 }));
      frame.position.z = 0.02;
      slotGroup.add(ghost, frame);
      this.boardGroup.add(slotGroup);
      this.slots.push({ mesh: slotGroup, id: idx, name: slotName, pos: new THREE.Vector3(), row, col });
      // Potongan 3D bertekstur
      const faceMat = new THREE.MeshStandardMaterial({ map: crop, roughness: 0.55 });
      const mesh = new THREE.Mesh(new THREE.BoxGeometry(1, 1, 0.2),
        [sideMat, sideMat, sideMat, sideMat, faceMat, sideMat]);
      mesh.userData.baseScale = 1;
      this.boardGroup.add(mesh);
      this.pieces.push({ mesh, id: idx, name, home: new THREE.Vector3(), placed: false, trayIndex: order.indexOf(idx) });
    }
    $("jigsaw-loading").hidden = true;
    this.syncProgress();
    this.say(`Puzzle ${PICTURES[this.picture].label} ${n} x ${n} siap. Seret potongan ke papan, atau sentuh potongan lalu tempatnya.`);
    this.layout();
    this.refreshHint();
  }
  layout() {
    if (!this.pieces.length) return;
    const w = this.canvas.clientWidth || 1, h = this.canvas.clientHeight || 1;
    const portrait = h > w * 1.05;
    const n = this.size;
    let boardC, trayC, boardSize, trayW, trayH;
    if (portrait) {
      boardSize = 5.7; boardC = new THREE.Vector2(0, 2.75);
      trayW = 6.9; trayH = 4.0; trayC = new THREE.Vector2(0, -3.05);
      fitCamera(this, 8.2, 11.9);
    } else {
      boardSize = 5.6; boardC = new THREE.Vector2(-2.35, 0);
      trayW = 3.6; trayH = 5.6; trayC = new THREE.Vector2(3.35, 0);
      fitCamera(this, 11.6, 7.2);
    }
    this.boardPanel.position.set(boardC.x, boardC.y, -0.15);
    this.boardPanel.scale.set(boardSize / 5.6, boardSize / 5.6, 1);
    this.trayPanel.position.set(trayC.x, trayC.y, -0.15);
    this.trayPanel.scale.set(trayW / 3.6, trayH / 5.6, 1);
    const inner = boardSize - 0.55;
    const cell = inner / n;
    this.guide.position.set(boardC.x, boardC.y, 0.1);
    this.guide.scale.setScalar(inner / 5.2);
    this.slots.forEach((s) => {
      s.pos.set(boardC.x - inner / 2 + cell * (s.col + 0.5), boardC.y + inner / 2 - cell * (s.row + 0.5), 0.12);
      s.mesh.position.copy(s.pos);
      s.mesh.scale.setScalar(cell * 0.94); s.mesh.userData.baseScale = cell * 0.94;
    });
    const cols = portrait ? n : Math.ceil(Math.sqrt(n * n * (trayW / trayH))) || n;
    const rows = Math.ceil((n * n) / cols);
    const trayCell = Math.min((trayW - 0.5) / cols, (trayH - 0.5) / rows);
    this.pieces.forEach((p) => {
      const tc = p.trayIndex % cols, tr = Math.floor(p.trayIndex / cols);
      p.home.set(
        trayC.x - (cols * trayCell) / 2 + trayCell * (tc + 0.5),
        trayC.y + (rows * trayCell) / 2 - trayCell * (tr + 0.5), 0.45);
      p.mesh.scale.setScalar(trayCell * 0.88);
      p.mesh.userData.baseScale = trayCell * 0.88;
      p.mesh.userData.boardScale = cell * 0.96;
      if (p.placed) {
        const s = this.slots[p.id];
        p.mesh.position.set(s.pos.x, s.pos.y, this.opts.snapZ);
        p.mesh.scale.setScalar(cell * 0.96);
        p.mesh.userData.baseScale = cell * 0.96;
      } else if (p !== this.dragging && p !== this.selected) {
        p.mesh.position.copy(p.home);
      }
    });
    // Potongan terpasang memakai skala papan; yang di nampan skala nampan.
    this.pieces.forEach((p) => { if (!p.placed) p.mesh.userData.baseScale = trayCell * 0.88; });
  }
  tryPlace(piece, slot) {
    const ok = super.tryPlace(piece, slot);
    if (ok) { piece.mesh.userData.baseScale = piece.mesh.userData.boardScale; piece.mesh.scale.setScalar(piece.mesh.userData.boardScale); }
    return ok;
  }
  refreshHint(announce = false) {
    if (!this.guide) return;
    this.guide.material.opacity = this.hintOn ? 0.55 : 0;
    const next = this.selected || this.pieces.find((p) => !p.placed);
    this.hintTarget = this.hintOn && next ? this.slots[next.id].mesh : null;
    if (announce) this.say(this.hintOn
      ? `Petunjuk menyala: gambar samar di papan menunjukkan tempat tiap potongan${next ? `, dan ${next.name.toLowerCase()} tempatnya berdenyut` : ""}.`
      : "Petunjuk dimatikan.");
  }
}

/* ---------------- Cocokkan Bentuk ---------------- */
function shapeGeometry(kind, size = 0.62) {
  const s = new THREE.Shape();
  if (kind === "circle") s.absarc(0, 0, size, 0, Math.PI * 2);
  else if (kind === "triangle") { s.moveTo(0, size * 1.05); s.lineTo(size, -size * 0.8); s.lineTo(-size, -size * 0.8); s.closePath(); }
  else if (kind === "square") { const a = size * 0.88; s.moveTo(-a, -a); s.lineTo(a, -a); s.lineTo(a, a); s.lineTo(-a, a); s.closePath(); }
  else if (kind === "star") {
    for (let i = 0; i < 10; i++) {
      const r = i % 2 === 0 ? size * 1.1 : size * 0.5;
      const a = (i / 10) * Math.PI * 2 - Math.PI / 2;
      const x = Math.cos(a) * r, y = Math.sin(a) * r;
      i === 0 ? s.moveTo(x, y) : s.lineTo(x, y);
    }
    s.closePath();
  } else if (kind === "heart") {
    s.moveTo(0, -size * 0.95);
    s.bezierCurveTo(size * 1.25, -size * 0.1, size * 0.75, size * 1.05, 0, size * 0.42);
    s.bezierCurveTo(-size * 0.75, size * 1.05, -size * 1.25, -size * 0.1, 0, -size * 0.95);
  } else { // hexagon
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2 + Math.PI / 6;
      const x = Math.cos(a) * size, y = Math.sin(a) * size;
      i === 0 ? s.moveTo(x, y) : s.lineTo(x, y);
    }
    s.closePath();
  }
  return new THREE.ExtrudeGeometry(s, { depth: 0.34, bevelEnabled: true, bevelThickness: 0.06, bevelSize: 0.05, bevelSegments: 2, curveSegments: 40 });
}
const SHAPES = [
  { kind: "circle", name: "Lingkaran", color: "#FF5A5F" },
  { kind: "triangle", name: "Segitiga", color: "#FFC93C" },
  { kind: "square", name: "Persegi", color: "#2EC4B6" },
  { kind: "star", name: "Bintang", color: "#FF9F1C" },
  { kind: "heart", name: "Hati", color: "#FF6FA5" },
  { kind: "hexagon", name: "Segi enam", color: "#6C8CFF" },
];

class ShapesGame extends BoardGame {
  constructor(onWin) {
    super($("shape-canvas"), $("shape-status"), $("shape-progress"),
      { unit: "bentuk", snapZ: 0.3, snapRadius: 1.15, tapRadius: 1.25, onWin });
    this.count = 4;
    this.group = new THREE.Group(); this.scene.add(this.group);
  }
  build() {
    this.resetState();
    $("shape-loading").hidden = false;
    this.group.clear();
    this.pieces = []; this.slots = [];
    const defs = SHAPES.slice(0, this.count);
    this.boardPanel = panel(10.6, 4.1); this.group.add(this.boardPanel);
    this.trayPanel = panel(10.6, 2.3, "#E3F6FF"); this.group.add(this.trayPanel);
    const order = shuffle(defs.map((_, i) => i));
    defs.forEach((def, idx) => {
      const geo = shapeGeometry(def.kind);
      // Lubang bayangan: siluet gelap + tepi putih
      const slotGroup = new THREE.Group();
      const rim = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color: "#FFFFFF" }));
      rim.scale.set(1.16, 1.16, 0.25); rim.position.z = -0.05;
      const hole = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color: "#2A2A4A", transparent: true, opacity: 0.32 }));
      hole.scale.set(1, 1, 0.25);
      slotGroup.add(rim, hole);
      this.group.add(slotGroup);
      this.slots.push({ mesh: slotGroup, id: idx, name: `Lubang ${def.name.toLowerCase()}`, pos: new THREE.Vector3() });
      const mesh = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color: def.color, roughness: 0.4 }));
      mesh.userData.baseScale = 1;
      // Kilau kecil
      const shine = new THREE.Mesh(new THREE.CircleGeometry(0.13, 20),
        new THREE.MeshBasicMaterial({ color: "#FFFFFF", transparent: true, opacity: 0.65 }));
      shine.position.set(-0.22, 0.3, 0.46);
      mesh.add(shine);
      this.group.add(mesh);
      this.pieces.push({ mesh, id: idx, name: `Bentuk ${def.name.toLowerCase()}`, home: new THREE.Vector3(), placed: false, trayIndex: order.indexOf(idx) });
    });
    $("shape-loading").hidden = true;
    this.syncProgress();
    this.say(`${this.count} bentuk siap. Seret tiap bentuk ke lubang bayangannya, atau sentuh bentuk lalu lubangnya.`);
    this.layout();
    this.refreshHint();
  }
  layout() {
    if (!this.pieces.length) return;
    const w = this.canvas.clientWidth || 1, h = this.canvas.clientHeight || 1;
    const portrait = h > w * 1.05;
    const n = this.count;
    if (portrait) {
      fitCamera(this, 8.4, 11.6);
      this.boardPanel.position.set(0, 2.5, -0.15); this.boardPanel.scale.set(0.68, 1.55, 1);
      this.trayPanel.position.set(0, -3.3, -0.15); this.trayPanel.scale.set(0.68, 1.35, 1);
      const cols = 2, rows = Math.ceil(n / cols);
      this.slots.forEach((s, i) => {
        const c = i % cols, r = Math.floor(i / cols);
        s.pos.set((c - (cols - 1) / 2) * 3.1, 2.5 + ((rows - 1) / 2 - r) * 2.15, 0.12);
        s.mesh.position.copy(s.pos); s.mesh.scale.setScalar(1.25);
        s.mesh.userData.baseScale = 1.25;
      });
      const tCols = 3, tRows = Math.ceil(n / tCols);
      this.pieces.forEach((p) => {
        const c = p.trayIndex % tCols, r = Math.floor(p.trayIndex / tCols);
        p.home.set((c - (tCols - 1) / 2) * 2.35, -3.3 + ((tRows - 1) / 2 - r) * 1.5, 0.45);
        p.mesh.userData.baseScale = 0.95;
        if (p.placed) { const s = this.slots[p.id]; p.mesh.position.set(s.pos.x, s.pos.y, this.opts.snapZ); p.mesh.scale.setScalar(1.25); p.mesh.userData.baseScale = 1.25; }
        else if (p !== this.dragging && p !== this.selected) { p.mesh.position.copy(p.home); p.mesh.scale.setScalar(0.95); }
      });
    } else {
      fitCamera(this, 12.2, 7.6);
      this.boardPanel.position.set(0, 1.35, -0.15); this.boardPanel.scale.set(1, 1, 1);
      this.trayPanel.position.set(0, -2.45, -0.15); this.trayPanel.scale.set(1, 1, 1);
      const gap = Math.min(2.15, 9.6 / n);
      this.slots.forEach((s, i) => {
        s.pos.set((i - (n - 1) / 2) * gap, 1.35, 0.12);
        s.mesh.position.copy(s.pos); s.mesh.scale.setScalar(1.3);
        s.mesh.userData.baseScale = 1.3;
      });
      this.pieces.forEach((p) => {
        p.home.set((p.trayIndex - (n - 1) / 2) * gap, -2.45, 0.45);
        p.mesh.userData.baseScale = 1.15;
        if (p.placed) { const s = this.slots[p.id]; p.mesh.position.set(s.pos.x, s.pos.y, this.opts.snapZ); p.mesh.scale.setScalar(1.3); p.mesh.userData.baseScale = 1.3; }
        else if (p !== this.dragging && p !== this.selected) { p.mesh.position.copy(p.home); p.mesh.scale.setScalar(1.15); }
      });
    }
  }
  refreshHint(announce = false) {
    const next = this.selected || this.pieces.find((p) => !p.placed);
    this.hintTarget = this.hintOn && next ? this.slots[next.id].mesh : null;
    if (!this.hintOn) this.slots.forEach((s) => s.mesh.scale.setScalar(s.mesh.userData.baseScale || 1));
    if (announce) this.say(this.hintOn && next
      ? `Petunjuk menyala: lubang untuk ${next.name.toLowerCase()} berdenyut.`
      : "Petunjuk dimatikan.");
  }
}

/* ---------------- Layar, dialog, parent gate ---------------- */
const screens = { home: $("screen-home"), jigsaw: $("screen-jigsaw"), shapes: $("screen-shapes") };
let currentGame = null; // "jigsaw" | "shapes"
let lastWin = null;

const jigsaw = new JigsawGame((stars) => showWin("jigsaw", stars));
const shapes = new ShapesGame((stars) => showWin("shapes", stars));
const games = { jigsaw, shapes };

function showScreen(name) {
  Object.entries(screens).forEach(([key, el]) => { el.hidden = key !== name; });
  jigsaw.stop(); shapes.stop();
  currentGame = name === "home" ? null : name;
  if (currentGame) games[currentGame].start();
  window.scrollTo({ top: 0 });
}
async function enterJigsaw() { showScreen("jigsaw"); await jigsaw.build(); jigsaw.layout(); }
function enterShapes() { showScreen("shapes"); shapes.build(); shapes.layout(); }

$("play-jigsaw").addEventListener("click", enterJigsaw);
$("play-shapes").addEventListener("click", enterShapes);
$("brand-home").addEventListener("click", () => showScreen("home"));
document.querySelectorAll("[data-home]").forEach((b) => b.addEventListener("click", () => showScreen("home")));

function segGroup(selector, attr, onPick) {
  document.querySelectorAll(selector).forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(selector).forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
      onPick(btn.dataset[attr]);
    });
  });
}
segGroup('#screen-jigsaw [data-size]', "size", async (v) => { jigsaw.size = Number(v); await jigsaw.build(); });
segGroup('#screen-jigsaw [data-picture]', "picture", async (v) => { jigsaw.picture = v; await jigsaw.build(); });
segGroup('#screen-shapes [data-count]', "count", (v) => { shapes.count = Number(v); shapes.build(); });
$("jigsaw-hint").addEventListener("click", (e) => jigsaw.toggleHint(e.currentTarget));
$("shape-hint").addEventListener("click", (e) => shapes.toggleHint(e.currentTarget));
$("jigsaw-reset").addEventListener("click", async () => { await jigsaw.build(); jigsaw.say("Puzzle diulang. Semangat!"); });
$("shape-reset").addEventListener("click", () => { shapes.build(); shapes.say("Bentuk diulang. Semangat!"); });

function showWin(game, stars) {
  lastWin = { game, stars };
  const key = game === "jigsaw" ? `${jigsaw.picture}-${jigsaw.size}x${jigsaw.size}` : `${shapes.count}-bentuk`;
  progress.stars += stars;
  progress.best[game][key] = Math.max(progress.best[game][key] || 0, stars);
  saveProgress();
  $("win-title").textContent = stars === 3 ? "Hebat sekali!" : "Hebat!";
  $("win-stars").textContent = "★".repeat(stars) + "☆".repeat(3 - stars);
  $("win-stars").setAttribute("aria-label", `${stars} dari 3 bintang`);
  $("win-message").textContent = game === "jigsaw"
    ? `Gambar ${PICTURES[jigsaw.picture].label.toLowerCase()} sudah lengkap. Kamu dapat ${stars} bintang!`
    : `Semua bentuk sudah masuk ke lubangnya. Kamu dapat ${stars} bintang!`;
  $("win-best").textContent = `Total bintangmu sekarang ${progress.stars}.`;
  const dlg = $("win-dialog");
  if (!dlg.open) dlg.showModal();
}
$("win-again").addEventListener("click", async () => {
  $("win-dialog").close();
  if (lastWin && lastWin.game === "jigsaw") await jigsaw.build(); else shapes.build();
});
$("win-home").addEventListener("click", () => { $("win-dialog").close(); showScreen("home"); });

/* Parent gate */
let gateAnswer = 0;
function openGate() {
  const a = 3 + Math.floor(Math.random() * 7), b = 2 + Math.floor(Math.random() * 8);
  gateAnswer = a + b;
  $("gate-question").textContent = `Berapa ${a} + ${b}?`;
  $("gate-answer").value = "";
  $("gate-error").hidden = true;
  const dlg = $("gate-dialog");
  if (!dlg.open) dlg.showModal();
  setTimeout(() => $("gate-answer").focus(), 60);
}
$("parent-btn").addEventListener("click", openGate);
$("gate-form").addEventListener("submit", (event) => {
  event.preventDefault();
  if (Number($("gate-answer").value.trim()) === gateAnswer) {
    $("gate-dialog").close();
    syncSoundToggle();
    $("parent-note").textContent = "";
    const dlg = $("parent-dialog");
    if (!dlg.open) dlg.showModal();
  } else {
    $("gate-error").hidden = false;
    $("gate-answer").select();
  }
});
function syncSoundToggle() {
  const btn = $("sound-toggle");
  btn.textContent = progress.sound ? "Nyala" : "Mati";
  btn.setAttribute("aria-pressed", String(progress.sound));
}
$("sound-toggle").addEventListener("click", () => {
  progress.sound = !progress.sound;
  saveProgress(); syncSoundToggle();
  $("parent-note").textContent = progress.sound ? "Suara dinyalakan." : "Suara dimatikan.";
  if (progress.sound) sfx.good();
});
$("reset-progress").addEventListener("click", () => {
  progress.stars = 0; progress.best = { jigsaw: {}, shapes: {} };
  saveProgress();
  $("parent-note").textContent = "Progres bintang sudah dihapus.";
});
document.querySelectorAll("[data-close-dialog]").forEach((btn) => {
  btn.addEventListener("click", () => btn.closest("dialog").close());
});

/* PWA: install prompt + service worker */
let installPrompt = null;
window.addEventListener("beforeinstallprompt", (event) => {
  event.preventDefault();
  installPrompt = event;
  $("install-btn").hidden = false;
});
$("install-btn").addEventListener("click", async () => {
  if (!installPrompt) return;
  installPrompt.prompt();
  await installPrompt.userChoice;
  installPrompt = null;
  $("install-btn").hidden = true;
});
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").catch(() => { /* tetap bisa main online */ });
  });
}

saveProgress();
showScreen("home");
window.__puzzlePals = { jigsaw, shapes }; // hook QA untuk test otomatis

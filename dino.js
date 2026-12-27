// Dino 3D di layar loading, dirakit dari primitif Three.js lokal.
// Hanya menggambar saat layar loading terlihat supaya tidak menguras baterai.
let renderer, scene, camera, dino, tail, frame = 0, wanted = false, ready = null;

async function build(canvas, reduced) {
  const T = await import("./vendor/three.module.min.js");
  renderer = new T.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
  renderer.setSize(280, 210, false);
  scene = new T.Scene();
  camera = new T.PerspectiveCamera(30, 280 / 210, .1, 50);
  camera.position.set(0, 1.9, 8.6); camera.lookAt(0, 1.42, 0);
  scene.add(new T.HemisphereLight(0xffffff, 0xd8f5d0, 2.3));
  const key = new T.DirectionalLight(0xfff4dd, 2.2); key.position.set(3, 6, 6); scene.add(key);

  const mat = (color) => new T.MeshStandardMaterial({ color, roughness: .55 });
  const M = { body: mat(0x4cc79b), dark: mat(0x2fa67f), belly: mat(0xfff0bd), snout: mat(0x9beac5), spike: mat(0xffa64a), ink: mat(0x33263a), white: mat(0xffffff), blush: mat(0xff9db3) };
  const ball = (m, r, [x, y, z], [sx, sy, sz] = [1, 1, 1], parent = dino) => { const o = new T.Mesh(new T.SphereGeometry(r, 32, 24), M[m]); o.position.set(x, y, z); o.scale.set(sx, sy, sz); parent.add(o); return o; };
  dino = new T.Group(); scene.add(dino);
  ball("body", .82, [0, .85, 0], [1, 1.06, .92]);
  ball("belly", .66, [0, .78, .27], [.88, 1, .82]);
  ball("body", .92, [0, 2.12, .1], [1.1, .92, .96]);
  ball("snout", .56, [0, 1.86, .66], [1.18, .72, .8]);
  for (const s of [-1, 1]) {
    ball("white", .23, [.42 * s, 2.32, .78], [1, 1.15, .6]);
    ball("ink", .165, [.41 * s, 2.32, .88], [1, 1.2, .6]);
    ball("white", .055, [.41 * s + .06, 2.4, .99]);
    ball("blush", .15, [.76 * s, 1.98, .72], [1, .62, .4]);
    ball("dark", .04, [.13 * s, 2.03, 1.09]);
    ball("dark", .2, [.78 * s, 1.06, .34], [.8, 1.5, .8]).rotation.z = .7 * s;
    ball("dark", .34, [.42 * s, .14, .16], [.95, .62, 1.25]);
  }
  const mouth = new T.Mesh(new T.TorusGeometry(.2, .032, 10, 24, Math.PI), M.ink);
  mouth.position.set(0, 1.79, 1.1); mouth.rotation.set(.25, 0, Math.PI); dino.add(mouth);
  for (const [y, z, r, t] of [[3.02, .08, .2, 0], [2.86, -.42, .22, -.6], [2.4, -.84, .22, -1.2], [1.6, -.84, .2, -1.4], [1.05, -.86, .18, -1.5]]) {
    const o = new T.Mesh(new T.ConeGeometry(r, r * 2.1, 20), M.spike); o.position.set(0, y, z); o.rotation.x = t; dino.add(o);
  }
  tail = new T.Group(); tail.position.set(0, .55, -.5); dino.add(tail);
  for (let i = 0; i < 6; i++) ball("body", .46 - i * .065, [0, i * i * .022, -i * .27], [1, .9, 1.1], tail);
  dino.rotation.y = -.5;

  return (ms) => {
    const t = ms / 1000;
    if (!reduced) {
      const hop = Math.abs(Math.sin(t * 3.4));
      dino.rotation.y = -.45 + Math.sin(t * 1.5) * .35;
      dino.position.y = hop * .22;
      dino.scale.set(1 + (1 - hop) * .035, 1 - (1 - hop) * .045, 1 + (1 - hop) * .035);
      tail.rotation.y = Math.sin(t * 6) * .3;
    }
    renderer.render(scene, camera);
  };
}

export async function playDino(canvas, reduced, onReady) {
  wanted = true;
  ready ||= build(canvas, reduced);
  let draw;
  try { draw = await ready; } catch { return; } // WebGL tidak ada: gambar SVG cadangan tetap tampil
  onReady?.();
  cancelAnimationFrame(frame);
  const loop = (t) => { if (!wanted) return; draw(t); frame = requestAnimationFrame(loop); };
  if (wanted) frame = requestAnimationFrame(loop);
}
export function stopDino() { wanted = false; cancelAnimationFrame(frame); }

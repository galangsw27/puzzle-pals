"""Render semua aset 3D Puzzle Pals lalu simpan sebagai WebP di assets/.

    pip install bpy pillow
    python tools/assets/build.py            # semua (sekitar 30 menit di CPU 2 inti)
    python tools/assets/build.py scene/fox  # hanya yang namanya diawali teks ini
"""
import json, os, sys, time, traceback
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
import kit
from kit import reset, render, studio, camera
import animals, scenes, creatures, items
from PIL import Image

DEST = os.path.join(HERE, "..", "..", "assets")
JOBS = {}


def job(name, fn, w, h, transparent=True, samples=40, q=84, size=None):
    JOBS[name] = (fn, w, h, transparent, samples, q, size)


def head(k):
    studio(); animals.head(k)
    camera((0, -11, 1.0), (0, 0, {"rabbit": .5, "elephant": -.05, "lion": 0}.get(k, .16)), ortho={"rabbit": 3.6, "elephant": 3.95, "cow": 3.35, "lion": 2.9}.get(k, 2.95))


for k in animals.A: job("face/" + k, lambda k=k: head(k), 320, 320)
for k in ("dino", "rabbit", "fox", "penguin", "cat", "chick", "frog", "owl", "pig", "elephant"): job("hero/" + k, lambda k=k: items.i_hero(k), 320, 320)
for k, f in scenes.SCENES.items(): job("scene/" + k, f, 840, 840, False, 40, 86)
for k, f in scenes.BACKS.items(): job("back/" + k, f, 1200, 900, False, 32, 80)
for i, (_, _, f, parts) in enumerate(creatures.CREATURES):
    for p, _ in parts: job(f"part/{i}-{p}", lambda f=f, p=p: (studio(), creatures.creature_cam(), f(p)), 1000, 750, True, 32)
for n in items.SHAPES: job("shape/" + n, lambda n=n: items.i_shape(n), 256, 256); job("hole/" + n, lambda n=n: items.i_hole(n), 320, 320)
for n in items.WALLS: job("tile/" + n, lambda n=n: items.i_wall(n), 240, 240)
job("tile/rumah", items.i_house, 240, 240)
job("ui/frame-orange", lambda: items.frame("#ff9632", ""), 460, 460); job("ui/frame-blue", lambda: items.frame("#6d95f7", ""), 460, 460)
for n in ("lock", "star", "star_off", "back", "reset", "check", "hint", "picture", "album"): job("ui/" + n.replace("_", "-"), getattr(items, "i_" + n), 220, 220)
job("ui/piece-yellow", lambda: items.piece("#ffb21f"), 640, 640); job("ui/piece-pink", lambda: items.piece("#ff86b0"), 640, 640)
job("ui/desk", items.i_desk, 1600, 1000, False, 32, 80)
job("card/part", items.card_part, 720, 816, False, 40)
for n in ("path", "match", "sudoku"): job("card/" + n, getattr(items, "card_" + n), 640, 540, False, 40)
job("icon/app", items.i_app, 1024, 1024, False, 64)
for i in range(20): job(f"hop/{i:02d}", lambda i=i: items.i_hop(i), 320, 320, True, 32)


def main(want):
    names = [n for n in JOBS if not want or any(n.startswith(w) for w in want)]
    boxes_file = os.path.join(kit.OUT, "parts.json")
    boxes = json.load(open(boxes_file)) if os.path.exists(boxes_file) else {}
    for i, n in enumerate(names):
        fn, w, h, tr, sm, q, size = JOBS[n]; t = time.time()
        try:
            reset(); fn(); png = render(n, w, h, sm, tr)
        except Exception:
            traceback.print_exc(); print("GAGAL", n, flush=True); continue
        im = Image.open(png)
        if n.startswith("part/"):
            # Simpan potongan yang terpotong rapat beserta letaknya (persen dari kanvas 4:3).
            a, b, c, d = im.getchannel("A").point(lambda v: 255 if v > 24 else 0).getbbox(); a, b, c, d = max(0, a - 4), max(0, b - 4), min(w, c + 4), min(h, d + 4)
            boxes[n[5:]] = [round(a / w * 100, 2), round(b / h * 100, 2), round((c - a) / w * 100, 2), round((d - b) / h * 100, 2)]
            im = im.crop((a, b, c, d)); json.dump(boxes, open(boxes_file, "w"))
        if not n.startswith(("icon/", "hop/")):
            out = os.path.join(DEST, n + ".webp"); os.makedirs(os.path.dirname(out), exist_ok=True); im.save(out, quality=q, method=6)
        print(f"[{i + 1}/{len(names)}] {n} {time.time() - t:.1f}s", flush=True)


main(sys.argv[1:])

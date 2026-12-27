"""Langkah kedua setelah build.py: thumbnail, kartu gabungan, animasi dino, ikon, dan daftar cache sw.js."""
import glob, json, math, os, re
from PIL import Image, ImageDraw, ImageFilter
import kit
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.normpath(os.path.join(HERE, "..", "..")); AS = os.path.join(ROOT, "assets")
raw = lambda n: Image.open(os.path.join(kit.OUT, n + ".png"))


def save(im, n, q=84):
    p = os.path.join(AS, n + ".webp"); os.makedirs(os.path.dirname(p), exist_ok=True); im.save(p, quality=q, method=6)


def cover(im, w, h, ay=.5):
    s = max(w / im.width, h / im.height); im = im.resize((round(im.width * s), round(im.height * s)), Image.LANCZOS)
    x, y = (im.width - w) // 2, round((im.height - h) * ay); return im.crop((x, y, x + w, y + h))


def shadowed(base, im, xy, dy=10, blur=10, a=110):
    sh = Image.new("RGBA", base.size); sh.paste((20, 40, 50, a), (xy[0], xy[1] + dy), im.getchannel("A")); base.alpha_composite(sh.filter(ImageFilter.GaussianBlur(blur))); base.alpha_composite(im, xy)


THEMES = ["hutan", "taman", "laut", "taman", "peternakan", "salju", "peternakan", "hutan", "pantai", "taman"]
order = json.load(open(os.path.join(kit.OUT, "parts.json")))
open(os.path.join(AS, "parts.js"), "w").write("// Dibuat oleh tools/assets/pack.py: letak tiap bagian hewan [kiri, atas, lebar, tinggi] dalam persen.\nexport const PARTS = {\n" + "".join(f'  "{k}": {json.dumps(v)},\n' for k, v in sorted(order.items())) + "};\n")

for f in glob.glob(kit.OUT + "/scene/*.png"): save(cover(Image.open(f), 320, 320), "thumb/scene-" + os.path.basename(f)[:-4], 80)
for f in glob.glob(kit.OUT + "/back/*.png"): save(cover(Image.open(f), 320, 320), "thumb/back-" + os.path.basename(f)[:-4], 80)
import ast
src = open(os.path.join(HERE, "creatures.py")).read(); src = src[src.index("CREATURES = ["):]
for i, line in enumerate([l for l in src.splitlines() if l.startswith('    ("')]):
    ids = re.findall(r'\("([a-z]+)", "', line[line.index("["):])
    b = cover(raw("back/" + THEMES[i]).convert("RGBA"), 640, 640); cr = Image.new("RGBA", (1000, 750))
    for p in ids: cr.alpha_composite(raw(f"part/{i}-{p}").convert("RGBA"))
    x0, y0, x1, y1 = cr.getbbox(); cr = cr.crop((x0, y0, x1, y1)); s = min(590 / cr.width, 500 / cr.height); cr = cr.resize((round(cr.width * s), round(cr.height * s)), Image.LANCZOS)
    shadowed(b, cr, ((640 - cr.width) // 2, (640 - cr.height) // 2 + 40)); save(b.convert("RGB").resize((320, 320), Image.LANCZOS), f"thumb/creature-{i}", 82)

# Kartu jigsaw: gambar rubah dengan satu potongan terangkat
S = 4
KNOB = [(0, 0), (.37, 0), (.43, 0), (.42, .04), (.4, .08), (.36, .16), (.42, .22), (.5, .22), (.58, .22), (.64, .16), (.6, .08), (.58, .04), (.57, 0), (.63, 0), (1, 0)]


def edge(p, q, sign):
    dx, dy = q[0] - p[0], q[1] - p[1]; f = lambda a, n: (p[0] + dx * a + dy * n * sign, p[1] + dy * a - dx * n * sign)
    out = [f(*KNOB[0]), f(*KNOB[1])]
    for i in range(1, 13, 3):
        c = [KNOB[i], *KNOB[i + 1:i + 4]]
        for t in [k / 14 for k in range(1, 15)]:
            out.append(f(*[sum(w * v[j] for w, v in zip(((1 - t) ** 3, 3 * t * (1 - t) ** 2, 3 * t * t * (1 - t), t ** 3), c)) for j in (0, 1)]))
    return out + [f(1, 0)]


W, H = 720, 816
fox = cover(raw("scene/fox").convert("RGBA"), W, H); im = fox.copy(); d = Image.new("RGBA", (W * 2, H * 2)); dr = ImageDraw.Draw(d)
cx, cy = 372, 430
lines = [edge((cx, 0), (cx, cy), 1), edge((cx, cy), (cx, H), -1), edge((0, cy), (cx, cy), 1), edge((cx, cy), (W, cy), -1)]
for col, w in (((255, 255, 255, 235), 11), ((120, 80, 50, 90), 3)):
    for ln in lines: dr.line([(x * 2, y * 2) for x, y in ln], fill=col, width=w, joint="curve")
im.alpha_composite(d.resize((W, H), Image.LANCZOS))
poly = edge((cx, cy), (W + 200, cy), -1)[:1] + lines[3] + [(W, H)] + [(cx, H)] + lines[1][::-1]
m = Image.new("L", (W * 2, H * 2)); ImageDraw.Draw(m).polygon([(x * 2, y * 2) for x, y in poly], fill=255); m = m.resize((W, H), Image.LANCZOS)
im.paste(Image.new("RGBA", (W, H), (238, 226, 205, 255)), (0, 0), m); dd = ImageDraw.Draw(im); dd.line(lines[1], fill=(196, 172, 140, 255), width=5); dd.line(lines[3], fill=(196, 172, 140, 255), width=5)
pc = fox.copy(); pc.putalpha(m); bx = m.getbbox(); pc = pc.crop(bx); rim = m.crop(bx); inner = rim.filter(ImageFilter.MinFilter(9)); white = Image.new("RGBA", pc.size, (255, 255, 255, 255)); white.putalpha(rim); pc2 = white.copy(); core = pc.copy(); core.putalpha(inner); pc2.alpha_composite(core)
pc2 = pc2.resize((round(pc2.width * .84), round(pc2.height * .84)), Image.LANCZOS).rotate(-9, expand=True, resample=Image.BICUBIC)
shadowed(im, pc2, (W - pc2.width + 26, H - pc2.height + 20), 16, 14, 150); save(im.convert("RGB"), "card/jigsaw", 86)

# Kartu putar gambar: piringan sapi dengan cincin yang masih miring
W, H = 640, 540; im = Image.new("RGBA", (W, H)); g = ImageDraw.Draw(im)
for y in range(H): t = y / H; g.line([(0, y), (W, y)], fill=(round(126 - 50 * t), round(226 - 40 * t), round(212 - 40 * t), 255))
def disc(img, r): mk = Image.new("L", (r * 4, r * 4)); ImageDraw.Draw(mk).ellipse((0, 0, r * 4 - 1, r * 4 - 1), fill=255); img = img.copy().resize((r * 2, r * 2), Image.LANCZOS); img.putalpha(mk.resize((r * 2, r * 2), Image.LANCZOS)); return img
cow = raw("scene/cow").convert("RGBA"); n = cow.width
shadowed(im, disc(Image.new("RGBA", (10, 10), (255, 255, 255, 255)), 250), (70, 20), 12, 12, 90)
im.alpha_composite(disc(cow, 236), (84, 34)); im.alpha_composite(disc(Image.new("RGBA", (10, 10), (255, 255, 255, 255)), 152), (168, 118))
k = 144 / 236; cen = cow.crop((round(n / 2 * (1 - k)), round(n / 2 * (1 - k)), round(n / 2 * (1 + k)), round(n / 2 * (1 + k)))).rotate(-48, resample=Image.BICUBIC)
im.alpha_composite(disc(cen.crop(cen.getbbox()), 144), (176, 126)); r = Image.open(os.path.join(AS, "ui/reset.webp")).convert("RGBA").resize((170, 170), Image.LANCZOS); shadowed(im, r, (460, 360), 8, 8, 110); save(im.convert("RGB"), "card/clock", 84)

fr = [raw(f"hop/{i:02d}").convert("RGBA") for i in range(20)]
fr[0].save(os.path.join(AS, "ui/dino-hop.webp"), save_all=True, append_images=fr[1:], duration=45, loop=0, quality=76, method=6)

ic = os.path.join(ROOT, "icons"); app = raw("icon/app").convert("RGBA")
for f in glob.glob(ic + "/*"): os.remove(f)
mk = Image.new("L", (2048, 2048)); ImageDraw.Draw(mk).rounded_rectangle((0, 0, 2047, 2047), 450, fill=255); rnd = app.copy(); rnd.putalpha(mk.resize((1024, 1024), Image.LANCZOS))
for z in (192, 512): rnd.resize((z, z), Image.LANCZOS).save(f"{ic}/icon-{z}.png")
app.convert("RGB").resize((180, 180), Image.LANCZOS).save(ic + "/icon-180.png"); rnd.resize((48, 48), Image.LANCZOS).save(ic + "/favicon.png")
# Ikon maskable: isi diperkecil ke zona aman, tepi diteruskan warna latar
bg = Image.new("RGB", (1024, 1024), app.convert("RGB").getpixel((20, 512))); sm = app.convert("RGB").resize((860, 860), Image.LANCZOS); mm = Image.new("L", (860, 860), 0); ImageDraw.Draw(mm).rectangle((60, 60, 800, 800), fill=255); bg.paste(sm, (82, 82), mm.filter(ImageFilter.GaussianBlur(28))); bg.resize((512, 512), Image.LANCZOS).save(ic + "/icon-maskable-512.png")

files = sorted(os.path.relpath(f, ROOT) for f in glob.glob(AS + "/**/*", recursive=True) + glob.glob(ic + "/*") if os.path.isfile(f))
sw = open(ROOT + "/sw.js").read(); block = "const SHELL = [\n  \"./\", \"./index.html\", \"./styles.css\", \"./app.js\", \"./art.js\", \"./manifest.webmanifest\",\n" + "".join(f'  "./{f}",\n' for f in files) + "];"
open(ROOT + "/sw.js", "w").write(re.sub(r"const SHELL = \[.*?\];", lambda _: block, sw, flags=re.S))
print(len(files), "file,", round(sum(os.path.getsize(os.path.join(ROOT, f)) for f in files) / 1e6, 2), "MB")

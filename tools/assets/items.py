"""Bentuk, lubang, bingkai, tombol, ikon, petak peta, kartu beranda, dan ikon aplikasi."""
import math
from kit import *
from props import *
from animals import body, head, eye, eyes, cheeks, laugh, scarf


def rounded(pts, r):
    out, n = [], len(pts)
    for i, p in enumerate(pts):
        a, b = Vector(pts[i - 1]), Vector(pts[(i + 1) % n]); p = Vector(p)
        u, v = (a - p).normalized() * r, (b - p).normalized() * r
        for s in range(9):
            t = s / 8; q = (1 - t) ** 2 * (p + u) + 2 * t * (1 - t) * p + t * t * (p + v); out.append((q.x, q.y))
    return out


def ring(n, f): return [f(2 * math.pi * i / n) for i in range(n)]


def moon():
    R, d, r = 45, 30, 36
    a = [(46 + R * math.cos(t), 50 + R * math.sin(t)) for t in [math.radians(38 + (360 - 76) * i / 60) for i in range(61)]]
    x, y = a[-1]; cx = 46 + d + 8; r = math.hypot(x - cx, y - 50); t0 = math.atan2(y - 50, x - cx)
    b = [(cx + r * math.cos(t), 50 + r * math.sin(t)) for t in [t0 - (2 * math.pi + 2 * t0 if t0 < 0 else 0) * i / 40 for i in range(1, 40)]]
    return a + b


def petal(t):
    d = (t + math.pi / 5) % (2 * math.pi / 5) - math.pi / 5
    r = 26 * math.cos(d) + math.sqrt(max(0, 22 ** 2 - (26 * math.sin(d)) ** 2))
    return 50 + r * math.sin(t), 50 - r * math.cos(t)


SHAPES = {
    "circle": lambda: ring(72, lambda t: (50 + 44 * math.cos(t), 50 + 44 * math.sin(t))),
    "heart": lambda: path2d("M50 93 C20 68 5 50 5 31 C5 15 17 7 29 7 C39 7 47 13 50 22 C53 13 61 7 71 7 C83 7 95 15 95 31 C95 50 80 68 50 93Z")[0],
    "diamond": lambda: rounded([(50, 0), (92, 50), (50, 100), (8, 50)], 14),
    "star": lambda: path2d(STAR)[0],
    "triangle": lambda: rounded([(50, 2), (100, 92), (0, 92)], 20),
    "square": lambda: rounded([(9, 9), (91, 9), (91, 91), (9, 91)], 14),
    "hexagon": lambda: rounded([(50, 2), (92, 26), (92, 74), (50, 98), (8, 74), (8, 26)], 12),
    "moon": moon,
    "flower": lambda: ring(180, petal),
}
SHAPE_COLORS = {"circle": "#3f8ff0", "heart": "#ff4d6a", "diamond": "#1fb5a5", "star": "#ffc021", "triangle": "#ff8a24", "square": "#8f66ea", "hexagon": "#4fbf4a", "moon": "#ffd34a", "flower": "#ff74ad"}


def front(o, z=0): camera((0, -10, 1.1), (0, 0, z), ortho=o)


def i_shape(n):
    studio(); slab([SHAPES[n]()], mat(SHAPE_COLORS[n], rough=.16, coat=1), .5, .12, .02, soft=.026)
    if n == "flower": ball((0, -.24, 0), (.3, .14, .3), mat("#ffe06a", rough=.2, coat=1))
    front(2.35)


def i_hole(n):
    studio(); sq = rounded([(-14, -14), (114, -14), (114, 114), (-14, 114)], 34)
    slab([sq, SHAPES[n]()], mat("#ffe2ae", rough=.5, coat=.1), .34, .05, .02, inset=False); slab([rounded([(-8, -8), (108, -8), (108, 108), (-8, 108)], 30)], mat("#8a5230", rough=.8, coat=0), .1, .02, .02, loc=(0, .16, 0)); front(2.85)


def scallop(R, n, d): return ring(n * 14, lambda t: ((lambda c, s, k: (50 + c * k, 50 + s * k))(math.cos(t), math.sin(t), (R / (abs(math.cos(t)) ** 5 + abs(math.sin(t)) ** 5) ** .2) + d * abs(math.sin(n * t / 2)))))


def frame(c, c2):
    studio(); hole = rounded([(12, 12), (88, 12), (88, 88), (12, 88)], 12)
    slab([scallop(45, 24, 4.5), hole], mat(c, rough=.25, coat=.7), .34, .09, .04, inset=False)
    slab([rounded([(8.5, 8.5), (91.5, 8.5), (91.5, 91.5), (8.5, 91.5)], 15), rounded([(12.8, 12.8), (87.2, 12.8), (87.2, 87.2), (12.8, 87.2)], 11)], mat("#ffffff", rough=.3), .3, .04, .04, loc=(0, -.12, 0), inset=False); front(4.25)


def i_lock():
    studio(); tube([(-.42, 0, .2), (-.42, 0, .75), (0, 0, 1.18), (.42, 0, .75), (.42, 0, .2)], .13, mat("#dfe6f2", rough=.15, metal=.6))
    slab([rounded([(8, 12), (92, 12), (92, 92), (8, 92)], 26)], mat("#ffc021", rough=.2, coat=1), .62, .16, .0175, loc=(0, 0, -.2)); ball((0, -.3, -.12), (.15, .08, .15), "#7a4a10"); box((0, -.31, -.36), (.11, .1, .34), "#7a4a10", .04); front(2.5, .2)


def i_star(): studio(); star(0, 0, 0, 1, "#ffc021", 0, .1); front(1.5)
def i_star_off(): studio(); star(0, 0, 0, 1, "#d9c7a8", 0, 0); front(1.5)


def button(c, c2):
    studio(); cone((0, .3, 0), 1.05, 1.05, .45, mat(c2, rough=.3, coat=.6), (90, 0, 0), .14, 72); cone((0, .05, 0), .93, .93, .3, mat(c, rough=.2, coat=1), (90, 0, 0), .12, 72); front(2.25)


def i_back():
    button("#ff8534", "#e25f16"); w = mat("#ffffff", rough=.3); tube([(.46, -.34, 0), (-.4, -.34, 0)], .115, w)
    for s in (-1, 1): tube([(-.44, -.34, 0), (-.08, -.34, s * .36)], .115, w)


def i_reset():
    button("#ff8534", "#e25f16"); w = mat("#ffffff", rough=.3); p = [(math.cos(math.radians(a)) * .44, -.34, math.sin(math.radians(a)) * .44) for a in range(58, 350, 16)]
    tube(p, .105, w); slab("M0 0 L100 0 L50 90Z", w, .22, .06, .0044, (50, 40), (.4, -.34, .2), (90, 20, 0))


def i_check():
    studio(); slab([ring(180, lambda t: (50 + (44 + 3.5 * math.cos(12 * t)) * math.cos(t), 50 + (44 + 3.5 * math.cos(12 * t)) * math.sin(t)))], mat("#46c653", rough=.2, coat=1), .34, .1, .02); w = mat("#fff", rough=.3)
    tube([(-.42, -.24, .0), (-.12, -.24, -.3)], .12, w); tube([(-.12, -.24, -.3), (.44, -.24, .34)], .12, w); front(2.15)


def i_hint():
    studio()
    with group((0, 0, 0), (0, 0, -12)):
        torus((-.18, 0, .2), .66, .16, mat("#ffb21f", rough=.18, coat=1), (90, 0, 0)); cone((-.18, .04, .2), .62, .62, .08, mat("#a5e4ff", rough=.05, coat=1), (90, 0, 0), .03, 64)
        tube([(.34, 0, -.34), (.92, 0, -.92)], [.14, .2], mat("#ff7f2e", rough=.25, coat=.8)); tube([(-.52, -.07, .32), (-.4, -.07, .5), (-.22, -.07, .58)], .045, mat("#fff", emit=1))
    front(2.7)


def i_picture():
    studio(); slab([rounded([(0, 6), (100, 6), (100, 94), (0, 94)], 16), rounded([(12, 18), (88, 18), (88, 82), (12, 82)], 8)], mat("#ff8534", rough=.2, coat=1), .3, .06, .022, inset=False); box((0, .08, 0), (1.8, .08, 1.5), mat("#8fdcff", emit=.2), .02)
    ball((.4, 0, .32), (.17, .08, .17), mat("#ffd43b", emit=.4)); blob([((-.35, 0, -.42), (.5, .06, .3)), ((.35, 0, -.5), (.5, .06, .24))], "#5cc24f", .04, 4); front(2.6)


def i_album():
    studio()
    with group((0, 0, 0), (0, 0, 14)):
        box((0, .1, 0), (2.0, .34, 2.2), mat("#ff5470", rough=.25, coat=.8), .13); box((-.88, .02, 0), (.24, .44, 2.2), mat("#d9345a", rough=.25, coat=.8), .1); box((.08, .2, 0), (1.95, .2, 2.05), "#fff6e4", .04)
        star(.14, -.12, .05, .95, "#ffc021", 8, .15)
    front(2.95)


def piece(c):
    studio(); slab(KNOB, mat(c, rough=.22, coat=1), .55, .08, .02, (54, 40), soft=.03); front(3.2)


def face_piece():
    slab(KNOB, mat("#ffb21f", rough=.2, coat=1), .55, .08, .02, (54, 40), soft=.028)
    for s in (-1, 1): ball((.04 + s * .3, -.29, .0), (.125, .07, .16), mat("#2a1d2b", rough=.05, coat=1)); ball((.08 + s * .3, -.355, .07), .042, mat("#fff", emit=1.4)); ball((.04 + s * .5, -.28, -.22), (.12, .035, .08), "#ff7f6e")
    slab("M0 30 Q50 46 100 30 Q96 92 50 96 Q4 92 0 30Z", mat("#7d2033"), .1, .03, .0036, loc=(.04, -.28, -.25)); ball((.04, -.33, -.34), (.085, .03, .045), "#ff8b96")


def i_app():
    world("#eaf6ff", .8); sunlight((40, 10, -35), 2.0, 14); area((-4, -6, 6), (0, 0, 0), 5, 260); box((0, 1.4, 0), (20, .2, 20), "#35bdae", .01)
    with group((-.12, 0, .05), (0, -8, 0)): face_piece()
    camera((0, -10, .8), (0, 0, 0), ortho=3.7)


def tile_cam(o=3.5, z=1.45): camera((0, -12, 5.2), (0, 0, z), ortho=o)


def shadow(): ball((0, 0, 0), (.9, .7, .02), mat("#2c5a2c", alpha=.25, rough=1, coat=0, sss=0))


WALLS = {
    "pohon": lambda: tree(0, 0, 1), "musimgugur": lambda: tree(0, 0, 1, "#ffa63d"), "sakura": lambda: tree(0, 0, 1, "#ff9fc4"), "cemara": lambda: pine(0, 0, 1.1), "salju": lambda: pine(0, 0, 1.1, snow=True),
    "bunga": lambda: (bush(0, .2, 1.5), flower(-.6, -.6, "#ff7fae", 1.5), flower(.55, -.7, "#ffffff", 1.4), flower(.0, -.9, "#ffb63d", 1.6)),
    "jamur": lambda: (mushroom(-.2, .1, 2.1), mushroom(.85, -.5, 1.1, "#ffa23c")), "batu": lambda: (rock(-.1, 0, 1.7), rock(.75, -.5, .9, c="#c3cbdd"), grass(-.8, -.6, 1.4)),
}


def i_house():
    studio(); tile_cam(3.9, 1.3); box((0, 0, .75), (1.7, 1.4, 1.5), "#fff0d8", .1)
    with group((0, 0, 1.45)): slab("M0 60 L50 0 L100 60 Q100 70 90 68 L50 24 L10 68 Q0 70 0 60Z", "#f4504a", 1.8, .06, .025, (50, 60), (0, 0, .1)); slab("M14 62 L50 20 L86 62Z", "#fff0d8", 1.36, .02, .025, (50, 60), (0, 0, .02))
    slab("M10 100 V40 Q10 4 50 4 Q90 4 90 40 V100Z", "#a5622f", .12, .04, .0095, (50, 100), (0, -.72, 0)); ball((.22, -.82, .42), .06, "#ffc021"); box((.6, .1, 2.15), (.28, .28, .7), "#c98a5b", .05)


def i_wall(n): studio(); tile_cam(); WALLS[n]()


def i_hero(k): studio(); camera((0, -12, 3.2), (0, 0, 2.0), ortho=5.3); body(k)


def i_hop(i, n=20):
    t = i / n; h = abs(math.sin(math.pi * 2 * t)); q = max(0, 1 - h * 3)
    studio(); camera((0, -12, 3.0), (0, 0, 2.2), ortho=5.7)
    with group((0, 0, h * .75), (0, math.sin(2 * math.pi * t) * 4, -16 + math.sin(2 * math.pi * t) * 12), (1 + q * .07, 1 + q * .07, 1 - q * .1)): body("dino")


# ---------- Meja kerja dan kartu ----------
def i_desk():
    world("#e8f6ff", .75); sunlight((34, 18, -30), 2.2, 8); camera((0, -.01, 20), (0, 0, 0), ortho=16)
    ground(mat("#6fd3c3", rough=.95, coat=0, bump=.12), 30, n=4, ylim=(-15, 15))
    for i in range(9):
        with group((5.2 + i * 1.02, -4.2, .05), (0, 0, -24)): box((0, 0, 0), (1.0, 12, .18), mat("#e39a5a" if i % 2 else "#d98c4c", rough=.4, coat=.4), .04)
    def crayon(x, y, r, c, s=1):
        with group((x, y, .3), (0, 0, r), s):
            m = mat(c, rough=.5); cone((0, 0, 0), .27, .27, 1.9, m, (90, 0, 0), .04); cone((0, 0, 0), .24, .08, .5, m, (-90, 0, 0), .04)
            for y_ in (-.35, -1.6): cone((0, y_, 0), .285, .285, .1, "#ffffff", (90, 0, 0), .01)
    crayon(-6.9, -2.7, 22, "#ff4d6a"); crayon(-6.0, -3.4, -8, "#ffc021"); crayon(-7.3, .2, 60, "#3f8ff0", .85); crayon(7.0, -1.2, -34, "#8f66ea"); crayon(6.2, -3.3, 14, "#4fbf4a")
    with group((-7.0, 3.6, .1), (0, 0, 28)):
        for a, s in ((-32, 1), (24, .85)):
            with group((0, 0, 0), (0, 0, a), s): blob([((0, .9, 0), (.42, .8, .1)), ((0, 1.7, 0), (.18, .4, .07))], "#4fbf4a", .05, 6); tube([(0, 0, .02), (0, 1.8, .1)], .035, "#379a36")
    with group((7.1, 3.7, .12), (-90, 0, 0)): star(0, 0, 0, 1.5, "#ffc021", 16, .05)
    with group((6.9, 1.4, .2), (0, 0, 20)): box((0, 0, 0), (1.3, .8, .42), "#ff86b0", .14); box((-.35, 0, 0), (.72, .84, .45), "#3f8ff0", .06)
    with group((-3.9, 4.6, .2), (-90, 0, 14), .72): slab(KNOB, mat("#ff86b0", rough=.25, coat=.8), .4, .1, .02)
    with group((-7.4, -4.6, .15), (0, 0, 10)): cone((0, 0, 0), .55, .55, .3, "#ff9ec4", bevel=.12); [cone((a * .16, b * .16, .24), .05, .05, .1, "#a13c66", bevel=.01) for a in (-1, 1) for b in (-1, 1)]
    with group((3.6, 4.7, .1), (0, 0, -8)): [ball((math.cos(i * 1.257) * .42, math.sin(i * 1.257) * .42, 0), (.32, .32, .1), "#ffffff") for i in range(5)]; ball((0, 0, .08), (.24, .24, .14), "#ffc021")


def card_part():
    import scenes, creatures
    scenes.dayset(("#7fc9f7", "#eef6ff")); z = scenes.hills(); camera((-.1, -15, 3.4), (-.1, 0, 2.95), 64); cloud(-2.6, 9, 6.6, .9); sun(2.6, 12, 8.0, .9); tree(-4.2, 4, 1.1, z=z(-4, 4)); tree(4.2, 5, 1.2, "#ffa63d", z(4, 5))
    with group((-.15, 0, 2.05), (0, 0, 0), .86):
        for p in ("sirip", "kaki", "badan", "kepala"): creatures.dino(p)
    with group((.95, -1.6, 4.9), (0, 18, 0), .84):
        creatures.dino("ekor")
    m = mat("#ffd21f", rough=.2, coat=1, emit=.25)
    with group((-2.55, -1.2, 2.95), (0, 12, 0)): tube([(0, 0, .75), (0, 0, .1)], .15, m); slab("M0 0 H100 L50 80Z", m, .32, .1, .0085, (50, 0), (0, 0, .14), soft=.02)
    for i in range(7): ball((-1.85 - i * .22, -.9, 1.25 + (i - 3) ** 2 * .02 - .12 + i * .03), .055, mat("#ffffff", emit=1))
    flower(-2.4, -2.4, "#ff7fae", .9); flower(2.3, -2.4, "#fff", .9); grass(1.5, -2.8, 1.2); mushroom(2.6, -.9, .8)


def card_path():
    world("#dff0ff", .85); sunlight((40, 12, -35), 2.6, 9); camera((0, -11.5, 12.5), (0, .1, .35), ortho=7.0); ground(mat("#7fd15a", rough=.9, coat=0, bump=.3), 30, n=4, ylim=(-15, 15))
    way = [(-2, -2), (-1, -2), (-1, -1), (-1, 0), (0, 0), (1, 0), (1, 1), (2, 1)]
    for x, y in way: box((x * 1.35, y * 1.25, .08), (1.32, 1.22, .3), mat("#ffdf9c" if (x + y) % 2 else "#ffe9b8", rough=.6), .1)
    for x, y, s, c in ((-2.3, 1.9, 1.05, "#5cc24f"), (-3.6, .3, .9, "#ffa63d"), (.0, 2.6, .9, "#5cc24f"), (3.3, -1.1, 1.0, "#5cc24f"), (1.3, -3.4, .8, "#ff9fc4")): tree(x, y, s, c)
    mushroom(1.7, -1.6, 1.0); rock(.55, -1.35, .9); bush(3.4, 3.1, .9); flower(-2.6, -.9, "#fff", .9)
    with group((-1.35, 0, .22), (0, 0, 12), .46): body("rabbit")
    with group((2.7, 1.25, 1.15), (-24, 0, 0)): star(0, 0, 0, 1.05, "#ffc021", 0, .2)
    with group((-2.7, -2.5, .2), s=.62): box((0, 0, .75), (1.7, 1.4, 1.5), "#fff0d8", .1); slab("M0 60 L50 0 L100 60Z", "#f4504a", 1.8, .06, .025, (50, 60), (0, 0, 1.4)); box((0, -.7, .5), (.55, .1, 1), "#a5622f", .04)


def card_match():
    import scenes
    scenes.dayset(); z = scenes.hills(); camera((0, -13, 3.0), (0, 0, 2.0), 62); cloud(-2.2, 9, 5.4, .8); cloud(2.4, 11, 6.2, .8)
    for x, y, s, c in ((-3.7, 3, 1.2, "#5cc24f"), (3.8, 3.2, 1.2, "#5cc24f"), (-1, 9, 1, "#6fcb4f")): tree(x, y, s, c, z(x, y))
    for x, n in ((-2.0, "star"), (0, "heart"), (2.0, "circle")):
        with group((x, 0, 2.75), s=.62):
            slab([rounded([(-16, -16), (116, -16), (116, 116), (-16, 116)], 34), SHAPES[n]()], mat("#ffe2ae", rough=.5), .5, .05, .022, inset=False); slab([rounded([(-10, -10), (110, -10), (110, 110), (-10, 110)], 30)], "#8a5230", .1, .02, .022, loc=(0, .26, 0))
            if n == "heart": slab([SHAPES[n]()], mat(SHAPE_COLORS[n], rough=.16, coat=1), .6, .15, .0215, loc=(0, -.12, 0))
    slab([rounded([(-120, 20), (220, 20), (220, 90), (-120, 90)], 34)], mat("#ffd84a", rough=.3, coat=.6), .5, .1, .0145, loc=(0, -.9, .78))
    for x, n in ((-1.45, "triangle"), (0, "circle"), (1.45, "star")):
        with group((x, -1.35, .78), s=.46): slab([SHAPES[n]()], mat(SHAPE_COLORS[n], rough=.16, coat=1), .5, .12, .02, soft=.03)


def card_sudoku():
    world("#e8ecff", .8); sunlight((36, 14, -32), 2.0, 10); area((-4, -8, 6), (0, 0, 0), 5, 300); box((0, 1.6, 0), (20, .2, 20), "#7c90f2", .01); camera((0, -12, 1.4), (0, 0, 0), ortho=6.6)
    for i, k in enumerate(("cow", "pig", "lion", "lion", "frog", "cow", "pig", "lion", "frog")):
        x, y = (i % 3 - 1) * 2.12, (1 - i // 3) * 2.02; mid = i == 4
        box((x, .7 if not mid else .3, y), (1.94, 1.1, 1.84), mat("#fffaf0" if not mid else "#ffd84a", rough=.4), .3)
        with group((x, -.3 if not mid else -.85, y - .06), s=.62 if not mid else .8): head(k)

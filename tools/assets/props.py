"""Tumbuhan, bangunan, dan benda untuk pemandangan."""
import math, random
from kit import *


def tree(x, y, s=1, c="#5cc24f", z=0, seed=0):
    r = random.Random(seed + int(x * 10))
    with group((x, y, z), (0, 0, r.uniform(0, 360)), s):
        cone((0, 0, -.1), .24, .15, 1.3, mat("#a8693c", rough=.7, coat=0), bevel=.04)
        blob([((0, 0, 1.95), .86), ((.55, .1, 1.6), .58), ((-.55, -.1, 1.62), .6), ((.05, .5, 1.65), .58), ((0, -.5, 1.7), .6), ((.1, .05, 2.5), .56)], mat(c, rough=.6, coat=0, bump=.35), .07, 3)


def pine(x, y, s=1, z=0, snow=False, c="#2f9c6a"):
    with group((x, y, z), s=s):
        cone((0, 0, -.1), .17, .14, .6, mat("#8a5532", rough=.7, coat=0), bevel=.03)
        for i, (h, r) in enumerate(((.4, .92), (1.0, .74), (1.55, .54))):
            cone((0, 0, h), r, .1, 1.05 - i * .1, mat(c, rough=.6, coat=0), bevel=.12)
            if snow: cone((0, 0, h + .44 - i * .04), r * .58, .08, .64 - i * .06, mat("#ffffff", rough=.6), bevel=.1)


def bush(x, y, s=1, c="#4fb548", z=0, berries=None):
    with group((x, y, z), s=s):
        blob([((0, 0, .32), .52), ((.5, .05, .22), .4), ((-.5, .05, .24), .42), ((.1, -.3, .2), .38)], mat(c, rough=.6, coat=0, bump=.35), .06, 3)
        if berries:
            for a, h in ((-.5, .52), (-.1, .72), (.3, .6), (.62, .4), (.1, .42), (-.28, .36)): ball((a, -.42 + abs(a) * .3, h), .07, mat(berries, rough=.25))


def flower(x, y, c="#ff7fae", s=1, z=0, face=-20):
    with group((x, y, z), s=s):
        tube([(0, 0, 0), (.03, 0, .3), (0, 0, .56)], .035, mat("#3f9e45"))
        ball((.13, -.02, .2), (.15, .05, .06), mat("#54b84f"), (0, -30, 0))
        with group((0, -.03, .62), (90 + face, 0, 0)):
            for i in range(6): ball((math.cos(i * 1.047) * .17, math.sin(i * 1.047) * .17, 0), (.12, .12, .05), mat(c, rough=.5))
            ball((0, 0, .04), (.1, .1, .07), mat("#ffcb2e"))


def mushroom(x, y, s=1, c="#f4504a", z=0):
    with group((x, y, z), s=s):
        cone((0, 0, -.05), .2, .15, .5, mat("#fff1da"), bevel=.06)
        o = ball((0, 0, .42), (.52, .52, .46), mat(c, rough=.3, coat=.5, spots=tuple(((math.cos(a) * r, math.sin(a) * r, h), .2, "#ffffff", .06) for a, r, h in ((-1.6, .74, .6), (-.5, .82, .45), (-2.8, .8, .5), (.9, .8, .5), (-1.1, .2, .98), (2.2, .8, .5)))))
        for v in o.data.vertices: v.co.z = max(v.co.z, -.05)


def rock(x, y, s=1, z=0, c="#a9b3c9"):
    with group((x, y, z), s=s): blob([((0, 0, .2), (.55, .45, .36)), ((.32, -.1, .12), (.34, .3, .24)), ((-.3, .05, .32), (.3, .3, .26))], mat(c, rough=.7, coat=0, bump=.3), .07, 5)


def cloud(x, y, z, s=1, c="#ffffff"):
    with group((x, y, z), s=s): blob([((0, 0, 0), .55), ((.55, .05, -.08), .42), ((-.58, .05, -.1), .44), ((.98, .05, -.2), .26), ((-1.0, .05, -.2), .28), ((.2, 0, .3), .4)], mat(c, rough=.9, sss=.3, coat=0, emit=.22), .06, 5)


def sun(x, y, z, s=1):
    with group((x, y, z), s=s):
        ball((0, 0, 0), .8, mat("#ffc21f", rough=.5, emit=.55))
        for i in range(12):
            a = i * math.pi / 6
            ball((math.cos(a) * 1.12, 0, math.sin(a) * 1.12), (.17, .1, .1), mat("#ffd95a", emit=.6), (0, -math.degrees(a), 0))


STAR = "M50 5 Q55 6 63 33 Q92 35 96 40 Q95 46 72 60 Q82 88 78 94 Q72 95 50 77 Q28 95 22 94 Q18 88 28 60 Q5 46 4 40 Q8 35 37 33 Q45 6 50 5Z"


def star(x, y, z, s=1, c="#ffc928", tilt=0, emit=.12):
    with group((x, y, z), (0, tilt, 0), s): slab(STAR, mat(c, rough=.25, coat=.6, emit=emit), .34, .09, .012, soft=.022)


def butterfly(x, y, z, c="#ff86b8", s=1, r=20):
    with group((x, y, z), (0, r, 0), s):
        for k in (-1, 1):
            with group((0, 0, 0), (0, 0, k * 24)):
                ball((k * .24, 0, .13), (.24, .03, .2), mat(c), (0, -k * 28, 0)); ball((k * .18, 0, -.14), (.16, .03, .15), mat("#ffd447"), (0, k * 30, 0))
        ball((0, -.03, 0), (.05, .05, .22), "#4a3350")


def grass(x, y, s=1, z=0, c="#4bb046"):
    with group((x, y, z), s=s):
        for a in (-32, -10, 12, 34): cone((a * .003, 0, 0), .045, .005, .34, mat(c), (0, a, 0), 0)


def fence(x0, x1, y, z=0, c="#ffffff"):
    n = max(2, round((x1 - x0) / .62))
    for i in range(n + 1): box((x0 + (x1 - x0) * i / n, y, z + .42), (.17, .12, .95), c, .05)
    for h in (.28, .6): box(((x0 + x1) / 2, y + .08, z + h), (x1 - x0 + .2, .08, .13), c, .03)


def barn(x, y, s=1, z=0):
    with group((x, y, z), (0, 0, -14), s):
        slab("M10 100 V46 L22 22 L50 6 L78 22 L90 46 V100Z", "#e2514c", 2.4, .05, .03, (50, 100))
        with group((0, 0, .06)):
            for d in ("M4 48 L18 18 L50 0 L50 9 L24 26 L11 50Z", "M96 48 L82 18 L50 0 L50 9 L76 26 L89 50Z"): slab(d, "#7a3340", 2.8, .04, .03, (50, 100))
        slab("M32 100 V58 H68 V100Z", "#ffffff", .1, .03, .03, (50, 100), (0, -1.24, 0)); slab("M36 97 V62 H64 V97Z", "#c23c40", .1, .02, .03, (50, 100), (0, -1.28, 0))
        for a in (40, -40): box((0, -1.35, .58), (.08, .05, 1.28), "#ffffff", .02, (0, a, 0))
        cone((0, -1.18, 1.9), .24, .24, .1, "#ffffff", (90, 0, 0), .02); cone((0, -1.24, 1.9), .16, .16, .1, "#5b2c39", (90, 0, 0), .02)


def palm(x, y, s=1, z=0, lean=.5):
    with group((x, y, z), s=s):
        pts = [(0, 0, -.1), (lean * .2, 0, 1), (lean * .6, 0, 2), (lean * 1.2, 0, 2.9)]
        tube(pts, [.24, .19, .16, .14], mat("#b07843", rough=.7, coat=0, bump=.5))
        with group((lean * 1.2, 0, 2.95)):
            for i in range(8):
                with group((0, 0, 0), (0, 0, i * 45 + 12)):
                    with group(s=(1, 1.5, .7)): tube([(0, 0, 0), (.6, 0, .3), (1.2, 0, .05), (1.6, 0, -.6)], [.1, .2, .16, .02], mat("#3fae4c" if i % 2 else "#58c356", rough=.5))
            for a in (0, 2, 4): ball((math.cos(a) * .2, math.sin(a) * .2, -.14), .16, mat("#7a4a2a"))


def coral(x, y, s=1, c="#ff7391", z=0):
    m = mat(c, rough=.5)
    with group((x, y, z), s=s):
        tube([(0, 0, -.1), (.03, 0, .7), (-.02, 0, 1.4)], [.18, .16, .14], m)
        tube([(0, 0, .3), (.4, 0, .45), (.46, 0, 1.05)], [.14, .13, .12], m); tube([(0, 0, .55), (-.38, 0, .7), (-.42, 0, 1.2)], [.13, .12, .11], m); tube([(-.4, 0, .75), (-.7, .1, .9), (-.72, .1, 1.05)], .09, m)


def seaweed(x, y, s=1, c="#3fbf78", z=0, k=1):
    with group((x, y, z), s=(s, s * .5, s)): tube([(0, 0, -.1), (.2 * k, 0, .6), (-.16 * k, 0, 1.2), (.16 * k, 0, 1.8), (0, 0, 2.3)], [.14, .15, .13, .1, .04], mat(c, rough=.4))


def bubble(x, y, z, r=.16):
    m = mat("#dff8ff", rough=.02, sss=0, coat=1, alpha=.28); ball((x, y, z), r, m); ball((x - r * .35, y - r * .8, z + r * .4), r * .17, mat("#ffffff", emit=1.5), seg=16)


KNOB = "M0 0 H37 C42 0 42 -4 40 -8 C36 -16 42 -22 50 -22 C58 -22 64 -16 60 -8 C58 -4 58 0 63 0 H100 V37 C100 42 104 42 108 40 C116 36 122 42 122 50 C122 58 116 64 108 60 C104 58 100 58 100 63 V100 H63 C58 100 58 96 60 92 C64 84 58 78 50 78 C42 78 36 84 40 92 C42 96 42 100 37 100 H0 V63 C0 58 4 58 8 60 C16 64 22 58 22 50 C22 42 16 36 8 40 C4 42 0 42 0 37Z"


def fish(x, y, z, s=1, c="#ff9a2e", fin="#f2701d", stripes=True, flip=1, parts=None):
    from animals import eye, on, cheeks
    r = (1.5, .86, 1.05)
    on_ = lambda n: parts is None or n in parts
    with group((x, y, z), s=(s * flip, s, s)):
        if on_("ekor"): blob([((-1.45, 0, 0), (.4, .16, .3)), ((-1.95, 0, .45), (.42, .13, .3), (0, -48, 0)), ((-1.95, 0, -.45), (.42, .13, .3), (0, 48, 0))], mat(fin), .04, 8)
        if on_("atas"): blob([((-.35, 0, 1.0), (.55, .14, .4), (0, -14, 0)), ((.2, 0, .98), (.5, .14, .32)), ((-.75, 0, 1.2), (.24, .1, .2), (0, -40, 0))], mat(fin), .04, 8)
        if on_("bawah"): blob([((-.1, 0, -1.0), (.45, .13, .32), (0, 16, 0)), ((-.45, 0, -1.18), (.24, .1, .2), (0, 40, 0))], mat(fin), .04, 6)
        if on_("badan"):
            ball((0, 0, 0), r, mat(c, spots=((( -.42, -.5, 0), (.09, 2, 2), "#fff6df", .12), ((.1, -.5, 0), (.09, 2, 2), "#fff6df", .12)) if stripes else ()), seg=64)
            eye(.86, .2, .24, r); p, rot = on(.66, -.24, r, -.03); ball(p, (.16, .06, .11), mat("#ff6f7d", rough=.6), rot)
            tube([on(a, b, r, .012)[0] for a, b in ((.98, -.2), (1.12, -.32), (1.26, -.22))], .035, mat("#7d2033"))
        if on_("samping"): blob([((-.05, -.86, -.2), (.3, .1, .2), (0, 24, 0)), ((-.34, -.92, -.36), (.26, .08, .17), (0, 34, 0))], mat(fin), .035, 6)

"""Dua belas pemandangan bertokoh dan enam latar kosong."""
import math
from kit import *
from props import *
from animals import body, head, scarf, eye, eyes, cheeks, laugh, smile, on, A
import animals


def hills(c1="#74cb4e", c2="#5fbf4d", amp=1.0, flat=1.6):
    def z(x, y):
        k = max(0, y - flat)
        return .055 * k ** 1.35 * amp + .22 * math.sin(x * .55 + y * .4) * min(1, k / 3) * amp + .02 * math.sin(x * 2 + y)
    ground(mat(c1, rough=.85, sss=.05, coat=0, bump=.25), 34, z, 130, ylim=(-9, 17))
    return z


def dayset(sky=("#5cc0f5", "#d9f4ff"), power=2.6, amb=.85):
    world("#cfe6ff", amb, sky); sunlight((48, 8, -38), power, 10)


def cam(h=2.9, look=2.12, lens=72, x=0): camera((x, -13, h), (0, 0, look), lens)


def garden(z, trees=True, warm=True):
    if trees:
        for x, y, s, c in ((-4.0, 4.5, 1.15, "#5cc24f"), (-6, 7, 1.3, "#3fae52"), (3.9, 5, 1.05, "#ffa63d" if warm else "#6fcb4f"), (6.2, 7.5, 1.4, "#4fb84d"), (-1.6, 10, 1, "#6fcb4f"), (2, 11, 1.1, "#48b254")): tree(x, y, s, c, z(x, y))
    for x, y, c in ((-2.9, -1.6, "#ff7fae"), (-2.4, -2.3, "#ffffff"), (2.7, -1.9, "#ffb63d"), (3.1, -1.0, "#ff7fae"), (2.2, -2.6, "#b48cf5")): flower(x, y, c, .8, z(x, y))
    for x, y in ((-1.7, -2.4), (1.5, -2.7), (-3.2, .2), (3.2, .6), (-2.1, 1.6), (1.9, 2.2)): grass(x, y, .9, z(x, y))
    bush(-3.4, -.6, .8, z=0, berries="#ff5b6b"); bush(3.7, -.2, .8, "#6fcb4f")


def clouds(): cloud(-2.9, 9, 5.5, .95); cloud(1.0, 11, 6.3, .75)


def s_fox():
    dayset(); z = hills(); garden(z); clouds(); sun(3.3, 12, 6.2, .85); cam()
    body("fox"); scarf("#23b3a7", "#189a90")
    mushroom(-2.2, .4, 1.0); mushroom(-2.75, .8, .6, "#ffa23c")
    with group((2.35, .6, 3.75), (0, 22, 0)):
        slab("M50 0 L92 46 L50 100 L8 46Z", mat("#ff5470"), .1, .04, .0145); box((0, -.07, 0), (.05, .03, 1.35), "#fff", .01); box((0, -.07, .06), (1.1, .03, .05), "#fff", .01)
        tube([(0, 0, -.72), (.12, 0, -1.0), (-.1, 0, -1.25), (.08, 0, -1.55)], .035, "#ffd447")
        for a, b, c in ((.1, -1.0, "#5b8cff"), (-.06, -1.28, "#ff86b8")): ball((a, -.03, b), (.16, .04, .07), c, (0, 30, 0))
    tube([(1.22, -.3, 1.9), (1.7, .2, 2.5), (2.35, .55, 3.6)], .014, "#ffffff"); butterfly(-1.9, -.5, 2.4, "#a78bfa", 1.2)


def s_rocket():
    world("#8f8ce0", .75, ("#1d1a5c", "#7a4fc0")); sunlight((40, 10, -40), 2.6, 10, "#fff0dd"); area((5, -3, 4), (0, 0, 2), 4, 260, "#ff9ad5")
    ground(mat("#b79cf0", rough=.9, coat=0, bump=.4), 34, lambda x, y: .02 * max(0, y) ** 1.5 + .15 * math.sin(x * .8) - .1 - .5, 90, ylim=(-9, 17)); cam(2.7, 2.35, 68)
    for x, y, s in ((-2.5, -1, .7), (2.7, 0, .9), (-3.6, 3, 1.1)): torus((x, y, -.5), .7 * s, .16 * s, "#a184e0", scale=(1, 1, .6)); cone((x, y, -.6), .68 * s, .68 * s, .12, "#8a6bcc", bevel=.02)
    import random; r = random.Random(4)
    for i in range(46): ball((r.uniform(-7, 7), 14, r.uniform(.8, 9.5)), r.choice((.035, .05, .075)), mat("#fff6d0", emit=3), seg=12)
    star(-2.6, 5, 5.1, .55, "#ffd84d", 12, .5); star(2.7, 5, 1.7, .4, "#ffd84d", -14, .5); star(-1.6, 6, 6.4, .3, "#ffd84d", 10, .5)
    with group((3.1, 6, 5.0), (18, 18, 0)): ball((0, 0, 0), .9, mat("#ff9d57", spots=(((0, 0, .3), (2, 2, .1), "#ffc78a", .2), ((0, 0, -.35), (2, 2, .13), "#f07b3f", .2)))); torus((0, 0, 0), 1.35, .1, "#ffe3a3", scale=(1, 1, .3))
    ball((-3.2, 6, 2.3), .62, mat("#46c6c0", spots=(((.4, -.8, .3), .4, "#8be8d8", .1), ((-.4, -.8, -.4), .3, "#2b9fa8", .1))))
    with group((0, 0, .55), (0, 9, 0)):
        blob([((0, 0, 1.75), (.86, .86, 1.55)), ((0, 0, 1.1), (.8, .8, .9))], mat("#ffffff", rough=.25, coat=.6, spots=(((0, 0, 3.6), (3, 3, .98), "#ff4d6a", .02), ((0, 0, .52), (3, 3, .2), "#ffc22e", .06))), .05, 10)
        for a in (-62, 62, 180):
            with group((0, 0, .7), (0, 0, a)): slab("M8 0 Q70 10 78 100 Q40 66 8 70Z", mat("#ff4d6a", rough=.25, coat=.6), .24, .08, .0125, (8, 50), (0, -.6, 0), (90, 0, -90), soft=.03)
        torus((0, -.9, 1.95), .47, .1, mat("#ffc22e", rough=.2, coat=.8), (84, 0, 0)); cone((0, -.78, 1.95), .46, .46, .1, mat("#2f7fd0", rough=.2), (90, 0, 0), .02)
        with group((0, -.9, 1.88), s=(.37, .16, .37)): head("bear")
        for h, r_, c in ((0, .46, "#ff8a1f"), (-.12, .3, "#ffd447")): cone((0, 0, .3 + h * .2), r_, .02, 1.15 - r_, mat(c, emit=1.6), (180, 0, 0), .05)


def sea(big=False):
    world("#9fe4f5", 1.0, ("#1f86d2", "#7fe6ee")); sunlight((30, 8, -25), 2.8, 14, "#eaffff")
    ground(mat("#f2c06e", rough=.95, coat=0, bump=.5), 34, lambda x, y: .03 * max(0, y) ** 1.5 + .12 * math.sin(x * 1.1 + y * .6), 110, ylim=(-9, 17))


def s_fish():
    sea(); cam(2.8, 2.4, 66); fish(.1, 0, 2.65, 1.18)
    coral(-2.9, .4, 1.25); coral(2.9, .9, 1.35, "#ff9140"); coral(-3.5, 2.5, 1.5, "#b48cf5"); seaweed(-2.0, 1.6, 1.3); seaweed(2.1, 1.9, 1.4, k=-1); seaweed(3.5, 2.6, 1.6); seaweed(-1.6, 2.4, 1, "#57cf8c", k=-1)
    rock(1.4, -.8, .8, c="#7fa8c9"); rock(-1.5, 3.4, 1.4, c="#6f97bd"); star(-.9, -1.6, .18, .42, "#ff7a6a", 10, 0)
    fish(-2.3, 1.6, 4.55, .36, "#9b86f5", "#6e58d6", False); fish(2.6, 2.5, 4.9, .3, "#ff86b8", "#e85a94", False, -1)
    for a in ((2.35, 0, 3.5, .17), (2.6, 0, 4.0, .11), (2.2, 0, 4.3, .08), (-2.4, 0, 3.3, .13), (-2.15, 0, 3.75, .08)): bubble(*a)


def s_dino():
    world("#ffe6cf", .85, ("#ff9d6b", "#ffe9bd")); sunlight((50, 5, -40), 3, 10, "#ffe9c4"); z = hills("#8bd460"); cam()
    with group((2.4, 13, 0)): cone((0, 0, 0), 4.0, 1.0, 5.2, mat("#a56a78", rough=.9, coat=0, bump=.6), bevel=.2); ball((0, 0, 5.15), (1.05, 1.05, .4), mat("#ff6a2b", emit=1.2)); cloud(0, 0, 6.6, .8, "#fff1e2")
    palm(-3.1, 2.6, 1.15, z(-3, 2.6), -.5); palm(3.5, 2.2, 1.0, z(3.5, 2.2), .5); body("dino")
    with group((-1.95, -.9, .42), (0, -12, 0)): ball((0, 0, 0), (.42, .42, .54), mat("#fff8ea", spots=(((-.3, -.8, .3), .28, "#6fd6b0", .06), ((.45, -.8, -.1), .3, "#ffb648", .06), ((-.1, -.7, -.65), .26, "#ff86b8", .06), ((.2, -.6, .75), .2, "#6fd6b0", .06))))
    for x, y in ((-2.6, -1.4), (2.3, -1.9), (3, -.6), (-3.3, .4)): grass(x, y, 1.3, 0, "#2fa566")
    flower(2.6, -1.3, "#ff7fae", .9); flower(2.1, -2.3, "#ffffff", .7); rock(2.2, .6, .9, c="#c9a58f"); bush(-3.6, -.6, .9, "#2fa566"); bush(3.8, .4, .9, "#3fb573"); cloud(-2.2, 11, 6.6, .8)


def s_cat():
    world("#ffeade", 1.0); area((-5, -6, 8), (0, 0, 1), 4, 900, "#fff0d8"); area((5, -5, 4), (0, 0, 2), 4, 200, "#ffd9e8"); cam(3.1, 2.2, 68)
    box((0, 3.4, 4), (16, .2, 10), "#ffc9b5", .01)
    for i in range(-6, 7): box((i * 1.0, 3.27, 4), (.36, .03, 10), "#ffd8c8", .01)
    for i in range(12): box((0, -7 + i * .9, -.05), (16, .87, .1), mat("#d99a5b" if i % 2 else "#cf8d4e", rough=.4, coat=.4), .02)
    box((0, 3.2, .16), (16, .14, .4), "#ffffff", .04); cone((0, -.2, .0), 2.6, 2.6, .09, mat("#4fc4bb", rough=.95, coat=0, bump=1), bevel=.03, seg=96); cone((0, -.2, .03), 2.1, 2.1, .09, mat("#a8e9e0", rough=.95, coat=0, bump=1), bevel=.03, seg=96)
    box((-2.35, 3.2, 4.2), (2.3, .16, 2.3), "#ffffff", .06); box((-2.35, 3.14, 4.2), (1.95, .1, 1.95), mat("#8fdcff", emit=.7), .02)
    cloud(-2.6, 3.05, 4.5, .32); box((-2.35, 3.02, 4.2), (.1, .08, 2), "#fff", .02); box((-2.35, 3.02, 4.2), (2, .08, .1), "#fff", .02)
    for s in (-1, 1):
        for i in range(3): blob([((-2.35 + s * (1.28 + i * .2), 2.98, 5.2), (.15, .12, .6)), ((-2.35 + s * (1.34 + i * .2), 2.98, 4.2), (.15, .12, 1.1))], mat("#ff7fa3", rough=.8, coat=0), .06, 4)
    tube([(-4.1, 2.95, 5.75), (-.6, 2.95, 5.75)], .06, "#c98a4b")
    box((2.6, 3.1, 4.1), (2.2, .6, .13), "#b9763f", .04)
    for x, h, c in ((1.75, .85, "#4f8ff0"), (1.98, .7, "#ffc22e"), (2.2, .92, "#9b7bea"), (2.44, .76, "#ff6a6a")): box((x, 3.0, 4.18 + h / 2), (.19, .45, h), c, .03)
    cone((3.2, 3.0, 4.17), .22, .28, .4, "#f0774a"); [ball((3.2 + math.cos(a) * .12, 3.0, 4.75), (.1, .08, .3), "#4fb84d", (0, math.degrees(math.cos(a)) * .5, 0)) for a in (0, 1, 2.1, 3.1)]
    body("cat"); torus((0, -.03, 1.72), .52, .09, mat("#ff5b84"), (-6, 0, 0), (1.1, 1.05, 1)); ball((0, -.66, 1.62), .14, mat("#ffcb2e", rough=.2, metal=.3))
    with group((-2.0, -1.1, .5)):
        ball((0, 0, 0), .5, "#ff6d98")
        for a, b in ((0, 0), (40, 20), (-40, 60), (80, 90), (20, 130)): torus((0, 0, 0), .49, .03, "#ff96b6", (a + 60, b, 0)); torus((0, 0, 0), .49, .03, "#ff96b6", (a + 80, b + 8, 0))
    tube([(-1.6, -1.3, .1), (-1.0, -1.7, .1), (-.2, -1.5, .1), (.5, -1.9, .1)], .035, "#ff6d98")


def s_car():
    dayset(); z = hills(); clouds(); sun(3.5, 12, 6.0, .9); cam(2.9, 1.85, 68)
    for x, y, s, c in ((-3.9, 4.5, 1.1, "#5cc24f"), (3.6, 4.6, 1.2, "#ffa63d"), (-6, 7, 1.3, "#3fae52"), (6, 8, 1.3, "#4fb84d"), (0, 10, 1.1, "#6fcb4f")): tree(x, y, s, c, z(x, y))
    box((0, -.2, .0), (30, 3.3, .1), mat("#7b8098", rough=.9, coat=0), .04)
    for i in range(-4, 5): box((i * 1.9, -1.0, .06), (1.0, .14, .03), "#fff6d8", .01)
    with group((0, .1, .05), (0, 0, 0)):
        red = mat("#f4453f", rough=.18, coat=1)
        slab("M0 48 Q0 40 12 39 L84 37 Q100 40 100 54 Q100 66 90 66 H8 Q0 66 0 58Z", red, 1.8, .2, .046, (50, 66), (0, 0, .42), soft=.05)
        slab("M8 60 Q14 8 40 6 H56 Q78 8 92 60Z", red, 1.5, .16, .031, (50, 60), (-.1, 0, 1.5), soft=.05)
        glass = mat("#bfeeff", rough=.05, coat=1, sss=0)
        slab("M6 90 Q14 22 46 14 L46 90Z", glass, .1, .04, .0145, loc=(-.62, -.76, 2.28)); slab("M4 90 V14 Q44 20 66 90Z", glass, .1, .04, .0145, (4, 50), (-.06, -.76, 2.28))
        with group((.4, -.84, 2.15), s=(.4, .15, .4)): head("rabbit")
        for x in (-1.25, 1.3):
            cone((x, -.62, .5), .52, .52, .42, mat("#332c3d", rough=.7), (90, 0, 0), .12); cone((x, -.98, .5), .28, .28, .1, mat("#f0f3fa", rough=.2, metal=.2), (90, 0, 0), .04); ball((x, -1.08, .5), .09, "#ffc22e")
        ball((2.2, -.55, 1.45), (.17, .24, .24), mat("#fff3b0", emit=.8)); ball((-2.22, -.55, 1.5), (.12, .22, .2), mat("#ff9a2e", emit=.4))
        box((.0, -.92, 1.1), (4.0, .08, .12), "#ffffff", .03); box((.42, -.94, 1.5), (.3, .07, .07), "#ffffff", .03)
        box((-.3, 0, 3.28), (1.1, .9, .07), "#c98a4b", .03)
        for x, h, c in ((-.55, .44, "#4f8ff0"), (.0, .32, "#ffc22e")): box((x, 0, 3.31 + h / 2), (.48, .6, h), c, .06)
    flower(-2.9, -2.4, "#ff7fae", .9); flower(-2.4, -2.9, "#fff", .8); flower(2.7, -2.6, "#ffb63d", .9); flower(3.1, -2.2, "#ff7fae", .8); grass(1.6, -2.7); grass(-1.4, -2.5); bush(-3.8, 2.6, .8); bush(3.9, 2.4, .8, berries="#ff5b6b")


def water(c="#2f9fe0", z0=.0, amp=.1):
    ground(mat(c, rough=.12, sss=.05, coat=.6), 40, lambda x, y: z0 + amp * math.sin(x * 1.5 + y * .6) + amp * .6 * math.sin(y * 1.8 - x * .5), 160, ylim=(-9, 24))


def s_boat():
    dayset(("#58bff5", "#e6f8ff")); water(); cam(2.7, 2.55, 64); sun(-3.3, 14, 7.2, 1.1); cloud(1.3, 12, 7.6, .9); cloud(3.8, 13, 5.8, .7)
    with group((3.7, 9, 0)):
        blob([((0, 0, 0), (2.2, 1.4, .7)), ((.6, 0, .4), (1.1, .9, .5))], mat("#6fcb4f", rough=.8, coat=0), .1, 6)
        for i, c in enumerate(("#fff", "#f4453f", "#fff", "#f4453f")): cone((.2, 0, .7 + i * .62), .5 - i * .05, .45 - i * .05, .62, c, bevel=.01)
        cone((.2, 0, 3.18), .3, .3, .4, mat("#ffe26b", emit=1), bevel=.03); cone((.2, 0, 3.58), .46, .04, .42, "#f4453f", bevel=.04)
    with group((0, 0, .1), (0, -3, 0)):
        o = blob([((0, 0, .5), (2.0, .85, .62)), ((-1.2, 0, .72), (.95, .7, .5)), ((1.35, 0, .78), (1.0, .66, .5))], mat("#d9713a", rough=.4, coat=.4), .06, 8)
        box((0, 0, 1.12), (4.0, 1.35, .2), "#fff3dd", .09)
        for x in (-.9, 0, .9): torus((x, -.84, .62), .19, .06, mat("#ffc22e", rough=.2), (90, 0, 0)); cone((x, -.76, .62), .18, .18, .08, "#5fc4f0", (90, 0, 0), .02)
        cone((.05, 0, 1.1), .085, .06, 4.0, mat("#a8693c", rough=.6)); slab("M0 0 Q70 40 92 100 H0Z", mat("#ffffff", rough=.7, coat=0), .12, .05, .027, (0, 100), (.22, 0, 1.5)); slab("M0 36 Q42 52 62 66 L74 82 L0 68Z", "#ff6a7d", .16, .04, .027, (0, 100), (.22, -.01, 1.5))
        slab("M100 12 Q40 50 22 100 H100Z", mat("#ffc53d", rough=.7, coat=0), .12, .05, .024, (100, 100), (-.12, 0, 1.5)); slab("M0 0 L60 22 L0 44Z", "#ff4d6a", .06, .02, .011, (0, 22), (.1, 0, 4.85))
        with group((-1.15, -.35, 1.85), s=.52): head("penguin")
        ball((-1.15, -.3, 1.25), (.42, .36, .42), "#4a66cf")
    fish(2.4, -1.7, .5, .3, "#8fb4f0", "#6a92d8", False); [ball((x, -.95, .12), (.4, .2, .1), mat("#ffffff", rough=.8, emit=.2)) for x in (-1.6, -.7, .3, 1.3, 1.9)]


def s_flower():
    dayset(("#4fb8f5", "#e9f9e8")); z = hills(); garden(z, warm=False); clouds(); sun(3.8, 12, 7, .9); cam(3.0, 2.4, 66)
    tube([(0, .1, -.1), (-.08, .1, 1.2), (0, .1, 2.6)], .15, "#4caf3f")
    for s in (-1, 1): ball((s * .72, 0, 1.0), (.78, .1, .34), "#5cc24a", (0, -s * 28, 0))
    with group((0, 0, 3.0)):
        for i in range(16):
            a = i * 22.5
            with group((0, .12 if i % 2 else .02, 0), (0, a, 0)): ball((0, 0, 1.25), (.3, .1, .62), mat("#ffc21a" if i % 2 else "#ffdb3a", rough=.5))
        r = (1.0, .45, 1.0); ball((0, 0, 0), r, mat("#9a5a30", rough=.7, coat=0)); eyes(.36, .12, .17, r); laugh(-.22, .24, r); cheeks(.6, -.14, r, "#ff9a86")
    with group((-2.45, -.4, 3.45), (0, 8, 0), 1.0):
        ball((0, 0, 0), (.42, .32, .33), mat("#ffcb2e", spots=tuple(((x, 0, 0), (.13, 9, 9), "#3b2a33", .1) for x in (-.55, 0)))); eye(.2, .08, .08, (.42, .32, .33))
        for s in (-1, 1): ball((-.05 + s * .16, 0, .42), (.17, .05, .28), mat("#eafaff", alpha=.75, rough=.1), (0, s * 28, 0))
    butterfly(2.4, -.4, 3.3, "#ff7fb8", 1.5, -16); butterfly(-2.0, -1, 1.7, "#7fb0ff", .9)


def s_bird():
    dayset(("#66ccf2", "#eafbee")); z = hills(); clouds(); sun(3.6, 12, 7.1, .9); cam(3.3, 2.75, 70)
    for x, y, s, c in ((-4, 6, 1.2, "#5cc24f"), (4, 6, 1.1, "#ff9fc4"), (1, 10, 1.2, "#6fcb4f"), (-6.4, 8, 1.4, "#ff9fc4")): tree(x, y, s, c, z(x, y))
    tube([(-6, .3, 1.0), (-2.5, .2, 1.35), (.4, .1, 1.3), (3.2, .2, 1.6), (6, .3, 1.4)], [.36, .3, .26, .22, .16], mat("#a8693c", rough=.8, coat=0, bump=.7))
    for x, zz, r in ((-3.0, 1.7, -30), (-2.4, 1.75, 24), (2.6, 1.95, -22), (3.1, 2.0, 30)):
        with group((x, 0, zz), (0, r, 0)): ball((0, 0, .35), (.24, .08, .42), "#58c04c")
    bluebird((0, 0, 2.6))
    for x, zz, s in ((2.1, 4.3, 1), (2.7, 3.7, .75)):
        with group((x, -.2, zz), (0, 10, 0), s): ball((-.14, 0, -.3), (.18, .1, .13), "#8a5fe0", (0, -20, 0)); tube([(.02, 0, -.28), (.02, 0, .3), (.3, 0, .16)], .045, "#8a5fe0")
    nest = (-2.3, .1, 1.75)
    with group(nest): [torus((0, 0, i * .11), .5 + i * .04, .1, mat("#b98a4e", rough=.9, coat=0, bump=1)) for i in range(3)]; [ball((x, 0, .34), (.17, .17, .22), "#d8f3ff") for x in (-.2, .15)]


def bluebird(loc, s=1, parts=None):
    on_ = lambda n: parts is None or n in parts
    B, D = "#3f9bf0", "#2a74cf"
    with group(loc, s=s):
        if on_("ekor"): blob([((-.9, .3, -.3), (.6, .2, .3), (0, 24, 0)), ((-1.45, .35, -.5), (.62, .16, .2), (0, 18, 0)), ((-1.4, .35, -.68), (.6, .14, .18), (0, 36, 0))], mat(D), .04, 8)
        if on_("kaki"):
            for x in (-.28, .3): tube([(x, -.1, -.8), (x, -.1, -1.22)], .07, "#ff9416"); [ball((x + a, -.32, -1.24), (.08, .22, .07), "#ff9416", (0, 0, a * -150)) for a in (-.13, 0, .13)]
        if on_("badan"): ball((0, 0, 0), (1.12, .9, .98), mat(B, spots=(((.12, -.95, -.25), (.62, .7, .72), "#fff6e2", .03),)))
        if on_("sayap"): blob([((-.62, -.66, .12), (.55, .17, .42), (0, 18, 0)), ((-.92, -.66, -.08), (.6, .14, .3), (0, 30, 0)), ((-.8, -.68, -.3), (.46, .12, .2), (0, 24, 0))], mat(D), .035, 12)
        if on_("kepala"):
            with group((.42, -.25, 1.2), (0, 0, 10), .86):
                for a, h in ((-24, .34), (4, .44), (30, .3)):
                    with group((0, 0, .82), (0, a, 0)): ball((0, 0, h * .6), (.12, .1, h * .75), "#ff7a4d")
                ball((0, 0, 0), animals.R, B); eyes(.42, .06, .2); cheeks(.7, -.25)
                blob([((0, -.92, -.22), (.24, .2, .13)), ((0, -1.2, -.27), (.12, .13, .08))], "#ffab1f", .025, 5); ball((0, -.92, -.38), (.15, .14, .07), "#ef8410")


def s_house():
    dayset(("#ff9f8a", "#fff0cf"), 2.8); z = hills(); garden(z); cloud(-2.6, 10, 6.4, .9); sun(3.9, 12, 7.0, .85); cam(3.0, 2.2, 64)
    for i, (x, y) in enumerate(((0, -.5), (.12, -1.1), (.0, -1.7), (-.15, -2.3), (-.4, -2.9))): ball((x, y, .02), (.42, .24, .06), "#f7dca6")
    with group((0, 1.4, 0)):
        blob([((0, 0, .8), (1.15, 1.0, .95)), ((0, 0, 1.6), (.95, .85, .7)), ((0, 0, .25), (1.25, 1.05, .4))], mat("#fff0d8", rough=.7), .06, 8)
        sp = tuple(((math.cos(a) * r, math.sin(a) * r, h), s, "#fff8ec", .05) for a, r, h, s in ((-1.57, .82, .5, .2), (-.75, .85, .42, .17), (-2.4, .85, .42, .18), (-1.15, .5, .83, .15), (-2.05, .5, .83, .14), (-.15, .9, .3, .16), (-3.0, .9, .3, .16), (-1.3, .97, .15, .1), (-1.95, .97, .14, .1)))
        o = ball((0, 0, 2.0), (2.25, 2.0, 1.7), mat("#f23f4e", rough=.3, coat=.6, spots=sp), seg=72)
        for v in o.data.vertices: v.co.z = max(v.co.z, -.06 + .05 * (v.co.x ** 2 + v.co.y ** 2))
        slab("M10 100 V48 Q10 6 50 6 Q90 6 90 48 V100Z", "#a5622f", .16, .06, .0105, (50, 100), (0, -1.02, 0)); ball((.24, -1.14, .5), .06, mat("#ffcb2e", rough=.2, metal=.4))
        for s in (-1, 1): torus((s * .78, -.72, 1.05), .24, .065, "#a5622f", (90, 0, s * 38)); cone((s * .76, -.68, 1.05), .23, .23, .08, mat("#ffe98a", emit=.9), (90, 0, s * 38), .02)
        cone((1.0, .2, 3.0), .22, .2, .95, "#c98a5b", bevel=.05); cloud(1.25, .2, 4.35, .26); cloud(1.5, .2, 4.8, .18)
    with group((-1.75, -.9, 0), s=.55): body("rabbit")
    mushroom(1.9, -.6, 1.0, "#ffa23c"); mushroom(2.45, -.3, .65, "#f4504a")


def s_cow():
    dayset(("#58bff5", "#f1fbe6")); z = hills("#93da62"); sun(-3.7, 12, 7, 1); cloud(-.6, 11, 7.2, .8); cam()
    barn(2.75, 5.2, 1.25, z(2.7, 5)); tree(-3.7, 4.2, 1.15, z=z(-3.7, 4.2)); tree(-5.6, 7, 1.2, "#48b254", z(-5.6, 7)); fence(-5, -1.7, 2.0, z(-3, 2)); fence(1.8, 5, 1.8, z(3, 1.8))
    body("cow"); torus((0, -.03, 1.72), .52, .1, mat("#3f8ff0"), (-6, 0, 0), (1.1, 1.05, 1)); cone((0, -.72, 1.32), .2, .1, .3, mat("#ffc22e", rough=.2, metal=.35), bevel=.05); ball((0, -.72, 1.28), .07, "#b9741c")
    with group((2.15, -.9, 0), s=.4): body("chick")
    with group((-2.3, .2, .42)): cone((-.55, 0, 0), .5, .5, 1.1, mat("#f2c14b", rough=.95, coat=0, bump=1), (0, 90, 0), .08)
    for x, y, c in ((-2.8, -1.6, "#ff7fae"), (-2.2, -2.3, "#fff"), (2.8, -2.0, "#ffb63d")): flower(x, y, c, .85)
    grass(-1.6, -2.3); grass(1.5, -2.6); grass(3.2, -1.1)


def s_owl():
    world("#8d9cf0", .55, ("#171c55", "#5a58b8")); sunlight((42, 5, 32), 2.2, 10, "#cfd8ff"); area((-4, -7, 5), (0, 0, 2.6), 4, 420, "#ffe2b8"); z = hills("#4f95a0"); cam(3.3, 2.95, 66)
    import random; r = random.Random(9)
    for i in range(50): ball((r.uniform(-8, 8), 15, r.uniform(2.6, 10.5)), r.choice((.035, .05, .08)), mat("#fff6d0", emit=3), seg=12)
    ball((3.1, 12, 6.8), 1.25, mat("#ffe9a3", emit=1.0, spots=(((-.4, -.8, .3), .22, "#f2cf77", .08), ((.35, -.85, -.2), .16, "#f2cf77", .08), ((0, -.8, -.6), .12, "#f2cf77", .08))))
    for x, y, s in ((-3.9, 5, 1.6), (-2.4, 7, 1.4), (4.2, 5.5, 1.7), (2.6, 8, 1.3), (-6.3, 7, 1.9)): pine(x, y, s, z(x, y), c="#3a8f90")
    tube([(-6, .3, .9), (-2.5, .2, 1.15), (.4, .1, 1.08), (3.2, .2, 1.35), (6, .3, 1.2)], [.4, .34, .3, .26, .2], mat("#7a4a34", rough=.8, coat=0, bump=.7))
    for x, zz, a in ((-2.9, 1.55, -26), (2.7, 1.65, 26)):
        with group((x, 0, zz), (0, a, 0)): ball((0, 0, .35), (.24, .08, .42), "#3f8f78")
    with group((0, 0, 1.32)): body("owl")
    for p in ((-2.2, -.5, 3.5), (2.2, -.6, 2.6), (-1.9, -.8, 2.1), (1.9, -.3, 4.4), (-2.7, 0, 4.6)): ball(p, .07, mat("#fff27a", emit=9), seg=14)


SCENES = {k[2:]: v for k, v in list(globals().items()) if k.startswith("s_")}


# ---------- Latar Cocokkan Bentuk (4:3) ----------
def wide(h=3.4, look=2.4): camera((0, -14, h), (0, 0, look), 44)


def b_hutan():
    dayset(); z = hills(); wide(); clouds()
    for x, y, s, c in ((-4.9, 1.5, 1.5, "#4fb84d"), (4.9, 1.6, 1.55, "#5cc24f"), (-3.2, 6, 1.2, "#6fcb4f"), (6.5, 6, 1.4, "#3fae52"), (-7, 6, 1.5, "#3fae52"), (.5, 11, 1.2, "#6fcb4f")): tree(x, y, s, c, z(x, y))
    pine(3.4, 5, 1.4, z(3.4, 5)); pine(-1.4, 9, 1.4, z(-1.4, 9)); mushroom(-4.4, -2.0, 1.2); mushroom(-3.8, -2.4, .7, "#ffa23c"); mushroom(4.6, -2.2, 1.2, "#ffa23c")
    for x in (-5.4, -2.6, 3.1, 5.4): grass(x, -2.6, 1.2)


def b_pantai():
    dayset(("#4fbbf5", "#e8f9ff")); water("#23a8dc", .0); wide(); sun(-4.6, 13, 7.6, 1.2); cloud(2, 12, 7.6, 1)
    ground(mat("#ffdc97", rough=.95, coat=0, bump=.5), 34, lambda x, y: .55 - .13 * (y + 3.5) + .1 * math.sin(x * .7) if y > -5 else .75, 90, ylim=(-10, 6))
    palm(4.6, .0, 1.4, .1, -.5); palm(6.2, 1.5, 1.2, .0, .4); star(-4.4, -2.9, .75, .5, "#ff7a6a", 12, 0)
    ball((-3.3, -3.0, .5), (.3, .3, .16), "#ffb3cb")
    with group((-4.3, .4, .3), (0, -10, 0)): cone((0, 0, 0), .06, .06, 2.7, "#fff"); [cone((0, 0, 2.2), 1.5, .05, .75, mat(c), (0, 0, 0), .04, 8) for c in ("#ff5470",)]
    with group((4.0, -3.0, .85)): ball((0, 0, 0), .42, mat("#ffffff", rough=.2, coat=1, spots=(((-.9, -.3, 0), (.6, .6, 1.2), "#ff5470", .03), ((.9, -.5, 0), (.6, .6, 1.2), "#3f8ff0", .03), ((0, -.2, 1), .4, "#ffcb2e", .03))))


def b_taman():
    dayset(("#6cc9f7", "#fff0f2")); z = hills("#93da62"); wide(); clouds(); sun(4.9, 13, 7.5, 1.1)
    for x, y, s, c in ((-5.0, 1.6, 1.5, "#ff9fc4"), (5.0, 1.8, 1.45, "#ff9fc4"), (-3, 7, 1.2, "#ffb9d3"), (3.4, 7, 1.2, "#6fcb4f"), (-7, 6, 1.4, "#6fcb4f"), (7, 6, 1.4, "#ffb9d3")): tree(x, y, s, c, z(x, y))
    for i, x in enumerate((-5.2, -4.5, -3.8, -3.0, 3.0, 3.7, 4.4, 5.1)): flower(x, -2.4 - (i % 2) * .5, ("#ff7fae", "#fff", "#ffb63d", "#b48cf5")[i % 4], 1.05)
    fence(-6.5, -3.2, 3.2, z(-5, 3)); fence(3.2, 6.5, 3.2, z(5, 3)); butterfly(-3.2, -1, 4.2, "#7fb0ff", 1.3)


def b_peternakan():
    dayset(("#58bff5", "#f6fbdf")); z = hills("#a5dc5c"); wide(); clouds(); sun(-4.9, 13, 7.4, 1.1); barn(4.3, 4.2, 1.5, z(4.3, 4)); fence(-6.8, -2.6, 2.6, z(-4, 2.6)); tree(-5.6, 5, 1.4, z=z(-5.6, 5)); tree(.6, 10, 1.2, "#6fcb4f", z(.6, 10))
    for x, y, s in ((-4.8, -1.4, 1), (-3.6, -.8, .85)):
        with group((x, y, .45 * s), (0, 0, 20), s): cone((-.6, 0, 0), .55, .55, 1.2, mat("#f2c14b", rough=.95, coat=0, bump=1), (0, 90, 0), .08)
    with group((4.9, -1.6, 0), (0, 0, -14), .42): body("chick")
    with group((3.6, -2.6, 0), (0, 0, 10), .34): body("chick", False)
    for x in (-5.4, -2.7, 2.7, 5.6): grass(x, -2.7, 1.2)


def b_salju():
    world("#dbe8ff", .95, ("#79b8f2", "#eef7ff")); sunlight((48, 8, -38), 2.2, 12, "#fff3e6"); wide()
    ground(mat("#fbfdff", rough=.8, sss=.2, coat=0, bump=.15), 36, lambda x, y: .05 * max(0, y - 1) ** 1.3 + .16 * math.sin(x * .6 + y * .3), 120, ylim=(-10, 17)); z = lambda x, y: .05 * max(0, y - 1) ** 1.3 + .16 * math.sin(x * .6 + y * .3)
    for x, y, h, r in ((-3.5, 15, 6.6, 4.5), (3.0, 16, 7.8, 5.2), (8.5, 16, 6, 4)): cone((x, y, 0), r, .15, h, mat("#a9c0ea", rough=.8, coat=0, spots=(((0, 0, h), (3, 3, h * .36), "#ffffff", .04),)), bevel=.15, seg=9)
    for x, y, s in ((-5.0, 1.4, 1.7), (5.0, 1.8, 1.8), (-3.2, 5, 1.3), (6.8, 5, 1.6), (-7, 5, 1.6), (3.4, 6, 1.2)): pine(x, y, s, z(x, y), True)
    with group((4.4, -1.8, 0)):
        for h, r in ((.45, .55), (1.2, .4)): ball((0, 0, h), r, mat("#ffffff", sss=.3))
        rr = (.4, .4, .4)
        with group((0, 0, 1.2)): eyes(.14, .08, .05, rr); cone((0, -.38, -.02), .06, .01, .28, "#ff8a1f", (90, 0, 0), .01); smile(-.14, .09, rr, t=.014)
        torus((0, 0, .9), .34, .09, "#f4453f"); cone((0, 0, 1.52), .26, .24, .3, "#f4453f", bevel=.05); torus((0, 0, 1.52), .27, .07, "#ffffff"); ball((0, 0, 1.88), .1, "#fff")
    import random; r = random.Random(3); [ball((r.uniform(-6, 6), r.uniform(-4, 6), r.uniform(1.2, 7)), r.choice((.04, .06, .08)), mat("#ffffff", emit=.8), seg=10) for _ in range(60)]


def b_laut():
    sea(); wide(3.2, 2.5); coral(-5.0, -.4, 1.5); coral(5.0, -.2, 1.6, "#ff9140"); coral(-6.4, 2, 1.8, "#b48cf5"); coral(3.6, 4, 1.5, "#ff7391"); seaweed(-3.8, .8, 1.5); seaweed(4.0, 1.0, 1.6, k=-1); seaweed(6.4, 2.4, 1.9); seaweed(-2.8, 4, 1.5, "#57cf8c", k=-1)
    rock(-3.4, -2, .9, c="#7fa8c9"); rock(3.6, -1.8, 1.0, c="#6f97bd"); star(2.8, -3, .35, .45, "#ff7a6a", 10, 0); fish(-4.4, 2, 5.4, .42); fish(4.6, 3, 4.7, .36, "#ff86b8", "#e85a94", False, -1)
    for a in ((-3.4, 0, 3.8, .18), (-3.2, 0, 4.4, .11), (3.4, 0, 3.4, .15), (3.6, 0, 3.9, .1)): bubble(*a)


BACKS = {k[2:]: v for k, v in list(globals().items()) if k.startswith("b_")}

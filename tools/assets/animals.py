"""Kepala dan badan tokoh. Kepala berpusat di (0,0,0) dengan jari-jari kira-kira 1."""
import math
from kit import *

INK = "#2a1d2b"
R = (1.06, .92, .92)


def on(x, z, r=R, out=0.0):
    """Titik di permukaan depan elipsoid pada (x, z) dan putaran supaya benda menempel mengikuti permukaan."""
    k = max(0.02, 1 - (x / r[0]) ** 2 - (z / r[2]) ** 2)
    y = -r[1] * math.sqrt(k)
    n = Vector((x / r[0] ** 2, y / r[1] ** 2, z / r[2] ** 2)).normalized()
    return Vector((x, y, z)) + n * out, (math.degrees(math.asin(max(-1, min(1, -n.z)))) * -1 * -1, 0, math.degrees(math.atan2(n.x, -n.y)))


def eye(x, z, s=.19, r=R, lash=False):
    p, rot = on(x, z, r, -s * .12)
    ball(p, (s * .92, s * .5, s * 1.16), mat(INK, rough=.08, sss=0, coat=1), rot)
    q, _ = on(x + s * .3, z + s * .48, r, s * .34)
    ball(q, (s * .3, s * .12, s * .34), mat("#ffffff", emit=1.2), rot, seg=20)
    q, _ = on(x - s * .3, z - s * .5, r, s * .32)
    ball(q, s * .13, mat("#ffffff", emit=.9), seg=16)


def eyes(x=.43, z=.03, s=.19, r=R):
    eye(-x, z, s, r); eye(x, z, s, r)


def cheeks(x=.7, z=-.27, r=R, c="#ff8fa6"):
    for k in (-1, 1):
        p, rot = on(k * x, z, r, -.02)
        if r is R: p.x *= 1.06
        ball(p, (.15, .06, .1), mat(c, rough=.6, sss=.2, coat=0), rot)


def smile(z=-.42, w=.17, r=R, y=0, t=.022):
    for k in (-1, 1):
        pts = [on(k * w * a, z + dz, r, .015)[0] + Vector((0, y, 0)) for a, dz in ((0, .0), (.45, -.06), (1, -.01))]
        tube(pts, t, mat(INK, rough=.4, sss=0))


def laugh(z=-.44, w=.2, r=R, y=0, c="#7d2033"):
    p, rot = on(0, z, r, 0)
    p = p + Vector((0, y, 0))
    with group(p, (rot[0], 0, 0)):
        slab("M0 30 Q50 46 100 30 Q96 92 50 96 Q4 92 0 30Z", mat(c, rough=.5, sss=0), .1, .03, w * 2 / 100, (50, 50))
        ball((0, -.045, -w * .5), (w * .5, .035, w * .28), mat("#ff8b96", rough=.35))


def nose(z=-.24, s=.1, c=INK, y=0, r=R):
    p, rot = on(0, z, r, 0)
    ball(p + Vector((0, y, 0)), (s, s * .7, s * .72), mat(c, rough=.15, sss=0, coat=.8), rot)


EAR = "M6 100 Q4 44 50 2 Q96 44 94 100 Q50 122 6 100Z"


def leafear(k, x, z, m, inner, w=.36, h=.62, tilt=22, lean=0):
    with group((k * x, .0, z), (lean, k * tilt, k * 8), (w * 2, .9, h * 1.5)):
        slab(EAR, m, .36, .12, .01, (50, 100), soft=.03)
        if inner:
            slab(EAR, mat(inner, rough=.6), .2, .07, .0064, (50, 92), (0, -.12, .05), soft=.025)


A = {
    "fox": ("#f5812a", "#fff3e2", "#d9601a"), "cat": ("#a88bea", "#f4ecff", "#7e62cc"), "rabbit": ("#fff6f4", "#ffffff", "#f3dfe2"),
    "cow": ("#fffaf4", "#ffffff", "#7a5444"), "pig": ("#ffa3c0", "#ffd3e0", "#f77fa6"), "lion": ("#ffbf45", "#ffeec4", "#d9701f"),
    "frog": ("#6fce54", "#efffd0", "#4aa83a"), "bear": ("#b97743", "#f3d3ab", "#90552a"), "panda": ("#ffffff", "#ffffff", "#352c3d"),
    "chick": ("#ffd935", "#fff3b0", "#ffab1f"), "penguin": ("#4a66cf", "#ffffff", "#3449a4"), "owl": ("#a06b44", "#f8dfbf", "#7b4c2c"),
    "dino": ("#3fbf96", "#fdf0b8", "#2b9a78"), "elephant": ("#8faae6", "#dbe6ff", "#7189cb"), "turtle": ("#8ccb4a", "#f6f7c6", "#6aa835"),
}


def ears(k):
    c, b, d = A[k]
    m = mat(c)
    for s in (-1, 1):
        if k == "fox": leafear(s, .66, .68, m, "#5b2c1c", .38, .7, 20)
        elif k == "cat": leafear(s, .64, .68, m, "#ffa9cd", .37, .58, 22)
        elif k == "owl": leafear(s, .66, .7, m, None, .28, .5, 34)
        elif k == "rabbit":
            with group((s * .36, .05, .72), (-6, s * 9, 0)):
                ball((0, 0, .55), (.25, .15, .74), m)
                ball((0, -.09, .55), (.145, .09, .57), mat("#ffa3c0", rough=.6))
        elif k in ("bear", "panda"):
            col = m if k == "bear" else mat(d)
            ball((s * .76, .05, .68), (.34, .22, .34), col); ball((s * .76, -.1, .68), (.2, .12, .2), mat(b if k == "bear" else "#5d5168"))
        elif k == "pig":
            leafear(s, .62, .7, m, "#f77fa6", .36, .42, 30, 16)
        elif k == "cow":
            with group((s * 1.0, .05, .3), (0, s * 72, s * 10)):
                ball((0, 0, .3), (.22, .14, .42), mat("#7a5444")); ball((0, -.09, .3), (.13, .08, .3), mat("#ffb1c6"))
            tube([(s * .4, .05, .76), (s * .58, .03, 1.0), (s * .56, 0, 1.24)], [.14, .115, .045], mat("#f3d9a8", rough=.3))
        elif k == "frog":
            ball((s * .52, -.1, .74), .37, m)
            ball((s * .52, -.28, .78), (.265, .24, .265), mat("#ffffff", rough=.1, coat=1))
            ball((s * .5, -.46, .78), (.15, .1, .17), mat(INK, rough=.05, coat=1)); ball((s * .5 + .06, -.55, .85), .048, mat("#ffffff", emit=1.2))
        elif k == "elephant":
            with group((s * 1.02, .22, .05), (0, 0, s * -18)):
                ball((s * .3, 0, 0), (.62, .12, .74), m, (0, s * 10, 0)); ball((s * .3, -.075, -.02), (.44, .09, .54), mat("#ffb7cc", rough=.6), (0, s * 10, 0))
    if k == "lion":
        for i in range(15):
            a = 2 * math.pi * i / 15
            ball((math.cos(a) * 1.02, .22, math.sin(a) * .94 + .02), (.33, .26, .33), mat("#d9701f" if i % 2 else "#e8842c"))
    if k == "chick":
        for a, h in ((-28, .3), (0, .4), (28, .3)):
            with group((0, 0, .86), (0, a, 0)): ball((0, 0, h * .6), (.09, .08, h * .7), m)
    if k == "dino":
        for y, z, t, s in ((-.42, .84, 28, .8), (.02, .98, 0, 1), (.46, .84, -28, .9)):
            with group((0, y, z - .1), (t, 0, 0)): cone((0, 0, 0), .3 * s, .06, .52 * s, mat("#ffa23c"), bevel=.05, scale=(.8, 1, 1))


def face(k):
    c, b, d = A[k]
    sp = []
    if k == "fox": sp = [((s * .66, -.62, -.56), (.64, .95, .6), b, .03) for s in (-1, 1)] + [((0, -.7, -.75), (.5, .9, .58), b, .03)]
    if k == "cow": sp = [((.62, -.5, .46), (.5, .8, .58), d, .03)]
    if k == "panda": sp = [((s * .45, -.82, -.02), (.27, .5, .33), d, .03) for s in (-1, 1)]
    if k in ("owl", "penguin"): sp = [((s * .38, -.85, -.06), (.47, .6, .52), b, .02) for s in (-1, 1)] + ([((0, -.8, -.5), (.5, .6, .42), b, .02)] if k == "penguin" else [])
    if k == "cat": sp = [((x, -.6, .9), (.07, .6, w), d, .06) for x, w in ((-.25, .3), (0, .42), (.25, .3))]
    if k == "dino": sp = [((x, -.4, z), r, d, .08) for x, z, r in ((-.62, .5, .13), (-.42, .68, .09), (.66, .48, .11))]
    if k == "chick" or k == "frog": pass
    o = ball((0, 0, 0), R, mat(c, spots=tuple(sp)), seg=64)
    for v in o.data.vertices:
        v.co.x *= 1 + .06 * math.exp(-((v.co.z + .32) / .42) ** 2)
    mz = {"cat": b, "rabbit": b, "bear": b, "lion": b}.get(k)
    if mz:
        for s in (-1, 1): ball((s * .15, -.76, -.36), (.29, .27, .24), mat(mz))
    dark = mat(INK, sss=0)
    ex = {"owl": (.38, .0, .22), "penguin": (.37, .02, .185), "frog": None, "dino": (.5, .2, .2), "elephant": (.54, .1, .175), "cow": (.46, .14, .185), "pig": (.47, .08, .185)}.get(k, (.45, .06, .195))
    if k == "panda":
        for s in (-1, 1):
            p, rot = on(s * .43, .0, R, -.03); ball(p, (.18, .08, .2), mat("#ffffff", rough=.1, coat=1), rot)
            p, rot = on(s * .42, -.005, R, .02); ball(p, (.14, .06, .165), mat(INK, rough=.05, coat=1), rot)
            p, _ = on(s * .42 + .05, .06, R, .085); ball(p, .048, mat("#ffffff", emit=1.2))
    elif ex: eyes(*ex)
    if k == "fox": nose(-.2, .12, y=-.06); laugh(-.42, .17, y=-.01)
    elif k == "cat":
        nose(-.22, .075, "#ff6f9d", y=-.17); smile(-.36, .15, y=-.17)
        for s in (-1, 1):
            for z, t in ((-.26, .05), (-.38, -.03)): tube([(s * .62, -.72, z), (s * .95, -.68, z + t), (s * 1.22, -.58, z + t * 2.4)], [.018, .015, .008], mat("#6c50b8"))
    elif k == "rabbit":
        nose(-.2, .08, "#ff7ea3", y=-.17); smile(-.34, .13, y=-.18); box((0, -.99, -.5), (.15, .06, .15), "#ffffff", .025)
    elif k in ("bear", "lion"): nose(-.19, .13, "#5a2d16" if k == "lion" else INK, y=-.17); laugh(-.45, .15, y=-.15)
    elif k == "panda": nose(-.25, .1); laugh(-.44, .14)
    elif k == "cow":
        ball((0, -.72, -.42), (.62, .42, .38), mat("#ffb9ca"))
        for s in (-1, 1): ball((s * .22, -1.11, -.33), (.07, .05, .1), mat("#c4607e"), (0, s * 14, 0))
        tube([(-.2, -1.06, -.55), (0, -1.1, -.61), (.2, -1.06, -.55)], .022, dark)
    elif k == "pig":
        cone((0, -.82, -.24), .33, .3, .28, mat("#ff86ac"), (90, 0, 0), .08, scale=(1, .78, 1))
        for s in (-1, 1): ball((s * .12, -1.1, -.24), (.055, .03, .09), mat("#b9486f"))
        smile(-.6, .15)
    elif k == "frog":
        tube([on(x, z, R, .01)[0] for x, z in ((-.52, -.12), (-.28, -.36), (0, -.44), (.28, -.36), (.52, -.12))], .032, mat("#27592a", sss=0))
        for s in (-1, 1): ball(on(s * .1, .08, R, 0)[0], (.03, .02, .045), mat("#3c8a33"))
    elif k in ("chick", "owl", "penguin"):
        o = mat("#ff9416", rough=.3)
        w = .2 if k == "chick" else .15
        blob([((0, -.9, -.24), (w, .16, .1)), ((0, -1.1, -.28), (w * .55, .1, .07))], o, .025, 5); ball((0, -.9, -.37), (w * .6, .12, .06), mat("#e87808"))
    elif k == "dino":
        ball((0, -.62, -.34), (.72, .56, .42), mat("#8fe0be"))
        for s in (-1, 1): ball((s * .17, -1.13, -.14), (.05, .035, .06), mat("#1f7a5e"))
        laugh(-.4, .3, y=-.27)
        for s in (-1, 1): cone((s * .16, -1.2, -.335), .055, .01, .13, "#ffffff", (180, 0, 0), .01)
    elif k == "elephant":
        tube([(0, -.72, -.1), (0, -1.12, -.36), (0, -1.2, -.74), (.04, -1.24, -1.04), (.16, -1.42, -1.16), (.26, -1.6, -1.08)], [.33, .29, .24, .2, .17, .15], mat(c, spots=()))
        for i, z in enumerate((-.42, -.6, -.78)): torus((0, -1.14 - i * .035, z), .262 - i * .02, .017, mat(d), (18 - i * 7, 0, 0))
        for s in (-1, 1): tube([(s * .36, -.82, -.44), (s * .44, -1.05, -.62), (s * .42, -1.22, -.6)], [.09, .075, .03], mat("#fffbea", rough=.2))
    elif k == "turtle": laugh(-.38, .2); [ball(on(s * .1, -.12, R, 0)[0], .025, mat("#4c7f22")) for s in (-1, 1)]
    if k not in ("panda", "owl", "penguin"): cheeks(*((.74, -.2) if k == "frog" else (.8, -.16) if k == "cow" else (.76, -.14) if k in ("elephant", "dino") else (.7, -.25)))
    elif k == "panda": cheeks(.68, -.36)


def head(k): ears(k); face(k)


# ---------- Badan ----------
def body(k, wave=True, sit=False):
    """Tokoh berdiri; telapak kaki di z=0, kepala di z sekitar 2.5."""
    c, b, d = A[k]
    if k == "cow": d = "#e9dcd4"
    bird = k in ("chick", "penguin", "owl")
    m = mat(c, spots=(((0, -.62, .92), (.5, .5, .6), b, .03),))
    dark = mat(d)
    foot = mat("#ff9416") if bird else dark
    blob([((0, 0, .92), (.76, .66, .78)), ((0, .02, 1.45), (.5, .46, .5))] + ([] if bird else [((s * .36, 0, .4), (.34, .36, .38)) for s in (-1, 1)]), m, .04, 12)
    for s in (-1, 1): ball((s * .38, -.2, .15), (.32, .42, .17) if not bird else (.27, .38, .1), foot)
    limb = dark if k not in ("rabbit", "pig", "frog", "elephant", "bear") else mat(c)
    if bird:
        ball((-.76, -.05, 1.12), (.18, .34, .56), dark, (0, 24, 0)); ball((.82, -.05, 1.3), (.18, .34, .56), dark, (0, -52 if wave else -24, 0))
    else:
        tube([(-.5, -.04, 1.42), (-.8, -.14, 1.16), (-.9, -.3, .84)], [.2, .2, .235], limb)
        if wave: tube([(.5, -.04, 1.4), (.92, -.14, 1.46), (1.2, -.26, 1.82)], [.2, .195, .24], limb)
        else: tube([(.5, -.04, 1.42), (.8, -.14, 1.16), (.9, -.3, .84)], [.2, .2, .235], limb)
    tail(k)
    with group((0, -.04, 2.44)): head(k)


def tail(k):
    c, b, d = A[k]
    if k == "fox":
        with group((.45, .55, .5)):
            tube([(0, 0, 0), (.5, .1, .06), (.92, .08, .55), (.88, .04, 1.1), (.66, 0, 1.55)], [.15, .27, .4, .34, .05], mat(c, spots=(((.72, 0, 1.6), (.9, .9, .66), b, .04),)))
    elif k == "cat": tube([(.4, .55, .5), (1.0, .6, .6), (1.3, .5, 1.15), (1.05, .4, 1.6), (.85, .4, 1.45)], [.16, .16, .15, .14, .13], mat(d))
    elif k == "rabbit": ball((.5, .6, .6), .34, mat("#ffffff"))
    elif k in ("cow", "elephant", "lion"): tube([(.4, .55, .6), (.95, .6, .62), (1.2, .55, 1.1)], [.08, .07, .06], mat(d if k != "cow" else "#e9dcd4")); ball((1.22, .52, 1.2), (.15, .14, .2), mat({"cow": "#7a5444", "lion": "#d9701f"}.get(k, d)))
    elif k == "pig": tube([(.5, .6, .8), (.8, .62, .9), (.9, .5, 1.1), (.72, .5, 1.12), (.78, .5, .92), (1.02, .5, .98)], .06, mat(d))
    elif k == "dino":
        tube([(.1, .45, .5), (.75, .55, .36), (1.35, .4, .36), (1.8, .2, .66)], [.5, .38, .23, .04], mat(c))


def scarf(c1, c2, z=1.72):
    torus((0, -.03, z), .5, .17, mat(c1, rough=.8, sss=.05, coat=0, bump=.5), (-6, 0, 0), (1.12, 1.05, .85))
    with group((.3, -.6, z - .34), (8, -10, 12)): box((0, 0, 0), (.3, .12, .72), mat(c2, rough=.8, sss=.05, coat=0, bump=.5), .05)

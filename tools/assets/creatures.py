"""Hewan untuk Susun Bagian. Tiap bagian dirender sendiri dengan kamera yang sama lalu ditumpuk di game."""
import math
from kit import *
from animals import A, head, face, ears, body, eye, eyes, cheeks, laugh, smile
from props import fish
from scenes import bluebird


def quad_body(k, extra=()):
    c, b, d = A[k]
    blob([((-.5, 0, -.72), (1.72, 1.0, 1.06)), ((.75, 0, -.62), (.95, .92, .98))], mat(c, spots=(((-.1, -.7, -1.25), (1.35, .8, .62), b, .03),) + tuple(extra)), .05, 12)


def quad_legs(k):
    c, b, d = A[k]
    d = "#e9dcd4" if k == "cow" else d
    for x, y, col in ((-1.05, .4, d), (.45, .4, d), (-1.65, -.4, c), (1.08, -.4, c)):
        tube([(x, y, -1.2), (x, y, -2.1)], [.4, .36], col); ball((x + .06, y - .06, -2.3), (.42, .44, .24), d if k not in ("cow", "fox") else {"cow": "#7a5444", "fox": "#5b2c1c"}[k])


def quad_head(k, only=None):
    with group((1.62, -.9, .72), (0, 0, 4), 1.12): (only or head)(k)


def neck_scarf(c1, c2):
    with group((1.35, -.45, -.25), (0, -18, 0)):
        torus((0, 0, 0), .78, .2, mat(c1, rough=.8, coat=0, bump=.5), (0, 0, 0), (1, 1, .9)); box((-.15, -.92, -.42), (.42, .16, .95), mat(c2, rough=.8, coat=0, bump=.5), .07, (8, 10, 0))


def collar(c, bell):
    with group((1.35, -.45, -.25), (0, -18, 0)):
        torus((0, 0, 0), .78, .12, c)
        if bell == "cow": cone((0, -.95, -.72), .36, .2, .56, mat("#ffc22e", rough=.2, metal=.35), bevel=.07); ball((0, -.95, -.74), .12, "#b9741c")
        else: ball((0, -.95, -.28), .24, mat("#ffcb2e", rough=.2, metal=.35)); box((0, -1.17, -.3), (.26, .04, .04), "#8a5a14", .01)


def dino(p):
    c = A["dino"][0]; m = mat(c)
    if p == "ekor": tube([(-1.3, .3, -.5), (-2.2, .3, -.9), (-3.1, .2, -1.0), (-3.75, 0, -.55)], [.85, .56, .3, .06], m)
    if p == "sirip":
        for x, z, r, s in ((-1.75, .12, -34, .8), (-1.05, .46, -14, 1.0), (-.25, .5, 6, 1.05), (.5, .3, 24, .85)):
            with group((x, 0, z), (0, r, 0)): slab("M8 100 Q22 20 50 4 Q78 20 92 100Z", mat("#ffa23c"), .34, .1, .0098 * s, (50, 90), soft=.03)
    if p == "kaki": quad_legs("dino")
    if p == "badan": quad_body("dino", [((x, -.6, z), r, "#2b9a78", .08) for x, z, r in ((-1.2, -.1, .2), (-.6, .1, .15), (-.05, -.12, .22), (-1.65, -.5, .14))])
    if p == "kepala":
        tube([(.75, -.3, -.75), (1.55, -.45, -.1), (1.9, -.55, .95)], [.85, .62, .5], m)
        with group((2.05, -.75, 1.5), (0, 0, 6), .98): face("dino")


def fox(p):
    if p == "ekor": tube([(-1.7, .3, -.7), (-2.7, .3, -.75), (-3.3, .2, .2), (-3.05, .1, 1.35)], [.3, .62, .74, .08], mat(A["fox"][0], spots=(((-3.1, 0, 1.4), (1.6, 1.6, 1.2), A["fox"][1], .03),)))
    if p == "kaki": quad_legs("fox")
    if p == "badan": quad_body("fox")
    if p == "syal": neck_scarf("#23b3a7", "#189a90")
    if p == "kepala": quad_head("fox")


def ikan(p):
    fish(.35, 0, 0, 1.62, parts=[p])


def burung(p): bluebird((.25, 0, -.62), 1.5, [p])


def kucing(p):
    d = A["cat"][2]
    if p == "ekor": tube([(-1.8, .3, -.6), (-2.9, .3, -.6), (-3.3, .2, .6), (-2.7, .1, 1.5), (-2.2, .1, 1.0)], [.27, .27, .26, .25, .24], mat(d))
    if p == "kaki": quad_legs("cat")
    if p == "badan": quad_body("cat", [((x, -.3, .35), (.11, .9, .42), d, .06) for x in (-1.3, -.8, -.3)])
    if p == "kalung": collar("#ff5b84", "cat")
    if p == "kepala": quad_head("cat")


def kelinci(p):
    if p == "ekor": blob([((-2.35, .1, -.35), .55), ((-2.6, -.1, -.15), .34), ((-2.65, 0, -.55), .34), ((-2.3, -.25, -.1), .36)], mat("#ffd3e2", rough=.9, bump=.6), .05, 4)
    if p == "telinga": quad_head("rabbit", ears)
    if p == "kaki": quad_legs("rabbit")
    if p == "badan": quad_body("rabbit")
    if p == "kepala": quad_head("rabbit", face)


def sapi(p):
    if p == "ekor": tube([(-1.8, .2, -.3), (-2.8, .2, -.1), (-3.0, .1, -1.3)], [.16, .13, .11], "#e9dcd4"); ball((-3.02, .05, -1.6), (.3, .28, .42), mat("#7a5444", rough=.8, bump=.6))
    if p == "kaki": quad_legs("cow")
    if p == "badan": quad_body("cow", [((-1.3, -.7, -.35), (.55, .8, .45), "#7a5444", .03), ((-.2, -.6, .15), (.42, .8, .3), "#7a5444", .03)])
    if p == "lonceng": collar("#3f8ff0", "cow")
    if p == "kepala": quad_head("cow")


def gajah(p):
    if p == "ekor": tube([(-1.8, .2, -.3), (-2.75, .2, -.2), (-2.95, .1, -1.2)], [.17, .13, .1], A["elephant"][2]); ball((-2.97, .05, -1.45), (.2, .2, .3), "#55699f")
    if p == "telinga": quad_head("elephant", ears)
    if p == "kaki": quad_legs("elephant")
    if p == "badan": quad_body("elephant")
    if p == "kepala": quad_head("elephant", face)


def kura(p):
    c, b, d = A["turtle"]
    if p == "ekor": tube([(-1.9, 0, -1.4), (-2.7, 0, -1.5), (-3.25, 0, -1.25)], [.36, .24, .05], c)
    if p == "kaki":
        for x, y, r in ((-1.4, -.6, 14), (1.05, -.6, -14)): tube([(x, y, -1.2), (x - .12 * (1 if r > 0 else -1), y, -2.0)], [.5, .46], d); ball((x - .1 * (1 if r > 0 else -1), y - .1, -2.2), (.54, .56, .26), d)
    if p == "perut": blob([((-.3, 0, -1.35), (2.2, 1.35, .46))], mat("#f3e3a0"), .05, 4)
    if p == "kepala":
        tube([(.9, -.2, -1.2), (1.75, -.35, -.85), (2.25, -.5, -.05)], [.5, .48, .45], c)
        with group((2.45, -.7, .4), (0, 0, 6), 1.0): face("turtle")
    if p == "tempurung":
        r = (2.15, 1.6, 2.3); hexes = [(0, .42, .3), (-.52, .3, .24), (.52, .3, .24), (-.27, .72, .2), (.27, .72, .2), (-.8, .12, .14), (.8, .12, .14)]
        o = ball((-.3, 0, -1.2), r, mat("#a8602f", rough=.35, coat=.4, spots=tuple(((x, -math.sqrt(max(0, 1 - x * x - z * z)), z), s, "#e9a45c", .06) for x, z, s in hexes)), seg=80)
        for v in o.data.vertices: v.co.z = max(v.co.z, -.03)
        torus((-.3, 0, -1.2), 1, .1, "#8c4c24", scale=(2.13, 1.58, 2.0))


def kupu(p):
    def wing(k, c, c2, low):
        with group((0, 0, 0), (0, 0, k * 6)):
            if low: blob([((k * 1.15, 0, -1.15), (.98, .16, .78), (0, k * 38, 0)), ((k * .6, 0, -.6), (.6, .14, .4), (0, k * 42, 0))], mat(c, spots=(((k * 1.35, 0, -1.3), (.34, 1, .34), "#fff4c4", .05), ((k * .85, 0, -.75), (.17, 1, .17), c2, .06))), .045, 10)
            else: blob([((k * 1.55, 0, .95), (1.45, .17, 1.0), (0, -k * 30, 0)), ((k * .7, 0, .3), (.8, .15, .5), (0, -k * 30, 0))], mat(c, spots=(((k * 1.85, 0, 1.15), (.46, 1, .46), "#ffe27a", .04), ((k * 1.85, 0, 1.15), (.22, 1, .22), c2, .06), ((k * .95, 0, .62), (.22, 1, .22), "#ffffff", .05), ((k * 2.45, 0, .5), (.17, 1, .17), "#ffffff", .06))), .045, 10)
    if p == "antena":
        for k in (-1, 1): tube([(k * .18, -.1, 1.3), (k * .4, -.1, 1.95), (k * .95, -.1, 2.3)], [.07, .06, .055], "#6a4390"); ball((k * 1.0, -.1, 2.33), .2, "#ffcb2e")
    if p == "sayapkiri": wing(-1, "#ff7db4", "#f0508f", False)
    if p == "sayapkanan": wing(1, "#6f9cff", "#3f6ee8", False)
    if p == "bawah": wing(-1, "#ffab45", "#f27a1f", True); wing(1, "#ffab45", "#f27a1f", True)
    if p == "badan":
        ball((0, -.2, -.75), (.4, .38, 1.4), mat("#9a6be0", spots=tuple(((0, 0, z), (3, 3, .07), "#7444bd", .15) for z in (-.65, -.35, -.05))))
        r = (.72, .64, .66)
        with group((0, -.4, .85)): ball((0, 0, 0), r, "#b48cf5"); eyes(.27, .05, .13, r); cheeks(.44, -.16, r); laugh(-.24, .13, r)


CREATURES = [
    ("Dino", "hutan", dino, [("ekor", "ekor"), ("sirip", "sirip punggung"), ("kaki", "kaki"), ("badan", "badan"), ("kepala", "leher dan kepala")]),
    ("Rubah", "taman", fox, [("ekor", "ekor"), ("kaki", "kaki"), ("badan", "badan"), ("syal", "syal"), ("kepala", "kepala")]),
    ("Ikan", "laut", ikan, [("ekor", "ekor"), ("atas", "sirip atas"), ("bawah", "sirip bawah"), ("badan", "badan"), ("samping", "sirip samping")]),
    ("Burung", "taman", burung, [("ekor", "ekor"), ("kaki", "kaki"), ("badan", "badan"), ("sayap", "sayap"), ("kepala", "kepala")]),
    ("Kucing", "peternakan", kucing, [("ekor", "ekor"), ("kaki", "kaki"), ("badan", "badan"), ("kalung", "kalung"), ("kepala", "kepala")]),
    ("Kelinci", "salju", kelinci, [("ekor", "ekor"), ("telinga", "telinga"), ("kaki", "kaki"), ("badan", "badan"), ("kepala", "kepala")]),
    ("Sapi", "peternakan", sapi, [("ekor", "ekor"), ("kaki", "kaki"), ("badan", "badan"), ("lonceng", "lonceng"), ("kepala", "kepala")]),
    ("Gajah", "hutan", gajah, [("ekor", "ekor"), ("telinga", "telinga"), ("kaki", "kaki"), ("badan", "badan"), ("kepala", "kepala dan belalai")]),
    ("Kura-kura", "pantai", kura, [("ekor", "ekor"), ("kaki", "kaki"), ("perut", "perut"), ("kepala", "kepala"), ("tempurung", "tempurung")]),
    ("Kupu-kupu", "taman", kupu, [("antena", "antena"), ("bawah", "sayap bawah"), ("sayapkiri", "sayap kiri atas"), ("sayapkanan", "sayap kanan atas"), ("badan", "badan")]),
]


def creature_cam(): camera((0, -14, 1.3), (0, 0, 0), ortho=8.3)

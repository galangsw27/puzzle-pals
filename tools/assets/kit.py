"""Alat bantu Blender untuk aset Puzzle Pals: bahan, bentuk dasar, lampu, dan render.

Konvensi: tokoh menghadap -Y, Z ke atas. Semua model dibangun dari kode, tanpa file luar.
"""
import math, os
import bpy, bmesh
from mathutils import Vector, Matrix, Euler

OUT = os.environ.get("PP_OUT", "/tmp/puzzle-pals-render")
_mats = {}
_parent = [None]


def lin(h):
    h = h.lstrip("#")
    h = "".join(x * 2 for x in h) if len(h) == 3 else h
    c = [int(h[i:i + 2], 16) / 255 for i in (0, 2, 4)]
    return tuple(x / 12.92 if x <= .04045 else ((x + .055) / 1.055) ** 2.4 for x in c) + (1,)


def reset():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    _mats.clear()
    _parent[0] = None


class group:
    """Semua objek yang dibuat di dalam blok ini ikut posisi, putaran (derajat), dan skala yang sama."""
    def __init__(self, loc=(0, 0, 0), rot=(0, 0, 0), s=1):
        self.loc, self.rot, self.s = loc, rot, s

    def __enter__(self):
        e = bpy.data.objects.new("g", None)
        bpy.context.collection.objects.link(e)
        e.location, e.rotation_euler = self.loc, [math.radians(a) for a in self.rot]
        e.scale = (self.s,) * 3 if isinstance(self.s, (int, float)) else self.s
        e.parent = _parent[0]
        self.prev, _parent[0], self.e = _parent[0], e, e
        return e

    def __exit__(self, *a):
        _parent[0] = self.prev


# ---------- Bahan ----------
def mat(color, rough=.42, sss=.12, coat=.15, spots=(), emit=0, grad=None, alpha=1, metal=0, bump=.0):
    """spots: daftar (pusat, radius, warna, kelembutan) dalam koordinat objek, dicat di permukaan.
    grad: (warna_bawah, z0, z1) untuk peralihan warna vertikal."""
    key = repr((color, rough, sss, coat, spots, emit, grad, alpha, metal, bump))
    if key in _mats:
        return _mats[key]
    m = bpy.data.materials.new("m")
    m.use_nodes = True
    nt = m.node_tree
    N, L = nt.nodes, nt.links
    b = next(n for n in N if n.type == "BSDF_PRINCIPLED")
    I = b.inputs
    I["Base Color"].default_value = lin(color)
    I["Roughness"].default_value = rough
    I["Subsurface Weight"].default_value = sss
    I["Subsurface Radius"].default_value = (.3, .16, .12)
    I["Subsurface Scale"].default_value = .25
    I["Coat Weight"].default_value = coat
    I["Coat Roughness"].default_value = .18
    I["Alpha"].default_value = alpha
    I["Metallic"].default_value = metal
    if emit:
        I["Emission Color"].default_value = lin(color)
        I["Emission Strength"].default_value = emit
    if spots or grad:
        tc = N.new("ShaderNodeTexCoord").outputs["Object"]
        col = N.new("ShaderNodeRGB")
        col.outputs[0].default_value = lin(color)
        cur = col.outputs[0]

        def mix(fac, other):
            x = N.new("ShaderNodeMix")
            x.data_type = "RGBA"
            sock = {s.identifier: s for s in x.inputs}
            L.new(fac, sock["Factor_Float"])
            L.new(cur, sock["A_Color"])
            sock["B_Color"].default_value = lin(other)
            return next(o for o in x.outputs if o.identifier == "Result_Color")
        if grad:
            sep = N.new("ShaderNodeSeparateXYZ")
            L.new(tc, sep.inputs[0])
            r = N.new("ShaderNodeMapRange")
            r.interpolation_type = "SMOOTHSTEP"
            r.inputs["From Min"].default_value, r.inputs["From Max"].default_value = grad[1], grad[2]
            r.inputs["To Min"].default_value, r.inputs["To Max"].default_value = 1, 0
            L.new(sep.outputs[2], r.inputs["Value"])
            cur = mix(r.outputs[0], grad[0])
        for s in spots:
            c, rad, colr, soft = (*s, .05)[:4]
            rad = (rad,) * 3 if isinstance(rad, (int, float)) else rad
            sub = N.new("ShaderNodeVectorMath"); sub.operation = "SUBTRACT"
            L.new(tc, sub.inputs[0]); sub.inputs[1].default_value = c
            div = N.new("ShaderNodeVectorMath"); div.operation = "DIVIDE"
            L.new(sub.outputs[0], div.inputs[0]); div.inputs[1].default_value = rad
            ln = N.new("ShaderNodeVectorMath"); ln.operation = "LENGTH"
            L.new(div.outputs[0], ln.inputs[0])
            r = N.new("ShaderNodeMapRange")
            r.interpolation_type = "SMOOTHSTEP"
            r.inputs["From Min"].default_value, r.inputs["From Max"].default_value = 1 - soft, 1 + soft
            r.inputs["To Min"].default_value, r.inputs["To Max"].default_value = 1, 0
            L.new(ln.outputs["Value"], r.inputs["Value"])
            cur = mix(r.outputs[0], colr)
        L.new(cur, I["Base Color"])
        if emit:
            L.new(cur, I["Emission Color"])
    if bump:
        nz = N.new("ShaderNodeTexNoise"); nz.inputs["Scale"].default_value = 9; nz.inputs["Detail"].default_value = 3
        bp = N.new("ShaderNodeBump"); bp.inputs["Strength"].default_value = bump; bp.inputs["Distance"].default_value = .04
        L.new(nz.outputs[0], bp.inputs["Height"]); L.new(bp.outputs[0], I["Normal"])
    _mats[key] = m
    return m


M = lambda c, **k: c if not isinstance(c, str) else mat(c, **k)


# ---------- Bentuk ----------
def _add(mesh, m, loc=(0, 0, 0), rot=(0, 0, 0), scale=(1, 1, 1), smooth=True):
    o = bpy.data.objects.new("o", mesh)
    bpy.context.collection.objects.link(o)
    o.location, o.rotation_euler = loc, [math.radians(a) for a in rot]
    o.scale = (scale,) * 3 if isinstance(scale, (int, float)) else scale
    o.parent = _parent[0]
    if m is not None:
        mesh.materials.append(M(m))
    if smooth and hasattr(mesh, "polygons"):
        for p in mesh.polygons:
            p.use_smooth = True
    return o


def _mesh(build):
    me = bpy.data.meshes.new("me")
    bm = bmesh.new()
    build(bm)
    bm.to_mesh(me)
    bm.free()
    return me


def ball(loc, r, m, rot=(0, 0, 0), seg=40):
    """r: angka atau (rx, ry, rz)"""
    return _add(_mesh(lambda bm: bmesh.ops.create_uvsphere(bm, u_segments=seg, v_segments=seg // 2 + 4, radius=1)), m, loc, rot, r)


def blob(balls, m, voxel=.05, smooth=8):
    """Gabungkan beberapa bola menjadi satu badan mulus. balls: (pusat, radius[, putaran])."""
    def build(bm):
        for b in balls:
            c, r, rot = (*b, (0, 0, 0))[:3]
            r = (r,) * 3 if isinstance(r, (int, float)) else r
            mx = Matrix.Translation(c) @ Euler([math.radians(a) for a in rot]).to_matrix().to_4x4() @ Matrix.Diagonal((*r, 1))
            bmesh.ops.create_uvsphere(bm, u_segments=28, v_segments=18, radius=1, matrix=mx)
    o = _add(_mesh(build), m)
    rm = o.modifiers.new("r", "REMESH"); rm.mode = "VOXEL"; rm.voxel_size = voxel; rm.use_smooth_shade = True
    sm = o.modifiers.new("s", "SMOOTH"); sm.factor = .6; sm.iterations = smooth
    return o


def box(loc, size, m, bevel=.08, rot=(0, 0, 0)):
    me = _mesh(lambda bm: bmesh.ops.create_cube(bm, size=1, matrix=Matrix.Diagonal((*size, 1))))
    o = _add(me, m, loc, rot)
    b = o.modifiers.new("b", "BEVEL"); b.width = bevel; b.segments = 5; b.limit_method = "NONE"
    return o


def cone(loc, r1, r2, h, m, rot=(0, 0, 0), bevel=.05, seg=48, scale=(1, 1, 1)):
    """Tabung atau kerucut tumpul; loc adalah titik tengah alasnya."""
    me = _mesh(lambda bm: bmesh.ops.create_cone(bm, cap_ends=True, segments=seg, radius1=r1, radius2=max(r2, .001), depth=h, matrix=Matrix.Translation((0, 0, h / 2))))
    o = _add(me, m, loc, rot, scale)
    if bevel:
        b = o.modifiers.new("b", "BEVEL"); b.width = bevel; b.segments = 5; b.limit_method = "ANGLE"; b.angle_limit = math.radians(40)
    return o


def torus(loc, R, r, m, rot=(0, 0, 0), scale=(1, 1, 1)):
    n, k = 64, 20
    vs = [((R + r * math.cos(b)) * math.cos(a), (R + r * math.cos(b)) * math.sin(a), r * math.sin(b)) for a in [2 * math.pi * i / n for i in range(n)] for b in [2 * math.pi * j / k for j in range(k)]]
    fs = [(i * k + j, ((i + 1) % n) * k + j, ((i + 1) % n) * k + (j + 1) % k, i * k + (j + 1) % k) for i in range(n) for j in range(k)]
    me = bpy.data.meshes.new("t"); me.from_pydata(vs, [], fs)
    return _add(me, m, loc, rot, scale)


def tube(pts, r, m, closed=False, flat=1):
    """Pipa mulus lewat titik-titik; r angka atau satu radius per titik."""
    cu = bpy.data.curves.new("c", "CURVE"); cu.dimensions = "3D"; cu.bevel_depth = 1; cu.bevel_resolution = 8; cu.use_fill_caps = True; cu.resolution_u = 16
    sp = cu.splines.new("BEZIER"); sp.bezier_points.add(len(pts) - 1); sp.use_cyclic_u = closed
    rs = r if isinstance(r, (list, tuple)) else [r] * len(pts)
    for p, c, q in zip(sp.bezier_points, pts, rs):
        p.co = c; p.radius = q; p.handle_left_type = p.handle_right_type = "AUTO"
    o = _add(cu, m, smooth=False)
    if not closed:
        ball(pts[0], rs[0], m, seg=20); ball(pts[-1], rs[-1], m, seg=20)
    return o


def path2d(d):
    """Baca path SVG sederhana (M L H V C Q Z mutlak) menjadi poligon rapat."""
    import re
    tk = re.findall(r"[MLHVCQZ]|-?\d*\.?\d+", d)
    out, cur, i, cmd = [], (0, 0), 0, ""
    def num():
        nonlocal i
        v = float(tk[i]); i += 1
        return v
    polys = []
    while i < len(tk):
        if tk[i].isalpha():
            cmd = tk[i]; i += 1
            if cmd == "Z":
                polys.append(out); out = []
                continue
        if cmd in "ML":
            if cmd == "M" and out: polys.append(out); out = []
            cur = (num(), num()); out.append(cur)
        elif cmd == "H": cur = (num(), cur[1]); out.append(cur)
        elif cmd == "V": cur = (cur[0], num()); out.append(cur)
        else:
            k = 3 if cmd == "C" else 2
            P = [cur] + [(num(), num()) for _ in range(k)]
            for s in range(1, 13):
                t = s / 12
                Q = P
                while len(Q) > 1:
                    Q = [((1 - t) * a[0] + t * b[0], (1 - t) * a[1] + t * b[1]) for a, b in zip(Q, Q[1:])]
                out.append(Q[0])
            cur = P[-1]
    if out: polys.append(out)
    return polys


def slab(polys, m, depth=.2, bevel=.06, scale=.01, center=(50, 50), loc=(0, 0, 0), rot=(90, 0, 0), soft=0, inset=True):
    """Lempeng tebal bertepi bulat dari poligon 2D (koordinat SVG, y ke bawah). Poligon kedua dst. jadi lubang."""
    cu = bpy.data.curves.new("s", "CURVE"); cu.dimensions = "2D"; cu.fill_mode = "BOTH"
    cu.extrude = max(depth / 2 - bevel, .001); cu.bevel_depth = bevel; cu.bevel_resolution = 6; cu.offset = -bevel if inset else 0
    if isinstance(polys, str): polys = path2d(polys)
    for pl in polys:
        clean = [p for k, p in enumerate(pl) if math.dist(p, pl[k - 1]) > 1e-3]
        sp = cu.splines.new("POLY"); sp.points.add(len(clean) - 1); sp.use_cyclic_u = True
        for q, (x, y) in zip(sp.points, clean):
            q.co = ((x - center[0]) * scale, (center[1] - y) * scale, 0, 1)
    o = _add(cu, m, loc, rot, smooth=False)
    if soft:  # dilebur ulang supaya ujung lancip pun mulus
        dg = bpy.context.evaluated_depsgraph_get(); dg.update()
        me = bpy.data.meshes.new_from_object(o.evaluated_get(dg)); bpy.data.objects.remove(o)
        o = _add(me, None, loc, rot)
        rm = o.modifiers.new("r", "REMESH"); rm.mode = "VOXEL"; rm.voxel_size = soft; rm.use_smooth_shade = True
        sm = o.modifiers.new("s", "SMOOTH"); sm.factor = .6; sm.iterations = 10
    return o


def ground(m, size=30, z=lambda x, y: 0, n=120, loc=(0, 0, 0), ylim=None):
    y0, y1 = ylim or (-size / 2, size / 2)
    vs, fs = [], []
    for j in range(n + 1):
        for i in range(n + 1):
            x, y = (i / n - .5) * size, y0 + (y1 - y0) * j / n
            vs.append((x, y, z(x, y)))
    for j in range(n):
        for i in range(n):
            a = j * (n + 1) + i
            fs.append((a, a + 1, a + n + 2, a + n + 1))
    me = bpy.data.meshes.new("gr"); me.from_pydata(vs, [], fs)
    return _add(me, m, loc)


# ---------- Kamera, cahaya, render ----------
def camera(loc, look, lens=60, ortho=None, shift=(0, 0)):
    cam = bpy.data.cameras.new("cam"); o = bpy.data.objects.new("cam", cam)
    bpy.context.collection.objects.link(o)
    o.location = loc
    o.rotation_euler = (Vector(look) - Vector(loc)).to_track_quat("-Z", "Y").to_euler()
    cam.lens = lens; cam.shift_x, cam.shift_y = shift
    if ortho: cam.type = "ORTHO"; cam.ortho_scale = ortho
    bpy.context.scene.camera = o
    return o


def area(loc, look, size, power, color="#ffffff"):
    l = bpy.data.lights.new("a", "AREA"); l.shape = "DISK"; l.size = size; l.energy = power; l.color = lin(color)[:3]
    o = bpy.data.objects.new("a", l); bpy.context.collection.objects.link(o)
    o.location = loc; o.rotation_euler = (Vector(look) - Vector(loc)).to_track_quat("-Z", "Y").to_euler()


def sunlight(rot, power, angle=12, color="#fff1d6"):
    l = bpy.data.lights.new("s", "SUN"); l.energy = power; l.angle = math.radians(angle); l.color = lin(color)[:3]
    o = bpy.data.objects.new("s", l); bpy.context.collection.objects.link(o); o.rotation_euler = [math.radians(a) for a in rot]


def world(light="#dcecff", power=.8, sky=None):
    """sky: (warna_atas, warna_bawah) hanya terlihat kamera; cahaya sekitar tetap netral."""
    w = bpy.data.worlds.new("w"); bpy.context.scene.world = w; w.use_nodes = True
    nt = w.node_tree; N, L = nt.nodes, nt.links; N.clear()
    out = N.new("ShaderNodeOutputWorld")
    amb = N.new("ShaderNodeBackground"); amb.inputs[0].default_value = lin(light); amb.inputs[1].default_value = power
    if not sky:
        L.new(amb.outputs[0], out.inputs[0]); return
    tc = N.new("ShaderNodeTexCoord"); sep = N.new("ShaderNodeSeparateXYZ"); L.new(tc.outputs["Window"], sep.inputs[0])
    r = N.new("ShaderNodeValToRGB"); L.new(sep.outputs[1], r.inputs[0])
    r.color_ramp.elements[0].color = lin(sky[1]); r.color_ramp.elements[0].position = .3
    r.color_ramp.elements[1].color = lin(sky[0]); r.color_ramp.elements[1].position = 1
    bg = N.new("ShaderNodeBackground"); L.new(r.outputs[0], bg.inputs[0])
    lp = N.new("ShaderNodeLightPath"); mx = N.new("ShaderNodeMixShader")
    L.new(lp.outputs["Is Camera Ray"], mx.inputs[0]); L.new(amb.outputs[0], mx.inputs[1]); L.new(bg.outputs[0], mx.inputs[2])
    L.new(mx.outputs[0], out.inputs[0])


def studio():
    """Lampu lembut untuk benda berlatar transparan."""
    world("#eaf2ff", .75)
    area((-4, -6, 7), (0, 0, 0), 5, 520, "#fff3e0")
    area((6, -4, 2), (0, 0, 0), 5, 150, "#dfeaff")
    area((2, 6, 6), (0, 0, 0), 4, 420, "#ffe9f3")


def render(name, w, h, samples=48, transparent=True):
    s = bpy.context.scene
    s.render.engine = "CYCLES"; c = s.cycles
    c.device = "CPU"; c.samples = samples; c.use_adaptive_sampling = True; c.adaptive_threshold = .03
    c.use_denoising = True; c.denoiser = "OPENIMAGEDENOISE"
    c.max_bounces = 6; c.diffuse_bounces = 3; c.glossy_bounces = 2; c.transparent_max_bounces = 8
    c.caustics_reflective = c.caustics_refractive = False
    s.render.film_transparent = transparent
    s.render.resolution_x, s.render.resolution_y, s.render.resolution_percentage = w, h, 100
    s.view_settings.view_transform = "Standard"
    s.render.image_settings.file_format = "PNG"; s.render.image_settings.color_mode = "RGBA" if transparent else "RGB"
    p = os.path.join(OUT, name + ".png")
    os.makedirs(os.path.dirname(p), exist_ok=True)
    s.render.filepath = p
    bpy.ops.render.render(write_still=True)
    return p

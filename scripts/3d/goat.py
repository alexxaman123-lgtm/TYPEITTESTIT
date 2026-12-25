# The GOAT himself: an ibex bust, sculpted as one mathematical shape and cut into a light mesh.
#
#   blender -b -P scripts/3d/goat.py -- out_dir
#   node scripts/3d/goat.mjs out_dir
#
# Centimetres. x to his left, y up, z out of his nose. Only one half is computed, he is symmetrical.
import sys, time
import numpy as np
import bpy
try: import pyopenvdb as vdb
except ImportError: import openvdb as vdb

out = sys.argv[sys.argv.index("--") + 1]; t0 = time.time(); STEP = float(sys.argv[sys.argv.index("--") + 2]) if len(sys.argv) > sys.argv.index("--") + 2 else 0.2
lo, hi = np.array([-STEP * 2, -33.0, -37.0]), np.array([19.5, 27.0, 20.5]); n = np.ceil((hi - lo) / STEP).astype(int)
ax = [(lo[i] + np.arange(n[i]) * STEP).astype(np.float32) for i in range(3)]; X, Y, Z = np.meshgrid(*ax, indexing="ij", sparse=True)
F = np.full(tuple(n), 9.0, np.float32)

def smin(a, b, k): h = np.maximum(k - np.abs(a - b), 0) / k; return np.minimum(a, b) - h * h * k * 0.25
def smax(a, b, k): return -smin(-a, -b, k)
def box(*pts, pad):
    """Slices of the grid around some points, so small parts are computed on small blocks."""
    p = np.array(pts, float); return tuple(slice(max(0, int((p[:, i].min() - pad - lo[i]) / STEP)), min(n[i], int((p[:, i].max() + pad - lo[i]) / STEP) + 2)) for i in range(3))
def at(s): return X[s[0], :, :], Y[:, s[1], :], Z[:, :, s[2]]
def ellipsoid(s, c, r, turn=None):
    x, y, z = at(s); x, y, z = x - c[0], y - c[1], z - c[2]
    if turn is not None: x, y, z = (turn[i][0] * x + turn[i][1] * y + turn[i][2] * z for i in range(3))
    k0 = np.sqrt((x / r[0]) ** 2 + (y / r[1]) ** 2 + (z / r[2]) ** 2); k1 = np.sqrt((x / r[0] ** 2) ** 2 + (y / r[1] ** 2) ** 2 + (z / r[2] ** 2) ** 2) + 1e-6; return k0 * (k0 - 1) / k1
def cone(s, a, b, r1, r2):
    """Two spheres and everything stretched between them."""
    x, y, z = at(s); a, b = np.array(a, float), np.array(b, float); ba = b - a; l2 = ba @ ba; rr = r1 - r2; a2 = l2 - rr * rr; il2 = 1 / l2
    px, py, pz = x - a[0], y - a[1], z - a[2]; yy = px * ba[0] + py * ba[1] + pz * ba[2]; zz = yy - l2; qx, qy, qz = px * l2 - ba[0] * yy, py * l2 - ba[1] * yy, pz * l2 - ba[2] * yy; x2 = qx * qx + qy * qy + qz * qz; y2, z2 = yy * yy * l2, zz * zz * l2; k = np.sign(rr) * rr * rr * x2
    d = (np.sqrt(np.maximum(x2 * a2 * il2, 0)) + yy * rr) * il2 - r1; d = np.where(np.sign(yy) * a2 * y2 < k, np.sqrt(x2 + y2) * il2 - r1, d); return np.where(np.sign(zz) * a2 * z2 > k, np.sqrt(x2 + z2) * il2 - r2, d).astype(np.float32)
def put(pts, pad, shape, k): s = box(*pts, pad=pad); F[s] = smin(F[s], shape(s), k)
def cut(pts, pad, shape, k): s = box(*pts, pad=pad); F[s] = smax(F[s], -shape(s), k)
def chain(points, radii, k, pad=3.0, carve=False):
    for (a, b), (ra, rb) in zip(zip(points, points[1:]), zip(radii, radii[1:])): (cut if carve else put)([a, b], max(ra, rb) + pad, lambda s: cone(s, a, b, ra, rb), k)
def curve(points, count):
    """A smooth line through a few points."""
    p = np.array(points, float); m = len(p); r = []
    for u in np.linspace(0, m - 1, count):
        i = min(int(u), m - 2); t = u - i; q = [p[max(0, min(m - 1, j))] for j in (i - 1, i, i + 1, i + 2)]; r.append(0.5 * (2 * q[1] + (q[2] - q[0]) * t + (2 * q[0] - 5 * q[1] + 4 * q[2] - q[3]) * t * t + (3 * q[1] - q[0] - 3 * q[2] + q[3]) * t ** 3))
    return np.array(r)

# --- skull and neck -------------------------------------------------------------
put([(0, 0, 0)], 11, lambda s: ellipsoid(s, (0, 0.2, -0.6), (5.5, 5.9, 7.0)), 1)
chain([(0, -3.0, -4.5), (0, -13.0, -8.6), (0, -36.0, -13.5)], [5.6, 6.7, 10.2], 4.0, 5)
chain([(0, -6.5, -1.5), (0, -20, -3.5), (0, -36, -5.5)], [3.4, 4.3, 6.0], 4.5, 5)
# --- face: long, narrow, slightly arched ------------------------------------------
chain([(0, 0.4, 2.6), (0, -4.6, 8.0), (0, -9.6, 12.6)], [5.0, 4.15, 3.25], 3.2, 4)
put([(0, -11.0, 14.2)], 8, lambda s: ellipsoid(s, (0, -11.0, 14.1), (3.25, 2.75, 3.0)), 2.2)
chain([(0, -5.0, 1.0), (0, -10.6, 7.0), (0, -13.4, 11.4)], [3.9, 2.9, 1.95], 2.0, 4)
put([(0, -14.0, 12.2)], 6, lambda s: ellipsoid(s, (0, -13.9, 12.0), (1.9, 1.7, 2.1)), 1.2)
put([(2.9, -4.4, 1.8)], 9, lambda s: ellipsoid(s, (2.7, -4.6, 1.6), (2.7, 4.3, 4.5)), 2.6)
chain([(3.0, 1.7, 4.2), (4.0, -3.2, 7.4), (2.5, -8.0, 11.2)], [1.9, 1.35, 1.0], 1.9, 3)
# The hollow below the cheekbone and the flat of the cheek give the metal something to reflect.
cut([(5.4, -5.8, 7.2)], 7, lambda s: ellipsoid(s, (6.3, -6.2, 7.6), (2.3, 3.3, 3.9)), 2.2)
# A soft ridge down the middle of the face, and tufts between the horns.
chain([(0, 3.4, 5.6), (0, -2.0, 9.3), (0, -8.2, 14.3)], [1.1, 1.0, 0.8], 2.6, 4)
for x0, dx in ((0.0, 0.0), (0.9, 0.7)): chain(curve([(x0, 6.4, 2.6), (x0 + dx * 0.5, 6.9, 4.8), (x0 + dx, 4.9, 6.9), (x0 + dx * 1.2, 3.0, 7.4)], 8), np.linspace(1.25, 0.2, 8), 0.7, 2.5)
# --- eyes -------------------------------------------------------------------------
put([(4.6, 1.7, 5.1)], 6, lambda s: ellipsoid(s, (4.4, 1.75, 4.9), (2.0, 1.35, 2.8)), 1.1)
cut([(5.9, -0.7, 5.9)], 5, lambda s: ellipsoid(s, (5.75, -0.75, 5.9), (1.55, 1.45, 2.15)), 0.7)
eye = np.array((4.5, -0.75, 5.5)); s = box(eye, pad=4); F[s] = np.minimum(F[s], ellipsoid(s, eye, (1.86, 1.8, 1.95)))
lid = [(5.3, -1.1, 7.75), (6.15, 0.3, 6.95), (6.55, 0.86, 5.5), (6.2, 0.4, 3.95), (5.45, -0.9, 2.95)]; chain(curve(lid, 12), np.interp(np.linspace(0, 1, 12), [0, 0.5, 1], [0.26, 0.5, 0.26]), 0.4, 1.6)
low = [(5.3, -1.1, 7.75), (6.0, -1.95, 6.85), (6.2, -2.26, 5.5), (5.95, -1.95, 4.1), (5.45, -0.9, 2.95)]; chain(curve(low, 12), np.interp(np.linspace(0, 1, 12), [0, 0.5, 1], [0.24, 0.36, 0.24]), 0.35, 1.4)
chain([(6.18, -0.72, 6.55), (6.42, -0.7, 5.5), (6.2, -0.7, 4.5)], [0.24, 0.27, 0.24], 0.12, 1.2, carve=True)
# --- nose and mouth ---------------------------------------------------------------
chain(curve([(0.75, -10.6, 17.05), (1.55, -10.1, 16.5), (2.3, -10.3, 15.5), (2.25, -11.1, 15.2)], 9), np.interp(np.linspace(0, 1, 9), [0, 0.5, 1], [0.3, 0.55, 0.2]), 0.45, 1.6, carve=True)
chain([(0, -9.0, 16.9), (0, -11.2, 17.35), (0, -12.7, 16.9)], [0.12, 0.26, 0.2], 0.4, 1.4, carve=True)
chain(curve([(-0.3, -12.75, 16.6), (1.4, -12.7, 15.7), (2.5, -12.0, 13.6), (3.1, -10.6, 11.0), (3.3, -9.3, 9.0)], 14), np.interp(np.linspace(0, 1, 14), [0, 0.7, 1], [0.24, 0.24, 0.08]), 0.35, 1.4, carve=True)
# --- ears: cupped leaves, held out and a little back ------------------------------------
def basis(d, up): d = np.array(d, float); d /= np.linalg.norm(d); w = np.cross(d, up); w /= np.linalg.norm(w); return np.array([d, np.cross(w, d), w])
B = basis((0.93, -0.1, -0.36), (0, 1, 0.25)); root = np.array((4.4, 2.5, -2.0)); mid = root + B[0] * 6.4
s = box(root, root + B[0] * 13, pad=4); ear = ellipsoid(s, mid, (6.6, 2.45, 1.25), B); cup = ellipsoid(s, mid + B[0] * 0.7 - B[2] * 1.0, (5.5, 1.7, 1.15), B); ear = smax(ear, -cup, 0.5); F[s] = smin(F[s], ear, 1.3)
s = box(root, root + B[0] * 13, pad=4); cup2 = ellipsoid(s, mid + B[0] * 0.7 + B[2] * 1.0, (5.5, 1.7, 1.15), B)
# --- horns: a great arc with the knots an ibex grows, one for each good year ----------------
N = 150; u = np.linspace(0, 1, N); phi = u * 3.42; R = 15.6 * (1 - 0.17 * u)
H = np.stack([2.35 + 10.4 * u ** 1.12 + 1.0 * np.sin(u * 3.1), 4.4 + R * np.sin(phi) + 2.2 * u, 1.9 - 15.6 + R * np.cos(phi)], 1); thick = 2.55 * (1 - u) ** 0.72 + 0.16
knots = 15; ring = np.abs(np.sin(np.pi * knots * u ** 0.86)) ** 2.4; T = np.gradient(H, axis=0); T /= np.linalg.norm(T, axis=1)[:, None]
hx = np.full(F.shape, 9.0, np.float32)
for i in range(N - 1):
    # The knots stand out on the front of the horn and fade towards its back and its tip.
    a, b = H[i], H[i + 1]; s = box(a, b, pad=4.2); x, y, z = at(s); ba = b - a; h = np.clip(((x - a[0]) * ba[0] + (y - a[1]) * ba[1] + (z - a[2]) * ba[2]) / (ba @ ba), 0, 1); dx, dy, dz = x - a[0] - ba[0] * h, y - a[1] - ba[1] * h, z - a[2] - ba[2] * h; d = np.sqrt(dx * dx + dy * dy + dz * dz)
    out_dir = np.cross(T[i], (1, 0, 0)); out_dir /= np.linalg.norm(out_dir); face = np.clip((dx * out_dir[0] + dy * out_dir[1] + dz * out_dir[2]) / (d + 1e-3) * -1, -1, 1); r = thick[i] + (thick[i + 1] - thick[i]) * h; bump = (ring[i] + (ring[i + 1] - ring[i]) * h) * 0.3 * r * (1 - 0.75 * u[i] ** 1.5)
    hx[s] = np.minimum(hx[s], (d - r - bump * (0.35 + 0.65 * np.clip(face * 0.5 + 0.62, 0, 1))).astype(np.float32))
F[:] = smin(F, hx, 0.75)
# --- beard: locks that run together like something poured ---------------------------------------
for x0, z0, L, r0, bend, sway in [(0, 11.2, 13.4, 1.7, 0.6, 0), (0.95, 10.4, 10.4, 1.3, 0.5, 0.15), (0.7, 8.6, 11.0, 1.35, -0.5, 0.1)]:
    k = np.linspace(0, 1, 9); chain(np.stack([x0 + sway * k ** 1.6 + 0.35 * np.sin(k * 5 + z0) * (x0 > 0), -14.2 + (z0 < 9.5) * 1.2 - L * k, z0 - 1.6 * k + bend * np.sin(k * 3.0)], 1), r0 * (1 - k) ** 0.72 + 0.1, 1.1, 2.5)
# --- a mane of long grooves flowing down the neck --------------------------------------------------
s = box((0, -36, -26), (12, 2, 6), pad=1); x, y, z = at(s); a = np.arctan2(x, z + 7.5 - y * 0.12); fade = np.clip((-y - 7.5) / 8, 0, 1) * np.clip(0.55 + a * 0.6, 0, 1); F[s] -= (0.36 * np.sin(a * 17 + np.sin(y * 0.22) * 1.7 + y * 0.06) * fade * np.exp(-np.abs(F[s]) * 0.8)).astype(np.float32)
s = box((0, 4, -8), (3, 9, 6), pad=1)

# --- cut out the surface -----------------------------------------------------------------------------
k = int(round(-lo[0] / STEP)); full = np.concatenate([F[:k:-1], F[k:]], 0); origin = np.array([-(F.shape[0] - 1 - k) * STEP, lo[1], lo[2]])
grid = vdb.FloatGrid(9.0); grid.copyFromArray(full.astype(float)); pts, tris, quads = (list(grid.convertToPolygons(0.0, 0.0)) + [None])[:3]
if quads is None: tris, quads = np.zeros((0, 3), int), tris
pts = pts * STEP + origin; print("sculpted", len(pts), "points", round(time.time() - t0, 1), "s")
mesh = bpy.data.meshes.new("goat"); mesh.from_pydata(pts.tolist(), [], [list(map(int, q)) for q in quads] + [list(map(int, q)) for q in tris]); ob = bpy.data.objects.new("goat", mesh); bpy.context.scene.collection.objects.link(ob); bpy.context.view_layer.objects.active = ob
import bmesh
bm = bmesh.new(); bm.from_mesh(mesh); seen, best = set(), []
for v in bm.verts:   # keep the largest piece only
    if v in seen: continue
    part, todo = [], [v]; seen.add(v)
    while todo:
        w = todo.pop(); part.append(w)
        for e in w.link_edges:
            o = e.other_vert(w)
            if o not in seen: seen.add(o); todo.append(o)
    if len(part) > len(best): best = part
keep = set(best); bmesh.ops.delete(bm, geom=[v for v in bm.verts if v not in keep], context="VERTS"); bm.to_mesh(mesh); bm.free()
TARGET = 21000; d = ob.modifiers.new("d", "DECIMATE"); d.ratio = min(1, TARGET / (len(mesh.polygons) * 2)); d.use_collapse_triangulate = True; d.use_symmetry = True; d.symmetry_axis = "X"
low = ob.evaluated_get(bpy.context.evaluated_depsgraph_get()).to_mesh(); V = np.empty(len(low.vertices) * 3); low.vertices.foreach_get("co", V); V = V.reshape(-1, 3); low.calc_loop_triangles(); I = np.empty(len(low.loop_triangles) * 3, int); low.loop_triangles.foreach_get("vertices", I)
# Normals and shading come from the original shape, so the light mesh still reflects like the fine one.
def field(p):
    q = (p - origin) / STEP; i = np.clip(np.floor(q).astype(int), 0, np.array(full.shape) - 2); f = np.clip(q - i, 0, 1); r = 0
    for c in range(8): o = np.array([(c >> 2) & 1, (c >> 1) & 1, c & 1]); j = i + o; r = r + full[j[:, 0], j[:, 1], j[:, 2]] * np.prod(np.where(o, f, 1 - f), 1)
    return r
e = STEP * 1.1; G = np.stack([field(V + np.eye(3)[a] * e) - field(V - np.eye(3)[a] * e) for a in range(3)], 1); G /= np.linalg.norm(G, axis=1)[:, None] + 1e-9
shade = np.ones(len(V))
for h, w in ((0.35, 0.55), (0.8, 0.4), (1.7, 0.26), (3.4, 0.14), (6.0, 0.07)): shade -= np.clip(h - field(V + G * h), 0, h) * w / h * 1.15
np.savez(out + "/goat.npz", v=V.astype(np.float32), n=G.astype(np.float32), s=np.clip(shade, 0, 1).astype(np.float32), i=I.astype(np.int32)); V.astype(np.float32).tofile(out + "/v.bin"); G.astype(np.float32).tofile(out + "/n.bin"); np.clip(shade, 0, 1).astype(np.float32).tofile(out + "/s.bin"); I.astype(np.int32).tofile(out + "/i.bin")
print("goat", len(V), "points", len(I) // 3, "triangles", round(time.time() - t0, 1), "s")

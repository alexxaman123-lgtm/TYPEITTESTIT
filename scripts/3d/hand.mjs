// Turns the rigged hand of the WebXR input profiles (MIT, see public/3d/LICENSE.txt) into the small file the site loads.
//
//   node scripts/3d/hand.mjs path/to/right.glb
//
// Welds the seams, rounds the surface with one step of Loop subdivision, and packs everything as integers.
// The left hand is the same mesh in a mirror. Axes afterwards: x to the right, y up, z towards you, in metres.
import { readFileSync, writeFileSync } from "node:fs";
import { pack } from "./pack.mjs";

const file = readFileSync(process.argv[2]), size = file.readUInt32LE(12), gltf = JSON.parse(file.subarray(20, 20 + size)), bin = file.subarray(28 + size);
const read = (i) => { const a = gltf.accessors[i], v = gltf.bufferViews[a.bufferView], T = { 5126: Float32Array, 5123: Uint16Array, 5121: Uint8Array }[a.componentType], n = a.count * { SCALAR: 1, VEC2: 2, VEC3: 3, VEC4: 4, MAT4: 16 }[a.type], at = bin.byteOffset + (v.byteOffset ?? 0) + (a.byteOffset ?? 0); return new T(bin.buffer.slice(at, at + n * T.BYTES_PER_ELEMENT)); };
const prim = gltf.meshes[0].primitives[0], P = read(prim.attributes.POSITION), J = read(prim.attributes.JOINTS_0), W = read(prim.attributes.WEIGHTS_0), I = read(prim.indices), joints = gltf.skins[0].joints.length;

// 1. Weld. Every vertex becomes a position and a full row of joint weights.
const seen = new Map(), verts = [], map = [];
for (let i = 0; i < P.length / 3; i++) {
  const key = [0, 1, 2].map((k) => Math.round(P[i * 3 + k] * 1e6)).join(); let v = seen.get(key);
  if (v === undefined) { v = verts.length; seen.set(key, v); const w = new Float64Array(joints); for (let k = 0; k < 4; k++) w[J[i * 4 + k]] += W[i * 4 + k]; verts.push({ p: [P[i * 3 + 2], P[i * 3], P[i * 3 + 1]], w }); }
  map.push(v);
}
let tris = []; for (let i = 0; i < I.length; i += 3) { const t = [map[I[i]], map[I[i + 1]], map[I[i + 2]]]; if (new Set(t).size === 3) tris.push(t); }

// 2. One step of Loop subdivision, weights included, so the skin follows the joints exactly as before.
const blend = (parts) => { const p = [0, 0, 0], w = new Float64Array(joints); for (const [v, k] of parts) { for (let i = 0; i < 3; i++) p[i] += verts[v].p[i] * k; for (let i = 0; i < joints; i++) w[i] += verts[v].w[i] * k; } return { p, w }; };
const edges = new Map(), id = (a, b) => (a < b ? `${a},${b}` : `${b},${a}`);
for (const t of tris) for (let k = 0; k < 3; k++) { const a = t[k], b = t[(k + 1) % 3], e = edges.get(id(a, b)) ?? { a, b, far: [] }; e.far.push(t[(k + 2) % 3]); edges.set(id(a, b), e); }
const near = verts.map(() => new Set()), rim = verts.map(() => []); for (const e of edges.values()) { near[e.a].add(e.b); near[e.b].add(e.a); if (e.far.length === 1) { rim[e.a].push(e.b); rim[e.b].push(e.a); } }
const next = verts.map((_, i) => { if (rim[i].length) return blend([[i, 0.75], [rim[i][0], 0.125], [rim[i][1] ?? rim[i][0], 0.125]]); const n = near[i].size, k = (0.625 - (0.375 + Math.cos((2 * Math.PI) / n) / 4) ** 2) / n; return blend([[i, 1 - n * k], ...[...near[i]].map((v) => [v, k])]); });
for (const e of edges.values()) { e.id = next.length; next.push(e.far.length === 2 ? blend([[e.a, 0.375], [e.b, 0.375], [e.far[0], 0.125], [e.far[1], 0.125]]) : blend([[e.a, 0.5], [e.b, 0.5]])); }
const mid = (a, b) => edges.get(id(a, b)).id; tris = tris.flatMap(([a, b, c]) => { const x = mid(a, b), y = mid(b, c), z = mid(c, a); return [[a, x, z], [x, b, y], [z, y, c], [x, y, z]]; });

// 3. Normals, then integers.
const N = next.map(() => [0, 0, 0]); for (const [a, b, c] of tris) { const [p, q, r] = [a, b, c].map((v) => next[v].p), u = q.map((v, i) => v - p[i]), v = r.map((x, i) => x - p[i]), n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]]; for (const k of [a, b, c]) for (let i = 0; i < 3; i++) N[k][i] += n[i]; }
const skin = next.map((v) => { const top = [...v.w].map((w, j) => [w, j]).sort((p, q) => q[0] - p[0]).slice(0, 4), sum = top.reduce((s, t) => s + t[0], 0), w = top.map((t) => Math.round((t[0] / sum) * 255)); w[0] += 255 - w.reduce((s, t) => s + t, 0); return { j: top.map((t, k) => (w[k] ? t[1] : 0)), w }; });
const packed = pack({ position: next.map((v) => v.p), normal: N, joints: skin.map((k) => k.j), weights: skin.map((k) => k.w) }, tris, 0.15); writeFileSync("public/3d/hand.mesh", packed);
// 4. Where the joints are, for src/chrome/hands.ts.
const ibm = read(gltf.skins[0].inverseBindMatrices), at = gltf.skins[0].joints.map((node, k) => { const m = ibm.subarray(k * 16, k * 16 + 16), p = [0, 1, 2].map((c) => -(m[c * 4] * m[12] + m[c * 4 + 1] * m[13] + m[c * 4 + 2] * m[14])); return [gltf.nodes[node].name, [p[2], p[0], p[1]].map((v) => Math.round(v * 1e4) / 1e4)]; });
console.log(`${next.length} vertices, ${tris.length} triangles, ${Math.round(packed.length / 1024)} KB`); console.log(JSON.stringify(at.map((j) => j[1]))); console.log(at.map((j, i) => i + " " + j[0]).join(", "));

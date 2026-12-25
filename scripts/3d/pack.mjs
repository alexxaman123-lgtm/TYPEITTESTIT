// The site's own mesh format: everything as small integers, stored as differences so gzip can squeeze it.
// Read back by src/chrome/mesh.ts.
import { gzipSync } from "node:zlib";

/**
 * @param {{ position: number[][], normal: number[][], joints?: number[][], weights?: number[][], shade?: number[] }} v
 * @param {number[][]} tris
 * @param {number} reach  largest coordinate, for the integer scale
 */
export function pack(v, tris, reach) {
  // Triangles that share corners go next to each other, then vertices are numbered in order of use.
  const users = v.position.map(() => []); tris.forEach((t, i) => t.forEach((p) => users[p].push(i)));
  const done = new Uint8Array(tris.length), order = [], recent = []; let scan = 0;
  while (order.length < tris.length) {
    let best = -1, score = -1;
    for (const p of recent.slice(-24)) for (const t of users[p]) if (!done[t]) { const s = tris[t].filter((q) => recent.slice(-24).includes(q)).length; if (s > score) { score = s; best = t; } }
    if (best < 0) { while (done[scan]) scan++; best = scan; }
    done[best] = 1; order.push(tris[best]); for (const p of tris[best]) { const at = recent.indexOf(p); if (at >= 0) recent.splice(at, 1); recent.push(p); } if (recent.length > 64) recent.splice(0, 32);
  }
  const name = new Map(), list = []; const idx = order.flat().map((p) => { let n = name.get(p); if (n === undefined) { n = list.length; name.set(p, n); list.push(p); } return n; });

  const planes = [], byte = (values) => { let last = 0; planes.push(Buffer.from(values.map((x) => { const d = (x - last) & 255; last = x; return d; }))); };
  const short = (values) => { let last = 0; const z = values.map((x) => { const d = ((x - last) << 16) >> 16; last = x; return ((d << 1) ^ (d >> 31)) & 0xffff; }); planes.push(Buffer.from(z.map((x) => x & 255)), Buffer.from(z.map((x) => x >> 8))); };
  for (let c = 0; c < 3; c++) short(list.map((p) => Math.round((v.position[p][c] / reach) * 32767)));
  const oct = list.map((p) => { const n = v.normal[p], l = Math.abs(n[0]) + Math.abs(n[1]) + Math.abs(n[2]) || 1; let x = n[0] / l, y = n[1] / l; if (n[2] < 0) [x, y] = [(1 - Math.abs(y)) * (x < 0 ? -1 : 1), (1 - Math.abs(x)) * (y < 0 ? -1 : 1)]; return [Math.round(x * 127), Math.round(y * 127)]; });
  byte(oct.map((n) => n[0])); byte(oct.map((n) => n[1]));
  if (v.joints) { for (let c = 0; c < 4; c++) byte(list.map((p) => v.joints[p][c])); for (let c = 0; c < 4; c++) byte(list.map((p) => v.weights[p][c])); }
  if (v.shade) byte(list.map((p) => v.shade[p]));
  let high = 0; const far = idx.map((n) => { const d = high - n; if (n === high) high++; return d; }); planes.push(Buffer.from(far.map((x) => x & 255)), Buffer.from(far.map((x) => x >> 8)));
  const head = Buffer.alloc(16); head.writeUInt32LE(list.length, 0); head.writeUInt32LE(idx.length, 4); head.writeUInt32LE((v.joints ? 1 : 0) | (v.shade ? 2 : 0), 8); head.writeFloatLE(reach, 12);
  return gzipSync(Buffer.concat([head, ...planes]), { level: 9 });
}

// Packs what goat.py sculpted into public/3d/goat.mesh.   node scripts/3d/goat.mjs out_dir
import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { pack } from "./pack.mjs";

const dir = process.argv[2], floats = (f) => { const b = readFileSync(join(dir, f)); return new Float32Array(b.buffer.slice(b.byteOffset, b.byteOffset + b.length)); }, b = readFileSync(join(dir, "i.bin")), index = new Int32Array(b.buffer.slice(b.byteOffset, b.byteOffset + b.length));
const rows = (a) => Array.from({ length: a.length / 3 }, (_, i) => [a[i * 3], a[i * 3 + 1], a[i * 3 + 2]]), tris = Array.from({ length: index.length / 3 }, (_, i) => [index[i * 3], index[i * 3 + 1], index[i * 3 + 2]]), position = rows(floats("v.bin"));
const packed = pack({ position, normal: rows(floats("n.bin")), shade: [...floats("s.bin")].map((v) => Math.round(v * 255)) }, tris, 40); writeFileSync("public/3d/goat.mesh", packed);
console.log(`${position.length} vertices, ${tris.length} triangles, ${Math.round(packed.length / 1024)} KB`);

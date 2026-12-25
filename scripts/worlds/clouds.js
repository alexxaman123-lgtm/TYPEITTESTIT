/* global setTimeout */
/**
 * Makes src/assets/worlds/clouds: ten clouds, computed point by point with light that is
 * scattered inside them, far more carefully than a visitor's computer could do it live.
 * Green is how solid the cloud is, red the light it catches from a sun behind it on the right,
 * blue the same from the left. src/worlds/clouds.ts mixes them for wherever its sun stands.
 *
 * It needs a browser with a graphics chip:  import("/scripts/worlds/clouds.js").then((m) => m.bake(canvas))
 * Save the canvas as png, then:  sharp(png).removeAlpha().avif({ quality: 40, chromaSubsampling: "4:4:4" })
 */
export const SHEET = [2048, 1024];
/** Left, bottom, width, height in the sheet, and what kind of cloud. */
export const CELLS = [
  [0, 512, 512, 512, "tower", 3], [512, 512, 512, 512, "tower", 11], [1024, 512, 512, 512, "tower", 29], [1536, 512, 512, 512, "tower", 47],
  [0, 256, 768, 256, "bank", 5], [768, 256, 768, 256, "bank", 17], [1536, 256, 512, 256, "puff", 23],
  [0, 0, 768, 256, "bank", 31], [768, 0, 768, 256, "veil", 41], [1536, 0, 512, 256, "puff", 53],
];
const COVER = `#version 300 es\nout vec2 uv; void main() { vec2 p = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2)); uv = p; gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0); }`;
const HASH = `
uint mixed(uvec3 v) { v = v * 1664525u + 1013904223u; v.x += v.y * v.z; v.y += v.z * v.x; v.z += v.x * v.y; v ^= v >> 16u; v.x += v.y * v.z; v.y += v.z * v.x; v.z += v.x * v.y; return v.x; }
vec3 rnd(ivec3 c, int n) { ivec3 m = ((c % n) + n) % n; uint h = mixed(uvec3(m) + uint(n) * 7919u); return vec3(uvec3(h, h * 48271u, h * 69621u) >> 8u) / 16777215.0; }
float grad(ivec3 c, vec3 f, int n) { return dot(rnd(c, n) * 2.0 - 1.0, f); }
float perlin(vec3 p, int n) { ivec3 i = ivec3(floor(p)); vec3 f = fract(p), u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0); vec2 e = vec2(1.0, 0.0);
  return 1.25 * mix(mix(mix(grad(i, f, n), grad(i + ivec3(1, 0, 0), f - e.xyy, n), u.x), mix(grad(i + ivec3(0, 1, 0), f - e.yxy, n), grad(i + ivec3(1, 1, 0), f - e.xxy, n), u.x), u.y), mix(mix(grad(i + ivec3(0, 0, 1), f - e.yyx, n), grad(i + ivec3(1, 0, 1), f - e.xyx, n), u.x), mix(grad(i + ivec3(0, 1, 1), f - e.yxx, n), grad(i + ivec3(1), f - e.xxx, n), u.x), u.y), u.z); }
float lumps(vec3 p, int n) { ivec3 i = ivec3(floor(p)); vec3 f = fract(p); float d = 9.0; for (int z = -1; z <= 1; z++) for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) { ivec3 g = ivec3(x, y, z); vec3 r = vec3(g) + rnd(i + g, n) - f; d = min(d, dot(r, r)); } return 1.0 - min(1.0, sqrt(d)); }`;
const NOISE = `#version 300 es\nprecision highp float; precision highp int; ${HASH} in vec2 uv; out vec4 o; uniform float uSlice;
void main() { vec3 p = vec3(uv, uSlice); o = vec4(lumps(p * 5.0, 5), lumps(p * 11.0, 11), lumps(p * 23.0, 23), 0.5 + 0.5 * (perlin(p * 4.0, 4) * 0.55 + perlin(p * 8.0, 8) * 0.28 + perlin(p * 16.0, 16) * 0.14)); }`;
const CLOUD = `#version 300 es\nprecision highp float; precision highp sampler3D; in vec2 uv; out vec4 o; uniform sampler3D uNoise; uniform vec4 uBall[40]; uniform int uBalls; uniform vec4 uShape; /* half width, base, softness, solidity */ uniform vec3 uShift; uniform float uKind;
float meet(float a, float b, float k) { float h = max(k - abs(a - b), 0.0) / k; return min(a, b) - h * h * k * 0.25; }
float body(vec3 p) { float d = 9.0; for (int i = 0; i < uBalls; i++) { vec3 q = p - uBall[i].xyz; q.y *= uKind > 1.5 ? 2.4 : 1.12; d = meet(d, length(q) - uBall[i].w, 0.1); } return max(d, (uShape.y - p.y) * 0.9); }
/* High thin ice clouds: long threads, combed by the wind. */
float thin(vec2 q, float z) { return textureLod(uNoise, vec3(q, z), 0.0).a - 0.5; }
float thread(vec3 p) {
  vec2 q = p.xy * vec2(0.13, 0.5) + uShift.xy; q += vec2(thin(q * 0.9, 0.2), thin(q * 0.9, 0.6)) * vec2(0.95, 0.55); q += vec2(thin(q * 2.7, 0.4), thin(q * 2.7, 0.8)) * vec2(0.24, 0.13);
  float patch_ = smoothstep(-0.06, 0.2, thin(q * vec2(0.8, 0.9) + 0.3, 0.31)), k = 1.0 - smoothstep(0.25, 1.0, length(p.xy * vec2(0.36, 1.2)));
  return k * patch_ * clamp(0.3 + thin(q * vec2(0.9, 3.6), 0.77) * 2.4 + thin(q * vec2(1.7, 9.0), 0.13) * 1.5 + thin(q * vec2(3.0, 21.0), 0.5) * 0.7, 0.0, 1.0);
}
float vapour(vec3 p, bool fine) {
  float d = body(p); if (d > 0.3) return 0.0; vec3 q = p * 0.42 + uShift, w = (vec3(textureLod(uNoise, q * 1.3, 0.0).a, textureLod(uNoise, q * 1.3 + 0.37, 0.0).a, textureLod(uNoise, q * 1.3 + 0.71, 0.0).a) - 0.5) * 0.16;
  vec4 a = textureLod(uNoise, q * 1.0 + w, 0.0); float up = smoothstep(uShape.y - 0.02, uShape.y + 0.34, p.y);
  float swell = (a.r - 0.44) * 0.34 + (a.g - 0.44) * 0.17 + (a.b - 0.44) * 0.085; if (fine) { vec4 b = textureLod(uNoise, q * 3.7 + w * 2.0 + 0.13, 0.0); swell += (b.g - 0.44) * 0.042 + (b.b - 0.44) * 0.024; }
  float torn = (textureLod(uNoise, q * vec3(1.6, 2.6, 1.6) + 0.5, 0.0).a - 0.5) * 0.7; d -= mix(torn * 0.75, swell, uKind > 1.5 ? 0.1 : mix(0.25, 1.0, up)); return clamp(-d / mix(uShape.z * 3.2, uShape.z, up), 0.0, 1.0) * mix(0.55, 1.0, up);
}
float lit(vec3 p, vec3 to) { float t = 0.012, sum = 0.0, step_ = 0.016; for (int i = 0; i < 18; i++) { sum += vapour(p + to * t, i < 6) * step_; t += step_; step_ *= 1.2; } sum *= uShape.w; return exp(-sum) * 0.52 + exp(-sum * 0.32) * 0.3 + exp(-sum * 0.1) * 0.18; }
void main() {
  vec2 s = vec2((uv.x * 2.0 - 1.0) * uShape.x, uv.y * 2.0 - 1.0); if (uKind > 1.5) { float a = thread(vec3(s, 0.0)); a = 1.0 - exp(-a * 1.7); o = vec4(a * 0.92, a, a * 0.92, 1.0); return; } vec3 p = vec3(s, -1.0); float left = 1.0; vec2 light = vec2(0.0); const int N = 150; float ds = 2.0 / float(N); p.z += ds * fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));
  for (int i = 0; i < N; i++) { float v = vapour(p, true); if (v > 0.001) { float a = 1.0 - exp(-v * ds * uShape.w); vec2 l = vec2(lit(p, normalize(vec3(0.86, 0.36, 0.06))), lit(p, normalize(vec3(-0.86, 0.36, 0.06)))); light += left * a * l; left *= 1.0 - a; if (left < 0.004) { left = 0.0; break; } } p.z += ds; }
  // Nothing may touch the edge of its cell.
  vec2 e = smoothstep(vec2(0.0), vec2(0.05, 0.06), uv) * smoothstep(vec2(1.0), vec2(0.95, 0.94), uv); float k = e.x * e.y; o = vec4(light.x * k, (1.0 - left) * k, light.y * k, 1.0);
}`;
const dice = (seed) => () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
function balls(kind, seed) {
  const r = dice(seed), out = []; for (let i = 0; i < 8; i++) r(); const heap = (n, x, y, spread, size, dy = 0.06) => { for (let i = 0; i < n; i++) { const u = n > 1 ? (i / (n - 1)) * 2 - 1 : 0; out.push([x + u * spread + (r() - 0.5) * 0.12, y + (r() - 0.5) * dy * 2 - Math.abs(u) * 0.05, (r() - 0.5) * 0.34, size * (0.8 + r() * 0.4) * (1 - Math.abs(u) * 0.28)]); } };
  if (kind === "tower") {
    // Several heads that grew out of one wide foot, the tallest near the middle.
    heap(8, 0, -0.68, 0.64, 0.2); heap(6, 0, -0.5, 0.52, 0.24); const main = (r() - 0.5) * 0.3, heads = [[main, 0.5 + r() * 0.14, 0.3], [main + 0.34 + r() * 0.12, 0.02 + r() * 0.3, 0.23], [main - 0.34 - r() * 0.12, -0.02 + r() * 0.3, 0.23]];
    for (const [x, top, size] of heads) { const n = size > 0.25 ? 6 : 4; for (let i = 0; i < n; i++) { const t = i / (n - 1), s = size * (1 - t * 0.42); out.push([x * (0.7 + 0.3 * t) + (r() - 0.5) * 0.13, -0.42 + (top + 0.42 - s) * t, (r() - 0.5) * 0.24, s * (0.88 + r() * 0.24)]); if (i && i < n - 1) out.push([x + (r() > 0.5 ? 1 : -1) * s * 0.72, -0.42 + (top + 0.42) * t * 0.86, (r() - 0.5) * 0.3, s * 0.55]); } }
    return { balls: out, base: -0.84, half: 1, soft: 0.05, solid: 30 };
  }
  if (kind === "bank") { for (let i = 0; i < 12; i++) out.push([((i + 0.5) / 6 - 1) * 2.4, -0.62 + r() * 0.1, (r() - 0.5) * 0.3, 0.26 + r() * 0.08]); for (let i = 0; i < 27; i++) { const u = (i + 0.5) / 27 * 2 - 1, high = 0.5 + 0.5 * Math.sin(u * 5.1 + seed) * Math.cos(u * 2.3 + seed * 2), k = 1 - u * u * 0.75; out.push([u * 2.45 + (r() - 0.5) * 0.2, -0.52 + (r() * 0.24 + high * 0.6) * k, (r() - 0.5) * 0.7, (0.27 + r() * 0.2) * (0.5 + k * 0.5)]); } return { balls: out, base: -0.84, half: 3, soft: 0.06, solid: 26 }; }
  if (kind === "puff") { for (let i = 0; i < 13; i++) { const a = r() * 6.28, d = Math.sqrt(r()); out.push([Math.cos(a) * d * 1.15, -0.4 + Math.abs(Math.sin(a)) * d * 0.6, (r() - 0.5) * 0.5, 0.2 + r() * 0.24 * (1.2 - d)]); } return { balls: out, base: -0.66, half: 2, soft: 0.07, solid: 22 }; }
  return { balls: [], base: -2, half: 3, soft: 0.5, solid: 2.6, veil: true };
}

export async function bake(canvas, sheet = SHEET, only = null) {
  canvas.width = sheet[0]; canvas.height = sheet[1]; const gl = canvas.getContext("webgl2", { preserveDrawingBuffer: true, antialias: false, alpha: false, powerPreference: "high-performance" });
  const make = (body) => { const p = gl.createProgram(); for (const [type, text] of [[gl.VERTEX_SHADER, COVER], [gl.FRAGMENT_SHADER, body]]) { const s = gl.createShader(type); gl.shaderSource(s, text); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s)); gl.attachShader(p, s); } gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p)); return p; };
  const noise = make(NOISE), cloud = make(CLOUD), n = 128, t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_3D, t); gl.texStorage3D(gl.TEXTURE_3D, 1, gl.RGBA8, n, n, n); for (const k of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T, gl.TEXTURE_WRAP_R]) gl.texParameteri(gl.TEXTURE_3D, k, gl.REPEAT); for (const k of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER]) gl.texParameteri(gl.TEXTURE_3D, k, gl.LINEAR);
  const rest = () => new Promise((r) => { gl.finish(); setTimeout(r, 0); }), frame = gl.createFramebuffer(); gl.useProgram(noise); gl.bindFramebuffer(gl.FRAMEBUFFER, frame); gl.viewport(0, 0, n, n); for (let z = 0; z < n; z++) { gl.framebufferTextureLayer(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, t, 0, z); gl.uniform1f(gl.getUniformLocation(noise, "uSlice"), (z + 0.5) / n); gl.drawArrays(gl.TRIANGLES, 0, 3); if (z % 16 === 15) await rest(); }
  gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.useProgram(cloud); gl.enable(gl.SCISSOR_TEST); const at = (name) => gl.getUniformLocation(cloud, name), kx = sheet[0] / SHEET[0], ky = sheet[1] / SHEET[1];
  for (const [i, [x, y, w, h, kind, seed]] of CELLS.entries()) {
    if (only && !only.includes(i)) continue; const c = balls(kind, seed), flat = new Float32Array(160); c.balls.slice(0, 40).forEach((b, j) => flat.set(b, j * 4)); gl.uniform4fv(at("uBall"), flat); gl.uniform1i(at("uBalls"), Math.min(40, c.balls.length)); gl.uniform4f(at("uShape"), c.half, c.base, c.soft, c.solid); gl.uniform3f(at("uShift"), seed * 0.137, seed * 0.271, seed * 0.733); gl.uniform1f(at("uKind"), c.veil ? 2 : 1);
    gl.viewport(x * kx, y * ky, w * kx, h * ky); const tile = 64; for (let a = 0; a < h * ky; a += tile) for (let b = 0; b < w * kx; b += tile) { gl.scissor(x * kx + b, y * ky + a, Math.min(tile, w * kx - b), Math.min(tile, h * ky - a)); gl.drawArrays(gl.TRIANGLES, 0, 3); if ((b / tile) % 4 === 3) await rest(); }
  }
  gl.disable(gl.SCISSOR_TEST); await rest(); return canvas;
}

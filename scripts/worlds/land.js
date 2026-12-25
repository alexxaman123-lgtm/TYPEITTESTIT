/* global setTimeout */
/**
 * Makes src/assets/worlds/peaks and gorge: strips of mountains, cliffs and woods that repeat
 * sideways without a seam. The land is raised from noise, cut by running water, then lit point by
 * point with real shadows. Red is the light a sun on the right throws on it, blue the same from
 * the left, green the light of the sky; see-through is where the sky begins. src/worlds/strip.ts
 * mixes them for the sun of the chosen theme.
 *
 * It needs a browser with a graphics chip:  import("/scripts/worlds/land.js").then((m) => m.bake(canvas, "peaks"))
 * Save the canvas as png, then:  sharp(png).avif({ quality: 30, chromaSubsampling: "4:4:4" })
 */
/** Middle and half width of every waterfall in the gorge, in units of which a strip has twelve. */
export const FALLS = [[1.15, 0.24], [3.3, 0.09], [5.1, 0.36], [7.4, 0.12], [9.25, 0.27], [10.85, 0.07]];
/** Bottom and height in the sheet, cells of the largest ridges, seed, height of the land, tilt of the view, how low the snow comes, kind. */
export const SHEETS = { gorge: { size: [3072, 736], strips: [
  { at: 224, high: 512, cells: 5, seed: 17, tall: 1.3, tilt: 0.05, snow: 9, view: [0.1, 2.34], kind: 3 },
  { at: 0, high: 224, cells: 6, seed: 71, tall: 0.5, tilt: 0.1, snow: 9, view: [0, 1], kind: 2 },
] }, peaks: { size: [3072, 960], strips: [
  { at: 576, high: 384, cells: 5, seed: 3, tall: 1.28, tilt: 0.06, snow: 0.3, view: [0.2, 1.68], kind: 0 },
  { at: 256, high: 320, cells: 7, seed: 5, tall: 0.92, tilt: 0.08, snow: 0.62, view: [0.14, 1.3], kind: 1 },
  { at: 0, high: 256, cells: 6, seed: 53, tall: 0.5, tilt: 0.1, snow: 9, view: [0, 1], kind: 2 },
] } };
const COVER = `#version 300 es\nout vec2 uv; void main() { vec2 p = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2)); uv = p; gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0); }`;
const BASE = `#version 300 es\nprecision highp float; precision highp int; precision highp sampler2D; in vec2 uv; out vec4 o; const float WIDE = 12.0, DEEP = 6.0;
uint mixed(uvec3 v) { v = v * 1664525u + 1013904223u; v.x += v.y * v.z; v.y += v.z * v.x; v.z += v.x * v.y; v ^= v >> 16u; v.x += v.y * v.z; v.y += v.z * v.x; v.z += v.x * v.y; return v.x; }
vec2 rnd(ivec2 c, int n, int s) { uint h = mixed(uvec3(uint(((c.x % n) + n) % n), uint(c.y + 4096), uint(s * 977 + n))); return vec2(uvec2(h, h * 48271u) >> 8u) / 16777215.0; }
float perlin(vec2 p, int n, int s) { ivec2 i = ivec2(floor(p)); vec2 f = fract(p), u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0); vec2 e = vec2(1.0, 0.0);
  #define G(c, d) dot(normalize(rnd(i + c, n, s) * 2.0 - 1.0 + 1e-4), f - d)
  return 1.5 * mix(mix(G(ivec2(0, 0), e.yy), G(ivec2(1, 0), e.xy), u.x), mix(G(ivec2(0, 1), e.yx), G(ivec2(1, 1), e.xx), u.x), u.y); }
float fbm(vec2 p, int n, int s, int k) { float v = 0.0, a = 0.5; for (int i = 0; i < k; i++) { v += perlin(p, n, s + i) * a; p *= 2.0; n *= 2; a *= 0.5; } return v; }
uniform vec2 uFall[6]; float across(float x, float at) { return mod(x - at + 6.0, WIDE) - 6.0; }`;
const LAND = `${BASE} uniform int uCells; uniform int uSeed; uniform float uTall; uniform float uKind;
/* The wall of a gorge: valley floor in front, a steep face along a wandering line, hills behind it, and a bed for every river. */
float gorge(vec2 p) {
  int n = uCells; float k = float(n) / WIDE, line = 2.1 + 1.7 * fbm(vec2(p.x * k, 0.3), n, uSeed, 3) + 0.16 * fbm(vec2(p.x * k * 6.0, 0.8), n * 6, uSeed + 7, 3), top = uTall * (0.8 + 0.55 * fbm(vec2(p.x * k, 0.9), n, uSeed + 11, 3)), bed = 0.0;
  for (int i = 0; i < 6; i++) { float d = across(p.x, uFall[i].x) / uFall[i].y; line += 0.42 * exp(-d * d / 5.0); bed = max(bed, exp(-pow(abs(d) / 1.3, 4.0))); }
  float s = (p.y - line) / 0.55, face = smoothstep(0.0, 1.0, s), back = max(0.0, p.y - line - 0.45), h = top * face; h += uTall * 0.13 * smoothstep(-2.2, 0.15, s) * (1.0 + 1.2 * fbm(p * k * 3.0, n * 3, uSeed + 21, 4)); h += face * 0.36 * (1.0 - exp(-back * 0.8)) * (1.0 + 1.7 * fbm(p * k * 1.0, n, uSeed + 31, 3)) * (1.0 - bed);
  return h + 4.0 * face * (1.0 - face) * 0.2 * fbm(vec2(p.x * k * 4.0, h * 3.0), n * 4, uSeed + 41, 4) - bed * face * uTall * 0.07;
}
float rough(vec2 p) {
  if (uKind > 2.5) return gorge(p);
  float k = float(uCells) / WIDE; vec2 q = p * k; q += vec2(fbm(q * 1.0, uCells, uSeed + 40, 3), fbm(q * 1.0, uCells, uSeed + 60, 3)) * 0.42; float v = 0.0, a = 1.0, w = 1.0, sum = 0.0; int n = uCells;
  for (int i = 0; i < 5; i++) { float r = 1.0 - abs(perlin(q, n, uSeed + i)); r *= r; v += r * a * w; sum += a; w = clamp(r * 1.35, 0.0, 1.0); a *= i == 0 ? 0.42 : 0.46; q *= 2.0; n *= 2; }
  float d = p.y / DEEP, rise = smoothstep(0.0, 0.62, d) * (1.0 - 0.55 * smoothstep(0.7, 1.0, d)), swell = 0.72 + 0.5 * perlin(vec2(p.x * k * 0.6, 3.7), int(float(uCells) * 0.6 + 0.5), uSeed + 90);
  if (uKind > 1.5) return uTall * (0.2 + d * 1.5 + fbm(p * k, uCells, uSeed, 4) * 0.9) * 0.6; return uTall * (0.06 + rise * (0.16 + 0.98 * pow(v / sum, 1.25)) * swell);
}
/* Water runs downhill and digs. Every round adds finer gullies that follow the slope left by the round before. */
vec3 gully(vec2 q, vec2 side, int n, int s) { ivec2 i = ivec2(floor(q)); vec2 f = fract(q); vec3 v = vec3(0.0); float w = 0.0; for (int y = -1; y <= 2; y++) for (int x = -1; x <= 2; x++) { ivec2 c = ivec2(x, y); vec2 r = f - vec2(c) - (rnd(i + c, n, s) - 0.5) * 0.9; float k = exp(-dot(r, r) * 2.0), a = dot(r, side) * 6.2832; v += vec3(cos(a), -sin(a) * side * 6.2832) * k; w += k; } return v / w; }
void main() {
  vec2 p = uv * vec2(WIDE, DEEP); float e = 0.012, h = rough(p); vec2 g = vec2(rough(p + vec2(e, 0.0)) - h, rough(p + vec2(0.0, e)) - h) / e; float cells = uKind > 2.5 ? 48.0 : uKind > 1.5 ? 24.0 : 36.0, amp = uKind > 2.5 ? 0.075 : uKind > 1.5 ? 0.02 : 0.05;
  for (int k = 0; k < 6; k++) { float f = cells / WIDE; vec2 side = vec2(-g.y, g.x); float steep = length(side); side *= 1.0 / (0.35 + steep); vec3 v = gully(p * f, side * 1.15, int(cells), uSeed + 200 + k); float s = amp * (uKind > 2.5 ? smoothstep(0.7, 2.0, steep) : smoothstep(0.1, 0.8, steep)) * smoothstep(0.02, 0.4, h / uTall); h += (v.x - 0.35) * s; g += v.yz * f * s * 0.9; amp *= 0.5; cells *= 2.0; }
  float tree = 0.0; if (uKind > 2.5) {
    // Firs wherever the ground is not too steep. They give the walls their size.
    const int MANY = 300; float gap = WIDE / float(MANY), room = 1.0 - smoothstep(0.7, 1.5, length(g)); for (int i = 0; i < 6; i++) room *= smoothstep(0.7, 1.15, abs(across(p.x, uFall[i].x)) / uFall[i].y); ivec2 c = ivec2(floor(p / gap)); float grove = smoothstep(-0.2, 0.25, fbm(p * 2.0, 24, uSeed + 950, 3));
    for (int y = -2; y <= 2; y++) for (int x = -2; x <= 2; x++) { ivec2 i = c + ivec2(x, y); vec2 r = rnd(i, MANY, 900), q = rnd(i + ivec2(0, 999), MANY, 901); if (q.x > 0.15 + 0.7 * grove) continue; float tall = 0.045 + 0.075 * q.y * q.y, d = length(p - (vec2(i) + r) * gap); tree = max(tree, tall * (1.0 - d / (tall * 0.24))); } tree *= room; h += tree;
  }
  o = vec4(max(h, 0.0), tree, 0.0, 1.0);
}`;
const PAINT = `${BASE} uniform sampler2D uLand; uniform vec2 uView; uniform float uTilt; uniform float uSnow; uniform float uTall; uniform float uKind; uniform int uSeed; uniform vec2 uPixel;
float land(vec2 p) { return textureLod(uLand, vec2(p.x / WIDE, clamp(p.y / DEEP, 0.001, 0.999)), 0.0).r; }
vec3 normal(vec2 p, float e) { return normalize(vec3(land(p - vec2(e, 0.0)) - land(p + vec2(e, 0.0)), 2.0 * e, land(p - vec2(0.0, e)) - land(p + vec2(0.0, e)))); }
float sun(vec3 p, vec3 to) { float t = 0.012, open = 1.0; for (int i = 0; i < 90; i++) { vec3 q = p + to * t; if (q.y > uTall * 1.7) break; float gap = q.y - land(q.xz); open = min(open, 0.5 + gap * 14.0 / t * 0.5); if (open <= 0.0) return 0.0; t += 0.012 + t * 0.022; } return smoothstep(0.0, 1.0, open); }
float dome(vec3 p) { float sum = 0.0; for (int i = 0; i < 14; i++) { float a = (float(i) + 0.5) * 0.4488, best = 0.0; vec2 d = vec2(cos(a), sin(a)); for (float t = 0.02; t < 1.4; t *= 1.6) best = max(best, (land(p.xz + d * t) - p.y) / t); sum += 1.0 - best / sqrt(1.0 + best * best); } return sum / 14.0; }
/* A fir: how solid it is here, and how high up on it we are. */
vec2 fir(vec2 p, float tall, float seed) { float y = p.y / tall; if (y < 0.0 || y > 1.0) return vec2(0.0); float tier = fract(y * 9.0 + seed), wide = (1.0 - y) * 0.24 * (0.62 + 0.5 * (1.0 - tier)) + 0.006; float rag = 0.03 * sin(y * 131.0 + seed * 17.0) * (1.0 - y); return vec2(smoothstep(wide + 0.02 + rag, wide - 0.02 + rag, abs(p.x) / tall), y); }
vec4 wood(vec2 s) {
  // Rows of firs on a hill, the far ones first.
  vec4 c = vec4(0.0); const int ROWS = 22; for (int r = 0; r < ROWS; r++) { float t = float(r) / float(ROWS - 1), gap = 0.085 * mix(0.75, 1.3, t); int n = int(WIDE / gap + 0.5); gap = WIDE / float(n); int at = int(floor(s.x / gap)); for (int k = -2; k <= 2; k++) { vec2 q = rnd(ivec2(at + k, r), n, uSeed + 500), q2 = rnd(ivec2(at + k, r + 60), n, uSeed + 501); float x = (float(at + k) + q.x) * gap, foot = 0.5 + fbm(vec2(x * 0.5, 0.3), 6, uSeed, 4) * 0.62 + 0.04 * fbm(vec2(x * 2.0, float(r) * 0.37), 24, uSeed + 9, 2) - t * 0.5; if (q2.y < (r < 3 ? 0.4 : 0.12)) continue; float tall = (0.13 + 0.26 * q.y * q.y) * mix(0.8, 1.3, t); vec2 f = fir(vec2(s.x - x, s.y - foot + 0.02), tall, q2.x); float body = s.y < foot ? 1.0 : 0.0; if (f.x > 0.0) { float side = clamp((s.x - x) / (tall * 0.13), -1.0, 1.0), up = f.y * f.y; vec3 v = vec3(0.006 + 0.3 * up * smoothstep(0.0, 1.0, side), 0.02 + 0.13 * up, 0.006 + 0.3 * up * smoothstep(0.0, 1.0, -side)) * mix(1.0, 0.7, t); c = mix(c, vec4(v, 1.0), f.x); } if (body > 0.0) c = mix(c, vec4(0.004, 0.016, 0.004, 1.0), step(s.y, foot)); } } return c;
}
vec4 look(vec2 at) {
  vec2 s = vec2(at.x * WIDE, mix(uView.x, uView.y, at.y)); if (uKind > 1.5 && uKind < 2.5) return wood(s); float dz = DEEP / 1500.0, z = 0.0; bool hit = false; for (int i = 0; i < 1500; i++) { z += dz; if (land(vec2(s.x, z)) >= s.y - z * uTilt) { hit = true; break; } } if (!hit) return vec4(0.0);
  float a = z - dz, b = z; for (int i = 0; i < 6; i++) { float m = (a + b) * 0.5; if (land(vec2(s.x, m)) >= s.y - m * uTilt) b = m; else a = m; } vec3 p = vec3(s.x, land(vec2(s.x, b)), b), n = normal(p.xz, 0.005), wide = normal(p.xz, 0.03);
  float k = WIDE, rag = fbm(p.xz * 6.0, 72, uSeed + 700, 4), flat_ = mix(n.y, wide.y, 0.35), snow = smoothstep(0.56, 0.68, flat_ + rag * 0.2 + min(p.y / uTall - uSnow, 0.25) * 0.5), layers = 0.5 + 0.5 * sin(p.y * 74.0 + rag * 7.0 + p.x * 3.0), stone = 0.1 + 0.07 * layers * (0.6 + rag) + 0.05 * fbm(vec2(p.x * 20.0, p.y * 30.0), 240, uSeed + 800, 3), low = smoothstep(0.42, 0.12, p.y / uTall); stone = mix(stone, 0.045, low * 0.8);
  if (uKind > 2.5) {
    // Bare rock on the face, darker where it is wet, grass and moss wherever something can hold on.
    float hold = smoothstep(0.3, 0.72, flat_ + rag * 0.3), wet = 0.0; for (int i = 0; i < 6; i++) { float d = across(p.x, uFall[i].x) / (uFall[i].y * 1.9); wet = max(wet, exp(-d * d)); } stone = (0.13 + 0.09 * layers * (0.5 + rag) + 0.08 * fbm(vec2(p.x * 20.0, p.y * 5.0), 240, uSeed + 800, 4)) * mix(1.0, 0.5, wet); snow = 0.0; stone = mix(stone * 1.35, 0.15 + 0.08 * fbm(p.xz * 14.0, 168, uSeed + 810, 3), hold); stone = mix(stone, 0.075, smoothstep(0.002, 0.012, textureLod(uLand, vec2(p.x / WIDE, p.z / DEEP), 0.0).g));
  }
  float albedo = mix(stone, 0.86, snow), sky_ = dome(p + vec3(0.0, 0.006, 0.0)); vec3 l = normalize(vec3(0.84, 0.4, -0.1)), r = l * vec3(-1.0, 1.0, 1.0); vec3 up = p + n * 0.008;
  float one = max(dot(n, l), 0.0) * sun(up, l), two = max(dot(n, r), 0.0) * sun(up, r); float bounce = 0.07 * albedo * sky_; return vec4(albedo * one + bounce, albedo * sky_ * (0.65 + 0.35 * n.y), albedo * two + bounce, 1.0);
}
void main() { vec4 c = vec4(0.0); for (int y = 0; y < 3; y++) for (int x = 0; x < 3; x++) c += look(uv + (vec2(x, y) - 1.0) / 3.0 * uPixel); c /= 9.0; o = c.a > 0.0 ? vec4(sqrt(clamp(c.rgb / c.a, 0.0, 1.0)) * c.a, c.a) : vec4(0.0); }`;

export async function bake(canvas, name = "peaks", scale = 1, only = null, { size, strips } = SHEETS[name]) {
  const W = size[0] * scale, H = size[1] * scale; canvas.width = W; canvas.height = H; const gl = canvas.getContext("webgl2", { preserveDrawingBuffer: true, antialias: false, alpha: true, premultipliedAlpha: true, powerPreference: "high-performance" }); if (!gl.getExtension("EXT_color_buffer_float") || !gl.getExtension("OES_texture_float_linear")) throw new Error("no float textures");
  const make = (body) => { const p = gl.createProgram(); for (const [type, text] of [[gl.VERTEX_SHADER, COVER], [gl.FRAGMENT_SHADER, body]]) { const s = gl.createShader(type); gl.shaderSource(s, text); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s)); gl.attachShader(p, s); } gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p)); return p; };
  const land = make(LAND), paint = make(PAINT), rest = () => new Promise((r) => { gl.finish(); setTimeout(r, 0); }), set = (p, list) => { gl.useProgram(p); for (const [name, kind, ...v] of list) gl[`uniform${kind}`](gl.getUniformLocation(p, name), ...v); };
  const falls = new Float32Array(FALLS.flat()); for (const p of [land, paint]) { gl.useProgram(p); gl.uniform2fv(gl.getUniformLocation(p, "uFall[0]"), falls); }
  const tiles = async (x, y, w, h, size) => { gl.enable(gl.SCISSOR_TEST); let k = 0; for (let b = 0; b < h; b += size) for (let a = 0; a < w; a += size) { gl.scissor(x + a, y + b, Math.min(size, w - a), Math.min(size, h - b)); gl.drawArrays(gl.TRIANGLES, 0, 3); if (++k % 2 === 0) await rest(); } gl.disable(gl.SCISSOR_TEST); };
  const tw = 4096, th = 2048, t = gl.createTexture(), frame = gl.createFramebuffer(); gl.bindTexture(gl.TEXTURE_2D, t); gl.texStorage2D(gl.TEXTURE_2D, 1, gl.RG32F, tw, th); for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.REPEAT], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v);
  const places = []; for (const [i, s] of strips.entries()) {
    if (only && !only.includes(i)) continue; gl.bindFramebuffer(gl.FRAMEBUFFER, frame); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t, 0); gl.viewport(0, 0, tw, th); set(land, [["uCells", "1i", s.cells], ["uSeed", "1i", s.seed], ["uTall", "1f", s.tall], ["uKind", "1f", s.kind]]); await tiles(0, 0, tw, th, 512);
    // Where every waterfall leaves the edge and where it lands, as parts of the height of the strip.
    if (s.kind === 3) for (const [x] of FALLS) { const line = new Float32Array(th * 4); gl.readPixels(Math.round((x / 12) * tw), 0, 1, th, gl.RGBA, gl.FLOAT, line); const y = (n) => (line[n * 4] + (n / th) * 6 * s.tilt - s.view[0]) / (s.view[1] - s.view[0]), steep = Array.from({ length: th - 9 }, (_, n) => (line[(n + 8) * 4] - line[n * 4]) / (8 * 6 / th) > 0.4); places.push([+y(steep.lastIndexOf(true)).toFixed(3), +y(steep.indexOf(true)).toFixed(3)]); }
    gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, s.at * scale, W, s.high * scale); set(paint, [["uView", "2f", ...s.view], ["uTilt", "1f", s.tilt], ["uSnow", "1f", s.snow], ["uTall", "1f", s.tall], ["uKind", "1f", s.kind], ["uSeed", "1i", s.seed], ["uPixel", "2f", 1 / W, 1 / (s.high * scale)]]); await tiles(0, s.at * scale, W, s.high * scale, 96);
  }
  await rest(); return places;
}

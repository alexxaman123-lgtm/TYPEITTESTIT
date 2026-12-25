/**
 * The little 3D engine behind the chrome parts of the site: matrices, programs,
 * meshes and a photo studio to reflect. A few kilobytes instead of a library.
 */
export type Vec3 = [number, number, number];
export type Mat4 = Float32Array;

export const add = (a: Vec3, b: Vec3, k = 1): Vec3 => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k];
export const sub = (a: Vec3, b: Vec3): Vec3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
export const dot = (a: Vec3, b: Vec3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
export const cross = (a: Vec3, b: Vec3): Vec3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
export const length = (a: Vec3) => Math.hypot(a[0], a[1], a[2]);
export const unit = (a: Vec3): Vec3 => { const l = length(a) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };
export const mix = (a: number, b: number, t: number) => a + (b - a) * t;
export const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));

/** 3x3 rotations, row by row. */
export type Rot = [Vec3, Vec3, Vec3];
export const turn = (r: Rot, v: Vec3): Vec3 => [dot(r[0], v), dot(r[1], v), dot(r[2], v)];
export const chain = (a: Rot, b: Rot): Rot => { const c = [0, 1, 2].map((i) => [b[0][i], b[1][i], b[2][i]] as Vec3); return a.map((row) => c.map((col) => dot(row, col)) as Vec3) as Rot; };
export function axis(a: Vec3, angle: number): Rot {
  const c = Math.cos(angle), s = Math.sin(angle), t = 1 - c, [x, y, z] = a;
  return [[t * x * x + c, t * x * y - s * z, t * x * z + s * y], [t * x * y + s * z, t * y * y + c, t * y * z - s * x], [t * x * z - s * y, t * y * z + s * x, t * z * z + c]];
}
/** The shortest rotation that turns one direction into another. */
export function swing(from: Vec3, to: Vec3): Rot { const a = unit(from), b = unit(to), n = cross(a, b), s = length(n); return s < 1e-6 ? [[1, 0, 0], [0, 1, 0], [0, 0, 1]] : axis(unit(n), Math.atan2(s, dot(a, b))); }

export function multiply(a: Mat4, b: Mat4): Mat4 { const o = new Float32Array(16); for (let c = 0; c < 4; c++) for (let r = 0; r < 4; r++) o[c * 4 + r] = a[r] * b[c * 4] + a[4 + r] * b[c * 4 + 1] + a[8 + r] * b[c * 4 + 2] + a[12 + r] * b[c * 4 + 3]; return o; }
export function perspective(fov: number, aspect: number, near: number, far: number): Mat4 { const f = 1 / Math.tan(fov / 2), n = 1 / (near - far); return new Float32Array([f / aspect, 0, 0, 0, 0, f, 0, 0, 0, 0, (far + near) * n, -1, 0, 0, 2 * far * near * n, 0]); }
export function lookAt(eye: Vec3, at: Vec3, up: Vec3 = [0, 1, 0]): Mat4 { const z = unit(sub(eye, at)), x = unit(cross(up, z)), y = cross(z, x); return new Float32Array([x[0], y[0], z[0], 0, x[1], y[1], z[1], 0, x[2], y[2], z[2], 0, -dot(x, eye), -dot(y, eye), -dot(z, eye), 1]); }

export interface Program { use: () => void; at: (name: string) => WebGLUniformLocation | null; raw: WebGLProgram }
export type Source = [vertex: string, fragment: string, attributes: string[]];
/** Hands a program to the graphics driver without waiting for it. */
function begin(gl: WebGL2RenderingContext, [vertex, fragment, attributes]: Source): { p: WebGLProgram; shaders: WebGLShader[] } {
  const p = gl.createProgram()!, shaders = ([[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]] as const).map(([type, body]) => { const s = gl.createShader(type)!; gl.shaderSource(s, `#version 300 es\nprecision highp float;\nprecision highp int;\n${body}`); gl.compileShader(s); gl.attachShader(p, s); return s; });
  attributes.forEach((name, i) => gl.bindAttribLocation(p, i, name)); gl.linkProgram(p); return { p, shaders };
}
function finish(gl: WebGL2RenderingContext, { p, shaders }: ReturnType<typeof begin>): Program {
  if (!gl.getProgramParameter(p, gl.LINK_STATUS) && !gl.isContextLost()) throw new Error([gl.getProgramInfoLog(p), ...shaders.map((s) => gl.getShaderInfoLog(s))].filter(Boolean).join("\n") || "link");
  const names = new Map<string, WebGLUniformLocation | null>(); return { raw: p, use: () => gl.useProgram(p), at: (name) => { if (!names.has(name)) names.set(name, gl.getUniformLocation(p, name)); return names.get(name)!; } };
}
export const program = (gl: WebGL2RenderingContext, ...source: Source): Program => finish(gl, begin(gl, source));
/** Several programs at once. The driver compiles them on the side, so the page keeps running meanwhile. */
export async function programs<K extends string>(gl: WebGL2RenderingContext, sources: Record<K, Source>): Promise<Record<K, Program>> {
  const side = gl.getExtension("KHR_parallel_shader_compile") as { COMPLETION_STATUS_KHR: number } | null, all = (Object.entries(sources) as Array<[K, Source]>).map(([name, source]) => [name, begin(gl, source)] as const);
  while (side && !gl.isContextLost() && all.some(([, b]) => !gl.getProgramParameter(b.p, side.COMPLETION_STATUS_KHR))) await new Promise((r) => { setTimeout(r, 12); });
  return Object.fromEntries(all.map(([name, b]) => [name, finish(gl, b)])) as Record<K, Program>;
}

export interface MeshData { count: number; reach: number; position: Int16Array; normal: Int8Array; joints?: Uint8Array; weights?: Uint8Array; shade?: Uint8Array; index: Uint16Array }
const cache = new Map<string, Promise<MeshData>>();
/** Loads a file written by scripts/3d/pack.mjs. */
export function loadMesh(url: string): Promise<MeshData> {
  let mesh = cache.get(url);
  if (!mesh) cache.set(url, (mesh = (async () => {
    const response = await fetch(url); if (!response.ok || !response.body) throw new Error(`${url}: ${response.status}`);
    const raw = new Uint8Array(await new Response(response.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()), head = new DataView(raw.buffer), n = head.getUint32(0, true), m = head.getUint32(4, true), flags = head.getUint32(8, true); let at = 16;
    const byte = () => { const o = new Uint8Array(n); let last = 0; for (let i = 0; i < n; i++) o[i] = last = (last + raw[at + i]) & 255; at += n; return o; };
    const weave = <T extends Int16Array | Int8Array | Uint8Array>(to: T, parts: ArrayLike<number>[]) => { const k = parts.length; parts.forEach((p, c) => { for (let i = 0; i < n; i++) to[i * k + c] = p[i]; }); return to; };
    const short = () => { const o = new Int16Array(n); let last = 0; for (let i = 0; i < n; i++) { const z = raw[at + i] | (raw[at + n + i] << 8); last += (z >>> 1) ^ -(z & 1); o[i] = last; } at += n * 2; return o; };
    const position = weave(new Int16Array(n * 3), [short(), short(), short()]), normal = weave(new Int8Array(n * 2), [byte(), byte()].map((p) => new Int8Array(p.buffer)));
    const joints = flags & 1 ? weave(new Uint8Array(n * 4), [byte(), byte(), byte(), byte()]) : undefined, weights = flags & 1 ? weave(new Uint8Array(n * 4), [byte(), byte(), byte(), byte()]) : undefined, shade = flags & 2 ? byte() : undefined;
    const index = new Uint16Array(m); let high = 0; for (let i = 0; i < m; i++) { const d = raw[at + i] | (raw[at + m + i] << 8); index[i] = high - d; if (!d) high++; }
    return { count: m, reach: head.getFloat32(12, true), position, normal, joints, weights, shade, index };
  })()));
  return mesh;
}

/**
 * A photo studio to reflect, painted once: red holds white light (two soft boxes, a
 * strip and a horizon), green holds the light of the moon, so chrome takes on the
 * colour of whatever theme is chosen.
 */
export function studio(gl: WebGL2RenderingContext): WebGLTexture {
  const w = 512, h = 256, c = document.createElement("canvas"); c.width = w; c.height = h; const g = c.getContext("2d")!; g.fillStyle = "#000"; g.fillRect(0, 0, w, h); g.globalCompositeOperation = "lighter";
  const ink = (level: number, moon: boolean) => (moon ? `rgb(0 ${Math.round(level * 255)} 0)` : `rgb(${Math.round(level * 255)} 0 0)`);
  // Soft edges come from stacking a few slightly smaller shapes.
  const box = (u: number, v: number, bw: number, bh: number, level: number, soft: number, moon = false) => { const n = 9; for (let i = 0; i < n; i++) { const k = soft * (1 - i / n); g.fillStyle = ink(level / n, moon); for (const x of [u, u - 1, u + 1]) { g.beginPath(); g.roundRect((x - bw / 2 - k) * w, (v - bh / 2 - k * 2) * h, (bw + k * 2) * w, (bh + k * 4) * h, (0.012 + k) * w); g.fill(); } } };
  const sky = g.createLinearGradient(0, 0, 0, h); sky.addColorStop(0, ink(0.2, false)); sky.addColorStop(0.24, ink(0.15, false)); sky.addColorStop(0.42, ink(0.34, false)); sky.addColorStop(0.485, ink(0.46, false)); sky.addColorStop(0.505, ink(0.03, false)); sky.addColorStop(0.62, ink(0.1, false)); sky.addColorStop(1, ink(0.22, false)); g.fillStyle = sky; g.fillRect(0, 0, w, h);
  // Lamps stand low around the set: metal stays dark on top and lights up where it turns away.
  box(0.13, 0.37, 0.055, 0.1, 0.9, 0.012); box(0.63, 0.35, 0.16, 0.07, 0.95, 0.014); box(0.4, 0.34, 0.01, 0.2, 0.9, 0.004); box(0.9, 0.34, 0.014, 0.22, 0.8, 0.005); box(0.25, 0.14, 0.16, 0.012, 0.42, 0.012); box(0.75, 0.62, 0.1, 0.02, 0.35, 0.01);
  box(0.28, 0.45, 0.09, 0.08, 0.95, 0.05, true); box(0.82, 0.5, 0.14, 0.05, 0.8, 0.06, true); box(0.5, 0.8, 0.3, 0.06, 0.45, 0.08, true);
  const t = gl.createTexture()!; gl.bindTexture(gl.TEXTURE_2D, t); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE, c); gl.generateMipmap(gl.TEXTURE_2D);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.REPEAT);
  return t;
}

/** Shared by every material: the studio and film-like tones. Where the metal bends within a pixel the reflection blurs, instead of sparkling. */
export const LIGHT = `
uniform sampler2D uStudio; uniform vec3 uMoon; uniform float uWhite;
vec3 studio(vec3 d, float blur) { vec2 e = textureLod(uStudio, vec2(atan(d.z, d.x) * 0.15915494 + 0.5, acos(clamp(d.y, -1.0, 1.0)) * 0.31830989), max(blur, log2(length(fwidth(d)) * 81.0 + 1e-4))).rg; e *= e; return vec3(e.r * 2.6 * uWhite) + uMoon * e.g * 3.4; }
vec3 film(vec3 c) { c = max(c, 0.0); return pow(clamp((c * (2.51 * c + 0.03)) / (c * (2.43 * c + 0.59) + 0.14), 0.0, 1.0), vec3(0.4545)); }`;
export const UNPACK = `vec3 unpack(vec2 e) { vec3 n = vec3(e, 1.0 - abs(e.x) - abs(e.y)); if (n.z < 0.0) n.xy = (1.0 - abs(n.yx)) * vec2(n.x < 0.0 ? -1.0 : 1.0, n.y < 0.0 ? -1.0 : 1.0); return normalize(n); }`;

/** A theme colour as linear light. */
export function light(name: string, fallback: string): Vec3 {
  const text = getComputedStyle(document.documentElement).getPropertyValue(name).trim() || fallback, hex = text.replace("#", ""), n = parseInt(hex.length === 3 ? [...hex].map((c) => c + c).join("") : hex.slice(0, 6), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) => (v / 255) ** 2.2) as Vec3;
}

export function context(canvas: HTMLCanvasElement): WebGL2RenderingContext | null {
  return typeof DecompressionStream === "undefined" ? null : canvas.getContext("webgl2", { alpha: true, premultipliedAlpha: true, antialias: true, powerPreference: "low-power" });
}

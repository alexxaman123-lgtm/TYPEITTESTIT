import { GOAT_SHAPES } from "../components/goat-shape";
import { context, light, LIGHT, program, studio } from "./gl";

/**
 * The first two seconds: drops of liquid chrome run together, become the goat, and the
 * goat opens like a door to the page behind. Once per visit, and any key skips it.
 */
const VERTEX = `in vec2 aEdge; out vec2 uv; void main() { uv = aEdge; gl_Position = vec4(aEdge, 0.0, 1.0); }`;
/** Width of the goat picture on a screen that is 2 high, and how far in from its edge the metal keeps curving. */
const SPAN = 1.7, DEEP = 0.15;
const FRAGMENT = `${LIGHT}
in vec2 uv; out vec4 o; uniform sampler2D uMark; uniform float uTime; uniform float uForm; uniform float uOpen; uniform float uDrop; uniform vec2 uView; uniform vec2 uHinge; uniform float uPixel; uniform vec3 uBack;
float join(float a, float b, float k) { float h = max(k - abs(a - b), 0.0) / k; return min(a, b) - h * h * k * 0.25; }
// Distance to the edge, but its slope fades to nothing in the middle. That slope is the tilt of the metal, so nothing creases.
float ball(vec2 q, float r) { return (dot(q, q) - r * r) / (2.0 * r); }
float mark(vec2 p) { vec2 q = p / ${SPAN.toFixed(2)} + 0.5, c = clamp(q, 0.006, 0.994); float d = (texture(uMark, vec2(c.x, 1.0 - c.y)).r + length(q - c)) * ${SPAN.toFixed(2)}, t = clamp(-d / ${DEEP}, 0.0, 1.0); return d > 0.0 ? d : (0.5 * t * t - t) * ${DEEP}; }
float drops(vec2 p) {
  float t = uTime, pull = smoothstep(0.06, 0.8, t), d = ball(p, mix(uDrop, 0.4, smoothstep(0.12, 0.78, t))); pull *= pull;
  for (int i = 0; i < 7; i++) { float f = float(i), a = f * 0.8976 + 0.6 + t * (2.3 + mod(f, 3.0) * 0.8), away = mix(0.78 + mod(f * 0.37, 0.42), 0.2, pull), r = (0.1 + mod(f * 0.61, 0.11)) * smoothstep(0.0, 0.3, t - f * 0.012) + 0.001; d = join(d, ball(p - vec2(cos(a) * 1.12, sin(a)) * away, r), 0.3); }
  return d;
}
float shape(vec2 p) { return uForm <= 0.0 ? drops(p) : uForm >= 1.0 ? mark(p) : mix(drops(p), mark(p), uForm); }
void main() {
  // The door is its cheek: everything grows out of that point.
  float zoom = exp(uOpen * uOpen * 5.2), e = 0.004; vec2 p = uv * uView / zoom + uHinge * (1.0 - 1.0 / zoom), back = uv * uView; float d = shape(p);
  vec2 g = vec2(shape(p + vec2(e, 0.0)) - shape(p - vec2(e, 0.0)), shape(p + vec2(0.0, e)) - shape(p - vec2(0.0, e))) / (2.0 * e); float level = 1.0 - min(dot(g, g), 1.0);
  g += vec2(sin(p.y * 5.0 + uTime * 3.1 + sin(p.x * 4.0 + uTime)), sin(p.x * 4.4 - uTime * 2.7 + sin(p.y * 5.2))) * 0.24 * level;
  vec3 n = normalize(vec3(g, sqrt(max(0.0, 1.0 - dot(g, g))) + 0.05)), r = reflect(normalize(vec3(p * 0.3, -1.0)), n); float c = cos(0.34), s = sin(0.34); r = vec3(r.x, r.y * c + r.z * s, -r.y * s + r.z * c); c = cos(uTime * 0.9); s = sin(uTime * 0.9); r = vec3(r.x * c + r.z * s, r.y, -r.x * s + r.z * c);
  float inside = smoothstep(uPixel / zoom, -uPixel / zoom, d), lip = smoothstep(-0.045, -0.002, d), hole = smoothstep(0.02, 0.26, uOpen);
  vec3 metal = studio(r, 0.6) * mix(1.15, 0.9, level), night = mix(uBack, pow(uMoon, vec3(0.4545)), exp(-dot(back, back) * 1.3) * 0.24 * (1.0 - uOpen)); float a = mix(1.0, mix(1.0, lip * (1.0 - smoothstep(0.7, 1.0, uOpen)), hole), inside);
  o = vec4(mix(night, film(metal), inside) * a, a);
}`;

/** Distance to the edge of the goat for every point of a small picture, positive outside, and the point deepest inside. */
function distances(size: number): { map: Float32Array; deepest: [number, number] } {
  const c = document.createElement("canvas"); c.width = c.height = size; const g = c.getContext("2d", { willReadFrequently: true })!; g.scale(size / 64, size / 64); g.beginPath(); g.arc(32, 32, 31, 0, 7); g.clip(); g.translate(13.9, 84.5); g.scale(0.4103, 0.4103); for (const d of GOAT_SHAPES) g.fill(new Path2D(d));
  const px = g.getImageData(0, 0, size, size).data, n = size * size, far = 1e9, out = new Float64Array(n), inn = new Float64Array(n), v = new Int32Array(size), z = new Float64Array(size + 1), h = new Float64Array(size);
  // Half-covered pixels say how far the edge is inside them, which keeps it smooth.
  for (let i = 0; i < n; i++) { const a = px[i * 4 + 3] / 255; out[i] = a >= 1 ? 0 : a <= 0 ? far : Math.max(0, 0.5 - a) ** 2; inn[i] = a >= 1 ? far : a <= 0 ? 0 : Math.max(0, a - 0.5) ** 2; }
  const line = (f: Float64Array, at: number, step: number) => { for (let i = 0; i < size; i++) h[i] = f[at + i * step]; let k = 0; v[0] = 0; z[0] = -far; z[1] = far; for (let q = 1; q < size; q++) { let s; do { const r = v[k]; s = (h[q] + q * q - h[r] - r * r) / (2 * (q - r)); } while (s <= z[k] && --k > -1); k++; v[k] = q; z[k] = s; z[k + 1] = far; } k = 0; for (let q = 0; q < size; q++) { while (z[k + 1] < q) k++; f[at + q * step] = (q - v[k]) ** 2 + h[v[k]]; } };
  for (const f of [out, inn]) { for (let k = 0; k < size; k++) line(f, k, size); for (let k = 0; k < size; k++) line(f, k * size, 1); }
  let map = Float32Array.from(out, (d, i) => (Math.sqrt(d) - Math.sqrt(inn[i])) / size), low = 0; for (let i = 0; i < n; i++) if (map[i] < map[low]) low = i;
  for (let pass = 0; pass < 4; pass++) { const from = map, step = pass % 2 ? size : 1; map = from.map((d, i) => 0.25 * (from[i - step] ?? d) + 0.5 * d + 0.25 * (from[i + step] ?? d)); }
  return { map, deepest: [(low % size) / size - 0.5, 0.5 - Math.floor(low / size) / size] };
}

export function boot(box: HTMLElement) {
  const root = document.documentElement, open = 1.42, end = 2.15; let ahead = 0, time = 0, last = 0, first = 0, hurry = false;
  const skip = () => { hurry = true; if (time < open) ahead = open - time; };
  const done = () => { box.remove(); delete root.dataset.boot; window.removeEventListener("keydown", skip, true); window.removeEventListener("pointerdown", skip, true); window.removeEventListener("wheel", skip); };
  const canvas = box.querySelector("canvas")!, gl = context(canvas); if (!gl) { done(); return; }
  try {
    const p = program(gl, VERTEX, FRAGMENT, ["aEdge"]), size = 192, { map, deepest } = distances(size); studio(gl); gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, gl.createTexture()); gl.texImage2D(gl.TEXTURE_2D, 0, gl.R16F, size, size, 0, gl.RED, gl.FLOAT, map); for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    const w = window.innerWidth, h = window.innerHeight, pace = w < 760 ? 1.25 : 1, ratio = Math.min(window.devicePixelRatio || 1, 1.5), short = Math.min(w, h), unit = 2 / short, ease = (a: number, b: number) => { const t = Math.min(1, Math.max(0, (time - a) / (b - a))); return t * t * (3 - 2 * t); }; canvas.width = Math.round(w * ratio); canvas.height = Math.round(h * ratio); gl.viewport(0, 0, canvas.width, canvas.height);
    p.use(); gl.uniform1i(p.at("uStudio"), 0); gl.uniform1i(p.at("uMark"), 1); gl.uniform3fv(p.at("uMoon"), light("--app-moon", "#e3203f")); gl.uniform1f(p.at("uWhite"), 1); gl.uniform3fv(p.at("uBack"), light("--app-canvas", "#050203").map((v) => v ** 0.4545)); gl.uniform2f(p.at("uView"), w / short, h / short); gl.uniform2f(p.at("uHinge"), deepest[0] * SPAN, deepest[1] * SPAN); gl.uniform1f(p.at("uPixel"), unit / ratio); gl.uniform1f(p.at("uDrop"), 22 * unit);
    window.addEventListener("keydown", skip, true); window.addEventListener("pointerdown", skip, true); window.addEventListener("wheel", skip, { passive: true });
    const frame = (now: number) => {
      // Slow frames count as short ones, so nobody misses the middle of it. But nobody waits long for it either.
      first ||= now; if (now - first > 2400) skip();
      const dt = last ? Math.min(0.04, (now - last) / 1000) * pace * (hurry ? 2.6 : 1) : 0, jump = Math.min(ahead, dt * 9); last = now; ahead -= jump; time += dt + jump; if (time > end) { done(); gl.getExtension("WEBGL_lose_context")?.loseContext(); return; }
      gl.uniform1f(p.at("uTime"), time); gl.uniform1f(p.at("uForm"), ease(0.6, 1.12)); gl.uniform1f(p.at("uOpen"), ease(open, end)); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); box.classList.add("is-live"); requestAnimationFrame(frame);
    }; requestAnimationFrame(frame);
  } catch { done(); }
}

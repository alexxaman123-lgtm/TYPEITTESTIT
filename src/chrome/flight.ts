import { animate, reducedMotion } from "../scene/ticker";
import { context, light, LIGHT, mix, multiply, perspective, programs, studio, type Program, type Source, type Vec3 } from "./gl";
import { LIQUID, Liquid } from "./liquid";
import { elastic, expo, Moves, quart } from "./tween";

/**
 * Chrome keys that spiral up out of a pool of molten metal and hang around the headline.
 * They step aside for the mouse, and pressing a key on the real keyboard makes one of
 * them jump, wearing that letter.
 */
const VERTEX = `
in vec3 aPosition; in vec3 aNormal; uniform mat4 uView; uniform mat3 uTurn; uniform vec3 uAt; uniform float uSize; out vec3 vP; out vec3 vN; out vec3 vLocal;
void main() { vLocal = aPosition; vP = uTurn * aPosition * uSize + uAt; vN = uTurn * aNormal; gl_Position = uView * vec4(vP, 1.0); }`;
const FRAGMENT = `${LIGHT}
in vec3 vP; in vec3 vN; in vec3 vLocal; out vec4 o; uniform sampler2D uFaces; uniform vec2 uCell; uniform vec3 uEye; uniform vec3 uAccent; uniform float uLit; uniform float uAlpha; uniform mat3 uTurn;
void main() {
  vec3 n = normalize(vN + uTurn * vec3(vLocal.x * 0.35, vLocal.y * 0.35, 0.0)), v = normalize(uEye - vP); float f = 1.0 - max(dot(n, v), 0.0); vec3 c = studio(reflect(-v, n), 1.1) * mix(0.85, 1.05, f);
  float up = step(0.29, vLocal.z); vec2 uv = vLocal.xy * 1.5 + 0.5; float ink = 0.0; if (up > 0.5 && all(greaterThan(uv, vec2(0.0))) && all(lessThan(uv, vec2(1.0)))) ink = texture(uFaces, (uCell + vec2(uv.x, 1.0 - uv.y)) / 4.0).r;
  c *= mix(0.42, 1.0, smoothstep(-0.36, -0.1, vLocal.z)); c = mix(c, vec3(0.012) + uAccent * uLit * 1.5, ink); c += uAccent * uLit * 0.18 * (1.0 - ink); o = vec4(film(c), 1.0) * uAlpha;
}`;

const SOURCES = { ...LIQUID, cap: [VERTEX, FRAGMENT, ["aPosition", "aNormal"]] } satisfies Record<string, Source>;

interface Flyer { letter: string; x: number; y: number; high: number; low: number; size: number; tilt: number; wide?: boolean; pos: Vec3; spin: Vec3; grow: number; off: { x: number; y: number; vx: number; vy: number }; lit: number; seed: number }
/** Letter, place around the middle (-1 to 1), size, tilt in degrees; whether it is for wide screens only, and its height on narrow ones, where the words need the middle. */
const PLACES: Array<[string, number, number, number, number, boolean?, number?]> = [["G", -0.8, 0.6, 1.16, -10], ["O", -0.44, 0.76, 0.84, 7], ["A", 0.42, 0.74, 0.92, -6], ["T", 0.8, 0.58, 1.2, 11], ["T", -0.9, -0.03, 0.9, 8, false, -0.43], ["Y", 0.91, -0.08, 1, -9, false, -0.46], ["P", -0.74, -0.66, 1.18, -12], ["E", 0.73, -0.68, 1.06, 9], ["F", -0.36, -0.82, 0.74, 6, true], ["J", 0.36, -0.84, 0.74, -7, true]];

export class Flight {
  private keys: Flyer[] = PLACES.map(([letter, x, y, size, tilt, wide, low = y], i) => ({ letter, x, y, high: y, low, size, tilt: (tilt * Math.PI) / 180, wide, pos: [0, 0, -900], spin: [0, 0, 0], grow: 0, off: { x: 0, y: 0, vx: 0, vy: 0 }, lit: 0, seed: i * 1.7 }));
  private liquid: Liquid;
  private moves = new Moves();
  private program: Program;
  private vao: WebGLVertexArrayObject;
  private count: number;
  private faces: WebGLTexture;
  private sheet = document.createElement("canvas");
  private pointer = { x: -9e3, y: -9e3, lx: 0, ly: 0, live: false };
  private alpha = 0;
  private time = 0;
  private turn = 0;
  private scale = 1;
  private slow = 0;
  private risen = false;
  private stop: () => void = () => undefined;
  private watch: IntersectionObserver | null = null;
  private onMove = (e: PointerEvent) => { const r = this.canvas.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top, p = this.pointer; if (x < 0 || y < 0 || x > r.width || y > r.height) { p.live = false; return; } if (p.live) this.liquid.push(x / r.width, 1 - y / r.height, ((x - p.lx) / r.width) * 9, (-(y - p.ly) / r.height) * 9); p.lx = x; p.ly = y; p.x = x - r.width / 2; p.y = r.height / 2 - y; p.live = true; };
  private onDown = (e: PointerEvent) => { const k = this.nearest(e.clientX, e.clientY); if (k) this.pop(k); };
  private onTheme = () => { if (reducedMotion()) this.frame(0.016); };

  static async create(canvas: HTMLCanvasElement): Promise<Flight | null> { const gl = context(canvas); if (!gl) return null; try { return new Flight(canvas, gl, await programs(gl, SOURCES)); } catch { return null; } }
  private constructor(private canvas: HTMLCanvasElement, private gl: WebGL2RenderingContext, ready: Record<keyof typeof SOURCES, Program>) {
    studio(gl); this.liquid = new Liquid(gl, ready); this.program = ready.cap; [this.vao, this.count] = this.cap(); this.faces = gl.createTexture()!; this.sheet.width = this.sheet.height = 512; this.keys.forEach((k, i) => this.write(i, k.letter)); this.upload();
    window.addEventListener("pointermove", this.onMove, { passive: true }); canvas.addEventListener("pointerdown", this.onDown); window.addEventListener("themechange", this.onTheme);
    if (reducedMotion()) { this.alpha = 1; this.keys.forEach((k) => { k.grow = 1; k.pos[2] = 0; }); this.frame(0.016); return; }
    // One picture nobody sees yet, so the graphics driver has everything ready when the first real one is due.
    this.frame(0.016); this.stop = animate(canvas, (dt) => this.frame(dt)); this.watch = new IntersectionObserver(([e]) => { if (e.intersectionRatio > 0.42) this.rise(); }, { threshold: [0, 0.2, 0.42, 0.6] }); this.watch.observe(canvas);
  }
  destroy() { this.stop(); this.watch?.disconnect(); window.removeEventListener("pointermove", this.onMove); window.removeEventListener("themechange", this.onTheme); this.canvas.removeEventListener("pointerdown", this.onDown); this.gl.getExtension("WEBGL_lose_context")?.loseContext(); }

  /** The pop-up: out of the middle, spinning, one after the other. */
  private rise() {
    if (this.risen) return; this.risen = true; this.watch?.disconnect();
    this.keys.forEach((k, i) => {
      const at = 0.05 + i * 0.055, m = this.moves; k.spin = [-1.6, 2.4 * (i % 2 ? 1 : -1), -5.2]; m.add(k, 0, 1, 1.25, elastic(0.62), (v) => { k.grow = v; }, at); m.add(k, k.pos[2], 0, 1.05, expo, (v) => { k.pos[2] = v; }, at);
      k.spin.forEach((from, n) => m.add(k, from, 0, 1.35, expo, (v) => { k.spin[n] = v; }, at)); m.add(null, 0, 1, 0.01, quart, (v) => { if (v === 1) this.liquid.push(0.5 + k.x * 0.16, 0.5 + k.y * 0.16, k.x * 1.9, k.y * 1.9, 0.006); }, at + 0.06);
    });
  }

  /** A key was pressed: one of the caps jumps, showing it. */
  type(char: string) { const up = char.toUpperCase(); if (!this.risen || !up.trim()) return; const shown = this.keys.filter((k) => this.fits(k)), k = shown.find((q) => q.letter === up) ?? shown[this.turn++ % shown.length]; if (k.letter !== up) { k.letter = up; this.write(this.keys.indexOf(k), up); this.upload(); } this.pop(k); }
  /** Lets a click make a sound outside. */
  onPop: (letter: string) => void = () => undefined;
  private pop(k: Flyer) {
    if (!this.risen) return; const w = this.canvas.clientWidth, h = this.canvas.clientHeight; this.onPop(k.letter); k.lit = 1; const m = this.moves, up = Math.min(w, 900) * 0.24, round = Math.PI * 2 * (k.x < 0 ? 1 : -1); m.drop(k); k.grow = 1; k.spin = [0, 0, 0];
    m.add(k, k.pos[2], up, 0.16, quart, (v) => { k.pos[2] = v; }); m.add(k, up, 0, 0.9, elastic(0.45), (v) => { k.pos[2] = v; }, 0.16); m.add(k, 0, round, 0.85, quart, (v) => { k.spin[1] = v === round ? 0 : v; });
    for (let i = 0; i < 5; i++) { const a = (i / 5) * 6.283; this.liquid.push(0.5 + (k.x * this.reach()[0]) / w, 0.5 + (k.y * this.reach()[1]) / h, Math.cos(a) * 1.5, Math.sin(a) * 1.5, 0.0035); }
  }
  private nearest(cx: number, cy: number) { const r = this.canvas.getBoundingClientRect(), x = cx - r.left - r.width / 2, y = r.height / 2 - (cy - r.top); return this.keys.find((k) => this.fits(k) && Math.hypot(k.pos[0] - x, k.pos[1] - y) < k.size * this.unit() * 0.62) ?? null; }

  private unit() { return Math.max(58, Math.min(132, this.canvas.clientWidth * 0.088)); }
  private reach(): [number, number] { return [Math.min(this.canvas.clientWidth / 2 - this.unit() * 0.45, 760), this.canvas.clientHeight / 2 - this.unit() * 0.35]; }
  private fits(k: Flyer) { return !k.wide || this.canvas.clientWidth > 820; }

  private frame(dt: number) {
    const { gl, canvas, program: p } = this; this.time += dt; this.moves.step(dt); this.alpha = mix(this.alpha, 1, 1 - Math.exp(-dt * 3)); this.slow = mix(this.slow, dt > 0.03 ? 1 : 0, 0.02); if (this.slow > 0.6 && this.scale > 0.45) { this.scale *= 0.75; this.slow = 0; }
    const w = canvas.clientWidth || 1, h = canvas.clientHeight || 1, ratio = Math.min(window.devicePixelRatio || 1, 1.6) * this.scale, W = Math.round(w * ratio), H = Math.round(h * ratio); if (canvas.width !== W || canvas.height !== H) { canvas.width = W; canvas.height = H; }
    // Left alone, the metal still moves a little.
    if (!this.pointer.live) { const a = this.time * 0.6; this.liquid.push(0.5 + Math.cos(a) * 0.36, 0.5 + Math.sin(a * 1.31) * 0.34, -Math.sin(a) * 0.05, Math.cos(a * 1.31) * 0.05, 0.008); }
    const dark = document.documentElement.classList.contains("dark"), moon = light("--app-moon", "#e3203f"), accent = moon, white = dark ? 1 : 1.1; this.liquid.step(Math.min(dt, 0.033), w / h);
    gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); this.liquid.draw(W, H, moon, accent, white, this.alpha);
    const fov = 0.6, far = h / 2 / Math.tan(fov / 2), eye: Vec3 = [0, 0, far], view = multiply(perspective(fov, w / h, far * 0.1, far * 4), new Float32Array([1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, -far, 1])), unitSize = this.unit(), [rx, ry] = this.reach();
    gl.enable(gl.DEPTH_TEST); gl.enable(gl.CULL_FACE); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); p.use(); gl.uniformMatrix4fv(p.at("uView"), false, view); gl.uniform3fv(p.at("uEye"), eye); gl.uniform1i(p.at("uStudio"), 0); gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, this.faces); gl.activeTexture(gl.TEXTURE0); gl.uniform1i(p.at("uFaces"), 1); gl.uniform3fv(p.at("uMoon"), moon); gl.uniform3fv(p.at("uAccent"), accent); gl.uniform1f(p.at("uWhite"), white * 1.1); gl.bindVertexArray(this.vao);
    this.keys.forEach((k, i) => {
      k.y = w > 820 ? k.high : k.low; if (!this.fits(k) || k.grow < 0.01) return; k.lit *= Math.exp(-dt * 1.8);
      // Aside for the mouse, then back on a spring.
      const fx = k.x * rx * k.grow, fy = k.y * ry * k.grow, dx = fx + k.off.x - this.pointer.x, dy = fy + k.off.y - this.pointer.y, d = Math.hypot(dx, dy), push = this.pointer.live ? Math.max(0, 1 - d / (unitSize * 2.1)) * 2600 : 0; k.off.vx += ((dx / (d || 1)) * push - k.off.x * 60 - k.off.vx * 9) * dt; k.off.vy += ((dy / (d || 1)) * push - k.off.y * 60 - k.off.vy * 9) * dt; k.off.x += k.off.vx * dt; k.off.y += k.off.vy * dt;
      const t = this.time, s = k.seed; k.pos[0] = fx + k.off.x + Math.sin(t * 0.8 + s) * 5; k.pos[1] = fy + k.off.y + Math.sin(t * 1.1 + s * 2) * 9;
      const ax = -0.34 + Math.sin(t * 0.7 + s) * 0.1 + k.spin[0] - k.off.y * 0.006 + k.y * 0.22, ay = -k.x * 0.38 + Math.cos(t * 0.6 + s) * 0.12 + k.spin[1] + k.off.x * 0.006, az = k.tilt + k.spin[2], [cx, sx, cy, sy, cz, sz] = [Math.cos(ax), Math.sin(ax), Math.cos(ay), Math.sin(ay), Math.cos(az), Math.sin(az)];
      gl.uniformMatrix3fv(p.at("uTurn"), false, new Float32Array([cy * cz, sx * sy * cz + cx * sz, -cx * sy * cz + sx * sz, -cy * sz, -sx * sy * sz + cx * cz, cx * sy * sz + sx * cz, sy, -sx * cy, cx * cy])); gl.uniform3fv(p.at("uAt"), k.pos); gl.uniform1f(p.at("uSize"), k.size * unitSize * Math.max(0.02, k.grow)); gl.uniform2f(p.at("uCell"), i % 4, Math.floor(i / 4)); gl.uniform1f(p.at("uLit"), k.lit); gl.uniform1f(p.at("uAlpha"), this.alpha * Math.min(1, k.grow * 3)); gl.drawElements(gl.TRIANGLES, this.count, gl.UNSIGNED_SHORT, 0);
    });
    gl.bindVertexArray(null); gl.disable(gl.BLEND);
  }

  private write(i: number, letter: string) { const g = this.sheet.getContext("2d")!, x = (i % 4) * 128, y = Math.floor(i / 4) * 128; g.fillStyle = "#000"; g.fillRect(x, y, 128, 128); g.fillStyle = "#fff"; g.font = `900 ${letter.length > 1 ? 40 : 86}px Anybody, "Arial Black", sans-serif`; g.textAlign = "center"; g.fillText(letter, x + 64, y + 94); }
  private upload() { const { gl } = this; gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, this.faces); gl.texImage2D(gl.TEXTURE_2D, 0, gl.R8, gl.RED, gl.UNSIGNED_BYTE, this.sheet); gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); gl.activeTexture(gl.TEXTURE0); }

  /** One key cap, z towards you: rounded rings from the open foot to the hollow top. */
  private cap(): [WebGLVertexArrayObject, number] {
    const { gl } = this, rings = [[0.3, -0.37, 0.1, -1], [0.49, -0.36, 0.11, -0.45], [0.5, -0.32, 0.12, 0], [0.445, 0.18, 0.15, 0.12], [0.42, 0.255, 0.16, 0.42], [0.385, 0.297, 0.165, 0.8], [0.35, 0.305, 0.16, 1]], around = 7, p: number[] = [], n: number[] = [], index: number[] = [], m = 4 * (around + 1);
    for (const [half, z, radius, up] of rings) for (let q = 0; q < 4; q++) for (let i = 0; i <= around; i++) { const a = ((q + i / around) * Math.PI) / 2, sx = q === 0 || q === 3 ? 1 : -1, sy = q < 2 ? 1 : -1, side = Math.sqrt(Math.max(0, 1 - up * up)); p.push(sx * (half - radius) + Math.cos(a) * radius, sy * (half - radius) + Math.sin(a) * radius, z); n.push(Math.cos(a) * side, Math.sin(a) * side, up); }
    for (let r = 0; r < rings.length - 1; r++) for (let i = 0; i < m; i++) { const a = r * m + i, b = r * m + ((i + 1) % m); index.push(a, b, a + m, b, b + m, a + m); }
    for (const [ring, z, up] of [[0, -0.37, -1], [rings.length - 1, 0.29, 1]]) { const c = p.length / 3; p.push(0, 0, z); n.push(0, 0, up); for (let i = 0; i < m; i++) { const a = ring * m + i, b = ring * m + ((i + 1) % m); if (up > 0) index.push(a, b, c); else index.push(b, a, c); } }
    const vao = gl.createVertexArray()!; gl.bindVertexArray(vao); [p, n].forEach((data, i) => { gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(data), gl.STATIC_DRAW); gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, 3, gl.FLOAT, false, 0, 0); }); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(index), gl.STATIC_DRAW); gl.bindVertexArray(null); return [vao, index.length];
  }
}

import { animate, reducedMotion } from "../scene/ticker";
import type { Locale } from "../lib/i18n";
import { clamp, context, light, LIGHT, loadMesh, lookAt, mix, multiply, perspective, programs, studio, UNPACK, type Program, type Source, type Vec3 } from "./gl";
import { Hand, JOINTS } from "./hands";
import { fingerFor, HOME, INDEX, jamo, KEYS, PITCH, Print, WIDTH, type Stroke } from "./keys";

/**
 * A keyboard that lies in front of you, drawn live: black keys, light running
 * between them from every key you press, and two hands of liquid chrome that
 * already wait above the letter that comes next.
 */
const KEY_VERTEX = `
in vec3 aEdge; in vec4 aRing; in vec4 iPlace; in vec4 iState; in vec2 iCell;
uniform mat4 uView; out vec3 vP; out vec3 vN; out vec2 vFace; out vec4 vState; out vec2 vCell; out float vTop;
void main() {
  // aEdge: direction from the corner; aRing: inset, height, corner radius, how much the surface faces up.
  vec2 corner = sign(aEdge.xz) * (iPlace.zw - aRing.x - aRing.z), p = corner + aEdge.xz * aRing.z * step(0.5, abs(aEdge.y - 1.0));
  if (aEdge.y > 0.5) p = vec2(0.0);
  float dish = aRing.w > 0.95 ? -0.55 * (1.0 - pow(clamp(abs(p.x) / max(iPlace.z - 2.6, 1.0), 0.0, 1.0), 2.0)) : 0.0;
  vP = vec3(iPlace.x + p.x, aRing.y + dish - iState.x * 3.3, iPlace.y + p.y);
  vec3 n = aEdge.y > 0.5 ? vec3(0.0, 1.0, 0.0) : normalize(vec3(aEdge.x * (1.0 - aRing.w), aRing.w + 0.02, aEdge.z * (1.0 - aRing.w)));
  if (aRing.w > 0.95) n = normalize(vec3(-p.x * 0.016, 1.0, 0.0));
  vN = n; vFace = p; vState = iState; vCell = iCell; vTop = aRing.w; gl_Position = uView * vec4(vP, 1.0);
}`;
const KEY_FRAGMENT = `${LIGHT}
in vec3 vP; in vec3 vN; in vec2 vFace; in vec4 vState; in vec2 vCell; in float vTop; out vec4 color;
uniform vec3 uEye; uniform vec3 uBody; uniform vec3 uInk; uniform vec3 uAccent; uniform sampler2D uFaces; uniform vec4 uTips[10]; uniform float uAlpha; uniform float uOver;
void main() {
  vec3 n = normalize(vN), v = normalize(uEye - vP), r = reflect(-v, n); float edge = pow(1.0 - max(dot(n, v), 0.0), 5.0);
  float shade = 1.0; for (int i = 0; i < 10; i++) { vec2 d = vP.xz - uTips[i].xy - vec2(1.5, 3.0); shade *= 1.0 - 0.62 * uTips[i].w * exp(-dot(d, d) / (46.0 + uTips[i].z * 9.0)); }
  vec3 soft = studio(n, 6.0), c = uBody * (soft * 0.9 + 0.12) * shade; c += studio(r, 4.6) * (0.04 + 0.55 * edge) * mix(0.4, 1.0, shade);
  // Light that leaks out between the keys climbs their sides.
  float side = (1.0 - vTop) * smoothstep(1.0, -7.0, vP.y); c += uAccent * (0.05 + vState.y * 2.2) * side;
  vec2 uv = vFace / ${PITCH.toFixed(2)} * 0.9 + 0.5; float ink = 0.0; if (vTop > 0.9 && all(greaterThan(uv, vec2(0.0))) && all(lessThan(uv, vec2(1.0)))) ink = texture(uFaces, (vCell + uv) / 8.0).r;
  // Second time round, only the letters are drawn, on top of the glass hands.
  if (uOver > 0.0) { color = vec4(film(uInk), 1.0) * ink * uOver * uAlpha; return; }
  c = mix(c, uInk * mix(0.62, 1.0, shade) + uAccent * vState.z * 0.4, ink); float glow = vTop > 0.6 ? 1.0 : 0.0;
  c += uAccent * glow * (vState.y * 0.55 + vState.z * 0.42) * (1.0 - ink); c = mix(c, vec3(1.0, 0.09, 0.1) * 0.8, vState.w * glow * (1.0 - ink) * 0.8);
  color = vec4(film(c * 1.15), 1.0) * uAlpha;
}`;
const PLATE_VERTEX = `in vec2 aEdge; uniform mat4 uView; uniform vec2 uHalf; out vec3 vP; void main() { vP = vec3(aEdge.x * uHalf.x, -8.0, aEdge.y * uHalf.y); gl_Position = uView * vec4(vP, 1.0); }`;
const PLATE_FRAGMENT = `${LIGHT}
in vec3 vP; out vec4 color; uniform vec3 uEye; uniform vec2 uBoard; uniform vec3 uAccent; uniform vec3 uBody; uniform vec4 uWaves[12]; uniform float uAlpha;
void main() {
  vec2 q = abs(vP.xz) - uBoard + 9.0; float d = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - 9.0;
  // Outside the frame: a soft shadow and the glow the board throws on the desk.
  float out1 = max(d, 0.0), waves = 0.0; for (int i = 0; i < 12; i++) { float age = uWaves[i].z, far = distance(vP.xz, uWaves[i].xy); waves += uWaves[i].w * exp(-pow((far - age * 260.0) / 15.0, 2.0)) * exp(-age * 3.4); waves += uWaves[i].w * exp(-far * far / 260.0) * exp(-age * 7.0) * 1.4; }
  vec3 c; float a;
  if (d > 0.0) { a = exp(-out1 / 13.0) * 0.5; c = uAccent * (0.09 + waves * 0.42) * exp(-out1 / 15.0); color = vec4(film(c) * 0.9, a) * uAlpha; return; }
  // The frame is a rounded chrome lip.
  float lip = smoothstep(-5.2, -0.4, d); vec2 g = q.x > 0.0 && q.y > 0.0 ? normalize(q) : (q.x > q.y ? vec2(1.0, 0.0) : vec2(0.0, 1.0)); g *= sign(vP.xz); float s = (d + 2.7) / 2.7;
  vec3 v = normalize(uEye - vP), n = normalize(vec3(g.x * s, 1.05 - abs(s) * 0.75, g.y * s)); vec3 metal = studio(reflect(-v, n), 0.8) * 0.95;
  c = mix(uBody * 0.12 + uAccent * (0.05 + waves * 1.9), metal, step(-5.4, d)); a = smoothstep(0.0, -0.7, d); color = vec4(film(c), 1.0) * a * uAlpha;
}`;
const HAND_VERTEX = `${UNPACK}
in vec3 aPosition; in vec2 aNormal; in uvec4 aJoints; in vec4 aWeights; uniform mat4 uView; uniform vec4 uBones[${JOINTS * 3}]; uniform float uSide; uniform float uReach; out vec3 vP; out vec3 vN;
void main() {
  vec4 p = vec4(aPosition * uReach, 1.0); vec3 n = unpack(aNormal), P = vec3(0.0), N = vec3(0.0);
  for (int k = 0; k < 4; k++) { int j = int(aJoints[k]) * 3; vec4 a = uBones[j], b = uBones[j + 1], c = uBones[j + 2]; P += aWeights[k] * vec3(dot(a, p), dot(b, p), dot(c, p)); N += aWeights[k] * vec3(dot(a.xyz, n), dot(b.xyz, n), dot(c.xyz, n)); }
  P.x *= uSide; N.x *= uSide; vP = P; vN = N; gl_Position = uView * vec4(P, 1.0);
}`;
const HAND_FRAGMENT = `${LIGHT}
in vec3 vP; in vec3 vN; out vec4 color; uniform vec3 uEye; uniform vec3 uAccent; uniform vec4 uGlow; uniform float uAlpha; uniform float uSolid;
void main() {
  vec3 n = normalize(vN), v = normalize(uEye - vP); float f = 1.0 - abs(dot(n, v)), rim = pow(f, 2.2); vec3 shine = studio(reflect(-v, n), 2.3);
  vec3 c = shine * mix(0.62, 1.05, rim) + uAccent * uGlow.w * exp(-dot(vP - uGlow.xyz, vP - uGlow.xyz) / 190.0) * 1.5;
  // Liquid: clear where you look straight through it, bright metal where it curves away.
  float a = clamp(uSolid + rim * 0.95 + dot(shine, vec3(0.33)) * 0.26, 0.0, 0.97) * (1.0 - smoothstep(72.0, 116.0, vP.z)) * uAlpha; color = vec4(film(c) * a, a);
}`;

const SOURCES = { key: [KEY_VERTEX, KEY_FRAGMENT, ["aEdge", "aRing", "iPlace", "iState", "iCell"]], plate: [PLATE_VERTEX, PLATE_FRAGMENT, ["aEdge"]], hand: [HAND_VERTEX, HAND_FRAGMENT, ["aPosition", "aNormal", "aJoints", "aWeights"]] } satisfies Record<string, Source>;

/** Seen from this high up, a finger looks right when it lands this far in front of the middle of its key, in millimetres. */
const REACH = 8;

interface Wave { x: number; z: number; age: number; power: number }
export interface BoardOptions { hands?: boolean; locale: Locale; /** A keyboard to show instead of the usual one of the language. */ print?: Print; /** Camera height above the desk, 0 flat to 1 from above. */ from?: number; onKey?: (code: string) => void }

export class Board {
  private gl: WebGL2RenderingContext;
  private print: Print;
  private left: Hand | null = null;
  private right: Hand | null = null;
  private parts!: { key: Program; plate: Program; hand: Program; keyVao: WebGLVertexArrayObject; plateVao: WebGLVertexArrayObject; handVao: WebGLVertexArrayObject | null; keyCount: number; handCount: number; reach: number; state: WebGLBuffer; faces: WebGLTexture };
  private state = new Float32Array(KEYS.length * 4);
  private down = new Set<number>();
  private next: number[] = [];
  private waves: Wave[] = [];
  private glow: [number, number, number, number] = [0, 0, 0, 0];
  private glowTo = 0;
  private colors!: { moon: Vec3; ink: Vec3; body: Vec3; accent: Vec3 };
  private pointer = { x: 0, y: 0, tx: 0, ty: 0 };
  private alpha = 0;
  private lastHand: 0 | 1 = 0;
  private slow = 0;
  private scale = 1;
  private stop: () => void = () => undefined;
  private onTheme = () => { this.paint(); this.faces(); if (reducedMotion()) this.frame(0.016); };
  private onMove = (e: PointerEvent) => { if (e.pointerType !== "touch") { this.pointer.tx = e.clientX / window.innerWidth - 0.5; this.pointer.ty = e.clientY / window.innerHeight - 0.5; } };
  private visible = true;
  /** Fades in, or fades out and rests. */
  show(on: boolean) { this.visible = on; if (reducedMotion()) this.frame(0.016); }

  static async create(canvas: HTMLCanvasElement, options: BoardOptions): Promise<Board | null> { const gl = context(canvas); if (!gl) return null; if (options.hands) void loadMesh("/3d/hand.mesh").catch(() => undefined); try { return new Board(canvas, gl, options, await programs(gl, SOURCES)); } catch { return null; } }

  private constructor(private canvas: HTMLCanvasElement, gl: WebGL2RenderingContext, private options: BoardOptions, ready: Record<"key" | "plate" | "hand", Program>) {
    this.gl = gl; this.print = options.print ?? new Print(options.locale); this.paint(); this.build(ready); this.faces(); this.relearn();
    window.addEventListener("themechange", this.onTheme); window.addEventListener("pointermove", this.onMove, { passive: true });
    if (options.hands) void loadMesh("/3d/hand.mesh").then((m) => {
      if (gl.isContextLost()) return; const vao = gl.createVertexArray()!; gl.bindVertexArray(vao); const put = (i: number, data: BufferSource, n: number, type: number, norm: boolean, whole = false) => { gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW); gl.enableVertexAttribArray(i); if (whole) gl.vertexAttribIPointer(i, n, type, 0, 0); else gl.vertexAttribPointer(i, n, type, norm, 0, 0); };
      put(0, m.position as BufferSource, 3, gl.SHORT, true); put(1, m.normal as BufferSource, 2, gl.BYTE, true); put(2, m.joints as BufferSource, 4, gl.UNSIGNED_BYTE, false, true); put(3, m.weights as BufferSource, 4, gl.UNSIGNED_BYTE, true); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, m.index as BufferSource, gl.STATIC_DRAW); gl.bindVertexArray(null);
      const rest = (side: 0 | 1) => HOME[side].map((code, f): Vec3 => { const k = KEYS[INDEX.get(code)!], s = side ? 1 : -1; return f ? [k.x * s, 0, k.z + REACH] : [21, 0, k.z - 1]; });
      this.left = new Hand(rest(0)); this.right = new Hand(rest(1)); Object.assign(this.parts, { handVao: vao, handCount: m.count, reach: m.reach * 1000 }); if (reducedMotion()) this.frame(0.016);
    }).catch(() => undefined);
    if (reducedMotion()) { this.alpha = 1; this.frame(0.016); } else this.stop = animate(canvas, (dt) => this.frame(dt));
  }

  destroy() { this.stop(); window.removeEventListener("themechange", this.onTheme); window.removeEventListener("pointermove", this.onMove); this.gl.getExtension("WEBGL_lose_context")?.loseContext(); }

  // --- what happens on it -----------------------------------------------------
  speak(locale: Locale) { if (locale === this.print.locale) return; this.print = new Print(locale); this.relearn(); this.faces(); }
  /** Chrome and Edge can say what is printed on the real keyboard. */
  private relearn() { const print = this.print, kb = (navigator as Navigator & { keyboard?: { getLayoutMap?: () => Promise<Map<string, string>> } }).keyboard; if (print.byPlace || ["uk", "ko"].includes(print.locale)) return; void kb?.getLayoutMap?.().then((map) => { let news = false; for (const [code, char] of map) if (INDEX.has(code) && char.length === 1) news = print.learn(code, char) || news; if (news && print === this.print) this.faces(); }).catch(() => undefined); }

  press(code: string) {
    const i = INDEX.get(code); if (i === undefined) return; const k = KEYS[i]; this.down.add(i);
    this.waves.unshift({ x: k.x, z: k.z, age: 0, power: 1 }); this.waves.length = Math.min(this.waves.length, 12);
    const [own, finger] = fingerFor(code), side = code === "Space" ? (this.lastHand ? 0 : 1) : own; if (code !== "Space" && finger) this.lastHand = side;
    this.hand(side)?.strike(finger, this.spot(i, side, finger)); if (reducedMotion()) this.frame(0.05);
  }
  release(code: string) { const i = INDEX.get(code); if (i === undefined) return; this.down.delete(i); const [side, finger] = fingerFor(code); this.hand(side)?.release(finger); if (code === "Space") this.hand(side ? 0 : 1)?.release(finger); if (reducedMotion()) this.frame(0.05); }
  releaseAll() { this.down.clear(); }

  /** The character that comes next: its key lights up and the right finger moves over it. */
  expect(char: string | null, step = 0) { const s = char ? this.print.strokes(char)[step] ?? null : null; this.point(s); }
  /** How many key presses of a half-made Korean syllable are already in place; 0 when it is finished or wrong. */
  progress(goal: string, now: string) { const a = jamo(goal), b = jamo(now); return a !== b && a.startsWith(b) ? b.length : 0; }
  /** Marks a key as the wrong one. */
  flaw(code: string) { const i = INDEX.get(code); if (i !== undefined) this.state[i * 4 + 3] = 1; }
  private point(s: Stroke | null) {
    this.next = []; this.left?.hover(-1, null); this.right?.hover(-1, null); this.glowTo = 0; if (!s) return;
    const i = INDEX.get(s.code); if (i === undefined) return; this.next.push(i); const [own, finger] = fingerFor(s.code), side = s.code === "Space" ? (this.lastHand ? 0 : 1) : own, at = this.spot(i, side, finger); this.hand(side)?.hover(finger, at);
    this.glow = [at[0] * (side ? 1 : -1), 12, at[2], this.glow[3]]; this.glowTo = 1;
    if (s.shift) { const code = side ? "ShiftLeft" : "ShiftRight", j = INDEX.get(code)!; this.next.push(j); this.hand(side ? 0 : 1)?.hover(4, this.spot(j, side ? 0 : 1, 4)); }
    if (s.alt) { const j = INDEX.get("AltRight")!; this.next.push(j); this.right?.hover(0, this.spot(j, 1, 0)); }
  }
  private hand(side: 0 | 1) { return side ? this.right : this.left; }
  private spot(i: number, side: 0 | 1, finger: number): Vec3 { const k = KEYS[i], s = side ? 1 : -1; let x = k.x * s; if (k.code === "Space") x = 21; else if (k.w > 1.6) x = clamp(x, k.x * s - (k.w - 1) * 7, k.x * s - (k.w - 1) * 5); return [x, 0, k.z + (finger ? REACH : -1)]; }

  /** Which key is under a point of the canvas. */
  pick(cx: number, cy: number): string | null {
    const r = this.canvas.getBoundingClientRect(), nx = ((cx - r.left) / r.width) * 2 - 1, ny = 1 - ((cy - r.top) / r.height) * 2, m = this.camera(r.width / r.height), t = Math.tan(m.fov / 2), z = [0, 1, 2].map((i) => m.eye[i] - m.at[i]) as Vec3, l = Math.hypot(...z), b = z.map((v) => v / l) as Vec3, x: Vec3 = [b[2] / Math.hypot(b[0], b[2]), 0, -b[0] / Math.hypot(b[0], b[2])], y: Vec3 = [b[1] * x[2] - b[2] * x[1], b[2] * x[0] - b[0] * x[2], b[0] * x[1] - b[1] * x[0]];
    const d = [0, 1, 2].map((i) => x[i] * nx * t * (r.width / r.height) + y[i] * ny * t - b[i]), k = -m.eye[1] / d[1], px = m.eye[0] + d[0] * k, pz = m.eye[2] + d[2] * k;
    return KEYS.find((q) => Math.abs(px - q.x) < (q.w * PITCH) / 2 && Math.abs(pz - q.z) < PITCH / 2)?.code ?? null;
  }

  // --- how it is drawn --------------------------------------------------------
  private paint() { const dark = document.documentElement.classList.contains("dark"), body = light(dark ? "--app-field" : "--app-canvas-soft", "#190b0f"); this.colors = { moon: light("--app-moon", "#e3203f"), ink: light("--app-ink", "#fdf3f0"), accent: light("--app-moon", "#e3203f"), body: dark ? (body.map((v) => v * 0.62 + 0.0016) as Vec3) : body }; }

  private build({ key, plate, hand }: Record<"key" | "plate" | "hand", Program>) {
    const { gl } = this;
    // One key cap: rounded rings from the foot to the rim, closed by a slightly hollow top.
    const rings = [[0.45, -8, 1.3, 0.02], [1.2, -1.7, 2.2, 0.16], [1.75, -0.5, 2.6, 0.62], [2.6, 0, 3, 1]], around = 6, edge: number[] = [], ring: number[] = [], index: number[] = [], n = 4 * (around + 1);
    rings.forEach((g) => { for (let q = 0; q < 4; q++) for (let i = 0; i <= around; i++) { const a = ((q + i / around) * Math.PI) / 2, e = 1e-4, sx = q === 0 || q === 3 ? e : -e, sz = q < 2 ? e : -e; edge.push(Math.cos(a) + sx, 0, Math.sin(a) + sz); ring.push(...g); } });
    for (let r = 0; r < rings.length - 1; r++) for (let i = 0; i < n; i++) { const a = r * n + i, b = r * n + ((i + 1) % n), c = a + n, d = b + n; index.push(a, c, b, b, c, d); }
    const center = rings.length * n; edge.push(0, 1, 0); ring.push(0, 0, 0, 1); for (let i = 0; i < n; i++) index.push((rings.length - 1) * n + i, center, (rings.length - 1) * n + ((i + 1) % n));
    const vao = gl.createVertexArray()!; gl.bindVertexArray(vao); const buffer = (i: number, data: Float32Array, size: number, each = 0, usage: number = gl.STATIC_DRAW) => { const b = gl.createBuffer()!; gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, data as BufferSource, usage); gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, size, gl.FLOAT, false, 0, 0); if (each) gl.vertexAttribDivisor(i, each); return b; };
    buffer(0, new Float32Array(edge), 3); buffer(1, new Float32Array(ring), 4); buffer(2, new Float32Array(KEYS.flatMap((k) => [k.x, k.z, (k.w * PITCH) / 2 - 0.35, PITCH / 2 - 0.35])), 4, 1); const state = buffer(3, this.state, 4, 1, gl.DYNAMIC_DRAW); buffer(4, new Float32Array(KEYS.flatMap((_, i) => [i % 8, Math.floor(i / 8)])), 2, 1);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(index), gl.STATIC_DRAW);
    const plateVao = gl.createVertexArray()!; gl.bindVertexArray(plateVao); buffer(0, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), 2); gl.bindVertexArray(null);
    this.parts = { key, plate, hand, keyVao: vao, plateVao, handVao: null, keyCount: index.length, handCount: 0, reach: 1, state, faces: gl.createTexture()! };
    gl.activeTexture(gl.TEXTURE1); gl.activeTexture(gl.TEXTURE0); studio(gl);
  }

  /** The letters, drawn once per layout into one texture. */
  private faces() {
    const { gl } = this, s = 128, c = document.createElement("canvas"); c.width = c.height = s * 8; const g = c.getContext("2d")!; g.fillStyle = "#000"; g.fillRect(0, 0, c.width, c.height); g.fillStyle = "#fff"; g.textAlign = "center"; g.textBaseline = "alphabetic"; const face = getComputedStyle(document.documentElement).getPropertyValue("--text-face") || "sans-serif";
    KEYS.forEach((k, i) => { const char = this.print.face.get(k.code) ?? "", label = k.label ?? char.toLocaleUpperCase(this.print.locale === "tr" ? "tr" : undefined), x = ((i % 8) + 0.5) * s, y = (Math.floor(i / 8) + 0.5) * s, big = k.label === undefined; if (!label) return; g.font = `600 ${big ? (label.length > 1 ? 40 : 54) : k.code === "Backspace" ? 50 : 27}px ${face}`; g.fillText(label === "SS" ? "ß" : label, x, y + (big ? 19 : 10)); if (k.code === "KeyF" || k.code === "KeyJ") g.fillRect(x - 13, y + 38, 26, 5); });
    gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, this.parts.faces); gl.texImage2D(gl.TEXTURE_2D, 0, gl.R8, gl.RED, gl.UNSIGNED_BYTE, c); gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
    const more = gl.getExtension("EXT_texture_filter_anisotropic"); if (more) gl.texParameterf(gl.TEXTURE_2D, more.TEXTURE_MAX_ANISOTROPY_EXT, 6); gl.activeTexture(gl.TEXTURE0);
  }

  private camera(aspect: number) {
    const hands = !!this.options.hands, from = this.options.from ?? 0.68, tilt = mix(0.35, 1.45, from) - this.pointer.y * 0.06, turnBy = this.pointer.x * 0.12, need = WIDTH * PITCH + 34, fov = hands ? 0.56 : 0.44, depth = hands ? 150 : 118;
    // Far enough away for the whole board to fit, whichever side is the tight one.
    const far = Math.max(need / (2 * Math.tan(fov / 2) * aspect) + 40, (depth * Math.sin(tilt) + 26) / (2 * Math.tan(fov / 2)) + 20), at: Vec3 = [0, 0, hands ? 26 : 2];
    return { fov, at, eye: [at[0] + Math.sin(turnBy) * Math.cos(tilt) * far, Math.sin(tilt) * far, at[2] + Math.cos(turnBy) * Math.cos(tilt) * far] as Vec3 };
  }

  private frame(dt: number) {
    const { gl, canvas, parts, colors } = this, want = this.visible ? 1 : 0; this.alpha = reducedMotion() ? want : mix(this.alpha, want, 1 - Math.exp(-dt * 5)); if (this.alpha < 0.004 && !want) { if (this.alpha) { gl.clear(gl.COLOR_BUFFER_BIT); this.alpha = 0; } return; }
    // A computer that can't keep up gets a smaller picture, not a slower one.
    this.slow = mix(this.slow, dt > 0.03 ? 1 : 0, 0.02); if (this.slow > 0.6 && this.scale > 0.55) { this.scale *= 0.8; this.slow = 0; }
    const w = canvas.clientWidth || 1, h = canvas.clientHeight || 1, ratio = Math.min(window.devicePixelRatio || 1, 2) * this.scale, W = Math.round(w * ratio), H = Math.round(h * ratio); if (canvas.width !== W || canvas.height !== H) { canvas.width = W; canvas.height = H; }
    const k = (rate: number) => 1 - Math.exp(-dt * rate); this.pointer.x = mix(this.pointer.x, this.pointer.tx, k(4)); this.pointer.y = mix(this.pointer.y, this.pointer.ty, k(4)); this.glow[3] = mix(this.glow[3], this.glowTo, k(14));
    KEYS.forEach((_, i) => { const o = i * 4, on = this.down.has(i), s = this.state; s[o] = mix(s[o], on ? 1 : 0, k(on ? 60 : 26)); s[o + 1] = on ? 1 : s[o + 1] * Math.exp(-dt * 5.5); s[o + 2] = mix(s[o + 2], this.next.includes(i) ? 1 : 0, k(18)); s[o + 3] *= Math.exp(-dt * 4); });
    for (const v of this.waves) v.age += dt; this.waves = this.waves.filter((v) => v.age < 1.6); this.left?.update(dt); this.right?.update(dt);

    gl.viewport(0, 0, W, H); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    const cam = this.camera(w / h), view = multiply(perspective(cam.fov, w / h, 40, 2400), lookAt(cam.eye, cam.at)), dark = document.documentElement.classList.contains("dark"), common = (p: Program) => { p.use(); gl.uniformMatrix4fv(p.at("uView"), false, view); gl.uniform3fv(p.at("uEye"), cam.eye); gl.uniform1i(p.at("uStudio"), 0); gl.uniform3fv(p.at("uMoon"), colors.moon); gl.uniform1f(p.at("uWhite"), dark ? 1 : 1.25); gl.uniform1f(p.at("uAlpha"), this.alpha); gl.uniform3fv(p.at("uAccent"), colors.accent); gl.uniform3fv(p.at("uBody"), colors.body); };
    const half = [(WIDTH * PITCH) / 2 + 8, (5 * PITCH) / 2 + 9]; common(parts.plate); gl.disable(gl.DEPTH_TEST); gl.uniform2f(parts.plate.at("uHalf"), half[0] + 120, half[1] + 120); gl.uniform2f(parts.plate.at("uBoard"), half[0], half[1]); gl.uniform4fv(parts.plate.at("uWaves"), Array.from({ length: 12 }, (_, i) => { const v = this.waves[i]; return v ? [v.x, v.z, v.age, v.power] : [0, 0, 9, 0]; }).flat()); gl.bindVertexArray(parts.plateVao); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    common(parts.key); gl.enable(gl.DEPTH_TEST); gl.uniform1i(parts.key.at("uFaces"), 1); gl.uniform1f(parts.key.at("uOver"), 0); gl.uniform3fv(parts.key.at("uInk"), colors.ink); const tips = [this.left, this.right].flatMap((hand, s) => Array.from({ length: 5 }, (_, f) => { const t = hand?.tips[f]; return t ? [t[0] * (s ? 1 : -1), t[2], Math.max(t[1], 0), 1] : [0, 0, 0, 0]; })).flat(); gl.uniform4fv(parts.key.at("uTips"), tips);
    gl.bindVertexArray(parts.keyVao); gl.bindBuffer(gl.ARRAY_BUFFER, parts.state); gl.bufferSubData(gl.ARRAY_BUFFER, 0, this.state as BufferSource); gl.drawElementsInstanced(gl.TRIANGLES, parts.keyCount, gl.UNSIGNED_SHORT, 0, KEYS.length);
    if (parts.handVao && this.left && this.right) {
      common(parts.hand); gl.bindVertexArray(parts.handVao); gl.uniform1f(parts.hand.at("uReach"), parts.reach); gl.uniform1f(parts.hand.at("uSolid"), dark ? 0.22 : 0.3); gl.enable(gl.CULL_FACE);
      // Depth first, then colour: only the nearest surface shows, so crossing fingers stay clean.
      for (const pass of [0, 1]) { gl.colorMask(!!pass, !!pass, !!pass, !!pass); gl.depthMask(!pass); gl.depthFunc(pass ? gl.LEQUAL : gl.LESS); [this.left, this.right].forEach((hand, s) => { gl.cullFace(s ? gl.BACK : gl.FRONT); gl.uniform1f(parts.hand.at("uSide"), s ? 1 : -1); gl.uniform4fv(parts.hand.at("uBones"), hand.bones); gl.uniform4fv(parts.hand.at("uGlow"), this.glow); gl.drawElements(gl.TRIANGLES, parts.handCount, gl.UNSIGNED_SHORT, 0); }); }
      gl.colorMask(true, true, true, true); gl.depthMask(true); gl.disable(gl.CULL_FACE); gl.depthFunc(gl.LESS);
      gl.disable(gl.DEPTH_TEST); parts.key.use(); gl.uniform1f(parts.key.at("uOver"), dark ? 0.62 : 0.5); gl.bindVertexArray(parts.keyVao); gl.drawElementsInstanced(gl.TRIANGLES, parts.keyCount, gl.UNSIGNED_SHORT, 0, KEYS.length);
    }
    gl.bindVertexArray(null);
  }
}

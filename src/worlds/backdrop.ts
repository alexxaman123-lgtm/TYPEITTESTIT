import { programs, type Program, type Source } from "../chrome/gl";
import { BIRDS, Flock } from "./birds";
import { FLAKES, flakes } from "./flakes";
import { LOAD, type WorldName } from "./index";
import { COVER, film, lookNow, plate, type Look, type Plate, type View, type World, type WorldModule } from "./kit";

/**
 * Lays a world behind the goat. The world is painted on the side, as large as it needs to be,
 * and this puts it on the stage: quiet behind the text, with the ridge in front of it, and
 * growing out of the moon when it is new.
 */
const STAGE = `
in vec2 uv; out vec4 o; uniform sampler2D uWorld; uniform sampler2D uSoil; uniform sampler2D uNoise; uniform vec4 uStage; uniform vec4 uBand; uniform vec4 uHole; uniform vec4 uHill; uniform vec3 uGround; uniform vec3 uGroundLow; uniform vec3 uLine; uniform vec3 uEdge; uniform float uDay; uniform float uFlash; uniform float uTime; uniform float uFrom;
/* Blades of grass along the ridge: how much of this point they cover, and how far up it lies. */
vec2 blades(float x, float up, float size, float tall, float thick, float many, float seed) {
  vec2 best = vec2(0.0); if (up > tall || up < -3.0) return best; float at = floor(x / size);
  for (int i = -2; i <= 2; i++) { float k = at + float(i); vec4 r = fract(sin(vec4(12.99, 78.23, 39.35, 26.65) * (mod(k, many) + seed)) * 43758.5); float high = tall * (0.3 + 0.7 * r.x * r.x), t = clamp(up / high, 0.0, 1.0), lean = (r.y - 0.62) * tall * 0.75 + (sin(uTime * 1.9 + k * 0.21) + 0.5 * sin(uTime * 3.7 + k * 0.63)) * tall * 0.09, d = abs(x - (k + r.z) * size - lean * t * t), a = clamp((thick * (1.0 - t * 0.8) - d) / 0.9 + 0.5, 0.0, 1.0) * step(up, high); if (a > best.x) best = vec2(a, t); }
  return best;
}
void main() {
  vec2 p = vec2(uv.x, 1.0 - uv.y) * uStage.xy; vec3 c = texture(uWorld, uv).rgb; float q = (p.y - uBand.x) / uBand.y, quiet = uBand.z * exp(-q * q) * smoothstep(-0.16, 0.06, uv.x - uFrom), l = dot(c, vec3(0.3, 0.59, 0.11));
  // Text has to stay readable: behind it bright parts are dimmed (or, by day, dark parts lifted) as far as needed. They keep the colour of the light.
  float k = min(1.0, uBand.w / max(uDay > 0.5 ? 1.0 - l : l, 0.001)); c = uDay > 0.5 ? 1.0 - (1.0 - c) * mix(1.0, k, quiet) : mix(c, mix(c, uLine * l * 1.5, 0.75 * (1.0 - k)) * k, quiet);
  float y = uStage.w - texture(uSoil, vec2(uv.x, 0.5)).r, d = p.y - y, px = max(fwidth(d), 0.0001), lit = max(0.0, 1.0 - abs(p.x - uHill.x) / (uStage.x * 0.55)), solid = clamp(d / px + 0.5, 0.0, 1.0); vec3 soil = mix(uGround, uGroundLow, clamp((p.y - uStage.z + 60.0) / max(1.0, uStage.y - uStage.z + 60.0), 0.0, 1.0));
  if (uHill.z > 0.0) { vec2 g = blades(p.x + uHill.y, -d, 3.0, uHill.z, 0.9, 1500.0, 3.0), t = blades(p.x + uHill.y, -d, 25.0, uHill.z * 1.9, 0.75, 180.0, 1811.0); g = t.x > g.x ? vec2(t.x, t.y) : g; c = mix(c, mix(uGround, uLine, lit * (0.12 + 0.5 * g.y * g.y)), g.x * (1.0 - solid)); }
  if (uHill.w > 0.0) {
    // Snow on the ridge: the sun is behind it, so it glows only where the goat stands.
    float n = texture(uNoise, vec2((p.x + uHill.y) / 281.25, 0.3)).r * 0.7 + texture(uNoise, vec2((p.x + uHill.y) / 70.3125, 0.7)).g * 0.3, deep = uHill.w * (0.15 + 1.5 * n); soil = mix(soil, mix(uGround, uLine, 0.12 + 0.34 * lit) + uDay * 0.4 * (1.0 - lit * 0.4), smoothstep(deep, deep * 0.35, d));
  }
  c = mix(c, soil, solid); c = mix(c, uLine, lit * max(0.95 * clamp(1.5 - abs(d) / px, 0.0, 1.0), 0.16 * smoothstep(4.5, 2.0, abs(d))));
  c = mix(c, uEdge, uFlash) + (fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715)))) - 0.5) / 255.0;
  float a = 1.0; if (uHole.w > 0.0) { float n = texture(uNoise, p / 2300.0 + uTime * 0.02).r * 0.72 + texture(uNoise, p / 1100.0 - uTime * 0.03).g * 0.28, wide = uHole.w * 0.15, edge = length(p - uHole.xy) + (n - 0.5) * uHole.w * 2.2 - uHole.z, t = edge / wide;
    // The hole it opens has a lip of liquid chrome: a round rim that mirrors light and dark, and throws the theme's colour around it.
    a = smoothstep(1.02, 0.96, t); if (t > -1.0) { float bend = t / sqrt(max(1.0 - t * t, 0.02)), s = atan(bend) * 0.32 + 0.5 + (n - 0.5) * 0.9 + p.x * 0.0007, v = smoothstep(0.12, 0.2, s) * smoothstep(0.42, 0.3, s) + 0.55 * smoothstep(0.55, 0.62, s) * smoothstep(0.86, 0.7, s); c = mix(c, vec3(0.05 + v) + uLine * (0.12 + 0.5 * smoothstep(0.35, 0.95, abs(t))), smoothstep(-1.0, -0.92, t)); }
    float halo = exp(-max(t - 1.0, 0.0) * 0.42) * 0.55 * (1.0 - a); o = vec4(c * a + uLine * halo, max(a, halo * 0.5)); return; }
  o = vec4(c, a);
}`;
const SHARED = { stage: [COVER, STAGE, []], birds: BIRDS, flakes: FLAKES } satisfies Record<string, Source>;

interface Layer { name: WorldName; module: WorldModule; world: World; plate: Plate | null; age: number; open: number }
export interface Front {
  /** Height of the ridge, where its base line lies, where the goat stands, how far the ground has moved. */
  level: number; top: number; goatX: number; origin: number;
  /** The text: middle, height, how much it is there, and from where across the stage (0 to 1): before a test it begins in the middle. */
  text: { y: number; h: number; on: number; from: number };
  ground: number[]; groundLow: number[]; line: number[]; edge: number[]; flash: number; still: boolean; typing: boolean; ratio: number;
}

export class Backdrop {
  private shared: Record<keyof typeof SHARED, Program> | null = null;
  /** Programs of every place visited so far, so that going back is quick. */
  private kits = new Map<WorldName, Record<string, Program>>();
  private now: Layer | null = null; private next: Layer | null = null; private leaving = false;
  private flock: Flock | null = null; private look: Look = lookNow(); private ticket = 0; private words = 0; private hall: WebGLVertexArrayObject;
  /** Where the next world opens from, in CSS pixels: the lens that was pressed. Without one it grows out of the sun. */
  from: { x: number; y: number } | null = null;
  /** The mouse on the stage, while it is moving. */
  lure: { x: number; y: number } | null = null;
  constructor(private gl: WebGL2RenderingContext) { this.hall = gl.createVertexArray()!; }

  /** Nothing of the night can be seen any more, so it need not be drawn. */
  get covers() { return !!this.now && this.now.open === 1 && !this.leaving; }
  get active() { return !!(this.now || this.next); }

  /** Fetches a world, hands it to the graphics driver and lets it open. The old one stays until then. False: somebody has picked another one meanwhile. */
  async show(name: WorldName): Promise<boolean> {
    const ticket = ++this.ticket, { gl } = this; if (name === "night") { this.drop(this.next); this.next = null; this.leaving = !!this.now; return true; }
    if (this.now?.name === name) { this.drop(this.next); this.next = null; this.leaving = false; return true; }
    const module = (await LOAD[name]()).default, [shared, own] = await Promise.all([this.shared ?? programs(gl, SHARED), this.kits.get(name) ?? programs(gl, module.sources)]), world = await module.open(gl, own); this.kits.set(name, own); if (ticket !== this.ticket || gl.isContextLost()) { world.destroy(); return false; }
    this.shared = shared; this.flock ??= new Flock(gl, shared.birds); this.drop(this.next); this.next = { name, module, world, plate: null, age: 0, open: 0 }; return true;
  }
  private drop(layer: Layer | null) { if (!layer) return; layer.world.destroy(); layer.plate?.free(); }
  theme() { this.look = lookNow(); for (const l of [this.now, this.next]) if (l) l.age = 0; }
  word() { this.words++; }
  slip() { this.flock?.startle(0.55); }
  restart() { this.words = 0; }

  /** Paints the worlds on the side. Call it before anything goes to the screen. */
  prepare(view: Omit<View, "look">, f: Front) {
    const { gl } = this, v = { ...view, look: this.look };
    const top = this.next ?? this.now; if (!top) return; top.open = f.still ? 1 : Math.min(1, top.open + (this.next || !this.leaving ? v.dt / 1.7 : 0)); if (this.leaving && this.now) { this.now.open = f.still ? 0 : Math.max(0, this.now.open - v.dt / 1.1); if (!this.now.open) { this.drop(this.now); this.now = null; this.leaving = false; } }
    if (this.next && this.next.open === 1) { this.drop(this.now); this.now = this.next; this.next = null; this.leaving = false; }
    for (const layer of [this.now, this.next]) {
      if (!layer) continue; const w = Math.max(64, Math.round(v.w * f.ratio)), h = Math.max(64, Math.round(v.h * f.ratio));
      if (!layer.plate || layer.plate.w !== w || layer.plate.h !== h) { layer.plate?.free(); layer.plate = plate(gl, w, h); layer.age = 0; }
      layer.age++; gl.bindVertexArray(this.hall); gl.disable(gl.BLEND); gl.bindFramebuffer(gl.FRAMEBUFFER, layer.plate.frame); gl.viewport(0, 0, w, h); layer.world.draw(v, w, h);
    }
    gl.bindVertexArray(null); gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    if (this.flock) { const many = (this.next ?? this.now)?.module.birds ?? 0; this.flock.want = this.leaving || !many ? 0 : f.typing ? many + Math.min(40, this.words) : many; this.flock.step(v, f.typing, f.typing ? null : this.lure); }
  }

  /** Lays them on the stage. */
  cover(view: Omit<View, "look">, f: Front, W: number, H: number) {
    const { gl, shared, look } = this; if (!shared) return; const v = { ...view, look }, p = shared.stage, band = [f.text.y, Math.max(34, f.text.h * 0.78), f.text.on, f.text.from * v.w] as [number, number, number, number]; gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, W, H); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    p.use(); gl.bindVertexArray(this.hall); gl.uniform1i(p.at("uSoil"), 2); gl.uniform1i(p.at("uNoise"), 4); gl.uniform1i(p.at("uWorld"), 14); gl.uniform4f(p.at("uStage"), v.w, v.h, f.level, f.top); gl.uniform4f(p.at("uBand"), band[0], band[1], band[2], look.day ? 0.26 : 0.32); gl.uniform1f(p.at("uFrom"), f.text.from); gl.uniform1f(p.at("uDay"), look.day ? 1 : 0); gl.uniform1f(p.at("uFlash"), f.flash); gl.uniform1f(p.at("uTime"), v.time % 600);
    gl.uniform3fv(p.at("uGround"), f.ground); gl.uniform3fv(p.at("uGroundLow"), f.groundLow); gl.uniform3fv(p.at("uLine"), f.line); gl.uniform3fv(p.at("uEdge"), f.edge);
    for (const layer of [this.now, this.next]) {
      if (!layer?.plate || !layer.age) continue; const t = layer.open, k = t * t * (3 - 2 * t), [cx, cy] = this.from ? [this.from.x, this.from.y] : v.sun, reach = Math.hypot(Math.max(cx, v.w - cx), Math.max(cy, v.h - cy)), soft = 60 + k * 150;
      gl.activeTexture(gl.TEXTURE14); gl.bindTexture(gl.TEXTURE_2D, layer.plate.texture); gl.uniform4f(p.at("uHole"), cx, cy, 16 + k * (reach + soft * 1.6), t === 1 ? 0 : soft); gl.uniform4f(p.at("uHill"), f.goatX, f.origin % 4500, layer.module.grass ?? 0, layer.module.snow ?? 0); gl.drawArrays(gl.TRIANGLES, 0, 3);
    }
    const air = this.next ?? this.now; if (air?.module.flakes && air.plate) flakes(gl, shared.flakes, v, f.ratio, air.module.flakes, film(look.day ? [1.6, 1.6, 1.6] : look.core.map((c) => c * 0.45 + 0.12)), band, (this.leaving ? this.now!.open : air.open) * (f.typing ? 0.75 : 1));
    if (this.flock) this.flock.draw(v, band, film(look.day ? look.shade.map((c) => c * 0.25) : look.shade.map((c) => c * 0.35)), film(look.day ? look.shade.map((c) => c * 1.1) : look.core.map((c, i) => c * 0.22 + look.light[i] * 0.12)));
    gl.bindVertexArray(null);
  }
  destroy() { this.ticket++; this.drop(this.now); this.drop(this.next); this.now = this.next = null; this.flock?.destroy(); this.gl.deleteVertexArray(this.hall); }
}

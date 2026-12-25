import { programs, studio, type Program } from "../chrome/gl";
import { Goat } from "./goat";
import { SOURCES } from "./night.glsl";
import { readPalette, type ScenePalette } from "./palette";
import { random, skyline, TABLE } from "./skyline";
import { animate, detail, reducedMotion } from "./ticker";
import type { Backdrop, Front } from "../worlds/backdrop";
import type { WorldName } from "../worlds";

/**
 * The world behind the typing test: a moon, three ranges of mountains, and the ridge the
 * goat runs along. The terrain ahead is raised by the typist's own speed, so a fast run is
 * literally a climb. The graphics chip draws all of it; only the goat's outline is drawn by hand.
 *
 * What the goat is made of follows the live speed: black, with flares from 30 words per
 * minute, liquid chrome from 50, gold from 100.
 */
const STEP = 10;
/** Ground speed of the goat, in its own units per second, for each word per minute. Gallops from about 50 WPM. */
const PER_WPM = 5.2;
/** How quickly the goat runs out of push, per second. */
const DRAG = 2.1;
/** The goat's picture and the space its flares may fill, in its own units: left, top, width, height. */
const TILE = [-120, -215, 240, 240], FIELD = [-370, -330, 520, 364];
/** Speeds at which something changes, and how far below them it changes back. */
export const FLARES = 30, CHROME = 50, GOLD = 100;
const SLACK = 6;

const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const ease = (t: number) => t * t * (3 - 2 * t);
const rgba = (color: string) => { const [r, g, b, a = 1] = color.match(/[\d.]+/g)!.map(Number); return [r / 255, g / 255, b / 255, a]; };
const rgb = (color: string) => rgba(color).slice(0, 3);
const GOLDEN = [1, 0.62, 0.16];

/**
 * Who paints the goat's outline: the processor on computers, whose graphics chip may be busy with
 * something else; the graphics chip on phones, where it is twenty times faster.
 */
const byHand = typeof window !== "undefined" && !window.matchMedia("(pointer: coarse)").matches;

interface Mote { x: number; y: number; z: number; r: number; s: number }
interface Puff { x: number; y: number; vx: number; vy: number; r: number; life: number }
interface Plate { texture: WebGLTexture; frame: WebGLFramebuffer; w: number; h: number }
interface Kit { p: Record<keyof typeof SOURCES, Program>; quad: WebGLVertexArrayObject; dots: WebGLVertexArrayObject; dotData: WebGLBuffer; soil: Float32Array; tmp: Plate; soft: Plate; tmpWide: Plate; wide: Plate; fire: [Plate, Plate] | null }

export interface NightOptions {
  /** Horizontal resting place of the goat and moon, 0 to 1. */
  anchor?: number;
  /** Height of the ridge line, 0 (top) to 1 (bottom). */
  level?: number;
  zoom?: number;
  /** Pace to start with, so the goat is already running when the page opens. */
  cruise?: number;
  /** Size of the moon, 1 is the usual one. */
  moon?: number;
  /** Run on the spot instead of moving to the middle of the screen. */
  stay?: boolean;
  /** Only stars and far mountains, for a page where the goat is busy elsewhere. */
  sky?: boolean;
  /** Where text crosses the scene, in canvas pixels: a cloud passes the moon there so it can be read. */
  veil?: () => { y: number; h: number; bottom: number } | null;
}

export class Night {
  readonly goat = new Goat();
  private ghost: Goat | null = null;
  private gl: WebGL2RenderingContext | null;
  private kit: Kit | null = null;
  private skin = document.createElement("canvas");
  private pen: CanvasRenderingContext2D;
  private parts: CanvasRenderingContext2D | null = null;
  private pal: ScenePalette = readPalette();
  private moonR = 0;
  private veil = { y: 0, h: 1, ty: 0, th: 1, bottom: 0, on: 0, want: 0, next: 0 };
  private far = [skyline(11, [7, 17, 37, 79, 163], 1.25), skyline(29, [9, 23, 49, 103], 1.2), skyline(47, [9, 21, 43, 87], 1.35)];
  private ground = new Map<number, number>();
  private motes: Mote[];
  private puffs: Puff[] = [];
  private w = 1; private h = 1; private ratio = 1;
  private camera = 0;
  private distance = 0;
  /** The same way in heights of the stage, for the worlds: it stays right when the window changes. */
  private way = 0;
  private lift = 0;
  private wpm = 0;
  /** How fast it runs when nobody is typing. 0 lets it stand. */
  cruise = 0;
  /** How fast the goat is being driven, in words per minute. */
  private pace = 0;
  /** Push that has not reached the legs yet. */
  private drive = 0;
  private lastKey = 0;
  private rhythm = 0.2;
  private running = 0;
  private wantRun = false;
  private ghostGap: number | null = null;
  private ghostX = 0;
  private pointer = { x: 0, y: 0, tx: 0, ty: 0 };
  private scroll = 0;
  private flash = 0;
  /** Another place than the night, if one was picked: src/worlds. */
  private world: Backdrop | null = null;
  private place: WorldName = "night";
  private lure = { x: 0, y: 0, until: 0 };
  private time = 0;
  /** What the goat is made of: how much of it is chrome, how much is gold, how strong the flares are. */
  private metal = { chrome: 0, gilt: 0, power: 0, wantChrome: false, wantGilt: false, wantPower: 0, glow: 0 };
  private still = reducedMotion();
  private stop: () => void = () => undefined;
  private gone = false;
  private odd = false;
  private resize: ResizeObserver;
  private onTheme = () => { this.pal = readPalette(); this.moonR = 0; this.world?.theme(); if (this.still) this.frame(0); };
  private onPointer = (e: PointerEvent) => { if (e.pointerType !== "touch") { this.pointer.tx = e.clientX / window.innerWidth - 0.5; this.pointer.ty = e.clientY / window.innerHeight - 0.5; if (this.world) { const b = this.canvas.getBoundingClientRect(); this.lure = { x: (e.clientX - b.left - this.w / 2) / this.h, y: 0.45 - (e.clientY - b.top) / this.h, until: this.time + 2.5 }; } } };
  /** A click into the open sky startles the birds. */
  private onPress = (e: PointerEvent) => { if (!this.wantRun && !(e.target as Element | null)?.closest?.("a, button, input, select, summary, details, textarea")) this.world?.slip(); };
  private onLost = (e: Event) => { e.preventDefault(); this.kit = null; this.world = null; };
  private onBack = () => void this.begin();

  constructor(private canvas: HTMLCanvasElement, private opt: NightOptions = {}) {
    this.pen = this.skin.getContext("2d", { willReadFrequently: byHand })!;
    this.cruise = this.pace = opt.cruise ?? 0; if (this.cruise && !this.still) for (let i = 0; i < 40; i++) { this.goat.speed = this.cruise * PER_WPM; this.goat.update(1 / 60); }
    if (this.still) for (let i = 0; i < 90; i++) this.goat.update(1 / 60);
    const rnd = random(7); this.motes = Array.from({ length: 44 }, () => ({ x: rnd(), y: rnd(), z: 0.25 + rnd() * 0.75, r: 0.6 + rnd() * 1.7, s: rnd() * 6.28 }));
    window.addEventListener("themechange", this.onTheme); window.addEventListener("pointermove", this.onPointer, { passive: true }); window.addEventListener("pointerdown", this.onPress, { passive: true });
    this.resize = new ResizeObserver(() => { if (this.still) this.frame(0); }); this.resize.observe(canvas);
    this.gl = canvas.getContext("webgl2", { alpha: false, antialias: false, depth: false, stencil: false, powerPreference: "low-power" });
    canvas.addEventListener("webglcontextlost", this.onLost); canvas.addEventListener("webglcontextrestored", this.onBack); void this.begin();
  }

  destroy() {
    this.gone = true; this.stop(); this.resize.disconnect(); this.canvas.removeEventListener("webglcontextlost", this.onLost); this.canvas.removeEventListener("webglcontextrestored", this.onBack);
    window.removeEventListener("themechange", this.onTheme); window.removeEventListener("pointermove", this.onPointer); window.removeEventListener("pointerdown", this.onPress); this.gl?.getExtension("WEBGL_lose_context")?.loseContext();
  }

  /** Start or end the run. */
  run(on: boolean) {
    this.wantRun = on; if (on) this.world?.restart(); if (!on) { this.wpm = this.drive = this.lastKey = 0; this.ghostGap = null; }
    // With "less motion" nothing glides: the goat simply stands where the text leaves room for it.
    if (this.still) { this.running = on ? 1 : 0; this.frame(0); }
  }
  /**
   * One key press is one push. Typing at a steady 60 WPM settles at a steady 60 WPM run; stop
   * typing and the goat runs out, brakes and stands still about a second later.
   */
  push(clean = true) {
    if (this.lastKey) this.rhythm = mix(this.rhythm, clamp(this.time - this.lastKey, 0.04, 0.6), 0.2);
    this.lastKey = this.time; this.drive += 12 * DRAG * (clean ? 1 : 0.35);
  }
  /** A steady speed, for scenes that are not driven by keys. */
  setSpeed(wpm: number) { this.wpm = clamp(wpm, 0, 220); }
  /** The speed that is shown on screen: it decides what the goat is made of. A little slack keeps it from flickering at the limits. */
  setRank(wpm: number) {
    const m = this.metal; m.wantChrome = wpm >= CHROME - (m.wantChrome ? SLACK : 0); m.wantGilt = wpm >= GOLD - (m.wantGilt ? SLACK : 0);
    m.wantPower = wpm >= FLARES - (m.wantPower ? SLACK : 0) ? mix(0.3, 1, clamp((wpm - FLARES) / (GOLD - FLARES), 0, 1)) : 0; if (this.still) { m.chrome = m.wantChrome ? 1 : 0; m.gilt = m.wantGilt ? 1 : 0; this.frame(0); }
  }
  /** How far behind (+) or ahead (-) your personal best is, in words. Null hides the ghost. */
  setGhost(gap: number | null) { this.ghostGap = gap; }
  trip() { this.goat.trip(); this.world?.slip(); }
  celebrate() { this.goat.celebrate(); this.flash = 1; }
  /** One more word: one more bird in the flock. */
  word() { this.world?.word(); }
  /**
   * Moves the goat somewhere else. Everything a world needs is fetched the first time one is picked.
   * `from` is where on the screen it opens. False means it could not be fetched.
   */
  async setWorld(name: WorldName, from?: { x: number; y: number }): Promise<boolean> {
    const before = this.place; this.place = name; if (!this.gl || !this.kit) return true; if (!this.world && name === "night") return true;
    try {
      if (!this.world) { const { Backdrop } = await import("../worlds/backdrop"); if (this.gone || !this.kit) return true; this.world ??= new Backdrop(this.gl); }
      const b = this.canvas.getBoundingClientRect(); this.world.from = from ? { x: from.x - b.left, y: from.y - b.top } : null; if (await this.world.show(name)) { this.canvas.dataset.world = name; if (this.still) this.frame(0); } return true;
    } catch { if (this.place === name) this.place = before; return false; }
  }
  setScroll(progress: number) { this.scroll = progress; }

  // --- the world ----------------------------------------------------------------
  private get narrow() { return this.w < 760; }
  /** Terrain height (px above the base line) at a world position. */
  private heightAt(x: number): number { const i = Math.floor(x / STEP); return mix(this.knot(i), this.knot(i + 1), x / STEP - i); }
  private knot(i: number): number {
    const known = this.ground.get(i); if (known !== undefined) return known;
    const x = i * STEP, t = (((x * 0.42) % TABLE) + TABLE) % TABLE, a = Math.floor(t), rock = mix(this.far[2][a], this.far[2][(a + 1) % TABLE], t - a);
    // The lookout: a crag at world 0 where the goat waits, blending into rolling ridge.
    const crag = Math.exp(-Math.pow((x + 24) / 128, 2)) * 58 + Math.exp(-Math.pow((x + 190) / 260, 2)) * 34 + clamp(1 - Math.abs(x) / 70, 0, 1) * 6;
    const roll = Math.sin(x * 0.0047) * 17 + Math.sin(x * 0.0131 + 2) * 8 + rock * 15 + Math.sin(i * 12.9898) * 1.1, flat = Math.exp(-Math.pow(x / 52, 4));
    const value = crag + roll * (1 - flat * 0.92) + this.lift * ease(clamp((x - 420) / 900, 0, 1)); this.ground.set(i, value); return value;
  }

  private step(dt: number) {
    const k = (rate: number) => 1 - Math.exp(-dt * rate), m = this.metal;
    this.running = mix(this.running, this.wantRun ? 1 : 0, k(this.wantRun ? 2.2 : 1.6));
    if (this.lastKey) {
      const give = this.drive * k(13), quiet = this.time - this.lastKey, brake = clamp((quiet - Math.max(0.32, this.rhythm * 2.2)) / 0.22, 0, 1); this.drive -= give;
      this.pace = Math.min(230, (this.pace + give) * Math.exp(-dt * mix(DRAG, 5.5, brake))); if (brake === 1 && this.pace < 2.5) this.pace = 0;
    } else this.pace = mix(this.pace, this.wantRun ? this.wpm : this.cruise, k(this.wantRun ? 2.4 : 1.6));
    this.pointer.x = mix(this.pointer.x, this.pointer.tx, k(3)); this.pointer.y = mix(this.pointer.y, this.pointer.ty, k(3)); this.flash = Math.max(0, this.flash - dt * 0.7);
    // Chrome first, then gold over it; on the way down the gold goes first.
    const toward = (now: number, on: boolean) => clamp(now + (on ? dt / 1.15 : -dt / 0.9), 0, 1); m.chrome = toward(m.chrome, m.wantChrome || m.gilt > 0); m.gilt = toward(m.gilt, m.wantGilt && m.chrome === 1);
    m.power = mix(m.power, m.wantPower * clamp(this.goat.velocity / 130, 0, 1), k(2.2)); m.glow = m.power > 0.02 ? 2.6 : Math.max(0, m.glow - dt);
    if (this.opt.veil && ((this.veil.next -= dt) <= 0 || this.still)) {
      const v = this.veil, at = this.opt.veil(); v.next = 0.25; v.want = at ? 1 : 0;
      if (at) { v.ty = at.y; v.th = at.h; v.bottom = at.bottom; if (v.on < 0.02 || this.still) { v.y = at.y; v.h = at.h; } }
    }
    this.veil.on = this.still ? this.veil.want : mix(this.veil.on, this.veil.want, k(3)); this.veil.y = mix(this.veil.y, this.veil.ty, k(8)); this.veil.h = mix(this.veil.h, this.veil.th, k(8));
    const zoom = this.zoom, speed = this.pace * PER_WPM; this.distance += this.goat.velocity * zoom * dt; this.way += (this.goat.velocity * zoom * dt) / Math.min(this.h, this.w * 1.3);
    // Terrain still to come rises and falls with how fast you are typing. It changes with the ground covered,
    // not with time, so a pause can never leave a cliff behind.
    this.lift = mix(this.lift, clamp((this.pace - 25) * 1.5, -20, 150), 1 - Math.exp((-this.goat.velocity * zoom * dt) / 520));
    this.goat.speed = speed; this.goat.look = -this.pointer.y * 1.4;
    const base = this.heightAt(this.distance); this.goat.update(dt, (dx) => -(this.heightAt(this.distance + dx * zoom) - base) / zoom); this.camera = mix(this.camera, base * 0.72, k(2.6));

    if (this.pace > 40 && Math.random() < dt * this.pace * 0.13) this.puffs.push({ x: this.distance - 26 * zoom + Math.random() * 40 * zoom, y: 0, vx: -speed * 0.12 - Math.random() * 30, vy: 14 + Math.random() * 26, r: 2 + Math.random() * 4 * zoom, life: 1 });
    this.puffs = this.puffs.filter((p) => { p.life -= dt * 1.9; p.x += p.vx * dt; p.y += p.vy * dt; p.r += dt * 9; return p.life > 0; });
    if (this.ghostGap !== null) {
      const g = (this.ghost ??= new Goat()); this.ghostX = mix(this.ghostX, clamp(this.ghostGap * 46, -this.w * 0.36, this.w * 0.4), k(2)); g.speed = Math.max(60, speed);
      const gx = this.distance + this.ghostX, gb = this.heightAt(gx); g.update(dt, (dx) => -(this.heightAt(gx + dx * zoom) - gb) / zoom);
    }
    if (this.ground.size > 1400) for (const key of this.ground.keys()) if (key * STEP < this.distance - 2600) this.ground.delete(key);
    const wind = 12 + this.pace * 1.6;
    for (const q of this.motes) { q.x -= (wind * q.z * dt) / Math.max(400, this.w); q.y -= dt * 0.012 * q.z; if (q.x < -0.03) { q.x = 1.03; q.y = Math.random(); } if (q.y < -0.03) q.y = 1.02; }
  }

  /** Height of the ridge. While someone types it is always on screen, however tall the page above it is. */
  private get level() {
    const rest = this.h * (this.opt.level ?? 0.86); return this.opt.stay ? rest : mix(rest, Math.min(rest, window.innerHeight * 0.96), ease(clamp(this.running, 0, 1)));
  }
  private get zoom() {
    const rest = (this.opt.zoom ?? 1) * clamp(Math.min(this.h / 560, this.w / 520), 0.52, 1.62); if (this.opt.stay) return rest;
    // Running, it has to fit between the text and the ground: 205 is hoof to horn tip, mid-leap.
    const room = this.veil.bottom ? (this.level - this.veil.bottom - (this.still ? 78 : 12)) / 205 : 2;
    return mix(rest, clamp(Math.min(rest * 0.78, room), 0.5, 1.62), ease(clamp(this.running, 0, 1)));
  }

  // --- the graphics chip ----------------------------------------------------------
  private async begin() {
    const gl = this.gl; if (!gl) { this.canvas.hidden = true; return; }
    try { const p = await programs(gl, SOURCES); if (this.gone || gl.isContextLost()) return; this.kit = this.build(gl, p); } catch { this.canvas.hidden = true; return; }
    this.moonR = 0; this.canvas.classList.add("is-live"); this.stop(); this.stop = this.still ? () => undefined : animate(this.canvas, (dt) => this.frame(dt)); this.frame(this.still ? 0 : 1 / 60); void this.setWorld(this.place);
  }

  private build(gl: WebGL2RenderingContext, p: Kit["p"]): Kit {
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true); gl.activeTexture(gl.TEXTURE0); studio(gl);
    const set = (unit: number, wrapS: number, wrapT: number) => { gl.activeTexture(gl.TEXTURE0 + unit); const t = gl.createTexture()!; gl.bindTexture(gl.TEXTURE_2D, t); for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, wrapS], [gl.TEXTURE_WRAP_T, wrapT]]) gl.texParameteri(gl.TEXTURE_2D, k, v); return t; };
    const edge = gl.CLAMP_TO_EDGE, loop = gl.REPEAT, far = new Float32Array(TABLE * 3); this.far.forEach((row, i) => far.set(row, i * TABLE));
    set(1, loop, edge); gl.texImage2D(gl.TEXTURE_2D, 0, gl.R16F, TABLE, 3, 0, gl.RED, gl.FLOAT, far); set(2, edge, edge); gl.texImage2D(gl.TEXTURE_2D, 0, gl.R16F, 256, 1, 0, gl.RED, gl.FLOAT, null); set(3, edge, edge);
    // Two smooth noises in one small picture that repeats without a seam.
    const n = 128, noise = new Uint8Array(n * n * 2), rnd = random(3); for (let c = 0; c < 2; c++) { const sum = new Float32Array(n * n); for (const [cells, amp] of [[5, 1], [11, 0.55], [23, 0.28], [47, 0.12]]) { const knots = Float32Array.from({ length: cells * cells }, () => rnd()); for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const u = (x / n) * cells, v = (y / n) * cells, i = Math.floor(u), j = Math.floor(v), a = ease(u - i), b = ease(v - j), at = (q: number, w: number) => knots[(w % cells) * cells + (q % cells)]; sum[y * n + x] += amp * mix(mix(at(i, j), at(i + 1, j), a), mix(at(i, j + 1), at(i + 1, j + 1), a), b); } } const lo = sum.reduce((a, b) => Math.min(a, b), 9), hi = sum.reduce((a, b) => Math.max(a, b), 0); sum.forEach((v, i) => { noise[i * 2 + c] = Math.round(((v - lo) / (hi - lo)) * 255); }); }
    set(4, loop, loop); gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RG8, n, n, 0, gl.RG, gl.UNSIGNED_BYTE, noise); set(5, edge, edge); set(6, edge, edge); set(9, edge, edge);
    const plate = (w: number, h: number, deep = false): Plate => { const texture = set(10, edge, edge), frame = gl.createFramebuffer()!; gl.texImage2D(gl.TEXTURE_2D, 0, deep ? gl.RGBA16F : gl.RGBA8, w, h, 0, gl.RGBA, deep ? gl.HALF_FLOAT : gl.UNSIGNED_BYTE, null); gl.bindFramebuffer(gl.FRAMEBUFFER, frame); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, texture, 0); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); return { texture, frame, w, h }; };
    const deep = gl.getExtension("EXT_color_buffer_float") || gl.getExtension("EXT_color_buffer_half_float");
    const quad = gl.createVertexArray()!; gl.bindVertexArray(quad); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    const dots = gl.createVertexArray()!, dotData = gl.createBuffer()!; gl.bindVertexArray(dots); gl.bindBuffer(gl.ARRAY_BUFFER, dotData); gl.bufferData(gl.ARRAY_BUFFER, 128 * 16, gl.DYNAMIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 4, gl.FLOAT, false, 0, 0); gl.bindVertexArray(null);
    const kit: Kit = { p, quad, dots, dotData, soil: new Float32Array(256), tmp: plate(480, 240, !!deep), soft: plate(480, 240, !!deep), tmpWide: plate(160, 80, !!deep), wide: plate(160, 80, !!deep), fire: deep ? [plate(260, 182, true), plate(260, 182, true)] : null }; gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    const units: Partial<Record<keyof Kit["p"], Record<string, number>>> = { back: { uFar: 1, uSoil: 2, uFace: 3, uNoise: 4 }, goat: { uStudio: 0, uNoise: 4, uSkin: 5, uSoft: 7, uWide: 8 }, heat: { uNoise: 4, uSoft: 7, uFire: 10 }, flame: { uFire: 10 }, blur: { uA: 10 } };
    for (const [name, list] of Object.entries(units) as Array<[keyof Kit["p"], Record<string, number>]>) { p[name].use(); for (const [u, unit] of Object.entries(list)) gl.uniform1i(p[name].at(u), unit); }
    gl.activeTexture(gl.TEXTURE7); gl.bindTexture(gl.TEXTURE_2D, kit.soft.texture); gl.activeTexture(gl.TEXTURE8); gl.bindTexture(gl.TEXTURE_2D, kit.wide.texture); return kit;
  }

  private frame(dt: number) {
    const { canvas } = this; this.w = canvas.clientWidth || 1; this.h = canvas.clientHeight || 1;
    this.ratio = Math.min(window.devicePixelRatio || 1, 1.5, Math.sqrt(2_400_000 / (this.w * this.h))) * detail(); this.time += dt; this.step(dt); if (this.kit && this.gl) this.paint(this.gl, this.kit, dt);
  }

  private paint(gl: WebGL2RenderingContext, kit: Kit, dt: number) {
    const { canvas, w, h, ratio, pal, time, metal } = this, { p } = kit, W = Math.round(w * ratio), H = Math.round(h * ratio); if (canvas.width !== W || canvas.height !== H) { canvas.width = W; canvas.height = H; }
    const run = ease(clamp(this.running, 0, 1)), level = this.level, px = this.pointer.x, py = this.pointer.y, down = this.scroll * h, shift = this.opt.stay ? 0 : run, goatX = w * mix(this.opt.anchor ?? (this.narrow ? 0.66 : 0.755), 0.5, shift) - px * 10;
    const r = Math.min(w * (this.narrow ? 0.33 : 0.155), h * 0.25) * (this.opt.moon ?? 1), mx = goatX + (this.narrow ? 0 : 6) + shift * w * 0.13 - px * 26, my = level - r * (this.narrow ? 1.02 : 1.2) + down * 0.5 - py * 16 + shift * h * 0.03;
    const zoom = this.zoom, y0 = level + this.camera + down * 0.02, origin = this.distance - goatX, floor = (x: number) => y0 - this.heightAt(x + origin), heat = kit.fire && metal.glow > 0, relief = heat || metal.chrome > 0;
    if (Math.abs(r - this.moonR) > this.moonR * 0.02) { this.moonR = r; gl.activeTexture(gl.TEXTURE3); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE, this.makeMoon(r)); }
    for (let i = 0; i < 256; i++) kit.soil[i] = this.heightAt(((i + 0.5) / 256) * w + origin); gl.activeTexture(gl.TEXTURE2); gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, 256, 1, gl.RED, gl.FLOAT, kit.soil);

    // The goat's outline, eye and coat: a small drawing, renewed every frame.
    const scale = clamp(zoom * ratio, 0.6, 2.4), size = Math.ceil(TILE[2] * scale), { skin, pen } = this, picture = (goat: Goat, palette: ScenePalette["goat"], unit: number) => { if (skin.width !== size) skin.width = skin.height = size; else pen.clearRect(0, 0, size, size); goat.draw(pen, -TILE[0] * scale, -TILE[1] * scale, scale, palette); gl.activeTexture(gl.TEXTURE0 + unit); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE, skin); };
    // On the small scenes above other pages he is drawn every second time; the hills still move with every picture.
    const sky = !!this.opt.sky, rest = !!this.opt.stay && !this.wantRun && !this.still && (this.odd = !this.odd); if (!sky && !rest) picture(this.goat, pal.goat, 5); const haunted = this.ghostGap !== null && this.ghost && run > 0.3; if (haunted) picture(this.ghost!, { ...pal.goat, body: pal.moon[1], bodyLow: pal.moon[2], far: pal.moon[2], rim: pal.moon[0] }, 9);

    gl.disable(gl.BLEND); gl.bindVertexArray(kit.quad); const draw = (to: Plate | null) => { gl.bindFramebuffer(gl.FRAMEBUFFER, to?.frame ?? null); gl.viewport(0, 0, to?.w ?? W, to?.h ?? H); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); };
    if (relief) {
      this.parts ??= Object.assign(document.createElement("canvas"), { width: 480, height: 240 }).getContext("2d", { willReadFrequently: byHand })!; this.parts.clearRect(0, 0, 480, 240); this.goat.relief(this.parts, -TILE[0], -TILE[1], 240);
      gl.activeTexture(gl.TEXTURE6); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE, this.parts.canvas); p.blur.use();
      const blur = (from: WebGLTexture | null, x: number, y: number, to: Plate) => { if (from) { gl.activeTexture(gl.TEXTURE10); gl.bindTexture(gl.TEXTURE_2D, from); } gl.uniform1i(p.blur.at("uA"), from ? 10 : 6); gl.uniform2f(p.blur.at("uStep"), x / 480, y / 240); draw(to); };
      blur(null, 1.2, 0, kit.tmp); blur(kit.tmp.texture, 0, 1.2, kit.soft); if (metal.chrome > 0) { blur(kit.soft.texture, 6.8, 0, kit.tmpWide); blur(kit.tmpWide.texture, 0, 6.8, kit.wide); }
    }
    if (heat && dt) {
      const q = p.heat; q.use(); gl.uniform4fv(q.at("uField"), FIELD); gl.uniform4fv(q.at("uTile"), TILE); gl.uniform1f(q.at("uDt"), Math.min(dt, 0.034)); gl.uniform1f(q.at("uTime"), time % 600); gl.uniform1f(q.at("uWind"), 26 + this.goat.velocity * 0.52); gl.uniform1f(q.at("uPower"), metal.power);
      gl.activeTexture(gl.TEXTURE10); gl.bindTexture(gl.TEXTURE_2D, kit.fire![0].texture); draw(kit.fire![1]); kit.fire!.reverse();
    }

    // In another place the sun stands where the moon was, and the night is only drawn while it can still be seen.
    const { world } = this, front: Front | null = world?.active ? { level, top: y0, goatX, origin, text: { y: this.veil.y, h: this.veil.h, on: this.veil.on, from: 0.5 - run * 0.7 }, ground: rgb(pal.ground), groundLow: rgb(pal.groundLow), line: rgb(pal.line), edge: rgb(pal.moon[0]), flash: this.flash * 0.22, still: this.still, typing: this.wantRun, ratio } : null, scene = { w, h, ratio, unit: Math.min(h, w * 1.3) * (this.narrow ? 1 : mix(0.77, 1, run)), horizon: level - r * 0.74, sun: [mx - (1 - shift) * w * (this.narrow ? 0.2 : 0.135), level - r * 0.82 - py * 16, r * 0.42] as [number, number, number], time, dt, way: this.way, pace: this.pace, px, py };
    if (front) { world!.lure = this.lure.until > time ? this.lure : null; world!.prepare(scene, front); gl.bindVertexArray(kit.quad); }

    if (!front || !world!.covers) {
    const b = p.back, three = (name: string, color: string) => gl.uniform3fv(b.at(name), rgb(color)); b.use(); gl.uniform2f(b.at("uSize"), w, h); gl.uniform1f(b.at("uLevel"), level); gl.uniform1f(b.at("uTime"), time % 3000); gl.uniform4f(b.at("uMoonAt"), sky ? -9e3 : mx, my, r, goatX);
    gl.uniform4f(b.at("uVeil"), this.veil.y, Math.max(8, this.veil.h), pal.veil * this.veil.on, this.distance * 0.00003 % 1); gl.uniform2f(b.at("uStars"), this.distance * 0.012 % 88000 + px * 14, py * 8); gl.uniform1f(b.at("uSoilTop"), sky ? h + 900 : y0); gl.uniform1f(b.at("uFlash"), this.flash * 0.22);
    const layers = [[0.4, 0.05, 0.62, 0.32], [0.27, 0.11, 0.9, 0.2], [0.13, 0.24, 1.1, 0.1]]; gl.uniform4fv(b.at("uRange[0]"), layers.flatMap(([amp, drift, stretch, parallax], i) => { const loop = (TABLE * 2) / stretch; return [(this.distance * drift + i * 311 + px * (18 + i * 16)) % loop, level + down * parallax - py * (4 + i * 5), (stretch * 0.5) / TABLE, amp]; }));
    gl.uniform4f(b.at("uFog"), level - h * 0.02 + down * 0.32, level + h * 0.03 + down * 0.2, (time * 9 + this.distance * 0.06) / (w * 1.7) % 1, (time * 16 + this.distance * 0.14) / (w * 1.7) % 1);
    three("uSky", pal.sky); three("uHorizon", pal.horizon); gl.uniform3fv(b.at("uRock[0]"), pal.ridges.flatMap(rgb)); three("uEdge", pal.moon[0]); three("uGround", pal.ground); three("uGroundLow", pal.groundLow); three("uLine", pal.line); three("uCloud", pal.cloud); gl.uniform4fv(b.at("uStar"), rgba(pal.star)); draw(null);
    }

    gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); if (front) { world!.cover(scene, front, W, H); gl.bindVertexArray(kit.quad); }
    const dots = (list: number[][], color: number[]) => { if (!list.length) return; const q = p.dots; q.use(); gl.uniform2f(q.at("uSize"), w, h); gl.uniform1f(q.at("uRatio"), ratio); gl.uniform3fv(q.at("uTint"), color); gl.bindVertexArray(kit.dots); gl.bindBuffer(gl.ARRAY_BUFFER, kit.dotData); gl.bufferSubData(gl.ARRAY_BUFFER, 0, new Float32Array(list.slice(0, 128).flat())); gl.drawArrays(gl.POINTS, 0, Math.min(128, list.length)); gl.bindVertexArray(kit.quad); };
    const dust = rgb(pal.dust), gilt = metal.gilt, warm = dust.map((v, i) => mix(v, GOLDEN[i], gilt)); dots(this.puffs.map((q) => { const x = q.x - origin; return [x, floor(x) - q.y * (1 - q.life) - 2, q.r, q.life * 0.3]; }), warm);
    const at = (name: "goat" | "flame", [x, y, bw, bh]: number[], gx: number) => { gl.uniform4f(p[name].at("uBox"), gx + x * zoom, floor(gx) + y * zoom, bw * zoom, bh * zoom); gl.uniform2f(p[name].at("uSize"), w, h); };
    if (heat) {
      const moon = rgb(pal.moon[1]), body = moon.map((v, i) => mix(v * 1.15, GOLDEN[i], gilt)), core = moon.map((v, i) => mix(mix(v, 1, 0.72), [1, 0.93, 0.68][i], gilt)); p.flame.use(); at("flame", FIELD, goatX); gl.uniform3fv(p.flame.at("uCore"), core); gl.uniform3fv(p.flame.at("uBody"), body); gl.uniform1f(p.flame.at("uGain"), mix(0.85, 1.2, metal.power)); gl.uniform1f(p.flame.at("uCover"), pal.light ? 0.85 : 0.25); gl.uniform1f(p.flame.at("uCeiling"), this.veil.want ? this.veil.bottom : -99);
      gl.activeTexture(gl.TEXTURE10); gl.bindTexture(gl.TEXTURE_2D, kit.fire![0].texture); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    }
    const g = p.goat; g.use(); gl.uniform1f(g.at("uWhite"), pal.light ? 1.25 : 1); gl.uniform3fv(g.at("uMoon"), rgb(pal.moon[1]).map((v) => v ** 2.2)); gl.uniform3fv(g.at("uGold"), GOLDEN); gl.uniform1f(g.at("uTime"), time % 600);
    if (haunted) { gl.uniform1i(g.at("uSkin"), 9); gl.uniform1f(g.at("uChrome"), 0); gl.uniform1f(g.at("uAlpha"), 0.34 * run); at("goat", TILE, goatX + this.ghostX); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); }
    const eye = this.goat.eye; gl.uniform1i(g.at("uSkin"), 5); gl.uniform1f(g.at("uChrome"), metal.chrome); gl.uniform1f(g.at("uGilt"), gilt); gl.uniform1f(g.at("uAlpha"), 1); gl.uniform1f(g.at("uRun"), (this.distance * 0.0016) % 6.2832); gl.uniform2f(g.at("uEye"), (eye[0] - TILE[0]) / TILE[2], (eye[1] - TILE[1]) / TILE[3]); at("goat", TILE, goatX); if (!sky) gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);

    // Embers, always drifting right to left. They all but vanish while someone types, until the goat itself throws sparks.
    const calm = this.opt.stay ? 1 : 1 - run * (0.9 - metal.power * 0.55); dots(this.motes.map((q) => [q.x * w - px * 40 * q.z, q.y * h + down * 0.2 * q.z, q.r, (0.2 + 0.5 * Math.abs(Math.sin(time * 0.9 + q.s))) * q.z * calm]), warm); gl.bindVertexArray(null);
  }

  private makeMoon(r: number) {
    const c = document.createElement("canvas"), k = Math.min(this.ratio, 1024 / (r * 5)), s = r * 5; c.width = c.height = Math.ceil(s * k);
    const g = c.getContext("2d")!, m = s / 2, rnd = random(21); g.scale(k, k);
    const halo = g.createRadialGradient(m, m, r * 0.9, m, m, m); halo.addColorStop(0, this.pal.halo); halo.addColorStop(0.35, this.pal.halo.replace(/[\d.]+\)$/, "0.1)")); halo.addColorStop(1, "transparent"); g.fillStyle = halo; g.fillRect(0, 0, s, s);
    const face = g.createRadialGradient(m - r * 0.35, m - r * 0.42, r * 0.1, m, m, r * 1.05); face.addColorStop(0, this.pal.moon[0]); face.addColorStop(0.55, this.pal.moon[1]); face.addColorStop(1, this.pal.moon[2]); g.beginPath(); g.arc(m, m, r, 0, 6.3); g.fillStyle = face; g.fill(); g.clip();
    for (let i = 0; i < 26; i++) {
      const a = rnd() * 6.28, d = Math.sqrt(rnd()) * r * 0.94, cr = r * (0.03 + rnd() * rnd() * 0.17), x = m + Math.cos(a) * d, y = m + Math.sin(a) * d;
      g.globalAlpha = 0.1 + rnd() * 0.1; g.fillStyle = this.pal.moon[2]; g.beginPath(); g.arc(x, y, cr, 0, 6.3); g.fill(); g.globalAlpha = 0.16; g.strokeStyle = this.pal.moon[0]; g.lineWidth = cr * 0.16; g.beginPath(); g.arc(x, y, cr, 0.4, 2.6); g.stroke();
    }
    return c;
  }
}

import { Goat } from "./goat";
import { readPalette, type ScenePalette } from "./palette";
import { animate, fitCanvas, reducedMotion } from "./ticker";

/**
 * The world behind the typing test: a moon, three ranges of mountains, and the
 * ridge the goat runs along. The terrain ahead is raised by the typist's own
 * speed, so a fast run is literally a climb.
 */

const STEP = 10;
const TABLE = 1024;
/** Ground speed of the goat, in its own units per second, for each word per minute. Gallops from about 50 WPM. */
const PER_WPM = 5.2;
/** How quickly the goat runs out of push, per second. */
const DRAG = 2.1;
const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const ease = (t: number) => t * t * (3 - 2 * t);

function random(seed: number) {
  let s = seed >>> 0;
  return () => { s = (s + 0x6d2b79f5) >>> 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}

/** A looping mountain skyline: ridged noise, so peaks are sharp and valleys are wide. */
export function skyline(seed: number, octaves: number[], sharp: number): Float32Array {
  const rnd = random(seed), out = new Float32Array(TABLE);
  let amp = 1, total = 0;
  for (const cells of octaves) {
    const knots = Array.from({ length: cells }, () => rnd());
    for (let i = 0; i < TABLE; i++) {
      const u = (i / TABLE) * cells, k = Math.floor(u), f = ease(u - k);
      const n = mix(knots[k % cells], knots[(k + 1) % cells], f);
      out[i] += Math.pow(1 - Math.abs(n * 2 - 1), sharp) * amp;
    }
    total += amp; amp *= 0.46;
  }
  return out.map((v) => v / total);
}
const sample = (t: Float32Array, x: number) => { const u = ((x % TABLE) + TABLE) % TABLE, i = Math.floor(u); return mix(t[i], t[(i + 1) % TABLE], u - i); };

interface Mote { x: number; y: number; z: number; r: number; s: number }
interface Puff { x: number; y: number; vx: number; vy: number; r: number; life: number }
interface Star { x: number; y: number; r: number; p: number }

export interface RidgeOptions {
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
  /** Where text crosses the scene, in canvas pixels: a cloud passes the moon there so it can be read. */
  veil?: () => { y: number; h: number; bottom: number } | null;
  /** A staircase of ledges climbed by scrolling, instead of a ridge run by typing. */
  climb?: boolean;
}

/** One ledge per tier: a flat stretch, then a steep pitch up to the next. */
export const LEDGE = { length: 640, rise: 310, count: 6 };

export class RidgeScene {
  readonly goat = new Goat();
  private ghost = new Goat();
  private ctx: CanvasRenderingContext2D;
  private pal!: ScenePalette;
  private moonSprite: HTMLCanvasElement | null = null;
  private fogSprite: HTMLCanvasElement | null = null;
  private cloudSprite: HTMLCanvasElement | null = null;
  private veil = { y: 0, h: 0, ty: 0, th: 0, bottom: 0, on: 0, want: 0, next: 0 };
  private ghostLayer: HTMLCanvasElement | null = null;
  private far = [skyline(11, [7, 17, 37, 79, 163], 1.25), skyline(29, [9, 23, 49, 103], 1.2), skyline(47, [9, 21, 43, 87], 1.35)];
  private ground = new Map<number, number>();
  private stars: Star[] = [];
  private motes: Mote[] = [];
  private puffs: Puff[] = [];
  private w = 0; private h = 0; private ratio = 1;
  private camera = 0;
  private distance = 0;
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
  private climbTo = LEDGE.length * 0.22;
  private facing = 1;
  private flash = 0;
  private time = 0;
  private still = reducedMotion();
  private stop: () => void;
  private onTheme = () => { this.pal = readPalette(); this.moonSprite = this.fogSprite = this.cloudSprite = null; if (this.still) this.frame(0); };
  private onPointer = (e: PointerEvent) => { if (e.pointerType !== "touch") { this.pointer.tx = e.clientX / window.innerWidth - 0.5; this.pointer.ty = e.clientY / window.innerHeight - 0.5; } };
  private resize: ResizeObserver;

  constructor(private canvas: HTMLCanvasElement, private opt: RidgeOptions = {}) {
    this.ctx = canvas.getContext("2d")!;
    this.pal = readPalette(); this.cruise = this.pace = opt.cruise ?? 0; if (this.cruise && !this.still) for (let i = 0; i < 40; i++) { this.goat.speed = this.cruise * PER_WPM; this.goat.update(1 / 60); }
    const rnd = random(7);
    this.stars = Array.from({ length: 110 }, () => ({ x: rnd(), y: Math.pow(rnd(), 1.5) * 0.72, r: 0.4 + rnd() * rnd() * 1.5, p: rnd() * 6.28 }));
    this.motes = Array.from({ length: 46 }, () => ({ x: rnd(), y: rnd(), z: 0.25 + rnd() * 0.75, r: 0.6 + rnd() * 1.7, s: rnd() * 6.28 }));
    window.addEventListener("themechange", this.onTheme);
    window.addEventListener("pointermove", this.onPointer, { passive: true });
    this.resize = new ResizeObserver(() => { this.moonSprite = null; if (this.still) this.frame(0); });
    this.resize.observe(canvas);
    this.stop = this.still ? () => undefined : animate(canvas, (dt) => this.frame(dt));
    if (this.still) { for (let i = 0; i < 90; i++) this.goat.update(1 / 60); this.frame(0); }
  }

  destroy() {
    this.stop(); this.resize.disconnect();
    window.removeEventListener("themechange", this.onTheme);
    window.removeEventListener("pointermove", this.onPointer);
  }

  /** Start or end the run. */
  run(on: boolean) { this.wantRun = on; if (!on) { this.wpm = this.drive = this.lastKey = 0; this.ghostGap = null; } }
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
  /** How far behind (+) or ahead (-) your personal best is, in words. Null hides the ghost. */
  setGhost(gap: number | null) { this.ghostGap = gap; }
  trip() { this.goat.trip(); }
  celebrate() { this.goat.celebrate(); this.flash = 1; }
  setScroll(progress: number) { this.scroll = progress; }
  /** 0 is the first ledge, 1 the last. */
  setClimb(progress: number) { this.climbTo = LEDGE.length * (0.22 + clamp(progress, 0, 1) * (LEDGE.count - 1)); }

  private get narrow() { return this.w < 760; }

  /** Terrain height (px above the base line) at a world position. */
  private heightAt(x: number): number {
    const i = Math.floor(x / STEP), f = x / STEP - i;
    return mix(this.knot(i), this.knot(i + 1), f);
  }
  private knot(i: number): number {
    const known = this.ground.get(i);
    if (known !== undefined) return known;
    const x = i * STEP;
    if (this.opt.climb) {
      const u = clamp(x / LEDGE.length, -1, LEDGE.count - 0.45), step = Math.floor(u), f = u - step, rough = sample(this.far[2], x * 0.7) * 9 + Math.sin(i * 12.9898) * 1.4;
      const value = (step + ease(clamp((f - 0.44) / 0.56, 0, 1))) * LEDGE.rise + rough * (f > 0.44 ? 2.1 : 0.5) + (x > LEDGE.length * (LEDGE.count - 0.55) ? -(x - LEDGE.length * (LEDGE.count - 0.55)) * 0.9 : 0);
      this.ground.set(i, value); return value;
    }
    // The lookout: a crag at world 0 where the goat waits, blending into rolling ridge.
    const crag = Math.exp(-Math.pow((x + 24) / 128, 2)) * 58 + Math.exp(-Math.pow((x + 190) / 260, 2)) * 34 + clamp(1 - Math.abs(x) / 70, 0, 1) * 6;
    const roll = Math.sin(x * 0.0047) * 17 + Math.sin(x * 0.0131 + 2) * 8 + sample(this.far[2], x * 0.42) * 15 + Math.sin(i * 12.9898) * 1.1;
    const flat = Math.exp(-Math.pow(x / 52, 4));
    const value = crag + roll * (1 - flat * 0.92) + this.lift * ease(clamp((x - 420) / 900, 0, 1));
    this.ground.set(i, value);
    return value;
  }

  private frame(dt: number) {
    const size = fitCanvas(this.canvas); this.w = size.w; this.h = size.h; this.ratio = size.ratio;
    this.time += dt;
    this.step(dt);
    this.paint();
  }

  private step(dt: number) {
    const k = (rate: number) => 1 - Math.exp(-dt * rate);
    this.running = mix(this.running, this.wantRun ? 1 : 0, k(this.wantRun ? 2.2 : 1.6));
    if (this.lastKey) {
      const give = this.drive * k(13), quiet = this.time - this.lastKey, brake = clamp((quiet - Math.max(0.32, this.rhythm * 2.2)) / 0.22, 0, 1); this.drive -= give;
      this.pace = Math.min(230, (this.pace + give) * Math.exp(-dt * mix(DRAG, 5.5, brake))); if (brake === 1 && this.pace < 2.5) this.pace = 0;
    } else this.pace = mix(this.pace, this.wantRun ? this.wpm : this.cruise, k(this.wantRun ? 2.4 : 1.6));
    this.pointer.x = mix(this.pointer.x, this.pointer.tx, k(3)); this.pointer.y = mix(this.pointer.y, this.pointer.ty, k(3));
    this.flash = Math.max(0, this.flash - dt * 0.7);
    if (this.opt.veil && (this.veil.next -= dt) <= 0) {
      const v = this.veil, at = this.opt.veil(); v.next = 0.25; v.want = at ? 1 : 0;
      if (at) { v.ty = at.y; v.th = at.h; v.bottom = at.bottom; if (v.on < 0.02) { v.y = at.y; v.h = at.h; } }
    }
    this.veil.on = this.still ? this.veil.want : mix(this.veil.on, this.veil.want, k(3)); this.veil.y = mix(this.veil.y, this.veil.ty, k(8)); this.veil.h = mix(this.veil.h, this.veil.th, k(8));
    const zoom = this.zoom;
    let speed = this.pace * PER_WPM;
    if (this.opt.climb) {
      if (!this.time || this.distance === 0) this.distance = this.climbTo;
      const move = (this.climbTo - this.distance) * k(4.2), top = 1500 * dt, d = clamp(move, -top, top);
      this.distance += d; speed = Math.min(620, Math.abs(d) / Math.max(dt, 0.001) / zoom); if (Math.abs(d) > 0.25) this.facing = d > 0 ? 1 : -1;
    } else this.distance += this.goat.velocity * zoom * dt;
    // Terrain still to come rises and falls with how fast you are typing. It changes with the ground covered,
    // not with time, so a pause can never leave a cliff behind.
    this.lift = mix(this.lift, clamp((this.pace - 25) * 1.5, -20, 150), 1 - Math.exp((-this.goat.velocity * zoom * dt) / 520));
    this.goat.speed = speed; this.goat.look = -this.pointer.y * 1.4;
    const base = this.heightAt(this.distance);
    this.goat.update(dt, (dx) => -(this.heightAt(this.distance + dx * zoom * this.facing) - base) / zoom);
    this.camera = this.opt.climb ? mix(this.camera || base, base, k(7)) : mix(this.camera, base * 0.72, k(2.6));

    if (this.pace > 40 && Math.random() < dt * this.pace * 0.13) this.puffs.push({ x: this.distance - 26 * zoom + Math.random() * 40 * zoom, y: 0, vx: -speed * 0.12 - Math.random() * 30, vy: 14 + Math.random() * 26, r: 2 + Math.random() * 4 * zoom, life: 1 });
    this.puffs = this.puffs.filter((p) => { p.life -= dt * 1.9; p.x += p.vx * dt; p.y += p.vy * dt; p.r += dt * 9; return p.life > 0; });
    if (this.ghostGap !== null) {
      this.ghostX = mix(this.ghostX, clamp(this.ghostGap * 46, -this.w * 0.36, this.w * 0.4), k(2));
      this.ghost.speed = Math.max(60, speed);
      const gx = this.distance + this.ghostX, gb = this.heightAt(gx);
      this.ghost.update(dt, (dx) => -(this.heightAt(gx + dx * zoom) - gb) / zoom);
    }
    if (this.ground.size > 1400) for (const key of this.ground.keys()) if (key * STEP < this.distance - 2600) this.ground.delete(key);
    const wind = 12 + this.pace * 1.6;
    for (const m of this.motes) { m.x -= (wind * m.z * dt) / Math.max(400, this.w); m.y -= dt * 0.012 * m.z; if (m.x < -0.03) { m.x = 1.03; m.y = Math.random(); } if (m.y < -0.03) m.y = 1.02; }
  }

  /** Height of the ridge. While someone types it is always on screen, however tall the page above it is. */
  private get level() {
    const rest = this.h * (this.opt.level ?? 0.86);
    return this.opt.climb || this.opt.stay ? rest : mix(rest, Math.min(rest, window.innerHeight * 0.93), ease(clamp(this.running, 0, 1)));
  }
  private get zoom() {
    const rest = (this.opt.zoom ?? 1) * clamp(Math.min(this.h / 560, this.w / 520), 0.52, 1.62); if (this.opt.stay || this.opt.climb) return rest;
    // Running, it has to fit between the text and the ground: 205 is hoof to horn tip, mid-leap.
    const room = this.veil.bottom ? (this.level - this.veil.bottom - 12) / 205 : 2;
    return mix(rest, clamp(Math.min(rest * 0.78, room), 0.5, 1.62), ease(clamp(this.running, 0, 1)));
  }

  private paint() {
    const { ctx, w, h, pal } = this, run = ease(clamp(this.running, 0, 1));
    ctx.setTransform(this.ratio, 0, 0, this.ratio, 0, 0);
    const level = this.level, px = this.pointer.x, py = this.pointer.y;
    // Climbing sinks the horizon: far things fall slowly, near things fast.
    const height = this.opt.climb ? this.camera / (LEDGE.rise * (LEDGE.count - 1)) : 0, down = this.scroll * h + height * h * 0.62;
    const rest = this.opt.anchor ?? (this.narrow ? 0.66 : 0.755);
    const shift = this.opt.stay ? 0 : run, goatX = w * mix(rest, 0.5, shift) - px * 10;

    const sky = ctx.createLinearGradient(0, 0, 0, level);
    sky.addColorStop(0, pal.sky); sky.addColorStop(0.42, pal.sky); sky.addColorStop(1, pal.horizon);
    ctx.fillStyle = sky; ctx.fillRect(0, 0, w, h);

    if (!pal.light) {
      ctx.fillStyle = pal.star;
      for (const s of this.stars) { ctx.globalAlpha = 0.25 + 0.6 * Math.abs(Math.sin(this.time * 0.7 + s.p)); ctx.fillRect((((s.x * w - this.distance * 0.012 - px * 14) % w) + w) % w, s.y * level + down * 0.42 - py * 8, s.r, s.r); }
      ctx.globalAlpha = 1;
    }

    // Moon.
    const r = Math.min(w * (this.narrow ? 0.33 : 0.155), h * 0.25) * (this.opt.moon ?? 1), size = r * 5;
    this.moonSprite ??= this.makeMoon(r);
    const grow = 1 + height * 0.85, mx = goatX + (this.narrow ? 0 : 6) + shift * w * 0.13 - px * 26, my = level - r * (this.narrow ? 1.02 : 1.2) * grow + (this.opt.climb ? -height * h * 0.05 : down * 0.5) - py * 16 + shift * h * 0.03;
    ctx.drawImage(this.moonSprite, mx - (size * grow) / 2, my - (size * grow) / 2, size * grow, size * grow);

    if (this.veil.on > 0.01) this.paintCloud(mx, r * grow);

    // Distant ranges.
    const layers: Array<[number, number, number, number, number]> = [[0, 0.4, 0.05, 0.62, 0.32], [1, 0.27, 0.11, 0.9, 0.2], [2, 0.13, 0.24, 1.1, 0.1]];
    layers.forEach(([i, height, drift, stretch, parallax]) => {
      const top = level + down * parallax - py * (4 + i * 5), shift = this.distance * drift + i * 311 + px * (18 + i * 16);
      ctx.beginPath(); ctx.moveTo(0, h);
      // The ranges open into a valley around the moon, so the goat always stands out.
      const open = (x: number) => 1 - (0.62 - i * 0.12) * Math.exp(-(((x - mx) / (r * 1.75)) ** 2));
      for (let x = 0; x <= w + 8; x += 8) ctx.lineTo(x, top - sample(this.far[i], (x + shift) * stretch * 0.5) * h * height * open(x) + h * (0.015 + i * 0.012));
      ctx.lineTo(w, h); ctx.closePath();
      ctx.fillStyle = pal.ridges[i]; ctx.fill();
      ctx.strokeStyle = pal.moon[0]; ctx.lineWidth = 1; ctx.globalAlpha = 0.2 - i * 0.05; ctx.stroke(); ctx.globalAlpha = 1;
      if (i < 2) this.fog(level - h * (0.02 - i * 0.05) + down * parallax, 0.5 - i * 0.12, i);
    });

    // The ridge underfoot.
    const zoom = this.zoom, y0 = level + this.camera + down * 0.02, origin = this.distance - goatX;
    const y = (x: number) => y0 - this.heightAt(x + origin);
    ctx.beginPath(); ctx.moveTo(-4, h + 4);
    for (let x = -4; x <= w + STEP; x += STEP) ctx.lineTo(x, y(x));
    ctx.lineTo(w + 4, h + 4); ctx.closePath();
    const soil = ctx.createLinearGradient(0, level - 60, 0, h); soil.addColorStop(0, pal.ground); soil.addColorStop(1, pal.groundLow);
    ctx.fillStyle = soil; ctx.fill();
    const glow = ctx.createLinearGradient(goatX - w * 0.55, 0, goatX + w * 0.55, 0);
    glow.addColorStop(0, "transparent"); glow.addColorStop(0.5, pal.line); glow.addColorStop(1, "transparent");
    ctx.beginPath(); for (let x = -4; x <= w + STEP; x += STEP) { if (x < 0) ctx.moveTo(x, y(x)); else ctx.lineTo(x, y(x)); }
    ctx.strokeStyle = glow; ctx.lineWidth = 7; ctx.globalAlpha = 0.16; ctx.stroke(); ctx.lineWidth = 1.7; ctx.globalAlpha = 0.95; ctx.stroke(); ctx.globalAlpha = 1;

    ctx.fillStyle = pal.dust;
    for (const p of this.puffs) { const sx = p.x - origin; ctx.globalAlpha = p.life * 0.32; ctx.beginPath(); ctx.arc(sx, y(sx) - p.y * (1 - p.life) - 2, p.r, 0, 6.3); ctx.fill(); }
    ctx.globalAlpha = 1;

    if (this.ghostGap !== null && run > 0.3) this.paintGhost(goatX + this.ghostX, y(goatX + this.ghostX), zoom, 0.34 * run);
    if (this.facing < 0) { ctx.save(); ctx.translate(goatX, y(goatX)); ctx.scale(-1, 1); this.goat.draw(ctx, 0, 0, zoom, pal.goat); ctx.restore(); }
    else this.goat.draw(ctx, goatX, y(goatX), zoom, pal.goat);

    // Embers, always drifting right to left. They all but vanish while someone types: nothing should move but the goat.
    const calm = this.opt.stay ? 1 : 1 - run * 0.9;
    ctx.fillStyle = pal.dust;
    for (const m of this.motes) {
      const x = m.x * w - px * 40 * m.z, yy = m.y * h + down * 0.2 * m.z;
      ctx.globalAlpha = (0.2 + 0.5 * Math.abs(Math.sin(this.time * 0.9 + m.s))) * m.z * calm; ctx.beginPath(); ctx.arc(x, yy, m.r, 0, 6.3); ctx.fill();
    }
    ctx.globalAlpha = 1;
    if (this.flash > 0) { ctx.globalAlpha = this.flash * 0.22; ctx.fillStyle = pal.moon[0]; ctx.fillRect(0, 0, w, h); ctx.globalAlpha = 1; }
  }

  /** Drawn on its own layer first, so the see-through goat has no visible joints. */
  private paintGhost(x: number, y: number, zoom: number, alpha: number) {
    const k = this.ratio * zoom, c = (this.ghostLayer ??= document.createElement("canvas")), size = Math.ceil(280 * k);
    if (c.width !== size) c.width = c.height = size;
    const g = c.getContext("2d")!; g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, size, size); g.setTransform(this.ratio, 0, 0, this.ratio, 0, 0);
    this.ghost.draw(g, 140 * zoom, 230 * zoom, zoom, { ...this.pal.goat, body: this.pal.moon[1], bodyLow: this.pal.moon[2], far: this.pal.moon[2], rim: this.pal.moon[0] });
    this.ctx.globalAlpha = alpha; this.ctx.drawImage(c, x - 140 * zoom, y - 230 * zoom, 280 * zoom, 280 * zoom); this.ctx.globalAlpha = 1;
  }

  /** A long cloud behind the text, with a few wisps trailing right to left. */
  private paintCloud(mx: number, r: number) {
    const { ctx, veil, pal } = this, { y, h } = veil, puff = (x: number, cy: number, w: number, ph: number, alpha: number) => { ctx.globalAlpha = alpha; ctx.drawImage(this.cloudSprite!, x - w / 2, cy - ph / 2, w, ph); };
    this.cloudSprite ??= this.makeCloud();
    puff(mx, y, r * 4.4, h * 2, pal.veil * veil.on);
    for (let i = 0; i < 5; i++) {
      const s = (((i * 0.23 - this.time * (0.006 + i * 0.002) - this.distance * 0.00002) % 1) + 1) % 1;
      puff(mx + (s - 0.5) * r * 3.6, y + [-0.95, 0.9, -1.35, 1.3, 0.55][i] * h, r * (1.3 + (i % 3) * 0.45), h * (0.34 + (i % 2) * 0.16), pal.veil * veil.on * 0.75 * Math.sin(s * Math.PI));
    }
    ctx.globalAlpha = 1;
  }

  private makeCloud() {
    const c = document.createElement("canvas"); c.width = 256; c.height = 256;
    const g = c.getContext("2d")!, f = g.createRadialGradient(128, 128, 0, 128, 128, 128), at = (a: number) => this.pal.cloud.replace(/[\d.]+\)$/, `${a})`); f.addColorStop(0, at(1)); f.addColorStop(0.5, at(1)); f.addColorStop(0.72, at(0.6)); f.addColorStop(1, at(0));
    g.fillStyle = f; g.fillRect(0, 0, 256, 256);
    return c;
  }

  private fog(y: number, alpha: number, seed: number) {
    const { ctx, w, h } = this;
    this.fogSprite ??= this.makeFog();
    ctx.globalAlpha = alpha;
    for (let i = 0; i < 3; i++) {
      const span = w * 1.7, x = ((((i * 0.37 + seed * 0.21) * span - this.time * (9 + seed * 7) - this.distance * (0.06 + seed * 0.08)) % span) + span) % span - w * 0.45;
      ctx.drawImage(this.fogSprite, x, y - h * 0.09, w * 0.75, h * 0.18);
    }
    ctx.globalAlpha = 1;
  }

  private makeFog() {
    const c = document.createElement("canvas"); c.width = 512; c.height = 128;
    const g = c.getContext("2d")!; g.scale(1, 0.25);
    const f = g.createRadialGradient(256, 256, 0, 256, 256, 256); f.addColorStop(0, this.pal.horizon); f.addColorStop(1, "transparent");
    g.fillStyle = f; g.fillRect(0, 0, 512, 512);
    return c;
  }

  private makeMoon(r: number) {
    const c = document.createElement("canvas"), k = Math.min(this.ratio, 2), s = r * 5; c.width = c.height = Math.ceil(s * k);
    const g = c.getContext("2d")!, m = s / 2, rnd = random(21); g.scale(k, k);
    const halo = g.createRadialGradient(m, m, r * 0.9, m, m, m); halo.addColorStop(0, this.pal.halo); halo.addColorStop(0.35, this.pal.halo.replace(/[\d.]+\)$/, "0.1)")); halo.addColorStop(1, "transparent");
    g.fillStyle = halo; g.fillRect(0, 0, s, s);
    const face = g.createRadialGradient(m - r * 0.35, m - r * 0.42, r * 0.1, m, m, r * 1.05); face.addColorStop(0, this.pal.moon[0]); face.addColorStop(0.55, this.pal.moon[1]); face.addColorStop(1, this.pal.moon[2]);
    g.beginPath(); g.arc(m, m, r, 0, 6.3); g.fillStyle = face; g.fill(); g.clip();
    for (let i = 0; i < 26; i++) {
      const a = rnd() * 6.28, d = Math.sqrt(rnd()) * r * 0.94, cr = r * (0.03 + rnd() * rnd() * 0.17), x = m + Math.cos(a) * d, y = m + Math.sin(a) * d;
      g.globalAlpha = 0.1 + rnd() * 0.1; g.fillStyle = this.pal.moon[2]; g.beginPath(); g.arc(x, y, cr, 0, 6.3); g.fill();
      g.globalAlpha = 0.16; g.strokeStyle = this.pal.moon[0]; g.lineWidth = cr * 0.16; g.beginPath(); g.arc(x, y, cr, 0.4, 2.6); g.stroke();
    }
    return c;
  }
}

/**
 * The GOAT: a jointed ibex drawn on a 2D canvas.
 *
 * Side view, facing right. Local units: the ground is y = 0, up is negative and
 * the withers sit about 98 units above the ground. Feet are planted on whatever
 * terrain the caller describes, and ground speed drives the stride length and
 * timing together, so hooves never slide.
 */

export interface GoatPalette {
  body: string;
  bodyLow: string;
  far: string;
  rim: string;
  /** Rim colour near the ground: dimmer, but never invisible. */
  rimLow: string;
  eye: string;
}

type Pt = [number, number];
interface Shape { far: Path2D; near: Path2D; hoofFar: Path2D; hoofNear: Path2D; torso: Path2D; neck: Path2D; head: Path2D; ear: Path2D; hornFar: Path2D; hornNear: Path2D; face: Path2D; coat: Path2D; eye: Pt; gaze: number }
interface LegSpec {
  hip: Pt;
  upper: number;
  lower: number;
  bend: 1 | -1;
  hind: boolean;
  /** Phase offsets for walk, trot and gallop. */
  phase: [number, number, number];
}

const TAU = Math.PI * 2;
const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const smooth = (t: number) => t * t * (3 - 2 * t);

// Order matters for drawing: far side first.
const LEGS: LegSpec[] = [
  { hip: [-37, -68], upper: 37, lower: 25, bend: 1, hind: true, phase: [0.5, 0.5, 0.1] },
  { hip: [30, -62], upper: 30, lower: 26, bend: -1, hind: false, phase: [0.75, 0, 0.58] },
  { hip: [-39, -68], upper: 37, lower: 25, bend: 1, hind: true, phase: [0, 0, 0] },
  { hip: [31, -62], upper: 30, lower: 26, bend: -1, hind: false, phase: [0.25, 0.5, 0.46] },
];
const STAND: number[] = [-33, 36, -45, 27];
const FETLOCK = 6;

/** Damped spring for everything that should lag behind: ears, beard, tail, body. */
class Spring {
  value: number;
  velocity = 0;
  constructor(value: number, private stiffness: number, private damping: number) { this.value = value; }
  step(target: number, dt: number) {
    this.velocity += ((target - this.value) * this.stiffness - this.velocity * this.damping) * dt;
    this.value += this.velocity * dt;
    return this.value;
  }
}

function spline(path: Path2D, pts: Pt[], closed = true, k = 0.5) {
  const n = pts.length;
  const at = (i: number) => (closed ? pts[(i + n) % n] : pts[clamp(i, 0, n - 1)]);
  path.moveTo(pts[0][0], pts[0][1]);
  for (let i = 0; i < (closed ? n : n - 1); i++) {
    const p0 = at(i - 1), p1 = at(i), p2 = at(i + 1), p3 = at(i + 2), s = k / 3;
    path.bezierCurveTo(p1[0] + (p2[0] - p0[0]) * s, p1[1] + (p2[1] - p0[1]) * s, p2[0] - (p3[0] - p1[0]) * s, p2[1] - (p3[1] - p1[1]) * s, p2[0], p2[1]);
  }
  if (closed) path.closePath();
}

/** A limb segment: two circles and the skin stretched between them. */
function bone(path: Path2D, a: Pt, ra: number, b: Pt, rb: number) {
  const ang = Math.atan2(b[1] - a[1], b[0] - a[0]);
  path.moveTo(a[0] + Math.cos(ang + Math.PI / 2) * ra, a[1] + Math.sin(ang + Math.PI / 2) * ra);
  path.arc(a[0], a[1], ra, ang + Math.PI / 2, ang + Math.PI * 1.5);
  path.arc(b[0], b[1], rb, ang - Math.PI / 2, ang + Math.PI / 2);
  path.closePath();
}

const rot = (p: Pt, a: number, o: Pt = [0, 0]): Pt => {
  const c = Math.cos(a), s = Math.sin(a), x = p[0] - o[0], y = p[1] - o[1];
  return [o[0] + x * c - y * s, o[1] + x * s + y * c];
};

export class Goat {
  /** Ground speed in local units per second. Set this; the gait follows. */
  speed = 0;
  /** Where the goat looks, -1 (behind and down) to 1 (ahead and up). */
  look = 0;
  /** Extra height for leaps, in local units. */
  leap = 0;
  private phase = 0;
  private time = 0;
  private v = 0;
  private bodyY = new Spring(0, 150, 20);
  private pitch = new Spring(0, 120, 18);
  private head = new Spring(0, 60, 11);
  private neck = new Spring(0, 60, 11);
  private ear = new Spring(0, 220, 13);
  private beard = new Spring(0, 90, 7);
  private tail = new Spring(0, 160, 9);
  private stumble = 0;
  private joy = 0;
  /** Speeding up (+) or braking (-), eased. */
  private push = 0;
  /** Spine: 1 is gathered with the back arched, -1 is stretched out in mid-leap. */
  private flex = 0;
  private waiting = 0;
  private blink = 0;
  private nextBlink = 2;
  private nextFlick = 1.4;
  private nextTail = 2.6;
  private flick = 0;
  private wag = 0;
  private feet: Array<{ x: number; y: number; lift: number; roll: number }> = STAND.map((x) => ({ x, y: 0, lift: 0, roll: 0 }));

  /** A typo: the head dips and the front end buckles for a moment. */
  trip() { this.stumble = 1; }
  /** A personal best: rear up. */
  celebrate() { this.joy = 1; }
  get stride() { return this.phase; }
  /** Actual ground speed: it takes legs a moment to catch up with `speed`. Move the world by this and hooves never slide. */
  get velocity() { return this.v; }

  update(dt: number, ground: (dx: number) => number = () => 0) {
    dt = Math.min(dt, 0.05); this.made = null;
    this.time += dt;
    const was = this.v; this.v = mix(this.v, this.speed, 1 - Math.exp(-dt * 7)); if (this.speed === 0 && this.v < 3) this.v = 0;
    const v = this.v; this.push = mix(this.push, clamp((v - was) / Math.max(dt, 0.001) / 700, -1, 1), 1 - Math.exp(-dt * 9));
    const brake = Math.max(0, -this.push);
    const moving = clamp(v / 26, 0, 1);
    const trot = smooth(clamp((v - 90) / 90, 0, 1));
    const gallop = smooth(clamp((v - 250) / 130, 0, 1));
    // At full speed the stride gets longer, not just quicker.
    const reach = (mix(mix(13, 19, trot), 29, gallop) + clamp((v - 430) / 420, 0, 1) * 10) * smooth(moving);
    const duty = mix(mix(0.64, 0.5, trot), 0.34, gallop);
    const lift = mix(mix(7, 14, trot), 21, gallop) * moving;
    // One stance covers 2 * reach of ground, so the cycle time follows from speed.
    const period = reach > 1 ? clamp((2 * reach) / (duty * Math.max(v, 1)), 0.23, 1.6) : 1.2;
    this.phase = (this.phase + (moving > 0.02 ? dt / period : 0)) % 1;

    this.flex = Math.cos((this.phase - 0.02) * TAU) * gallop;
    this.waiting = v > 1 ? 0 : this.waiting + dt;

    this.stumble = Math.max(0, this.stumble - dt * 3.2);
    this.joy = Math.max(0, this.joy - dt * 0.62);
    const trip = Math.sin(this.stumble * Math.PI) * this.stumble;
    const rear = Math.sin(clamp(this.joy, 0, 1) * Math.PI) * (this.joy > 0 ? 1 : 0);

    LEGS.forEach((leg, i) => {
      const offset = mix(mix(leg.phase[0], leg.phase[1], trot), leg.phase[2], gallop);
      const p = (this.phase + offset + 1) % 1;
      const home = mix(STAND[i], leg.hip[0] + (leg.hind ? -3 : 2), moving) + brake * (leg.hind ? 5 : 11);
      let x: number, up = 0, roll = 0;
      if (p < duty) x = home + mix(reach, -reach, p / duty);
      else {
        const s = (p - duty) / (1 - duty);
        x = home + mix(-reach, reach, smooth(s));
        up = Math.sin(Math.PI * Math.pow(s, 0.85)) * lift;
        roll = Math.sin(Math.PI * s) * (leg.hind ? 0.9 : 1.15) * moving;
      }
      // Kept waiting, it scrapes the ground with a front hoof.
      if (i === 3 && this.waiting > 2.2) { const w = (this.waiting - 2.2) % 3.4; if (w < 1.1) { const s = Math.sin((w / 1.1) * TAU); x += s * 9; up = Math.max(0, Math.sin((w / 1.1) * Math.PI)) * 5 * (s > 0 ? 1 : 0.35); roll = s > 0 ? 0.5 : 0.1; } }
      const f = this.feet[i];
      f.x = x; f.y = ground(x) - up; f.lift = up; f.roll = roll;
      if (rear > 0 && !leg.hind) { f.x = mix(f.x, leg.hip[0] + (i === 1 ? 30 : 22), rear); f.y = mix(f.y, i === 1 ? -92 : -78, rear); f.roll = mix(f.roll, 1.1, rear); }
    });

    const back = ground(-38), front = ground(32);
    const slope = Math.atan2(front - back, 70);
    const bounce = mix(Math.abs(Math.sin(this.phase * TAU)) * 2.4 * trot, Math.sin((this.phase + 0.02) * TAU) * 7.5, gallop) * moving;
    const breathe = Math.sin(this.time * 1.9) * 0.9 * (1 - moving);
    this.bodyY.step((back + front) / 2 + bounce + breathe + gallop * 4 + trip * 7 - rear * 6, dt);
    this.pitch.step(slope * 0.86 + Math.sin((this.phase + 0.27) * TAU) * 0.115 * gallop + trip * 0.1 - rear * 0.62 - this.push * (this.push > 0 ? 0.07 : 0.13), dt);

    // Head: nods with the gait, looks around while idle.
    const idleLook = Math.sin(this.time * 0.43) * 0.1 + Math.sin(this.time * 0.17 + 2) * 0.12;
    const nod = Math.sin((this.phase * (gallop > 0.5 ? 1 : 2) + 0.1) * TAU) * mix(0.05, 0.12, gallop) * moving;
    const turn = mix(idleLook - this.look * 0.22, 0.06, moving);
    this.neck.step(mix(0, 0.34, gallop) * moving + turn * 0.6 + nod + trip * 0.42 - slope * 0.5 + rear * 0.24 - brake * 0.26, dt);
    this.head.step(turn + nod * 0.7 + trip * 0.3 - gallop * 0.16 - slope * 0.35 + rear * 0.2, dt);

    this.nextFlick -= dt; if (this.nextFlick < 0) { this.flick = 1; this.nextFlick = 1.2 + Math.random() * 3.6; }
    this.nextTail -= dt; if (this.nextTail < 0) { this.wag = 1; this.nextTail = 2 + Math.random() * 4; }
    this.nextBlink -= dt; if (this.nextBlink < 0) { this.blink = 1; this.nextBlink = 1.8 + Math.random() * 3.4; }
    this.flick = Math.max(0, this.flick - dt * 3.4); this.wag = Math.max(0, this.wag - dt * 1.5); this.blink = Math.max(0, this.blink - dt * 7);
    const wind = clamp(v / 420, 0, 1);
    this.ear.step(wind * 0.5 + Math.sin(this.flick * 22) * this.flick * 0.55 - this.bodyY.velocity * 0.004, dt);
    this.beard.step(wind * 0.85 + this.head.velocity * -0.12 - this.bodyY.velocity * 0.006 + Math.sin(this.time * 1.4) * 0.05, dt);
    this.tail.step(wind * 0.45 + Math.sin(this.wag * 26) * this.wag * 0.5 - this.bodyY.velocity * 0.006, dt);
  }

  private made: Shape | null = null;
  /** Where the eye is, in local units. */
  get eye(): Pt { return this.shape().eye; }

  /** All parts of the body in this moment, built once per frame. */
  private shape(): Shape {
    if (this.made) return this.made;
    const by = this.bodyY.value - this.leap, pitch = this.pitch.value;
    const flex = this.flex, body = (p: Pt): Pt => {
      const hump = flex * 5.5 * (1 - Math.min(1, (p[0] / 58) ** 2)) * clamp((-p[1] - 40) / 45, 0, 1);
      const q = rot([p[0] * (1 - flex * 0.05), p[1] - hump], pitch, [0, -66]); return [q[0], q[1] + by];
    };
    const far = new Path2D(), near = new Path2D(), hoofFar = new Path2D(), hoofNear = new Path2D();

    LEGS.forEach((leg, i) => {
      const side = i < 2 ? far : near, hoof = i < 2 ? hoofFar : hoofNear, f = this.feet[i];
      const hip = body(leg.hip);
      const flying = this.leap > 0.5;
      const foot: Pt = [f.x, (flying ? Math.min(f.y, by + (leg.hind ? -4 : -14)) : f.y) - FETLOCK];
      const dx = foot[0] - hip[0], dy = foot[1] - hip[1];
      const max = leg.upper + leg.lower - 0.5, dist = clamp(Math.hypot(dx, dy), 18, max), k = dist / (Math.hypot(dx, dy) || 1);
      const end: Pt = [hip[0] + dx * k, hip[1] + dy * k];
      const base = Math.atan2(end[1] - hip[1], end[0] - hip[0]);
      const bendAngle = Math.acos(clamp((leg.upper ** 2 + dist ** 2 - leg.lower ** 2) / (2 * leg.upper * dist), -1, 1));
      const a = base + bendAngle * leg.bend;
      const joint: Pt = [hip[0] + Math.cos(a) * leg.upper, hip[1] + Math.sin(a) * leg.upper];
      if (leg.hind) {
        // Thigh: heavy at the hip, a rounded stifle in front, then a lean hock.
        const stifle: Pt = [mix(hip[0], joint[0], 0.46) + Math.cos(a - Math.PI / 2) * 6.5, mix(hip[1], joint[1], 0.46) + Math.sin(a - Math.PI / 2) * 6.5];
        bone(side, [hip[0] - 1, hip[1] - 4], 17.5, stifle, 11); bone(side, stifle, 10.4, joint, 4.6);
      } else {
        bone(side, [hip[0], hip[1] - 4], 13.5, [mix(hip[0], joint[0], 0.55), mix(hip[1], joint[1], 0.55)], 7.4);
        bone(side, [mix(hip[0], joint[0], 0.5), mix(hip[1], joint[1], 0.5)], 7.6, joint, 4.9);
      }
      bone(side, joint, 4.7, end, 3.3);
      // Pastern and cloven hoof.
      const toe = Math.atan2(end[1] - joint[1], end[0] - joint[0]);
      const h = Math.PI / 2 + (f.lift > 0.5 || flying ? clamp(toe - Math.PI / 2, -0.7, 0.9) * 0.6 + f.roll * 0.55 : 0);
      const P = (u: number, w: number): Pt => [end[0] + Math.cos(h) * u + Math.cos(h - Math.PI / 2) * w, end[1] + Math.sin(h) * u + Math.sin(h - Math.PI / 2) * w];
      const q = [P(-1, -3.2), P(-1, 3.4), P(5.9, 6.6), P(6.1, -3.6)];
      hoof.moveTo(q[0][0], q[0][1]); q.slice(1).forEach((c) => hoof.lineTo(c[0], c[1])); hoof.closePath();
    });

    // Torso.
    const torso = new Path2D();
    spline(torso, ([[25, -99], [6, -95.5], [-14, -94.5], [-32, -96], [-47, -90], [-55, -77], [-54, -62], [-43, -52], [-26, -51], [-6, -46], [14, -44.5], [31, -47], [44, -57], [49, -72], [43, -90]] as Pt[]).map(body), true, 0.92);
    // Tail.
    const root = body([-52, -84]), tw = this.tail.value;
    spline(torso, ([[-50, -88], [-60, -95], [-69, -101], [-66, -92], [-57, -80]] as Pt[]).map((p) => rot(body(p), -tw, root)), true, 0.8);

    // Neck and head hang off the withers.
    const nBase = body([33, -82]), na = this.neck.value + pitch;
    const poll = rot(body([55, -126]), this.neck.value, nBase);
    const neck = new Path2D();
    const N = (p: Pt) => rot(body(p), this.neck.value, nBase);
    spline(neck, [body([10, -96]), N([33, -112]), N([46, -129]), N([58, -133]), N([66, -118]), N([61, -101]), body([51, -78]), body([40, -62]), body([22, -72])], true, 0.86);
    const ha = this.head.value + na * 0.55;
    const H = (p: Pt): Pt => rot([poll[0] + p[0], poll[1] + p[1]], ha, poll);
    const head = new Path2D();
    spline(head, ([[-8, -3], [-1, -10], [8, -10.5], [17, -5.5], [27, 3.5], [35.5, 11], [36.5, 16], [33, 20], [26.5, 22.5], [17, 19.5], [6, 16.5], [-5, 12]] as Pt[]).map(H), true, 0.9);
    // Beard.
    const chin = H([24, 21]), bv = this.beard.value;
    spline(head, ([[29, 20.5], [27, 31], [18.5, 43], [18, 32], [14, 18]] as Pt[]).map((p) => rot(H(p), bv, chin)), true, 0.7);
    const ear = new Path2D(), er = H([-1, -3]);
    spline(ear, ([[1, -7], [-9, -7.5], [-20, -1.5], [-13, 2.4], [-1, 1]] as Pt[]).map((p) => rot(H(p), -this.ear.value * 0.7, er)), true, 0.8);

    const horn = (dx: number, dy: number, size: number) => {
      const path = new Path2D(), curve: Pt[] = [[7, -7], [7.5, -25], [-1, -43], [-17, -56], [-36, -61], [-54, -56]];
      const pts: Pt[] = [], out: Pt[] = [], inn: Pt[] = [], steps = 44;
      for (let i = 0; i <= steps; i++) {
        const t = (i / steps) * (curve.length - 1), j = Math.min(Math.floor(t), curve.length - 2), u = t - j;
        const g = (n: number) => curve[clamp(n, 0, curve.length - 1)], a = g(j - 1), b = g(j), c = g(j + 1), d = g(j + 2);
        const cr = (m: 0 | 1) => 0.5 * (2 * b[m] + (c[m] - a[m]) * u + (2 * a[m] - 5 * b[m] + 4 * c[m] - d[m]) * u * u + (3 * b[m] - a[m] - 3 * c[m] + d[m]) * u ** 3);
        pts.push([cr(0) * size + dx, cr(1) * size + dy]);
      }
      pts.forEach((p, i) => {
        const a = pts[Math.max(0, i - 1)], b = pts[Math.min(steps, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, t = i / steps;
        const nx = -(b[1] - a[1]) / l, ny = (b[0] - a[0]) / l, w = mix(5.4, 0.7, Math.pow(t, 1.25));
        // Growth rings on the leading edge, fading towards the tip.
        const ring = Math.pow(Math.abs(Math.sin(t * Math.PI * 8.5)), 0.6) * 1.9 * (1 - t) * (t > 0.04 ? 1 : 0);
        out.push([p[0] + nx * (w + ring), p[1] + ny * (w + ring)]); inn.unshift([p[0] - nx * w, p[1] - ny * w]);
      });
      [...out, ...inn].map(H).forEach((p, i) => (i ? path.lineTo(p[0], p[1]) : path.moveTo(p[0], p[1])));
      path.closePath();
      return path;
    };
    const hornFar = horn(6, 1.5, 0.95), hornNear = horn(0, 0, 1);
    // Face: brow, nostril and mouth. And a few strokes of coat on the chest, shoulder and haunch.
    const face = new Path2D(), coat = new Path2D();
    spline(face, ([[35, 17], [29, 17.4], [23.5, 15.4]] as Pt[]).map(H), false); spline(face, ([[32.6, 11.6], [31.4, 10.6], [30, 11.4]] as Pt[]).map(H), false); spline(face, ([[8, -3.4], [13, -4.4], [18.4, -1.2]] as Pt[]).map(H), false);
    spline(coat, ([[36, -96], [41, -84], [38, -70]] as Pt[]).map(body), false); spline(coat, ([[16, -78], [20, -64], [17, -52]] as Pt[]).map(body), false); spline(coat, ([[-26, -84], [-20, -70], [-26, -57]] as Pt[]).map(body), false);
    return (this.made = { far, near, hoofFar, hoofNear, torso, neck, head, ear, hornFar, hornNear, face, coat, eye: H([13.6, 0.6]), gaze: ha + 0.45 });
  }

  /** For metal: every part in its own colour channel. Left half: far legs, trunk, near legs. Right half: horn, head, ear. */
  relief(ctx: CanvasRenderingContext2D, x: number, y: number, half: number) {
    const s = this.shape(), fill = (dx: number, color: string, ...parts: Path2D[]) => { ctx.setTransform(1, 0, 0, 1, x + dx, y); ctx.fillStyle = color; for (const p of parts) ctx.fill(p); };
    ctx.globalCompositeOperation = "lighter"; fill(0, "#f00", s.far, s.hoofFar, s.hornFar); fill(0, "#0f0", s.torso, s.neck); ctx.setTransform(1, 0, 0, 1, x, y); const hip = this.bodyY.value - this.leap - 60, grow = ctx.createLinearGradient(0, hip - 16, 0, hip + 15); grow.addColorStop(0, "rgb(0 0 0)"); grow.addColorStop(1, "rgb(0 0 255)"); ctx.fillStyle = grow; ctx.fill(s.near); fill(0, "#00f", s.hoofNear); fill(half, "#f00", s.hornNear); fill(half, "#0f0", s.head); fill(half, "#00f", s.ear); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = "source-over";
  }

  draw(ctx: CanvasRenderingContext2D, x: number, y: number, scale: number, pal: GoatPalette) {
    const { far, near, hoofFar, hoofNear, torso, neck, head, ear, hornFar, hornNear, face, coat, eye, gaze } = this.shape();
    ctx.save();
    ctx.translate(x, y); ctx.scale(scale, scale);
    ctx.lineJoin = "round";
    ctx.fillStyle = pal.far; ctx.fill(far); ctx.fill(hoofFar); ctx.fill(hornFar);
    // Rim light: stroke the whole outline first, then lay the body over it, so
    // only the outer edge glows and the joints stay hidden.
    const rim = ctx.createLinearGradient(70, -190, -60, 10);
    rim.addColorStop(0, pal.rim); rim.addColorStop(0.5, pal.rim); rim.addColorStop(0.9, pal.rimLow);
    ctx.strokeStyle = rim; ctx.lineWidth = 3.1;
    const parts = [torso, neck, near, hoofNear, hornNear, head, ear];
    parts.forEach((p) => ctx.stroke(p));
    const fill = ctx.createLinearGradient(0, -190, 0, 0);
    fill.addColorStop(0, pal.body); fill.addColorStop(0.42, pal.body); fill.addColorStop(1, pal.bodyLow);
    ctx.fillStyle = fill;
    parts.slice(0, 5).forEach((p) => ctx.fill(p)); ctx.fill(head);
    ctx.lineWidth = 1.5; ctx.globalAlpha = 0.6; ctx.stroke(ear); ctx.globalAlpha = 1; ctx.fill(ear);
    ctx.strokeStyle = pal.rim; ctx.lineWidth = 0.9; ctx.lineCap = "round"; ctx.globalAlpha = 0.42; ctx.stroke(face); ctx.globalAlpha = 0.2; ctx.stroke(coat); ctx.globalAlpha = 1;
    // An amber eye with the slit pupil goats have.
    const open = 1 - Math.sin(this.blink * Math.PI);
    ctx.fillStyle = pal.eye; ctx.beginPath(); ctx.ellipse(eye[0], eye[1], 2.3, 1.75 * open + 0.12, gaze, 0, TAU); ctx.fill();
    if (scale > 0.9 && open > 0.4) { ctx.fillStyle = pal.bodyLow; ctx.beginPath(); ctx.ellipse(eye[0] + 0.2, eye[1], 1.35, 0.5, gaze, 0, TAU); ctx.fill(); }
    ctx.restore();
  }
}

import { add, axis, chain, clamp, length, mix, sub, swing, turn, unit, type Rot, type Vec3 } from "./gl";

/**
 * A right hand that types. Everything here is in millimetres, with x to the right,
 * y up and z towards the typist. The left hand is the same hand in a mirror.
 */
const M = 1000;
/** Joints of public/3d/hand.mesh, printed by scripts/3d/hand.mjs: wrist, then four for the thumb and five for each finger. */
const REST = ([[0.0092, 0.0391, 0.0558], [-0.0189, 0.02, 0.0198], [-0.0358, 0.0048, -0.0034], [-0.0578, -0.0046, -0.0273], [-0.0687, -0.0098, -0.0359], [-0.001, 0.0321, 0.0266], [-0.0144, 0.0318, -0.0328], [-0.0129, 0.0286, -0.078], [-0.0115, 0.0264, -0.1021], [-0.0103, 0.027, -0.1136], [0.0057, 0.0331, 0.0267], [0.0074, 0.0366, -0.0359], [0.0118, 0.0321, -0.0823], [0.0148, 0.0293, -0.1096], [0.0165, 0.0304, -0.1216], [0.0173, 0.0331, 0.0288], [0.0266, 0.0326, -0.0289], [0.0359, 0.0282, -0.0705], [0.0423, 0.025, -0.0961], [0.0447, 0.0242, -0.1078], [0.0322, 0.0297, 0.0217], [0.0442, 0.0254, -0.0181], [0.0515, 0.021, -0.0516], [0.0581, 0.0182, -0.0706], [0.0611, 0.0174, -0.0821]] as Vec3[]).map((p) => p.map((v) => v * M) as Vec3);
export const JOINTS = REST.length;
/** Index of the knuckle of each finger; the thumb starts at 1. */
const KNUCKLE = [1, 6, 11, 16, 21];
/** Distance from the last joint to where the finger pad meets the key. */
const PAD = 5;

/** Critically damped follower: arrives fast, never overshoots. */
class Follow {
  v: Vec3 = [0, 0, 0];
  constructor(public p: Vec3) {}
  step(goal: Vec3, pace: number, dt: number) { for (let i = 0; i < 3; i++) { const x = this.p[i] - goal[i], t = (this.v[i] + pace * x) * dt, e = Math.exp(-pace * dt); this.v[i] = (this.v[i] - pace * t) * e; this.p[i] = goal[i] + (x + t) * e; } }
}

export class Hand {
  /** Three rows of four numbers per joint, ready for the shader. */
  readonly bones = new Float32Array(JOINTS * 12);
  /** Where the finger tips are, thumb first. */
  readonly tips: Vec3[] = [];
  private follow: Follow[];
  private wrist = new Follow([0, 0, 0]);
  private goal: Vec3[];
  private down = [0, 0, 0, 0, 0];
  private busy = [0, 0, 0, 0, 0];
  private aim = -1;
  private time = Math.random() * 9;

  /** @param home resting place of each finger, thumb first */
  constructor(private home: Vec3[]) { this.goal = home.map((h) => [...h] as Vec3); this.follow = home.map((h) => new Follow([h[0], 9, h[2]])); this.update(0); }

  /** This finger strikes this key now. */
  strike(finger: number, key: Vec3) { this.goal[finger] = key; this.down[finger] = 1; this.busy[finger] = 0.26; const f = this.follow[finger]; f.p = [mix(f.p[0], key[0], 0.55), Math.min(f.p[1], 10), mix(f.p[2], key[2], 0.55)]; }
  release(finger: number) { this.down[finger] = Math.min(this.down[finger], 0.5); }
  /** This finger waits above the key that comes next; the others go home. */
  hover(finger: number, key: Vec3 | null) { this.aim = key ? finger : -1; if (key) { this.goal[finger] = key; this.busy[finger] = Math.max(this.busy[finger], 0.02); } }

  update(dt: number) {
    this.time += dt;
    // The whole hand leans a little towards the finger that is reaching, as a real one does.
    let lean: Vec3 = [0, 0, 0], press = 0;
    for (let f = 0; f < 5; f++) {
      this.busy[f] = Math.max(0, this.busy[f] - dt); if (this.down[f] > 0) { press = Math.max(press, this.down[f]); if (this.down[f] < 1 || this.busy[f] < 0.16) this.down[f] = Math.max(0, this.down[f] - dt * 11); }
      if (!this.busy[f] && this.aim !== f) this.goal[f] = this.home[f];
      if (f && (this.aim === f || this.busy[f])) lean = add(lean, sub(this.goal[f], this.home[f]), 0.5);
    }
    const sway: Vec3 = [Math.sin(this.time * 0.9) * 0.7, Math.sin(this.time * 1.3) * 0.6 - press * 1.6, Math.cos(this.time * 0.7) * 0.6];
    this.wrist.step([clamp(lean[0], -24, 24) + sway[0], sway[1], clamp(lean[2], -22, 20) + sway[2]], 17, dt);
    const tilt: Rot = chain(axis([0, 1, 0], 0.3), chain(axis([1, 0, 0], 0.1), axis([0, 0, 1], -0.07))), place: Vec3 = add([this.home[1][0] + 9, 5, 97], this.wrist.p), world = (p: Vec3): Vec3 => add(turn(tilt, p), place);
    for (let j = 0; j < JOINTS; j++) this.put(j, tilt, REST[j], world(REST[j]));

    for (let f = 0; f < 5; f++) {
      const on = this.down[f] > 0.45, waits = this.aim === f && !on, y = on ? 3.4 : waits ? 13 : this.busy[f] ? 11 : f ? 7.6 : 7;
      this.follow[f].step([this.goal[f][0], y, this.goal[f][2]], on ? 70 : 34, dt); this.tips[f] = [...this.follow[f].p] as Vec3;
      if (f) this.bend(KNUCKLE[f], this.tips[f], tilt, world); else this.reach(this.tips[0], tilt, world);
    }
  }

  /** Curls a finger so that its tip lands exactly on the target: one curl angle, solved by halving. */
  private bend(k: number, target: Vec3, tilt: Rot, world: (p: Vec3) => Vec3) {
    const root = world(REST[k]), to = sub(target, root), flat = Math.hypot(to[0], to[2]), l = [length(sub(REST[k + 1], REST[k])), length(sub(REST[k + 2], REST[k + 1])), length(sub(REST[k + 3], REST[k + 2])) + PAD], far = Math.hypot(flat, to[1]);
    const end = (c: number): [number, number] => [l[0] + l[1] * Math.cos(c) + l[2] * Math.cos(c * 1.6), -l[1] * Math.sin(c) - l[2] * Math.sin(c * 1.6)]; let a = 0.05, b = 1.9;
    for (let i = 0; i < 16; i++) { const c = (a + b) / 2, e = end(c); if (Math.hypot(e[0], e[1]) > far) a = c; else b = c; }
    const curl = (a + b) / 2, e = end(curl), pitch = Math.atan2(to[1], flat) - Math.atan2(e[1], e[0]), out: Vec3 = unit([to[0], 0, to[2]]); let p = root;
    [pitch, pitch - curl, pitch - curl * 1.6].forEach((angle, i) => { const dir: Vec3 = [out[0] * Math.cos(angle), Math.sin(angle), out[2] * Math.cos(angle)], r = chain(swing(turn(tilt, sub(REST[k + i + 1], REST[k + i])), dir), tilt); this.put(k + i, r, REST[k + i], p); p = add(p, dir, l[i] - (i === 2 ? PAD : 0)); if (i === 2) this.put(k + 3, r, REST[k + 3], p); });
  }

  /** The thumb: three bones pulled to the space bar from their natural pose. */
  private reach(target: Vec3, tilt: Rot, world: (p: Vec3) => Vec3) {
    const p = [1, 2, 3, 4].map((j) => world(REST[j])), l = [0, 1, 2].map((i) => length(sub(p[i + 1], p[i])) + (i === 2 ? 3 : 0)), root = p[0];
    for (let n = 0; n < 7; n++) { p[3] = target; for (let i = 2; i >= 0; i--) p[i] = add(p[i + 1], unit(sub(p[i], p[i + 1])), l[i]); p[0] = root; for (let i = 0; i < 3; i++) p[i + 1] = add(p[i], unit(sub(p[i + 1], p[i])), l[i]); }
    for (let i = 0; i < 3; i++) { const r = chain(swing(turn(tilt, sub(REST[i + 2], REST[i + 1])), sub(p[i + 1], p[i])), tilt); this.put(i + 1, r, REST[i + 1], p[i]); if (i === 2) this.put(4, r, REST[4], add(p[2], unit(sub(p[3], p[2])), l[2] - 3)); }
  }

  /** Skin attached to joint j turns with r around the joint and moves along with it. */
  private put(j: number, r: Rot, from: Vec3, to: Vec3) { const t = sub(to, turn(r, from)), o = j * 12; for (let i = 0; i < 3; i++) { this.bones[o + i * 4] = r[i][0]; this.bones[o + i * 4 + 1] = r[i][1]; this.bones[o + i * 4 + 2] = r[i][2]; this.bones[o + i * 4 + 3] = t[i]; } }
}

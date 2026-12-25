import type { Program, Source } from "../chrome/gl";
import type { View } from "./kit";

/**
 * A flock that keeps the goat company. Every bird follows three rules (stay close, don't
 * collide, fly the way the others fly), and that is all it takes to look alive.
 * Up is up, x runs to the right, z into the picture; the height of the stage is 1 at z = 1.
 */
const MOST = 72;
const VERTEX = `
in vec4 aAt; in vec4 aWay; in vec4 aMore; uniform vec4 uLens; uniform vec3 uSunWay; out float vSide; out float vHalf; out float vLit; out float vA; out vec2 vP;
/* Body from tail to beak: how wide, and where. */
const float W[9] = float[9](0.12, 0.055, 0.045, 0.1, 0.115, 0.085, 0.058, 0.056, 0.006); const float L[9] = float[9](-0.25, -0.17, -0.12, -0.04, 0.04, 0.11, 0.155, 0.19, 0.235);
vec2 seen(vec3 p) { return vec2(p.x, p.y) / p.z * uLens.z; }
void main() {
  int part = min(gl_VertexID / 24, 2), step_ = (gl_VertexID - part * 24) / 6, corner = gl_VertexID % 6; float along = (float(step_) + ((corner == 1 || corner == 4 || corner == 5) ? 1.0 : 0.0)) / (part < 2 ? 4.0 : 8.0), side = (corner == 2 || corner == 3 || corner == 5) ? 1.0 : -1.0;
  vec3 f = aWay.xyz, r = normalize(cross(vec3(0.0, 1.0, 0.0), f)), u = cross(f, r); float c = cos(aMore.x), s = sin(aMore.x); vec3 R = r * c + u * s, U = u * c - r * s, a, b, n; float size = aMore.y;
  if (part < 2) {
    // Two joints: the outer wing follows the inner one a little later.
    float m = part == 0 ? 1.0 : -1.0, one = 0.16 + aWay.w * 0.78 * sin(aAt.w), two = one * 0.6 - 0.2 + aWay.w * 0.85 * sin(aAt.w - 1.05), k = 0.44; vec3 d1 = R * m * cos(one) + U * sin(one), d2 = R * m * cos(two) + U * sin(two);
    vec3 p = d1 * min(along, k) * 0.62 + d2 * max(along - k, 0.0) * 0.62; float out_ = max(along - k, 0.0) / (1.0 - k), lead = along < k ? 0.08 * along / k : 0.08 - 0.26 * pow(out_, 1.3), chord = along < k ? mix(0.17, 0.145, along / k) : mix(0.145, 0.012, pow(out_, 1.15));
    a = p + f * (lead + 0.02); b = p + f * (lead - chord + 0.02); n = normalize(cross(along < k ? d1 : d2, f));
  } else { int i = int(along * 8.0 + 0.5); vec3 q = f * L[i], w = normalize(cross(f, normalize(aAt.xyz))) * W[i] * 0.46; a = q + w; b = q - w; n = -normalize(aAt.xyz); }
  vec2 A = seen(aAt.xyz + a * size), B = seen(aAt.xyz + b * size), D = B - A; float len = length(D), half_ = max(len * 0.5, 0.42); D = len > 0.02 ? D / len : vec2(0.0, 1.0); vec2 p = (A + B) * 0.5 + D * side * (half_ + 1.0);
  vSide = side * (half_ + 1.0); vHalf = half_; vA = aMore.z; vLit = part < 2 ? 0.18 + 0.82 * pow(abs(dot(n, uSunWay)), 1.4) : 0.1; p = vec2(uLens.x * 0.5 + p.x, uLens.y * 0.45 - p.y); vP = p; gl_Position = vec4(p.x / uLens.x * 2.0 - 1.0, 1.0 - p.y / uLens.y * 2.0, 0.0, 1.0);
}`;
const FRAGMENT = `in float vSide; in float vHalf; in float vLit; in float vA; in vec2 vP; out vec4 o; uniform vec3 uDark; uniform vec3 uBright; uniform vec4 uBand;
void main() { float q = (vP.y - uBand.x) / uBand.y, a = clamp((vHalf - abs(vSide)) / max(fwidth(vSide), 0.001) + 0.5, 0.0, 1.0) * vA * (1.0 - 0.82 * uBand.z * exp(-q * q) * smoothstep(uBand.w - 70.0, uBand.w + 20.0, vP.x)); o = vec4(mix(uDark, uBright, vLit) * a, a); }`;
export const BIRDS: Source = [VERTEX, FRAGMENT, ["aAt", "aWay", "aMore"]];

interface Bird { x: number; y: number; z: number; vx: number; vy: number; vz: number; phase: number; beat: number; amp: number; glide: number; roll: number; size: number; seen: number; fright: number; leave: boolean }

export class Flock {
  private birds: Bird[] = [];
  private data = new Float32Array(MOST * 12);
  private buffer: WebGLBuffer; private shape: WebGLVertexArrayObject;
  private clock = Math.random() * 60;
  /** How many there should be: a few to begin with, one more for every word. */
  want = 0;
  /** Height at which they like to fly: in the free space under the text, just above the horizon. */
  private low = -0.2;
  constructor(private gl: WebGL2RenderingContext, private p: Program) {
    this.buffer = gl.createBuffer()!; this.shape = gl.createVertexArray()!; gl.bindVertexArray(this.shape); gl.bindBuffer(gl.ARRAY_BUFFER, this.buffer); gl.bufferData(gl.ARRAY_BUFFER, this.data.byteLength, gl.DYNAMIC_DRAW);
    for (let i = 0; i < 3; i++) { gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, 4, gl.FLOAT, false, 48, i * 16); gl.vertexAttribDivisor(i, 1); } gl.bindVertexArray(null);
  }
  get count() { return this.birds.length; }
  /** One more bird, arriving from the left like everything here that catches up with the goat. */
  private hatch(wide: number, early: boolean) {
    const r = Math.random, z = 1.9 + r() * r() * 4; this.birds.push({ x: early ? (r() - 0.5) * wide * z * 0.8 : -(wide * 0.5 + 0.1) * z, y: (this.low + (r() - 0.3) * 0.2) * z, z, vx: 0.3 + r() * 0.2, vy: 0, vz: 0, phase: r() * 6.28, beat: 9 + r() * 4.5, amp: 0.5, glide: r() * 6, roll: 0, size: 0.12 + r() * 0.065, seen: 0, fright: 0, leave: false });
  }
  /** Something startled them: a wrong key. They burst apart and find together again. */
  startle(force = 1) { for (const b of this.birds) { b.fright = Math.min(1, b.fright + force * (0.5 + Math.random() * 0.5)); b.vx += (Math.random() - 0.35) * 0.5 * force; b.vy += (Math.random() - 0.25) * 0.55 * force; b.vz += (Math.random() - 0.5) * 0.6 * force; } }

  step(v: View, calm: boolean, lure: { x: number; y: number } | null) {
    const { birds } = this, dt = Math.min(v.dt, 0.05), wide = v.w / v.h; if (!dt && birds.length) return; this.clock += dt; this.low = 0.49 - v.horizon / v.h;
    while (birds.length < Math.min(MOST, this.want)) this.hatch(wide, birds.length < 8 && !v.way); let extra = birds.filter((b) => !b.leave).length - this.want; for (const b of birds) if (extra > 0 && !b.leave) { b.leave = true; extra--; }
    // Where they are heading: a slow loop through the open sky, or the mouse.
    const t = this.clock, z = 3.3 + 1.2 * Math.sin(t * 0.083), side = Math.sin(t * 0.13) + 0.35 * Math.sin(t * 0.31 + 1), goal = lure ? { x: lure.x * z, y: lure.y * z, z: 2.8 } : calm ? { x: side * wide * 0.36 * z, y: (this.low + 0.045 * Math.sin(t * 0.21 + 2)) * z, z } : { x: (side * 0.2 - 0.17) * wide * z, y: (this.low + 0.08 + 0.05 * Math.sin(t * 0.21 + 2)) * z, z };
    for (const b of birds) {
      let cx = 0, cy = 0, cz = 0, ax = 0, ay = 0, az = 0, sx = 0, sy = 0, sz = 0, n = 0;
      for (const o of birds) { if (o === b) continue; const dx = o.x - b.x, dy = o.y - b.y, dz = o.z - b.z, d = dx * dx + dy * dy + dz * dz; if (d > 0.8) continue; n++; cx += dx; cy += dy; cz += dz; ax += o.vx; ay += o.vy; az += o.vz; if (d < 0.05) { const k = (0.05 - d) / (d + 0.004); sx -= dx * k; sy -= dy * k; sz -= dz * k; } }
      let fx = 0, fy = 0, fz = 0; if (n) { fx = (cx / n) * 0.5 + (ax / n - b.vx) * 0.9 + sx * 0.55; fy = (cy / n) * 0.5 + (ay / n - b.vy) * 0.9 + sy * 0.55; fz = (cz / n) * 0.5 + (az / n - b.vz) * 0.9 + sz * 0.55; }
      const gx = b.leave ? 9 : goal.x - b.x, gy = b.leave ? 0.6 : goal.y - b.y, gz = b.leave ? 0 : goal.z - b.z, far = Math.hypot(gx, gy, gz) || 1, pull = (b.leave ? 0.8 : Math.min(1.1, far * 0.7)) * (1 - b.fright * 0.8) * (lure ? 1.7 : 1); fx += (gx / far) * pull; fy += (gy / far) * pull * 0.8; fz += (gz / far) * pull * 0.7;
      fx += Math.sin(t * 0.9 + b.phase * 0.2 + b.beat * 7) * 0.12; fy += Math.sin(t * 1.3 + b.beat * 11) * 0.12; if (b.z < 1.5) fz += (1.5 - b.z) * 6;
      b.vx += fx * dt; b.vy += fy * dt; b.vz += fz * dt; const speed = Math.hypot(b.vx, b.vy, b.vz), most = 0.5 + b.fright * 0.5 + (lure ? 0.25 : 0); if (speed > most) { const k = 1 - (1 - most / speed) * Math.min(1, dt * 5); b.vx *= k; b.vy *= k; b.vz *= k; }
      b.x += b.vx * dt; b.y += b.vy * dt; b.z += b.vz * dt; b.fright = Math.max(0, b.fright - dt * 0.8); b.seen = Math.min(1, b.seen + dt * 0.9);
      // Climbing takes work; on the way down, and now and then in between, they glide.
      b.glide = (b.glide + dt) % 6.5; const work = Math.max(0, Math.min(1, 0.42 + b.vy * 2.4 + (b.glide < 3.6 ? 0.4 : -0.5) + b.fright)), want = 0.08 + work * 0.92; b.amp += (want - b.amp) * Math.min(1, dt * 3); b.phase += dt * b.beat * (0.55 + work * 0.55 + b.fright * 0.5); b.roll += (Math.max(-0.9, Math.min(0.9, -fz * 0.9 - fx * 0.25)) - b.roll) * Math.min(1, dt * 2.4);
    }
    this.birds = birds.filter((b) => !b.leave || (b.x / b.z < wide * 0.5 + 0.1 && b.seen > 0));
  }

  draw(v: View, band: [number, number, number, number], dark: number[], bright: number[]) {
    const { gl, p, data } = this, list = this.birds.slice().sort((a, b) => b.z - a.z), wind = 0.22 + Math.min(1, v.pace / 90) * 0.55; if (!list.length) return; const small = Math.min(1, (v.unit / v.h) * 1.05);
    list.forEach((b, i) => { const x = b.vx + wind, y = b.vy * 0.8, z = b.vz * 0.8 + wind * 0.95, l = Math.hypot(x, y, z) || 1, fog = Math.max(0.25, 1.12 - b.z * 0.11); data.set([b.x, b.y, b.z, b.phase % 6.2832, x / l, y / l, z / l, b.amp, b.roll, b.size * small, b.seen * fog, 0], i * 12); });
    p.use(); gl.bindVertexArray(this.shape); gl.bindBuffer(gl.ARRAY_BUFFER, this.buffer); gl.bufferSubData(gl.ARRAY_BUFFER, 0, data, 0, list.length * 12);
    gl.uniform4f(p.at("uLens"), v.w, v.h, v.h, 0); const sx = (v.sun[0] / v.w - 0.5) * (v.w / v.h), sy = 0.45 - v.sun[1] / v.h, sl = Math.hypot(sx, sy, 1); gl.uniform3f(p.at("uSunWay"), sx / sl, sy / sl, 1 / sl); gl.uniform4f(p.at("uBand"), ...band); gl.uniform3fv(p.at("uDark"), dark); gl.uniform3fv(p.at("uBright"), bright);
    gl.drawArraysInstanced(gl.TRIANGLES, 0, 96, list.length); gl.bindVertexArray(null);
  }
  destroy() { this.gl.deleteBuffer(this.buffer); this.gl.deleteVertexArray(this.shape); }
}

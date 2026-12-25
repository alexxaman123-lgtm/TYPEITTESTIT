import type { Source } from "../chrome/gl";
import { AIR, air, COVER, dice, SKY, type View, type WorldModule } from "./kit";
import { BANKS, PUFFED, Sheet, TOWERS, VEIL } from "./sheet";

/** The open sea in the last light. Every point of the water is a small mirror that leans with the waves; where it leans right, it shows the sun. */
const SEA: Source = [COVER, `${AIR}
in vec2 uv; out vec4 o; uniform sampler2D uNoise; uniform vec3 uSwim; /* place of the eye, height of the eye, width of its view */
vec3 wave(vec2 p, float far) {
  // Long swell first, then wind waves, then ripples; what is smaller than a point far away is left out and makes the water duller instead.
  vec2 d = vec2(0.0); float h = 0.0, t = uTime; vec4 a = vec4(0.55, 0.12, 0.9, 0.035); for (int i = 0; i < 3; i++) { float k = 0.8 + float(i) * 1.15; vec2 w = normalize(vec2(sin(float(i) * 2.4 + 0.4) * 0.7, 1.0)); float s = dot(p, w) * k + t * sqrt(k) * 0.9 + float(i) * 1.7; h += sin(s) * 0.055 / k; d += cos(s) * 0.055 * w; }
  float e = 0.012; vec2 q = p * vec2(0.16, 0.24), r = p * vec2(0.55, 0.8) + 0.31, z = p * vec2(1.9, 2.7) + 0.67; vec2 m1 = vec2(t * 0.012, t * 0.02), m2 = vec2(-t * 0.03, t * 0.035), m3 = vec2(t * 0.06, t * 0.07); float one = clamp(26.0 / far, 0.0, 1.0), two = clamp(9.0 / far, 0.0, 1.0), three = clamp(3.4 / far, 0.0, 1.0);
  #define S(u, c) (textureLod(uNoise, u, 0.0).c - 0.5)
  float n0 = S(q + m1, r), n1 = S(r + m2, g), n2 = S(z + m3, r); d += vec2(S(q + m1 + vec2(e, 0.0), r) - n0, S(q + m1 + vec2(0.0, e), r) - n0) / e * vec2(0.16, 0.24) * 0.3 * one; d += vec2(S(r + m2 + vec2(e, 0.0), g) - n1, S(r + m2 + vec2(0.0, e), g) - n1) / e * vec2(0.55, 0.8) * 0.085 * two; d += vec2(S(z + m3 + vec2(e, 0.0), r) - n2, S(z + m3 + vec2(0.0, e), r) - n2) / e * vec2(1.9, 2.7) * 0.03 * three; return vec3(d, h + n0 * 0.16 * one + n1 * 0.05 * two); }
void main() {
  float down = uFrame.z - uv.y; if (down < 0.0) discard; float lens = uSwim.z, z = uSwim.y * lens / max(down, 0.0008), x = (uv.x - 0.5) * uFrame.w / lens * z; vec2 p = vec2(x + uSwim.x, z); vec3 w = wave(p, z); vec3 n = normalize(vec3(-w.x, 1.0, -w.y)), v = normalize(vec3(x, -uSwim.y, z)), r = reflect(v, n); r.y = abs(r.y); float rough = clamp(z / 60.0, 0.0, 1.0);
  // What the mirror shows: the sky higher up the more it leans towards us.
  float fresnel = 0.03 + 0.97 * pow(1.0 - clamp(dot(-v, n), 0.0, 1.0), 5.0); fresnel = mix(fresnel, 0.62, rough * 0.7); vec2 at = vec2(uv.x + r.x / max(r.z, 0.2) * 0.16, uFrame.z + clamp(r.y / max(r.z, 0.2) * 0.9, 0.0, 0.9)); vec3 c = mix(uShade * mix(0.7, 0.34, uDay) + uAir * mix(0.35, 0.28, uDay), sky(at), fresnel);
  // The path of the sun: thousands of short flashes that melt together towards the horizon.
  vec3 to = normalize(vec3((uSunAt.x - 0.5) * uFrame.w / lens, max(uSunAt.y - uFrame.z, 0.02) / lens + 0.05, 1.0)), half_ = normalize(to - v); float tilt = max(dot(n, half_), 0.0), sharp = mix(900.0, 110.0, rough), flash = pow(tilt, sharp) * mix(5.0, 1.5, rough), wide = pow(tilt, 40.0) * 0.16; vec3 warm = mix(uLight, uCore, 0.7); c += warm * (flash * mix(1.0, 0.3 * exp(-sq((uv.x - uSunAt.x) * uFrame.w * 2.4)), uDay) + wide * mix(1.0, 0.5, uDay));
  // A little light shines through the crests; here and there one breaks.
  c += (uGlow * 0.5 + warm * 0.05) * smoothstep(0.03, 0.13, w.z) * (1.0 - rough) * mix(1.0, 0.25, uDay); float foam = smoothstep(0.115, 0.15, w.z) * smoothstep(0.52, 0.75, texture(uNoise, p * vec2(1.3, 2.2) + uTime * 0.02).g) * clamp(12.0 / z, 0.0, 1.0); c = mix(c, uGlow * mix(1.3, 0.9, uDay) + warm * 0.25 + uAir * 0.4, foam * 0.5);
  c = mix(c, sky(vec2(uv.x, uFrame.z + 0.012)), smoothstep(26.0, 190.0, z) * 0.85); o = vec4(film(c), 1.0);
}`, []];

const world: WorldModule = {
  birds: 16, grass: 13,
  sources: { sky: SKY, puffs: PUFFED, sea: SEA },
  async open(gl, p) {
    const sheet = await Sheet.open(gl, p.puffs);
    return {
      draw(v: View, W: number, H: number) {
        const { w, h, unit: u, horizon: hy } = v, run = v.way * u, dx = v.px, dy = v.py; p.sky.use(); air(gl, p.sky, v, W, H); gl.uniform2f(p.sky.at("uDrift"), v.way * 0.036 + dx * 0.15, dy * 0.08); gl.drawArrays(gl.TRIANGLES, 0, 3);
        const high = v.way * 0.054; for (let i = Math.floor(high - 1); i < high + 3; i++) { const x = (i - high + dice(i, 3) * 0.4) * w * 0.55 - dx * 12; sheet.add(VEIL, x, hy - h * (0.2 + dice(i, 5) * 0.34), u * (1.2 + dice(i, 4) * 0.8), 0.2, 0.6, dice(i, 6) > 0.5, 0.75); } sheet.draw(v, W, H);
        // Clouds stand on the rim of the sea, lower where the sun goes down.
        const row = (seed: number, gap: number, wide: number, kinds: number[], moved: number, haze: number, foot: number) => { for (let i = Math.floor((moved - w / 2 - wide) / gap); i <= (moved + w / 2 + wide) / gap; i++) { const x = w / 2 + (i + dice(i, seed, 3) * 0.6) * gap - moved, near = (x - v.sun[0]) / (u * 0.34), size = wide * (0.6 + dice(i, seed, 2) * 0.7); sheet.add(kinds[Math.floor(dice(i, seed, 1) * kinds.length)], x, hy + u * foot, size, haze, 1, dice(i, seed, 5) > 0.5, (0.7 + dice(i, seed, 6) * 0.4) * (1 - 0.68 * Math.exp(-near * near)), 0.9); } sheet.draw(v, W, H, 1); };
        row(81, u * 0.52, u * 0.42, TOWERS, run * 0.006 + dx * 16, 0.55, 0.03); row(83, u * 0.36, u * 0.46, BANKS, run * 0.01 + dx * 20, 0.42, 0.018);
        const q = p.sea; q.use(); air(gl, q, v, W, H); gl.uniform1i(q.at("uNoise"), 4); gl.uniform3f(q.at("uSwim"), (v.way * 1.9 + dx * 0.8) % 4096, 1 - dy * 0.35, (0.9 * u) / h); gl.drawArrays(gl.TRIANGLES, 0, 3);
      },
      destroy() { sheet.destroy(); },
    };
  },
};
export default world;

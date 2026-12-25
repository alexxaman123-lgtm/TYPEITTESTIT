import type { Source } from "../chrome/gl";
import { AIR, air, dice, SKY, type View, type WorldModule } from "./kit";
import { BANKS, PUFFED, PUFFS, Sheet, VEIL } from "./sheet";
import { LAND, land, picture } from "./strip";
import small from "../assets/worlds/gorge.avif?url";
import older from "../assets/worlds/gorge.webp?url";

/** A gorge with rivers falling over its walls. The rock was computed once (scripts/worlds/land.js); the water falls live. */
const WALL: [number, number] = [0.3043, 0.6957], WOOD: [number, number] = [0, 0.3043];
/** Every waterfall in the strip: middle and half width in twelfths of it, height of its lip and of its foot, 0 to 1. From land.js. */
const FALLS = [[1.15, 0.24, 0.667, 0.11], [3.3, 0.09, 0.524, 0.1], [5.1, 0.36, 0.678, 0.1], [7.4, 0.12, 0.656, 0.1], [9.25, 0.27, 0.666, 0.1], [10.85, 0.07, 0.513, 0.1]];

/** Falling water: it speeds up on the way down, so its threads grow longer, fray at the edges and end as mist. */
const WATER: Source = [`
uniform vec2 uStage; uniform vec4 uBox; uniform vec4 uHow; out vec2 vQ; out vec2 vWhere; void main() { vec2 q = vec2(float(gl_VertexID & 1), float(gl_VertexID >> 1)); vQ = vec2((q.x * 2.0 - 1.0) * 1.9, q.y * 1.24 - 0.14); vec2 p = vec2(uBox.x + vQ.x * uBox.y, mix(uBox.z, uBox.w, vQ.y)); vWhere = vec2(p.x, uStage.y - p.y) / uStage; gl_Position = vec4(vWhere * 2.0 - 1.0, 0.0, 1.0); }`,
`${AIR}
in vec2 vQ; in vec2 vWhere; out vec4 o; uniform sampler2D uNoise; uniform vec4 uHow; uniform vec4 uBox;
void main() {
  float y = max(vQ.y, 0.0), fallen = sqrt(y + 0.012), wide = uHow.y, seed = uHow.x, t = uTime * uHow.w; vec2 s = vec2(vQ.x * wide, fallen);
  float a = texture(uNoise, vec2(s.x * 0.22 + seed, s.y * 0.55 - t * 0.2)).r, b = texture(uNoise, vec2(s.x * 0.62 + seed * 1.7, s.y * 0.95 - t * 0.33)).g, c = texture(uNoise, vec2(s.x * 1.7 + seed * 2.3, s.y * 1.5 - t * 0.5)).r;
  // Above the lip it is still a river, coming from behind; the lip is a little lower in the middle.
  float lip = vQ.y + 0.035 * vQ.x * vQ.x - 0.012 + (a - 0.5) * 0.02, bed = smoothstep(-0.075, -0.02, lip) * (1.0 - smoothstep(0.5, 0.95, abs(vQ.x))) * (1.0 - smoothstep(-0.01, 0.012, lip));
  float edge = abs(vQ.x) + (a - 0.5) * (0.5 + 1.1 * y) + (c - 0.5) * 0.35, body = 1.0 - smoothstep(0.62, 1.02 + 0.5 * y, edge), threads = smoothstep(0.18, 0.86, b * 0.6 + c * 0.4 + (1.0 - y) * 0.12 - 0.04), thick = body * mix(0.5, 1.0, threads) * smoothstep(-0.012, 0.014, lip) * (1.0 - smoothstep(0.82, 1.06, y));
  float d = toSun(vWhere), close = exp(-d * 2.2); vec3 warm = mix(uLight, uCore, close * mix(0.8, 0.2, uDay)), light = (uGlow * mix(1.7, 0.55, uDay) + uAir * mix(3.0, 0.35, uDay) + uShade * mix(2.2, 0.2, uDay)) + warm * mix(0.1 + 1.0 * close, 0.62, uDay);
  vec3 col = light * (0.35 + 0.95 * threads + 0.3 * (c - 0.5)) ; col = mix(col, sky(vec2(vWhere.x, max(vWhere.y, uFrame.z + 0.02))), uHow.z); col = mix(col, mix(sky(vec2(vWhere.x, uFrame.z + 0.16)), light * 0.6, 0.45), bed / (bed + thick + 0.001)); float k = clamp(thick * 1.25 + bed * 0.7, 0.0, 1.0) * 0.94; o = vec4(film(col) * k, k);
}`, []];

const world: WorldModule = {
  birds: 12, grass: 17, flakes: "spray",
  sources: { sky: SKY, puffs: PUFFED, land: LAND, water: WATER },
  async open(gl, p) {
    const [sheet, rock] = await Promise.all([Sheet.open(gl, p.puffs), picture(gl, [small, older], true)]);
    return {
      draw(v: View, W: number, H: number) {
        const { w, h, unit: u, horizon: hy, look } = v, run = v.way * u, dx = v.px, dy = v.py; p.sky.use(); air(gl, p.sky, v, W, H); gl.uniform2f(p.sky.at("uDrift"), v.way * 0.036 + dx * 0.15, dy * 0.08); gl.drawArrays(gl.TRIANGLES, 0, 3);
        const high = v.way * 0.045; for (let i = Math.floor(high - 1); i < high + 3; i++) { const x = (i - high + dice(i, 3) * 0.4) * w * 0.62 - dx * 12; sheet.add(VEIL, x, hy - h * (0.3 + dice(i, 5) * 0.28), u * (1.1 + dice(i, 4) * 0.7), 0.25, 0.4, dice(i, 6) > 0.5, 0.7); } sheet.draw(v, W, H);
        const banks = (seed: number, gap: number, wide: number, foot: number, moved: number, haze: number, seen: number) => { for (let i = Math.floor((moved - w / 2 - wide) / gap); i <= (moved + w / 2 + wide) / gap; i++) sheet.add(BANKS[Math.floor(dice(i, seed, 1) * 3)], w / 2 + (i + dice(i, seed, 3) * 0.6) * gap - moved, foot + dice(i, seed, 4) * u * 0.02, wide * (0.7 + dice(i, seed, 2) * 0.6), haze, seen * (0.6 + 0.4 * dice(i, seed, 7)), dice(i, seed, 5) > 0.5, 0.55, 0.85); sheet.draw(v, W, H, 1); };
        // One wall of the gorge with its rivers and the mist where they land.
        const wall = (high: number, foot: number, moved: number, haze: [number, number], mist: [number, number], valley: number, sun: number, spray: number) => {
          const round = (high / 512) * 3072, twelfth = round / 12, first = (moved / round - (w / 2) / round) * 12; land(gl, p.land, rock, v, W, H, { strip: WALL, foot, high, round, moved, haze, sun, mist, seam: 1.6, valley });
          const q = p.water; q.use(); air(gl, q, v, W, H); gl.uniform1i(q.at("uNoise"), 4); gl.uniform2f(q.at("uStage"), w, h); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); const seen: number[][] = [];
          for (let turn = Math.floor(first / 12) - 1; turn <= (first + (w / round) * 12) / 12 + 1; turn++) FALLS.forEach(([at, half, lip, end], i) => {
            const x = (at + turn * 12 - first) * twelfth, r = half * twelfth; if (x < -r * 2 || x > w + r * 2) return; const gap = (x - v.sun[0]) / (u * 0.27), sunk = high * valley * Math.exp(-gap * gap), top = foot + sunk - lip * high, low = foot + sunk - end * high; seen.push([x, r, low, i + turn * 6]);
            gl.uniform4f(q.at("uBox"), x, r, top, low); gl.uniform4f(q.at("uHow"), i * 0.37, 0.7 + half * 5, haze[0], 1.15 / Math.sqrt(high / 420)); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
          }); gl.disable(gl.BLEND);
          // Spray climbs, spreads and thins out, over and over.
          for (const [x, r, low, id] of seen) for (let k = 0; k < 6; k++) { const life = (v.time * 0.075 + k / 6 + dice(id, k) * 0.1) % 1, size = (r * 2.2 + high * 0.12) * (0.7 + life * 1.3) * spray; sheet.add(PUFFS[k % 2], x + (dice(id, k, 1) - 0.5) * r * 1.6 + (life - 0.5) * r * (k % 2 ? 1.6 : -1.2), low + high * 0.05 - life * high * 0.16 + size * 0.1, size, 0.35 + haze[0] * 0.5, Math.sin(life * Math.PI) * 0.62, k % 3 === 0, 0.9, 1.2); } sheet.draw(v, W, H, 1);
        };
        wall(u * 0.36, hy + u * 0.085 - dy * 6, run * 0.014 + u + dx * 24, [0.5, 0.96], [0.42, 0.3], 0.36, look.day ? 1.1 : 1.35, 0.9); banks(61, u * 0.42, u * 0.6, hy + u * 0.05 - dy * 8, run * 0.022 + v.time * u * 0.0035 + dx * 28, 0.5, 0.7);
        wall(u * 0.66, hy + u * 0.2 - dy * 13, run * 0.042 + dx * 44, [0.05, 0.9], [0.3, 0.3], 0.5, look.day ? 1.2 : 1.45, 1); banks(67, u * 0.5, u * 0.72, hy + u * 0.17 - dy * 14, run * 0.055 + v.time * u * 0.006 + dx * 50, 0.25, 0.62);
        const wood = u * 0.17; land(gl, p.land, rock, v, W, H, { strip: WOOD, foot: hy + u * 0.25 - dy * 18, high: wood, round: (wood / 224) * 3072, moved: run * 0.12 + u * 0.35 + dx * 70, haze: [0.02, 0.26], sun: 1, mist: [0.7, 0.5], seam: 0.5, valley: 0 });
      },
      destroy() { sheet.destroy(); gl.deleteTexture(rock); },
    };
  },
};
export default world;

import { air, dice, SKY, type View, type WorldModule } from "./kit";
import { BANKS, PUFFED, PUFFS, SHAPE, Sheet, TOWERS, VEIL } from "./sheet";

/**
 * A sea of clouds, seen from a summit just above it. Everything stands in real depth: the eye is
 * one unit above the sea, so the near swell passes quickly and the towers at the back take their time.
 */
const EYE = 1, LENS = 0.9;
/** One row of the sea: how far away, how far apart, how wide, how deep its foot lies. */
const ROWS = [[44, 7, 13, -1.7], [31, 5.2, 9.6, -1.5], [22, 4, 7.4, -1.2], [16, 3, 5.6, -1.05], [11.5, 2.5, 4.6, -0.95], [8.4, 2.1, 3.9, -0.9], [6.2, 1.75, 3.2, -0.85], [4.6, 1.45, 2.7, -0.8], [3.4, 1.2, 2.3, -0.8], [2.5, 1.05, 2, -0.8]];
/** The great towers between them: after which row they stand, distance, gap, width, how many of the places are taken. */
const HEADS = [[1, 34, 15, 14, 0.62], [2, 25, 14, 11.5, 0.5], [4, 14.5, 12, 8.2, 0.42]];

const world: WorldModule = {
  birds: 24, grass: 15,
  sources: { sky: SKY, puffs: PUFFED },
  async open(gl, p) {
    const sheet = await Sheet.open(gl, p.puffs);
    return {
      draw(v: View, W: number, H: number) {
        const { w, h, unit: u } = v, lens = LENS * u, eye = v.way * 0.96, hx = w / 2 - v.px * 30, hy = v.horizon - v.py * 16, span = w / lens; p.sky.use(); air(gl, p.sky, v, W, H); gl.uniform2f(p.sky.at("uDrift"), v.way * 0.036 + v.px * 0.15, v.py * 0.08); gl.drawArrays(gl.TRIANGLES, 0, 3);
        // Threads of ice, high above everything.
        for (let i = Math.floor(eye * 0.05 - 1); i < eye * 0.05 + 3; i++) { const x = (i - eye * 0.05 + dice(i, 3) * 0.4) * w * 0.62 - v.px * 12, wide = u * (1.15 + dice(i, 4) * 0.7); sheet.add(VEIL, x, hy - h * (0.24 + dice(i, 5) * 0.3), wide, 0.25, 0.5, dice(i, 6) > 0.5, 0.75); }
        sheet.draw(v, W, H);
        // Towers stay lower in front of the sun, so it is never gone for long.
        const row = (z: number, gap: number, wide: number, foot: number, seed: number, taken: number, kinds: number[], bow = 0) => {
          const half = (span * z) / 2 + wide * 0.6, haze = 1 - Math.exp(-Math.pow(z / 38, 1.25)); for (let i = Math.ceil((eye - half) / gap); i <= (eye + half) / gap; i++) {
            if (dice(i, seed) > taken) continue; const k = kinds[Math.floor(dice(i, seed, 1) * kinds.length)], size = wide * (0.72 + dice(i, seed, 2) * 0.56), at = (i + (dice(i, seed, 3) - 0.5) * 0.7) * gap, x = at - eye, y = foot + (dice(i, seed, 4) - 0.5) * 0.18 * (size / SHAPE[k]) + Math.sin(at * 0.55 + z * 0.4) * 0.03 * Math.min(z, 12), sunny = 0.82 + 0.5 * Math.sin(at * 0.34 - z * 0.31) * Math.sin(at * 0.13 + z * 0.17 + 1);
            const sx = hx + (x / z) * lens, near = (sx - v.sun[0]) / (u * 0.3 + (size / z) * lens * 0.3); sheet.add(k, sx, hy - ((y - EYE) / z) * lens, (size / z) * lens, haze, 1, dice(i, seed, 5) > 0.5, (0.85 + dice(i, seed, 6) * 0.4) * (1 - bow * Math.exp(-near * near)), sunny);
          }
        };
        ROWS.forEach(([z, gap, wide, foot], n) => { row(z, gap, wide, foot, 20 + n, 1, n > 6 ? [...BANKS, ...PUFFS] : BANKS); for (const [after, far, room, size, taken] of HEADS) if (after === n) row(far, room, size, foot * 1.2, 50 + n, taken, TOWERS, 0.62); });
        sheet.draw(v, W, H, 1);
      },
      destroy() { sheet.destroy(); },
    };
  },
};
export default world;

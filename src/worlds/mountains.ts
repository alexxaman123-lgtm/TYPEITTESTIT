import { air, dice, SKY, type View, type WorldModule } from "./kit";
import { BANKS, PUFFED, Sheet, VEIL } from "./sheet";
import { LAND, land, picture } from "./strip";
import small from "../assets/worlds/peaks.avif?url";
import older from "../assets/worlds/peaks.webp?url";

/** High mountains at the end of the day: two ranges in snow, clouds lying in the valleys between them, and a dark wood. */
const FAR = [0.6, 0.4], NEAR = [0.2667, 0.3333], WOOD = [0, 0.2667];

const world: WorldModule = {
  birds: 7, snow: 9, flakes: "snow",
  sources: { sky: SKY, puffs: PUFFED, land: LAND },
  async open(gl, p) {
    const [sheet, peaks] = await Promise.all([Sheet.open(gl, p.puffs), picture(gl, [small, older], true)]);
    return {
      draw(v: View, W: number, H: number) {
        const { w, h, unit: u, horizon: hy } = v, run = v.way * u, dx = v.px, dy = v.py; p.sky.use(); air(gl, p.sky, v, W, H); gl.uniform2f(p.sky.at("uDrift"), v.way * 0.036 + dx * 0.15, dy * 0.08); gl.drawArrays(gl.TRIANGLES, 0, 3);
        const high = v.way * 0.045; for (let i = Math.floor(high - 1); i < high + 3; i++) { const x = (i - high + dice(i, 3) * 0.4) * w * 0.62 - dx * 12; sheet.add(VEIL, x, hy - h * (0.3 + dice(i, 5) * 0.28), u * (1.1 + dice(i, 4) * 0.7), 0.25, 0.45, dice(i, 6) > 0.5, 0.7); } sheet.draw(v, W, H);
        const banks = (seed: number, gap: number, wide: number, foot: number, moved: number, haze: number, seen: number) => { for (let i = Math.floor((moved - w / 2 - wide) / gap); i <= (moved + w / 2 + wide) / gap; i++) { const size = wide * (0.7 + dice(i, seed, 2) * 0.6); sheet.add(BANKS[Math.floor(dice(i, seed, 1) * 3)], w / 2 + (i + dice(i, seed, 3) * 0.6) * gap - moved, foot + dice(i, seed, 4) * u * 0.02, size, haze, seen * (0.6 + 0.4 * dice(i, seed, 7)), dice(i, seed, 5) > 0.5, 0.62, 0.85); } sheet.draw(v, W, H, 1); };
        const tall = u * 0.44, round = (tall / 384) * 3072;
        land(gl, p.land, peaks, v, W, H, { strip: FAR as [number, number], foot: hy + u * 0.045 - dy * 6, high: tall, round, moved: run * 0.012 + dx * 22, haze: [0.26, 0.94], sun: v.look.day ? 0.95 : 1.5, mist: [0.42, 0.3], seam: 3, valley: 0.46 });
        banks(61, u * 0.42, u * 0.62, hy + u * 0.035 - dy * 8, run * 0.02 + v.time * u * 0.0035 + dx * 28, 0.5, 0.75);
        const mid = tall * 0.68; land(gl, p.land, peaks, v, W, H, { strip: NEAR as [number, number], foot: hy + u * 0.115 - dy * 11, high: mid, round: (mid / 320) * 3072, moved: run * 0.034 + u * 0.8 + dx * 38, haze: [0.08, 0.8], sun: v.look.day ? 0.9 : 1.35, mist: [0.36, 0.34], seam: 2, valley: 0.3 });
        banks(67, u * 0.5, u * 0.8, hy + u * 0.13 - dy * 14, run * 0.05 + v.time * u * 0.006 + dx * 50, 0.28, 0.8);
        const wood = u * 0.2; land(gl, p.land, peaks, v, W, H, { strip: WOOD as [number, number], foot: hy + u * 0.24 - dy * 18, high: wood, round: (wood / 256) * 3072, moved: run * 0.11 + u * 0.35 + dx * 70, haze: [0.02, 0.3], sun: 1, mist: [0.7, 0.5], seam: 0.5, valley: 0 });
      },
      destroy() { sheet.destroy(); gl.deleteTexture(peaks); },
    };
  },
};
export default world;

export const TABLE = 1024;

export function random(seed: number) {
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
      const u = (i / TABLE) * cells, k = Math.floor(u), t = u - k, f = t * t * (3 - 2 * t);
      const n = knots[k % cells] + (knots[(k + 1) % cells] - knots[k % cells]) * f;
      out[i] += Math.pow(1 - Math.abs(n * 2 - 1), sharp) * amp;
    }
    total += amp; amp *= 0.46;
  }
  return out.map((v) => v / total);
}

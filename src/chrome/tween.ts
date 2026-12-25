/** A handful of eased movements, run by whoever draws the picture. */
export type Ease = (t: number) => number;
export const expo: Ease = (t) => (t >= 1 ? 1 : 1 - 2 ** (-10 * t));
export const quart: Ease = (t) => 1 - (1 - t) ** 4;
/** Overshoots and swings back. A shorter period swings faster. */
export const elastic = (period: number): Ease => (t) => (t >= 1 ? 1 : t <= 0 ? 0 : 2 ** (-10 * t) * Math.sin((t - period / 4) * ((Math.PI * 2) / period)) + 1);

interface Move { owner: unknown; from: number; to: number; at: number; length: number; ease: Ease; set: (v: number) => void }

export class Moves {
  private list: Move[] = [];
  private now = 0;
  get busy() { return this.list.length > 0; }
  /** From one value to another in `length` seconds, after `wait` seconds. */
  add(owner: unknown, from: number, to: number, length: number, ease: Ease, set: (v: number) => void, wait = 0) { this.list.push({ owner, from, to, at: this.now + wait, length, ease, set }); }
  /** Stops everything that moves this owner. */
  drop(owner: unknown) { this.list = this.list.filter((m) => m.owner !== owner); }
  step(dt: number) {
    this.now += dt;
    this.list = this.list.filter((m) => { const t = (this.now - m.at) / m.length; if (t < 0) return true; m.set(m.from + (m.to - m.from) * m.ease(Math.min(1, t))); return t < 1; });
  }
}

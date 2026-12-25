/**
 * Follows someone who copies a text, the way typing exams mark it: every wrong, missing and
 * extra character is one mistake. What was typed is lined up with the original as cheaply as
 * possible, so one forgotten character never spoils everything that comes after it.
 */
export const RIGHT = 1, WRONG = 2, MISSING = 3;

export interface Check {
  /** What became of each character of the original: RIGHT, WRONG, MISSING or 0 for not reached yet. */
  marks: Uint8Array;
  /** What was typed instead of a wrong character, by its place in the original. */
  instead: Map<number, string>;
  /** Characters too many, by the place in the original they stand in front of. */
  extra: Map<number, string>;
  /** Place of the next character to type. */
  at: number;
  /** Characters typed, and the mistakes by kind. */
  typed: number; wrong: number; missing: number; surplus: number;
}
export const mistakes = (c: Check) => c.wrong + c.missing + c.surplus;

const SAME: Record<string, string> = { ",": "、", ".": "。", "､": "、", "｡": "。", "･": "・", "｢": "「", "｣": "」", "~": "〜", "−": "-", "“": "\"", "”": "\"", "‘": "'", "’": "'", "\\": "¥", "￥": "¥" };
/** One character as the exam sees it: full or half width makes no difference, and neither does the style of comma. */
export function plainChar(char: string): string {
  const code = char.charCodeAt(0), c = code >= 0xff01 && code <= 0xff5e ? String.fromCharCode(code - 0xfee0) : char;
  return SAME[c] ?? c;
}
/** Spaces and line breaks are never counted. */
const cut = (text: string): string[] => [...text.replace(/\s+/g, "")];

/** How far what was typed may drift from the original, in characters: about three lines left out. */
const REACH = 160, FAR = 60000, DIAGONAL = 1, EXTRA = 2, GAP = 3;
interface Row { from: number; cost: Uint16Array; step: Uint8Array }

export class Follower {
  readonly goal: string[];
  private plain: string[];
  private typed: string[] = [];
  private rows: Row[] = [];

  constructor(original: string) {
    this.goal = cut(original); this.plain = this.goal.map(plainChar);
    const width = Math.min(this.goal.length, REACH) + 1; this.rows.push({ from: 0, cost: Uint16Array.from({ length: width }, (_, j) => j), step: new Uint8Array(width).fill(GAP) });
  }

  /** Only what changed since the last look is worked out again. */
  check(text: string): Check {
    const now = cut(text), plain = now.map(plainChar), { typed, rows, goal } = this;
    let same = 0; while (same < typed.length && same < plain.length && typed[same] === plain[same]) same++;
    this.typed = plain; rows.length = same + 1; for (let i = same + 1; i <= plain.length; i++) rows.push(this.row(i, plain[i - 1], rows[i - 1]));

    // Where in the original does this end? At the cheapest place, and at the furthest one if there are several.
    const last = rows[plain.length]; let end = 0; for (let j = 1; j < last.cost.length; j++) if (last.cost[j] <= last.cost[end]) end = j;
    const out: Check = { marks: new Uint8Array(goal.length), instead: new Map(), extra: new Map(), at: plain.length ? last.from + end : 0, typed: plain.length, wrong: 0, missing: 0, surplus: 0 };
    for (let i = plain.length, j = out.at; i > 0 || j > 0;) {
      const row = rows[i], step = i ? row.step[j - row.from] : GAP;
      if (step === DIAGONAL) { i--; j--; if (plain[i] === this.plain[j]) out.marks[j] = RIGHT; else { out.marks[j] = WRONG; out.instead.set(j, now[i]); out.wrong++; } }
      else if (step === EXTRA) { i--; out.extra.set(j, now[i] + (out.extra.get(j) ?? "")); out.surplus++; }
      else { j--; out.marks[j] = MISSING; out.missing++; }
    }
    return out;
  }

  private row(i: number, char: string, above: Row): Row {
    const from = Math.max(0, i - REACH), to = Math.max(from, Math.min(this.goal.length, i + REACH)), size = to - from + 1, cost = new Uint16Array(size), step = new Uint8Array(size), up = above.cost, shift = from - above.from;
    for (let k = 0; k < size; k++) {
      const j = from + k, over = up[k + shift] ?? FAR, before = j ? up[k + shift - 1] ?? FAR : FAR, left = k ? cost[k - 1] : FAR;
      let best = j ? before + (this.plain[j - 1] === char ? 0 : 1) : FAR, how = DIAGONAL;
      if (left + 1 < best) { best = left + 1; how = GAP; } if (over + 1 < best) { best = over + 1; how = EXTRA; }
      cost[k] = Math.min(FAR, best); step[k] = how;
    }
    return { from, cost, step };
  }
}

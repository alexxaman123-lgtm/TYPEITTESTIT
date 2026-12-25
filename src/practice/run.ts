import { fingerFor, Print, type Stroke } from "../chrome/keys.ts";
import { RomajiMatcher, toRomaji } from "../engine/romaji.ts";
import type { Word } from "./course.ts";

export interface Press { key: string; code: string; shiftKey: boolean }
const NAMED: Record<string, string> = { Minus: "-", Comma: ",", Period: ".", Slash: "/", Semicolon: ";", BracketLeft: "[", BracketRight: "]", Space: " " };
/** The Latin character of a key press, also while an input method is switched on and hides it. */
export const latin = (e: Press): string => (e.key.length === 1 && e.key.charCodeAt(0) < 128 ? e.key : /^Key[A-Z]$/.test(e.code) ? e.code[3].toLowerCase() : /^Digit\d$/.test(e.code) ? e.code[5] : NAMED[e.code] ?? "");

/**
 * One round of the course. A wrong key does not move you on: the right one has to be found,
 * which is the whole point of the exercise.
 */
export class Run {
  readonly words: Word[];
  readonly print: Print;
  /** Which word, which character of it, and which key press of that character. */
  word = 0; char = 0; step = 0;
  hits = 0; slips = 0;
  /** Places that went wrong at least once, as "word:character". */
  readonly bad = new Set<string>();
  readonly missed = new Map<string, number>();
  matcher: RomajiMatcher | null = null;
  private from = 0; private to = 0;

  constructor(words: Word[], print: Print) { this.words = words; this.print = print; this.arm(); }

  /** What has to be typed for a word. A space follows every word except kana, which run on. */
  static typed(w: Word): string { return w.guide ?? w.text; }
  private get line(): string { const w = this.words[this.word]; return w ? Run.typed(w) + (this.word < this.words.length - 1 ? " " : "") : ""; }
  private arm() { const w = this.words[this.word]; this.char = this.step = 0; this.matcher = w?.kana ? new RomajiMatcher(w.guide ?? w.text) : null; this.skip(); }
  /** Characters no key can make are not asked for. */
  private skip() { const line = [...this.line]; while (!this.matcher && this.char < line.length && !this.strokes(line[this.char]).length && line[this.char].charCodeAt(0) > 126) this.char++; }
  private strokes(c: string): Stroke[] { return this.print.strokes(c); }

  get done(): boolean { return this.word >= this.words.length; }
  get running(): boolean { return this.from > 0 && !this.done; }
  /** The character that comes next, and how far it has got. */
  get next(): { char: string; step: number } | null { if (this.done) return null; const char = this.matcher ? this.matcher.rest[0] : [...this.line][this.char]; return char === undefined ? null : { char, step: this.step }; }
  /** The keys to press now, Shift included. */
  get keys(): Stroke | null { const n = this.next; return n ? this.strokes(n.char)[n.step] ?? null : null; }
  /** Fingers for the next key: 0 thumb, 1 to 4 left index to little finger, 5 to 8 right. */
  get fingers(): number[] { const k = this.keys; if (!k) return []; const number = (code: string) => { const [hand, finger] = fingerFor(code); return finger ? hand * 4 + finger : 0; }, main = number(k.code); return [main, ...(k.shift ? [main > 4 ? 4 : 8] : [])]; }

  private right(e: Press, char: string): boolean {
    if (e.key === char && !this.print.byPlace) return true;
    const want = this.strokes(char)[this.step]; if (!want) return false;
    const small = (c: string) => c.toLocaleLowerCase(this.print.locale === "tr" ? "tr" : undefined), one = this.strokes(char).length === 1;
    // Trust what the key says when it speaks the same alphabet; otherwise trust where it is.
    const plain = one && !this.print.byPlace && [...e.key].length === 1 && this.print.face.get(want.code) === small(char) && (e.key.charCodeAt(0) < 0x250) === (char.charCodeAt(0) < 0x250);
    return (plain ? small(e.key) === small(char) : e.code === want.code) && (!want.shift || e.shiftKey);
  }

  /** One key press. `null` means it was none of our business. */
  press(e: Press, now: number): "ok" | "wrong" | "word" | "done" | null {
    const goal = this.next; if (!goal || /^(Shift|Control|Alt|AltGraph|Meta|CapsLock|Tab|Enter|Escape|Backspace|Arrow\w+|Page\w+|Home|End|Delete|Insert|F\d+|ContextMenu|HangulMode|HanjaMode|Convert|NonConvert|KanaMode|Hiragana|Katakana|Zenkaku|Hankaku)/.test(e.key)) return null;
    this.from ||= now;
    if (this.matcher) {
      const c = latin(e); if (!c) return null; const spot = `${this.word}:${this.matcher.typed.length}`;
      if (!this.matcher.press(c)) { this.fail(goal.char, spot); return "wrong"; }
      this.hits++; return this.matcher.complete ? this.advance(now) : "ok";
    }
    if (!this.right(e, goal.char)) { this.fail(goal.char, `${this.word}:${this.char}`); return "wrong"; }
    this.hits++; const chars = [...this.line];
    if (e.key !== goal.char && this.step + 1 < this.strokes(goal.char).length) { this.step++; return "ok"; }
    this.step = 0; this.char++; this.skip(); return this.char >= chars.length ? this.advance(now) : "ok";
  }
  private fail(char: string, spot: string) { this.slips++; this.bad.add(spot); this.step = 0; if (char.trim()) this.missed.set(char, (this.missed.get(char) ?? 0) + 1); }
  private advance(now: number): "word" | "done" { this.word++; this.arm(); if (!this.done) return "word"; this.to = now; return "done"; }

  get accuracy(): number { const all = this.hits + this.slips; return all ? (100 * this.hits) / all : 100; }
  speed(now: number): number { const minutes = ((this.to || now) - this.from) / 60000; return this.from && minutes > 0.02 ? this.hits / 5 / minutes : 0; }
  /** One for finishing, two from 95%, three from 98% accuracy. */
  get stars(): number { return this.accuracy >= 98 ? 3 : this.accuracy >= 95 ? 2 : 1; }
}

/** The letters under a kana word. */
export const romajiOf = (w: Word): string => toRomaji(w.guide ?? w.text);

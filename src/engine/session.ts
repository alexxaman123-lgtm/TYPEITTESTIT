import { accuracy, consistency, countChars, netWpm, rawWpm, round, toWpm, type CharCounts, type Sample } from "./scoring.ts";
import { RomajiMatcher } from "./romaji.ts";
import type { Token } from "./stream.ts";

/**
 * One run of the typing test. It knows nothing about the page: feed it keys, ask
 * it for the state.
 *
 *   spaced   words separated by spaces (most languages)
 *   joined   text without spaces, committed clause by clause (Chinese)
 *   romaji   Japanese typed in romaji on a keyboard
 *   kana     Japanese typed in kana on a phone
 *   free     no target text at all
 */
export type InputMode = "spaced" | "joined" | "romaji" | "kana" | "free";

export interface SessionOptions {
  mode: InputMode;
  seconds: number;
  /** Supplies more text as the typist nears the end. */
  more: (count: number) => Token[];
  /** Key presses per character (Korean syllables). */
  weigh?: (char: string) => number;
  clock?: () => number;
}

export interface TestScore {
  wpm: number;
  raw: number;
  accuracy: number;
  consistency: number;
  /** Correct key presses per minute. */
  kpm: number;
  chars: CharCounts;
  correctKeys: number;
  wrongKeys: number;
  seconds: number;
  planned: number;
  /** False when the run was stopped early. */
  complete: boolean;
  samples: Sample[];
  /** Characters missed most, worst first. */
  missed: Array<[string, number]>;
  words: Array<{ text: string; typed: string; ok: boolean }>;
  mode: InputMode;
}

const EXTRA_LETTERS = 14;
const AHEAD = 48;

export class Session {
  readonly mode: InputMode;
  readonly seconds: number;
  readonly tokens: Token[] = [];
  readonly typed: string[] = [""];
  index = 0;
  status: "idle" | "running" | "done" = "idle";
  correctKeys = 0;
  wrongKeys = 0;
  /** The romaji guide for the current phrase. */
  matcher: RomajiMatcher | null = null;
  readonly samples: Sample[] = [];
  private opt: SessionOptions;
  private startedAt = 0;
  private endedAt = 0;
  private keysAtSample = 0;
  private wrongAtSample = 0;
  private habits = new Map<string, string>();
  private slips = new Map<string, number>();
  private romajiKeys = 0;

  constructor(opt: SessionOptions) {
    this.opt = opt; this.mode = opt.mode; this.seconds = opt.seconds;
    this.fill(); this.arm();
  }

  private now() { return this.opt.clock ? this.opt.clock() : performance.now(); }
  get elapsed(): number { return this.status === "idle" ? 0 : ((this.status === "done" ? this.endedAt : this.now()) - this.startedAt) / 1000; }
  get remaining(): number { return Math.max(0, this.seconds - this.elapsed); }
  get current(): Token | undefined { return this.tokens[this.index]; }
  get value(): string { return this.typed[this.index] ?? ""; }

  private fill(): boolean {
    if (this.mode === "free" || this.tokens.length - this.index > AHEAD) return false;
    this.tokens.push(...this.opt.more(AHEAD * 2));
    return true;
  }
  private arm() { this.matcher = this.mode === "romaji" && this.current ? new RomajiMatcher(this.current.reading ?? this.current.text, this.habits) : null; }
  private begin() { if (this.status === "idle") { this.status = "running"; this.startedAt = this.now(); } }

  private hit(right: boolean, expected: string | undefined, weight = 1) {
    if (right) this.correctKeys += weight; else { this.wrongKeys += weight; if (expected) this.slips.set(expected, (this.slips.get(expected) ?? 0) + 1); }
  }
  private goal(): string { const t = this.current; return this.mode === "kana" ? t?.reading ?? t?.text ?? "" : t?.text ?? ""; }

  /** The typed part of the current word changed. `composing` text is shown but not judged yet. */
  setValue(next: string, composing = false): "ok" | "wrong" | "same" | "word" {
    if (this.status === "done") return "same";
    const goal = this.goal(), before = this.value;
    // On phones, Japanese stays "composing" for whole sentences, so a phrase ends as soon as its kana match.
    const settled = this.mode === "kana" && (next === goal || next.length > goal.length);
    if (settled) composing = false;
    if (this.mode !== "free") next = next.slice(0, goal.length + (this.mode === "spaced" ? EXTRA_LETTERS : 0));
    if (next === before && !settled) return "same";
    if (next.length) this.begin();
    let hits = 0, misses = 0;
    let same = 0; while (same < before.length && same < next.length && before[same] === next[same]) same += 1;
    // Half-finished input: Korean and Android keyboards show the real letters, so all but the last count;
    // Chinese shows Latin letters on the way to a character, so nothing counts until it is chosen.
    const judged = !composing ? next.length : this.mode === "joined" ? same : Math.max(same, next.length - 1);
    for (let i = same; i < judged; i++) {
      const right = this.mode === "free" || next[i] === goal[i];
      this.hit(right, goal[i], this.opt.weigh?.(goal[i] ?? next[i]) ?? 1);
      if (right) hits += 1; else misses += 1;
    }
    this.typed[this.index] = next.slice(0, judged);
    // Scripts without spaces move on by themselves.
    if (!composing && (this.mode === "joined" || this.mode === "kana") && next.length >= goal.length) { this.advance(); return "word"; }
    return misses ? "wrong" : hits ? "ok" : "same";
  }

  /** The space bar. Returns whether the finished word was right, or null if nothing happened. */
  space(): boolean | null {
    if (this.status === "done" || !this.value.length) return null;
    const right = this.mode === "free" || this.value === this.goal();
    this.hit(right, undefined);
    this.advance();
    return right;
  }

  private advance() { this.index += 1; this.typed[this.index] = ""; this.fill(); this.arm(); }

  /** Backspace at the start of a word: go back, but only to fix a mistake. */
  back(): boolean {
    if (this.index === 0 || this.value.length || this.status === "done") return false;
    if (this.mode !== "free" && this.typed[this.index - 1] === this.tokens[this.index - 1].text) return false;
    this.typed.pop(); this.index -= 1;
    return true;
  }

  /** One key in romaji mode. */
  key(char: string): "ok" | "wrong" | "word" {
    if (this.status === "done" || !this.matcher) return "wrong";
    this.begin();
    const wanted = this.matcher.rest[0];
    if (!this.matcher.press(char)) { this.hit(false, wanted); return "wrong"; }
    this.hit(true, undefined); this.romajiKeys += 1;
    // A lone n can still turn into nn, so a phrase ends only when nothing is left to type.
    if (this.matcher.complete) { this.typed[this.index] = this.current!.text; this.advance(); return "word"; }
    return "ok";
  }

  /** Call every frame. Returns true once, when time runs out. */
  tick(): boolean {
    if (this.status !== "running") return false;
    const t = this.elapsed;
    while (this.samples.length + 1 <= Math.min(t, this.seconds) + 1e-6) this.record(this.samples.length + 1);
    if (t < this.seconds) return false;
    this.finish(this.startedAt + this.seconds * 1000);
    return true;
  }

  private record(second: number) {
    const keys = this.correctKeys + this.wrongKeys;
    this.samples.push({ t: second, wpm: round(this.speed(second), 1), raw: round(toWpm(keys - this.keysAtSample, 1), 1), errors: this.wrongKeys - this.wrongAtSample });
    this.keysAtSample = keys; this.wrongAtSample = this.wrongKeys;
  }

  stop() { if (this.status === "running") this.finish(this.now()); }
  private finish(at: number) {
    this.endedAt = at; this.status = "done";
    const left = (at - this.startedAt) / 1000 - this.samples.length;
    if (left >= 0.5 && this.samples.length < this.seconds) this.record(this.samples.length + 1);
  }

  counts(): CharCounts {
    if (this.mode === "romaji") return { correct: this.romajiKeys, incorrect: this.wrongKeys, extra: 0, missed: 0, scoring: this.romajiKeys, scoringSpaces: 0, spaces: 0 };
    if (this.mode === "free") { const text = this.typed.join(" "); return { correct: text.length, incorrect: 0, extra: 0, missed: 0, scoring: text.length, scoringSpaces: 0, spaces: 0 }; }
    const goals = this.tokens.slice(0, this.index + 1).map((t) => (this.mode === "kana" ? t.reading ?? t.text : t.text));
    const c = countChars(goals, this.typed.slice(0, this.index + 1), this.opt.weigh);
    if (this.mode !== "spaced") { c.scoringSpaces = 0; c.spaces = 0; }
    return c;
  }

  /** Net WPM so far. */
  speed(seconds = this.elapsed): number { return seconds >= 0.4 ? netWpm(this.counts(), seconds) : 0; }

  score(): TestScore {
    const seconds = Math.max(0.001, Math.min(this.elapsed, this.seconds)), chars = this.counts();
    const full = this.samples.filter((s) => s.t <= seconds + 0.51);
    return {
      wpm: round(netWpm(chars, seconds), 1), raw: round(rawWpm(chars, seconds), 1), accuracy: round(accuracy(this.correctKeys, this.wrongKeys), 1),
      consistency: Math.round(consistency(full.map((s) => s.raw))), kpm: Math.round((this.correctKeys / seconds) * 60),
      chars, correctKeys: this.correctKeys, wrongKeys: this.wrongKeys, seconds: round(seconds, 1), planned: this.seconds, complete: seconds >= this.seconds - 0.05,
      samples: full, missed: [...this.slips].sort((a, b) => b[1] - a[1]).slice(0, 8),
      words: this.typed.map((typed, i) => ({ text: this.tokens[i]?.text ?? typed, typed, ok: this.mode === "romaji" || this.mode === "free" || typed === (this.mode === "kana" ? this.tokens[i]?.reading : this.tokens[i]?.text) || (i === this.index && (this.tokens[i]?.text ?? "").startsWith(typed)) })).filter((w) => w.typed.length > 0),
      mode: this.mode,
    };
  }
}

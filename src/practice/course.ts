import { fingerFor, HOME, Print, type Stroke } from "../chrome/keys.ts";
import type { Locale } from "../lib/i18n";
import { KANA, MORE_WORDS, PINYIN, PINYIN_LINES } from "./words.ts";

/**
 * The typing course. Every lesson adds a few keys, and its words only use keys you already know.
 * The steps are places on the keyboard, not letters, so the same course fits every language:
 * the key right of L is ö in German, ñ in Spanish and ж in Ukrainian. Japanese follows the kana
 * table instead, because that is how it is typed.
 */
export type LessonId = "start" | "home" | "inner" | "middle" | "index" | "reach" | "top" | "low" | "left" | "bottom" | "accents" | "sentences" | "numbers" | "kana";
type StepId = Exclude<LessonId, "accents" | "sentences" | "numbers" | "kana">;
const STEPS: Array<[StepId, string]> = [
  ["start", "KeyF KeyJ KeyD KeyK"], ["home", "KeyS KeyL KeyA Semicolon"], ["inner", "KeyG KeyH Quote"], ["middle", "KeyE KeyI"], ["index", "KeyR KeyU"], ["reach", "KeyT KeyO"],
  ["top", "KeyW KeyP KeyQ KeyY BracketLeft BracketRight"], ["low", "KeyN KeyM"], ["left", "KeyC KeyV KeyB"], ["bottom", "KeyX KeyZ Comma Period"],
];
/** The French home row has no vowels, so E, I and A come before G and H. */
const FRENCH: Array<[StepId, string]> = [STEPS[0], STEPS[1], ["middle", "KeyE KeyI KeyQ"], STEPS[2], STEPS[4], STEPS[5], ["top", "KeyW KeyP KeyY"], ...STEPS.slice(7)];

export interface Lesson { id: LessonId; /** What is new, as printed on the keys. */ letters: string[]; /** The keys themselves. */ codes: string[] }
/** A word to type. `guide` is what to press when that differs from what is shown: pinyin or a reading. */
export interface Word { text: string; guide?: string; kana?: boolean }

const letter = /^\p{L}$/u;
const mixer = (seed: number) => { let s = (seed * 48271 + 11) % 2147483647 || 1; return (n: number) => { s = (s * 16807) % 2147483647; return s % n; }; };
const pick = <T>(list: readonly T[], n: number, random: (n: number) => number): T[] => { const from = list.slice(), out: T[] = []; while (out.length < n && from.length) out.push(from.splice(random(from.length), 1)[0]); return out; };
const pairs = (list: string): Word[] => list.split("|").map((p) => { const [text, guide] = p.split(" "); return { text, guide }; });

export class Course {
  readonly lessons: Lesson[] = [];
  readonly locale: Locale;
  readonly print: Print;
  private pool: Word[];
  private lines: Word[][];

  /** @param sentences whole sentences, already cut into words */
  constructor(locale: Locale, print: Print, words: string[], sentences: Word[][]) {
    this.locale = locale; this.print = print; this.lines = locale === "zh" ? pairs(PINYIN_LINES).map((w) => [w]) : sentences;
    const small = (w: string) => w.toLocaleLowerCase(locale === "tr" ? "tr" : undefined), clean = (w: string) => w.replace(/^[^\p{L}]+|[^\p{L}]+$/gu, "");
    // Capitals wait for their own lesson, also the ones of German nouns.
    this.pool = locale === "zh" ? pairs(PINYIN) : [...new Set([...(MORE_WORDS[locale] ?? "").split(" "), ...words, ...sentences.flat().map((w) => w.text)].map(clean).map(small))].filter((w) => (w.length > 1 || locale === "ko") && w.length < 13 && [...w].every((c) => letter.test(c))).map((text) => ({ text }));
    if (locale === "ja") { this.lessons.push({ id: "start", codes: "KeyF KeyJ KeyD KeyK KeyS KeyL KeyA Semicolon".split(" "), letters: [..."fjdksla;"] }, ...KANA.map(([, letters]): Lesson => ({ id: "kana", codes: [], letters: letters.split(" ") }))); this.lessons.push({ id: "sentences", letters: [], codes: [] }, { id: "numbers", letters: [], codes: [] }); return; }
    for (const [id, list] of locale === "fr" && print.face.get("KeyQ") === "a" ? FRENCH : STEPS) { const codes = list.split(" ").filter((c) => letter.test(print.face.get(c) ?? "") || (id === "bottom" && /[,.]/.test(print.face.get(c) ?? ""))); this.lessons.push({ id, codes, letters: codes.map((c) => print.face.get(c)!) }); }
    // Letters that take a second key, AltGr or a key off the beaten track: é, ą, ß, ㅃ.
    const basic = new Set(this.lessons.flatMap((l) => l.codes)), rare = new Map<string, number>();
    if (locale === "ko") "ㄲㄸㅃㅆㅉㅒㅖ".split("").forEach((c, i) => rare.set(c, 9 - i));
    else for (const { text } of this.pool) for (const c of locale === "zh" ? "" : text) { const s = print.strokes(c); if (s.length > 1 || s.some((k) => k.alt || !basic.has(k.code))) rare.set(c, (rare.get(c) ?? 0) + 1); }
    if (rare.size) this.lessons.push({ id: "accents", codes: [], letters: [...rare].sort((a, b) => b[1] - a[1]).map(([c]) => c).slice(0, 10) });
    this.lessons.push({ id: "sentences", letters: [], codes: [] }, { id: "numbers", letters: [], codes: [] });
  }

  private strokes(word: string): Stroke[] | null { const out: Stroke[] = []; for (const c of word) { const s = this.print.strokes(c); if (!s.length) return null; out.push(...s); } return out; }

  /** Real words that can be typed after lesson `n` and use something it teaches. */
  words(n: number): Word[] {
    const { id, codes, letters } = this.lessons[n];
    if (id === "kana") return KANA[n - 1][2].split(" ").map((text) => ({ text, kana: true }));
    if (id === "accents") return this.pool.filter((w) => (this.locale === "ko" ? this.strokes(w.text)?.some((k) => k.shift) : [...w.text].some((c) => letters.includes(c))));
    const have = this.reach(n), fresh = new Set(codes);
    return this.pool.filter((w) => { const typed = w.guide ?? w.text, s = this.strokes(typed); return !!s && s.every((k) => !k.shift && !k.alt && have.has(k.code)) && s.some((k) => fresh.has(k.code)) && (this.locale === "ko" || s.length === [...typed].length); });
  }

  /** Every key known after lesson `n`. */
  reach(n: number): Set<string> { return new Set((this.lessons[n].codes.length ? this.lessons.slice(0, n + 1) : this.lessons).flatMap((l) => l.codes)); }

  /** Finger exercises without a meaning: along the home row, or from the resting key to the new one and back. */
  private drills(n: number): string[] {
    const { id, codes } = this.lessons[n], face = (code: string) => this.print.face.get(code) ?? "", join = (...list: string[]) => list.map(face).join(""), [left, right] = HOME.map((h) => h.slice(1).filter((c) => letter.test(face(c)) || this.locale === "ja"));
    if (this.locale === "ko") return id === "start" ? ["아", "어", "라", "러", "알", "얼", "아라", "어러", "랑", "앙", "어라"] : [];
    if (id === "start" && this.locale !== "ja") return "fj jf ffj jjf dk kd ddk kkd fd jk df kj fk jd".split(" ").map((p) => join(...[...p].map((c) => `Key${c.toUpperCase()}`)));
    if (id === "home" || id === "start") { const l = [...left].reverse(), r = right; return [join(...l), join(...left), join(...r), join(...[...r].reverse()), join(l[0], r[r.length - 1]), join(l[1], r[2]), join(l[0], l[1], l[0]), join(r[2], r[1], r[2]), join(l[1], l[0], l[1]), join(r[1], r[2], r[1]), join(l[2], l[3], r[0], r[1]), join(r[1], r[0], l[3], l[2])]; }
    return codes.flatMap((code) => { const [hand, finger] = fingerFor(code), rest = HOME[hand][finger], a = face(rest), b = face(code); return rest === code || !letter.test(a) || !letter.test(b) ? [] : [a + b + a, b + a + b]; });
  }

  /** One round of a lesson. The same round always has the same words. */
  round(n: number, turn = 0, letters = 104): Word[] {
    const { id, codes } = this.lessons[n], random = mixer(turn * 977 + n * 131 + 7), out: Word[] = [], long = () => out.reduce((a, w) => a + [...(w.guide ?? w.text)].length * (w.kana ? 1.9 : 1) + 1, 0);
    if (id === "sentences") { for (const line of pick(this.lines, 8, random)) if (long() < letters * 0.9) out.push(...line); return out; }
    if (id === "numbers") { while (long() < letters * 0.8) out.push({ text: figures(random) }); return out; }
    const words = this.words(n), drills = pick(this.drills(n), words.length < 8 ? 14 : n < 2 ? 6 : Math.min(4, codes.length * 2), random).map((text) => ({ text }));
    // A handful of words would come round again and again, so they are mixed with the exercises.
    const bank = words.length > 5 ? words : [...words, ...drills]; out.push(...drills); let bag: Word[] = [];
    while (long() < letters) { if (!bag.length) bag = pick(bank, 60, random); out.push(bag.pop()!); }
    // Comma and full stop hang on to words, as they do in life.
    if (id === "bottom") for (const mark of codes.map((c) => this.print.face.get(c)!).filter((c) => /[,.]/.test(c))) for (let i = mark === "," ? 5 : 7; i < out.length; i += 4) if (/\p{L}$/u.test(out[i].text)) out[i] = { ...out[i], text: out[i].text + mark, ...(out[i].guide ? { guide: out[i].guide + mark } : {}) };
    return out;
  }
}

/** Years, prices and amounts: the numbers people really type. */
function figures(random: (n: number) => number): string { const kind = random(5); return String(kind === 0 ? 1900 + random(140) : kind === 1 ? 10 + random(90) : kind === 2 ? 100 + random(900) : kind === 3 ? 1000 + random(9000) : 5 * (2 + random(180))); }

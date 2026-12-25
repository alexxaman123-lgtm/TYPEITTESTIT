import type { Difficulty, TextPack } from "../data/packs/types";

/** One unit of text: a word, or a Japanese phrase with its reading. */
export interface Token {
  text: string;
  /** Kana reading, Japanese only. */
  reading?: string;
  /** Ruby parts for display: [text, reading?]. */
  ruby?: Array<[string, string?]>;
}

export type TextKind = "text" | "words";

/** `{漢字|かんじ}と` becomes text, reading and ruby parts. */
export function parsePhrase(source: string): Token {
  if (!source.includes("{")) return { text: source, reading: source, ruby: [[source]] };
  const ruby: Array<[string, string?]> = [];
  for (const m of source.matchAll(/\{([^|}]+)\|([^}]+)\}|[^{]+/g)) ruby.push(m[1] ? [m[1], m[2]] : [m[0]]);
  return { text: ruby.map((r) => r[0]).join(""), reading: ruby.map((r) => r[1] ?? r[0]).join(""), ruby };
}

/** Chinese has no spaces, so it is typed clause by clause. */
export function splitClauses(sentence: string): string[] {
  return sentence.match(/[^，。、！？；：,.!?]+[，。、！？；：,.!?]?/gu) ?? [sentence];
}

const shuffle = <T,>(list: readonly T[], rnd: () => number): T[] => {
  const out = [...list];
  for (let i = out.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [out[i], out[j]] = [out[j], out[i]]; }
  return out;
};

export interface StreamOptions {
  difficulty: Difficulty;
  kind: TextKind;
  /** Splits a sentence into tokens; differs for spaced, Chinese and Japanese text. */
  script: "spaced" | "clauses" | "japanese";
  random?: () => number;
}

/** Never-ending text: passages from the pack, shuffled, each entered at a random sentence. */
export class TextStream {
  private queue: Token[] = [];
  private pack: TextPack;
  private opt: StreamOptions;
  private rnd: () => number;
  private last = "";

  constructor(pack: TextPack, opt: StreamOptions) { this.pack = pack; this.opt = opt; this.rnd = opt.random ?? Math.random; }

  take(count: number): Token[] {
    let guard = 0;
    while (this.queue.length < count && guard++ < 400) this.refill();
    return this.queue.splice(0, count);
  }

  private refill() {
    const { kind, difficulty } = this.opt;
    if (kind === "words") {
      for (const w of shuffle(this.pack.words, this.rnd)) { if (w === this.last) continue; this.last = w; this.queue.push(...this.tokens(w)); }
      return;
    }
    for (const passage of shuffle(this.pack.passages[difficulty], this.rnd)) {
      const start = passage.length > 3 ? Math.floor(this.rnd() * passage.length) : 0;
      for (const sentence of [...passage.slice(start), ...passage.slice(0, start)]) this.queue.push(...this.tokens(sentence));
    }
  }

  private tokens(sentence: string): Token[] {
    if (this.opt.script === "japanese") return sentence.split(" ").filter(Boolean).map(parsePhrase);
    if (this.opt.script === "clauses") return splitClauses(sentence).map((text) => ({ text }));
    return sentence.split(/\s+/).filter(Boolean).map((text) => ({ text }));
  }
}

/** Your own text, repeated for as long as the test runs. */
export class LoopStream {
  private words: string[];
  private at = 0;
  constructor(text: string) { this.words = text.replace(/\s+/g, " ").trim().split(" ").filter(Boolean); }
  take(count: number): Token[] { return Array.from({ length: this.words.length ? count : 0 }, () => ({ text: this.words[this.at++ % this.words.length] })); }
}

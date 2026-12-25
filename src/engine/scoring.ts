/**
 * Scoring. The definitions are the ones Monkeytype publishes on its About page,
 * implemented here from scratch, so a score on GOATTYPE means the same thing:
 *
 *   WPM          characters in correctly typed words, with their spaces, / 5 per minute
 *   raw WPM      the same, but counting mistakes too
 *   accuracy     correct key presses / all key presses, including ones fixed later
 *   consistency  0 to 100, from the variation of raw speed second by second
 */

export interface CharCounts {
  correct: number;
  incorrect: number;
  extra: number;
  missed: number;
  /** Characters that earn WPM: those in fully correct words. */
  scoring: number;
  /** Spaces that follow a fully correct word. */
  scoringSpaces: number;
  spaces: number;
}

export interface Sample {
  /** Seconds since the first key. */
  t: number;
  /** Net WPM from the start until now. */
  wpm: number;
  /** Raw speed during this second alone. */
  raw: number;
  /** Mistakes made during this second. */
  errors: number;
}

export const CHARS_PER_WORD = 5;
export const round = (value: number, digits = 1) => Math.round(value * 10 ** digits) / 10 ** digits;

/** `chars` typed in `seconds`, as words per minute. */
export function toWpm(chars: number, seconds: number): number {
  return seconds > 0 && chars > 0 ? (chars / CHARS_PER_WORD) * (60 / seconds) : 0;
}

/**
 * Compares what was typed with what was asked, word by word, so one dropped
 * letter never spoils the rest of the line. The word still being typed is never
 * punished for its missing end; if it is right so far, it already counts.
 *
 * `weigh` lets a language count a character as more than one key press
 * (Korean syllables, for example).
 */
export function countChars(target: readonly string[], typed: readonly string[], weigh: (char: string) => number = () => 1): CharCounts {
  const out: CharCounts = { correct: 0, incorrect: 0, extra: 0, missed: 0, scoring: 0, scoringSpaces: 0, spaces: 0 };
  const last = typed.length - 1;
  typed.forEach((word, i) => {
    const want = target[i] ?? "";
    let right = 0, clean = true;
    for (let c = 0; c < Math.max(word.length, want.length); c++) {
      const weight = weigh(want[c] ?? word[c]);
      if (c >= word.length) { if (i !== last) { out.missed += weight; clean = false; } }
      else if (c >= want.length) { out.extra += weight; clean = false; }
      else if (word[c] === want[c]) right += weight;
      else { out.incorrect += weight; clean = false; }
    }
    out.correct += right;
    if (clean) out.scoring += right;
    if (i !== last) { out.spaces += 1; if (clean) out.scoringSpaces += 1; }
  });
  return out;
}

export const netWpm = (c: CharCounts, seconds: number) => toWpm(c.scoring + c.scoringSpaces, seconds);
export const rawWpm = (c: CharCounts, seconds: number) => toWpm(c.correct + c.incorrect + c.extra + c.spaces, seconds);

export function accuracy(correctKeys: number, wrongKeys: number): number {
  const all = correctKeys + wrongKeys;
  return all > 0 ? (correctKeys / all) * 100 : 100;
}

/** 100 means every second was typed at the same speed. */
export function consistency(raw: readonly number[]): number {
  if (raw.length < 2) return 100;
  const mean = raw.reduce((a, b) => a + b, 0) / raw.length;
  if (mean <= 0) return 0;
  const cov = Math.sqrt(raw.reduce((a, b) => a + (b - mean) ** 2, 0) / raw.length) / mean;
  return 100 * (1 - Math.tanh(cov + cov ** 3 / 3 + cov ** 5 / 5));
}

/** Key presses needed for a Korean syllable on a standard two-set keyboard; 1 for anything else. */
export function koreanStrokes(char: string): number {
  const code = char.charCodeAt(0) - 0xac00;
  if (code < 0 || code > 11171) return 1;
  const vowel = Math.floor((code % 588) / 28), final = code % 28;
  const doubleVowel = [9, 10, 11, 14, 15, 16, 19].includes(vowel) ? 2 : 1;
  const doubleFinal = [3, 5, 6, 9, 10, 11, 12, 13, 14, 15, 18].includes(final) ? 2 : final > 0 ? 1 : 0;
  return 1 + doubleVowel + doubleFinal;
}

export interface Tier { id: "slow" | "average" | "talked" | "ace" | "honorable" | "mythical"; from: number; next: number | null }

/** The six goats. Bounds are WPM. */
export const TIERS: Tier[] = [
  { id: "slow", from: 0, next: 32 },
  { id: "average", from: 32, next: 48 },
  { id: "talked", from: 48, next: 60 },
  { id: "ace", from: 60, next: 80 },
  { id: "honorable", from: 80, next: 100 },
  { id: "mythical", from: 100, next: null },
];
export const tierFor = (wpm: number): Tier => [...TIERS].reverse().find((t) => wpm >= t.from) ?? TIERS[0];

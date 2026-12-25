import type { Difficulty } from "../data/packs/types";
import type { TestScore } from "../engine/session";
import { hasSession } from "./session";
import type { Locale } from "./i18n";

/** What a run was: only runs with the same setup are compared. */
export interface RunSetup { language: Locale; kind: "text" | "words" | "custom" | "free"; difficulty: Difficulty; seconds: number }
export interface Best { wpm: number; accuracy: number; at: number }
export interface LocalRun { at: number; wpm: number; raw: number; accuracy: number; consistency: number; seconds: number; language: Locale; kind: RunSetup["kind"]; difficulty: Difficulty }

// v2: scores follow the standard WPM definition, so older bests are not comparable.
const BEST = "goattype:best:v2", RUNS = "goattype:runs:v1", KEEP = 200;
const read = <T,>(key: string, fallback: T): T => { try { return (JSON.parse(localStorage.getItem(key) ?? "null") as T) ?? fallback; } catch { return fallback; } };
const write = (key: string, value: unknown) => { try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* private mode or full */ } };
const id = (s: RunSetup) => `${s.language}|${s.kind}|${s.difficulty}|${s.seconds}`;

// Anything can end up in local storage, so nothing read from it is trusted.
export const bestFor = (setup: RunSetup): Best | null => { const best = read<Record<string, Best | undefined>>(BEST, {})[id(setup)]; return typeof best?.wpm === "number" ? best : null; };
export const localRuns = (): LocalRun[] => { const runs = read<unknown>(RUNS, []); return Array.isArray(runs) ? (runs as LocalRun[]).filter((r) => [r?.at, r?.wpm, r?.accuracy, r?.seconds].every(Number.isFinite)) : []; };

/** Remembers a finished run on this device. Returns the best it had to beat and whether it did. */
export function rememberRun(setup: RunSetup, score: TestScore): { previous: Best | null; isBest: boolean } {
  const previous = bestFor(setup), isBest = score.complete && score.accuracy >= 75 && score.wpm > (previous?.wpm ?? 0);
  if (isBest) write(BEST, { ...read<Record<string, Best>>(BEST, {}), [id(setup)]: { wpm: score.wpm, accuracy: score.accuracy, at: Date.now() } });
  if (score.complete) write(RUNS, [...localRuns(), { at: Date.now(), wpm: score.wpm, raw: score.raw, accuracy: score.accuracy, consistency: score.consistency, seconds: setup.seconds, language: setup.language, kind: setup.kind, difficulty: setup.difficulty }].slice(-KEEP));
  return { previous, isBest };
}

const RANKED = new Set([60, 120, 180, 300]);
export const isRanked = (setup: RunSetup) => setup.kind === "text" && RANKED.has(setup.seconds);

/** Sends a complete run to the account, if someone is logged in. */
export async function saveRun(setup: RunSetup, score: TestScore): Promise<"saved" | "guest" | "failed" | "skipped"> {
  if (!score.complete || score.wpm > 350) return "skipped";
  if (!hasSession()) return "guest";
  const typed = Math.max(0, score.words.length);
  const base = { difficulty: setup.difficulty, durationSec: setup.seconds, wpm: score.wpm, accuracy: score.accuracy, wordsWritten: typed, correctChars: Math.round(score.chars.correct), incorrectChars: Math.round(score.chars.incorrect + score.chars.extra), totalTyped: Math.round(score.chars.correct + score.chars.incorrect + score.chars.extra) };
  try {
    const [{ submitScore }, { saveTypingHistory }] = await Promise.all([import("./leaderboard"), import("./typingHistory")]);
    if (isRanked(setup)) await submitScore(base);
    const ok = await saveTypingHistory({ ...base, targetDurationSec: setup.seconds, language: setup.language, isCustom: setup.kind !== "text" });
    return ok ? "saved" : "failed";
  } catch { return "failed"; }
}

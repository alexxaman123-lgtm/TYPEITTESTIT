/**
 * The ten-minute copying exam of German adult education centres (Xpert Business Computerschreiben).
 * Every key press counts, Shift included. A word has at most one mistake, and only the share of
 * mistakes decides the grade (grade table 2, for level 800 and higher).
 */
export const LEVELS = [800, 1000, 1200, 1500];
export const GRADES: Array<[name: string, percent: number]> = [["sehr gut", 0.08], ["gut", 0.19], ["befriedigend", 0.33], ["ausreichend", 0.5]];

/** The official table rounds the share of mistakes to three decimals. */
export const gradeOf = (percent: number): string => GRADES.find(([, limit]) => Math.round(percent * 1000) / 1000 <= limit)?.[0] ?? "nicht ausreichend";
export const levelOf = (strokes: number): number | null => [...LEVELS].reverse().find((l) => strokes >= l) ?? null;

/** Characters that need Shift on a German keyboard. */
const SHIFTED = /[A-ZÄÖÜ!"§$%&/()=?*'>;:_°]/g;
export function strokesOf(run: { words: Array<{ typed: string; ok: boolean }>; seconds: number }): { perMinute: number; errors: number; percent: number } {
  const text = run.words.map((w) => w.typed).join(" "), strokes = text.length + (text.match(SHIFTED)?.length ?? 0), errors = run.words.filter((w) => !w.ok).length;
  return { perMinute: run.seconds > 0 ? (strokes / run.seconds) * 60 : 0, errors, percent: strokes ? (100 * errors) / strokes : 0 };
}

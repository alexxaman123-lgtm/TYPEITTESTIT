import { INDEX, Print } from "../chrome/keys";
import { loadPack, type Difficulty } from "../data/packs/types";
import { parsePhrase } from "../engine/stream";
import type { Locale } from "../lib/i18n";
import { Course, type Word } from "./course";

const phrase = (source: string): Word => { const p = parsePhrase(source); return { text: p.text, guide: p.reading, kana: true }; };

/** The course of one language, with the words of its typing test. */
export async function openCourse(locale: Locale, print = new Print(locale)): Promise<Course> {
  const pack = await loadPack(locale), cut = (d: Difficulty): Word[][] => pack.passages[d].flat().map((s) => (locale === "ja" ? s.split(" ").map(phrase) : s.split(/\s+/).map((text) => ({ text }))));
  return new Course(locale, print, [...pack.words, ...[...cut("medium"), ...cut("hard")].flat().map((w) => w.text)], cut("easy"));
}

/** What is really printed on this keyboard, where the browser knows it (Chrome and Edge). */
export async function realPrint(locale: Locale): Promise<Print> {
  const print = new Print(locale), keyboard = (navigator as Navigator & { keyboard?: { getLayoutMap?: () => Promise<Map<string, string>> } }).keyboard;
  if (locale === "uk" || locale === "ko") return print;
  try { const map = await keyboard?.getLayoutMap?.(); if (map) for (const [code, char] of map) if (INDEX.has(code) && char.length === 1) print.learn(code, char); } catch { /* not allowed here */ }
  return print;
}

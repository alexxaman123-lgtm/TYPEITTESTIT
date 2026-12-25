import type { TextPack } from "../data/packs/types";
import type { Locale } from "../lib/i18n";

/**
 * Languages people often want to type without their accents: on a foreign keyboard, or because
 * the test at work is done that way. Turkish is left out on purpose, because without its dots
 * some harmless words turn into rude ones.
 */
export const ACCENTED: ReadonlySet<Locale> = new Set<Locale>(["es", "pt", "fr", "pl", "it", "de"]);
const OWN: Record<string, string> = { ł: "l", Ł: "L", ß: "ss", œ: "oe", Œ: "Oe", æ: "ae" }, GERMAN: Record<string, string> = { ä: "ae", ö: "oe", ü: "ue", Ä: "Ae", Ö: "Oe", Ü: "Ue" };

/** The same text in plain letters. The Spanish ñ stays: it is a letter of its own, not an accented n. */
export function plainLetters(text: string, locale: Locale): string {
  return [...text].map((c) => OWN[c] ?? (locale === "de" ? GERMAN[c] : undefined) ?? (/[ñÑ]/.test(c) ? c : c.normalize("NFD").replace(/\p{M}/gu, ""))).join("");
}

/** A pack is changed once and then kept: it is asked for on every restart. */
const kept = new WeakMap<TextPack, Map<string, TextPack>>();
function changed(pack: TextPack, name: string, change: (text: string) => string): TextPack {
  const all = kept.get(pack) ?? new Map<string, TextPack>(), known = all.get(name); if (known) return known;
  const each = (list: string[][]) => list.map((p) => p.map(change).filter(Boolean)), out: TextPack = { words: pack.words.map(change), passages: { easy: each(pack.passages.easy), medium: each(pack.passages.medium), hard: each(pack.passages.hard) } };
  all.set(name, out); kept.set(pack, all); return out;
}
export const plainPack = (pack: TextPack, locale: Locale) => changed(pack, "plain", (s) => plainLetters(s, locale));
/** Languages with capitals or punctuation that can be left out. Chinese and Japanese texts are cut at their punctuation, so they keep it. */
export const BARE: ReadonlySet<Locale> = new Set<Locale>(["en", "es", "de", "fr", "it", "pt", "pl", "tr", "uk", "id", "ko"]);
/**
 * Small letters and no punctuation. Sentences with a number are left out: without it they would say
 * something else. Apostrophes and hyphens inside a word stay (l'été, don't), except in Turkish, where
 * the exam for court clerks leaves them out as well.
 */
export const barePack = (pack: TextPack, locale: Locale) => changed(pack, "bare", (s) => {
  if (/\d/.test(s)) return "";
  const small = s.toLocaleLowerCase(locale === "tr" ? "tr" : undefined), text = locale === "tr" ? small.replace(/['’]/g, "").replace(/[^\p{L}\s]+/gu, " ") : small.replace(/[^\p{L}\p{M}\s'’-]+/gu, " ").replace(/(^|\s)['’-]+|['’-]+(?=\s|$)/g, "$1");
  return text.replace(/\s+/g, " ").trim();
});

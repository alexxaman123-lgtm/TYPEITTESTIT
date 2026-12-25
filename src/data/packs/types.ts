import type { Locale } from "../../lib/i18n";

export type Difficulty = "easy" | "medium" | "hard";
export const DIFFICULTIES: Difficulty[] = ["easy", "medium", "hard"];

export interface TextPack {
  /** Each text is a list of sentences. */
  passages: Record<Difficulty, string[][]>;
  /** Common words for word mode. */
  words: string[];
}

/** Each language is its own small file, fetched only when someone types in it. */
const loaders: Record<Locale, () => Promise<{ default: TextPack }>> = {
  en: () => import("./en"),
  es: () => import("./es"),
  de: () => import("./de"),
  fr: () => import("./fr"),
  it: () => import("./it"),
  pt: () => import("./pt"),
  pl: () => import("./pl"),
  tr: () => import("./tr"),
  uk: () => import("./uk"),
  id: () => import("./id"),
  zh: () => import("./zh"),
  ja: () => import("./ja"),
  ko: () => import("./ko"),
};
export const loadPack = (locale: Locale): Promise<TextPack> => loaders[locale]().then((m) => m.default);

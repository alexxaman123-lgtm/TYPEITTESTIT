import { LOCALES, withLocalePrefix, type Locale } from "../lib/i18n";

/** Every indexable address, once. The sitemap, language links and menus all read from here. */
export interface Route { path: string; locales: readonly Locale[]; modified: string }

const LAUNCH = "2026-12-25";
/** Every language but English, which has the blog. */
export const GUIDE_LOCALES = ["es", "de", "fr", "it", "pt", "pl", "tr", "uk", "id", "zh", "ja", "ko"] as const satisfies readonly Locale[];
export const BLOG_SLUGS = ["wpm-test", "typing-test-online", "1-minute-typing-test", "touch-typing-for-beginners", "how-to-increase-typing-speed", "touch-typing-mistakes", "good-typing-speed-benchmarks", "typing-test-for-job-interview", "qwerty-vs-dvorak-vs-colemak", "typing-ergonomics"] as const;

export const ROUTES: Route[] = [
  { path: "/", locales: LOCALES, modified: LAUNCH },
  { path: "/typing-practice/", locales: LOCALES, modified: LAUNCH },
  { path: "/keyboard-test/", locales: LOCALES, modified: LAUNCH },
  { path: "/keyboard-sounds/", locales: LOCALES, modified: LAUNCH },
  // Tools with their own explanations, so far written in the two languages people ask for them in.
  { path: "/ten-key-test/", locales: ["en", "ja"], modified: LAUNCH },
  { path: "/code-typing-test/", locales: ["en", "ja"], modified: LAUNCH },
  { path: "/wpm-calculator/", locales: ["en", "ja"], modified: LAUNCH },
  { path: "/typing-certificate/", locales: ["en"], modified: LAUNCH },
  { path: "/leaderboard/", locales: LOCALES, modified: LAUNCH },
  { path: "/about/", locales: LOCALES, modified: LAUNCH },
  { path: "/contact/", locales: LOCALES, modified: LAUNCH },
  { path: "/privacy-policy/", locales: LOCALES, modified: LAUNCH },
  { path: "/terms-of-use/", locales: LOCALES, modified: LAUNCH },
  { path: "/typing-test-guide/", locales: GUIDE_LOCALES, modified: LAUNCH },
  // Japanese only: written for how typing is learned and measured in Japan.
  { path: "/guide/", locales: ["ja"], modified: LAUNCH },
  { path: "/typing-speed-average/", locales: ["ja"], modified: LAUNCH },
  { path: "/typing-exam/", locales: ["ja"], modified: LAUNCH },
  { path: "/romaji-table/", locales: ["ja"], modified: LAUNCH },
  { path: "/home-position/", locales: ["ja"], modified: LAUNCH },
  { path: "/long-typing/", locales: ["ja"], modified: LAUNCH },
  { path: "/english-typing/", locales: ["ja"], modified: LAUNCH },
  { path: "/keyboard-symbols/", locales: ["ja"], modified: LAUNCH },
  // Turkish only: the F keyboard and the typing exam of the Ministry of Justice.
  { path: "/f-klavye/", locales: ["tr"], modified: LAUNCH },
  { path: "/zabit-katipligi-klavye-testi/", locales: ["tr"], modified: LAUNCH },
  { path: "/blog/", locales: ["en"], modified: LAUNCH },
  ...BLOG_SLUGS.map((slug) => ({ path: `/blog/${slug}/`, locales: ["en"] as const, modified: LAUNCH })),
];

/** Where "Guides" leads in each language. */
export function guidesPath(locale: Locale): string {
  if (locale === "ja") return "/ja/guide/";
  return locale === "en" ? "/blog/" : withLocalePrefix(locale, "/typing-test-guide/");
}

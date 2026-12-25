import { LOCALES, withLocalePrefix, type Locale } from "../lib/i18n";

/** Every indexable address, once. The sitemap, language links and menus all read from here. */
export interface Route { path: string; locales: readonly Locale[]; modified: string }

const LAUNCH = "2026-12-25";
export const GUIDE_LOCALES = ["es", "de", "pt", "ja"] as const satisfies readonly Locale[];
export const BLOG_SLUGS = ["wpm-test", "typing-test-online", "1-minute-typing-test", "touch-typing-for-beginners", "how-to-increase-typing-speed", "touch-typing-mistakes", "good-typing-speed-benchmarks", "typing-test-for-job-interview"] as const;

export const ROUTES: Route[] = [
  { path: "/", locales: LOCALES, modified: LAUNCH },
  { path: "/keyboard-test/", locales: LOCALES, modified: LAUNCH },
  { path: "/leaderboard/", locales: LOCALES, modified: LAUNCH },
  { path: "/about/", locales: LOCALES, modified: LAUNCH },
  { path: "/contact/", locales: LOCALES, modified: LAUNCH },
  { path: "/privacy-policy/", locales: LOCALES, modified: "2026-12-03" },
  { path: "/terms-of-use/", locales: LOCALES, modified: "2026-12-03" },
  { path: "/typing-test-guide/", locales: GUIDE_LOCALES, modified: LAUNCH },
  // Japanese only: written for how typing is learned and measured in Japan.
  { path: "/guide/", locales: ["ja"], modified: LAUNCH },
  { path: "/typing-speed-average/", locales: ["ja"], modified: LAUNCH },
  { path: "/romaji-table/", locales: ["ja"], modified: LAUNCH },
  { path: "/home-position/", locales: ["ja"], modified: LAUNCH },
  { path: "/blog/", locales: ["en"], modified: LAUNCH },
  ...BLOG_SLUGS.map((slug) => ({ path: `/blog/${slug}/`, locales: ["en"] as const, modified: LAUNCH })),
];

export const localesFor = (path: string): readonly Locale[] => ROUTES.find((r) => r.path === path)?.locales ?? [];

/** Where "Guides" leads in each language. */
export function guidesPath(locale: Locale): string {
  if (locale === "ja") return "/ja/guide/";
  return (GUIDE_LOCALES as readonly Locale[]).includes(locale) ? withLocalePrefix(locale, "/typing-test-guide/") : "/blog/";
}

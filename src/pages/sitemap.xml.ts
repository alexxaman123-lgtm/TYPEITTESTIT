import type { APIRoute } from "astro";
import { LOCALE_META, withLocalePrefix } from "../lib/i18n";
import { ROUTES } from "../seo/routes";
import { SITE } from "../seo/site";

/** Built from the route list, so a page can never be forgotten or listed twice. */
export const GET: APIRoute = () => {
  const urls = ROUTES.flatMap((route) => route.locales.map((locale) => {
    const links = route.locales.length < 2 ? "" : [...route.locales.map((l) => [LOCALE_META[l].htmlLang, withLocalePrefix(l, route.path)]), ...(route.locales.includes("en") ? [["x-default", route.path]] : [])].map(([lang, path]) => `<xhtml:link rel="alternate" hreflang="${lang}" href="${SITE}${path}"/>`).join("");
    return `<url><loc>${SITE}${withLocalePrefix(locale, route.path)}</loc><lastmod>${route.modified}</lastmod>${links}</url>`;
  }));
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join("\n")}\n</urlset>\n`, { headers: { "Content-Type": "application/xml; charset=utf-8" } });
};

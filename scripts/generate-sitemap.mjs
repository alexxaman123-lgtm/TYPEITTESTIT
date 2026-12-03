import { readdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const pagesRoot = path.join(projectRoot, "src", "pages");
const outputPath = path.join(projectRoot, "public", "sitemap.xml");
const siteUrl = "https://typeittestit.com";
const localizedKeyboardLocales = ["es", "de", "fr", "it", "pt", "pl", "tr", "uk", "id", "zh", "ja", "ko"];

async function collectAstroPages(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const absolutePath = path.join(directory, entry.name);
    if (entry.isDirectory()) files.push(...await collectAstroPages(absolutePath));
    else if (entry.isFile() && entry.name.endsWith(".astro")) files.push(absolutePath);
  }
  return files;
}

function routeFromFile(filePath) {
  const relative = path.relative(pagesRoot, filePath).split(path.sep).join("/");
  if (relative.includes("[") || relative.includes("]")) return null;
  const withoutExtension = relative.slice(0, -".astro".length);
  const routePath = withoutExtension.endsWith("/index") ? withoutExtension.slice(0, -"index".length) : withoutExtension === "index" ? "" : `${withoutExtension}/`;
  const route = `/${routePath}`.replace(/\/+/g, "/");
  if (route.split("/").includes("account")) return null;
  return route;
}

const localeCodes = ["es", "de", "fr", "it", "pt", "pl", "tr", "uk", "id", "zh", "ja", "ko"];
const hreflangFor = (locale) => locale;
const excludedRoutes = new Set(["/404/"]);
const pageFiles = await collectAstroPages(pagesRoot);
const generatedKeyboardRoutes = localizedKeyboardLocales.map((locale) => `/${locale}/keyboard-test/`);
const generatedGuideRoutes = ["es", "de", "pt", "ja"].map((locale) => `/${locale}/typing-test-guide/`);
const routes = [...new Set([...pageFiles.map(routeFromFile).filter(Boolean), ...generatedKeyboardRoutes, ...generatedGuideRoutes])]
  .filter((route) => !excludedRoutes.has(route))
  .sort((a, b) => a === "/" ? -1 : b === "/" ? 1 : a.localeCompare(b));
const routeSet = new Set(routes);

function splitLocale(route) {
  const match = route.match(/^\/([a-z]{2})(\/.*)$/);
  if (match && localeCodes.includes(match[1])) return { locale: match[1], base: match[2] };
  return { locale: "en", base: route };
}

function alternatesFor(route) {
  const { base } = splitLocale(route);
  const variants = [{ code: "en", route: base }, ...localeCodes.map((code) => ({ code, route: `/${code}${base}` }))].filter((variant) => routeSet.has(variant.route));
  if (variants.length < 2) return "";
  const links = variants.map((variant) => `    <xhtml:link rel="alternate" hreflang="${hreflangFor(variant.code)}" href="${siteUrl}${variant.route}"/>`);
  if (routeSet.has(base)) links.push(`    <xhtml:link rel="alternate" hreflang="x-default" href="${siteUrl}${base}"/>`);
  return `\n${links.join("\n")}\n  `;
}

const urls = routes.map((route) => `  <url><loc>${siteUrl}${route}</loc>${alternatesFor(route)}</url>`).join("\n");
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls}\n</urlset>\n`;
await writeFile(outputPath, sitemap, "utf8");
console.log(`Generated sitemap with ${routes.length} public routes.`);

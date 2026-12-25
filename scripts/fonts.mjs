// Cuts the fonts down to what the site uses. All of them are under the SIL Open Font License.
//
//   npm i --no-save subset-font @fontsource-variable/anybody @fontsource-variable/onest
//   node scripts/fonts.mjs latin                                              Anybody and Onest
//   node scripts/fonts.mjs headings path/to/DelaGothicOne-Regular.ttf dist    Japanese and Ukrainian headings
//
// latin: headlines are always set in the heaviest weight and only their width moves, so Anybody
// keeps its width axis and loses the other eight weights. Onest keeps 400 to 800.
//
// headings: reads every heading set in the display face from the built Japanese pages, so run it
// after a build whenever a Japanese heading changes. A missing character is not a problem: it
// falls back to the device's own bold font.
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { pathToFileURL } from "node:url";

const [job, ...rest] = process.argv.slice(2), at = rest.findIndex((a) => a.startsWith("--library=")), library = at < 0 ? "subset-font" : pathToFileURL(rest.splice(at, 1)[0].slice(10)).href;
const { default: subsetFont } = await import(library), out = "src/styles/fonts/", save = async (name, font, text, options = {}) => { const file = await subsetFont(readFileSync(font), text, { targetFormat: "woff2", ...options }); writeFileSync(out + name, file); console.log(name, `${Math.round(file.length / 102.4) / 10} KB`); };
const range = (...pairs) => pairs.flatMap(([a, b]) => Array.from({ length: b - a + 1 }, (_, i) => String.fromCodePoint(a + i))).join("");

if (job === "latin") {
  const latin = range([0x20, 0x7e], [0xa0, 0xff], [0x131, 0x131], [0x152, 0x153], [0x2bb, 0x2bc], [0x2c6, 0x2c6], [0x2da, 0x2da], [0x2dc, 0x2dc], [0x2000, 0x206f], [0x20ac, 0x20ac], [0x2122, 0x2122], [0x2191, 0x2193], [0x2212, 0x2215]);
  // Letters of the languages the site speaks: Polish, Turkish, and a few neighbours for names.
  const more = range([0x100, 0x17f], [0x218, 0x21b], [0x2020, 0x2020], [0x20a0, 0x20c0]), from = (family, file) => `node_modules/@fontsource-variable/${family}/files/${file}.woff2`;
  await save("anybody-latin.woff2", from("anybody", "anybody-latin-standard-normal"), latin, { variationAxes: { wght: 900 } });
  await save("anybody-more.woff2", from("anybody", "anybody-latin-ext-standard-normal"), more, { variationAxes: { wght: 900 } });
  const weights = { variationAxes: { wght: { min: 400, max: 800 } } };
  await save("onest-latin.woff2", from("onest", "onest-latin-wght-normal"), latin, weights); await save("onest-more.woff2", from("onest", "onest-latin-ext-wght-normal"), more, weights);
  await save("onest-cyrillic.woff2", from("onest", "onest-cyrillic-wght-normal"), range([0x301, 0x301], [0x400, 0x45f], [0x490, 0x491], [0x4b0, 0x4b1], [0x2116, 0x2116]), weights);
} else if (job === "headings") {
  const [ttf, dist = "dist"] = rest, chars = new Set(" !\"#$%&'()*+,-./0123456789:;<=>?@ABCDEFGHIJKLMNOPQRSTUVWXYZ[\\]^_`abcdefghijklmnopqrstuvwxyz{|}~、。・「」『』（）！？：ー〜％＋" + range([0x3041, 0x3096], [0x30a1, 0x30fa]));
  const visit = (dir) => readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? visit(join(dir, e.name)) : e.name.endsWith(".html") ? [join(dir, e.name)] : []));
  let pages = []; try { pages = visit(join(dist, "ja")); } catch { console.log("no built Japanese pages; using kana only"); }
  for (const page of pages) for (const [, , inner] of readFileSync(page, "utf8").matchAll(/<(\w+)[^>]*class="[^"]*\bdisplay\b[^"]*"[^>]*>([\s\S]*?)<\/\1>/g)) for (const c of inner.replace(/<[^>]+>/g, "").replace(/&[a-z#0-9]+;/g, "")) chars.add(c);
  // Grades and rank names only appear while someone uses the page, so they are not in the built files.
  for (const c of "初段特準級あと少しレッスン") chars.add(c);
  for (const [, name] of readFileSync("src/i18n/ui.ts", "utf8").matchAll(/^\s*tier(?:Slow|Average|Talked|Ace|Honorable|Mythical).*?"([^"]*ヤギ[^"]*)"/gm)) for (const c of name) chars.add(c);
  await save("dela-gothic-ja.woff2", ttf, [...chars].join("")); await save("dela-gothic-uk.woff2", ttf, "АБВГҐДЕЄЖЗИІЇЙКЛМНОПРСТУФХЦЧШЩЬЮЯабвгґдеєжзиіїйклмнопрстуфхцчшщьюя'’-–:!?., 0123456789%/");
} else console.log("say latin or headings");

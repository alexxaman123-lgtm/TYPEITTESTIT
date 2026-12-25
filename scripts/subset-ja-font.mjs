// Trims Dela Gothic One (SIL OFL 1.1) to the characters used in Japanese and Ukrainian headings.
//
//   npm i --no-save subset-font
//   node scripts/subset-ja-font.mjs path/to/DelaGothicOne-Regular.ttf dist
//
// Reads every heading set in the display face from the built Japanese pages, so
// run it after a build whenever a Japanese heading changes. A missing character
// is not a problem: it falls back to the device's own bold font.
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { pathToFileURL } from "node:url";

const [ttf, dist = "dist", library = "subset-font"] = process.argv.slice(2);
const { default: subsetFont } = await import(library.includes("/") || library.includes("\\") ? pathToFileURL(library).href : library);
const chars = new Set(" !\"#$%&'()*+,-./0123456789:;<=>?@ABCDEFGHIJKLMNOPQRSTUVWXYZ[\\]^_`abcdefghijklmnopqrstuvwxyz{|}~、。・「」『』（）！？：ー〜％＋");
for (let c = 0x3041; c <= 0x3096; c++) chars.add(String.fromCodePoint(c));
for (let c = 0x30a1; c <= 0x30fa; c++) chars.add(String.fromCodePoint(c));

const visit = (dir) => readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? visit(join(dir, e.name)) : e.name.endsWith(".html") ? [join(dir, e.name)] : []));
let pages = [];
try { pages = visit(join(dist, "ja")); } catch { console.log("no built Japanese pages; using kana only"); }
for (const page of pages) for (const [, , inner] of readFileSync(page, "utf8").matchAll(/<(\w+)[^>]*class="[^"]*\bdisplay\b[^"]*"[^>]*>([\s\S]*?)<\/\1>/g)) for (const c of inner.replace(/<[^>]+>/g, "").replace(/&[a-z#0-9]+;/g, "")) chars.add(c);

// Rank names only appear after a test, so they are not in the built pages.
for (const [, name] of readFileSync("src/i18n/ui.ts", "utf8").matchAll(/^\s*tier(?:Slow|Average|Talked|Ace|Honorable|Mythical).*?"([^"]*ヤギ[^"]*)"/gm)) for (const c of name) chars.add(c);

const out = await subsetFont(readFileSync(ttf), [...chars].join(""), { targetFormat: "woff2" });
writeFileSync("src/styles/fonts/dela-gothic-ja.woff2", out);
const cyrillic = "АБВГҐДЕЄЖЗИІЇЙКЛМНОПРСТУФХЦЧШЩЬЮЯабвгґдеєжзиіїйклмнопрстуфхцчшщьюя'’-–:!?., 0123456789%/";
writeFileSync("src/styles/fonts/dela-gothic-uk.woff2", await subsetFont(readFileSync(ttf), cyrillic, { targetFormat: "woff2" }));
console.log(`${chars.size} characters, ${Math.round(out.length / 1024)} KB`);

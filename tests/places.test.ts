import assert from "node:assert/strict";
import { existsSync, readFileSync, statSync } from "node:fs";
import { test } from "node:test";
import { CELLS as BAKED } from "../scripts/worlds/clouds.js";
import { FALLS, SHEETS } from "../scripts/worlds/land.js";
import { HOME_TEXT } from "../src/i18n/home-copy.ts";

const read = (path: string) => readFileSync(new URL(`../${path}`, import.meta.url), "utf8");
const list = (source: string, name: string): number[][] => JSON.parse(source.match(new RegExp(`const ${name}[^=]*= (\\[\\[.*?\\]\\]);`))![1]);

test("the places know where everything lies in the pictures the scripts made", () => {
  // Clouds: the same ten cells, in parts of the sheet instead of points.
  const cells = list(read("src/worlds/sheet.ts"), "CELLS"); assert.equal(cells.length, BAKED.length);
  BAKED.forEach(([x, y, w, h], i) => assert.deepEqual(cells[i], [x / 2048, y / 1024, w / 2048, h / 1024], `cloud ${i}`));
  // Waterfalls stand where the rock leaves room for them.
  const falls = list(read("src/worlds/waterfall.ts"), "FALLS"); assert.deepEqual(falls.map(([at, half]) => [at, half]), FALLS); for (const [, , lip, foot] of falls) assert.ok(lip > foot + 0.3 && lip < 0.8, "a fall has a lip and a foot");
  const strip = (source: string, name: string) => source.match(new RegExp(`${name}(?:: \\[number, number\\])? = \\[([\\d., ]+)\\]`))![1].split(",").map(Number), near = (a: number[], b: number[], what: string) => a.forEach((v, i) => assert.ok(Math.abs(v - b[i]) < 0.001, what));
  const mountains = read("src/worlds/mountains.ts"), gorge = read("src/worlds/waterfall.ts"), part = (sheet: keyof typeof SHEETS, i: number) => { const { size, strips } = SHEETS[sheet]; return [strips[i].at / size[1], strips[i].high / size[1]]; };
  near(strip(mountains, "FAR"), part("peaks", 0), "far range"); near(strip(mountains, "NEAR"), part("peaks", 1), "near range"); near(strip(mountains, "WOOD"), part("peaks", 2), "wood"); near(strip(gorge, "WALL"), part("gorge", 0), "wall"); near(strip(gorge, "WOOD"), part("gorge", 1), "wood in the gorge");
});

test("a place stays light: its pictures come in a small and in an older format", () => {
  for (const [name, most] of [["clouds", 60], ["peaks", 160], ["gorge", 100]] as const) { for (const kind of ["avif", "webp"]) assert.ok(existsSync(new URL(`../src/assets/worlds/${name}.${kind}`, import.meta.url)), `${name}.${kind}`); assert.ok(statSync(new URL(`../src/assets/worlds/${name}.avif`, import.meta.url)).size < most * 1024, `${name} is heavier than ${most} KB`); }
});

test("nothing of a place is loaded before somebody picks one", () => {
  const night = read("src/scene/night.ts"), index = read("src/worlds/index.ts");
  assert.match(night, /import type \{ Backdrop, Front \} from "\.\.\/worlds\/backdrop"/); assert.match(night, /await import\("\.\.\/worlds\/backdrop"\)/);
  for (const name of ["clouds", "mountains", "waterfall", "ocean"]) assert.match(index, new RegExp(`${name}: \\(\\) => import\\("\\./${name}"\\)`));
});

test("every language names the places and explains them", () => {
  const words = read("src/i18n/ui.ts"), row = (key: string): string[] => JSON.parse(words.match(new RegExp(`\n  ${key}: (\\[.*?\\]),\n`))![1]), names = ["worldNight", "worldClouds", "worldMountains", "worldWaterfall", "worldOcean"].map(row);
  for (const list of [...names, row("background"), row("placeSound")]) assert.equal(list.filter(Boolean).length, 13);
  for (let i = 0; i < 13; i++) { assert.equal(new Set(names.map((n) => n[i])).size, 5); for (const n of names) assert.ok(n[i].length <= 12, `${n[i]} fits under a lens`); }
  for (const [locale, { faq }] of Object.entries(HOME_TEXT)) { const [q, a] = faq.at(-1)!; assert.ok(q.length > 6 && a.length > 60 && /5|cinco|cinq|cinque|fünf|five|Pięć|beş|П'ять|Lima|五|다섯/.test(a), locale); }
});

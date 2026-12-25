import assert from "node:assert/strict";
import { test } from "node:test";
import { EVERYDAY } from "../src/data/english-drills.ts";
import { KOREAN_TEXTS, textOf } from "../src/data/korean-texts.ts";
import { koreanStrokes } from "../src/engine/scoring.ts";
import { CERTIFICATE, CERTIFICATE_LOCALES } from "../src/i18n/pages/certificate.ts";
import { ENGLISH, ENGLISH_LOCALES } from "../src/i18n/pages/english.ts";
import { TEN_KEY, TEN_KEY_LOCALES } from "../src/i18n/pages/ten-key.ts";
import { gradeOf, levelOf, strokesOf } from "../src/lib/abschrift.ts";

test("grades follow the official table of the ten-minute exam", () => {
  // Mistakes, key presses and grade, copied from grade table 2.
  for (const [errors, strokes, grade] of [[0, 800, "sehr gut"], [1, 1242, "gut"], [1, 1250, "sehr gut"], [2, 1049, "befriedigend"], [2, 1053, "gut"], [3, 907, "ausreichend"], [3, 910, "befriedigend"], [3, 1579, "gut"], [4, 1210, "ausreichend"], [4, 1213, "befriedigend"], [5, 1000, "ausreichend"], [6, 1816, "befriedigend"], [10, 2000, "ausreichend"], [10, 5264, "gut"], [6, 1100, "nicht ausreichend"]] as const) assert.equal(gradeOf((100 * errors) / strokes), grade, `${errors} mistakes in ${strokes}`);
  assert.deepEqual([799, 800, 1199, 1200, 1500, 4000].map(levelOf), [null, 800, 1000, 1200, 1500, 1500]);
});
test("Shift and spaces count as key presses, and a word has one mistake at most", () => {
  const run = strokesOf({ words: [{ typed: "Die", ok: true }, { typed: "Zigee", ok: false }, { typed: "läuft!", ok: true }], seconds: 60 }); assert.equal(run.perMinute, 3 + 1 + 5 + 1 + 6 + 3); assert.equal(run.errors, 1); assert.ok(Math.abs(run.percent - 100 / 19) < 1e-9); assert.equal(strokesOf({ words: [], seconds: 0 }).perMinute, 0);
});
test("Korean long texts: no commas, no quotation marks, and strokes that add up", () => {
  for (const t of KOREAN_TEXTS) { const text = textOf(t); assert.doesNotMatch(text, /[,'"‘’“”·…]|\s\s/, t.id); assert.match(text, /^[가-힣. ]+$/, t.id); assert.ok(text.length > 200, t.id); }
  assert.equal([..."동해 물과"].reduce((a, c) => a + koreanStrokes(c), 0), 3 + 2 + 1 + 3 + 3); assert.equal(KOREAN_TEXTS[3].lines.length, 28); assert.equal(new Set(KOREAN_TEXTS[3].lines).size, 28);
});
test("everyday English words are plain, short and different", () => { assert.ok(EVERYDAY.length > 400); assert.equal(new Set(EVERYDAY).size, EVERYDAY.length); assert.ok(EVERYDAY.every((w) => /^[a-z]{2,11}$/.test(w)), EVERYDAY.filter((w) => !/^[a-z]{2,11}$/.test(w)).join(" ")); });

/** Every text on a page, whatever it is nested in. */
const strings = (v: unknown): string[] => (typeof v === "string" ? [v] : v && typeof v === "object" ? Object.values(v).flatMap(strings) : []);
test("page texts are complete: nothing empty, no stray placeholders, titles and descriptions of a sensible length", () => {
  const pages: Array<[string, { title: string; description: string }]> = [...ENGLISH_LOCALES.map((l) => [`english ${l}`, ENGLISH[l]] as [string, (typeof ENGLISH)["es"]]), ...CERTIFICATE_LOCALES.map((l) => [`certificate ${l}`, CERTIFICATE[l]] as [string, (typeof CERTIFICATE)["en"]]), ...TEN_KEY_LOCALES.map((l) => [`ten key ${l}`, TEN_KEY[l]] as [string, (typeof TEN_KEY)["en"]])];
  for (const [name, page] of pages) { assert.ok(strings(page).every((s) => s.trim()), name); assert.ok(strings(page).every((s) => !/undefined|\{(?!letters|en|own|acc|n|min|lang|cpm|wpm)/.test(s)), name); const wide = /[\u3040-\u9fff\uac00-\ud7a3]/.test(page.title); assert.ok(page.title.length <= (wide ? 46 : 64), `${name}: title ${page.title.length}`); assert.ok(page.description.length >= (wide ? 45 : 110) && page.description.length <= (wide ? 110 : 172), `${name}: description ${page.description.length}`); }
  for (const l of ENGLISH_LOCALES) { const last = ENGLISH[l].keys[2]; for (const p of ["{letters}", "{en}", "{own}"]) assert.ok(last.includes(p), `${l} ${p}`); }
  for (const l of CERTIFICATE_LOCALES) { const s = CERTIFICATE[l].ui.sheet; assert.ok(s.line.includes("{acc}") && s.line.includes("{lang}") && /\{(n|min)\}/.test(s.line) && s.strokes.includes("{cpm}"), l); }
});

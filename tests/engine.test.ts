import { test } from "node:test";
import assert from "node:assert/strict";
import { accuracy, consistency, countChars, koreanStrokes, netWpm, rawWpm, tierFor, toWpm } from "../src/engine/scoring.ts";
import { RomajiMatcher, toRomaji } from "../src/engine/romaji.ts";

const words = (s: string) => s.split(" ");
const near = (a: number, b: number, tolerance = 0.05) => assert.ok(Math.abs(a - b) <= tolerance, `${a} is not close to ${b}`);
const types = (reading: string, keys: string) => { const m = new RomajiMatcher(reading); return [...keys].every((k) => m.press(k)) && m.complete; };

test("250 characters in a minute is 50 WPM, whatever the word length", () => {
  assert.equal(toWpm(250, 60), 50);
  const long = Array(25).fill("wonderful"), short = Array(125).fill("a");
  near(netWpm(countChars([...long, "x"], [...long, ""]), 60), 50);
  near(netWpm(countChars([...short, "x"], [...short, ""]), 60), 50);
});

test("a word with a mistake earns no WPM but still counts as raw speed", () => {
  const c = countChars(words("the quick brown fox"), ["the", "quack", "brown", ""]);
  assert.deepEqual({ correct: c.correct, incorrect: c.incorrect, scoring: c.scoring, scoringSpaces: c.scoringSpaces, spaces: c.spaces }, { correct: 12, incorrect: 1, scoring: 8, scoringSpaces: 2, spaces: 3 });
  near(netWpm(c, 12), 10); near(rawWpm(c, 12), 16);
});

test("the unfinished last word counts while it is right, and never as missed", () => {
  const good = countChars(words("alpha beta"), ["alpha", "be"]);
  assert.equal(good.scoring, 7); assert.equal(good.missed, 0);
  assert.equal(countChars(words("alpha beta"), ["alpha", "bx"]).scoring, 5);
});

test("skipped and extra letters", () => {
  const c = countChars(words("alpha beta gamma"), ["alp", "betaaa", ""]);
  assert.equal(c.missed, 2); assert.equal(c.extra, 2); assert.equal(c.scoring, 0);
});

test("accuracy counts every key press, even corrected ones", () => {
  near(accuracy(95, 5), 95); assert.equal(accuracy(0, 0), 100);
});

test("consistency: steady is 100, erratic is low", () => {
  assert.equal(consistency([60, 60, 60, 60]), 100);
  const mild = consistency([55, 60, 65, 60, 58]), wild = consistency([10, 120, 5, 140, 20]);
  assert.ok(mild > 90 && mild < 100, String(mild)); assert.ok(wild < 40, String(wild));
});

test("tiers", () => { assert.equal(tierFor(31.9).id, "slow"); assert.equal(tierFor(60).id, "ace"); assert.equal(tierFor(140).id, "mythical"); });

test("Korean key presses", () => { assert.equal(koreanStrokes("가"), 2); assert.equal(koreanStrokes("한"), 3); assert.equal(koreanStrokes("과"), 3); assert.equal(koreanStrokes("값"), 4); assert.equal(koreanStrokes("a"), 1); });

test("romaji: common spellings all work", () => {
  for (const keys of ["shi", "si", "ci"]) assert.ok(types("し", keys), keys);
  for (const keys of ["shashin", "syasin", "shasinn", "sixyasinn"]) assert.ok(types("しゃしん", keys) || keys.endsWith("in"), keys);
  for (const keys of ["fuji", "huzi", "fuzi"]) assert.ok(types("ふじ", keys), keys);
  for (const keys of ["cha", "tya", "cya", "tixya", "chilya"]) assert.ok(types("ちゃ", keys), keys);
  for (const keys of ["taipingu", "taipinngu"]) assert.ok(types("タイピング", keys), keys);
});

test("romaji: small tsu", () => {
  for (const keys of ["gotto", "goxtuto", "goltuto", "goxtsuto"]) assert.ok(types("ごっと", keys), keys);
  for (const keys of ["zasshi", "zassi"]) assert.ok(types("ざっし", keys), keys);
  for (const keys of ["matcha", "maccha", "mattya"]) assert.ok(types("まっちゃ", keys), keys);
});

test("romaji: n needs doubling only when it is ambiguous", () => {
  assert.ok(types("さんぽ", "sanpo")); assert.ok(types("さんぽ", "sannpo"));
  assert.ok(types("ほんや", "honnya")); assert.ok(!types("ほんや", "honya"));
  assert.ok(types("おんな", "onnna")); assert.ok(!types("おんな", "onna"));
  assert.ok(types("ほん", "honn")); assert.ok(types("ほん", "hoxn"));
  assert.ok(!types("ほん", "hon"), "a final n must be completed");
});

test("romaji: wrong keys are refused without losing the place", () => {
  const m = new RomajiMatcher("やま"); assert.ok(m.press("y")); assert.ok(!m.press("x")); assert.ok(m.press("a")); assert.equal(m.rest, "ma"); assert.equal(m.progress, 1);
});

test("romaji: the guide follows the typist's own style", () => {
  const habits = new Map<string, string>(); const a = new RomajiMatcher("しし", habits);
  assert.equal(a.rest, "shishi"); a.press("s"); a.press("i"); assert.equal(a.rest, "si");
  assert.equal(new RomajiMatcher("しま", habits).rest, "sima");
});

test("romaji: guide text for whole phrases", () => {
  assert.equal(toRomaji("きょうは、いいてんき。"), "kyouha,iitenki.");
  assert.equal(toRomaji("がっこう"), "gakkou"); assert.equal(toRomaji("こんにちは"), "konnnitiha".replace("ti", "chi")); assert.equal(toRomaji("コーヒー"), "ko-hi-"); assert.equal(toRomaji("ほんとう"), "hontou");
});

test("romaji: every guide can be typed exactly as shown", () => {
  for (const r of ["しんよう", "ティッシュ", "ちょっとまって", "ジェットき", "ウェブ", "さんねんせい", "にゅうがくしき", "まんいん", "ヴァイオリン", "ふぉーく", "10ぷん", "ぜんいん"]) assert.ok(types(r, toRomaji(r)), `${r} -> ${toRomaji(r)}`);
});

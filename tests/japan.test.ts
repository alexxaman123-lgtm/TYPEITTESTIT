import assert from "node:assert/strict";
import { test } from "node:test";
import { Print } from "../src/chrome/keys.ts";
import { Course } from "../src/practice/course.ts";
import { Run } from "../src/practice/run.ts";
import { LONG_TEXTS } from "../src/data/long-texts.ts";
import { DRILLS } from "../src/data/english-drills.ts";
import { keyOf, SIGNS } from "../src/data/signs.ts";
import type { TextPack } from "../src/data/packs/types.ts";
import { Follower, mistakes, MISSING, plainChar, RIGHT, WRONG } from "../src/engine/compare.ts";
import { ACCENTED, barePack, plainLetters, plainPack } from "../src/engine/plain.ts";

/** The slow, obvious way to count mistakes: compare with every possible beginning of the original. */
function slow(goal: string, typed: string): number {
  const a = [...goal].map(plainChar), b = [...typed].map(plainChar); let row = a.map((_, j) => j); row.push(a.length);
  for (let i = 1; i <= b.length; i++) { const next = [i]; for (let j = 1; j <= a.length; j++) next[j] = Math.min(row[j - 1] + (a[j - 1] === b[i - 1] ? 0 : 1), row[j] + 1, next[j - 1] + 1); row = next; }
  return Math.min(...row);
}
const look = (goal: string, typed: string) => new Follower(goal).check(typed);

test("a clean copy has no mistakes and points at the next character", () => { const c = look("今日は晴れです。", "今日は"); assert.equal(mistakes(c), 0); assert.equal(c.at, 3); assert.deepEqual([...c.marks], [RIGHT, RIGHT, RIGHT, 0, 0, 0, 0, 0]); });
test("a wrong character is one mistake", () => { const c = look("今日は晴れです。", "今日は張れです。"); assert.equal(c.wrong, 1); assert.equal(c.marks[3], WRONG); assert.equal(c.instead.get(3), "張"); assert.equal(c.at, 8); });
test("a forgotten character doesn't spoil the rest", () => { const c = look("今日は晴れです。", "今日晴れです。"); assert.equal(mistakes(c), 1); assert.equal(c.marks[2], MISSING); assert.equal(c.marks[3], RIGHT); });
test("a character too many is one mistake", () => { const c = look("今日は晴れです。", "今日はは晴れです。"); assert.equal(c.surplus, 1); assert.equal(mistakes(c), 1); assert.equal([...c.extra.values()].join(""), "は"); });
test("a line left out counts every character in it", () => { const line = "あいうえおかきくけこさしすせそたちつてと", after = "なにぬねのはひふへほまみむめもやゆよらりるれろわをん", c = look(`はじめ${line}${after}`, `はじめ${after}`); assert.equal(c.missing, 20); assert.equal(c.wrong, 0); assert.equal(c.at, 3 + 20 + after.length); });
test("width, comma style, spaces and line breaks don't matter", () => { assert.equal(mistakes(look("4月20日（火）、A社", "４月２０日(火)，Ａ社")), 0); assert.equal(mistakes(look("あい。うえ", "あい。\n　うえ")), 0); });
test("typing past the end of the text is counted as extra", () => { const c = look("おわり", "おわりです"); assert.equal(c.at, 3); assert.equal(c.surplus, 2); });
test("nothing typed yet", () => { const c = look("はじめ", ""); assert.equal(c.at, 0); assert.equal(mistakes(c), 0); assert.equal(c.typed, 0); });

test("the quick way always finds as few mistakes as the slow way, whatever is typed, deleted and typed again", () => {
  let seed = 7; const rnd = (n: number) => { seed = (seed * 16807) % 2147483647; return seed % n; }, some = "あいうえ、。漢字";
  for (let round = 0; round < 60; round++) {
    const goal = Array.from({ length: 30 + rnd(40) }, () => some[rnd(some.length)]).join(""), follower = new Follower(goal); let typed = "";
    for (let step = 0; step < 40; step++) {
      const place = rnd(6); if (place === 0) typed = typed.slice(0, -1 - rnd(3)); else if (place === 1) typed += some[rnd(some.length)]; else if (place === 2) typed = typed.slice(0, 4) + some[rnd(some.length)] + typed.slice(4 + rnd(2)); else typed += goal[Math.min(goal.length - 1, typed.length)];
      const c = follower.check(typed); assert.equal(mistakes(c), slow(goal, typed), `${goal} | ${typed}`); assert.equal(c.typed, [...typed].length);
      const right = [...c.marks].filter((m) => m === RIGHT).length; assert.equal(right + c.wrong + c.surplus, c.typed); assert.equal(right + c.wrong + c.missing, c.at);
    }
  }
});
test("ten minutes of typing stay quick to check", () => {
  const goal = LONG_TEXTS.map((t) => t.text.join("")).join(""), follower = new Follower(goal), from = performance.now(); let typed = ""; for (const c of [...goal].slice(0, 2500)) { typed += c; if (typed.length % 5 === 0) follower.check(typed); }
  assert.equal(mistakes(follower.check(typed)), 0); assert.ok(performance.now() - from < 2500, `took ${Math.round(performance.now() - from)} ms`);
});

test("long texts: enough for ten minutes at the highest grade, and nothing that can't be typed", () => {
  let all = 0; for (const t of LONG_TEXTS) { const text = t.text.join(""); all += text.length; assert.ok(text.length >= 300, `${t.id} has only ${text.length}`); assert.doesNotMatch(text, /\s|undefined|[\ue000-\uf8ff]/, t.id); for (const p of t.text) assert.match(p, /[。」]$/, `${t.id}: ${p.slice(-12)}`); }
  assert.ok(all > 3500, `only ${all} characters`); assert.equal(new Set(LONG_TEXTS.map((t) => t.id)).size, LONG_TEXTS.length);
});
test("every symbol on the keyboard has a name and a key on both layouts", () => {
  const ascii = Array.from({ length: 94 }, (_, i) => String.fromCharCode(33 + i)).filter((c) => !/[a-z0-9]/i.test(c)); assert.equal(ascii.length, 32);
  for (const c of ascii) { assert.ok(SIGNS.some((s) => s.sign === c), `${c} has no name`); assert.ok(keyOf(c, "jis"), `${c} is missing on JIS`); assert.ok(keyOf(c, "ansi"), `${c} is missing on US`); }
  assert.deepEqual(keyOf("@", "jis"), { code: "BracketLeft", shift: false }); assert.deepEqual(keyOf("@", "ansi"), { code: "Digit2", shift: true }); assert.deepEqual(keyOf("_", "jis"), { code: "IntlRo", shift: true }); assert.deepEqual(keyOf("'", "jis"), { code: "Digit7", shift: true }); assert.deepEqual(keyOf("^", "ansi"), { code: "Digit6", shift: true });
});
test("English drills are plain ASCII, without commas", () => { for (const d of DRILLS) { assert.match(d.text, /^[\x20-\x7e]+$/, d.name); assert.doesNotMatch(d.text, /,/); assert.ok(d.text.split(" ").length >= 24, d.name); } });

test("texts without accents keep their length in words and lose only the accents", async () => {
  assert.equal(plainLetters("El niño pingüino comió canción", "es"), "El niño pinguino comio cancion"); assert.equal(plainLetters("Größe über Straße", "de"), "Groesse ueber Strasse"); assert.equal(plainLetters("Zażółć gęślą jaźń Łódź", "pl"), "Zazolc gesla jazn Lodz"); assert.equal(plainLetters("cœur à l'été", "fr"), "coeur a l'ete");
  for (const locale of ACCENTED) { const pack = ((await import(`../src/data/packs/${locale}.ts`)) as { default: TextPack }).default, plain = plainPack(pack, locale), text = JSON.stringify(plain); assert.equal(plain.words.length, pack.words.length); assert.match(text.replace(/ñ/gi, "n"), /^[\x20-\x7e«»“”„’–…¿¡]*$/, locale); assert.equal(plainPack(pack, locale), plain); }
});
test("the clerk exam uses small letters and no punctuation", async () => {
  const pack = ((await import("../src/data/packs/tr.ts")) as { default: TextPack }).default, bare = barePack(pack, "tr"); assert.doesNotMatch(JSON.stringify(Object.values(bare.passages).flat(2).join(" ")).slice(1, -1), /[^a-zçğıöşüâîû ]/); assert.ok(!Object.values(bare.passages).flat(2).join(" ").includes("  "));
  for (const level of ["easy", "medium", "hard"] as const) assert.deepEqual(bare.passages[level].flat().map((s) => s.split(" ").length), pack.passages[level].flat().filter((s) => !/\d/.test(s)).map((s) => s.split(/\s+/).length));
});
test("the course on the F keyboard: every lesson can be typed, whatever the computer thinks is connected", async () => {
  const pack = ((await import("../src/data/packs/tr.ts")) as { default: TextPack }).default, f = new Print("tr", "f"), q = new Print("tr"), cut = (d: "easy" | "medium" | "hard") => pack.passages[d].flat().map((s) => s.split(/\s+/).map((text) => ({ text })));
  const course = new Course("tr", f, [...pack.words, ...[...cut("medium"), ...cut("hard")].flat().map((w) => w.text)], cut("easy")), first = course.round(0); assert.ok(new Set(first.map((w) => w.text)).size > 12, first.map((w) => w.text).join(" ")); assert.ok(first.every((w, i) => i === 0 || w.text !== first[i - 1].text));
  for (const [n] of course.lessons.entries()) {
    const run = new Run(course.round(n), f); let now = 1, presses = 0;
    while (!run.done) { const stroke = run.keys!; assert.ok(stroke, `lesson ${n + 1}: no key for ${run.next!.char}`); const verdict = run.press({ key: stroke.code === "Space" ? " " : q.face.get(stroke.code) ?? "x", code: stroke.code, shiftKey: stroke.shift }, (now += 150)); assert.ok(verdict === "ok" || verdict === "word" || verdict === "done", `lesson ${n + 1}: ${run.next?.char} answered ${verdict}`); assert.ok(++presses < 1500); }
    assert.equal(run.slips, 0);
  }
});
test("no capitals, no punctuation: words keep their apostrophes and hyphens", async () => {
  const { BARE } = await import("../src/engine/plain.ts"), one = (locale: "en" | "fr" | "es" | "ko", text: string) => barePack({ words: [text], passages: { easy: [[text]], medium: [], hard: [] } }, locale).words[0];
  assert.equal(one("en", "Don't stop! It's a well-known 'trick'."), "don't stop it's a well-known trick"); assert.equal(one("fr", "L'été, peut-être ?"), "l'été peut-être"); assert.equal(one("es", "¿Qué tal? ¡Bien!"), "qué tal bien"); assert.equal(one("ko", "집에 가자. 정말?"), "집에 가자 정말"); assert.equal(one("en", "It takes 10 minutes."), "");
  for (const locale of BARE) { const pack = ((await import(`../src/data/packs/${locale}.ts`)) as { default: TextPack }).default, bare = barePack(pack, locale); for (const level of ["easy", "medium", "hard"] as const) { const all = bare.passages[level].flat(); assert.ok(all.length > 5, `${locale} ${level}`); assert.ok(all.every((s) => s && s === s.trim() && !/[.,!?¿¡:;"«»„“”()]|\s\s/.test(s)), `${locale} ${level}`); } }
});
test("our texts use straight quotes, so curly ones from a phone can be read as the same key", async () => { for (const locale of ["en", "es", "de", "fr", "it", "pt", "pl", "tr", "uk", "id", "ko"]) { const pack = ((await import(`../src/data/packs/${locale}.ts`)) as { default: TextPack }).default; assert.doesNotMatch(JSON.stringify(pack), /[‘’ʼ“”]/, locale); } });
test("the Turkish F keyboard: right letters in the right places, and judged by place", () => {
  const f = new Print("tr", "f"); assert.ok(f.byPlace); assert.ok(!new Print("tr").byPlace);
  for (const [code, char] of [["KeyF", "a"], ["KeyJ", "k"], ["KeyA", "u"], ["KeyS", "i"], ["KeyD", "e"], ["KeyQ", "f"], ["KeyK", "m"], ["KeyL", "l"], ["Semicolon", "y"], ["Quote", "ş"], ["KeyZ", "j"], ["BracketRight", "w"], ["Backslash", "x"], ["KeyO", "h"], ["Comma", "b"], ["Period", "."], ["Slash", ","]]) assert.equal(f.face.get(code), char, code);
  const letters = [..."abcçdefgğhıijklmnoöprsştuüvyz"]; for (const c of letters) { const [stroke] = f.strokes(c); assert.ok(stroke && !stroke.shift, c); assert.ok(f.strokes(c.toLocaleUpperCase("tr"))[0].shift, c.toLocaleUpperCase("tr")); }
});

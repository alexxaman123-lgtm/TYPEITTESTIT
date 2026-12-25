import assert from "node:assert/strict";
import { test } from "node:test";
import { Print } from "../src/chrome/keys.ts";
import { CODE, paint } from "../src/data/code.ts";
import { effort } from "../src/data/layouts.ts";
import type { TextPack } from "../src/data/packs/types.ts";
import { parsePhrase } from "../src/engine/stream.ts";
import { Course, type Word } from "../src/practice/course.ts";
import { Run } from "../src/practice/run.ts";

const LOCALES = ["en", "es", "de", "fr", "it", "pt", "pl", "tr", "uk", "id", "zh", "ja", "ko"] as const;
async function open(locale: (typeof LOCALES)[number]): Promise<Course> {
  const pack = ((await import(`../src/data/packs/${locale}.ts`)) as { default: TextPack }).default, phrase = (p: string): Word => { const t = parsePhrase(p); return { text: t.text, guide: t.reading, kana: true }; };
  const cut = (d: "easy" | "medium" | "hard"): Word[][] => pack.passages[d].flat().map((s) => (locale === "ja" ? s.split(" ").map(phrase) : s.split(/\s+/).map((text) => ({ text }))));
  return new Course(locale, new Print(locale), [...pack.words, ...[...cut("medium"), ...cut("hard")].flat().map((w) => w.text)], cut("easy"));
}
/** The key press that is right at this moment, as a browser would report it. */
const press = (run: Run) => { const next = run.next!, stroke = run.keys, kana = !!run.matcher; return { key: kana ? next.char : stroke && run.print.strokes(next.char).length === 1 && !stroke.alt ? next.char : "Process", code: stroke?.code ?? "", shiftKey: !!stroke?.shift }; };

for (const locale of LOCALES) test(`${locale}: every lesson can be typed to the end, with keys that were taught`, async () => {
  const course = await open(locale), known = new Set<string>(); assert.ok(course.lessons.length >= 12);
  for (const [n, lesson] of course.lessons.entries()) for (const turn of [0, 5]) {
    const words = course.round(n, turn); assert.ok(words.length >= 6, `lesson ${n + 1} has only ${words.length} words`); lesson.codes.forEach((c) => known.add(c));
    const run = new Run(words, course.print); let now = 1, presses = 0;
    while (!run.done) {
      const stroke = run.keys; if (lesson.codes.length && lesson.id !== "kana" && stroke && stroke.code !== "Space") assert.ok(known.has(stroke.code), `lesson ${n + 1} asks for ${stroke.code} before it was taught (${run.next!.char})`);
      const verdict = run.press(press(run), (now += 180)); assert.ok(verdict === "ok" || verdict === "word" || verdict === "done", `lesson ${n + 1}: ${JSON.stringify(run.next)} answered ${verdict}`); assert.ok(++presses < 1200, "never ends");
    }
    assert.equal(run.slips, 0); assert.equal(run.stars, 3); assert.ok(run.speed(now) > 30);
  }
});

test("a wrong key is counted and does not move on", () => {
  const run = new Run([{ text: "as" }, { text: "if" }], new Print("en")); assert.equal(run.press({ key: "x", code: "KeyX", shiftKey: false }, 1), "wrong"); assert.deepEqual(run.next, { char: "a", step: 0 }); assert.equal(run.slips, 1);
  for (const key of "as if") run.press({ key, code: key === " " ? "Space" : `Key${key.toUpperCase()}`, shiftKey: false }, 500); assert.ok(run.done); assert.equal(run.hits, 5); assert.equal(run.stars, 1); assert.ok(run.bad.has("0:0"));
});
test("keys that are none of our business are ignored", () => { const run = new Run([{ text: "a" }], new Print("en")); for (const key of ["Shift", "Tab", "F5", "ArrowDown", "Backspace"]) assert.equal(run.press({ key, code: key, shiftKey: false }, 1), null); assert.equal(run.slips, 0); });
test("capitals need Shift", () => { const run = new Run([{ text: "Go" }], new Print("en")); assert.equal(run.press({ key: "g", code: "KeyG", shiftKey: false }, 1), "wrong"); assert.equal(run.press({ key: "G", code: "KeyG", shiftKey: true }, 2), "ok"); });
test("accents: the accent key first, then the letter, or both at once", () => {
  const once = new Run([{ text: "té" }], new Print("es")); once.press({ key: "t", code: "KeyT", shiftKey: false }, 1); assert.equal(once.press({ key: "é", code: "KeyE", shiftKey: false }, 2), "done");
  const two = new Run([{ text: "té" }], new Print("es")); two.press({ key: "t", code: "KeyT", shiftKey: false }, 1); assert.equal(two.press({ key: "Dead", code: "Quote", shiftKey: false }, 2), "ok"); assert.equal(two.press({ key: "é", code: "KeyE", shiftKey: false }, 3), "done");
});
test("Korean works with the input method on and off", () => { for (const keys of [["ㅎ", "ㅏ", "ㄴ"], ["g", "k", "s"], ["Process", "Process", "Process"]]) { const run = new Run([{ text: "한" }], new Print("ko")); const codes = ["KeyG", "KeyK", "KeyS"]; const last = keys.map((key, i) => run.press({ key, code: codes[i], shiftKey: false }, i + 1)).pop(); assert.equal(last, "done", keys.join("")); } });
test("the layout on the keyboard wins: on QWERTZ the z is where English has y", () => { const print = new Print("en"); print.learn("KeyY", "z"); print.learn("KeyZ", "y"); const run = new Run([{ text: "zoo" }], print); assert.equal(run.keys!.code, "KeyY"); assert.equal(run.press({ key: "z", code: "KeyY", shiftKey: false }, 1), "ok"); });

test("Dvorak and Colemak shorten the way", () => { const text = "the quick brown fox jumps over the lazy dog and then it rests near the old stone house", [q, d, c] = (["QWERTY", "Dvorak", "Colemak"] as const).map((l) => effort(text, l)); assert.equal(q.letters, [...text].filter((x) => x !== " ").length); assert.ok(d.travel < q.travel * 0.7 && c.travel < q.travel * 0.7); assert.ok(c.home > 55 && q.home < 45); assert.ok(Math.abs(q.home + q.upper + q.lower - 100) < 1e-9); });
test("code snippets are clean and coloured to their full length", () => { for (const [language, list] of Object.entries(CODE)) for (const code of list) { assert.ok(!/\t|\r| \n|\s$/.test(code), `${language}: stray white space`); assert.ok(/^[\n\x20-\x7e]+$/.test(code), `${language}: a character no keyboard has`); assert.equal(paint(code, language as keyof typeof CODE).length, code.length); } });

import { test } from "node:test";
import assert from "node:assert/strict";
import { Session, type InputMode } from "../src/engine/session.ts";
import { LoopStream, parsePhrase, splitClauses, TextStream } from "../src/engine/stream.ts";
import { koreanStrokes } from "../src/engine/scoring.ts";

function run(text: string, mode: InputMode = "spaced", seconds = 60, extra = {}) {
  let now = 0;
  const words = text.split(" "), stream = { take: (n: number) => words.splice(0, n).map((w) => (mode === "romaji" || mode === "kana" ? parsePhrase(w) : { text: w })) };
  const s = new Session({ mode, seconds, more: (n) => stream.take(n), clock: () => now, ...extra });
  return { s, wait: (ms: number) => { for (let left = ms; left > 0; left -= 16) { now += Math.min(16, left); s.tick(); } }, at: () => now };
}
const typeWord = (s: Session, word: string) => { for (let i = 1; i <= word.length; i++) s.setValue(word.slice(0, i)); };

test("a one-minute run with four mistakes left in: raw 59.8, net 55", () => {
  // 299 key presses in a minute, 4 of them wrong and left in place, each in a different word.
  const words = Array.from({ length: 60 }, (_, i) => (i % 2 ? "abcde" : "abc")), { s, wait } = run(words.join(" "));
  let keys = 0, wrong = 0;
  outer: for (const [w, word] of words.entries()) {
    let typed = "";
    for (const c of word) { if (keys === 299) break outer; const bad = [5, 15, 25, 35].includes(w) && typed.length === 2; typed += bad ? "#" : c; if (bad) wrong++; s.setValue(typed); keys++; wait(190); }
    if (keys === 299) break; s.space(); keys++; wait(190);
  }
  wait(60000);
  const r = s.score(); assert.equal(wrong, 4); assert.equal(s.status, "done"); assert.ok(r.complete);
  // Four 5-letter words and their spaces earn nothing: (299 - 4 * 6) / 5.
  assert.equal(r.wpm, 55); assert.equal(r.raw, 59.8); assert.equal(r.samples.length, 60);
});

test("a mistake that is fixed costs accuracy but not WPM", () => {
  const { s, wait } = run("hello world again");
  s.setValue("h"); s.setValue("hx"); s.setValue("h"); typeWord(s, "hello"); s.space(); wait(12000); s.stop();
  const r = s.score(); assert.equal(r.chars.incorrect, 0); assert.equal(r.wrongKeys, 1); assert.ok(r.accuracy < 90); assert.equal(r.wpm, 6); assert.equal(r.complete, false);
});

test("space on an unfinished word is a mistake; space before typing does nothing", () => {
  const { s } = run("alpha beta"); assert.equal(s.space(), null); s.setValue("al"); assert.equal(s.space(), false); assert.equal(s.index, 1); assert.equal(s.counts().missed, 3);
});

test("you can go back to fix a wrong word, not a right one", () => {
  const { s } = run("one two three"); typeWord(s, "one"); s.space(); assert.equal(s.back(), false);
  s.setValue("twp"); s.space(); assert.equal(s.back(), true); assert.equal(s.value, "twp"); s.setValue("tw"); s.setValue("two"); assert.equal(s.space(), true);
});

test("raw speed is recorded second by second, and a pause shows up", () => {
  const { s, wait } = run("aaaaaaaaaa bbbbbbbbbb cccccccccc", "spaced", 15);
  for (let i = 1; i <= 10; i++) { s.setValue("a".repeat(i)); wait(100); } wait(3000);
  assert.ok(s.samples[0].raw >= 100, String(s.samples[0].raw)); assert.equal(s.samples[2].raw, 0);
});

test("romaji: Japanese is typed key by key", () => {
  const { s, wait } = run("{山|やま}の {上|うえ}に", "romaji");
  for (const k of "yama") assert.equal(s.key(k), "ok"); assert.equal(s.key("x"), "wrong"); s.key("n"); assert.equal(s.key("o"), "word");
  assert.equal(s.index, 1); for (const k of "ueni") s.key(k); wait(6000); s.stop();
  const r = s.score(); assert.equal(r.chars.correct, 10); assert.equal(r.wrongKeys, 1); assert.equal(r.kpm, 100); assert.equal(r.wpm, 20); assert.deepEqual(r.missed, [["n", 1]]);
});

test("kana on a phone advances by itself", () => {
  const { s } = run("{山|やま}の {川|かわ}", "kana"); s.setValue("や"); s.setValue("やま"); assert.equal(s.setValue("やまの"), "word"); assert.equal(s.index, 1); assert.equal(s.wrongKeys, 0);
});

test("text still being composed is not judged until it settles", () => {
  const { s } = run("한국 사람", "spaced", 60, { weigh: koreanStrokes });
  s.setValue("ㅎ", true); s.setValue("하", true); s.setValue("한", true); assert.equal(s.wrongKeys, 0);
  s.setValue("한구", true); assert.equal(s.correctKeys, 3); s.setValue("한국", true); s.setValue("한국"); assert.equal(s.correctKeys, 6); assert.equal(s.wrongKeys, 0); assert.equal(s.space(), true);
});

test("Chinese typed through pinyin: the Latin letters on the way are not mistakes", () => {
  const { s } = run("你好， 世界。", "joined"); for (const t of ["n", "ni", "nih", "niha", "nihao"]) s.setValue(t, true);
  assert.equal(s.wrongKeys, 0); assert.equal(s.status, "running"); s.setValue("你好"); assert.equal(s.correctKeys, 2); assert.equal(s.setValue("你好，"), "word"); assert.equal(s.wrongKeys, 0);
});

test("Chinese is committed clause by clause, without spaces", () => {
  assert.deepEqual(splitClauses("今天天气很好，天空很蓝。"), ["今天天气很好，", "天空很蓝。"]);
  const { s } = run("你好， 世界。", "joined"); s.setValue("你好"); assert.equal(s.setValue("你好，"), "word"); assert.equal(s.index, 1); assert.equal(s.counts().scoringSpaces, 0);
});

test("text never runs out and never repeats a passage back to back", () => {
  const pack = { passages: { easy: [["One two.", "Three four.", "Five six.", "Seven eight."], ["Nine ten."]], medium: [], hard: [] }, words: ["a", "b", "c"] };
  const t = new TextStream(pack, { difficulty: "easy", kind: "text", script: "spaced" }); assert.equal(t.take(200).length, 200);
  assert.equal(new TextStream(pack, { difficulty: "easy", kind: "words", script: "spaced" }).take(50).length, 50);
  assert.deepEqual(new LoopStream("my  own\ntext").take(4).map((w) => w.text), ["my", "own", "text", "my"]);
});

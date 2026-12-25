import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { sounds } from "../../audio/engine";
import type { Board } from "../../chrome/board";
import { Print, type Variant } from "../../chrome/keys";
import type { PracticeUi } from "../../i18n/pages/practice";
import type { Locale } from "../../lib/i18n";
import type { Course, Lesson, Word } from "../../practice/course";
import { openCourse, realPrint } from "../../practice/load";
import { latin, romajiOf, Run } from "../../practice/run";
import { reducedMotion } from "../../scene/ticker";
import Climb from "./Climb";
import KeyMap from "./KeyMap";

interface Props { locale: Locale; t: PracticeUi; lessons: Lesson[]; /** The first round, so there is something to read before any script has run. */ first: Word[]; test: { href: string; label: string }; /** Learn another keyboard than the usual one. */ variant?: Variant }

const STORE = "goattype:course:v1";
const read = (locale: string): number[] => { try { const all = JSON.parse(localStorage.getItem(STORE) ?? "{}") as Record<string, unknown>, mine = all[locale]; return Array.isArray(mine) ? mine.map((n) => (typeof n === "number" ? Math.max(0, Math.min(3, n)) : 0)) : []; } catch { return []; } };
const write = (locale: string, stars: number[]) => { try { const all = JSON.parse(localStorage.getItem(STORE) ?? "{}") as Record<string, unknown>; localStorage.setItem(STORE, JSON.stringify({ ...all, [locale]: stars })); } catch { /* storage blocked */ } };
const show = (char: string, locale: Locale) => (char === " " ? "␣" : char === "ß" ? char : char.toLocaleUpperCase(locale === "tr" ? "tr" : undefined));

/** One word of the line: what is typed, and above it the characters it stands for. */
function Line({ word, at, run, index }: { word: Word; at: number; run: Run; index: number }) {
  const now = index === at, past = index < at, bad = (i: number) => run.bad.has(`${index}:${i}`);
  if (word.kana) { const typed = now ? run.matcher?.typed ?? "" : "", rest = now ? run.matcher?.rest ?? "" : romajiOf(word); return <span className={`pw is-kana${now ? " now" : past ? " past" : ""}`}><b>{word.text}</b><span>{[...typed].map((c, i) => <i key={i} className={bad(i) ? "ok bad" : "ok"}>{c}</i>)}{[...rest].map((c, i) => <i key={typed.length + i} className={past ? "ok" : now && !i ? "next" : ""}>{c}</i>)}</span></span>; }
  const chars = [...Run.typed(word)], pos = now ? run.char : past ? 99 : -1, half = now && run.step > 0;
  return <span className={`pw${word.guide ? " is-kana" : ""}${now ? " now" : past ? " past" : ""}`}>{word.guide && <b>{word.text}</b>}<span>{chars.map((c, i) => <i key={i} className={`${i < pos ? "ok" : i === pos ? `next${half ? " half" : ""}` : ""}${bad(i) ? " bad" : ""}`}>{c}</i>)}<i className={`gap${now && pos >= chars.length ? " next" : ""}${bad(chars.length) ? " bad" : ""}`}>{" "}</i></span></span>;
}

interface View { run: Run; n: number; done: boolean; /** When the last key was pressed. */ at: number }

export default function Practice({ locale, t, lessons: known, first, test, variant }: Props) {
  const [view, setView] = useState<View>(() => ({ run: new Run(first, new Print(locale, variant)), n: 0, done: false, at: 0 })), [course, setCourse] = useState<Course | null>(null), [stars, setStars] = useState<number[]>([]), [flat, setFlat] = useState(false), [touch, setTouch] = useState(false);
  const live = useRef(view), book = useRef<Course | null>(null), stage = useRef<HTMLDivElement>(null), canvas = useRef<HTMLCanvasElement>(null), board = useRef<Board | null>(null), turn = useRef(0), rest = useRef(0), lessons = course?.lessons ?? known, slot = variant ? `${locale}-${variant}` : locale;
  const names = useMemo(() => lessons.map((l, i) => `${t.lesson.replace("{n}", String(i + 1))}: ${l.id === "accents" || l.id === "sentences" || l.id === "numbers" ? t.names[l.id] : l.letters.map((c) => show(c, locale)).join(" ")}`), [lessons, t, locale]);

  /** Shows a new state and points the hands at the next key. */
  const put = useCallback((patch: Partial<View>) => { live.current = { ...live.current, ...patch }; setView(live.current); const next = live.current.done ? null : live.current.run.next; board.current?.expect(next?.char ?? null, next?.step); }, []);
  const quiet = useCallback(() => { window.clearTimeout(rest.current); document.documentElement.removeAttribute("data-run"); }, []);
  const open = useCallback((n: number) => { const c = book.current; quiet(); if (!c) return; turn.current += 1 + Math.floor(Math.random() * 40); put({ run: new Run(c.round(n, turn.current), c.print), n, done: false, at: 0 }); }, [put, quiet]);
  const pick = useCallback((n: number) => { open(n); sounds.unlock(); const top = stage.current!.getBoundingClientRect().top; if (Math.abs(top - 84) > 60) window.scrollTo({ top: window.scrollY + top - 84, behavior: reducedMotion() ? "instant" : "smooth" }); }, [open]);

  useEffect(() => {
    let gone = false; const mine = read(slot), solid = window.matchMedia("(any-pointer: fine)").matches && window.innerWidth >= 760;
    setStars(mine); setTouch(window.matchMedia("(pointer: coarse)").matches && !window.matchMedia("(any-pointer: fine)").matches); setFlat(!solid);
    void (variant ? Promise.resolve(new Print(locale, variant)) : realPrint(locale)).then((real) => openCourse(locale, real)).then((c) => {
      if (gone) return; book.current = c; setCourse(c); const { run } = live.current; if (run.hits || run.slips) return;
      // Carry on where you left off, unless someone is already typing.
      const next = Math.min(c.lessons.length - 1, mine.reduce((a, s, i) => (s ? i + 1 : a), 0)); if (next) open(next); else put({ run: new Run(c.round(0), c.print) });
    }).catch(() => undefined);
    if (solid) void import("../../chrome/board").then(({ Board }) => Board.create(canvas.current!, { hands: true, locale, print: variant ? new Print(locale, variant) : undefined })).then((b) => { if (gone) { b?.destroy(); return; } if (!b) { setFlat(true); return; } board.current = b; put({}); }).catch(() => setFlat(true));
    return () => { gone = true; quiet(); board.current?.destroy(); board.current = null; };
  }, [locale, slot, variant, open, put, quiet]);

  useEffect(() => {
    const finish = () => {
      const { run, n } = live.current, got = run.stars; quiet(); put({ done: true }); sounds.finish(got - 1);
      setStars((old) => { const next = Array.from({ length: Math.max(old.length, n + 1) }, (_, i) => old[i] ?? 0); next[n] = Math.max(next[n], got); write(slot, next); return next; });
    };
    const onDown = (e: KeyboardEvent) => {
      const graph = e.getModifierState("AltGraph") || (e.altKey && !e.ctrlKey && e.key.length === 1 && e.key.charCodeAt(0) > 126), el = document.activeElement as HTMLElement | null;
      if (e.defaultPrevented || e.metaKey || ((e.ctrlKey || e.altKey) && !graph) || el?.matches("input,textarea,select,[contenteditable],[data-keys]") || document.querySelector("[data-modal], .top [aria-expanded='true']")) return;
      const box = stage.current!.getBoundingClientRect(); if (box.bottom < 160 || box.top > window.innerHeight - 200) return;
      if (el?.matches("button,a,summary") && (e.key === " " || e.key === "Enter")) return;
      const { run, n, done } = live.current; if (done) { if (e.key === "Enter") { e.preventDefault(); if (n < (book.current?.lessons.length ?? 1) - 1) open(n + 1); } else if (e.key === " ") e.preventDefault(); return; }
      if (e.key === "Escape" && run.running) { e.preventDefault(); open(n); return; }
      if (e.repeat) { if (e.key.length === 1) e.preventDefault(); return; }
      board.current?.press(e.code); const now = performance.now(), wanted = run.next?.char ?? "", verdict = run.press(e, now); if (!verdict) return; e.preventDefault(); sounds.unlock();
      if (verdict === "wrong") { board.current?.flaw(e.code); sounds.error(); } else sounds.key(wanted === " " ? " " : latin(e) || "a");
      if (verdict === "done") { finish(); return; }
      // The menu steps aside while you type, and comes back when you pause.
      document.documentElement.setAttribute("data-run", ""); window.clearTimeout(rest.current); rest.current = window.setTimeout(quiet, 3500); if (box.top < 20 || box.bottom > window.innerHeight + 60) window.scrollTo({ top: window.scrollY + box.top - 40, behavior: "instant" });
      put({ at: now });
    };
    const onUp = (e: KeyboardEvent) => board.current?.release(e.code), onBlur = () => board.current?.releaseAll();
    window.addEventListener("keydown", onDown); window.addEventListener("keyup", onUp); window.addEventListener("blur", onBlur);
    return () => { window.removeEventListener("keydown", onDown); window.removeEventListener("keyup", onUp); window.removeEventListener("blur", onBlur); };
  }, [slot, open, put, quiet]);

  const { run: r, n, done } = view, lesson = lessons[n], keys = r.keys, next = r.next, climbed = stars.filter(Boolean).length, home = (code: string) => show(r.print.face.get(code) ?? "", locale);
  return (
    <div className="practice" ref={stage}>
      <Climb names={names} current={n} stars={stars} label={t.lesson.replace("{n}", "").trim()} onPick={pick} />
      <div className="practice-head">
        <h2 className="display">{t.lesson.replace("{n}", String(n + 1))}</h2>
        {lesson.letters.length ? <p className="practice-new"><span className="soft">{t.newKeys}</span>{lesson.letters.map((c) => <kbd key={c} className="cap">{show(c, locale)}</kbd>)}</p> : <p className="practice-new"><strong>{t.names[lesson.id as keyof PracticeUi["names"]]}</strong></p>}
        <dl aria-live="off"><div><dt>{t.accuracy}</dt><dd>{Math.round(r.accuracy)}%</dd></div><div><dt>WPM</dt><dd>{Math.round(r.speed(view.at))}</dd></div><div><dt>{t.mistakes}</dt><dd>{r.slips}</dd></div></dl>
      </div>
      {touch && <p className="practice-note">{t.needKeys} <a className="link" href={test.href}>{test.label}</a></p>}
      {done ? (
        <div className="practice-end" role="status">
          <p className="practice-stars" aria-hidden="true">{[1, 2, 3].map((s) => <i key={s} className={r.stars >= s ? "on" : ""} style={{ "--i": s } as Record<string, number>} />)}</p>
          <p className="practice-verdict">{n === lessons.length - 1 ? t.summit : t.verdict[r.stars - 1]}</p>
          {r.missed.size > 0 && <p className="practice-new"><span className="soft">{t.repeat}</span>{[...r.missed].sort((a, b) => b[1] - a[1]).slice(0, 6).map(([c, times]) => <kbd key={c} className="cap">{show(c, locale)}<sup>{times}</sup></kbd>)}</p>}
          <div className="actions">{n < lessons.length - 1 ? <button type="button" className="key key-main" onClick={() => open(n + 1)}>{t.next} ↵</button> : <a className="key key-main" href={test.href}>{test.label}</a>}<button type="button" className="key" onClick={() => open(n)}>{t.again}</button></div>
        </div>
      ) : <div className={`practice-line${r.words.some((w) => w.kana || w.guide) ? " is-tall" : ""}`} onPointerDown={() => sounds.unlock()}>{r.words.map((w, i) => <Line key={i} word={w} index={i} at={r.word} run={r} />)}</div>}
      <p className="practice-finger" aria-live="off">{done || !next ? t.progress.replace("{a}", String(climbed)).replace("{n}", String(lessons.length)) : !r.hits && !r.slips && n === 0 ? t.start.replace(/\{f\}/g, home("KeyF")).replace(/\{j\}/g, home("KeyJ")) : <>{keys?.shift && <><kbd className="cap">⇧</kbd>+</>}<kbd className="cap">{show(next.char, locale)}</kbd>{r.fingers.map((f) => t.fingers[f]).join(" + ")}</>}</p>
      <div className={`practice-board${flat ? " is-flat" : ""}`}>{flat ? <KeyMap print={r.print} next={done ? null : keys?.code} shift={!done && keys?.shift} known={course?.reach(n)} /> : <canvas ref={canvas} aria-hidden="true" />}</div>
    </div>
  );
}

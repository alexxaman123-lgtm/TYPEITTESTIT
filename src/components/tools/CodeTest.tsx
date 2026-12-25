import { useCallback, useEffect, useRef, useState } from "react";
import { sounds } from "../../audio/engine";
import { CODE, paint, type CodeLanguage } from "../../data/code";
import type { CodeUi } from "../../i18n/pages/code";

const LANGUAGES = Object.keys(CODE) as CodeLanguage[], STORE = "goattype:code:v1";
/** Everything that has to be typed: indentation and empty lines come by themselves, as in an editor. */
export function stops(code: string): number[] { const out: number[] = []; for (let i = 0; i < code.length; i++) { const line = code.lastIndexOf("\n", i - 1) + 1; if (code[i] === " " && !code.slice(line, i).trim()) continue; if (code[i] === "\n" && !code.slice(line, i).trim()) continue; out.push(i); } return out; }
/** What a snippet looks like never changes, so it is worked out once. */
const plans = new Map<string, { path: number[]; kinds: string[]; lines: string[]; offsets: number[] }>();
function planOf(code: string, language: CodeLanguage) { let plan = plans.get(code); if (!plan) { const lines = code.split("\n"); plan = { path: stops(code), kinds: paint(code, language), lines, offsets: lines.map((_, i) => lines.slice(0, i).reduce((sum, l) => sum + l.length + 1, 0)) }; plans.set(code, plan); } return plan; }
const name = (c: string) => (c === "\n" ? "Enter" : c === " " ? "Space" : c);

interface Attempt { from: number; to: number; wrong: number; missed: Map<string, number>; bad: Set<number> }
interface Play { language: CodeLanguage; index: number; at: number; now: number; run: Attempt }
const fresh = (): Attempt => ({ from: 0, to: 0, wrong: 0, missed: new Map(), bad: new Set() }), textOf = (p: Play) => CODE[p.language][p.index % CODE[p.language].length];

/** Typing real code: brackets, quotes and all. A wrong key waits for the right one. */
export default function CodeTest({ t }: { t: CodeUi }) {
  const [play, setPlay] = useState<Play>(() => ({ language: "JavaScript", index: 0, at: 0, now: 0, run: fresh() })), [focused, setFocused] = useState(false), [best, setBest] = useState<Record<string, number>>({}), live = useRef(play), box = useRef<HTMLDivElement>(null), input = useRef<HTMLTextAreaElement>(null);
  const { language, index, at, run } = play, code = textOf(play), { path, kinds, lines, offsets } = planOf(code, language), done = at >= path.length;
  const put = useCallback((patch: Partial<Play>) => { live.current = { ...live.current, ...patch }; setPlay(live.current); }, []);
  const open = useCallback((to: CodeLanguage, n: number) => { document.documentElement.removeAttribute("data-run"); put({ language: to, index: n, at: 0, now: 0, run: fresh() }); }, [put]);

  const feed = useCallback((c: string) => {
    const p = live.current, text = textOf(p), line = planOf(text, p.language).path, { run: r, at: pos } = p, now = performance.now(); if (pos >= line.length) return; const goal = text[line[pos]]; r.from ||= now;
    if (c !== goal) { r.wrong++; r.bad.add(line[pos]); r.missed.set(goal, (r.missed.get(goal) ?? 0) + 1); sounds.error(); put({ now }); return; }
    sounds.key(c === "\n" ? " " : c); document.documentElement.setAttribute("data-run", ""); if (pos + 1 < line.length) { put({ at: pos + 1, now }); return; }
    r.to = now; put({ at: pos + 1, now }); document.documentElement.removeAttribute("data-run"); sounds.finish(r.wrong / line.length < 0.03 ? 2 : 1);
    const wpm = Math.round(line.length / 5 / ((now - r.from) / 60000)); setBest((old) => { const next = { ...old, [p.language]: Math.max(old[p.language] ?? 0, wpm) }; try { localStorage.setItem(STORE, JSON.stringify(next)); } catch { /* storage blocked */ } return next; });
  }, [put]);

  useEffect(() => { try { setBest(JSON.parse(localStorage.getItem(STORE) ?? "{}") as Record<string, number>); } catch { /* storage blocked */ } return () => document.documentElement.removeAttribute("data-run"); }, []);
  useEffect(() => {
    // Start typing anywhere on the page and the code takes over.
    const onKey = (e: KeyboardEvent) => {
      const el = document.activeElement as HTMLElement | null, r = box.current!.getBoundingClientRect(), p = live.current; if ((e.ctrlKey && !e.altKey) || e.metaKey || r.bottom < 160 || r.top > window.innerHeight - 160 || document.querySelector("[data-modal]")) return;
      if (p.at >= planOf(textOf(p), p.language).path.length && e.key === "Enter" && !el?.matches("button,a,summary")) { e.preventDefault(); open(p.language, p.index + 1); return; }
      if (e.key === "Escape" && el === input.current) { open(p.language, p.index); return; }
      if (el !== input.current && !el?.matches("input,textarea,select,button,a,summary,[data-keys]") && (e.key.length === 1 || e.key === "Dead")) input.current?.focus({ preventScroll: true });
    };
    window.addEventListener("keydown", onKey); return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const take = (el: HTMLTextAreaElement) => { const text = el.value; el.value = ""; for (const c of text.replace(/\r\n?/g, "\n").replace(/[“”]/g, "\"").replace(/[‘’]/g, "'")) feed(c); };
  const spot = done ? -1 : path[at], minutes = run.from ? ((run.to || play.now) - run.from) / 60000 : 0, r = { wpm: minutes > 0.02 ? at / 5 / minutes : 0, accuracy: at + run.wrong ? (100 * at) / (at + run.wrong) : 100, seconds: minutes * 60 }, upTo = done ? code.length : spot;
  return (
    <div className="code-test wide" ref={box}>
      <div className="kb-bar"><div className="seg" role="radiogroup" aria-label={t.choose}>{LANGUAGES.map((l) => <button key={l} type="button" role="radio" aria-checked={l === language} onClick={(e) => { e.currentTarget.blur(); open(l, 0); }}>{l}</button>)}</div>
        <dl className="kb-stats" style={{ margin: 0 }}><div><dt>WPM</dt><dd>{Math.round(r.wpm)}</dd></div><div><dt>{t.accuracy}</dt><dd>{Math.round(r.accuracy)}%</dd></div><div><dt>{t.best.replace("{l}", language)}</dt><dd>{best[language] ?? "–"}</dd></div></dl></div>
      <div className={`code-view${focused ? " is-focused" : ""}`} onPointerDown={(e) => { if (e.target !== input.current) { e.preventDefault(); sounds.unlock(); input.current?.focus({ preventScroll: true }); } }}>
        <pre aria-label={language}>{lines.map((line, row) => <code key={row}>{[...line, "\n"].map((c, col) => { const k = offsets[row] + col, last = k >= code.length; return <i key={k} className={`${last ? "" : kinds[k] ? `t-${kinds[k]} ` : ""}${k < upTo ? "ok" : k === spot ? "next" : ""}${run.bad.has(k) ? " bad" : ""}`}>{c === "\n" ? (k === spot ? "↵\n" : "\n") : c}</i>; })}</code>)}</pre>
        <textarea ref={input} className="catcher" defaultValue="" aria-label={t.aria.replace("{l}", language)} autoComplete="off" autoCorrect="off" autoCapitalize="off" spellcheck={false} rows={1} onFocus={() => setFocused(true)} onBlur={() => setFocused(false)} onPaste={(e) => e.preventDefault()}
          onInput={(e) => { if (!(e as unknown as InputEvent).isComposing) take(e.target as HTMLTextAreaElement); }} onCompositionEnd={(e) => take(e.target as HTMLTextAreaElement)} />
      </div>
      {done ? (
        <div className="practice-end" role="status">
          <p className="practice-verdict">{t.verdict.replace("{wpm}", String(Math.round(r.wpm))).replace("{acc}", r.accuracy.toFixed(1)).replace("{s}", String(Math.round(r.seconds)))}</p>
          {run.missed.size > 0 && <p className="practice-new"><span className="soft">{t.repeat}</span>{[...run.missed].sort((a, b) => b[1] - a[1]).slice(0, 8).map(([c, n]) => <kbd key={c} className="cap">{name(c)}<sup>{n}</sup></kbd>)}</p>}
          <div className="actions"><button type="button" className="key key-main" onClick={() => open(language, index + 1)}>{t.next} ↵</button><button type="button" className="key" onClick={() => open(language, index)}>{t.again}</button></div>
        </div>
      ) : <p className="kb-note">{t.note}</p>}
    </div>
  );
}

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { sounds } from "../../audio/engine";
import { CODE, paint, type CodeLanguage } from "../../data/code";
import type { CodeUi } from "../../i18n/pages/code";

const LANGUAGES = Object.keys(CODE) as CodeLanguage[], STORE = "goattype:code:v1";
/** Everything that has to be typed: indentation and empty lines come by themselves, as in an editor. */
export function stops(code: string): number[] { const out: number[] = []; for (let i = 0; i < code.length; i++) { const line = code.lastIndexOf("\n", i - 1) + 1; if (code[i] === " " && !code.slice(line, i).trim()) continue; if (code[i] === "\n" && !code.slice(line, i).trim()) continue; out.push(i); } return out; }
const name = (c: string) => (c === "\n" ? "Enter" : c === " " ? "Space" : c);

/** Typing real code: brackets, quotes and all. A wrong key waits for the right one. */
export default function CodeTest({ t }: { t: CodeUi }) {
  const [language, setLanguage] = useState<CodeLanguage>("JavaScript"), [index, setIndex] = useState(0), [at, setAt] = useState(0), [focused, setFocused] = useState(false), [best, setBest] = useState<Record<string, number>>({}), [, repaint] = useState(0);
  const code = CODE[language][index % CODE[language].length], path = useMemo(() => stops(code), [code]), kinds = useMemo(() => paint(code, language), [code, language]), done = at >= path.length;
  const box = useRef<HTMLDivElement>(null), input = useRef<HTMLTextAreaElement>(null), run = useRef({ from: 0, to: 0, wrong: 0, missed: new Map<string, number>(), bad: new Set<number>() }), live = useRef({ at, path, code, done }); live.current = { at, path, code, done };

  const open = useCallback((to: CodeLanguage, n: number) => { run.current = { from: 0, to: 0, wrong: 0, missed: new Map(), bad: new Set() }; setLanguage(to); setIndex(n); setAt(0); live.current.at = 0; document.documentElement.removeAttribute("data-run"); }, []);
  const result = () => { const r = run.current, minutes = ((r.to || performance.now()) - r.from) / 60000; return { wpm: r.from && minutes > 0.02 ? at / 5 / minutes : 0, accuracy: at + r.wrong ? (100 * at) / (at + r.wrong) : 100, seconds: minutes * 60 }; };

  const feed = useCallback((c: string) => {
    const { at: pos, path: line, code: text } = live.current, r = run.current; if (pos >= line.length) return; const goal = text[line[pos]]; r.from ||= performance.now();
    if (c !== goal) { r.wrong++; r.bad.add(line[pos]); r.missed.set(goal, (r.missed.get(goal) ?? 0) + 1); sounds.error(); repaint((n) => n + 1); return; }
    sounds.key(c === "\n" ? " " : c); live.current.at = pos + 1; setAt(pos + 1); document.documentElement.setAttribute("data-run", "");
    if (pos + 1 < line.length) return; r.to = performance.now(); document.documentElement.removeAttribute("data-run"); sounds.finish(r.wrong / line.length < 0.03 ? 2 : 1);
    const wpm = Math.round(line.length / 5 / ((r.to - r.from) / 60000)); setBest((old) => { const next = { ...old, [language]: Math.max(old[language] ?? 0, wpm) }; try { localStorage.setItem(STORE, JSON.stringify(next)); } catch { /* storage blocked */ } return next; });
  }, [language]);

  useEffect(() => { try { setBest(JSON.parse(localStorage.getItem(STORE) ?? "{}") as Record<string, number>); } catch { /* storage blocked */ } return () => document.documentElement.removeAttribute("data-run"); }, []);
  useEffect(() => {
    // Start typing anywhere on the page and the code takes over.
    const onKey = (e: KeyboardEvent) => {
      const el = document.activeElement as HTMLElement | null, r = box.current!.getBoundingClientRect(); if (e.ctrlKey && !e.altKey || e.metaKey || r.bottom < 160 || r.top > window.innerHeight - 160 || document.querySelector("[data-modal]")) return;
      if (live.current.done && e.key === "Enter" && !el?.matches("button,a,summary")) { e.preventDefault(); open(language, index + 1); return; }
      if (e.key === "Escape" && el === input.current) { open(language, index); return; }
      if (el !== input.current && !el?.matches("input,textarea,select,button,a,summary,[data-keys]") && (e.key.length === 1 || e.key === "Dead")) input.current?.focus({ preventScroll: true });
    };
    window.addEventListener("keydown", onKey); return () => window.removeEventListener("keydown", onKey);
  }, [language, index, open]);

  const take = (el: HTMLTextAreaElement) => { const text = el.value; el.value = ""; for (const c of text.replace(/\r\n?/g, "\n").replace(/[“”]/g, "\"").replace(/[‘’]/g, "'")) feed(c); };
  const spot = done ? -1 : path[at], r = result(), upTo = done ? code.length : spot; let i = 0;
  return (
    <div className="code-test wide" ref={box}>
      <div className="kb-bar"><div className="seg" role="radiogroup" aria-label={t.choose}>{LANGUAGES.map((l) => <button key={l} type="button" role="radio" aria-checked={l === language} onClick={(e) => { e.currentTarget.blur(); open(l, 0); }}>{l}</button>)}</div>
        <dl className="kb-stats" style={{ margin: 0 }}><div><dt>WPM</dt><dd>{Math.round(r.wpm)}</dd></div><div><dt>{t.accuracy}</dt><dd>{Math.round(r.accuracy)}%</dd></div><div><dt>{t.best.replace("{l}", language)}</dt><dd>{best[language] ?? "–"}</dd></div></dl></div>
      <div className={`code-view${focused ? " is-focused" : ""}`} onPointerDown={(e) => { if (e.target !== input.current) { e.preventDefault(); sounds.unlock(); input.current?.focus({ preventScroll: true }); } }}>
        <pre aria-label={language}>{code.split("\n").map((line, row) => <code key={row}>{[...line, "\n"].map((c) => { const k = i++, last = k >= code.length; return <i key={k} className={`${last ? "" : kinds[k] ? `t-${kinds[k]} ` : ""}${k < upTo ? "ok" : k === spot ? "next" : ""}${run.current.bad.has(k) ? " bad" : ""}`}>{c === "\n" ? (k === spot ? "↵\n" : "\n") : c}</i>; })}</code>)}</pre>
        <textarea ref={input} className="catcher" defaultValue="" aria-label={t.aria.replace("{l}", language)} autoComplete="off" autoCorrect="off" autoCapitalize="off" spellcheck={false} rows={1} onFocus={() => setFocused(true)} onBlur={() => setFocused(false)} onPaste={(e) => e.preventDefault()}
          onInput={(e) => { if (!(e as unknown as InputEvent).isComposing) take(e.target as HTMLTextAreaElement); }} onCompositionEnd={(e) => take(e.target as HTMLTextAreaElement)} />
      </div>
      {done ? (
        <div className="practice-end" role="status">
          <p className="practice-verdict">{t.verdict.replace("{wpm}", String(Math.round(r.wpm))).replace("{acc}", r.accuracy.toFixed(1)).replace("{s}", String(Math.round(r.seconds)))}</p>
          {run.current.missed.size > 0 && <p className="practice-new"><span className="soft">{t.repeat}</span>{[...run.current.missed].sort((a, b) => b[1] - a[1]).slice(0, 8).map(([c, n]) => <kbd key={c} className="cap">{name(c)}<sup>{n}</sup></kbd>)}</p>}
          <div className="actions"><button type="button" className="key key-main" onClick={() => open(language, index + 1)}>{t.next} ↵</button><button type="button" className="key" onClick={() => open(language, index)}>{t.again}</button></div>
        </div>
      ) : <p className="kb-note">{t.note}</p>}
    </div>
  );
}

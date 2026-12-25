import { useCallback, useEffect, useRef, useState } from "react";
import { sounds } from "../../audio/engine";
import type { TenKeyUi } from "../../i18n/pages/ten-key";

type Kind = "whole" | "decimal" | "mixed";
interface Entry { goal: string; typed: string }
interface Tally { right: number; wrong: number; entries: number; clean: number; missed: Map<string, number>; pad: number; top: number }

const PAD: Array<[code: string, face: string, area: string, finger: number]> = [
  ["NumLock", "num", "1/1", 1], ["NumpadDivide", "/", "1/2", 2], ["NumpadMultiply", "*", "1/3", 3], ["NumpadSubtract", "−", "1/4", 4],
  ["Numpad7", "7", "2/1", 1], ["Numpad8", "8", "2/2", 2], ["Numpad9", "9", "2/3", 3], ["NumpadAdd", "+", "2/4/4/5", 4],
  ["Numpad4", "4", "3/1", 1], ["Numpad5", "5", "3/2", 2], ["Numpad6", "6", "3/3", 3],
  ["Numpad1", "1", "4/1", 1], ["Numpad2", "2", "4/2", 2], ["Numpad3", "3", "4/3", 3], ["NumpadEnter", "⏎", "4/4/6/5", 4],
  ["Numpad0", "0", "5/1/6/3", 0], ["NumpadDecimal", ".", "5/3", 3],
];
const BEST = "goattype:tenkey:v1", TIMES = [60, 180, 300];
const amount = (kind: Kind): string => {
  const digits = 2 + Math.floor(Math.random() * (kind === "whole" ? 5 : 4)), n = String(Math.floor(10 ** (digits - 1) + Math.random() * 9 * 10 ** (digits - 1)));
  return kind === "decimal" || (kind === "mixed" && Math.random() < 0.55) ? `${n}.${String(Math.floor(Math.random() * 100)).padStart(2, "0")}` : n;
};
const queue = (kind: Kind, n: number) => Array.from({ length: n }, () => amount(kind));
const fresh = (): Tally => ({ right: 0, wrong: 0, entries: 0, clean: 0, missed: new Map(), pad: 0, top: 0 });

/** Compares one entry key by key. Enter counts as a key too, when what stood before it was right. */
export function judge(goal: string, typed: string, tally: Tally): boolean {
  for (let i = 0; i < Math.max(goal.length, typed.length); i++) if (typed[i] === goal[i]) tally.right++; else { tally.wrong++; if (goal[i]) tally.missed.set(goal[i], (tally.missed.get(goal[i]) ?? 0) + 1); }
  tally.entries++; const clean = goal === typed; if (clean) { tally.right++; tally.clean++; } return clean;
}

/** The number pad test: amounts to enter, a paper tape that keeps them, and key presses per hour at the end. */
export default function TenKey({ t }: { t: TenKeyUi }) {
  const [seconds, setSeconds] = useState(60), [kind, setKind] = useState<Kind>("whole"), [next, setNext] = useState<string[]>(["4821", "97", "3506", "718"]), [typed, setTyped] = useState(""), [tape, setTape] = useState<Entry[]>([]), [status, setStatus] = useState<"idle" | "running" | "done">("idle"), [left, setLeft] = useState(60), [down, setDown] = useState(""), [locked, setLocked] = useState(true), [best, setBest] = useState(0), [, paint] = useState(0);
  const box = useRef<HTMLDivElement>(null), roll = useRef<HTMLDivElement>(null), tally = useRef(fresh()), start = useRef(0), live = useRef({ seconds, kind, next, typed, status });
  live.current = { seconds, kind, next, typed, status };

  const reset = useCallback((to: { seconds?: number; kind?: Kind } = {}) => { const s = to.seconds ?? live.current.seconds, k = to.kind ?? live.current.kind; tally.current = fresh(); setSeconds(s); setKind(k); setNext(queue(k, 4)); setTyped(""); setTape([]); setLeft(s); setStatus("idle"); document.documentElement.removeAttribute("data-run"); }, []);
  const rate = (at = performance.now()) => { const hours = Math.min(live.current.seconds * 1000, at - start.current) / 3600000; return start.current && hours > 0 ? Math.round(tally.current.right / hours / 10) * 10 : 0; };
  const finish = useCallback(() => {
    // The entry in progress counts as far as it is right.
    const { next: q, typed: now } = live.current; for (let i = 0; i < now.length; i++) if (now[i] === q[0][i]) tally.current.right++; else tally.current.wrong++;
    const kph = Math.round(tally.current.right / (live.current.seconds / 3600) / 10) * 10; setStatus("done"); document.documentElement.removeAttribute("data-run"); sounds.finish(kph >= 8000 ? 2 : 1);
    setBest((b) => { const top = Math.max(b, kph); try { localStorage.setItem(BEST, String(top)); } catch { /* storage blocked */ } return top; });
  }, []);

  useEffect(() => { reset(); try { setBest(Number(localStorage.getItem(BEST)) || 0); } catch { /* storage blocked */ } return () => document.documentElement.removeAttribute("data-run"); }, [reset]);
  useEffect(() => { if (status !== "running") return; const id = window.setInterval(() => { const rest = live.current.seconds - (performance.now() - start.current) / 1000; if (rest <= 0) finish(); else { setLeft(Math.ceil(rest)); paint((n) => n + 1); } }, 200); return () => window.clearInterval(id); }, [status, finish]);
  useEffect(() => { roll.current?.scrollTo({ top: roll.current.scrollHeight, behavior: "smooth" }); }, [tape.length]);

  useEffect(() => {
    const onDown = (e: KeyboardEvent) => {
      const el = document.activeElement as HTMLElement | null, r = box.current!.getBoundingClientRect(), s = live.current;
      if (e.defaultPrevented || e.ctrlKey || e.metaKey || e.altKey || el?.matches("input,textarea,select,[data-keys]") || document.querySelector("[data-modal]") || r.bottom < 160 || r.top > window.innerHeight - 200) return;
      const pad = e.code.startsWith("Numpad"); setDown(e.code === "Enter" ? "NumpadEnter" : /^Digit\d$/.test(e.code) ? `Numpad${e.code[5]}` : e.code === "Period" ? "NumpadDecimal" : e.code);
      if (pad || e.code === "NumLock") setLocked(e.code === "NumLock" ? e.getModifierState("NumLock") : !(e.key.length > 1 && !/Enter|Decimal|Separator/.test(e.key)));
      if (s.status === "done") { if (e.key === "Enter" && !el?.matches("button,a")) { e.preventDefault(); reset(); } return; }
      if (e.key === "Escape" && s.status === "running") { e.preventDefault(); reset(); return; }
      const digit = /^\d$/.test(e.key) ? e.key : (e.key === "." || e.key === "," || e.code === "NumpadDecimal") && e.key.length === 1 ? "." : "", enter = e.key === "Enter" || (pad && e.key === "+");
      if (!digit && !enter && e.key !== "Backspace") return; if (enter && el?.matches("button,a,summary")) return; e.preventDefault(); if (e.repeat && digit) return; sounds.unlock();
      if (digit) {
        if (s.status === "idle") { start.current = performance.now(); setStatus("running"); document.documentElement.setAttribute("data-run", ""); if (r.top < 0 || r.bottom > window.innerHeight) window.scrollTo({ top: window.scrollY + r.top - 30, behavior: "instant" }); }
        tally.current[pad ? "pad" : "top"]++; if (s.typed.length > 11) return; if (s.next[0][s.typed.length] === digit) sounds.key(digit); else sounds.error(); setTyped(s.typed + digit); live.current.typed = s.typed + digit;
      } else if (e.key === "Backspace") { setTyped(s.typed.slice(0, -1)); live.current.typed = s.typed.slice(0, -1); }
      else if (s.typed) { const clean = judge(s.next[0], s.typed, tally.current); if (clean) sounds.key(" "); else sounds.error(); const goal = s.next[0], rest = [...s.next.slice(1), amount(s.kind)]; setTape((list) => [...list, { goal, typed: s.typed }].slice(-60)); setNext(rest); setTyped(""); live.current.next = rest; live.current.typed = ""; }
    };
    const onUp = () => setDown(""); window.addEventListener("keydown", onDown); window.addEventListener("keyup", onUp); return () => { window.removeEventListener("keydown", onDown); window.removeEventListener("keyup", onUp); };
  }, [reset]);

  const n = tally.current, all = n.right + n.wrong, accuracy = all ? (100 * n.right) / all : 100, done = status === "done", kph = done ? Math.round(n.right / (seconds / 3600) / 10) * 10 : rate(), goal = next[0], want = typed.length < goal.length ? (goal.startsWith(typed) ? goal[typed.length] : "") : "⏎", number = (v: number) => v.toLocaleString(t.format);
  return (
    <div className="tenkey wide" ref={box}>
      <div className="tenkey-bar">
        <div className="seg" role="radiogroup" aria-label={t.time}>{TIMES.map((s) => <button key={s} type="button" role="radio" aria-checked={s === seconds} onClick={(e) => { e.currentTarget.blur(); reset({ seconds: s }); }}>{t.minutes.replace("{n}", String(s / 60))}</button>)}</div>
        <div className="seg" role="radiogroup" aria-label={t.kind}>{(["whole", "decimal", "mixed"] as Kind[]).map((k) => <button key={k} type="button" role="radio" aria-checked={k === kind} onClick={(e) => { e.currentTarget.blur(); reset({ kind: k }); }}>{t.kinds[k]}</button>)}</div>
      </div>
      <div className="tenkey-desk">
        <div className="tape" aria-hidden="true"><div ref={roll}>{tape.map((e, i) => <p key={i} className={e.goal === e.typed ? "" : "off"}>{e.goal === e.typed ? "" : <s>{e.typed}</s>}<span>{e.goal}</span></p>)}{done && <p className="sum"><i>{t.total}</i><span>{number(Math.round(tape.reduce((a, e) => a + Number(e.goal), 0) * 100) / 100)}</span></p>}</div></div>
        <div className="tenkey-main">
          {done ? (
            <div role="status">
              <p className="tenkey-now"><b className="display">{number(kph)}</b> KPH</p>
              <dl className="stats"><div><dt>{t.accuracy}</dt><dd>{accuracy.toFixed(1)}%</dd></div><div><dt>{t.entries}</dt><dd>{n.clean} / {n.entries}</dd></div><div><dt>{t.asWpm}</dt><dd>{Math.round(kph / 300)}</dd></div><div><dt>{t.best}</dt><dd>{number(best)}</dd></div></dl>
              {n.missed.size > 0 && <p className="practice-new"><span className="soft">{t.missed}</span>{[...n.missed].sort((a, b) => b[1] - a[1]).slice(0, 5).map(([c, k]) => <kbd key={c} className="cap">{c}<sup>{k}</sup></kbd>)}</p>}
              {n.top > n.pad && <p className="soft">{t.topRow}</p>}
              <div className="actions"><button type="button" className="key key-main" onClick={() => reset()}>{t.again} ↵</button></div>
            </div>
          ) : (
            <>
              <p className="tenkey-goal" aria-live="off">{[...goal].map((c, i) => <i key={i} className={i < typed.length ? (typed[i] === c ? "ok" : "bad") : i === typed.length ? "next" : ""}>{c}</i>)}{typed.length > goal.length && <i className="bad">{typed.slice(goal.length)}</i>}<i className={`enter${typed.length >= goal.length ? " next" : ""}`}>⏎</i></p>
              <p className="tenkey-queue" aria-hidden="true">{next.slice(1).map((v, i) => <span key={i}>{v}</span>)}</p>
              <dl className="stats"><div><dt>KPH</dt><dd>{status === "running" && n.right > 12 ? number(rate()) : "–"}</dd></div><div><dt>{t.accuracy}</dt><dd>{Math.round(accuracy)}%</dd></div><div><dt>{t.left}</dt><dd>{left}</dd></div></dl>
              <p className="soft">{locked ? (status === "idle" ? t.start : t.stop) : t.numLock}</p>
            </>
          )}
        </div>
        <div className="numpad" aria-hidden="true">{PAD.map(([code, face, area, finger]) => <span key={code} className={`f${finger}${down === code ? " down" : ""}${!done && (face === want || (want === "⏎" && code === "NumpadEnter")) ? " now" : ""}${code === "Numpad5" ? " bump" : ""}`} style={{ gridArea: area }}>{face}</span>)}</div>
      </div>
    </div>
  );
}

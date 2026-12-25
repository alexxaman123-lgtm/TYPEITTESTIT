import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { sounds } from "../../audio/engine";
import { lengthOf, LONG_TEXTS } from "../../data/long-texts";
import { Follower, mistakes, MISSING, RIGHT, WRONG, type Check } from "../../engine/compare";
import { EXAMS } from "./ExamTool";

const TIMES: Array<[minutes: number, label: string]> = [[1, "1分"], [3, "3分"], [5, "5分"], [10, "10分"], [0, "時間制限なし"]];
const STORE = "goattype:long:v1", GRADES = EXAMS[0];
const clock = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;
/** The grade this speed would reach in the ten-minute exam. */
const gradeFor = (perTen: number) => GRADES.steps.filter(([, need]) => perTen >= need).pop()?.[0] ?? null;

/** One paragraph of the original, with a red pen: what is done, what went wrong and what comes next. */
function Paragraph({ text, from, check }: { text: string; from: number; check: Check | null }) {
  const letters = [...text]; if (!check || from >= check.at + 1) return <p>{text}</p>;
  const out: preact.ComponentChild[] = []; let run = "", kind = -1; const close = () => { if (run) out.push(kind === RIGHT ? <i className="ok">{run}</i> : run); run = ""; };
  letters.forEach((c, i) => {
    const at = from + i, mark = check.marks[at], extra = check.extra.get(at); if (extra) { close(); out.push(<b className="more" data-pen={extra} />); }
    if (mark === WRONG || mark === MISSING) { close(); out.push(<b className={mark === WRONG ? "off" : "gone"} data-pen={mark === WRONG ? check.instead.get(at) : "脱"}>{c}</b>); kind = -1; return; }
    if (at === check.at) { close(); out.push(<b className="here">{c}</b>); kind = -1; return; }
    if (mark !== kind) { close(); kind = mark; } run += c;
  });
  close(); return <p>{out}</p>;
}

type Phase = "ready" | "running" | "done";
interface Outcome { seconds: number; net: number; perMinute: number; before: number }

/** Copying a text with kanji conversion, marked the way typing exams do it. */
export default function LongText() {
  const [pick, setPick] = useState(0), [minutes, setMinutes] = useState(3), [phase, setPhase] = useState<Phase>("ready"), [check, setCheck] = useState<Check | null>(null), [left, setLeft] = useState(180), [outcome, setOutcome] = useState<Outcome | null>(null);
  const area = useRef<HTMLTextAreaElement>(null), sheet = useRef<HTMLDivElement>(null), desk = useRef<HTMLDivElement>(null), end = useRef<HTMLDivElement>(null), start = useRef(0), held = useRef<string | null>(null), now = useRef<Phase>("ready");
  // A timed run must never run out of text, so the other texts follow the chosen one.
  const paragraphs = useMemo(() => (minutes ? [...LONG_TEXTS.slice(pick), ...LONG_TEXTS.slice(0, pick)] : [LONG_TEXTS[pick]]).flatMap((t) => t.text), [pick, minutes]);
  const starts = useMemo(() => { let sum = 0; return paragraphs.map((p) => { const at = sum; sum += p.length; return at; }); }, [paragraphs]), follower = useMemo(() => new Follower(paragraphs.join("")), [paragraphs]);

  const go = useCallback((next: Phase) => { now.current = next; setPhase(next); document.documentElement.toggleAttribute("data-run", next === "running"); }, []);
  const reset = useCallback((focus = true) => { if (area.current) area.current.value = ""; held.current = null; start.current = 0; setCheck(null); setOutcome(null); setLeft(minutes * 60); go("ready"); sheet.current?.scrollTo({ top: 0 }); if (focus) area.current?.focus({ preventScroll: true }); }, [go, minutes]);
  useEffect(() => { reset(false); }, [follower, reset]);
  useEffect(() => { if (window.matchMedia("(pointer: fine)").matches && window.scrollY < 40) area.current?.focus({ preventScroll: true }); return () => document.documentElement.removeAttribute("data-run"); }, []);

  /** Only what has been confirmed counts, as in the exam. */
  const written = () => held.current ?? area.current?.value ?? "";
  const finish = useCallback(() => {
    if (now.current !== "running") return; const seconds = minutes ? minutes * 60 : (performance.now() - start.current) / 1000, last = follower.check(written()), net = Math.max(0, last.typed - mistakes(last)), perMinute = net / (seconds / 60);
    let best: Record<string, number> = {}; try { best = JSON.parse(localStorage.getItem(STORE) ?? "{}") as Record<string, number>; } catch { /* storage blocked */ } const before = Number(best[minutes]) || 0;
    if (perMinute > before) try { localStorage.setItem(STORE, JSON.stringify({ ...best, [minutes]: Math.round(perMinute * 10) / 10 })); } catch { /* storage blocked */ }
    setCheck(last); setOutcome({ seconds, net, perMinute, before }); go("done"); area.current?.blur(); sounds.finish(mistakes(last) / Math.max(1, last.typed) < 0.03 ? 2 : 1);
  }, [follower, go, minutes]);

  const begin = () => { if (now.current !== "ready") return; start.current = performance.now(); go("running"); if (window.matchMedia("(pointer: fine)").matches) desk.current?.scrollIntoView({ block: "center", behavior: "smooth" }); };
  const look = () => { if (now.current === "done") return; const text = written(), next = text ? follower.check(text) : null; setCheck(next); if (next && !minutes && next.at >= follower.goal.length && next.marks[next.at - 1] === RIGHT) finish(); };

  useEffect(() => {
    if (phase !== "running") return;
    const tick = window.setInterval(() => { const gone = (performance.now() - start.current) / 1000; if (minutes && gone >= minutes * 60) finish(); else setLeft(minutes ? minutes * 60 - gone : gone); }, 200);
    return () => window.clearInterval(tick);
  }, [phase, minutes, finish]);
  // The line being typed stays in sight.
  const at = check?.at ?? 0; useEffect(() => { const box = sheet.current, here = box?.querySelector<HTMLElement>(".here"); if (box && here && phase === "running") box.scrollTo({ top: Math.max(0, here.offsetTop - box.clientHeight * 0.3), behavior: "smooth" }); }, [at, phase]);
  // Marked: open the sheet at the first mistake and bring the result into view.
  useEffect(() => { if (phase !== "done") return; const box = sheet.current, first = box?.querySelector<HTMLElement>(".off, .gone, .more"); box?.scrollTo({ top: Math.max(0, (first?.offsetTop ?? 0) - 90), behavior: "smooth" }); end.current?.scrollIntoView({ block: "end", behavior: "smooth" }); }, [phase]);

  const text = LONG_TEXTS[pick], wrong = check ? mistakes(check) : 0, net = check ? Math.max(0, check.typed - wrong) : 0, gone = minutes ? minutes * 60 - left : left, ten = outcome ? Math.round(outcome.perMinute * 10) : 0, grade = gradeFor(ten), next = GRADES.steps.find(([, need]) => ten < need);
  return (
    <div className="copy wide no-print" data-phase={phase}>
      <div className="copy-pick" role="radiogroup" aria-label="文章">{LONG_TEXTS.map((t, i) => <button key={t.id} type="button" role="radio" aria-checked={i === pick} onClick={() => setPick(i)}><b>{t.title}</b><small>{t.by ?? t.level}・{lengthOf(t)}字</small></button>)}</div>
      <div className="kb-bar"><div className="seg" role="radiogroup" aria-label="時間">{TIMES.map(([m, label]) => <button key={m} type="button" role="radio" aria-checked={m === minutes} onClick={() => setMinutes(m)}>{label}</button>)}</div>
        <dl className="kb-stats" style={{ margin: 0 }}><div><dt>{minutes ? "残り" : "時間"}</dt><dd>{clock(phase === "ready" ? minutes * 60 : outcome ? (minutes ? 0 : outcome.seconds) : minutes ? Math.ceil(left) : left)}</dd></div><div><dt>純字数</dt><dd>{outcome?.net ?? net}</dd></div><div className={wrong ? "warn" : ""}><dt>ミス</dt><dd>{wrong}</dd></div><div><dt>1分あたり</dt><dd>{outcome ? outcome.perMinute.toFixed(1) : gone > 5 && phase === "running" ? (net / (gone / 60)).toFixed(0) : "–"}</dd></div></dl></div>

      <div ref={desk} className="copy-desk">
        <section aria-label="見本の文章"><h2>見本</h2><div ref={sheet} className="genko" tabIndex={0} onClick={() => area.current?.focus({ preventScroll: true })}>{paragraphs.map((p, i) => <Paragraph key={`${pick}-${i}`} text={p} from={starts[i]} check={check} />)}</div></section>
        <section><h2><label htmlFor="copy-text">ここに入力</label></h2><textarea ref={area} id="copy-text" className="genko" data-keys="" spellcheck={false} autoComplete="off" autoCorrect="off" autoCapitalize="off" readOnly={phase === "done"} placeholder="日本語入力をオンにして、見本のとおりに入力してください。打ちはじめると、時間が動きます。"
          onKeyDown={(e) => { sounds.unlock(); if (!e.repeat && !e.ctrlKey && !e.metaKey && !/^(Shift|Control|Alt|Meta|Tab|Escape|Arrow|F\d)/.test(e.key)) sounds.key(e.key.length === 1 ? e.key : e.code.slice(-1).toLowerCase() || "a"); if (e.key === "Escape" && !e.isComposing && now.current === "running") { e.preventDefault(); finish(); } }}
          onCompositionStart={(e) => { held.current = e.currentTarget.value; begin(); }} onCompositionEnd={() => { held.current = null; look(); }} onInput={(e) => { if (e.currentTarget.value) begin(); if (held.current === null) look(); }} onPaste={(e) => e.preventDefault()} onDrop={(e) => e.preventDefault()} /></section>
      </div>

      {phase === "running" && <div className="actions copy-actions"><button type="button" className="key" onClick={() => reset()}>はじめから</button><button type="button" className="key" onClick={finish}>ここで終わる</button></div>}
      {phase === "ready" && <p className="kb-note">改行と空白、全角と半角のちがいは採点しません。変換を確定した文字だけを数えます。</p>}
      {outcome && check && (
        <div ref={end} className="practice-end copy-end" role="status">
          <p className="practice-verdict">純字数は{outcome.net}字、1分あたり{outcome.perMinute.toFixed(1)}字でした。</p>
          <p className="soft">入力した{check.typed}字のうち、ミスは{wrong}か所{wrong > 0 && `（誤字${check.wrong}・脱字${check.missing}・余字${check.surplus}）`}</p>
          <p className="copy-grade"><span className="soft">この速さが10分間続けば 約{ten.toLocaleString("ja-JP")}字</span><b className="display">{grade ?? "もう少しで6級"}</b><small>{next ? `${next[0]}まで、10分間であと${next[1] - ten}字（${GRADES.name}の基準）` : `いちばん上の段です（${GRADES.name}の基準）`}</small></p>
          {outcome.before > 0 && <p className="soft">{outcome.perMinute > outcome.before ? `自己ベストを更新しました（これまで 1分あたり${outcome.before}字）` : `自己ベスト：1分あたり${outcome.before}字`}</p>}
          <div className="actions"><button type="button" className="key key-main" onClick={() => reset()}>もう一度</button><button type="button" className="key" onClick={() => setPick((pick + 1) % LONG_TEXTS.length)}>次の文章</button></div>
          {wrong > 0 && <p className="soft">見本の赤い文字が、まちがえたところです。小さい字は、実際に入力した文字です。</p>}
        </div>
      )}
      <p className="sr-only" aria-live="polite">{phase === "ready" ? `${text.title}、${lengthOf(text)}字` : ""}</p>
    </div>
  );
}

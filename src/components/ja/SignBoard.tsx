import { useEffect, useRef, useState } from "react";
import { sounds } from "../../audio/engine";
import { FACES, howTo, keyOf, layoutFrom, SIGNS, type Sign, type SignBoard as Layout } from "../../data/signs";
import { keysFor } from "../keyboard/layouts";

/** Only the part of the keyboard with letters and symbols. */
const WIDTH = 15, TOP = 1.5, HEIGHT = 5, KEYS = { jis: keysFor("jis"), ansi: keysFor("ansi") }, ROUNDS = 12;
const partOf = (layout: Layout) => KEYS[layout].filter((k) => k.y >= TOP && k.x < WIDTH);
const NAMES: Record<Layout, string> = { jis: "日本語配列", ansi: "英語配列" };
const shuffled = (): Sign[] => { const list = SIGNS.filter((s) => s.sign !== "¥" && s.sign !== "\\"); for (let i = list.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [list[i], list[j]] = [list[j], list[i]]; } return list.slice(0, ROUNDS); };

interface Quiz { list: Sign[]; at: number; miss: number; from: number; seconds: number }

/** Press a key or pick a symbol: what it is called and how to type it. And a quiz, against the clock. */
export default function SignBoard() {
  const [layout, setLayout] = useState<Layout>("jis"), [sign, setSign] = useState<Sign>(SIGNS[0]), [system, setSystem] = useState<Layout | null>(null), [ime, setIme] = useState(false), [quiz, setQuiz] = useState<Quiz | null>(null), [wrong, setWrong] = useState("");
  const live = useRef({ layout, quiz }), shell = useRef<HTMLDivElement>(null); useEffect(() => { live.current = { layout, quiz }; }, [layout, quiz]);
  const asked = quiz && quiz.at < quiz.list.length ? quiz.list[quiz.at] : null, target = keyOf(sign.sign, layout), done = quiz && !asked;

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const el = document.activeElement as HTMLElement | null, box = shell.current!.getBoundingClientRect(); if (e.ctrlKey || e.metaKey || e.altKey || e.repeat || el?.matches("input,textarea,select") || document.querySelector("[data-modal]") || box.bottom < 120 || box.top > window.innerHeight - 120) return;
      if (/^(Shift|Tab|Enter|Escape|Arrow|F\d|Space|Page|Home|End)/.test(e.code) || e.key === " ") return;
      const { layout: board, quiz: q } = live.current, blind = e.key === "Process" || e.key === "Unidentified"; setIme(blind); const says = layoutFrom(e.code, e.shiftKey, e.key); if (says) setSystem(says);
      // With the input method on, the browser only tells which key it was, not what it writes.
      const char = blind ? FACES[board][e.code]?.[e.shiftKey ? 1 : 0] ?? "" : e.key === "\\" && e.code === "IntlYen" ? "¥" : e.key, hit = SIGNS.find((s) => s.sign === char); if (!hit && !q) return;
      e.preventDefault(); sounds.key(char || "a");
      if (!q || q.at >= q.list.length) { if (hit) setSign(hit); return; }
      const now = performance.now(), from = q.from || now; if (char !== q.list[q.at].sign) { sounds.error(); setWrong(char); setQuiz({ ...q, from, miss: q.miss + 1 }); return; }
      setWrong(""); const at = q.at + 1; setQuiz({ ...q, from, at, seconds: at === q.list.length ? (now - from) / 1000 : 0 }); if (at === q.list.length) sounds.finish(q.miss < 3 ? 2 : 1);
    };
    window.addEventListener("keydown", onKey); return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => { const key = shell.current?.querySelector<HTMLElement>(".kb-key.down:has(.two)"), box = shell.current?.querySelector<HTMLElement>(".kb-scroll"); if (key && box && box.scrollWidth > box.clientWidth + 4) box.scrollTo({ left: key.offsetLeft - box.clientWidth / 2 + key.offsetWidth, behavior: "smooth" }); }, [sign, layout]);

  const lit = asked ? null : target, face = (code: string) => FACES[layout][code];
  return (
    <div ref={shell} className="signs wide no-print">
      <div className="kb-bar"><div className="seg" role="radiogroup" aria-label="お使いのキーボード"><span className="seg-name">お使いのキーボード</span>{(["jis", "ansi"] as Layout[]).map((id) => <button key={id} type="button" role="radio" aria-checked={id === layout} onClick={() => setLayout(id)}>{NAMES[id]}</button>)}</div>
        <button type="button" className={quiz ? "key" : "key key-main"} onClick={(e) => { e.currentTarget.blur(); sounds.unlock(); setWrong(""); setQuiz(quiz ? null : { list: shuffled(), at: 0, miss: 0, from: 0, seconds: 0 }); }}>{quiz ? "一覧にもどる" : `記号の早打ちに挑戦（${ROUNDS}問）`}</button></div>

      <div className="signs-now" aria-live="polite">
        {asked ? <><b className="signs-big is-name">{asked.name}</b><p>{quiz!.at + 1}問目 / {ROUNDS}{quiz!.miss > 0 && <span className="soft"> ミス {quiz!.miss}</span>}<br /><span className="soft">{wrong ? `それは「${wrong}」です。ヒント：${howTo(asked.sign, layout)}` : "この記号のキーを押してください。"}</span></p></>
          : done ? <><b className="signs-big">{quiz.seconds.toFixed(1)}<small>秒</small></b><p>{ROUNDS}問、ミス{quiz.miss}回でした。1問あたり{(quiz.seconds / ROUNDS).toFixed(1)}秒です。<br /><button type="button" className="link" onClick={(e) => { e.currentTarget.blur(); setQuiz({ list: shuffled(), at: 0, miss: 0, from: 0, seconds: 0 }); }}>もう一度</button></p></>
            : <><b className="signs-big">{sign.sign}</b><p><strong>{sign.name}</strong>{sign.also && <span className="soft">（{sign.also}）</span>}<br />{howTo(sign.sign, layout) ? <>打ち方：{howTo(sign.sign, layout).split(" + ").map((k, i) => <span key={k}>{i > 0 && " ＋ "}<kbd className="cap">{k}</kbd></span>)}</> : <>{NAMES[layout]}には、このキーがありません。「えん」と入力して変換します。</>}</p></>}
      </div>

      <div className="kb-scroll"><div className="kb-board signs-board"><div className="kb-keys" style={{ aspectRatio: `${WIDTH} / ${HEIGHT}` }}>
        {partOf(layout).map((k, i) => { const f = face(k.code), on = lit && (k.code === lit.code || (lit.shift && k.code === (/^(Key[Q-T]|Key[A-G]|Digit[1-5])/.test(lit.code) ? "ShiftRight" : "ShiftLeft"))); return <div key={`${k.code}${i}`} className={`kb-key${on ? " down" : f ? "" : " quiet"}`} style={{ left: `${(k.x / WIDTH) * 100}%`, top: `${((k.y - TOP) / HEIGHT) * 100}%`, width: `${(k.w / WIDTH) * 100}%`, height: `${(k.h / HEIGHT) * 100}%`, zIndex: k.label ? 1 : 0 }}><span className={f ? "two" : ""}>{f ? <><b>{asked ? "" : f[1]}</b><b>{asked && !/[0-9]/.test(f[0]) ? "" : f[0]}</b>{k.code === "IntlRo" && <small>ろ</small>}</> : k.label}</span></div>; })}
      </div></div></div>

      {ime && <p className="kb-note">日本語入力がオンになっています。<kbd>半角/全角</kbd>キーでオフにすると、実際に入力される記号を確かめられます。</p>}
      {system && system !== layout && <p className="signs-alert" role="status"><strong>パソコンの設定は{NAMES[system]}です。</strong>お使いのキーボードが{NAMES[layout]}なら、刻印とちがう記号が入力されます。<a href="#zureru">直し方を見る</a></p>}
      {system && system === layout && <p className="kb-note">パソコンの設定も{NAMES[system]}になっています。刻印どおりに入力できます。</p>}

      {!quiz && <div className="signs-pick" role="group" aria-label="記号を選ぶ">{SIGNS.map((s) => <button key={s.sign} type="button" aria-pressed={s === sign} title={s.name} onClick={() => setSign(s)}>{s.sign}</button>)}</div>}
    </div>
  );
}

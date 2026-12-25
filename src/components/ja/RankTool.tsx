import { useEffect, useState } from "react";
import type { TestScore } from "../../engine/session";
import type { RunSetup } from "../../lib/runs";

/**
 * Where do I stand? Distribution of characters entered per minute in the MEXT
 * survey of information literacy, 2024 school year, figure 2-4-2. Bins are five
 * characters wide; the last one is "60 and over".
 */
export const SURVEY = {
  小学5年生: [12.3, 7.2, 11.2, 16.5, 12.5, 10.1, 10.8, 8.0, 4.5, 2.8, 1.4, 1.1, 1.8],
  中学2年生: [3.5, 1.9, 3.6, 9.5, 11.2, 11.3, 16.6, 14.3, 10.2, 6.2, 3.8, 2.7, 5.1],
  高校2年生: [1.8, 1.0, 2.4, 7.0, 10.4, 12.4, 17.5, 16.6, 11.5, 7.9, 3.6, 2.4, 5.7],
} as const;
type Grade = keyof typeof SURVEY;
/** Key presses per finished character in the texts on this site. */
export const STROKES = 2.3;

export function topPercent(grade: Grade, speed: number): number {
  const bins = SURVEY[grade], total = bins.reduce<number>((a, b) => a + b, 0), at = Math.min(12, Math.floor(speed / 5));
  const above = bins.slice(at + 1).reduce<number>((a, b) => a + b, 0), share = at === 12 ? 1 : 1 - (speed - at * 5) / 5;
  return Math.max(0.1, ((above + bins[at] * share) / total) * 100);
}

export default function RankTool() {
  const [grade, setGrade] = useState<Grade>("中学2年生"), [unit, setUnit] = useState<"chars" | "keys">("chars"), [text, setText] = useState("30"), [fresh, setFresh] = useState(false);
  useEffect(() => {
    const onRun = (e: Event) => { const { score, setup } = (e as CustomEvent<{ score: TestScore; setup: RunSetup }>).detail; if (setup.language !== "ja" || !score.kpm) return; setUnit("keys"); setText(String(score.kpm)); setFresh(true); };
    window.addEventListener("goat:run", onRun); return () => window.removeEventListener("goat:run", onRun);
  }, []);
  const value = Math.max(0, Math.min(999, Number(text) || 0)), speed = unit === "chars" ? value : value / STROKES, top = topPercent(grade, speed), here = Math.min(12, Math.floor(speed / 5)), max = Math.max(...SURVEY[grade]);
  return (
    <div className="rank-tool no-print">
      <div>
        <div className="seg" role="radiogroup" aria-label="学年">{(Object.keys(SURVEY) as Grade[]).map((g) => <button key={g} type="button" role="radio" aria-checked={g === grade} onClick={() => setGrade(g)}>{g}</button>)}</div>
        <p style={{ margin: "18px 0 8px" }}><label htmlFor="speed">{fresh ? "いまのテストの結果" : "1分間に打てる量"}</label></p>
        <input id="speed" className="field" type="number" inputMode="numeric" min={0} max={999} value={text} onInput={(e) => { setText((e.target as HTMLInputElement).value); setFresh(false); }} />
        <div className="seg" role="radiogroup" aria-label="単位" style={{ marginTop: 12 }}><button type="button" role="radio" aria-checked={unit === "chars"} onClick={() => setUnit("chars")}>文字（変換後）</button><button type="button" role="radio" aria-checked={unit === "keys"} onClick={() => setUnit("keys")}>打/分（このサイトの結果）</button></div>
        <output htmlFor="speed" aria-live="polite" style={{ marginTop: 22 }}><span className="soft">{grade}の中で</span><br /><span className="display">上位 約{top < 10 ? top.toFixed(1) : Math.round(top)}%</span></output>
        {unit === "keys" && <p className="cite">このサイトの文章では、1文字がおよそ{STROKES}打鍵です（約{speed.toFixed(0)}字に換算）。調査とちがって漢字変換の時間を含まないため、少し高めに出ます。</p>}
      </div>
      <dl className="bars" aria-label={`${grade}の分布`}>{SURVEY[grade].map((share, i) => <div key={i} className={i === here ? "here" : ""}><dt>{i === 12 ? "60字以上" : `${i * 5}〜${i * 5 + 4}字`}</dt><i style={{ width: `${(share / max) * 100}%` }} /><dd style={{ margin: 0 }}>{share.toFixed(1)}%</dd></div>)}</dl>
    </div>
  );
}

import { useState } from "react";

/** Pass marks in characters per ten minutes, read on the organisers' own pages in December 2026. */
export const EXAMS: Array<{ name: string; by: string; steps: Array<[string, number]> }> = [
  { name: "文章入力スピード認定試験（日本語）", by: "日本情報処理検定協会", steps: [["6級", 50], ["5級", 100], ["4級", 250], ["3級", 350], ["準2級", 450], ["2級", 600], ["準1級", 800], ["1級", 1000], ["初段", 1500], ["特段", 2000]] },
  { name: "日本語ワープロ検定試験（速度）", by: "日本情報処理検定協会", steps: [["4級", 200], ["3級", 300], ["準2級", 400], ["2級", 500], ["準1級", 600], ["1級", 700], ["初段", 800]] },
  { name: "ビジネス文書実務検定試験（速度部門）", by: "全国商業高等学校協会", steps: [["3級", 300], ["2級", 450], ["1級", 700]] },
];
const STROKES = 2.3, MAX = 2100;
type Unit = "ten" | "one" | "keys";
const UNITS: Array<[Unit, string, number]> = [["ten", "文字（10分間）", 1], ["one", "文字（1分間）", 10], ["keys", "打/分（このサイトの結果）", 10 / STROKES]];
/** Slow speeds get more room, because that is where the grades are close together. */
const at = (v: number) => Math.sqrt(Math.min(v, MAX) / MAX) * 100;

/** Which grade would this speed reach? */
export default function ExamTool() {
  const [unit, setUnit] = useState<Unit>("ten"), [text, setText] = useState("450"), factor = UNITS.find((u) => u[0] === unit)![2], speed = Math.max(0, Math.min(9999, (Number(text) || 0) * factor));
  const change = (next: Unit) => { const to = UNITS.find((u) => u[0] === next)![2]; setText(String(Math.round((speed / to) * 10) / 10)); setUnit(next); };
  return (
    <div className="exam-tool no-print">
      <div className="exam-ask"><label htmlFor="exam-speed">自分の速さ</label><input id="exam-speed" className="field" type="number" inputMode="decimal" min={0} max={9999} value={text} onInput={(e) => setText((e.target as HTMLInputElement).value)} />
        <div className="seg" role="radiogroup" aria-label="単位">{UNITS.map(([id, name]) => <button key={id} type="button" role="radio" aria-checked={id === unit} onClick={() => change(id)}>{name}</button>)}</div></div>
      <ul className="exam-list">{EXAMS.map((exam) => {
        const got = exam.steps.filter(([, need]) => speed >= need).pop(), next = exam.steps.find(([, need]) => speed < need);
        return (
          <li key={exam.name}>
            <p><strong>{exam.name}</strong><span>{exam.by}</span></p>
            <output htmlFor="exam-speed"><b className="display">{got ? got[0] : "あと少し"}</b>{next ? <small>{next[0]}まで、10分間であと{Math.ceil(next[1] - speed)}文字</small> : <small>いちばん上の段・級です</small>}</output>
            <div className="exam-track" aria-hidden="true"><i style={{ width: `${at(speed)}%` }} />{exam.steps.map(([name, need]) => <span key={name} className={speed >= need ? "on" : ""} style={{ left: `${at(need)}%` }}><em>{name}</em></span>)}</div>
          </li>
        );
      })}</ul>
      {unit === "keys" && <p className="cite">変換後の1文字を約{STROKES}打鍵として計算しました（10分間で約{Math.round(speed)}文字）。漢字変換の時間を含まないため、検定では少し低くなると考えてください。</p>}
    </div>
  );
}

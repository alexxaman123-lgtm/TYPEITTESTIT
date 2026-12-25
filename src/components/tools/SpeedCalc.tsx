import { useState } from "react";
import type { CalcUi } from "../../i18n/pages/calculator";

/** Characters per finished Japanese character: key presses, measured on the texts of this site. */
const STROKES = 2.3;
type Unit = "wpm" | "cpm" | "kph" | "ja";
/** Key presses per minute behind one unit of each. */
const PER: Record<Unit, number> = { wpm: 5, cpm: 1, kph: 1 / 60, ja: STROKES };
const number = (text: string) => { const v = Number(text.replace(",", ".")); return Number.isFinite(v) && v >= 0 ? Math.min(v, 1e6) : 0; };

/** Speed from what you typed, and a converter between the units people measure it in. */
export default function SpeedCalc({ t, japanese = false }: { t: CalcUi; japanese?: boolean }) {
  const [chars, setChars] = useState("1540"), [minutes, setMinutes] = useState("5"), [seconds, setSeconds] = useState("0"), [errors, setErrors] = useState("4"), [words, setWords] = useState(false), [value, setValue] = useState<[Unit, string]>(["wpm", "60"]);
  const keys = number(chars) * (words ? 5 : 1), time = number(minutes) + number(seconds) / 60, wrong = Math.min(number(errors), keys / 5), gross = time ? keys / 5 / time : 0, net = time ? Math.max(0, gross - wrong / time) : 0;
  const speed = number(value[1]) * PER[value[0]], show = (v: number) => (v >= 1000 ? Math.round(v).toLocaleString(t.format) : String(Math.round(v * 10) / 10)), units: Unit[] = japanese ? ["cpm", "wpm", "kph", "ja"] : ["wpm", "cpm", "kph"];
  const field = (label: string, text: string, set: (v: string) => void, max: number, hint?: string) => <label className="calc-field"><span>{label}</span><input className="field" type="number" inputMode="decimal" min={0} max={max} value={text} onInput={(e) => set((e.target as HTMLInputElement).value)} />{hint && <small>{hint}</small>}</label>;
  return (
    <div className="calc no-print">
      <section className="panel" aria-labelledby="calc-a">
        <h2 id="calc-a">{t.calcTitle}</h2>
        <div className="seg" role="radiogroup" aria-label={t.counted}><button type="button" role="radio" aria-checked={!words} onClick={() => setWords(false)}>{t.chars}</button><button type="button" role="radio" aria-checked={words} onClick={() => setWords(true)}>{t.words}</button></div>
        <div className="calc-row">{field(words ? t.words : t.chars, chars, setChars, 999999)}{field(t.minutes, minutes, setMinutes, 999)}{field(t.seconds, seconds, setSeconds, 59)}{field(t.errors, errors, setErrors, 9999)}</div>
        <output aria-live="polite"><p className="calc-main"><b className="display">{Math.round(net)}</b> WPM <small>{t.net}</small></p><dl className="stats"><div><dt>{t.gross}</dt><dd>{show(gross)}</dd></div><div><dt>{t.cpm}</dt><dd>{show(time ? keys / time : 0)}</dd></div><div><dt>KPH</dt><dd>{show(time ? (keys / time) * 60 : 0)}</dd></div><div><dt>{t.accuracy}</dt><dd>{keys ? (100 * Math.max(0, 1 - wrong / keys)).toFixed(1) : "–"}%</dd></div></dl></output>
      </section>
      <section className="panel" aria-labelledby="calc-b">
        <h2 id="calc-b">{t.convertTitle}</h2>
        <div className="calc-units">{units.map((u) => <label key={u} className="calc-field"><span>{t.units[u]}</span><input className="field" type="number" inputMode="decimal" min={0} value={value[0] === u ? value[1] : String(Math.round((speed / PER[u]) * (u === "kph" ? 0.1 : 1)) * (u === "kph" ? 10 : 1))} onInput={(e) => setValue([u, (e.target as HTMLInputElement).value])} /></label>)}</div>
        <p className="cite">{t.note}</p>
      </section>
    </div>
  );
}

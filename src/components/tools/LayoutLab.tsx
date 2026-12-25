import { useState } from "react";
import { effort, LAYOUTS, type LayoutName } from "../../data/layouts";

const NAMES = Object.keys(LAYOUTS) as LayoutName[];
/** Paste a text and see how far your fingers would travel on each layout. */
export default function LayoutLab({ sample }: { sample: string }) {
  const [text, setText] = useState(sample), [pick, setPick] = useState<LayoutName>("QWERTY"), all = NAMES.map((name) => ({ name, ...effort(text, name) })), most = Math.max(...all.map((a) => a.travel), 0.1), now = all.find((a) => a.name === pick)!, top = Math.max(...now.heat.values(), 1);
  return (
    <div className="layouts no-print">
      <label className="calc-field"><span>Your text</span><textarea className="field" rows={4} maxLength={20000} value={text} onInput={(e) => setText((e.target as HTMLTextAreaElement).value)} spellcheck={false} /><small>It stays on this page. Only letters are counted: {now.letters.toLocaleString("en-US")} so far.</small></label>
      <div className="seg" role="radiogroup" aria-label="Keyboard layout">{NAMES.map((n) => <button key={n} type="button" role="radio" aria-checked={n === pick} onClick={() => setPick(n)}>{n}</button>)}</div>
      <div className="heat" role="img" aria-label={`How often each key is pressed on ${pick}`}>{LAYOUTS[pick].map((row, r) => <div key={r} style={{ "--row": r } as Record<string, number>}>{[...row].map((c) => <span key={c} style={{ "--hot": `${Math.round((100 * (now.heat.get(c) ?? 0)) / top)}%` } as Record<string, string>}>{c.toUpperCase()}</span>)}</div>)}</div>
      <div className="scroll-x"><table className="table"><thead><tr><th>Layout</th><th>Finger travel per letter</th><th>On the home row</th><th>Same finger twice</th><th>Left hand</th></tr></thead><tbody>{all.map((a) => <tr key={a.name} className={a.name === pick ? "is-picked" : ""}><td>{a.name}</td><td><i className="bar" style={{ width: `${(a.travel / most) * 74}px` }} />{a.travel.toFixed(1)} mm</td><td>{a.home.toFixed(0)}%</td><td>{a.same.toFixed(1)}%</td><td>{a.left.toFixed(0)}%</td></tr>)}</tbody></table></div>
    </div>
  );
}

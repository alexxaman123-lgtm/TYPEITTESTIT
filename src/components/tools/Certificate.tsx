import { useEffect, useRef, useState } from "react";
import { LOCALE_META } from "../../lib/i18n";
import { drawCertificate } from "../../lib/certificate";
import { localRuns, type LocalRun } from "../../lib/runs";

/** A minute at least, real text, and 95% accuracy: the same rule as on the leaderboard. */
export const worthy = (r: LocalRun) => r.kind === "text" && r.seconds >= 60 && r.accuracy >= 95;
const day = (at: number) => new Intl.DateTimeFormat("en-GB", { dateStyle: "long" }).format(new Date(at)), language = (r: LocalRun) => new Intl.DisplayNames("en", { type: "language" }).of(LOCALE_META[r.language]?.htmlLang ?? "en") ?? "English";
const minutes = (r: LocalRun) => `${r.seconds / 60} minute${r.seconds === 60 ? "" : "s"}`;

/** Puts one of your own results on a sheet you can print or save. Nothing leaves the browser. */
export default function Certificate() {
  const [runs, setRuns] = useState<LocalRun[]>([]), [at, setAt] = useState(0), [name, setName] = useState(""), [fresh, setFresh] = useState<LocalRun | null>(null), sheet = useRef<HTMLCanvasElement>(null), run = runs.find((r) => r.at === at) ?? null;
  useEffect(() => {
    const load = (news: boolean) => { const all = localRuns(), good = all.filter(worthy).sort((a, b) => b.at - a.at).slice(0, 40), last = all[all.length - 1]; setRuns(good); if (news) { setFresh(last && worthy(last) ? last : null); if (last && worthy(last)) setAt(last.at); } else setAt((old) => old || ([...good].sort((a, b) => b.seconds - a.seconds || b.wpm - a.wpm)[0]?.at ?? 0)); };
    load(false); const onRun = () => load(true); window.addEventListener("goat:run", onRun); return () => window.removeEventListener("goat:run", onRun);
  }, []);
  useEffect(() => {
    const paint = () => { if (sheet.current) void drawCertificate(sheet.current, run ? { name, wpm: run.wpm.toFixed(run.wpm >= 100 ? 0 : 1), line: `with ${run.accuracy}% accuracy in a ${run.seconds / 60} minute ${language(run)} test`, date: day(run.at) } : { name, wpm: "62.4", line: "with 97.8% accuracy in a 5 minute English test", date: day(Date.now()) }); };
    const id = window.setTimeout(paint, 60); window.addEventListener("themechange", paint); return () => { window.clearTimeout(id); window.removeEventListener("themechange", paint); };
  }, [run, name]);
  const print = () => { const root = document.documentElement; root.dataset.print = "certificate"; window.addEventListener("afterprint", () => { delete root.dataset.print; }, { once: true }); window.print(); };
  const save = () => sheet.current?.toBlob((blob) => { if (!blob) return; const url = URL.createObjectURL(blob), a = document.createElement("a"); a.href = url; a.download = "typing-certificate.png"; document.body.append(a); a.click(); a.remove(); window.setTimeout(() => URL.revokeObjectURL(url), 2000); }, "image/png");
  return (
    <div className="certificate-tool">
      <div className="certificate-side">
        <h2 className="display">Your certificate</h2>
        {run ? <>
          <label className="calc-field"><span>Your name</span><input className="field" type="text" value={name} maxLength={60} autoComplete="name" onInput={(e) => setName((e.target as HTMLInputElement).value)} /><small>It is only written on the picture. We don't save or send it.</small></label>
          <label className="calc-field"><span>Result</span><select className="field" value={at} onChange={(e) => setAt(Number(e.currentTarget.value))}>{runs.map((r) => <option key={r.at} value={r.at}>{r.wpm} WPM, {r.accuracy}%, {minutes(r)}, {language(r)}, {day(r.at)}</option>)}</select></label>
          <div className="actions"><button type="button" className="key key-main" disabled={!name.trim()} onClick={print}>Print or save as PDF</button><button type="button" className="key" disabled={!name.trim()} onClick={save}>Download picture</button></div>
        </> : <p>This is what it looks like. Finish a test of one minute or longer with at least 95% accuracy, and your own result appears here. <a className="link" href="#tester">Go to the test</a></p>}
      </div>
      <canvas ref={sheet} width={2000} height={1414} role="img" aria-label={run ? `Certificate: ${run.wpm} words per minute` : "Sample certificate"} />
      {fresh && <p className="certificate-news" role="status">{fresh.wpm} WPM with {fresh.accuracy}% accuracy. <a className="key key-main" href="#certificate" onClick={() => setFresh(null)}>Make the certificate</a></p>}
    </div>
  );
}

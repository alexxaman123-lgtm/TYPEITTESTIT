import { useEffect, useMemo, useRef, useState } from "react";
import type { CertificateUi } from "../../i18n/pages/certificate";
import { LOCALE_META, type Locale } from "../../lib/i18n";
import { drawCertificate } from "../../lib/certificate";
import { localRuns, type LocalRun } from "../../lib/runs";

/** A minute at least, real text, and 95% accuracy: the same rule as on the leaderboard. */
export const worthy = (r: LocalRun) => r.kind === "text" && r.seconds >= 60 && r.accuracy >= 95;
/** Numbers, dates and languages the way the reader writes them. */
const writer = (locale: Locale) => {
  const tag = locale === "en" ? "en-GB" : LOCALE_META[locale].bcp47, number = new Intl.NumberFormat(tag, { maximumFractionDigits: 1 }), names = new Intl.DisplayNames(tag, { type: "language" }), unit = new Intl.NumberFormat(tag, { style: "unit", unit: "minute", unitDisplay: "long" }), date = new Intl.DateTimeFormat(tag, { dateStyle: "long" });
  return { number: (v: number) => number.format(v), day: (at: number) => date.format(new Date(at)), minutes: (seconds: number) => unit.format(seconds / 60), language: (l: Locale) => names.of(LOCALE_META[l]?.htmlLang ?? "en") ?? "English" };
};
/** The sample on the page before someone has a result of their own. */
const SAMPLE = { wpm: 62.4, accuracy: 97.8, seconds: 300 };

/** Puts one of your own results on a sheet you can print or save. Nothing leaves the browser. */
export default function Certificate({ locale, t }: { locale: Locale; t: CertificateUi }) {
  const [runs, setRuns] = useState<LocalRun[]>([]), [at, setAt] = useState(0), [name, setName] = useState(""), [fresh, setFresh] = useState<LocalRun | null>(null), sheet = useRef<HTMLCanvasElement>(null), run = runs.find((r) => r.at === at) ?? null, w = useMemo(() => writer(locale), [locale]);
  useEffect(() => {
    const load = (news: boolean) => { const all = localRuns(), good = all.filter(worthy).sort((a, b) => b.at - a.at).slice(0, 40), last = all[all.length - 1]; setRuns(good); if (news) { setFresh(last && worthy(last) ? last : null); if (last && worthy(last)) setAt(last.at); } else setAt((old) => old || ([...good].sort((a, b) => b.seconds - a.seconds || b.wpm - a.wpm)[0]?.at ?? 0)); };
    load(false); const onRun = () => load(true); window.addEventListener("goat:run", onRun); return () => window.removeEventListener("goat:run", onRun);
  }, []);
  useEffect(() => {
    const r = run ?? { ...SAMPLE, language: locale, at: Date.now() }, s = t.sheet, fill = (text: string) => text.replace("{acc}", w.number(r.accuracy)).replace("{n}", String(r.seconds / 60)).replace("{min}", w.minutes(r.seconds)).replace("{lang}", w.language(r.language)).replace("{cpm}", w.number(Math.round(r.wpm * 5)));
    const paint = () => { if (sheet.current) void drawCertificate(sheet.current, { ...s, name: name || s.yourName, wpm: w.number(r.wpm >= 100 ? Math.round(r.wpm) : r.wpm), line: fill(s.line), strokes: fill(s.strokes), date: w.day(r.at) }); };
    const id = window.setTimeout(paint, 60); window.addEventListener("themechange", paint); return () => { window.clearTimeout(id); window.removeEventListener("themechange", paint); };
  }, [run, name, locale, t, w]);
  const print = () => { const root = document.documentElement; root.dataset.print = "certificate"; window.addEventListener("afterprint", () => { delete root.dataset.print; }, { once: true }); window.print(); };
  const save = () => sheet.current?.toBlob((blob) => { if (!blob) return; const url = URL.createObjectURL(blob), a = document.createElement("a"); a.href = url; a.download = `${t.file}.png`; document.body.append(a); a.click(); a.remove(); window.setTimeout(() => URL.revokeObjectURL(url), 2000); }, "image/png");
  return (
    <div className="certificate-tool">
      <div className="certificate-side">
        <h2 className="display">{t.title}</h2>
        {run ? <>
          <label className="calc-field"><span>{t.name}</span><input className="field" type="text" value={name} maxLength={60} autoComplete="name" onInput={(e) => setName((e.target as HTMLInputElement).value)} /><small>{t.note}</small></label>
          <label className="calc-field"><span>{t.result}</span><select className="field" value={at} onChange={(e) => setAt(Number(e.currentTarget.value))}>{runs.map((r) => <option key={r.at} value={r.at}>{w.number(r.wpm)} WPM, {w.number(r.accuracy)}%, {w.minutes(r.seconds)}, {w.language(r.language)}, {w.day(r.at)}</option>)}</select></label>
          <div className="actions"><button type="button" className="key key-main" disabled={!name.trim()} onClick={print}>{t.print}</button><button type="button" className="key" disabled={!name.trim()} onClick={save}>{t.save}</button></div>
        </> : <p>{t.sample} <a className="link" href="#tester">{t.toTest}</a></p>}
      </div>
      <canvas ref={sheet} width={2000} height={1414} role="img" aria-label={run ? t.alt.replace("{wpm}", w.number(run.wpm)) : t.sampleAlt} />
      {fresh && <p className="certificate-news" role="status">{t.news.replace("{wpm}", w.number(fresh.wpm)).replace("{acc}", w.number(fresh.accuracy))} <a className="key key-main" href="#certificate" onClick={() => setFresh(null)}>{t.make}</a></p>}
    </div>
  );
}

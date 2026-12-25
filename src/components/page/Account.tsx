import { useEffect, useMemo, useRef, useState } from "react";
import type { AccountText } from "../../i18n/pages/account";
import type { UiStrings } from "../../i18n/ui";
import { tierFor } from "../../engine/scoring";
import { localRuns } from "../../lib/runs";
import { getSupabase, hasSession } from "../../lib/session";
import type { AccountStats } from "../../lib/typingHistory";
import { TIER_NAME } from "../stage/Results";

interface Run { at: number; wpm: number; accuracy: number; errors: number | null; seconds: number; difficulty: string; custom: boolean }
interface Person { name: string | null; email: string | null; picture: string | null; since: string | null }

const average = (list: number[]) => (list.length ? list.reduce((a, b) => a + b, 0) / list.length : 0);

/**
 * Speed and accuracy over time, as two charts that share a time line. They are
 * different units, so they never share an axis.
 */
function HistoryChart({ runs, t, ui, locale }: { runs: Run[]; t: AccountText; ui: UiStrings; locale: string }) {
  const box = useRef<HTMLDivElement>(null), [width, setWidth] = useState(900), [hover, setHover] = useState<number | null>(null);
  useEffect(() => { const ro = new ResizeObserver(() => setWidth(Math.max(280, box.current?.clientWidth ?? 900))); ro.observe(box.current!); return () => ro.disconnect(); }, []);
  const pad = { l: 48, r: 14 }, h1 = 250, h2 = 96, gap = 46, H = 16 + h1 + gap + h2 + 30, x = (i: number) => pad.l + (runs.length < 2 ? 0.5 : i / (runs.length - 1)) * (width - pad.l - pad.r);
  const top = Math.max(20, ...runs.map((r) => r.wpm)) * 1.08, step = [5, 10, 20, 25, 50, 100].find((s) => top / s <= 5) ?? 100, max = Math.ceil(top / step) * step, y = (v: number) => 16 + h1 - (v / max) * h1;
  const low = Math.min(90, Math.floor(Math.min(...runs.map((r) => r.accuracy)) / 10) * 10), ya = (v: number) => 16 + h1 + gap + h2 - ((v - low) / (100 - low)) * h2;
  // A single test says little; the line follows the average of the last ten.
  const smooth = runs.map((_, i) => average(runs.slice(Math.max(0, i - 9), i + 1).map((r) => r.wpm))), line = (f: (i: number) => number) => runs.map((_, i) => `${i ? "L" : "M"}${x(i).toFixed(1)},${f(i).toFixed(1)}`).join("");
  const day = (at: number) => new Intl.DateTimeFormat(locale, { month: "short", day: "numeric" }).format(new Date(at)), marks = [...new Set([0, Math.floor((runs.length - 1) / 2), runs.length - 1])], p = hover === null ? null : runs[hover];
  const move = (cx: number) => { const r = box.current!.getBoundingClientRect(); setHover(Math.max(0, Math.min(runs.length - 1, Math.round(((cx - r.left - pad.l) / (width - pad.l - pad.r)) * (runs.length - 1))))); };
  return (
    <figure className="speed-chart history">
      <figcaption><strong>{t.speedAccuracyLabel}</strong><span className="legend"><i className="k-wpm" />{ui.lastTen}<i className="k-raw" style={{ width: 8, height: 8 }} />{ui.eachTest}</span></figcaption>
      <div ref={box} className="chart-box" style={{ height: H }} role="img" aria-label={t.progressGraphAria} onPointerMove={(e) => move(e.clientX)} onPointerDown={(e) => move(e.clientX)} onPointerLeave={() => setHover(null)}>
        <svg width={width} height={H} aria-hidden="true">
          {Array.from({ length: max / step + 1 }, (_, i) => i * step).map((v) => <g key={v}><line className="grid" x1={pad.l} x2={width - pad.r} y1={y(v)} y2={y(v)} /><text x={pad.l - 10} y={y(v) + 4} textAnchor="end">{v}</text></g>)}
          <text x={pad.l} y={10}>WPM</text><text x={pad.l} y={16 + h1 + gap - 10}>{t.accuracyLabel}, %</text>
          {[low, 100].map((v) => <g key={v}><line className="grid" x1={pad.l} x2={width - pad.r} y1={ya(v)} y2={ya(v)} /><text x={pad.l - 10} y={ya(v) + 4} textAnchor="end">{v}</text></g>)}
          {runs.map((r, i) => <circle key={i} className="dot" cx={x(i)} cy={y(r.wpm)} r={runs.length > 60 ? 3 : 4} />)}
          {runs.length > 1 && <><path className="avg-line" d={line((i) => y(smooth[i]))} /><path className="acc-line" d={line((i) => ya(runs[i].accuracy))} /></>}
          {marks.map((i) => <text key={i} x={x(i)} y={H - 6} textAnchor={i === 0 && runs.length > 1 ? "start" : i === runs.length - 1 && runs.length > 1 ? "end" : "middle"}>{day(runs[i].at)}</text>)}
          {p && <g><line className="cross" x1={x(hover!)} x2={x(hover!)} y1={12} y2={H - 26} /><circle className="dot-wpm" cx={x(hover!)} cy={y(p.wpm)} r="6" /><circle className="dot-raw" cx={x(hover!)} cy={ya(p.accuracy)} r="5" /></g>}
        </svg>
        {p && <div className="tip" style={x(hover!) > width * 0.6 ? { right: width - x(hover!) + 14 } : { left: x(hover!) + 14 }}><span>{day(p.at)}</span><b>{p.wpm}</b> WPM<br /><b>{p.accuracy}%</b> {t.accuracyLabel}</div>}
      </div>
    </figure>
  );
}

export default function Account({ t, ui, locale, home }: { t: AccountText; ui: UiStrings; locale: string; home: string }) {
  const [state, setState] = useState<"loading" | "guest" | "member" | "failed">("loading"), [person, setPerson] = useState<Person | null>(null), [runs, setRuns] = useState<Run[]>([]), [stats, setStats] = useState<AccountStats | null>(null), [span, setSpan] = useState(0);

  useEffect(() => {
    let active = true;
    const guest = () => { if (!active) return; setPerson(null); setStats(null); setRuns(localRuns().map((r) => ({ at: r.at, wpm: r.wpm, accuracy: r.accuracy, errors: null, seconds: r.seconds, difficulty: r.difficulty, custom: r.kind !== "text" }))); setState("guest"); };
    const load = async () => {
      if (!hasSession()) { guest(); return; }
      try {
        const [supabase, api] = await Promise.all([getSupabase(), import("../../lib/typingHistory")]), { data } = await supabase.auth.getUser(), user = data.user; if (!active) return; if (!user) { guest(); return; }
        const info = user.user_metadata as Record<string, unknown>, text = (v: unknown) => (typeof v === "string" && v ? v : null);
        const [{ data: profile }, history, totals] = await Promise.all([supabase.from("profiles").select("username").eq("user_id", user.id).maybeSingle(), api.fetchTypingHistory(100), api.fetchAccountStats().catch(() => null)]); if (!active) return;
        setPerson({ name: text(profile?.username) ?? text(info.username), email: user.email ?? null, picture: text(info.avatar_url) ?? text(info.picture), since: user.created_at ?? null });
        setRuns(history.map((e) => ({ at: Date.parse(e.completedAt), wpm: e.wpm, accuracy: e.accuracy, errors: e.incorrectChars, seconds: e.targetDurationSec, difficulty: e.difficulty, custom: e.isCustom })).sort((a, b) => a.at - b.at)); setStats(totals); setState("member");
      } catch { if (active) setState("failed"); }
    };
    void load(); return () => { active = false; };
  }, []);

  const lengths = useMemo(() => [...new Set(runs.map((r) => r.seconds))].sort((a, b) => a - b), [runs]), shown = useMemo(() => (span ? runs.filter((r) => r.seconds === span) : runs), [runs, span]);
  const level: Record<string, string> = { easy: ui.easy, medium: ui.medium, hard: ui.hard }, unit = (s: number) => new Intl.NumberFormat(locale, { style: "unit", unit: s < 60 ? "second" : "minute", unitDisplay: "short" }).format(s < 60 ? s : s / 60);
  const best = stats?.bestWpm ?? Math.max(0, ...runs.map((r) => r.wpm)), total = stats?.totalDurationSec ?? runs.reduce((a, r) => a + r.seconds, 0), count = stats?.testsCompleted ?? runs.length;
  const time = `${Math.floor(total / 3600)}:${String(Math.floor((total % 3600) / 60)).padStart(2, "0")}:${String(Math.round(total % 60)).padStart(2, "0")}`;
  const leave = async () => { const supabase = await getSupabase(); await supabase.auth.signOut(); window.location.reload(); };

  if (state === "loading") return <p className="state">{t.loadingDots}</p>;
  if (state === "failed") return <div className="state"><p>{t.errorLoad}</p><button type="button" className="key" onClick={() => window.location.reload()}>{t.tryAgain}</button></div>;
  return (
    <div className="wide" style={{ paddingBlock: "clamp(34px, 6vh, 70px) 100px" }}>
      {person ? <div className="me">{person.picture ? <img src={person.picture} alt="" referrerPolicy="no-referrer" width="84" height="84" /> : <span className="face" aria-hidden="true">{(person.name ?? "?")[0].toUpperCase()}</span>}<div><h2 className="display" style={{ margin: 0, fontSize: 34 }}>{person.name ?? t.account}</h2><p>{person.email}{person.since && <> · {t.memberSinceLabel}: {new Intl.DateTimeFormat(locale, { dateStyle: "medium" }).format(new Date(person.since))}</>}</p></div><button type="button" className="key" onClick={() => void leave()}>{ui.logout}</button></div>
        : <div className="me"><div><h2 style={{ margin: 0, fontSize: 24 }}>{ui.thisDevice}</h2><p>{ui.signInToSave}</p></div><button type="button" className="key key-main" onClick={() => window.dispatchEvent(new Event("goat:login"))}>{t.signIn}</button></div>}
      {!runs.length ? <div className="state"><p>{ui.emptyHistory}</p><a className="key key-main" href={home}>{ui.test}</a></div> : <>
        <dl className="figures">
          <div><dt>{t.bestWpmLabel}</dt><dd className="display">{best.toFixed(1)}</dd><p className="soft" style={{ margin: 0 }}>{ui[TIER_NAME[tierFor(best).id]]}</p></div>
          <div><dt>{ui.lastTen}</dt><dd className="display">{average(runs.slice(-10).map((r) => r.wpm)).toFixed(1)}</dd></div>
          <div><dt>{t.testsCompletedLabel}</dt><dd className="display">{count}</dd></div>
          <div><dt>{t.timeTypingLabel}</dt><dd className="display">{time}</dd></div>
        </dl>
        {lengths.length > 1 && <div className="filters"><div className="seg" role="radiogroup" aria-label={ui.duration}>{[0, ...lengths].map((s) => <button key={s} type="button" role="radio" aria-checked={span === s} onClick={() => setSpan(s)}>{s ? unit(s) : "∞"}</button>)}</div></div>}
        <HistoryChart runs={shown} t={t} ui={ui} locale={locale} />
        <div className="scroll-x" style={{ marginTop: 40 }}><table className="ranks"><thead><tr><th>{t.dateLabel}</th><th className="num">WPM</th><th className="num">{t.accuracyLabel}</th><th className="num opt">{t.errorsLabel}</th><th className="num">{t.testLabel}</th></tr></thead>
          <tbody>{[...shown].reverse().slice(0, 50).map((r, i) => <tr key={i}><td style={{ fontWeight: 400 }}>{new Intl.DateTimeFormat(locale, { dateStyle: "medium", timeStyle: "short" }).format(new Date(r.at))}</td><td className="num wpm">{r.wpm.toFixed(1)}</td><td className="num">{r.accuracy.toFixed(1)}%</td><td className="num opt">{r.errors ?? "–"}</td><td className="num">{unit(r.seconds)}, {r.custom ? t.customLabel : level[r.difficulty] ?? r.difficulty}</td></tr>)}</tbody></table></div>
      </>}
    </div>
  );
}

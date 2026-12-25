import { useCallback, useEffect, useMemo, useState } from "react";
import type { LeaderboardText } from "../../i18n/pages/leaderboard";
import { fetchLeaderboard, type LeaderboardScore } from "../../lib/leaderboard";

type Sort = "wpm" | "accuracy";
const MINIMUM_ACCURACY = 95;
const PEAKS = ["M0 100 26 46l10 14 14-34 16 30 9-10 25 54Z", "M0 100 18 52l12 16L50 4l15 44 11-12 24 64Z", "M0 100 22 60l14 10 14-26 13 22 12-6 25 40Z"];

export default function Leaderboard({ t }: { t: LeaderboardText }) {
  const [scores, setScores] = useState<LeaderboardScore[] | null>(null), [failed, setFailed] = useState(false), [sort, setSort] = useState<Sort>("wpm"), [difficulty, setDifficulty] = useState("all"), [duration, setDuration] = useState("all");
  const load = useCallback(() => { setFailed(false); setScores(null); fetchLeaderboard().then(setScores).catch(() => setFailed(true)); }, []);
  useEffect(load, [load]);

  // One place per player: their best run that matches the filters.
  const ranked = useMemo(() => {
    const better = (a: LeaderboardScore, b: LeaderboardScore) => (sort === "accuracy" ? b.accuracy - a.accuracy || b.wpm - a.wpm : b.wpm - a.wpm || b.accuracy - a.accuracy) || a.username.localeCompare(b.username);
    const best = new Map<string, LeaderboardScore>();
    for (const s of scores ?? []) { if (s.accuracy < MINIMUM_ACCURACY || (difficulty !== "all" && s.difficulty !== difficulty) || (duration !== "all" && s.duration_sec !== Number(duration))) continue; const now = best.get(s.user_id); if (!now || better(s, now) < 0) best.set(s.user_id, s); }
    return [...best.values()].sort(better);
  }, [scores, sort, difficulty, duration]);

  const level: Record<string, string> = { easy: t.easy, medium: t.medium, hard: t.hard }, seg = (label: string, value: string, options: Array<[string, string]>, pick: (v: string) => void) => <div className="seg" role="radiogroup" aria-label={label}>{options.map(([v, name]) => <button key={v} type="button" role="radio" aria-checked={v === value} onClick={() => pick(v)}>{name}</button>)}</div>;
  const figure = (s: LeaderboardScore) => (sort === "wpm" ? s.wpm.toFixed(1) : `${s.accuracy.toFixed(1)}%`), test = (s: LeaderboardScore) => `${s.duration_sec / 60} ${t.minuteAbbrev}, ${level[s.difficulty] ?? s.difficulty}`;
  return (
    <div className="wide" style={{ paddingBlock: "clamp(30px, 6vh, 64px) 90px" }}>
      <div className="filters">
        {seg(t.columnWpm, sort, [["wpm", t.sortWpm], ["accuracy", t.sortAccuracy]], (v) => setSort(v as Sort))}
        {seg(t.difficultyLabel, difficulty, [["all", t.allDifficulties], ["easy", t.easy], ["medium", t.medium], ["hard", t.hard]], setDifficulty)}
        {seg(t.durationLabel, duration, [["all", t.allDurations], ...[60, 120, 180, 300].map((s) => [String(s), `${s / 60} ${t.minuteAbbrev}`] as [string, string])], setDuration)}
      </div>
      {failed ? <div className="state"><p>{t.errorTitle}</p><button type="button" className="key" onClick={load}>{t.refresh}</button></div>
        : !scores ? <p className="state" aria-live="polite">{t.loading}</p>
        : !ranked.length ? <p className="state">{t.noResults}</p>
        : <>
          {ranked.length > 2 && <ol className="summits" aria-hidden="true">{[1, 0, 2].map((i) => <li key={i} className="summit"><b>{ranked[i].username}</b><span className="display">{figure(ranked[i])}</span><small>{test(ranked[i])}</small><svg viewBox="0 0 100 100" preserveAspectRatio="none" style={{ height: i === 0 ? 190 : i === 1 ? 120 : 84 }}><path d={PEAKS[i === 0 ? 1 : i === 1 ? 0 : 2]} /></svg></li>)}</ol>}
          <table className="ranks"><thead><tr><th>{t.columnRank}</th><th>{t.columnUsername}</th><th className="num">{t.columnWpm}</th><th className="num">{t.columnAccuracy}</th><th className="num opt">{t.columnTest}</th></tr></thead>
            <tbody>{ranked.map((s, i) => <tr key={s.user_id} className={i === 0 ? "first" : ""}><td>{i + 1}</td><td>{s.username}</td><td className="num wpm">{s.wpm.toFixed(1)}</td><td className="num">{s.accuracy.toFixed(1)}%</td><td className="num opt">{test(s)}</td></tr>)}</tbody></table>
        </>}
    </div>
  );
}

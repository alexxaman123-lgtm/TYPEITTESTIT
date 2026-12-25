import { useEffect, useRef, useState } from "react";
import type { TestScore } from "../../engine/session";
import { tierFor } from "../../engine/scoring";
import type { UiStrings } from "../../i18n/ui";
import type { Best, RunSetup } from "../../lib/runs";
import { isRanked } from "../../lib/runs";
import { reducedMotion } from "../../scene/ticker";
import { shareResult } from "../../lib/share";
import SpeedChart from "./SpeedChart";
import { TIER_NAME } from "./tiers";

/** Key presses per minute, the way each country calls them. Korea, Japan and China look at this number first. */
const PER_MINUTE: Partial<Record<RunSetup["language"], string>> = { ko: "타/분", ja: "打/分", zh: "字/分", es: "Pulsaciones/min", de: "Anschläge/min", it: "Battute/min", pt: "Toques/min", fr: "Caractères/min", pl: "Znaki/min", tr: "Vuruş/dk", uk: "Знаків/хв", id: "Ketukan/menit" };

function useCount(to: number, ms = 1100): number {
  const [value, set] = useState(reducedMotion() ? to : 0);
  useEffect(() => {
    if (reducedMotion()) { set(to); return; }
    let frame = 0; const from = performance.now();
    const step = (now: number) => { const p = Math.min(1, (now - from) / ms); set(to * (1 - (1 - p) ** 4)); if (p < 1) frame = requestAnimationFrame(step); };
    frame = requestAnimationFrame(step); return () => cancelAnimationFrame(frame);
  }, [to, ms]);
  return value;
}

interface Props {
  score: TestScore; setup: RunSetup; previous: Best | null; isBest: boolean; saved: "saved" | "guest" | "failed" | "skipped" | null;
  t: UiStrings; leaderboardHref: string; leaderboardLabel: string; onNext: () => void; onRetry: () => void; onLogin: () => void;
}

export default function Results({ score, setup, previous, isBest, saved, t, leaderboardHref, leaderboardLabel, onNext, onRetry, onLogin }: Props) {
  const tier = tierFor(score.wpm), wpm = useCount(score.wpm), next = tier.next === null ? null : tierFor(tier.next);
  const [shared, setShared] = useState(""), next0 = useRef<HTMLButtonElement>(null);
  // Enter goes straight to the next text, without the page jumping down to the button.
  useEffect(() => { next0.current?.focus({ preventScroll: true }); }, []);
  const local = PER_MINUTE[setup.language], leads = ["ko", "ja", "zh"].includes(setup.language);
  const share = async () => { const r = await shareResult(score, t[TIER_NAME[tier.id]]); setShared(r === "failed" ? "" : t[r]); if (r !== "failed") window.setTimeout(() => setShared(""), 3000); };

  return (
    <div className="results" role="region" aria-label={`${score.wpm} WPM`}>
      <div className="score">
        <p className="score-wpm" aria-live="polite"><span className="display" data-value={score.wpm}>{wpm.toFixed(score.wpm >= 100 ? 0 : 1)}</span><small>WPM</small></p>
        <div className="score-side">
          <p className="tier display">{t[TIER_NAME[tier.id]]}</p>
          {isBest ? <p className="badge">{t.newBest}</p> : previous ? <p className="soft">{t.yourBest}: {previous.wpm} WPM</p> : null}
          {next && score.complete && <p className="soft">{t.nextTier.replace("{n}", String(Math.max(0.1, Math.round((tier.next! - score.wpm) * 10) / 10))).replace("{tier}", t[TIER_NAME[next.id]])}</p>}
          {!score.complete && <p className="soft">{t.stoppedEarly}</p>}
        </div>
      </div>
      <dl className="stats">
        {local && <div className={leads ? "lead" : ""}><dt>{local}</dt><dd>{score.kpm}</dd></div>}
        <div><dt>{t.accuracy}</dt><dd>{score.accuracy}%</dd></div>
        <div><dt>{t.raw}</dt><dd>{score.raw}</dd></div>
        <div><dt>{t.consistency}</dt><dd>{score.consistency}%</dd></div>
        <div><dt title={t.charsLegend}>{t.characters}</dt><dd title={t.charsLegend}>{score.chars.correct + score.chars.spaces}<i>/</i>{score.chars.incorrect}<i>/</i>{score.chars.extra}<i>/</i>{score.chars.missed}</dd><small>{t.charsLegend}</small></div>
        <div><dt>{t.time}</dt><dd>{score.seconds % 1 ? score.seconds.toFixed(1) : score.seconds}s</dd></div>
      </dl>
      <SpeedChart samples={score.samples} best={previous?.wpm} t={t} celebrate={isBest} />
      <div className="actions">
        <button type="button" className="key key-main" onClick={onNext} ref={next0}>{t.newText}<kbd>Tab</kbd></button>
        <button type="button" className="key" onClick={onRetry}>{t.retry}</button>
        <button type="button" className="key" onClick={() => void share()}>{shared || t.shareResult}</button>
        <a className="key" href={leaderboardHref}>{leaderboardLabel}</a>
      </div>
      <p className="save-note" aria-live="polite">{saved === "saved" ? t.saved : saved === "guest" ? <button type="button" className="link" onClick={onLogin}>{t.signInToSave}</button> : null} {isRanked(setup) || saved === "guest" ? t.rankRule : null}</p>
      <div className="review">
        {score.missed.length > 0 && <div><h2>{t.missedKeys}</h2><p className="caps">{score.missed.map(([k, n]) => <span key={k} className="cap">{k === " " ? "␣" : k}<sup>{n}</sup></span>)}</p></div>}
        <div><h2>{t.reviewText}</h2><p className={`typed typed-${score.mode}`}>{score.words.map((w, i) => <span key={i}><span className={w.ok ? "" : "bad"} title={w.ok ? undefined : w.typed}>{w.text}</span>{score.mode === "spaced" || score.mode === "free" ? " " : ""}</span>)}</p></div>
      </div>
    </div>
  );
}

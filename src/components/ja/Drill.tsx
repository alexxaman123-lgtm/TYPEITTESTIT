import { useEffect, useMemo, useState } from "react";
import { sounds } from "../../audio/engine";

const ROWS = ["QWERTYUIOP", "ASDFGHJKL;", "ZXCVBNM,./"];
/** Finger per column, left little finger to right little finger. */
const COLOURS = ["#ff8fa3", "#ffc27a", "#f7e27c", "#9fe6a0", "#9fe6a0", "#8fd3ff", "#8fd3ff", "#b9b2ff", "#f0a8ff", "#ffb3c8"];
const NAMES = ["左手の小指", "左手の薬指", "左手の中指", "左手の人差し指", "左手の人差し指", "右手の人差し指", "右手の人差し指", "右手の中指", "右手の薬指", "右手の小指"];
const LEVELS: Array<[string, string]> = [["まんなかの段", "ASDFJKL;"], ["＋ G と H", "ASDFGHJKL;"], ["上の段", "QWERTYUIOP"], ["下の段", "ZXCVBNM,./"], ["ぜんぶ", ROWS.join("")]];

const line = (keys: string, seed: number) => { let s = seed; const out: string[] = []; while (out.length < 20) { s = (s * 16807) % 2147483647; const c = keys[s % keys.length]; if (c !== out[out.length - 1]) out.push(c); } return out; };

/** Home-row practice: one key at a time, with the finger that should press it. */
export default function Drill() {
  const [level, setLevel] = useState(0), [round, setRound] = useState(1), [at, setAt] = useState(0), [miss, setMiss] = useState(0), [start, setStart] = useState(0), [result, setResult] = useState("");
  const keys = useMemo(() => line(LEVELS[level][1], round * 7919 + level * 104729 + 1), [level, round]), now = keys[at], column = ROWS.map((r) => r.indexOf(now)).find((c) => c >= 0) ?? 0;
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey || e.repeat || e.key.length !== 1 || (e.key === " " && (document.activeElement as HTMLElement | null)?.matches("button,a"))) return;
      const k = e.key.toUpperCase(); if (!ROWS.join("").includes(k)) return; e.preventDefault();
      if (k !== now) { setMiss((m) => m + 1); sounds.error(); return; }
      sounds.key(e.key); const t = performance.now(), from = at === 0 ? t : start; if (at === 0) setStart(t);
      if (at + 1 < keys.length) { setAt(at + 1); return; }
      const seconds = (t - from) / 1000; setResult(`20キーを${seconds.toFixed(1)}秒、ミス${miss}回。${miss <= 1 ? "とても正確です。" : "次は、速さよりミスを減らすことを目標にしましょう。"}`); setAt(0); setMiss(0); setRound((r) => r + 1);
    };
    window.addEventListener("keydown", onKey); return () => window.removeEventListener("keydown", onKey);
  }, [now, at, keys, miss, start]);
  return (
    <div className="no-print">
      <div className="seg" role="radiogroup" aria-label="練習する段">{LEVELS.map(([name], i) => <button key={name} type="button" role="radio" aria-checked={i === level} onClick={(e) => { setLevel(i); setAt(0); setMiss(0); setResult(""); e.currentTarget.blur(); }}>{name}</button>)}</div>
      <div className="drill-line" aria-hidden="true">{keys.map((k, i) => <span key={`${round}-${i}`} className={`cap${i < at ? " done" : i === at ? " now" : ""}`}>{k}</span>)}</div>
      <p aria-live="polite"><strong>{now}</strong> は <strong>{NAMES[column]}</strong> で押します。{result && <><br />{result}</>}</p>
      <div className="fingers" aria-hidden="true">{ROWS.map((row) => <div key={row}>{[...row].map((k, c) => <span key={k} className={`${k === now ? "now" : ""}${k === "F" || k === "J" ? " bump" : ""}`} style={{ "--f": COLOURS[c] } as Record<string, string>}>{k}</span>)}</div>)}</div>
    </div>
  );
}

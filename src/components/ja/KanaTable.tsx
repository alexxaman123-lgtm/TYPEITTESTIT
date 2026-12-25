import { useEffect, useRef, useState } from "react";
import { sounds } from "../../audio/engine";
import { RomajiMatcher, spellingsOf } from "../../engine/romaji";

const SETS: Array<[title: string, columns: 3 | 5, kana: string]> = [
  ["五十音", 5, "あ い う え お か き く け こ さ し す せ そ た ち つ て と な に ぬ ね の は ひ ふ へ ほ ま み む め も や - ゆ - よ ら り る れ ろ わ - を - ん"],
  ["濁音・半濁音（にごる音）", 5, "が ぎ ぐ げ ご ざ じ ず ぜ ぞ だ ぢ づ で ど ば び ぶ べ ぼ ぱ ぴ ぷ ぺ ぽ"],
  ["拗音（小さい「ゃゅょ」がつく音）", 3, "きゃ きゅ きょ しゃ しゅ しょ ちゃ ちゅ ちょ にゃ にゅ にょ ひゃ ひゅ ひょ みゃ みゅ みょ りゃ りゅ りょ ぎゃ ぎゅ ぎょ じゃ じゅ じょ びゃ びゅ びょ ぴゃ ぴゅ ぴょ"],
  ["カタカナ語でよく使う音", 5, "ふぁ ふぃ - ふぇ ふぉ てぃ でぃ とぅ どぅ しぇ じぇ ちぇ うぃ うぇ うぉ ゔぁ ゔぃ ゔ ゔぇ ゔぉ"],
  ["小さい文字・記号", 5, "ぁ ぃ ぅ ぇ ぉ ゃ ゅ ょ っ ー 、 。 ・ 「 」"],
];
const ALL = SETS.flatMap(([, , k]) => k.split(" ").filter((c) => c !== "-"));

/** A romaji chart you can type on: the kana you spell lights up. */
export default function KanaTable() {
  const [hit, setHit] = useState(""), [typed, setTyped] = useState(""), buffer = useRef(""), timer = useRef(0);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey || e.key.length !== 1 || e.key === " " || (document.activeElement as HTMLElement | null)?.matches("input,textarea,select")) return;
      sounds.key(e.key); buffer.current = (buffer.current + e.key.toLowerCase()).slice(-5);
      // The longest ending that spells something wins: "kya" is きゃ, not や.
      for (let n = buffer.current.length; n > 0; n--) { const tail = buffer.current.slice(-n), kana = ALL.find((k) => { const m = new RomajiMatcher(k); return [...tail].every((c) => m.press(c)) && m.complete; }); if (kana) { setHit(kana); setTyped(tail); break; } }
      clearTimeout(timer.current); timer.current = window.setTimeout(() => { buffer.current = ""; }, 900);
    };
    window.addEventListener("keydown", onKey); return () => window.removeEventListener("keydown", onKey);
  }, []);
  return (
    <>
      <p className="no-print" aria-live="polite">{hit ? <>「<strong>{hit}</strong>」は <kbd>{typed}</kbd> で入力できます。</> : "キーボードでローマ字を打つと、その文字が光ります。"}</p>
      {SETS.map(([title, columns, kana]) => <section key={title}><h2>{title}</h2><div className={`kana${columns === 3 ? " three" : ""}`}>{kana.split(" ").map((k, i) => (k === "-" ? <div key={i} className="empty" aria-hidden="true" /> : <div key={i} className={k === hit ? "hit" : ""}><b>{k}</b>{spellingsOf(k).slice(0, 3).map((s) => <span key={s}>{s}</span>)}</div>))}</div></section>)}
    </>
  );
}

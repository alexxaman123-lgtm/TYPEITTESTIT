import { useEffect, useRef, useState } from "react";
import { PACKS, sounds } from "../../audio/engine";
import type { UiStrings } from "../../i18n/ui";
import { GROUPS, preview, SoundControls, useSounds } from "../stage/SoundMenu";

const ROWS = ["QWERTYUIOP", "ASDFGHJKL", "ZXCVBNM"];
/** The kana printed on Japanese keyboards. */
const KANA: Record<string, string> = { Q: "た", W: "て", E: "い", R: "す", T: "か", Y: "ん", U: "な", I: "に", O: "ら", P: "せ", A: "ち", S: "と", D: "し", F: "は", G: "き", H: "く", J: "ま", K: "の", L: "り", Z: "つ", X: "さ", C: "そ", V: "ひ", B: "こ", N: "み", M: "も" };

/** A keyboard you can play, with every key sound on the site. */
export default function SoundLab({ t, names, kana }: { t: UiStrings; names: Record<string, string>; kana: boolean }) {
  const s = useSounds(), box = useRef<HTMLDivElement>(null), board = useRef<HTMLDivElement>(null), [ready, setReady] = useState(false);

  const strike = (char: string) => {
    sounds.unlock(); if (!sounds.settings.on) sounds.update({ on: true }); sounds.key(char === " " ? " " : char.toLowerCase());
    const el = board.current?.querySelector<HTMLElement>(`[data-key="${CSS.escape(char.toUpperCase())}"]`); if (!el) return;
    el.classList.add("is-down"); window.setTimeout(() => el.classList.remove("is-down"), 110);
    // The blow travels outwards through the neighbouring keys.
    const from = el.getBoundingClientRect();
    board.current!.querySelectorAll<HTMLElement>("[data-key]").forEach((k) => { if (k === el) return; const r = k.getBoundingClientRect(), d = Math.hypot(r.left - from.left, r.top - from.top) / from.height; if (d < 3.4) k.animate([{ translate: "0 0" }, { translate: `0 ${(5 / (d + 0.5)).toFixed(1)}px` }, { translate: "0 0" }], { duration: 260, delay: d * 34, easing: "ease-out" }); });
  };

  useEffect(() => {
    setReady(true);
    const onKey = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey || e.repeat || e.key.length !== 1) return;
      const a = document.activeElement as HTMLElement | null; if (a?.matches("input:not([type=range]):not([type=checkbox]),textarea,select") && !a.classList.contains("catcher")) return;
      const r = box.current!.getBoundingClientRect(); if (r.top > window.innerHeight * 0.7 || r.bottom < window.innerHeight * 0.3) return;
      if (e.key === " ") { if (a?.matches("button,a,summary,input")) return; e.preventDefault(); }
      strike(e.key);
    };
    window.addEventListener("keydown", onKey);
    const tilt = (e: PointerEvent) => { const el = board.current; if (!el || e.pointerType === "touch") return; el.style.setProperty("--tx", `${((e.clientX / window.innerWidth - 0.5) * 9).toFixed(2)}deg`); };
    window.addEventListener("pointermove", tilt, { passive: true });
    return () => { window.removeEventListener("keydown", onKey); window.removeEventListener("pointermove", tilt); };
  }, []);

  return (
    <div className="lab wrap" ref={box}>
      <div className="lab-copy">
        <h2 className="display">{t.soundTitle}</h2><p>{t.soundText}</p>
        {GROUPS.map(([g, key]) => <div key={g} className="lab-group"><h3>{t[key]}</h3><div className="chips">{PACKS.filter((p) => p.group === g).map((p) => <button key={p.id} type="button" aria-pressed={ready && s.pack === p.id} onClick={() => preview(p.id)}>{names[p.id]}</button>)}</div></div>)}
        <SoundControls t={t} />
      </div>
      <div className="board-view" aria-hidden="true">
        <div className="board" ref={board}>
          {ROWS.map((row) => <div key={row}>{[...row].map((c) => <span key={c} data-key={c} className="bkey" onPointerDown={(e) => { e.preventDefault(); strike(c); }}>{c}{kana && <small>{KANA[c]}</small>}</span>)}</div>)}
          <div><span data-key=" " className="bkey space" onPointerDown={(e) => { e.preventDefault(); strike(" "); }} /></div>
        </div>
      </div>
    </div>
  );
}

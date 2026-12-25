import { useEffect, useRef, useState } from "react";
import { PACKS, sounds } from "../../audio/engine";
import type { Board } from "../../chrome/board";
import type { UiStrings } from "../../i18n/ui";
import type { Locale } from "../../lib/i18n";
import { GROUPS, preview, SoundControls, useSounds } from "../stage/SoundMenu";

/** What a key on the drawn keyboard types, for the instruments that turn letters into notes. */
const charOf = (code: string) => (code === "Space" ? " " : code.startsWith("Key") ? code[3].toLowerCase() : code.startsWith("Digit") ? code[5] : ";");

/** Every key sound on the site, on a keyboard you can play with your own keys, the mouse or a finger. */
export default function SoundLab({ t, names, locale }: { t: UiStrings; names: Record<string, string>; locale: Locale }) {
  const s = useSounds(), canvas = useRef<HTMLCanvasElement>(null), board = useRef<Board | null>(null), [ready, setReady] = useState(false);

  const strike = (code: string, char: string) => { sounds.unlock(); if (!sounds.settings.on) sounds.update({ on: true }); board.current?.press(code); sounds.key(char); };

  useEffect(() => {
    setReady(true); let gone = false;
    void import("../../chrome/board").then(async ({ Board }) => { if (gone) return; const made = await Board.create(canvas.current!, { locale, from: 0.6 }); if (gone) { made?.destroy(); return; } board.current = made; if (!made) canvas.current!.hidden = true; }).catch(() => undefined);
    const busy = () => (document.activeElement as HTMLElement | null)?.matches("input:not([type=range]):not([type=checkbox]),textarea,select") || document.querySelector("[data-modal]");
    const down = (e: KeyboardEvent) => { if (e.ctrlKey || e.metaKey || e.altKey || e.repeat || busy()) return; const plain = e.key.length === 1; if (!plain && !/^(Shift|Enter|Backspace|CapsLock)/.test(e.key)) return; if (e.key === " " || e.key === "Enter") { if ((document.activeElement as HTMLElement | null)?.matches("button,a,summary,input")) return; e.preventDefault(); } strike(e.code, plain ? e.key.toLowerCase() : e.key === "Enter" ? " " : ";"); };
    const up = (e: KeyboardEvent) => board.current?.release(e.code), blur = () => board.current?.releaseAll();
    window.addEventListener("keydown", down); window.addEventListener("keyup", up); window.addEventListener("blur", blur);
    return () => { gone = true; window.removeEventListener("keydown", down); window.removeEventListener("keyup", up); window.removeEventListener("blur", blur); board.current?.destroy(); board.current = null; };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const touch = (e: PointerEvent) => { const code = board.current?.pick(e.clientX, e.clientY); if (!code) return; e.preventDefault(); strike(code, charOf(code)); const let_go = () => { board.current?.release(code); window.removeEventListener("pointerup", let_go); window.removeEventListener("pointercancel", let_go); }; window.addEventListener("pointerup", let_go); window.addEventListener("pointercancel", let_go); };

  return (
    <div className="sound-lab">
      <canvas ref={canvas} className="sound-board" aria-hidden="true" onPointerDown={touch} />
      <div className="wide sound-picks">
        {GROUPS.map(([g, key]) => <div key={g} className="lab-group"><h2>{t[key]}</h2><div className="chips">{PACKS.filter((p) => p.group === g).map((p) => <button key={p.id} type="button" aria-pressed={ready && s.pack === p.id} onClick={() => preview(p.id)}>{names[p.id]}</button>)}</div></div>)}
        <div className="sound-set"><SoundControls t={t} /></div>
      </div>
    </div>
  );
}

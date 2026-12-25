import { useEffect, useRef, useState } from "react";
import { ERROR_SOUNDS, PACKS, sounds, type ErrorSound } from "../../audio/engine";
import type { SoundGroup } from "../../audio/packs";
import type { UiKey, UiStrings } from "../../i18n/ui";

export const GROUPS: Array<[SoundGroup, UiKey]> = [["switches", "switches"], ["music", "music"], ["play", "play"]];
export const ERROR_NAME: Record<ErrorSound, UiKey> = { thud: "errThud", bleat: "errBleat", off: "off" };

/** Keeps a component in step with the shared sound settings. */
export function useSounds() {
  const [settings, set] = useState(sounds.settings);
  useEffect(() => { set(sounds.settings); return sounds.subscribe(set); }, []);
  return settings;
}

/** Tries a few keys in the chosen sound. */
export function preview(pack: string, word = "goat") {
  sounds.unlock(); sounds.update({ pack, on: true });
  [...word, " "].forEach((c, i) => window.setTimeout(() => { if (sounds.settings.pack === pack) sounds.key(c); }, 40 + i * 115));
}

export function SoundControls({ t }: { t: UiStrings }) {
  const s = useSounds();
  return (
    <>
      <label className="slide"><span>{t.volume}</span><input type="range" min={0} max={100} value={Math.round(s.volume * 100)} onInput={(e) => sounds.update({ volume: Number((e.target as HTMLInputElement).value) / 100, on: true })} onChange={() => { sounds.unlock(); sounds.key("g"); }} /></label>
      <div className="seg" role="radiogroup" aria-label={t.errorSound}><span className="seg-name">{t.errorSound}</span>{ERROR_SOUNDS.map((e) => <button key={e} type="button" role="radio" aria-checked={s.error === e} onClick={() => { sounds.update({ error: e }); sounds.error(); }}>{t[ERROR_NAME[e]]}</button>)}</div>
    </>
  );
}

export default function SoundMenu({ t, names }: { t: UiStrings; names: Record<string, string> }) {
  const s = useSounds(), box = useRef<HTMLDetailsElement>(null);
  // Every menu in the bar closes when you click elsewhere or press Escape.
  useEffect(() => {
    const bar = box.current?.parentElement; if (!bar) return;
    const close = (e: Event) => bar.querySelectorAll("details[open]").forEach((d) => { if (e.type === "keydown" ? (e as KeyboardEvent).key === "Escape" : !d.contains(e.target as Node)) d.removeAttribute("open"); });
    document.addEventListener("pointerdown", close); document.addEventListener("keydown", close);
    return () => { document.removeEventListener("pointerdown", close); document.removeEventListener("keydown", close); };
  }, []);
  return (
    <details className="menu" ref={box}>
      <summary aria-label={`${t.keySound}: ${s.on ? names[s.pack] : t.off}`}><svg className="menu-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9ZM17 9c1.500 1.800 1.500 4.200 0 6" /></svg><span className="menu-name">{t.keySound}:</span> <b>{s.on ? names[s.pack] : t.off}</b></summary>
      <div className="menu-body sounds">
        <label className="check"><input type="checkbox" checked={s.on} onChange={(e) => sounds.update({ on: e.currentTarget.checked })} />{s.on ? t.soundOn : t.soundOff}</label>
        {GROUPS.map(([g, key]) => <div key={g}><p>{t[key]}</p><div className="chips">{PACKS.filter((p) => p.group === g).map((p) => <button key={p.id} type="button" aria-pressed={s.on && s.pack === p.id} onClick={() => preview(p.id)}>{names[p.id]}</button>)}</div></div>)}
        <SoundControls t={t} />
      </div>
    </details>
  );
}

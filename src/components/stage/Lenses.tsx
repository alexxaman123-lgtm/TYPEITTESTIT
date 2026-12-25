import { useEffect, useRef, useState } from "react";
import { sounds } from "../../audio/engine";
import type { UiStrings } from "../../i18n/ui";
import type { Night } from "../../scene/night";
import { keepWorld, savedWorld, WORLDS, type WorldName } from "../../worlds";

const AIR = "goattype:air:v1";
const NAMES = { night: "worldNight", clouds: "worldClouds", mountains: "worldMountains", waterfall: "worldWaterfall", ocean: "worldOcean" } as const satisfies Record<WorldName, keyof UiStrings>;

/**
 * Where to type: a row of small lenses, each with a view of one place. Press one and that place
 * flows out of it. The speaker at the end turns on what the place sounds like.
 */
export default function Lenses({ t, scene }: { t: UiStrings; scene: { current: Night | null } }) {
  const [world, setWorld] = useState<WorldName>("night"), [busy, setBusy] = useState<WorldName | null>(null), [air, setAir] = useState(false), row = useRef<HTMLDivElement>(null), latest = useRef<WorldName>("night");
  useEffect(() => { setWorld((latest.current = savedWorld())); try { setAir(localStorage.getItem(AIR) === "on"); } catch { /* storage blocked */ } }, []);
  // The sounds are fetched when somebody wants them. Browsers allow them only after a click or a key press.
  useEffect(() => {
    if (!air) return; let off = false, end = () => undefined as void; const start = () => { void import("../../audio/place").then((m) => {
      if (off) return; const stage = row.current?.closest("[data-stage]"); let near = true; const listen = () => m.hush(document.hidden || !near), eye = new IntersectionObserver(([e]) => { near = e.isIntersecting; listen(); });
      m.play(world); if (stage) eye.observe(stage); document.addEventListener("visibilitychange", listen); const onPace = (e: Event) => m.pace((e as CustomEvent<number>).detail); window.addEventListener("goat:pace", onPace);
      end = () => { eye.disconnect(); document.removeEventListener("visibilitychange", listen); window.removeEventListener("goat:pace", onPace); m.quiet(); };
    }).catch(() => undefined); };
    const woken = navigator.userActivation?.hasBeenActive, events = ["pointerdown", "keydown"] as const; if (woken) start(); else for (const e of events) window.addEventListener(e, start, { once: true });
    return () => { off = true; for (const e of events) window.removeEventListener(e, start); end(); };
  }, [air, world]);
  const toggle = () => { const on = !air; if (on) sounds.unlock(); setAir(on); try { localStorage.setItem(AIR, on ? "on" : "off"); } catch { /* storage blocked */ } };
  const pick = async (name: WorldName, el: HTMLElement) => {
    const before = latest.current, b = el.getBoundingClientRect(); latest.current = name; setWorld(name); setBusy(name); keepWorld(name);
    const there = await scene.current?.setWorld(name, { x: b.left + b.width / 2, y: b.top + b.height / 2 }); if (latest.current !== name) return;
    setBusy(null); if (there === false) { latest.current = before; setWorld(before); keepWorld(before); }
  };
  const onKeyDown = (e: KeyboardEvent) => {
    const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]; if (!step) return; e.preventDefault();
    const next = (WORLDS.indexOf(world) + step + WORLDS.length) % WORLDS.length, el = row.current!.children[next] as HTMLElement; el.focus({ preventScroll: true }); void pick(WORLDS[next], el);
  };
  // The text keeps the keyboard: pressing a lens in the middle of a test doesn't interrupt it.
  return (
    <div className="lenses" onPointerDown={(e) => e.preventDefault()}>
      <div ref={row} className="lens-row" role="radiogroup" aria-label={t.background} onKeyDown={onKeyDown}>
        {WORLDS.map((name, i) => <button key={name} type="button" role="radio" className="lens" aria-checked={name === world} aria-busy={name === busy} tabIndex={name === world ? 0 : -1} style={{ "--i": i } as never} onClick={(e) => void pick(name, e.currentTarget)}><i /><span>{t[NAMES[name]]}</span></button>)}
      </div>
      <button type="button" className="air" aria-pressed={air} aria-label={t.placeSound} title={t.placeSound} onClick={toggle}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5v5h3.4L12 18.6V5.4L7.4 9.5Z" /><path className="air-on" d="M15.2 9a4.3 4.3 0 0 1 0 6M17.8 6.4a8 8 0 0 1 0 11.2" /><path className="air-off" d="m15.6 9.6 4.8 4.8m0-4.8-4.8 4.8" /></svg></button>
    </div>
  );
}

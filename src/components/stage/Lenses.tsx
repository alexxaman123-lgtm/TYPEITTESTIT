import { useEffect, useRef, useState } from "react";
import type { UiStrings } from "../../i18n/ui";
import type { Night } from "../../scene/night";
import { keepWorld, savedWorld, WORLDS, type WorldName } from "../../worlds";

const NAMES = { night: "worldNight", clouds: "worldClouds", mountains: "worldMountains", waterfall: "worldWaterfall", ocean: "worldOcean" } as const satisfies Record<WorldName, keyof UiStrings>;

/** Where to type: a row of small lenses, each with a view of one place. Press one and that place flows out of it. */
export default function Lenses({ t, scene }: { t: UiStrings; scene: { current: Night | null } }) {
  const [world, setWorld] = useState<WorldName>("night"), [busy, setBusy] = useState<WorldName | null>(null), row = useRef<HTMLDivElement>(null), latest = useRef<WorldName>("night");
  useEffect(() => { setWorld((latest.current = savedWorld())); }, []);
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
    <div ref={row} className="lenses" role="radiogroup" aria-label={t.background} onPointerDown={(e) => e.preventDefault()} onKeyDown={onKeyDown}>
      {WORLDS.map((name, i) => <button key={name} type="button" role="radio" className="lens" aria-checked={name === world} aria-busy={name === busy} tabIndex={name === world ? 0 : -1} style={{ "--i": i } as never} onClick={(e) => void pick(name, e.currentTarget)}><i /><span>{t[NAMES[name]]}</span></button>)}
    </div>
  );
}

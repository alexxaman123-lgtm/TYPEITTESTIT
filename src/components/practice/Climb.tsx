import { useEffect, useRef, useState } from "react";
import { Goat } from "../../scene/goat";
import { readPalette } from "../../scene/palette";
import { animate, fitCanvas, reducedMotion } from "../../scene/ticker";

const HEIGHT = 172, FOOT = 36, PEAK = 66, BEND = 1.5;
const rock = (i: number) => { const s = Math.sin(i * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s) - 0.5; };
/** The mountain between two camps: rough, but every camp stands on level ground. */
function ridge(width: number, camps: number): Array<[number, number]> {
  const out: Array<[number, number]> = [[0, HEIGHT - FOOT + 6]], pad = 34, step = (width - pad * 2) / (camps - 1), top = HEIGHT - FOOT, rise = top - PEAK;
  for (let i = 0; i < camps; i++) { const x = pad + i * step, y = top - rise * (i / (camps - 1)) ** BEND; out.push([x - 11, y], [x + 11, y]); if (i < camps - 1) { const next = top - rise * ((i + 1) / (camps - 1)) ** BEND; for (const k of [0.36, 0.55, 0.72]) out.push([x + step * k, y + (next - y) * k + rock(i * 5 + k * 10) * 12]); } }
  out.push([width, PEAK + 16]); return out;
}

interface Props { names: string[]; current: number; stars: number[]; label: string; onPick: (n: number) => void }

/** Every lesson is a camp on the way up. The goat stands at the one you are doing. */
export default function Climb({ names, current, stars, label, onPick }: Props) {
  const box = useRef<HTMLDivElement>(null), canvas = useRef<HTMLCanvasElement>(null), goal = useRef(current), [width, setWidth] = useState(1100);
  const line = ridge(width, names.length), camp = (i: number) => line[1 + i * 5], d = line.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`).join(""), last = stars.reduce((a, s, i) => (s ? Math.max(a, i) : a), -1);

  useEffect(() => { goal.current = current; }, [current]);
  useEffect(() => { const el = box.current!; const ro = new ResizeObserver(() => setWidth(Math.max(620, el.clientWidth))); ro.observe(el); return () => ro.disconnect(); }, []);

  useEffect(() => {
    const c = canvas.current!, g = c.getContext("2d")!, goat = new Goat(), still = reducedMotion(), at = (px: number) => { let i = 1; while (i < line.length - 1 && line[i][0] < px) i++; const [ax, ay] = line[i - 1], [bx, by] = line[i]; return ay + ((by - ay) * Math.max(0, Math.min(1, (px - ax) / (bx - ax || 1)))); };
    let pal = readPalette().goat, moon = readPalette().moon, x = camp(goal.current)[0] + 11, way = 1; const size = 0.3, spot = () => camp(goal.current)[0] + 11;
    const draw = (dt: number) => {
      const left = spot() - x; if (Math.abs(left) > 1) way = Math.sign(left); const pace = still ? 0 : Math.abs(left) < 1.5 ? 0 : Math.min(210, 46 + Math.abs(left) * 1.7); x = still ? spot() : x + way * Math.min(Math.abs(left), pace * dt); goat.speed = pace / size;
      const base = at(x); goat.update(dt, (dx) => (at(x + way * dx * size) - base) / size);
      const { w, h, ratio } = fitCanvas(c); g.setTransform(ratio, 0, 0, ratio, 0, 0); g.clearRect(0, 0, w, h);
      // Its own small moon travels along, or nobody would see a black goat at night.
      const my = base - 34, disc = g.createRadialGradient(x - 8, my - 10, 2, x, my, 29), glow = g.createRadialGradient(x, my, 20, x, my, 62); glow.addColorStop(0, moon[1]); glow.addColorStop(1, moon[1].replace(/[\d.]+\)$/, "0)")); moon.forEach((tone, i) => disc.addColorStop(i / 2, tone));
      g.save(); g.beginPath(); g.rect(0, 0, w, base + 1); g.clip(); g.globalAlpha = 0.42; g.fillStyle = glow; g.fillRect(x - 62, my - 62, 124, 124); g.globalAlpha = 1; g.fillStyle = disc; g.beginPath(); g.arc(x, my, 29, 0, 7); g.fill(); g.restore();
      if (way < 0) { g.translate(2 * x, 0); g.scale(-1, 1); } goat.draw(g, x, base, size, pal);
    };
    const repaint = () => { pal = readPalette().goat; moon = readPalette().moon; if (still) draw(0); }; window.addEventListener("themechange", repaint);
    if (still) { for (let i = 0; i < 40; i++) goat.update(0.02); draw(0); } const stop = still ? () => undefined : animate(c, draw);
    return () => { stop(); window.removeEventListener("themechange", repaint); };
    // The goat keeps walking across changes of the lesson; only a new width needs a new mountain.
  }, [width, names.length]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { if (reducedMotion()) window.dispatchEvent(new Event("themechange")); box.current?.querySelector(`[data-camp="${current}"]`)?.scrollIntoView({ block: "nearest", inline: "center", behavior: "instant" as ScrollBehavior }); }, [current]);

  return (
    <nav className="climb" aria-label={label}><div ref={box} className="climb-scroll"><div className="climb-hill" style={{ width, height: HEIGHT }}>
      <svg width={width} height={HEIGHT} viewBox={`0 0 ${width} ${HEIGHT}`} aria-hidden="true">
        <defs><linearGradient id="climb-rock" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="color-mix(in srgb, var(--app-canvas) 66%, var(--app-moon))" /><stop offset="1" stopColor="var(--app-canvas)" /></linearGradient><clipPath id="climb-done"><rect width={last < 0 ? 0 : camp(last)[0] + 22} height={HEIGHT} /></clipPath></defs>
        <path d={`${d}L${width} ${HEIGHT}L0 ${HEIGHT}Z`} fill="url(#climb-rock)" /><path d={d} className="climb-way" /><path d={d} className="climb-way is-done" clipPath="url(#climb-done)" />
      </svg>
      <canvas ref={canvas} aria-hidden="true" />
      <ol>{names.map((name, i) => <li key={i} style={{ left: camp(i)[0] + 11, top: camp(i)[1] }}><button type="button" data-camp={i} title={name} aria-label={`${name}${stars[i] ? `, ${"★".repeat(stars[i])}` : ""}`} aria-current={i === current ? "step" : undefined} className={stars[i] ? "is-done" : ""} onClick={(e) => { e.currentTarget.blur(); onPick(i); }}><b>{i + 1}</b><span aria-hidden="true">{[1, 2, 3].map((s) => <i key={s} className={(stars[i] ?? 0) >= s ? "on" : ""} />)}</span></button></li>)}</ol>
    </div></div></nav>
  );
}

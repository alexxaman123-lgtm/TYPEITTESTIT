import { useEffect, useMemo, useRef, useState } from "react";
import type { Sample } from "../../engine/scoring";
import { Goat } from "../../scene/goat";
import { readPalette } from "../../scene/palette";
import { reducedMotion } from "../../scene/ticker";
import type { UiStrings } from "../../i18n/ui";

interface Props { samples: Sample[]; best?: number | null; t: UiStrings; celebrate: boolean }

const PAD = { top: 74, right: 20, bottom: 34, left: 46 };

/** Round axis steps: 5, 10, 20, 25, 50 ... */
function steps(max: number): number[] {
  const raw = max / 4, unit = 10 ** Math.floor(Math.log10(Math.max(raw, 1))), size = [1, 2, 2.5, 5, 10].map((m) => m * unit).find((s) => s >= raw) ?? raw;
  return Array.from({ length: Math.ceil(max / size) + 1 }, (_, i) => i * size);
}
function path(points: Array<[number, number]>): string {
  // Monotone curve: passes through every second exactly and never overshoots.
  if (points.length < 2) return points.length ? `M${points[0]}` : "";
  const n = points.length, d = points.slice(1).map((p, i) => (p[1] - points[i][1]) / (p[0] - points[i][0])), m = points.map((_, i) => (i === 0 ? d[0] : i === n - 1 ? d[n - 2] : d[i - 1] * d[i] <= 0 ? 0 : (2 * d[i - 1] * d[i]) / (d[i - 1] + d[i])));
  return points.map((p, i) => { if (!i) return `M${p[0].toFixed(1)},${p[1].toFixed(1)}`; const q = points[i - 1], h = (p[0] - q[0]) / 3; return `C${(q[0] + h).toFixed(1)},${(q[1] + m[i - 1] * h).toFixed(1)} ${(p[0] - h).toFixed(1)},${(p[1] - m[i] * h).toFixed(1)} ${p[0].toFixed(1)},${p[1].toFixed(1)}`; }).join("");
}

/**
 * The run as a mountain range: your WPM is the ridge, raw speed is the range
 * behind it, and the goat climbs to the highest point you reached.
 */
export default function SpeedChart({ samples, best, t, celebrate }: Props) {
  const box = useRef<HTMLDivElement>(null), canvas = useRef<HTMLCanvasElement>(null);
  const [width, setWidth] = useState(860), [hover, setHover] = useState<number | null>(null);
  const height = width < 560 ? 300 : 360;

  useEffect(() => {
    const el = box.current; if (!el) return; // a run of one second has no chart
    const ro = new ResizeObserver(() => setWidth(Math.max(280, el.clientWidth))); ro.observe(el); return () => ro.disconnect();
  }, []);

  const chart = useMemo(() => {
    // Raw speed jumps every second; a light three-second average keeps its shape readable.
    const raw = samples.map((_, i) => { const w = samples.slice(Math.max(0, i - 1), i + 2); return w.reduce((a, s) => a + s.raw, 0) / w.length; });
    const top = Math.max(20, ...samples.map((s) => s.wpm), ...raw, best ?? 0) * 1.06, ticks = steps(top), max = ticks[ticks.length - 1];
    const w = width - PAD.left - PAD.right, h = height - PAD.top - PAD.bottom, last = Math.max(2, samples.length);
    const x = (sec: number) => PAD.left + ((sec - 1) / (last - 1)) * w, y = (v: number) => PAD.top + h - (v / max) * h;
    const line = samples.map((s) => [x(s.t), y(s.wpm)] as [number, number]), back = raw.map((v, i) => [x(samples[i].t), y(v)] as [number, number]), floor = PAD.top + h;
    const close = (d: string, pts: Array<[number, number]>) => (pts.length ? `${d}L${pts[pts.length - 1][0]},${floor}L${pts[0][0]},${floor}Z` : "");
    // The first seconds of a cumulative average are noise, so the summit is looked for after them.
    const from = Math.min(3, Math.floor(samples.length / 4)); let peak = from; samples.forEach((s, i) => { if (i >= from && s.wpm > samples[peak].wpm) peak = i; });
    const gap = Math.max(1, Math.ceil(last / (width < 560 ? 6 : 10))), marks = Array.from({ length: Math.floor(last / gap) }, (_, i) => (i + 1) * gap);
    return { ticks, x, y, line, back, floor, peak, marks, wpmPath: path(line), rawPath: path(back), wpmArea: close(path(line), line), rawArea: close(path(back), back) };
  }, [samples, best, width, height]);

  // The goat walks the finished ridge up to your summit.
  useEffect(() => {
    const c = canvas.current; if (!c || samples.length < 3) return;
    const ratio = Math.min(2, window.devicePixelRatio || 1), g = c.getContext("2d")!; c.width = width * ratio; c.height = height * ratio;
    const goat = new Goat(), scale = width < 560 ? 0.24 : 0.34, pal = readPalette().goat, pts = chart.line, end = pts[chart.peak][0], start = pts[0][0];
    const at = (px: number) => { let i = 1; while (i < pts.length - 1 && pts[i][0] < px) i++; const a = pts[i - 1], b = pts[i], u = Math.max(0, Math.min(1, (px - a[0]) / (b[0] - a[0] || 1))); return a[1] + (b[1] - a[1]) * u; };
    const still = reducedMotion(); let px = still ? end : start, frame = 0, last = 0, cheered = false;
    const draw = (now: number) => {
      const dt = Math.min(0.05, last ? (now - last) / 1000 : 0.016); last = now;
      const left = end - px, speed = still || left < 1 ? 0 : Math.min((end - start) / 2.1, 40 + left * 1.6);
      px = Math.min(end, px + speed * dt); goat.speed = speed / scale;
      if (left < 1 && !cheered) { cheered = true; if (celebrate) goat.celebrate(); }
      const base = at(px); goat.update(dt, (dx) => (at(Math.max(start, Math.min(pts[pts.length - 1][0], px + dx * scale))) - base) / scale);
      g.setTransform(ratio, 0, 0, ratio, 0, 0); g.clearRect(0, 0, width, height); goat.draw(g, px, base, scale, pal);
      if (!still) frame = requestAnimationFrame(draw);
    };
    if (still) { for (let i = 0; i < 40; i++) goat.update(0.02); draw(0); } else frame = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(frame);
  }, [chart, samples, width, height, celebrate]);

  if (samples.length < 2) return null;
  const point = hover === null ? null : samples[hover], tipLeft = hover !== null && chart.line[hover][0] > width * 0.62;
  const move = (clientX: number) => { const r = box.current!.getBoundingClientRect(), rel = (clientX - r.left - PAD.left) / (width - PAD.left - PAD.right); setHover(Math.max(0, Math.min(samples.length - 1, Math.round(rel * (samples.length - 1))))); };

  return (
    <figure className="speed-chart">
      <figcaption><strong>{t.speedOverTime}</strong><span className="legend"><i className="k-wpm" />WPM<i className="k-raw" />{t.raw}{samples.some((s) => s.errors > 0) && <><b className="k-err">×</b>{t.mistakes}</>}{best ? <><i className="k-best" />{t.yourBest}</> : null}</span></figcaption>
      <div ref={box} className="chart-box" tabIndex={0} role="img" aria-label={`${t.speedOverTime}. WPM ${samples[samples.length - 1].wpm}.`} style={{ height }} onPointerMove={(e) => move(e.clientX)} onPointerDown={(e) => move(e.clientX)} onPointerLeave={() => setHover(null)} onBlur={() => setHover(null)}
        onKeyDown={(e) => { if (e.key === "ArrowRight" || e.key === "ArrowLeft") { e.preventDefault(); e.stopPropagation(); setHover((h) => Math.max(0, Math.min(samples.length - 1, (h ?? chart.peak) + (e.key === "ArrowRight" ? 1 : -1)))); } }}>
        <svg width={width} height={height} aria-hidden="true">
          <defs><linearGradient id="ridge-fill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="var(--app-accent)" stopOpacity="0.62" /><stop offset="1" stopColor="var(--app-accent)" stopOpacity="0.05" /></linearGradient></defs>
          {chart.ticks.map((v) => <g key={v}><line x1={PAD.left} x2={width - PAD.right} y1={chart.y(v)} y2={chart.y(v)} className="grid" /><text x={PAD.left - 10} y={chart.y(v) + 4} textAnchor="end">{v}</text></g>)}
          {chart.marks.map((s) => <text key={s} x={chart.x(s)} y={height - 10} textAnchor="middle">{s}</text>)}
          <path d={chart.rawArea} className="raw-area" /><path d={chart.rawPath} className="raw-line" />
          <path d={chart.wpmArea} fill="url(#ridge-fill)" /><path d={chart.wpmPath} className="wpm-line" pathLength={1} />
          {best ? <line x1={PAD.left} x2={width - PAD.right} y1={chart.y(best)} y2={chart.y(best)} className="best-line" /> : null}
          {samples.map((s, i) => s.errors > 0 && <path key={s.t} className="err" d={`M${chart.line[i][0] - 4},${chart.floor - 12}l8,8m0,-8l-8,8`} />)}
          {point && <g><line x1={chart.line[hover!][0]} x2={chart.line[hover!][0]} y1={PAD.top - 8} y2={chart.floor} className="cross" /><circle cx={chart.line[hover!][0]} cy={chart.back[hover!][1]} r="4.5" className="dot-raw" /><circle cx={chart.line[hover!][0]} cy={chart.line[hover!][1]} r="5.5" className="dot-wpm" /></g>}
        </svg>
        <canvas ref={canvas} aria-hidden="true" />
        {point && <div className="tip" style={{ left: tipLeft ? undefined : chart.line[hover!][0] + 14, right: tipLeft ? width - chart.line[hover!][0] + 14 : undefined }}><span>{t.second} {point.t}</span><b>{point.wpm}</b> WPM<br /><b>{Math.round(point.raw)}</b> {t.raw}{point.errors > 0 && <><br /><b>{point.errors}</b> {t.mistakes}</>}</div>}
      </div>
      <table className="sr-only"><caption>{t.speedOverTime}</caption><thead><tr><th>{t.second}</th><th>WPM</th><th>{t.raw}</th><th>{t.mistakes}</th></tr></thead><tbody>{samples.map((s) => <tr key={s.t}><td>{s.t}</td><td>{s.wpm}</td><td>{s.raw}</td><td>{s.errors}</td></tr>)}</tbody></table>
    </figure>
  );
}

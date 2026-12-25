/**
 * One animation loop for the whole page. A scene only ticks while its element is
 * near the viewport and the tab is visible, so nothing burns battery off screen.
 */
type Tick = (dt: number, now: number) => void;
interface Entry { el: Element; tick: Tick; visible: boolean }

const entries = new Set<Entry>();
let frame = 0;
let last = 0;
let observer: IntersectionObserver | null = null;

/** Screens with 120 or 144 pictures a second get every second one: twice the work would show no difference here. */
const GAP = 10.5;
/** On such a screen the next picture is not even asked for before it is wanted: every one asked for costs, drawn or not. */
let swift = false, nap = 0;
function next(drawn: number) {
  const rest = swift ? 8.6 - (performance.now() - drawn) : 0; if (rest < 1) { frame = requestAnimationFrame(loop); return; }
  nap = window.setTimeout(() => { nap = 0; frame = requestAnimationFrame(loop); }, rest);
}
let sharp = 1, strain = 0, ease = 0, limit = 1;
/** How finely scenes should be drawn: 1 normally, less while the graphics chip is busy with something else. They stay smooth and get a little softer. */
export const detail = () => sharp;
function judge(ms: number) {
  if (ms > 150) return; // a pause, not a slow picture
  if (ms > 24) { strain += ms; ease = 0; } else { strain = Math.max(0, strain - ms * 1.4); ease = ms < 18.5 ? ease + ms : 0; }
  if (strain > 420) { limit = sharp; sharp = Math.max(0.45, sharp * 0.8); strain = 0; ease = 0; } else if (ease > 7000 && sharp < 1) { sharp = Math.min(1, sharp * 1.12, limit * 0.96); ease = 0; if (sharp > limit * 0.95) limit = Math.min(1.05, limit * 1.04); }
}

export const reducedMotion = (): boolean =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function loop(now: number) {
  frame = 0;
  if (last && now - last < GAP) { swift = true; frame = requestAnimationFrame(loop); return; }
  const dt = Math.min(0.05, last ? (now - last) / 1000 : 1 / 60);
  if (last) judge(now - last);
  last = now;
  let active = false;
  for (const entry of entries) if (entry.visible) { active = true; entry.tick(dt, now / 1000); }
  if (active && !document.hidden) next(now);
  else last = 0;
}

function wake() {
  if (!frame && !nap && !document.hidden) frame = requestAnimationFrame(loop);
}

/** Runs `tick` every frame while `el` is on screen. Returns a stop function. */
export function animate(el: Element, tick: Tick, margin = "120px"): () => void {
  if (!observer) {
    observer = new IntersectionObserver((list) => {
      for (const item of list) for (const entry of entries) if (entry.el === item.target) entry.visible = item.isIntersecting;
      wake();
    }, { rootMargin: margin });
    document.addEventListener("visibilitychange", wake);
  }
  const entry: Entry = { el, tick, visible: false };
  entries.add(entry);
  observer.observe(el);
  return () => {
    entries.delete(entry);
    if (![...entries].some((other) => other.el === el)) observer?.unobserve(el);
  };
}

/** Sizes a canvas for the screen without ever painting more pixels than a laptop can handle. */
export function fitCanvas(canvas: HTMLCanvasElement, maxPixels = 2_600_000): { w: number; h: number; ratio: number } {
  const w = canvas.clientWidth || 1, h = canvas.clientHeight || 1;
  const ratio = Math.min(window.devicePixelRatio || 1, 2, Math.max(0.75, Math.sqrt(maxPixels / (w * h)))) * sharp;
  const pw = Math.round(w * ratio), ph = Math.round(h * ratio);
  if (canvas.width !== pw || canvas.height !== ph) { canvas.width = pw; canvas.height = ph; }
  return { w, h, ratio };
}

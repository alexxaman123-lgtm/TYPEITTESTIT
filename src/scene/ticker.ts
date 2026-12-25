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

export const reducedMotion = (): boolean =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function loop(now: number) {
  frame = 0;
  const dt = Math.min(0.05, last ? (now - last) / 1000 : 1 / 60);
  last = now;
  let active = false;
  for (const entry of entries) if (entry.visible) { active = true; entry.tick(dt, now / 1000); }
  if (active && !document.hidden) frame = requestAnimationFrame(loop);
  else last = 0;
}

function wake() {
  if (!frame && !document.hidden) frame = requestAnimationFrame(loop);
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
  const ratio = Math.min(window.devicePixelRatio || 1, 2, Math.max(0.75, Math.sqrt(maxPixels / (w * h))));
  const pw = Math.round(w * ratio), ph = Math.round(h * ratio);
  if (canvas.width !== pw || canvas.height !== ph) { canvas.width = pw; canvas.height = ph; }
  return { w, h, ratio };
}

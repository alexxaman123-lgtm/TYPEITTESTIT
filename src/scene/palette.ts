import type { GoatPalette } from "./goat";

/** Every colour the canvas scenes need, derived from the active site theme. */
export interface ScenePalette {
  light: boolean;
  sky: string;
  horizon: string;
  /** Far to near. */
  ridges: [string, string, string];
  ground: string;
  groundLow: string;
  line: string;
  moon: [string, string, string];
  halo: string;
  /** Colour and density of the cloud that passes the moon behind the text. */
  cloud: string;
  veil: number;
  dust: string;
  star: string;
  goat: GoatPalette;
}

type RGB = [number, number, number];

export function parse(color: string): RGB {
  const hex = color.trim().replace("#", "");
  const full = hex.length === 3 ? hex.split("").map((c) => c + c).join("") : hex;
  const n = Number.parseInt(full.slice(0, 6), 16);
  return Number.isFinite(n) ? [(n >> 16) & 255, (n >> 8) & 255, n & 255] : [0, 0, 0];
}
const css = (c: RGB, a = 1) => `rgba(${c.map((v) => Math.round(v)).join(",")},${a})`;
const blend = (a: RGB, b: RGB, t: number): RGB => [0, 1, 2].map((i) => a[i] + (b[i] - a[i]) * t) as RGB;

const luminance = (c: RGB) => { const [r, g, b] = c.map((v) => { const s = v / 255; return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4; }); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
export const contrast = (a: RGB, b: RGB) => { const [x, y] = [luminance(a), luminance(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
/** Text still to come is ink at this strength (see .text in stage.css). */
export const AHEAD = 0.64;
/** How dense the cloud must be for that text to be readable in front of the brightest part of the moon. */
export function veilFor(sky: RGB, ink: RGB, moon: RGB, light: boolean, wanted = 3.4): number {
  const bright = light ? moon : blend(moon, [255, 255, 255], 0.2);
  for (let a = 0.2; a < 0.95; a += 0.02) { const back = blend(bright, sky, a); if (contrast(blend(back, ink, AHEAD), back) >= wanted) return a; }
  return 0.95;
}

export function readPalette(): ScenePalette {
  const root = document.documentElement;
  const style = getComputedStyle(root);
  const get = (name: string, fallback: string) => parse(style.getPropertyValue(name).trim() || fallback);
  const canvas = get("--app-canvas", "#050203");
  const ink = get("--app-ink", "#ffffff");
  const accent = get("--app-accent", "#ff2548");
  const moon = get("--app-moon", style.getPropertyValue("--app-accent").trim() || "#ff2548");
  const light = !root.classList.contains("dark");
  const white: RGB = [255, 255, 255], black: RGB = [0, 0, 0];

  if (light) {
    const near = blend(ink, canvas, 0.06);
    return {
      light,
      sky: css(canvas), horizon: css(blend(canvas, moon, 0.2)),
      ridges: [css(blend(canvas, ink, 0.12)), css(blend(canvas, ink, 0.26)), css(blend(canvas, ink, 0.48))],
      ground: css(near), groundLow: css(blend(near, black, 0.25)), line: css(accent),
      moon: [css(blend(moon, white, 0.24)), css(moon), css(blend(moon, black, 0.12))], halo: css(moon, 0.2), cloud: css(canvas), veil: veilFor(canvas, ink, moon, light),
      dust: css(moon, 0.55), star: css(ink, 0),
      goat: { body: css(near), bodyLow: css(blend(near, black, 0.3)), far: css(blend(near, canvas, 0.2)), rim: css(blend(accent, white, 0.1)), rimLow: css(accent, 0.45), eye: css(blend(moon, white, 0.65)) },
    };
  }
  return {
    light,
    sky: css(canvas), horizon: css(blend(canvas, moon, 0.27)),
    ridges: [css(blend(canvas, moon, 0.23)), css(blend(canvas, moon, 0.145)), css(blend(canvas, moon, 0.075))],
    ground: css(blend(canvas, black, 0.35)), groundLow: css(blend(canvas, black, 0.6)), line: css(accent),
    moon: [css(blend(moon, white, 0.2)), css(blend(moon, black, 0.1)), css(blend(moon, black, 0.42))], halo: css(moon, 0.34), cloud: css(canvas), veil: veilFor(canvas, ink, moon, light),
    dust: css(blend(accent, white, 0.35), 0.75), star: css(blend(ink, white, 0.4), 0.85),
    goat: { body: css(blend(blend(canvas, black, 0.3), moon, 0.1)), bodyLow: css(blend(canvas, black, 0.55)), far: css(blend(blend(canvas, black, 0.35), moon, 0.09)), rim: css(blend(accent, white, 0.22)), rimLow: css(accent, 0.55), eye: css(blend(moon, [255, 226, 160], 0.82)) },
  };
}

import { test } from "node:test";
import assert from "node:assert/strict";
import { THEMES } from "../src/lib/themes.ts";
import { AHEAD, contrast as ratio, parse, veilFor } from "../src/scene/palette.ts";

const lum = (hex: string) => { const [r, g, b] = [1, 3, 5].map((i) => { const v = parseInt(hex.slice(i, i + 2), 16) / 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
const contrast = (a: string, b: string) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };

// WCAG: 4.5 for text, 3 for large text and graphics.
const RULES: Array<[string, string, number]> = [["ink", "canvas", 7], ["ink", "field", 7], ["ink-soft", "canvas", 7], ["text-muted", "canvas", 4.5], ["text-muted", "canvas-soft", 4.5], ["text-faint", "canvas", 4.5], ["accent", "canvas", 3], ["accent", "canvas-soft", 3], ["on-primary", "primary", 4], ["error", "canvas", 4.5]];

for (const theme of THEMES) test(`${theme.name} is readable`, () => {
  const bad = RULES.map(([a, b, min]) => [a, b, min, contrast(theme.variables[`--app-${a}`], theme.variables[`--app-${b}`])] as const).filter(([, , min, c]) => c < min);
  assert.deepEqual(bad.map(([a, b, min, c]) => `${a} on ${b}: ${c.toFixed(2)}, needs ${min}`), []);
});
test("text is readable where it passes the moon, in every theme", () => {
  const mix = (a: number[], b: number[], t: number) => a.map((v, i) => v + (b[i] - v) * t) as [number, number, number];
  for (const { name, type, variables: v } of THEMES) {
    const sky = parse(v["--app-canvas"]), ink = parse(v["--app-ink"]), moon = parse(v["--app-moon"]), veil = veilFor(sky, ink, moon, type === "light"), back = mix(type === "light" ? moon : mix(moon, [255, 255, 255], 0.2), sky, veil), c = ratio(mix(back, ink, AHEAD), back);
    assert.ok(c >= 3, `${name}: ${c.toFixed(2)} with a cloud of ${veil.toFixed(2)}`);
  }
});
test("themes are unique", () => { assert.equal(new Set(THEMES.map((t) => t.id)).size, THEMES.length); });

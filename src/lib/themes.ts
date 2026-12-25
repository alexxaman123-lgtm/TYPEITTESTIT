export type ThemeId = string;

export interface ThemeDefinition {
  id: ThemeId;
  name: string;
  type: "light" | "dark";
  /** Sky, moon, accent, ink: enough to draw the theme as a tiny landscape. */
  swatch: [string, string, string, string];
  variables: Record<string, string>;
}

type Row = [
  id: string, name: string, type: "light" | "dark",
  canvas: string, soft: string, field: string, lineSoft: string, line: string,
  ink: string, inkSoft: string, muted: string, faint: string,
  accent: string, primary: string, onPrimary: string, moon: string, error: string,
];

/**
 * Every theme is a time and place on the same mountain: a sky, a moon and the
 * light they throw. The moon lights everything in the scene, so the goat's outline,
 * the keyboard and the chrome take its colour, and in the dark themes the accent
 * belongs to the same family. tests/themes.test.ts checks that, and the contrast.
 */
const ROWS: Row[] = [
  ["red-moon", "Red Moon", "dark", "#050203", "#0f0709", "#190b0f", "#271015", "#43202a", "#fdf3f0", "#ead9d5", "#b9a19e", "#947a7a", "#ff2548", "#ef2043", "#ffffff", "#e3203f", "#ff5a70"],
  ["sakura-night", "Sakura Night", "dark", "#170d1d", "#21142a", "#2d1c39", "#372345", "#523562", "#ffeaf3", "#f8cfe0", "#bda2b6", "#968198", "#ff8fb8", "#ff9ec2", "#170d1d", "#ff9ec2", "#ff6b6b"],
  ["fuji-dawn", "Fuji Dawn", "light", "#fdeee6", "#f9e0d4", "#f3cfbf", "#f0cdbd", "#dfae9b", "#2a1a2e", "#412a45", "#634858", "#806071", "#c02f23", "#2a1a2e", "#fdeee6", "#e4573d", "#b3261e"],
  ["aurora", "Aurora", "dark", "#0a0a1e", "#12112e", "#1c1a43", "#272357", "#40397d", "#f2eeff", "#d8cfff", "#a8a0d0", "#8981b3", "#b9a2ff", "#b9a2ff", "#0a0a1e", "#a98fff", "#ff7a85"],
  ["ivory-black", "Ivory Black", "light", "#fbf8ef", "#f3eee1", "#e9e2d1", "#e2dac8", "#cfc5b0", "#17130d", "#2e281f", "#574f43", "#766d5e", "#c8102e", "#17130d", "#fbf8ef", "#d7263d", "#c8102e"],
  ["navy-mint", "Navy Mint", "dark", "#071822", "#0d2531", "#143544", "#1a4354", "#2a5f74", "#dff9ef", "#bdeedd", "#8fb5ab", "#70958e", "#4fd1ab", "#7de2c4", "#071822", "#5fdcb8", "#ff7d7d"],
  ["cobalt-peach", "Cobalt Peach", "dark", "#0b1830", "#122342", "#1a3056", "#213a64", "#33517f", "#ffe6d6", "#f6d2bc", "#b9a9ad", "#918d9f", "#ff8f5c", "#ffad7a", "#0b1830", "#ff9a6b", "#ff6f7d"],
  ["amber-terminal", "Amber Terminal", "dark", "#0c0800", "#161003", "#211806", "#2b200a", "#443413", "#ffd27a", "#f5c15f", "#b98f47", "#94743d", "#ffb000", "#ffb000", "#0c0800", "#ffb000", "#ff6a4d"],
  ["glacier", "Glacier", "light", "#eef5fa", "#dfebf4", "#cddfec", "#c6d9e7", "#a3bfd3", "#0d2233", "#1d384d", "#3f5c74", "#577289", "#0f6fb8", "#0d2233", "#eef5fa", "#ffb454", "#c02434"],
  ["vapor", "Vapor", "dark", "#140a2b", "#1e113c", "#2b1a52", "#341f61", "#4f3489", "#f3e9ff", "#dccbff", "#a796c9", "#8b7bb0", "#ff5fc4", "#ff5fc4", "#140a2b", "#ff5fc4", "#ff6b6b"],
  ["matcha", "Matcha", "light", "#f3f4e4", "#e7ead0", "#d9dfba", "#d3dab4", "#b4bf8e", "#1f2a17", "#33412a", "#4d5b42", "#626f55", "#437326", "#2f5d1c", "#f6f8ea", "#e0b33a", "#b3261e"],
  ["plum-brass", "Plum Brass", "dark", "#1a0f24", "#241631", "#2f1d40", "#392449", "#513566", "#fbeed2", "#eedcb5", "#c3ab8a", "#998570", "#f0b03f", "#f3c969", "#1a0f24", "#f0b03f", "#ff7a7a"],
  ["forest-copper", "Forest Copper", "dark", "#0b1a14", "#11261d", "#193528", "#204232", "#325b46", "#f6e6cf", "#e6d0af", "#a9a88a", "#848f77", "#e08a45", "#eab56f", "#0b1a14", "#e08a45", "#ff7566"],
  ["indigo-citrine", "Indigo Citrine", "dark", "#12122a", "#1a1a38", "#25254b", "#2e2e58", "#454577", "#fbf4d6", "#f1e5ae", "#b9b094", "#908da2", "#f2d555", "#f2d555", "#12122a", "#f2d555", "#ff7a7a"],
  ["oxblood-sand", "Oxblood Sand", "dark", "#200b11", "#2c1219", "#3b1a23", "#49222c", "#66333f", "#f9e6c8", "#edd0a2", "#c0a186", "#9d8070", "#e8b469", "#f0c78a", "#200b11", "#e8a94f", "#ff7d73"],
  ["teal-saffron", "Teal Saffron", "dark", "#052327", "#0a3136", "#114348", "#17525a", "#266d76", "#fdeec3", "#f3db99", "#a5b79c", "#7f9d98", "#f2b632", "#f2bf4f", "#052327", "#f2b632", "#ff8577"],
  ["charcoal-coral", "Charcoal Coral", "dark", "#131418", "#1c1e24", "#282b33", "#323640", "#494e5b", "#ffe5df", "#f7cfc6", "#b5a3a2", "#8f8489", "#ff6f61", "#ff8d7a", "#131418", "#ff6f61", "#ff5c7a"],
  ["slate-lime", "Slate Lime", "dark", "#15191c", "#1e2428", "#2a3137", "#343d44", "#4c5862", "#f1f8d4", "#dfeba9", "#a9b291", "#868f87", "#b5dc48", "#c6e56b", "#15191c", "#c6e56b", "#ff7a7a"],
  ["monochrome", "Monochrome", "dark", "#000000", "#0c0c0c", "#161616", "#1f1f1f", "#363636", "#ffffff", "#e6e6e6", "#a8a8a8", "#838383", "#ffffff", "#ffffff", "#000000", "#d9d9d9", "#ff6b6b"],
];

export const THEMES: ThemeDefinition[] = ROWS.map(([id, name, type, canvas, soft, field, lineSoft, line, ink, inkSoft, muted, faint, accent, primary, onPrimary, moon, error]) => ({
  id, name, type, swatch: [canvas, moon, accent, ink],
  variables: {
    "--app-canvas": canvas, "--app-canvas-soft": soft, "--app-field": field, "--app-hairline-soft": lineSoft, "--app-hairline": line,
    "--app-ink": ink, "--app-ink-soft": inkSoft, "--app-text-muted": muted, "--app-text-faint": faint,
    "--app-accent": accent, "--app-primary": primary, "--app-on-primary": onPrimary, "--app-moon": moon, "--app-error": error,
  },
}));

export const DEFAULT_THEME: ThemeId = "red-moon";
export const THEME_KEY = "goattype-theme-v7";
/** The colours of the chosen theme, so the next page has them before its first picture. */
export const LOOK_KEY = `${THEME_KEY}:look`;
const keep = (theme: ThemeDefinition) => { try { localStorage.setItem(THEME_KEY, theme.id); localStorage.setItem(LOOK_KEY, JSON.stringify([theme.type, theme.variables])); } catch { /* storage blocked */ } };

function paint(theme: ThemeDefinition) {
  const root = document.documentElement, dark = theme.type === "dark";
  root.dataset.theme = theme.id; root.classList.toggle("dark", dark); root.style.colorScheme = theme.type;
  for (const [name, value] of Object.entries(theme.variables)) root.style.setProperty(name, value);
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", theme.variables["--app-canvas"]);
  window.dispatchEvent(new CustomEvent("themechange", { detail: theme.id }));
}

/** Switches theme. With a click position, the new sky opens from there like a rising moon. */
export function applyTheme(id: ThemeId, from?: { x: number; y: number }): void {
  const theme = THEMES.find((t) => t.id === id) ?? THEMES[0], root = document.documentElement;
  keep(theme);
  const start = (document as Document & { startViewTransition?: (cb: () => void) => { finished: Promise<void> } }).startViewTransition;
  if (!from || !start || window.matchMedia("(prefers-reduced-motion: reduce)").matches) { paint(theme); return; }
  root.style.setProperty("--reveal-x", `${from.x}px`); root.style.setProperty("--reveal-y", `${from.y}px`); root.dataset.reveal = "";
  start.call(document, () => paint(theme)).finished.finally(() => { delete root.dataset.reveal; });
}

/** The saved colours can be older than the theme: bring them up to date. */
export function refreshTheme(): void {
  const theme = THEMES.find((t) => t.id === document.documentElement.dataset.theme); if (!theme || theme.id === DEFAULT_THEME) return;
  let saved = ""; try { saved = localStorage.getItem(LOOK_KEY) ?? ""; } catch { /* storage blocked */ }
  if (saved !== JSON.stringify([theme.type, theme.variables])) { keep(theme); paint(theme); }
}

export function currentTheme(): ThemeId {
  const id = typeof document === "undefined" ? DEFAULT_THEME : document.documentElement.dataset.theme;
  return THEMES.some((t) => t.id === id) ? id! : DEFAULT_THEME;
}

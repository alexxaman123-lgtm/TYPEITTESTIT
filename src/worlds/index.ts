import type { WorldModule } from "./kit";

/** The places someone can type in. The night is always there; the others are fetched when they are picked. */
export const WORLDS = ["night", "clouds", "mountains", "waterfall", "ocean"] as const;
export type WorldName = (typeof WORLDS)[number];

export const LOAD: Record<Exclude<WorldName, "night">, () => Promise<{ default: WorldModule }>> = {
  clouds: () => import("./clouds"),
  mountains: () => import("./mountains"),
  waterfall: () => import("./waterfall"),
  ocean: () => import("./ocean"),
};

const STORE = "goattype:world:v1";
export function savedWorld(): WorldName {
  try { const name = localStorage.getItem(STORE) as WorldName; if (WORLDS.includes(name)) return name; } catch { /* storage blocked */ }
  return "night";
}
export function keepWorld(name: WorldName) { try { localStorage.setItem(STORE, name); } catch { /* storage blocked */ } }

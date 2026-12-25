/** Four ways to put the alphabet on a keyboard, and what they cost your fingers. */
export type LayoutName = "QWERTY" | "Dvorak" | "Colemak" | "QWERTZ" | "AZERTY";
/** Upper, middle and lower row, ten keys each plus the ones a little finger reaches on the right. */
export const LAYOUTS: Record<LayoutName, [string, string, string]> = {
  QWERTY: ["qwertyuiop[", "asdfghjkl;'", "zxcvbnm,./"], Dvorak: ["',.pyfgcrl/", "aoeuidhtns-", ";qjkxbmwvz"], Colemak: ["qwfpgjluy;[", "arstdhneio'", "zxcvbkm,./"],
  QWERTZ: ["qwertzuiopü", "asdfghjklöä", "yxcvbnm,.-"], AZERTY: ["azertyuiop^", "qsdfghjklmù", "wxcvbn,;:!"],
};
/** Finger per column: 0 to 3 left little finger to index finger, 4 to 7 right index to little finger. */
export const FINGER = [0, 1, 2, 3, 3, 4, 4, 5, 6, 7, 7];
const HOME_COLUMN = [0, 1, 2, 3, 6, 7, 8, 9], PITCH = 19.05;
/** The rows of an ordinary keyboard are shifted sideways against each other. In key widths. */
const SHIFT = [-0.25, 0, 0.5];

export interface Effort { letters: number; home: number; upper: number; lower: number; left: number; same: number; travel: number; heat: Map<string, number> }

/**
 * Presses every letter of a text on a layout. `travel` is the way from the resting key to the
 * letter, in metres per 1,000 letters; `same` counts pairs of different letters that one finger
 * has to press in a row, which is what makes a word awkward.
 */
export function effort(text: string, layout: LayoutName): Effort {
  const rows = LAYOUTS[layout], where = new Map<string, [number, number]>(); rows.forEach((row, r) => [...row].forEach((c, i) => where.set(c, [r, i])));
  const count = [0, 0, 0], heat = new Map<string, number>(); let letters = 0, left = 0, same = 0, pairs = 0, travel = 0, last: [number, string] | null = null;
  for (const raw of text.toLowerCase()) {
    const c = where.has(raw) ? raw : raw.normalize("NFD")[0], at = /\p{L}/u.test(raw) ? where.get(c) : undefined; if (!at) { last = null; continue; }
    const [row, col] = at, finger = FINGER[col]; letters++; count[row]++; if (finger < 4) left++; heat.set(c, (heat.get(c) ?? 0) + 1);
    travel += Math.hypot(col + SHIFT[row] - HOME_COLUMN[finger], row - 1) * PITCH; if (last) { pairs++; if (last[0] === finger && last[1] !== c) same++; } last = [finger, c];
  }
  const share = (n: number, of = letters) => (of ? (100 * n) / of : 0); return { letters, upper: share(count[0]), home: share(count[1]), lower: share(count[2]), left: share(left), same: share(same, pairs), travel: letters ? travel / letters : 0, heat };
}

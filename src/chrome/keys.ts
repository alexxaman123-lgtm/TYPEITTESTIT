import type { Locale } from "../lib/i18n";

/** Distance between two keys, in millimetres. */
export const PITCH = 19.05;

export interface Key { code: string; x: number; z: number; w: number; label?: string }

/** A compact keyboard: letters, numbers and what surrounds them. */
const ROWS: Array<Array<string | [string, number, string?]>> = [
  ["Backquote", "Digit1", "Digit2", "Digit3", "Digit4", "Digit5", "Digit6", "Digit7", "Digit8", "Digit9", "Digit0", "Minus", "Equal", ["Backspace", 2, "←"]],
  [["Tab", 1.5, "tab"], "KeyQ", "KeyW", "KeyE", "KeyR", "KeyT", "KeyY", "KeyU", "KeyI", "KeyO", "KeyP", "BracketLeft", "BracketRight", ["Backslash", 1.5]],
  [["CapsLock", 1.75, "caps"], "KeyA", "KeyS", "KeyD", "KeyF", "KeyG", "KeyH", "KeyJ", "KeyK", "KeyL", "Semicolon", "Quote", ["Enter", 2.25, "enter"]],
  [["ShiftLeft", 2.25, "shift"], "KeyZ", "KeyX", "KeyC", "KeyV", "KeyB", "KeyN", "KeyM", "Comma", "Period", "Slash", ["ShiftRight", 2.75, "shift"]],
  [["ControlLeft", 1.25, "ctrl"], ["MetaLeft", 1.25, ""], ["AltLeft", 1.25, "alt"], ["Space", 6.25, ""], ["AltRight", 1.25, "alt"], ["MetaRight", 1.25, ""], ["ContextMenu", 1.25, ""], ["ControlRight", 1.25, "ctrl"]],
];
export const WIDTH = 15;
export const KEYS: Key[] = ROWS.flatMap((row, r) => { let at = -WIDTH / 2; return row.map((k) => { const [code, w, label] = typeof k === "string" ? [k, 1, undefined] : [k[0], k[1], k[2]], x = (at + w / 2) * PITCH; at += w; return { code, w, label, x, z: (r - 2) * PITCH }; }); });
export const INDEX = new Map(KEYS.map((k, i) => [k.code, i]));

/** Touch typing: hand (0 left, 1 right) and finger (0 thumb to 4 little finger) for every key. */
const FINGERS: Array<[0 | 1, number, string]> = [
  [0, 4, "Backquote Digit1 Tab CapsLock ShiftLeft ControlLeft MetaLeft KeyQ KeyA KeyZ"], [0, 3, "Digit2 KeyW KeyS KeyX"], [0, 2, "Digit3 KeyE KeyD KeyC"], [0, 1, "Digit4 Digit5 KeyR KeyT KeyF KeyG KeyV KeyB"], [0, 0, "AltLeft"],
  [1, 1, "Digit6 Digit7 KeyY KeyU KeyH KeyJ KeyN KeyM"], [1, 2, "Digit8 KeyI KeyK Comma"], [1, 3, "Digit9 KeyO KeyL Period"], [1, 4, "Digit0 Minus Equal Backspace KeyP BracketLeft BracketRight Backslash Semicolon Quote Enter Slash ShiftRight ControlRight ContextMenu MetaRight"], [1, 0, "Space AltRight"],
];
const FINGER = new Map(FINGERS.flatMap(([hand, finger, list]) => list.split(" ").map((c) => [c, [hand, finger] as const])));
export const fingerFor = (code: string): readonly [0 | 1, number] => FINGER.get(code) ?? [1, 4];
/** Resting keys of both hands, thumb first. */
export const HOME: [string[], string[]] = [["Space", "KeyF", "KeyD", "KeyS", "KeyA"], ["Space", "KeyJ", "KeyK", "KeyL", "Semicolon"]];

const CODES = [ROWS[0].slice(0, 13), ROWS[1].slice(1), ROWS[2].slice(1, 12), ROWS[3].slice(1, 11)].map((r) => r.map((k) => (typeof k === "string" ? k : k[0])));
const US = ["`1234567890-=", "qwertyuiop[]\\", "asdfghjkl;'", "zxcvbnm,./"];
/** What is printed on the keys, row by row, on the keyboard most people of each language own. */
const PRINT: Partial<Record<Locale, string[]>> = {
  de: ["^1234567890ß´", "qwertzuiopü+#", "asdfghjklöä", "yxcvbnm,.-"], fr: ["²&é\"'(-è_çà)=", "azertyuiop^$*", "qsdfghjklmù", "wxcvbn,;:!"], es: ["º1234567890'¡", "qwertyuiop`+ç", "asdfghjklñ´", "zxcvbnm,.-"], it: ["\\1234567890'ì", "qwertyuiopè+ù", "asdfghjklòà", "zxcvbnm,.-"],
  pt: ["'1234567890-=", "qwertyuiop´[]", "asdfghjklç~", "zxcvbnm,.;"], tr: ["\"1234567890*-", "qwertyuıopğü,", "asdfghjklşi", "zxcvbnmöç."], uk: ["'1234567890-=", "йцукенгшщзхї\\", "фівапролджє", "ячсмитьбю."], ko: ["`1234567890-=", "ㅂㅈㄷㄱㅅㅛㅕㅑㅐㅔ[]\\", "ㅁㄴㅇㄹㅎㅗㅓㅏㅣ;'", "ㅋㅌㅊㅍㅠㅜㅡ,./"],
};
/** Characters that need Shift, and the key they sit on. */
const SHIFTED: Partial<Record<Locale, Record<string, string>>> = { de: { "?": "ß" }, fr: { ".": ";", "?": ",", 1: "&", 2: "é", 3: "\"", 4: "'", 5: "(", 6: "-", 7: "è", 8: "_", 9: "ç", 0: "à" }, es: { "?": "'", "¿": "¡" }, it: { "?": "'", é: "è" }, pt: { "?": ";" }, tr: { "?": "*", "'": "2" }, uk: { "?": "7" }, ko: { "?": "/", ㅃ: "ㅂ", ㅉ: "ㅈ", ㄸ: "ㄷ", ㄲ: "ㄱ", ㅆ: "ㅅ", ㅒ: "ㅐ", ㅖ: "ㅔ" } };
/** Letters behind AltGr. */
const ALT: Partial<Record<Locale, Record<string, string>>> = { pl: { ą: "a", ć: "c", ę: "e", ł: "l", ń: "n", ó: "o", ś: "s", ź: "x", ż: "z" }, uk: { ґ: "г" } };
/** Accent keys that are pressed before the letter: accent, then the key and whether it needs Shift. */
const DEAD: Partial<Record<Locale, Record<string, [string, boolean]>>> = { es: { "\u0301": ["´", false], "\u0308": ["´", true] }, fr: { "\u0302": ["^", false], "\u0308": ["^", true] }, pt: { "\u0301": ["´", false], "\u0300": ["´", true], "\u0303": ["~", false], "\u0302": ["~", true] }, tr: { "\u0302": ["3", true] } };

/** Other keyboards of the same language. F is the one made for Turkish; schools and offices in Turkey teach it. */
export type Variant = "f";
const VARIANT: Record<Variant, string[]> = { f: ["+1234567890/-", "fgğıodrnhpqwx", "uieaütkmlyş", "jövcçzsb.,"] };

export interface Stroke { code: string; shift: boolean; alt: boolean }

export class Print {
  /** Character on each key. */
  readonly face = new Map<string, string>();
  private where = new Map<string, string>();
  readonly locale: Locale;
  /** Set for a keyboard someone wants to learn, whatever the computer thinks is connected: then only the place of a key counts. */
  readonly byPlace: boolean;
  constructor(locale: Locale, variant?: Variant) { this.locale = locale; this.byPlace = !!variant; const rows = variant ? VARIANT[variant] : PRINT[locale] ?? US; rows.forEach((row, r) => [...row].forEach((c, i) => this.learn(CODES[r][i], c))); }
  /** The real keyboard says something else is printed here: believe it. */
  learn(code: string, char: string) { const was = this.face.get(code); if (!code || was === char) return false; if (was && this.where.get(was) === code) this.where.delete(was); this.face.set(code, char); this.where.set(char, code); return true; }

  /** The keys to press for one character, in order. Empty when it can't be known (Chinese). */
  strokes(char: string): Stroke[] {
    if (char === " ") return [{ code: "Space", shift: false, alt: false }];
    const l = this.locale, lower = char.toLocaleLowerCase(l === "tr" ? "tr" : undefined), upper = lower !== char, find = (c: string, shift: boolean, alt = false): Stroke[] => { const code = this.where.get(c); return code ? [{ code, shift, alt }] : []; };
    if (l === "ko" && /[가-힣]/.test(char)) return [...jamo(char)].flatMap((c) => (SHIFTED.ko![c] ? find(SHIFTED.ko![c], true) : find(c, false)));
    if (this.where.has(lower)) return find(lower, upper);
    const shifted = SHIFTED[l]?.[lower] ?? (lower === "?" ? "/" : undefined); if (shifted) return find(shifted, true);
    const alt = ALT[l]?.[lower]; if (alt) return find(alt, upper, true);
    const [letter, accent] = lower.normalize("NFD"), dead = accent && DEAD[l]?.[accent]; if (dead) return [...find(dead[0], dead[1]), ...find(letter, upper)];
    return find(letter, upper);
  }
}

const LEAD = [..."ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ"], VOWEL = ["ㅏ", "ㅐ", "ㅑ", "ㅒ", "ㅓ", "ㅔ", "ㅕ", "ㅖ", "ㅗ", "ㅗㅏ", "ㅗㅐ", "ㅗㅣ", "ㅛ", "ㅜ", "ㅜㅓ", "ㅜㅔ", "ㅜㅣ", "ㅠ", "ㅡ", "ㅡㅣ", "ㅣ"], TAIL = ["", "ㄱ", "ㄲ", "ㄱㅅ", "ㄴ", "ㄴㅈ", "ㄴㅎ", "ㄷ", "ㄹ", "ㄹㄱ", "ㄹㅁ", "ㄹㅂ", "ㄹㅅ", "ㄹㅌ", "ㄹㅍ", "ㄹㅎ", "ㅁ", "ㅂ", "ㅂㅅ", "ㅅ", "ㅆ", "ㅇ", "ㅈ", "ㅊ", "ㅋ", "ㅌ", "ㅍ", "ㅎ"];
/** A Korean syllable as the keys that make it: 한 is ㅎ ㅏ ㄴ. */
export function jamo(char: string): string { const c = char.charCodeAt(0) - 0xac00; return c < 0 || c > 11171 ? char : LEAD[Math.floor(c / 588)] + VOWEL[Math.floor((c % 588) / 28)] + TAIL[c % 28]; }

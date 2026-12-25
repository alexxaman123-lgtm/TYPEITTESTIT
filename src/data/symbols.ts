import { fingerFor } from "../chrome/keys.ts";

/** Symbols on a US keyboard, with the key they sit on: first the ones without Shift, then the ones with it. */
const PLAIN: Record<string, string> = { "`": "Backquote", "-": "Minus", "=": "Equal", "[": "BracketLeft", "]": "BracketRight", "\\": "Backslash", ";": "Semicolon", "'": "Quote", ",": "Comma", ".": "Period", "/": "Slash" };
const SHIFTED: Record<string, string> = { "~": "Backquote", "!": "Digit1", "@": "Digit2", "#": "Digit3", $: "Digit4", "%": "Digit5", "^": "Digit6", "&": "Digit7", "*": "Digit8", "(": "Digit9", ")": "Digit0", _: "Minus", "+": "Equal", "{": "BracketLeft", "}": "BracketRight", "|": "Backslash", ":": "Semicolon", "\"": "Quote", "<": "Comma", ">": "Period", "?": "Slash" };
/** Percentage of the symbols in a text that take a little finger, for the key itself or for Shift. */
export function littleShare(text: string): number { let all = 0, little = 0; for (const c of text) { const key = PLAIN[c] ?? SHIFTED[c]; if (!key) continue; all++; if (SHIFTED[c] || fingerFor(key)[1] === 4) little++; } return all ? Math.round((100 * little) / all) : 0; }

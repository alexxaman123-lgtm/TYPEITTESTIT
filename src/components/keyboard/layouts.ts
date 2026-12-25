/** Full-size keyboards, measured in key units (1 = one letter key). */
export type LayoutId = "ansi" | "iso" | "jis";
export interface KeySpec { code: string; label: string; x: number; y: number; w: number; h: number; kana?: string }

export const BOARD = { width: 22.5, height: 6.5 };
const KANA: Record<string, string> = { Q: "た", W: "て", E: "い", R: "す", T: "か", Y: "ん", U: "な", I: "に", O: "ら", P: "せ", A: "ち", S: "と", D: "し", F: "は", G: "き", H: "く", J: "ま", K: "の", L: "り", Z: "つ", X: "さ", C: "そ", V: "ひ", B: "こ", N: "み", M: "も" };
type Row = Array<[code: string, label: string, w?: number, h?: number]>;

const built = new Map<LayoutId, KeySpec[]>();
export function keysFor(id: LayoutId): KeySpec[] { let keys = built.get(id); if (!keys) built.set(id, (keys = build(id))); return keys; }

function build(id: LayoutId): KeySpec[] {
  const out: KeySpec[] = [], jis = id === "jis", ansi = id === "ansi";
  const row = (x: number, y: number, keys: Row) => { for (const [code, label, w = 1, h = 1] of keys) { if (code) out.push({ code, label, x, y, w, h, kana: jis && code.startsWith("Key") ? KANA[label] : undefined }); x += w; } };
  const letters = (s: string): Row => [...s].map((c) => [`Key${c}`, c]);
  const f = (from: number): Row => [0, 1, 2, 3].map((i) => [`F${from + i}`, `F${from + i}`]);
  row(0, 0, [["Escape", "Esc"]]); row(2, 0, f(1)); row(6.5, 0, f(5)); row(11, 0, f(9)); row(15.25, 0, [["PrintScreen", "PrtSc"], ["ScrollLock", "ScrLk"], ["Pause", "Pause"]]);
  const digits: Row = [..."1234567890"].map((d) => [`Digit${d}`, d]);
  row(0, 1.5, [["Backquote", jis ? "半角/全角" : "`"], ...digits, ["Minus", "-"], ...(jis ? ([["Equal", "^"], ["IntlYen", "¥"], ["Backspace", "BS"]] as Row) : ([["Equal", "="], ["Backspace", "Backspace", 2]] as Row))]);
  row(0, 2.5, [["Tab", "Tab", 1.5], ...letters("QWERTYUIOP"), ["BracketLeft", jis ? "@" : "["], ["BracketRight", jis ? "[" : "]"], ...(ansi ? ([["Backslash", "\\", 1.5]] as Row) : [])]);
  row(0, 3.5, [["CapsLock", jis ? "英数" : "Caps", 1.75], ...letters("ASDFGHJKL"), ["Semicolon", ";"], ["Quote", jis ? ":" : "'"], ...(ansi ? ([["Enter", "Enter", 2.25]] as Row) : ([["Backslash", jis ? "]" : "#"]] as Row))]);
  if (!ansi) out.push({ code: "Enter", label: "Enter", x: 13.75, y: 2.5, w: 1.25, h: 2 }, { code: "Enter", label: "", x: 13.5, y: 2.5, w: 0.5, h: 1 });
  row(0, 4.5, [["ShiftLeft", "Shift", id === "iso" ? 1.25 : 2.25], ...(id === "iso" ? ([["IntlBackslash", "\\"]] as Row) : []), ...letters("ZXCVBNM"), ["Comma", ","], ["Period", "."], ["Slash", "/"], ...(jis ? ([["IntlRo", "\\"], ["ShiftRight", "Shift", 1.75]] as Row) : ([["ShiftRight", "Shift", 2.75]] as Row))]);
  row(0, 5.5, jis
    ? [["ControlLeft", "Ctrl", 1.25], ["MetaLeft", "Win"], ["AltLeft", "Alt", 1.25], ["NonConvert", "無変換", 1.25], ["Space", "", 3.5], ["Convert", "変換", 1.25], ["KanaMode", "かな", 1.25], ["AltRight", "Alt"], ["MetaRight", "Win"], ["ContextMenu", "Menu"], ["ControlRight", "Ctrl", 1.25]]
    : [["ControlLeft", "Ctrl", 1.25], ["MetaLeft", "Win", 1.25], ["AltLeft", "Alt", 1.25], ["Space", "", 6.25], ["AltRight", ansi ? "Alt" : "AltGr", 1.25], ["MetaRight", "Win", 1.25], ["ContextMenu", "Menu", 1.25], ["ControlRight", "Ctrl", 1.25]]);
  row(15.25, 1.5, [["Insert", "Ins"], ["Home", "Home"], ["PageUp", "PgUp"]]); row(15.25, 2.5, [["Delete", "Del"], ["End", "End"], ["PageDown", "PgDn"]]);
  row(16.25, 4.5, [["ArrowUp", "↑"]]); row(15.25, 5.5, [["ArrowLeft", "←"], ["ArrowDown", "↓"], ["ArrowRight", "→"]]);
  row(18.5, 1.5, [["NumLock", "Num"], ["NumpadDivide", "/"], ["NumpadMultiply", "*"], ["NumpadSubtract", "-"]]); row(18.5, 2.5, [["Numpad7", "7"], ["Numpad8", "8"], ["Numpad9", "9"], ["NumpadAdd", "+", 1, 2]]); row(18.5, 3.5, [["Numpad4", "4"], ["Numpad5", "5"], ["Numpad6", "6"]]); row(18.5, 4.5, [["Numpad1", "1"], ["Numpad2", "2"], ["Numpad3", "3"], ["NumpadEnter", "Enter", 1, 2]]); row(18.5, 5.5, [["Numpad0", "0", 2], ["NumpadDecimal", "."]]);
  return out;
}
/** Names browsers use for the same physical key on different systems. */
export const ALIAS: Record<string, string> = { OSLeft: "MetaLeft", OSRight: "MetaRight", Lang1: "KanaMode", Lang2: "NonConvert", NumpadComma: "NumpadDecimal" };

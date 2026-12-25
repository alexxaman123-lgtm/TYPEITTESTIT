import { fingerFor, type Print } from "../../chrome/keys";

const ROWS = [
  ["Digit1", "Digit2", "Digit3", "Digit4", "Digit5", "Digit6", "Digit7", "Digit8", "Digit9", "Digit0", "Minus", "Equal"],
  ["KeyQ", "KeyW", "KeyE", "KeyR", "KeyT", "KeyY", "KeyU", "KeyI", "KeyO", "KeyP", "BracketLeft", "BracketRight"],
  ["KeyA", "KeyS", "KeyD", "KeyF", "KeyG", "KeyH", "KeyJ", "KeyK", "KeyL", "Semicolon", "Quote", "Backslash"],
  ["KeyZ", "KeyX", "KeyC", "KeyV", "KeyB", "KeyN", "KeyM", "Comma", "Period", "Slash"],
];

/** A flat keyboard, shaded by finger. `next` is the key to press; keys outside `known` step back. */
export default function KeyMap({ print, next, shift, known, label }: { print: Print; next?: string | null; shift?: boolean; known?: Set<string>; label?: string }) {
  return (
    <div className="keymap" role={label ? "img" : undefined} aria-label={label} aria-hidden={label ? undefined : "true"}>
      {ROWS.map((row, r) => <div key={r} style={{ "--row": r } as Record<string, number>}>{row.map((code) => {
        const [hand, finger] = fingerFor(code), face = print.face.get(code) ?? "";
        return <span key={code} className={`f${finger} h${hand}${code === next ? " now" : ""}${known && !known.has(code) ? " later" : ""}${code === "KeyF" || code === "KeyJ" ? " bump" : ""}`}>{face === "ß" ? face : face.toLocaleUpperCase(print.locale === "tr" ? "tr" : undefined)}</span>;
      })}</div>)}
      <div className="keymap-space"><span className={`h0 f4${shift ? " now" : " later"}`}>⇧</span><span className={`f0${next === "Space" ? " now" : ""}`} /></div>
    </div>
  );
}

import { useEffect, useRef, useState } from "react";
import { sounds } from "../../audio/engine";
import type { KeyboardUi } from "../../i18n/keyboard";
import { ALIAS, BOARD, keysFor, type LayoutId } from "./layouts";

/** A key firing again this soon after it was released is a faulty switch, not a finger. */
const CHATTER_MS = 40;
const STORE = "goattype:keyboard:v1";
type LockableNavigator = Navigator & { keyboard?: { lock?: () => Promise<void>; unlock?: () => void; getLayoutMap?: () => Promise<Map<string, string>> } };

export default function KeyboardLab({ t, first }: { t: KeyboardUi; first: LayoutId }) {
  const [layout, setLayout] = useState<LayoutId>(first), [down, setDown] = useState<Set<string>>(new Set()), [tested, setTested] = useState<Set<string>>(new Set()), [chatter, setChatter] = useState<Map<string, number>>(new Map());
  const [last, setLast] = useState<{ key: string; code: string } | null>(null), [held, setHeld] = useState<number | null>(null), [most, setMost] = useState(0), [full, setFull] = useState(false), [legends, setLegends] = useState<Map<string, string> | null>(null);
  const shell = useRef<HTMLDivElement>(null), board = useRef<HTMLDivElement>(null), pressed = useRef(new Map<string, number>()), released = useRef(new Map<string, number>()), state = useRef({ full: false });
  const keys = keysFor(layout), codes = new Set(keys.map((k) => k.code)), done = [...tested].filter((c) => codes.has(c)).length;

  useEffect(() => {
    const saved = localStorage.getItem(STORE); if (saved === "ansi" || saved === "iso" || saved === "jis") setLayout(saved);
    // Chrome and Edge can tell us what is really printed on this keyboard.
    void (navigator as LockableNavigator).keyboard?.getLayoutMap?.().then((m) => setLegends(new Map(m))).catch(() => undefined);
  }, []);

  const leave = async () => { state.current.full = false; setFull(false); document.body.style.overflow = ""; (navigator as LockableNavigator).keyboard?.unlock?.(); if (document.fullscreenElement) await document.exitFullscreen().catch(() => undefined); };

  useEffect(() => {
    const watching = (e: KeyboardEvent) => {
      if (state.current.full) return true;
      const el = document.activeElement as HTMLElement | null; if (el?.matches("input,textarea,select,[contenteditable]") || document.querySelector("[data-modal]")) return false;
      const r = shell.current!.getBoundingClientRect(); return r.bottom > 80 && r.top < window.innerHeight - 80 && !(el?.matches("button,a,summary") && (e.key === "Enter" || e.key === " "));
    };
    const captured = () => state.current.full || document.activeElement === board.current;
    const mark = (code: string, key: string) => { setTested((s) => (s.has(code) ? s : new Set(s).add(code))); setLast({ key: key === " " ? "Space" : key, code }); };
    const onDown = (e: KeyboardEvent) => {
      if (!watching(e)) return;
      const code = ALIAS[e.code] ?? (e.code || e.key), now = e.timeStamp; // when the key moved, not when we got round to it
      // On the page, leave browser shortcuts and Tab alone; once the keyboard is focused, take everything we can.
      if (captured() || (!e.ctrlKey && !e.metaKey && !e.altKey && !/^(Tab|F\d+|Escape|Enter)$/.test(e.key))) e.preventDefault();
      if (e.repeat) return;
      const up = released.current.get(code); if (up !== undefined && now - up < CHATTER_MS) setChatter((m) => new Map(m).set(code, (m.get(code) ?? 0) + 1));
      pressed.current.set(code, now); setDown(new Set(pressed.current.keys())); setMost((n) => Math.max(n, pressed.current.size)); mark(code, e.key);
      if (sounds.settings.on) sounds.key(e.key.length === 1 ? e.key : code);
      if (code === "Escape") { if (state.current.full) void leave(); else board.current?.blur(); }
    };
    const onUp = (e: KeyboardEvent) => {
      const code = ALIAS[e.code] ?? (e.code || e.key), at = pressed.current.get(code), now = e.timeStamp; if (at === undefined && !watching(e)) return;
      if (captured()) e.preventDefault();
      if (at !== undefined) setHeld(Math.round(now - at)); else mark(code, e.key); // Print Screen often reports only its release.
      pressed.current.delete(code); released.current.set(code, now); setDown(new Set(pressed.current.keys()));
    };
    const clear = () => { pressed.current.clear(); setDown(new Set()); };
    const onFull = () => { if (!document.fullscreenElement && state.current.full) { state.current.full = false; setFull(false); (navigator as LockableNavigator).keyboard?.unlock?.(); document.body.style.overflow = ""; } };
    window.addEventListener("keydown", onDown); window.addEventListener("keyup", onUp); window.addEventListener("blur", clear); document.addEventListener("fullscreenchange", onFull);
    return () => { window.removeEventListener("keydown", onDown); window.removeEventListener("keyup", onUp); window.removeEventListener("blur", clear); document.removeEventListener("fullscreenchange", onFull); };
  }, []);

  const enter = async () => { state.current.full = true; setFull(true); document.body.style.overflow = "hidden"; try { await shell.current!.requestFullscreen(); await (navigator as LockableNavigator).keyboard?.lock?.(); } catch { /* still captures what the browser allows */ } board.current?.focus({ preventScroll: true }); };
  const reset = () => { pressed.current.clear(); released.current.clear(); setDown(new Set()); setTested(new Set()); setChatter(new Map()); setLast(null); setHeld(null); setMost(0); };
  const legend = (code: string, label: string) => { const real = layout !== "jis" ? legends?.get(code) : undefined; return real && real.length === 1 ? real.toUpperCase() : label; };
  const doubles = [...chatter.values()].reduce((a, b) => a + b, 0);

  return (
    <div ref={shell} className={full ? "kb-full" : "kb wide"}>
      <div>
        <div className="kb-bar">
          <div className="seg" role="radiogroup" aria-label={t.layout}><span className="seg-name">{t.layout}</span>{([["ansi", "US"], ["iso", "ISO"], ["jis", t.jis]] as Array<[LayoutId, string]>).map(([id, name]) => <button key={id} type="button" role="radio" aria-checked={layout === id} onClick={() => { setLayout(id); try { localStorage.setItem(STORE, id); } catch { /* storage blocked */ } }}>{name}</button>)}</div>
          <div className="actions" style={{ marginTop: 0 }}><button type="button" className="key" onClick={reset}>{t.reset}</button><button type="button" className="key key-main" onClick={() => void (full ? leave() : enter())}>{full ? t.leave : t.capture}</button></div>
        </div>
        <dl className="kb-stats" aria-live="polite">
          <div><dt>{t.tested}</dt><dd>{done} / {codes.size}</dd></div><div><dt>{t.last}</dt><dd>{last ? legend(last.code, last.key) : "–"}</dd></div><div><dt>{t.code}</dt><dd>{last?.code ?? "–"}</dd></div>
          <div><dt>{t.held}</dt><dd>{held === null ? "–" : `${held} ms`}</dd></div><div><dt>{t.most}</dt><dd>{most || "–"}</dd></div><div className={doubles ? "warn" : ""}><dt>{t.doubles}</dt><dd>{doubles}</dd></div>
        </dl>
        <div className="kb-scroll">
          <div ref={board} className="kb-board" tabIndex={0} role="application" aria-label={t.boardLabel} data-keys="" onPointerDown={() => sounds.unlock()}>
            <div className="kb-keys" style={{ aspectRatio: `${BOARD.width} / ${BOARD.height}` }}>
              {keys.map((k, i) => <div key={`${k.code}${i}`} className={`kb-key${down.has(k.code) ? " down" : tested.has(k.code) ? " tested" : ""}${chatter.has(k.code) ? " chatter" : ""}`} style={{ left: `${(k.x / BOARD.width) * 100}%`, top: `${(k.y / BOARD.height) * 100}%`, width: `${(k.w / BOARD.width) * 100}%`, height: `${(k.h / BOARD.height) * 100}%`, zIndex: k.label ? 1 : 0 }}><span>{legend(k.code, k.label)}{k.kana && <small>{k.kana}</small>}</span></div>)}
            </div>
          </div>
        </div>
        <div className="kb-progress" role="progressbar" aria-valuemin={0} aria-valuemax={codes.size} aria-valuenow={done} aria-label={t.tested}><span style={{ transform: `scaleX(${done / codes.size})` }} /></div>
        <p className="kb-note">{full ? t.escHint : t.focusHint}</p>
      </div>
    </div>
  );
}

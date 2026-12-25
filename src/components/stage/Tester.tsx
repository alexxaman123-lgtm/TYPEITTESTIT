import { useCallback, useEffect, useRef, useState } from "react";
import { DIFFICULTIES, loadPack, type Difficulty } from "../../data/packs/types";
import { Session, type InputMode, type TestScore } from "../../engine/session";
import { koreanStrokes, TIERS, tierFor, accuracy } from "../../engine/scoring";
import { LoopStream, splitClauses, TextStream, type Token } from "../../engine/stream";
import { ACCENTED, BARE, barePack, plainPack } from "../../engine/plain";
import { sounds } from "../../audio/engine";
import type { UiStrings } from "../../i18n/ui";
import type { Locale } from "../../lib/i18n";
import { bestFor, rememberRun, saveRun, type Best, type RunSetup } from "../../lib/runs";
import { Night } from "../../scene/night";
import { savedWorld } from "../../worlds";
import Lenses from "./Lenses";
import { animate } from "../../scene/ticker";
import type { default as ResultsView } from "./Results";
import { Hud } from "./hud";
import SoundMenu from "./SoundMenu";
import { TextView } from "./view";

interface Props {
  locale: Locale;
  t: UiStrings;
  soundNames: Record<string, string>;
  languages: Array<{ code: Locale; name: string }>;
  durations: Array<{ seconds: number; label: string }>;
  leaderboardHref: string;
  leaderboardLabel: string;
  /** First words, rendered on the server so there is something to read at once. */
  initial: string[];
  /** Pages such as "1 minute typing test" open with their own length. */
  preset?: number;
  /** Pages about another language start in that one. */
  language?: Locale;
  /** Small letters and no punctuation, as in some official exams. */
  bare?: boolean;
  /** A text to start with instead of one of ours. */
  own?: string;
}
interface Settings extends RunSetup { flow: boolean; ghost: boolean; guide: boolean; board: boolean; /** Type without accents. */ plain: boolean; /** No capitals, no punctuation. */ lower: boolean }
type Status = "idle" | "running" | "done";
interface Outcome { score: TestScore; setup: RunSetup; previous: Best | null; isBest: boolean; saved: "saved" | "guest" | "failed" | "skipped" | null }

const STORE = "goattype:setup:v1";
const SENTINEL = " ";
/** Before a test the goat gallops by itself; from the first key on, you are the one who makes it run. */
const HERO_PACE = 76;
const CALM = { flow: true, ghost: false, guide: true, board: true, plain: false, lower: false };
const CODES: Record<string, string> = { Minus: "-", Comma: ",", Period: ".", Slash: "/", BracketLeft: "[", BracketRight: "]", Space: " " };
const typeable = (e: KeyboardEvent) => (e.key.length === 1 ? e.key : /^Key[A-Z]$/.test(e.code) ? e.code[3].toLowerCase() : /^Digit\d$/.test(e.code) ? e.code[5] : CODES[e.code] ?? "");
const onlyTouch = () => window.matchMedia("(pointer: coarse)").matches && !window.matchMedia("(any-pointer: fine)").matches;
const cjk = /[\u3040-\u30ff\u4e00-\u9fff]/;
/** Phones like to write curly quotes. Our texts have straight ones, and it is the same key. */
const straight = (text: string) => text.replace(/[‘’ʼ]/g, "'").replace(/[“”]/g, "\"");

function restore(locale: Locale, languages: Props["languages"], durations: Props["durations"], preset?: number): Settings {
  const base: Settings = { language: locale, kind: "text", difficulty: "easy", seconds: preset ?? 60, ...CALM };
  try {
    const saved = JSON.parse(localStorage.getItem(STORE) ?? "null") as Partial<Settings> | null;
    const old = JSON.parse(localStorage.getItem("typeittestit:prefs") ?? "null") as { difficulty?: Difficulty; duration?: number } | null;
    const from = saved ?? (old ? { difficulty: old.difficulty, seconds: old.duration } : {});
    if (DIFFICULTIES.includes(from.difficulty as Difficulty)) base.difficulty = from.difficulty!;
    if (!preset && durations.some((d) => d.seconds === from.seconds)) base.seconds = from.seconds!;
    if (saved) { base.flow = saved.flow !== false; base.ghost = saved.ghost === true; base.board = saved.board !== false; base.guide = saved.guide !== false; base.plain = saved.plain === true; base.lower = saved.lower === true; if (saved.kind === "words") base.kind = "words"; }
  } catch { /* storage blocked */ }
  return languages.some((l) => l.code === base.language) ? base : { ...base, language: "en" };
}

export default function Tester({ locale, t, soundNames, languages, durations, leaderboardHref, leaderboardLabel, initial, preset, language, bare, own }: Props) {
  const [settings, setSettings] = useState<Settings>({ language: language ?? locale, kind: "text", difficulty: "easy", seconds: preset ?? 60, ...CALM });
  const [status, setStatus] = useState<Status>("idle"), [outcome, setOutcome] = useState<Outcome | null>(null), [custom, setCustom] = useState(false), [draft, setDraft] = useState(""), [focused, setFocused] = useState(false), [touch, setTouch] = useState(false), [live, setLive] = useState(false), [Results, setResults] = useState<typeof ResultsView | null>(null);
  const shell = useRef<HTMLDivElement>(null), canvas = useRef<HTMLCanvasElement>(null), area = useRef<HTMLDivElement>(null), input = useRef<HTMLInputElement>(null);
  const clock = useRef<HTMLElement>(null), speed = useRef<HTMLElement>(null), right = useRef<HTMLElement>(null), bar = useRef<HTMLElement>(null), desk = useRef<HTMLDivElement>(null), board = useRef<HTMLCanvasElement>(null), hud = useRef<Hud | null>(null);
  const session = useRef<Session | null>(null), view = useRef<TextView | null>(null), scene = useRef<Night | null>(null), state = useRef<Status>("idle"), conf = useRef(settings), text = useRef(""), best = useRef<Best | null>(null), used = useRef(0), pushed = useRef(0), job = useRef(0), composing = useRef(false), calm = useRef(0);

  /** While someone types, the line of text sits a little below the middle and everything above it belongs to the keyboard. */
  const arrange = useCallback(() => {
    const el = desk.current, box = el?.parentElement, frame = shell.current; if (!el || !box || !frame) return;
    const typing = state.current === "running", roomy = typing && conf.current.board && !!hud.current?.ready && Hud.fits(), rest = box.offsetTop, goal = roomy ? Math.max(290, Math.min(620, window.innerHeight * 0.53)) : rest;
    frame.style.setProperty("--shift", `${Math.round(goal - rest)}px`); if (typing) { el.style.setProperty("--room", `${Math.round(goal)}px`); el.classList.toggle("is-slim", !roomy); } hud.current?.show(roomy);
  }, []);

  const go = useCallback((next: Status) => { state.current = next; setStatus(next); document.documentElement.toggleAttribute("data-run", next === "running"); }, []);

  /** Prepare a new run. `again` repeats the text just typed. */
  const reset = useCallback(async (again = false) => {
    const ticket = ++job.current, s = conf.current, before = again ? session.current?.tokens.slice() : undefined;
    const loaded = s.kind === "text" || s.kind === "words" ? await loadPack(s.language) : null, letters = loaded && s.plain && !bare && ACCENTED.has(s.language) ? plainPack(loaded, s.language) : loaded, pack = letters && (bare || s.lower) && BARE.has(s.language) ? barePack(letters, s.language) : letters;
    if (ticket !== job.current) return;
    const asian = s.kind === "custom" && cjk.test(text.current) && !/\s/.test(text.current.trim().slice(0, 40));
    const mode: InputMode = s.kind === "free" ? "free" : s.kind === "custom" ? (asian ? "joined" : "spaced") : s.language === "ja" ? (onlyTouch() ? "kana" : "romaji") : s.language === "zh" ? "joined" : "spaced";
    const source: { take: (n: number) => Token[] } = pack ? new TextStream(pack, { difficulty: s.difficulty, kind: s.kind as "text" | "words", script: s.language === "ja" ? "japanese" : s.language === "zh" ? "clauses" : "spaced" }) : asian ? { take: (n) => Array.from({ length: Math.ceil(n / 8) }, () => splitClauses(text.current.trim()).map((c) => ({ text: c }))).flat() } : new LoopStream(text.current);
    session.current = new Session({ mode, seconds: s.seconds, weigh: s.language === "ko" ? koreanStrokes : undefined, more: (n) => (before?.length ? before.splice(0, n) : source.take(n)) });
    used.current = pushed.current = 0; composing.current = false; best.current = bestFor(s);
    setOutcome(null); go("idle"); arrange(); hud.current?.speak(s.language); if (s.board) hud.current?.prepare(); scene.current?.run(false); scene.current?.setRank(0); if (scene.current) scene.current.cruise = HERO_PACE;
    if (input.current) input.current.value = SENTINEL;
    if (!view.current || view.current.flow !== s.flow) { view.current?.destroy(); view.current = new TextView(area.current!, s.flow); }
    area.current!.classList.toggle("no-guide", !s.guide);
    view.current.compose(""); view.current.show(session.current);
    area.current!.classList.remove("fresh"); void area.current!.offsetWidth; area.current!.classList.add("fresh");
    if (clock.current) clock.current.textContent = String(s.seconds); if (bar.current) bar.current.style.transform = "scaleX(1)";
    setLive(true);
    hud.current?.update(session.current, "");
  }, [arrange, bare, go]);

  const change = useCallback((patch: Partial<Settings>) => {
    conf.current = { ...conf.current, ...patch }; setSettings(conf.current);
    try { localStorage.setItem(STORE, JSON.stringify(conf.current)); } catch { /* storage blocked */ }
    void reset();
  }, [reset]);

  /** The results screen arrives while the test is running; if that failed, it is asked for again at the end. */
  const results = useCallback(() => { void import("./Results").then((m) => setResults(() => m.default)).catch(() => undefined); }, []);

  const finish = useCallback(() => {
    const s = session.current; if (!s) return;
    const score = s.score(), setup: RunSetup = { language: conf.current.language, kind: conf.current.kind, difficulty: conf.current.difficulty, seconds: conf.current.seconds };
    // Two keys and Escape is not a test: just start over.
    if (!score.complete && score.correctKeys + score.wrongKeys < 12) { void reset(true); return; }
    const { previous, isBest } = rememberRun(setup, score); window.dispatchEvent(new CustomEvent("goat:run", { detail: { score, setup } }));
    results(); go("done"); arrange(); input.current?.blur(); if (scene.current) scene.current.cruise = 0; scene.current?.setRank(score.wpm); scene.current?.run(false); if (isBest) scene.current?.celebrate();
    sounds.result(TIERS.indexOf(tierFor(score.wpm)));
    setOutcome({ score, setup, previous, isBest, saved: null });
    void saveRun(setup, score).then((saved) => setOutcome((o) => (o && o.score === score ? { ...o, saved } : o)));
    shell.current?.closest("[data-stage]")?.scrollIntoView({ block: "start", behavior: "auto" });
  }, [arrange, go, reset, results]);

  const began = useCallback(() => {
    if (state.current !== "idle" || session.current?.status !== "running") return;
    results(); go("running"); arrange(); scene.current?.run(true); scene.current?.setGhost(conf.current.ghost && best.current ? 0 : null);
  }, [arrange, go, results]);

  const react = useCallback((verdict: "ok" | "wrong" | "word" | "same", char: string) => {
    began(); view.current?.update(verdict);
    // The test stays where it is, whatever the browser scrolls while you type.
    const top = (shell.current?.closest("[data-stage]") as HTMLElement | null)?.offsetTop ?? 0; if (Math.abs(window.scrollY - top) > 4) window.scrollTo({ top, behavior: "instant" });
    // Every key press pushes the goat; a wrong one makes it stumble instead.
    const s = session.current, keys = s ? s.correctKeys + s.wrongKeys : 0;
    for (let n = Math.min(4, keys - pushed.current); n > 0; n--) scene.current?.push(verdict !== "wrong");
    pushed.current = keys;
    if (s) hud.current?.update(s, s.value); if (verdict === "word") scene.current?.word();
    if (verdict === "wrong") { sounds.error(); hud.current?.flaw(); scene.current?.trip(); if (sounds.settings.error === "off") sounds.key(char); } else if (verdict !== "same") sounds.key(char);
  }, [began]);

  // --- typing with the browser's own text input -----------------------------
  const onInput = () => {
    const s = session.current, el = input.current; if (!s || !el || state.current === "done") return;
    let raw = straight(el.value); const busy = composing.current, held = SENTINEL + s.value;
    // Typed in front of the text instead of behind it: read it as if the caret had been where it belongs.
    if (!busy && !raw.startsWith(SENTINEL) && raw.length > held.length && raw.endsWith(held)) raw = held + raw.slice(0, raw.length - held.length);
    if (!raw.length) { if (s.value.length) { s.setValue(""); view.current?.update("same"); } else if (s.back()) view.current?.update("same"); el.value = SENTINEL + s.value; hud.current?.update(s, s.value); return; }
    if (busy && s.mode === "joined") scene.current?.push(); // pinyin on the way to a character is typing too
    let rest = (raw.startsWith(SENTINEL) ? raw.slice(1) : raw).slice(used.current);
    const spaced = s.mode === "spaced" || s.mode === "free";
    while (true) {
      const gap = spaced ? rest.search(/[\s\u3000]/) : -1, part = gap < 0 ? rest : rest.slice(0, gap);
      const verdict = s.setValue(part, busy && gap < 0), char = part[part.length - 1] ?? " ";
      if (verdict === "word") { const size = s.mode === "kana" ? (s.tokens[s.index - 1].reading ?? "").length : part.length; react("word", char); if (busy) used.current += size; rest = rest.slice(size); if (!rest.length) break; continue; }
      if (gap < 0) { if (verdict !== "same") react(verdict, char); else { began(); view.current?.update("same"); } break; }
      const clean = s.space(); if (clean === null) { rest = rest.slice(gap + 1); if (!rest) break; continue; }
      react(clean ? "word" : "wrong", " "); rest = rest.slice(gap + 1); if (!rest) break;
    }
    view.current?.compose(busy && s.mode !== "kana" ? rest.slice(-12) : ""); hud.current?.update(s, busy ? rest : s.value);
    if (!busy) { used.current = 0; const want = SENTINEL + s.value; if (el.value !== want) el.value = want; }
  };

  // --- keys that work anywhere on the page ----------------------------------
  useEffect(() => {
    const busyElsewhere = () => { const a = document.activeElement as HTMLElement | null; return !!document.querySelector("[data-modal]") || (!!a && a !== input.current && a.matches("input,textarea,select,[contenteditable],[data-keys]")); };
    const onKey = (e: KeyboardEvent) => {
      const s = session.current; if (!s || e.defaultPrevented || busyElsewhere()) return;
      if (state.current !== "idle" && e.key === "Tab" && !e.ctrlKey && !e.altKey) { e.preventDefault(); void reset(); return; }
      if (state.current === "running" && e.key === "Escape") { e.preventDefault(); s.stop(); finish(); return; }
      if (state.current === "done" || e.ctrlKey || e.metaKey || e.altKey) return;
      const char = typeable(e); if (!char) return;
      const stage = shell.current?.closest("[data-stage]")?.getBoundingClientRect(), onStage = !!stage && stage.bottom > window.innerHeight * 0.45;
      const active = document.activeElement as HTMLElement | null, onControl = !!active?.matches("button,a,summary");
      if (s.mode === "romaji") {
        if (!onStage || e.repeat || (onControl && char === " ")) return;
        if (char === " " && s.matcher?.rest[0] !== " ") { if (state.current === "running") e.preventDefault(); return; }
        e.preventDefault(); react(s.key(char), char);
      } else if (active !== input.current && onStage && char !== " ") input.current?.focus({ preventScroll: true });
    };
    // Buttons elsewhere on the page can hand over a text to practise.
    const onText = (e: Event) => {
      const next = (e as CustomEvent<string>).detail; if (typeof next !== "string" || next.trim().length < 20) return;
      text.current = next; setDraft(next); setCustom(false); change({ kind: "custom" }); shell.current?.closest("[data-stage]")?.scrollIntoView({ block: "start", behavior: "auto" }); if (!onlyTouch()) input.current?.focus({ preventScroll: true });
    };
    window.addEventListener("keydown", onKey); window.addEventListener("goat:text", onText); return () => { window.removeEventListener("keydown", onKey); window.removeEventListener("goat:text", onText); };
  }, [change, finish, react, reset]);

  // --- start up -------------------------------------------------------------
  useEffect(() => {
    conf.current = restore(language ?? locale, languages, durations, preset); if (own) { text.current = own; conf.current.kind = "custom"; } setSettings(conf.current); setTouch(onlyTouch());
    const stage = shell.current!.closest<HTMLElement>("[data-stage]")!, night = (scene.current = new Night(canvas.current!, { cruise: HERO_PACE, veil: () => {
      const el = area.current, box = canvas.current; if (!el || !box || state.current === "done" || !el.offsetParent) return null;
      const r = el.getBoundingClientRect(), flow = conf.current.flow; return { y: r.top - box.getBoundingClientRect().top + r.height * (flow ? 0.42 : 0.5), h: r.height * (flow ? 0.7 : 0.9), bottom: ((flow && el.querySelector(".caret")?.getBoundingClientRect().bottom) || r.bottom + 24) - box.getBoundingClientRect().top };
    } }));
    void night.setWorld(savedWorld());
    hud.current = new Hud(board.current!, conf.current.language, () => { if (state.current === "running") arrange(); const s = session.current; if (s) hud.current?.update(s, s.value); });
    void reset().then(() => { if (!onlyTouch() && conf.current.language !== "ja" && window.scrollY < 40 && !window.location.hash) input.current?.focus({ preventScroll: true }); });
    let shown = 0;
    const stop = animate(stage, (_dt, now) => {
      const s = session.current; if (!s || state.current !== "running") return;
      if (s.tick()) { finish(); return; }
      if (clock.current) { const left = String(Math.ceil(s.remaining)); if (clock.current.textContent !== left) clock.current.textContent = left; }
      if (bar.current) bar.current.style.transform = `scaleX(${(s.remaining / s.seconds).toFixed(4)})`;
      if (now - shown > 0.25) {
        shown = now; const wpm = s.speed();
        if (speed.current) speed.current.textContent = s.elapsed > 1.2 ? String(Math.round(wpm)) : "0";
        // The goat turns to chrome and gold with the number on screen, once it has settled.
        if (s.elapsed > 2) { night.setRank(wpm); window.dispatchEvent(new CustomEvent("goat:pace", { detail: wpm })); }
        if (right.current) right.current.textContent = `${Math.round(accuracy(s.correctKeys, s.wrongKeys))}%`;
        if (conf.current.ghost && best.current) night.setGhost(((best.current.wpm - wpm) / 60) * s.elapsed);
      }
    });
    // Mouse resting: get it and the buttons out of the way.
    const stir = (e: PointerEvent) => { const el = shell.current; if (e.pointerType === "touch" || state.current !== "running" || !el) return; el.toggleAttribute("data-stir", true); window.clearTimeout(calm.current); calm.current = window.setTimeout(() => el.removeAttribute("data-stir"), 1400); };
    stage.addEventListener("pointermove", stir, { passive: true });
    const onScroll = () => {
      const r = stage.getBoundingClientRect(); if (r.bottom > 0) night.setScroll(Math.min(1, Math.max(0, -r.top / Math.max(1, r.height))));
      // Read on below, and the keys belong to the page again. Back up here, the next letter returns to the test.
      if (state.current === "idle" && r.bottom < window.innerHeight * 0.45 && document.activeElement === input.current) input.current?.blur();
    };
    const onResize = () => { if (state.current === "running") arrange(); };
    window.addEventListener("scroll", onScroll, { passive: true }); window.addEventListener("resize", onResize);
    return () => { stop(); window.clearTimeout(calm.current); stage.removeEventListener("pointermove", stir); window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onResize); night.destroy(); scene.current = null; hud.current?.destroy(); hud.current = null; view.current?.destroy(); view.current = null; document.documentElement.removeAttribute("data-run"); };
    // Runs once: everything it touches lives in refs.
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  // Phone keyboard open: fit the stage into what is left of the screen.
  useEffect(() => {
    const screen = window.visualViewport, root = document.documentElement; if (!focused || !screen || !onlyTouch()) return;
    const fit = () => {
      const open = screen.height < window.innerHeight - 110; root.toggleAttribute("data-kbd", open); root.style.setProperty("--vvh", `${Math.round(screen.height)}px`);
      if (open) window.scrollTo({ top: (shell.current?.closest("[data-stage]") as HTMLElement | null)?.offsetTop ?? 0, behavior: "auto" });
    };
    fit(); screen.addEventListener("resize", fit);
    return () => { screen.removeEventListener("resize", fit); root.removeAttribute("data-kbd"); root.style.removeProperty("--vvh"); };
  }, [focused]);

  // The caret belongs at the end, wherever someone tapped.
  const pin = () => { const el = input.current; if (el && !composing.current && (el.selectionStart !== el.value.length || el.selectionEnd !== el.value.length)) el.setSelectionRange(el.value.length, el.value.length); };
  const focusText = () => { sounds.unlock(); if (state.current === "done") return; if (session.current?.mode === "romaji") area.current?.focus({ preventScroll: true }); else input.current?.focus({ preventScroll: true }); };
  const group = <T extends string | number>(label: string, value: T, options: Array<[T, string]>, pick: (v: T) => void) => (
    <div className="seg" role="radiogroup" aria-label={label}>{options.map(([v, name]) => <button key={String(v)} type="button" role="radio" aria-checked={v === value} onClick={() => pick(v)}>{name}</button>)}</div>
  );

  return (
    <div ref={shell} className="tester" data-status={status}>
      <canvas ref={canvas} className="scene" aria-hidden="true" />
      <div className="setup" aria-label={t.settings}>
        <div className="setup-strip">
        {group(t.duration, settings.seconds, durations.map((d) => [d.seconds, d.label]), (seconds) => change({ seconds }))}
        {group(t.difficulty, settings.difficulty, DIFFICULTIES.map((d) => [d, t[d]]), (difficulty) => change({ difficulty }))}
        {group(t.kindText, custom || settings.kind === "free" ? "custom" : settings.kind, [["text", t.kindText], ["words", t.kindWords], ["custom", t.kindCustom]], (kind) => { if (kind === "custom") setCustom(true); else { setCustom(false); change({ kind: kind as "text" | "words" }); } })}
        </div>
        <div className="setup-more">
          <label className="pick"><span className="sr-only">{t.langTitle}</span><select value={settings.language} onChange={(e) => change({ language: e.currentTarget.value as Locale })}>{languages.map((l) => <option key={l.code} value={l.code}>{l.name}</option>)}</select></label>
          <SoundMenu t={t} names={soundNames} />
          <details className="menu"><summary>{t.settings}</summary><div className="menu-body">
            <p>{t.view}</p>{group(t.view, settings.flow ? "flow" : "lines", [["flow", t.viewFlow], ["lines", t.viewLines]], (v) => change({ flow: v === "flow" }))}
            {!touch && <label className="check"><input type="checkbox" checked={settings.board} onChange={(e) => change({ board: e.currentTarget.checked })} />{t.board3d}</label>}
            <label className="check"><input type="checkbox" checked={settings.ghost} onChange={(e) => change({ ghost: e.currentTarget.checked })} />{t.ghost}</label>
            {ACCENTED.has(settings.language) && <label className="check"><input type="checkbox" checked={settings.plain} onChange={(e) => change({ plain: e.currentTarget.checked })} />{t.plain}</label>}
            {!bare && BARE.has(settings.language) && <label className="check"><input type="checkbox" checked={settings.lower} onChange={(e) => change({ lower: e.currentTarget.checked })} />{settings.language === "ko" && locale === "ko" ? t.bareKo : t.bare}</label>}
            {settings.language === "ja" && <label className="check"><input type="checkbox" checked={settings.guide} onChange={(e) => change({ guide: e.currentTarget.checked })} />{t.romajiGuide}</label>}
          </div></details>
        </div>
      </div>

      {custom && (
        <form className="custom panel" onSubmit={(e) => { e.preventDefault(); if (draft.trim().length < 20) return; text.current = draft; setCustom(false); change({ kind: "custom" }); focusText(); }}>
          <p>{t.customIntro}</p>
          <textarea value={draft} onInput={(e) => setDraft((e.target as HTMLTextAreaElement).value)} rows={5} maxLength={20000} placeholder={t.pastePlaceholder} aria-label={t.customAria} />
          <div className="actions"><button type="submit" className="key key-main" disabled={draft.trim().length < 20}>{t.useThisText}</button><button type="button" className="key" onClick={() => { setCustom(false); change({ kind: "free" }); focusText(); }}>{t.freeTyping}</button><button type="button" className="link" onClick={() => setCustom(false)}>{t.cancel}</button></div>
        </form>
      )}

      <div className={`typing${focused ? " is-focused" : ""}`} hidden={status === "done" || custom} onPointerDown={(e) => { if (e.target !== input.current) { e.preventDefault(); focusText(); } }}>
        <div ref={desk} className="hud" aria-hidden={status !== "running"}>
          <canvas ref={board} className="board3d" />
          <span className="meter meter-wpm"><b ref={speed}>0</b>WPM</span>
          <span className="meter meter-acc"><b ref={right}>100%</b><span>{t.accuracy}</span></span>
          <span className="meter meter-time"><b ref={clock}>{settings.seconds}</b><span className="meter-bar"><i ref={bar} /></span></span>
        </div>
        <div ref={area} className="text is-flow" tabIndex={-1} aria-hidden={live}>{!live && <div className="track first">{initial.map((w, i) => <span key={i} className="word"><span className="letters">{w}</span></span>)}</div>}</div>
        <input ref={input} className="catcher" type="text" defaultValue={SENTINEL} aria-label={t.typeToStart} autoComplete="off" autoCorrect="off" autoCapitalize="off" spellcheck={false} data-gramm="false" enterKeyHint="next"
          onInput={onInput} onPaste={(e) => e.preventDefault()} onDrop={(e) => e.preventDefault()} onFocus={() => { setFocused(true); sounds.unlock(); pin(); window.requestAnimationFrame(pin); }} onClick={pin} onPointerUp={pin} onKeyDown={pin} onSelect={pin} onBlur={() => setFocused(false)}
          onCompositionStart={() => { composing.current = true; }} onCompositionEnd={() => { composing.current = false; onInput(); }} />
      </div>

      {status !== "done" && !custom && <Lenses t={t} scene={scene} />}
      {status === "idle" && !custom && <p className="hint">{touch && !focused ? <button type="button" className="key key-main" onClick={focusText}>{t.tapToStart}</button> : touch ? t.typeToStart : <><kbd className="cap">⌨</kbd>{t.typeToStart}<small>{t.exit}<span aria-hidden="true"> · </span>{t.restartHint}</small></>}</p>}
      {status === "running" && <div className="run-actions" onPointerDown={(e) => e.preventDefault()}><button type="button" className="key" onClick={() => void reset()}>{t.restart}</button><button type="button" className="key" onClick={() => { session.current?.stop(); finish(); }}>{t.stop}</button></div>}
      {status === "done" && outcome && Results && <Results {...outcome} t={t} leaderboardHref={leaderboardHref} leaderboardLabel={leaderboardLabel} onNext={() => void reset().then(focusText)} onRetry={() => void reset(true).then(focusText)} onLogin={() => window.dispatchEvent(new Event("goat:login"))} />}
    </div>
  );
}

import type { Board } from "../../chrome/board";
import type { Session } from "../../engine/session";
import type { Locale } from "../../lib/i18n";

/**
 * Keeps the 3D keyboard above the text in step with the test. It is loaded while
 * nothing else is going on, and only where there is a real keyboard and room for it.
 */
export class Hud {
  private board: Board | null = null;
  private locale: Locale;
  private code = "";
  private dead = false;
  private asked = false;
  private gone = false;
  constructor(private canvas: HTMLCanvasElement, locale: Locale, private quiet: () => boolean) { this.locale = locale; window.addEventListener("keydown", this.onDown, true); window.addEventListener("keyup", this.onUp, true); window.addEventListener("blur", this.onBlur); }

  destroy() { this.gone = true; window.removeEventListener("keydown", this.onDown, true); window.removeEventListener("keyup", this.onUp, true); window.removeEventListener("blur", this.onBlur); this.board?.destroy(); this.board = null; }

  static fits() { return window.matchMedia("(any-pointer: fine)").matches && window.innerWidth >= 860 && window.innerHeight >= 600; }

  /** Fetch and build it in a quiet moment; never while someone is typing. */
  prepare() {
    if (this.asked || !Hud.fits()) return; this.asked = true;
    const later = (run: () => void) => { if (typeof window.requestIdleCallback === "function") window.requestIdleCallback(run, { timeout: 2500 }); else window.setTimeout(run, 900); };
    later(() => void import("../../chrome/board").then(({ Board }) => { const build = () => { if (this.gone) return; if (!this.quiet()) { window.setTimeout(build, 1200); return; } this.board = Board.create(this.canvas, { hands: true, locale: this.locale }); if (this.board) this.board.visible = false; }; later(build); }).catch(() => undefined));
  }

  get ready() { return !!this.board; }
  show(on: boolean) { if (this.board) this.board.visible = on; if (!on) this.board?.releaseAll(); }
  speak(locale: Locale) { this.locale = locale; this.board?.speak(locale); }

  /** Point at the key that comes next. `held` is what is in the text field for this word, half-made letters included. */
  update(s: Session, held: string) {
    const b = this.board; if (!b) return;
    if (s.mode === "romaji") { b.expect(s.matcher?.rest[0] ?? null); return; }
    if (s.mode !== "spaced") { b.expect(null); return; }
    const goal = s.current?.text ?? "", i = held.length, half = i > 0 && i <= goal.length ? b.progress(goal[i - 1], held[i - 1]) : 0;
    if (half) b.expect(goal[i - 1], half); else b.expect(goal[i] ?? " ", this.dead ? 1 : 0);
  }
  /** The key just pressed was the wrong one. */
  flaw() { this.board?.flaw(this.code); }

  private onDown = (e: KeyboardEvent) => { if (e.repeat || !this.board) return; this.code = e.code; this.dead = e.key === "Dead"; this.board.press(e.code); };
  private onUp = (e: KeyboardEvent) => this.board?.release(e.code);
  private onBlur = () => this.board?.releaseAll();
}

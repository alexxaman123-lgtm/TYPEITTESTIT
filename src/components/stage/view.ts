import { toRomaji } from "../../engine/romaji";
import type { Session } from "../../engine/session";
import type { Token } from "../../engine/stream";
import { animate, reducedMotion } from "../../scene/ticker";

/**
 * Draws the text being typed. Works directly on the DOM: a key press touches one
 * word, never the whole passage.
 *
 *   flow   one line gliding right to left over a shallow hill, caret in the middle
 *   lines  a classic block of lines, caret moving through it
 */
interface Word { el: HTMLElement; letters: HTMLElement; left: number; width: number; count: number }

const JAPANESE = new Set(["romaji", "kana"]);

export class TextView {
  private track: HTMLElement;
  private caret: HTMLElement;
  private bubble: HTMLElement;
  private words = new Map<number, Word>();
  private session: Session | null = null;
  private end = 0;
  private edge = 0;
  private pos = 0;
  private velocity = 0;
  private goal = 0;
  private shift = 0;
  private stop: () => void = () => undefined;
  private observer: ResizeObserver;
  private still = reducedMotion();
  private root: HTMLElement;
  flow: boolean;

  constructor(root: HTMLElement, flow: boolean) {
    this.root = root; this.flow = flow;
    root.replaceChildren();
    this.track = document.createElement("div"); this.track.className = "track";
    this.caret = document.createElement("span"); this.caret.className = "caret";
    this.bubble = document.createElement("span"); this.bubble.className = "composing";
    root.append(this.track, this.caret, this.bubble);
    root.classList.toggle("is-flow", flow); root.classList.toggle("is-lines", !flow);
    this.observer = new ResizeObserver(() => { if (this.session) this.show(this.session); });
    this.observer.observe(root);
    if (flow) this.stop = animate(root, (dt) => this.glide(dt));
  }
  destroy() { this.stop(); this.observer.disconnect(); this.root.replaceChildren(); }

  /** Lay out a fresh session. */
  show(session: Session) {
    this.session = session; this.words.clear(); this.track.replaceChildren(); this.end = Math.max(0, session.index - (this.flow ? 12 : session.index)); this.edge = 0; this.shift = 0; this.pos = 0; this.velocity = 0;
    this.track.style.transform = "";
    this.root.classList.toggle("is-japanese", JAPANESE.has(session.mode)); this.root.dataset.mode = session.mode;
    this.fill();
    for (const i of this.words.keys()) this.mark(i);
    this.pos = this.goal = this.target(); this.place();
    if (this.flow) this.lay(); else this.scroll(false);
  }

  /** Call after every key. `verdict` decides the little press animation. */
  update(verdict?: "ok" | "wrong" | "word" | "same") {
    const s = this.session; if (!s) return;
    if (s.mode === "free") for (let i = this.end; i <= s.index; i++) this.append(i);
    this.fill();
    if (s.index > 0) this.mark(s.index - 1);
    this.mark(s.index);
    const word = this.words.get(verdict === "word" ? s.index - 1 : s.index);
    if (word && verdict === "wrong") this.flick(word.el, "shake"); else if (word && verdict === "word") this.flick(word.el, "done");
    this.goal = this.target();
    if (this.still) { this.pos = this.goal; if (this.flow) this.lay(); }
    this.place(); if (!this.flow) this.scroll(true);
  }

  compose(text: string) { this.bubble.textContent = text; this.bubble.hidden = !text; }

  private flick(el: HTMLElement, name: string) { el.classList.remove("shake", "done"); void el.offsetWidth; el.classList.add(name); }

  private fill() {
    const s = this.session!; if (s.mode === "free") { if (!this.words.size) this.append(0); return; }
    if (this.flow) {
      const width = this.root.clientWidth;
      while (this.end < s.tokens.length && this.edge < this.target() + width * 0.95) this.append(this.end);
      for (const [i, w] of this.words) if (w.left + w.width < this.pos - width * 0.85 && i < s.index - 2) { w.el.remove(); this.words.delete(i); }
    } else {
      while (this.end < s.tokens.length && this.end < s.index + 44) this.append(this.end);
      this.prune();
    }
  }

  private append(i: number) {
    const s = this.session!, token: Token = s.mode === "free" ? { text: s.typed[i] ?? "" } : s.tokens[i];
    const el = document.createElement("span"); el.className = "word";
    const letters = document.createElement("span"); letters.className = "letters";
    if (s.mode === "romaji") {
      const text = document.createElement("span"); text.className = "kanji";
      for (const [part, reading] of token.ruby ?? [[token.text]]) { if (reading) { const r = document.createElement("ruby"), rt = document.createElement("rt"); r.append(part); rt.append(reading); r.append(rt); text.append(r); } else text.append(part); }
      el.append(text, letters);
    } else if (s.mode === "kana") {
      const text = document.createElement("span"); text.className = "kanji small"; text.textContent = token.text; el.append(text, letters);
      this.setLetters(letters, [...(token.reading ?? token.text)]);
    } else { el.append(letters); this.setLetters(letters, [...token.text]); }
    this.track.append(el);
    const word: Word = { el, letters, left: 0, width: 0, count: letters.childElementCount };
    this.words.set(i, word); this.end = i + 1;
    if (s.mode === "romaji") this.romaji(i, word);
    this.measure(word);
  }
  private measure(word: Word) { word.width = word.el.offsetWidth; if (this.flow) { word.left = this.edge; this.edge += word.width; } }

  private setLetters(box: HTMLElement, chars: string[], classes?: string[]) {
    while (box.childElementCount > chars.length) box.lastElementChild!.remove();
    chars.forEach((c, i) => {
      let node = box.children[i] as HTMLElement | undefined;
      if (!node) { node = document.createElement("i"); box.append(node); }
      if (node.textContent !== c) node.textContent = c;
      const cls = classes?.[i] ?? ""; if (node.className !== cls) node.className = cls;
    });
  }

  private mark(i: number) {
    const s = this.session!, word = this.words.get(i); if (!word) return;
    const typed = s.typed[i] ?? "", current = i === s.index, past = i < s.index;
    word.el.classList.toggle("is-current", current); word.el.classList.toggle("is-past", past);
    if (s.mode === "romaji") { this.romaji(i, word); return; }
    const goal = s.mode === "free" ? typed : s.mode === "kana" ? s.tokens[i].reading ?? s.tokens[i].text : s.tokens[i].text;
    const chars = [...goal, ...(typed.length > goal.length ? typed.slice(goal.length) : "")];
    this.setLetters(word.letters, chars, chars.map((c, k) => (k >= goal.length ? "extra" : k < typed.length ? (typed[k] === c ? "ok" : "bad") : past ? "bad" : "")));
    word.el.classList.toggle("has-error", past && typed !== goal);
    if (chars.length !== word.count) { word.count = chars.length; if (this.flow && word.width) this.reflow(i); }
  }

  /** The guide shows what was typed, then what is left, in the typist's own spelling. */
  private romaji(i: number, word: Word) {
    const s = this.session!, current = i === s.index, m = current ? s.matcher : null;
    const kana = s.tokens[i].reading ?? s.tokens[i].text;
    const done = m ? m.typed : "", text = m ? done + m.rest : (word.letters.textContent || guide(kana));
    this.setLetters(word.letters, [...text], [...text].map((_, k) => (i < s.index || k < done.length ? "ok" : current && k === done.length ? "next" : "")));
    word.el.style.setProperty("--p", String(i < s.index ? 1 : m && m.kana.length ? m.progress / m.kana.length : 0));
    if (text.length !== word.count) { word.count = text.length; if (this.flow && word.width) this.reflow(i); }
  }

  /** A word changed width: move everything after it. */
  private reflow(from: number) {
    let edge: number | null = null;
    for (const [i, w] of [...this.words].sort((a, b) => a[0] - b[0])) { if (i === from) { w.width = w.el.offsetWidth; edge = w.left + w.width; } else if (edge !== null) { w.left = edge; edge += w.width; } }
    if (edge !== null) this.edge = edge;
  }

  private offset(): { word: Word | undefined; x: number } {
    const s = this.session!, word = this.words.get(s.index); if (!word) return { word, x: 0 };
    const at = s.mode === "romaji" ? s.matcher?.typed.length ?? 0 : s.value.length, letter = word.letters.children[at] as HTMLElement | undefined, last = word.letters.lastElementChild as HTMLElement | null;
    return { word, x: word.letters.offsetLeft + (letter ? letter.offsetLeft : last ? last.offsetLeft + last.offsetWidth : 0) };
  }
  private target(): number { const { word, x } = this.offset(); return word ? word.left + x : this.goal; }

  // --- flow -----------------------------------------------------------------
  private glide(dt: number) {
    const gap = this.goal - this.pos;
    if (Math.abs(gap) < 0.05 && Math.abs(this.velocity) < 0.5) return;
    this.velocity += (gap * 150 - this.velocity * 23) * dt; this.pos += this.velocity * dt;
    this.lay();
  }
  private lay() {
    const width = this.root.clientWidth, half = width / 2, drop = Math.min(84, width * 0.05);
    for (const w of this.words.values()) {
      // A word hangs on the hill by the edge nearest the caret, so the caret always touches the letters, however long the word.
      const from = w.left - this.pos, to = from + w.width, d = (from > 0 ? from : to < 0 ? to : 0) / half;
      if (Math.abs(d) > 1.3) { w.el.style.visibility = "hidden"; continue; }
      const size = 1 - Math.min(0.2, d * d * 0.13);
      w.el.style.visibility = ""; w.el.style.transformOrigin = d < 0 ? "100% 50%" : "0 50%";
      w.el.style.transform = `translate3d(${(half + from).toFixed(2)}px, ${(d * d * drop).toFixed(2)}px, 0) rotate(${((2 * d * drop) / half).toFixed(4)}rad) scale(${size.toFixed(3)})`;
    }
  }

  // --- lines ----------------------------------------------------------------
  private place() {
    if (this.flow) { this.caret.style.transform = ""; this.bubble.style.left = "50%"; return; }
    const { word, x } = this.offset(); if (!word) return;
    const left = word.el.offsetLeft + x, top = word.el.offsetTop + word.letters.offsetTop;
    this.caret.style.height = `${word.letters.offsetHeight}px`;
    this.caret.style.transform = `translate3d(${left}px, ${top - this.shift}px, 0)`; this.bubble.style.left = `${left}px`;
  }
  private scroll(smooth: boolean) {
    const word = this.words.get(this.session!.index); if (!word) return;
    const line = word.el.offsetHeight, top = word.el.offsetTop, next = Math.max(0, top - line);
    if (Math.abs(next - this.shift) > 2) { this.shift = next; this.track.style.transition = smooth && !this.still ? "" : "none"; this.track.style.transform = `translate3d(0, ${-next}px, 0)`; this.place(); }
  }
  /** Drop lines that scrolled away long ago, without anything visibly moving. */
  private prune() {
    if (this.words.size < 130) return;
    const cut = this.shift - 4; let removed = false;
    const keep = [...this.words].find(([, w]) => w.el.offsetTop >= cut); if (!keep) return;
    const before = keep[1].el.offsetTop;
    for (const [i, w] of this.words) if (i < keep[0]) { w.el.remove(); this.words.delete(i); removed = true; }
    if (removed) { this.shift -= before - keep[1].el.offsetTop; this.track.style.transition = "none"; this.track.style.transform = `translate3d(0, ${-this.shift}px, 0)`; void this.track.offsetWidth; this.track.style.transition = ""; }
  }
}
const cache = new Map<string, string>();
function guide(kana: string): string { let r = cache.get(kana); if (r === undefined) { r = toRomaji(kana); cache.set(kana, r); } return r; }

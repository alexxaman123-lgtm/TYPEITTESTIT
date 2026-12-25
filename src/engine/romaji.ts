/**
 * Typing Japanese in romaji, the way it is done on a real keyboard: every common
 * spelling is accepted (shi/si/ci, fu/hu, ja/zya/jya, nn/n/xn, kko/xtuko ...) and
 * the guide on screen adapts to the spelling the typist actually uses.
 */

const TABLE: Record<string, string> = {
  あ: "a", い: "i yi", う: "u wu", え: "e", お: "o",
  か: "ka ca", き: "ki", く: "ku cu qu", け: "ke", こ: "ko co",
  さ: "sa", し: "shi si ci", す: "su", せ: "se ce", そ: "so",
  た: "ta", ち: "chi ti", つ: "tsu tu", て: "te", と: "to",
  な: "na", に: "ni", ぬ: "nu", ね: "ne", の: "no",
  は: "ha", ひ: "hi", ふ: "fu hu", へ: "he", ほ: "ho",
  ま: "ma", み: "mi", む: "mu", め: "me", も: "mo",
  や: "ya", ゆ: "yu", よ: "yo", ら: "ra", り: "ri", る: "ru", れ: "re", ろ: "ro",
  わ: "wa", を: "wo", ゐ: "wyi", ゑ: "wye",
  が: "ga", ぎ: "gi", ぐ: "gu", げ: "ge", ご: "go",
  ざ: "za", じ: "ji zi", ず: "zu", ぜ: "ze", ぞ: "zo",
  だ: "da", ぢ: "di", づ: "du", で: "de", ど: "do",
  ば: "ba", び: "bi", ぶ: "bu", べ: "be", ぼ: "bo",
  ぱ: "pa", ぴ: "pi", ぷ: "pu", ぺ: "pe", ぽ: "po",
  ゔ: "vu",
  ぁ: "xa la", ぃ: "xi li", ぅ: "xu lu", ぇ: "xe le", ぉ: "xo lo",
  ゃ: "xya lya", ゅ: "xyu lyu", ょ: "xyo lyo", ゎ: "xwa lwa", っ: "xtu xtsu ltu ltsu",
  きゃ: "kya", きゅ: "kyu", きょ: "kyo", しゃ: "sha sya", しゅ: "shu syu", しょ: "sho syo", しぇ: "she sye",
  ちゃ: "cha tya cya", ちゅ: "chu tyu cyu", ちょ: "cho tyo cyo", ちぇ: "che tye cye",
  にゃ: "nya", にゅ: "nyu", にょ: "nyo", ひゃ: "hya", ひゅ: "hyu", ひょ: "hyo",
  みゃ: "mya", みゅ: "myu", みょ: "myo", りゃ: "rya", りゅ: "ryu", りょ: "ryo",
  ぎゃ: "gya", ぎゅ: "gyu", ぎょ: "gyo", じゃ: "ja zya jya", じゅ: "ju zyu jyu", じょ: "jo zyo jyo", じぇ: "je zye jye",
  ぢゃ: "dya", ぢゅ: "dyu", ぢょ: "dyo", びゃ: "bya", びゅ: "byu", びょ: "byo", ぴゃ: "pya", ぴゅ: "pyu", ぴょ: "pyo",
  ふぁ: "fa", ふぃ: "fi", ふぇ: "fe", ふぉ: "fo", ふゅ: "fyu",
  てぃ: "thi", でぃ: "dhi", とぅ: "twu", どぅ: "dwu", てゅ: "thu", でゅ: "dhu",
  うぃ: "wi", うぇ: "we", うぉ: "who", ゔぁ: "va", ゔぃ: "vi", ゔぇ: "ve", ゔぉ: "vo",
  つぁ: "tsa", つぇ: "tse", つぉ: "tso", くぁ: "qa kwa", いぇ: "ye",
  ー: "-", "、": ",", "。": ".", "・": "/", "「": "[", "」": "]", "！": "!", "？": "?", "（": "(", "）": ")", "：": ":", "；": ";", "〜": "~", "　": " ", "％": "%",
};
const SPELLINGS = new Map(Object.entries(TABLE).map(([kana, list]) => [kana, list.split(" ")]));
const VOWEL_OR_NY = /^[aiueoyn]/;

/** Katakana to hiragana, full-width letters and digits to half-width. */
export function normalizeKana(text: string): string {
  return text.replace(/[\u30a1-\u30f4]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0x60)).replace(/[０-９Ａ-Ｚａ-ｚ]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0xfee0));
}

interface Option { text: string; size: number }

/** Every way to type the kana at `i`, best-known spelling first. */
function optionsAt(kana: string, i: number): Option[] {
  const out: Option[] = [], one = kana[i], two = kana.slice(i, i + 2);
  if (one === undefined) return out;
  if (one === "ん") {
    const next = optionsAt(kana, i + 1);
    // A single n is enough unless the next sound could swallow it (na, nya, ...).
    if (next.length && !next.some((o) => VOWEL_OR_NY.test(o.text))) out.push({ text: "n", size: 1 });
    out.push({ text: "nn", size: 1 }, { text: "xn", size: 1 }, { text: "n'", size: 1 });
    return out;
  }
  if (one === "っ") {
    for (const o of optionsAt(kana, i + 1)) if (/^[^aiueon\W\d]/.test(o.text)) out.push({ text: o.text[0] + o.text, size: 1 + o.size });
    // tch: matcha
    for (const o of optionsAt(kana, i + 1)) if (o.text.startsWith("ch")) out.push({ text: "t" + o.text, size: 1 + o.size });
  }
  if (two.length === 2) for (const text of SPELLINGS.get(two) ?? []) out.push({ text, size: 2 });
  const single = SPELLINGS.get(one);
  if (single) for (const text of single) out.push({ text, size: 1 });
  else out.push({ text: one.toLowerCase(), size: 1 });
  return out;
}

interface State { at: number; option: Option; done: number }

/** Follows a typist through one reading, one key at a time. */
export class RomajiMatcher {
  readonly kana: string;
  /** Keys typed correctly so far. */
  typed = "";
  private states: State[];
  private habits: Map<string, string>;

  /** `habits` remembers spellings the typist prefers, across phrases. */
  constructor(reading: string, habits: Map<string, string> = new Map()) {
    this.habits = habits;
    this.kana = normalizeKana(reading);
    this.states = this.open(0);
  }

  private open(at: number): State[] { return optionsAt(this.kana, at).map((option) => ({ at, option, done: 0 })); }

  get complete(): boolean { return this.states.some((s) => s.at + s.option.size >= this.kana.length && s.done === s.option.text.length) || this.kana.length === 0; }

  /** How many kana are finished, for colouring the text. */
  get progress(): number {
    if (this.complete) return this.kana.length;
    return Math.max(...this.states.map((s) => (s.done === s.option.text.length ? s.at + s.option.size : s.at)));
  }

  /** Returns false, and changes nothing, if the key is wrong. */
  press(key: string): boolean {
    const char = key.toLowerCase(), next: State[] = [], seen = new Set<string>();
    const add = (s: State) => { const id = `${s.at}:${s.option.text}:${s.option.size}:${s.done}`; if (!seen.has(id)) { seen.add(id); next.push(s); } };
    for (const s of this.states) {
      if (s.done === s.option.text.length) {
        for (const o of this.open(s.at + s.option.size)) if (o.option.text[0] === char) add({ ...o, done: 1 });
      } else if (s.option.text[s.done] === char) add({ ...s, done: s.done + 1 });
    }
    if (!next.length) return false;
    for (const s of next) if (s.done === s.option.text.length) this.habits.set(this.kana.slice(s.at, s.at + s.option.size), s.option.text);
    this.states = next; this.typed += char;
    return true;
  }

  /** The keys still to press, in the typist's own style. */
  get rest(): string {
    if (this.complete) return "";
    // Prefer the state that is furthest along, then the first-listed spelling.
    const s = [...this.states].sort((a, b) => (b.at + (b.done === b.option.text.length ? b.option.size : 0)) - (a.at + (a.done === a.option.text.length ? a.option.size : 0)))[0];
    const best = this.states.filter((x) => x.at === s.at && x.done === s.done);
    const habit = this.habits.get(this.kana.slice(s.at, s.at + s.option.size));
    const pick = best.find((x) => x.option.text === habit) ?? best[0] ?? s;
    let out = pick.option.text.slice(pick.done), at = pick.at + pick.option.size;
    while (at < this.kana.length) { const o = this.prefer(at); out += o.text; at += o.size; }
    return out;
  }

  private prefer(at: number): Option {
    const list = optionsAt(this.kana, at);
    const size = Math.max(...list.map((o) => o.size)), wide = list.filter((o) => o.size === size);
    return wide.find((o) => this.habits.get(this.kana.slice(at, at + o.size)) === o.text) ?? wide[0];
  }
}

/** The default romaji for a reading, used for tables and guides. */
export const toRomaji = (reading: string): string => new RomajiMatcher(reading).rest;
export const spellingsOf = (kana: string): string[] => SPELLINGS.get(kana) ?? (kana === "ん" ? ["nn", "n", "xn"] : []);

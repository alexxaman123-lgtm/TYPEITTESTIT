import { bleat, ERROR_SOUNDS, fanfare, packById, PACKS, thud, type ErrorSound, type SoundPack, type Stroke } from "./packs";

export interface SoundSettings { on: boolean; pack: string; volume: number; error: ErrorSound }

const KEY = "goattype:sound:v1";
/** Choices saved by the previous version of the site. */
const LEGACY: Record<string, string> = { mechanical: "classic", soft: "topre", typewriter: "typewriter", retro: "arcade", "soft-piano": "piano", "dreamy-piano": "kalimba" };
const DEFAULTS: SoundSettings = { on: true, pack: "thock", volume: 0.6, error: "thud" };

function load(): SoundSettings {
  if (typeof window === "undefined") return { ...DEFAULTS };
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) ?? "null") as Partial<SoundSettings> | null;
    if (saved) return { on: saved.on !== false, pack: PACKS.some((p) => p.id === saved.pack) ? saved.pack! : DEFAULTS.pack, volume: typeof saved.volume === "number" ? Math.min(1, Math.max(0, saved.volume)) : DEFAULTS.volume, error: ERROR_SOUNDS.includes(saved.error as ErrorSound) ? saved.error! : DEFAULTS.error };
    const old = localStorage.getItem("typeittestit:typing-sound-style");
    return { ...DEFAULTS, pack: (old && LEGACY[old]) || DEFAULTS.pack };
  } catch { return { ...DEFAULTS }; }
}

interface Rendered { keys: AudioBuffer[]; space: AudioBuffer | null }

class KeySounds {
  settings: SoundSettings = load();
  private ctx: AudioContext | null = null;
  private master: GainNode | null = null;
  /** For sounds that don't belong to the keys (src/audio/place.ts): the context, and where to plug in. */
  studio: { ctx: AudioContext; out: AudioNode } | null = null;
  private bank = new Map<string, Promise<Rendered>>();
  private ready = new Map<string, Rendered>();
  private extras = new Map<string, Promise<AudioBuffer>>();
  private listeners = new Set<(s: SoundSettings) => void>();
  private lastVariant = -1;

  subscribe(fn: (s: SoundSettings) => void) { this.listeners.add(fn); return () => { this.listeners.delete(fn); }; }
  update(patch: Partial<SoundSettings>) {
    this.settings = { ...this.settings, ...patch };
    if (this.master && this.ctx) this.master.gain.setTargetAtTime(this.level, this.ctx.currentTime, 0.02);
    try { localStorage.setItem(KEY, JSON.stringify(this.settings)); } catch { /* private mode */ }
    this.listeners.forEach((fn) => fn(this.settings));
    if (this.ctx && this.settings.on) void this.prepare(this.settings.pack);
  }
  /** Loudness is perceived logarithmically, so square the slider. */
  private get level() { return this.settings.on ? this.settings.volume ** 2 * 2.4 : 0; }

  /** Must run inside a click or key press: browsers keep audio locked until then. */
  unlock() {
    if (!this.ctx) {
      const C = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!C) return;
      this.ctx = new C({ latencyHint: "interactive" });
      this.master = this.ctx.createGain(); this.master.gain.value = this.level;
      const limiter = this.ctx.createDynamicsCompressor(); limiter.threshold.value = -9; limiter.ratio.value = 9; limiter.attack.value = 0.002; limiter.release.value = 0.09;
      this.master.connect(limiter).connect(this.ctx.destination); this.studio = { ctx: this.ctx, out: limiter };
      void this.prepare(this.settings.pack); void this.extra("thud"); if (this.settings.error === "bleat") void this.extra("bleat");
    }
    if (this.ctx.state !== "running") void this.ctx.resume().catch(() => undefined);
  }

  prepare(id: string): Promise<Rendered> {
    let job = this.bank.get(id);
    if (!job) { job = renderPack(packById(id), this.ctx!).then((r) => { this.ready.set(id, r); return r; }); this.bank.set(id, job); job.catch(() => this.bank.delete(id)); }
    return job;
  }

  private start(buffer: AudioBuffer, gain: number, rate = 1, pan = 0) {
    const { ctx, master } = this; if (!ctx || !master) return;
    const src = ctx.createBufferSource(), g = ctx.createGain(); src.buffer = buffer; src.playbackRate.value = rate; g.gain.value = gain;
    src.connect(g);
    if (ctx.createStereoPanner && pan) { const p = ctx.createStereoPanner(); p.pan.value = pan; g.connect(p).connect(master); } else g.connect(master);
    src.start();
  }

  /** One key press. `char` picks the note in musical packs and the side it comes from. */
  key(char: string, pack = this.settings.pack) {
    if (!this.settings.on) return;
    this.unlock(); if (!this.ctx) return;
    const def = packById(pack), sound = this.ready.get(def.id);
    if (!sound) { void this.prepare(def.id).then(() => this.key(char, pack)); return; }
    const pan = panFor(char);
    if (char === " " && sound.space) { this.start(sound.space, 0.95, 1, 0); return; }
    const count = sound.keys.length; let i: number;
    if (def.musical) i = noteFor(char, count); else { i = Math.floor(Math.random() * count); if (i === this.lastVariant) i = (i + 1) % count; this.lastVariant = i; }
    this.start(sound.keys[i], 0.86 + Math.random() * 0.14, def.musical ? 1 : 0.97 + Math.random() * 0.06, pan);
  }

  private extra(name: "thud" | "bleat" | `fanfare${number}`): Promise<AudioBuffer> {
    let job = this.extras.get(name);
    if (!job) { const rate = this.ctx?.sampleRate ?? 44100; job = name === "bleat" ? offline(rate, 0.34, (c, o) => bleat(c, o, 0.3, 1.05)) : name === "thud" ? offline(rate, 0.16, thud) : offline(rate, 1.5, (c, o) => fanfare(c, o, Number(name.slice(7)))); this.extras.set(name, job); }
    return job;
  }
  error() { const kind = this.settings.error; if (!this.settings.on || kind === "off") return; this.unlock(); void this.extra(kind).then((b) => this.start(b, kind === "bleat" ? 0.8 : 0.9, 0.96 + Math.random() * 0.08)); }
  /** End of a run. The first three tiers keep the sounds the site is known for. */
  result(tier: number) {
    if (!this.settings.on) return;
    const file = ["/fahhh_KcgAXfs.mp3", "/vine-boom.mp3", "/rizz-sound-effect.mp3"][tier];
    if (!file) { this.finish(tier); return; }
    this.unlock(); if (!this.ctx) return;
    let job = this.extras.get(file); if (!job) { job = fetch(file).then((r) => r.arrayBuffer()).then((b) => this.ctx!.decodeAudioData(b)); this.extras.set(file, job); job.catch(() => this.extras.delete(file)); }
    void job.then((b) => this.start(b, 0.55)).catch(() => this.finish(tier));
  }
  finish(level: number) { if (!this.settings.on) return; this.unlock(); void this.extra(`fanfare${level}`).then((b) => this.start(b, 0.9)); }
}

/** Letters keep the same note, laid out like the keyboard: left hand low, right hand high. */
const ROWS = ["1234567890-", "qwertyuiop", "asdfghjkl;", "zxcvbnm,./"];
function column(char: string): number { const c = char.toLowerCase(); for (const row of ROWS) { const i = row.indexOf(c); if (i >= 0) return i / 9; } return ((c.codePointAt(0) ?? 0) % 10) / 9; }
const panFor = (char: string) => (char === " " ? 0 : (Math.min(1, column(char)) - 0.5) * 0.6);
const noteFor = (char: string, count: number) => Math.min(count - 1, Math.floor(Math.min(0.999, column(char) * 0.82 + ("qwertyuiop".includes(char.toLowerCase()) ? 0.18 : 0.06)) * count));

async function offline(rate: number, seconds: number, draw: (ctx: BaseAudioContext, out: AudioNode) => void): Promise<AudioBuffer> {
  const ctx = new OfflineAudioContext(1, Math.ceil(rate * seconds), rate);
  draw(ctx, ctx.destination);
  return level(await ctx.startRendering());
}

/** Brings every sound to the same loudness: the loudest 25 ms decides. */
export function level(buffer: AudioBuffer, target = 0.17): AudioBuffer {
  const data = buffer.getChannelData(0), win = Math.floor(buffer.sampleRate * 0.025); let loud = 0, peak = 0;
  for (let i = 0; i < data.length; i += win >> 1) { let sum = 0, n = 0; for (let j = i; j < Math.min(i + win, data.length); j++) { sum += data[j] ** 2; peak = Math.max(peak, Math.abs(data[j])); n++; } loud = Math.max(loud, Math.sqrt(sum / Math.max(1, n))); }
  if (loud > 0) { const k = Math.min(target / loud, 0.92 / peak); for (let i = 0; i < data.length; i++) data[i] *= k; }
  return buffer;
}

export async function renderPack(pack: SoundPack, ctx: BaseAudioContext): Promise<Rendered> {
  if (pack.files) {
    const keys = await Promise.all(pack.files.map(async (src) => {
      const full = await ctx.decodeAudioData(await (await fetch(src)).arrayBuffer()), from = Math.floor((pack.offset ?? 0) * full.sampleRate), size = Math.min(full.length - from, Math.floor(pack.length * full.sampleRate));
      const cut = ctx.createBuffer(1, size, full.sampleRate), out = cut.getChannelData(0); out.set(full.getChannelData(0).subarray(from, from + size));
      const fade = Math.floor(size * 0.35); for (let i = 0; i < fade; i++) out[size - 1 - i] *= i / fade;
      return level(cut);
    }));
    return { keys, space: null };
  }
  const draw = (v: number, s: Stroke) => offline(ctx.sampleRate, pack.length, (c, o) => pack.render!(c, o, v, s));
  const [space, ...keys] = await Promise.all([draw(0, "space"), ...Array.from({ length: pack.variants }, (_, v) => draw(v, "key"))]);
  return { keys, space };
}

export const sounds = new KeySounds();
export { PACKS, ERROR_SOUNDS };
export type { ErrorSound, SoundPack };

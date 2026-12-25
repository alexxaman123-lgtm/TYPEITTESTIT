/**
 * Key sounds, synthesised from scratch. Each recipe is rendered once into short
 * buffers, so typing only ever plays ready-made samples: no lag, no downloads.
 */

export type SoundGroup = "switches" | "music" | "play";
export type Stroke = "key" | "space";

export interface SoundPack {
  id: string;
  group: SoundGroup;
  /** Seconds per rendered sample. */
  length: number;
  /** Number of different samples; musical packs map letters to notes. */
  variants: number;
  musical?: boolean;
  /** Samples shipped with the site instead of a recipe. */
  files?: string[];
  /** Skip silence at the start of a file, in seconds. */
  offset?: number;
  render?: (ctx: BaseAudioContext, out: AudioNode, variant: number, stroke: Stroke) => void;
}

const noiseCache = new WeakMap<BaseAudioContext, AudioBuffer>();
function noiseBuffer(ctx: BaseAudioContext): AudioBuffer {
  let buffer = noiseCache.get(ctx);
  if (!buffer) {
    buffer = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
    const data = buffer.getChannelData(0); let seed = 1337;
    for (let i = 0; i < data.length; i++) { seed = (seed * 16807) % 2147483647; data[i] = (seed / 2147483647) * 2 - 1; }
    noiseCache.set(ctx, buffer);
  }
  return buffer;
}

function envelope(ctx: BaseAudioContext, at: number, peak: number, attack: number, decay: number): GainNode {
  const g = ctx.createGain();
  g.gain.setValueAtTime(0.0001, at); g.gain.exponentialRampToValueAtTime(Math.max(0.0002, peak), at + attack); g.gain.exponentialRampToValueAtTime(Math.max(0.0001, peak * 0.004), at + attack + decay * 1.35); g.gain.linearRampToValueAtTime(0, at + attack + decay * 1.35 + 0.006);
  return g;
}
interface ToneOptions { at?: number; to?: number; gain?: number; attack?: number; decay?: number; type?: OscillatorType }
function tone(ctx: BaseAudioContext, out: AudioNode, freq: number, o: ToneOptions = {}) {
  const at = o.at ?? 0, attack = o.attack ?? 0.001, decay = o.decay ?? 0.06, osc = ctx.createOscillator(), env = envelope(ctx, at, o.gain ?? 0.5, attack, decay);
  osc.type = o.type ?? "sine"; osc.frequency.setValueAtTime(freq, at); if (o.to) osc.frequency.exponentialRampToValueAtTime(o.to, at + attack + decay);
  osc.connect(env).connect(out); osc.start(at); osc.stop(at + attack + decay * 1.35 + 0.02);
}
interface NoiseOptions { at?: number; q?: number; gain?: number; attack?: number; decay?: number; type?: BiquadFilterType; from?: number }
function hiss(ctx: BaseAudioContext, out: AudioNode, freq: number, o: NoiseOptions = {}) {
  const at = o.at ?? 0, attack = o.attack ?? 0.0006, decay = o.decay ?? 0.03, src = ctx.createBufferSource(), filter = ctx.createBiquadFilter();
  src.buffer = noiseBuffer(ctx); filter.type = o.type ?? "bandpass"; filter.frequency.value = freq; filter.Q.value = o.q ?? 1;
  src.connect(filter).connect(envelope(ctx, at, o.gain ?? 0.5, attack, decay)).connect(out); src.start(at, (o.from ?? 0) % 0.8, attack + decay * 1.35 + 0.02);
}
/** Plucked string: a burst of noise circulating in a damped delay line. */
function pluck(ctx: BaseAudioContext, out: AudioNode, freq: number, seconds: number, bright: number, gain: number) {
  const rate = ctx.sampleRate, period = Math.max(2, Math.round(rate / freq)), total = Math.floor(rate * seconds), buffer = ctx.createBuffer(1, total, rate), data = buffer.getChannelData(0), ring = new Float32Array(period);
  let seed = 7919, last = 0;
  for (let i = 0; i < period; i++) { seed = (seed * 16807) % 2147483647; const n = (seed / 2147483647) * 2 - 1; last = last + (n - last) * bright; ring[i] = last; }
  const keep = Math.pow(0.001, 1 / (freq * seconds * 0.9));
  for (let i = 0; i < total; i++) { const j = i % period, k = (j + 1) % period; data[i] = ring[j]; ring[j] = (ring[j] * 0.52 + ring[k] * 0.48) * keep; }
  for (let i = 0; i < Math.min(60, total); i++) data[i] *= i / 60;
  for (let i = 0; i < 400 && i < total; i++) data[total - 1 - i] *= i / 400;
  const src = ctx.createBufferSource(), g = ctx.createGain(); src.buffer = buffer; g.gain.value = gain; src.connect(g).connect(out); src.start(0);
}
const scale = (root: number, steps: number[]) => (i: number) => root * 2 ** ((steps[i % steps.length] + 12 * Math.floor(i / steps.length)) / 12);
const MAJOR5 = scale(261.63, [0, 2, 4, 7, 9]), MINOR5 = scale(220, [0, 3, 5, 7, 10]), HIRAJOSHI = scale(220, [0, 2, 3, 7, 8]);
const vary = (v: number, amount: number) => 1 + (((v * 37) % 11) / 10 - 0.5) * amount;

export const PACKS: SoundPack[] = [
  { id: "classic", group: "switches", length: 0.13, variants: 1, files: ["/sounds/typing-mechanical.mp3"], offset: 0.126 },
  { id: "thock", group: "switches", length: 0.16, variants: 7, render: (c, o, v, s) => { const f = (s === "space" ? 118 : 168) * vary(v, 0.16); tone(c, o, f * 1.5, { to: f, gain: 0.95, decay: s === "space" ? 0.12 : 0.085 }); tone(c, o, f * 2.75, { gain: 0.22, decay: 0.035 }); hiss(c, o, 1150 * vary(v, 0.2), { q: 0.9, gain: 0.5, decay: 0.022, from: v * 0.07 }); hiss(c, o, 420, { type: "lowpass", gain: 0.35, decay: 0.05, from: v * 0.05 }); } },
  { id: "clicky", group: "switches", length: 0.12, variants: 7, render: (c, o, v, s) => { hiss(c, o, 5200 * vary(v, 0.12), { q: 5, gain: 1.5, decay: 0.007 }); tone(c, o, 3900 * vary(v, 0.08), { gain: 0.24, decay: 0.011 }); hiss(c, o, 3100, { at: 0.011, q: 3, gain: 0.9, decay: 0.012, from: 0.2 + v * 0.03 }); tone(c, o, (s === "space" ? 210 : 330) * vary(v, 0.15), { at: 0.012, gain: 0.42, decay: 0.045 }); hiss(c, o, 6400, { at: 0.062, q: 4, gain: 0.4, decay: 0.006, from: 0.4 }); } },
  { id: "topre", group: "switches", length: 0.14, variants: 7, render: (c, o, v, s) => { const f = (s === "space" ? 190 : 265) * vary(v, 0.12); tone(c, o, f * 1.22, { to: f, gain: 0.8, attack: 0.002, decay: 0.05 }); hiss(c, o, 760, { type: "lowpass", gain: 0.75, attack: 0.0015, decay: 0.032, from: v * 0.06 }); hiss(c, o, 2300, { q: 1.4, gain: 0.16, decay: 0.012 }); } },
  { id: "marble", group: "switches", length: 0.15, variants: 7, render: (c, o, v, s) => { const f = (s === "space" ? 1500 : 2150) * vary(v, 0.14); [1, 1.52, 2.31, 3.4].forEach((m, i) => tone(c, o, f * m, { gain: 0.42 / (i + 1), decay: 0.052 - i * 0.009 })); hiss(c, o, 4200, { q: 1.2, gain: 0.5, decay: 0.006 }); tone(c, o, 310, { gain: 0.25, decay: 0.03 }); } },
  { id: "laptop", group: "switches", length: 0.09, variants: 7, render: (c, o, v) => { hiss(c, o, 1900 * vary(v, 0.2), { q: 0.8, gain: 0.7, decay: 0.014, from: v * 0.08 }); hiss(c, o, 520, { type: "lowpass", gain: 0.6, decay: 0.022, from: v * 0.03 }); hiss(c, o, 3300, { at: 0.045, q: 1.5, gain: 0.16, decay: 0.008, from: 0.5 }); } },
  { id: "typewriter", group: "switches", length: 0.24, variants: 6, render: (c, o, v, s) => { if (s === "space") { hiss(c, o, 620, { q: 1, gain: 0.9, decay: 0.05 }); tone(c, o, 190, { gain: 0.5, decay: 0.06 }); hiss(c, o, 2500, { at: 0.03, q: 3, gain: 0.3, decay: 0.02 }); return; } hiss(c, o, 2700 * vary(v, 0.14), { q: 1.1, gain: 1.1, decay: 0.017, from: v * 0.06 }); [1240, 2870, 4310].forEach((f, i) => tone(c, o, f * vary(v, 0.05), { gain: 0.16 / (i + 1), decay: 0.06 - i * 0.012 })); tone(c, o, 172, { gain: 0.65, decay: 0.045 }); hiss(c, o, 1500, { at: 0.075, q: 2, gain: 0.24, decay: 0.022, from: 0.3 }); } },
  { id: "piano", group: "music", length: 0.52, variants: 6, musical: true, files: ["c4", "d4", "e4", "g4", "a4", "c5"].map((n) => `/sounds/piano-${n}.ogg`) },
  { id: "koto", group: "music", length: 0.85, variants: 12, musical: true, render: (c, o, v, s) => { if (s === "space") pluck(c, o, HIRAJOSHI(0) / 2, 0.8, 0.45, 0.7); else pluck(c, o, HIRAJOSHI(v), 0.8, 0.85, 0.8); hiss(c, o, 3400, { q: 1.4, gain: 0.12, decay: 0.008 }); } },
  { id: "kalimba", group: "music", length: 0.7, variants: 11, musical: true, render: (c, o, v, s) => { const f = s === "space" ? MAJOR5(0) : MAJOR5(v); tone(c, o, f, { gain: 0.6, attack: 0.002, decay: 0.55 }); tone(c, o, f * 2.01, { gain: 0.1, decay: 0.16 }); tone(c, o, f * 5.4, { gain: 0.11, decay: 0.045 }); hiss(c, o, 1700, { q: 1.2, gain: 0.14, decay: 0.01 }); } },
  { id: "synthwave", group: "music", length: 0.42, variants: 10, musical: true, render: (c, o, v, s) => { const f = s === "space" ? MINOR5(0) / 2 : MINOR5(v), low = c.createBiquadFilter(); low.type = "lowpass"; low.Q.value = 7; low.frequency.setValueAtTime(3600, 0); low.frequency.exponentialRampToValueAtTime(320, 0.26); low.connect(o); tone(c, low, f, { type: "sawtooth", gain: 0.34, attack: 0.003, decay: 0.32 }); tone(c, low, f * 1.006, { type: "sawtooth", gain: 0.3, attack: 0.003, decay: 0.32 }); tone(c, low, f / 2, { type: "square", gain: 0.12, attack: 0.003, decay: 0.22 }); } },
  { id: "taiko", group: "music", length: 0.36, variants: 5, render: (c, o, v, s) => { if (s === "space") { hiss(c, o, 1750, { q: 3, gain: 1.1, decay: 0.02 }); tone(c, o, 720, { gain: 0.5, decay: 0.05 }); return; } const f = 96 * vary(v, 0.3); tone(c, o, f * 1.9, { to: f, gain: 1, attack: 0.002, decay: 0.24 }); tone(c, o, f * 2.4, { gain: 0.25, decay: 0.09 }); hiss(c, o, 640, { q: 0.8, gain: 0.55, decay: 0.03, from: v * 0.09 }); } },
  { id: "hooves", group: "play", length: 0.14, variants: 6, render: (c, o, v, s) => { const f = (s === "space" ? 520 : v % 2 ? 930 : 760) * vary(v, 0.1); tone(c, o, f * 1.16, { to: f, gain: 0.75, decay: 0.042 }); tone(c, o, f * 1.74, { gain: 0.24, decay: 0.022 }); hiss(c, o, 1450, { q: 1, gain: 0.42, decay: 0.012, from: v * 0.1 }); tone(c, o, 150, { gain: 0.35, decay: 0.05 }); } },
  { id: "pop", group: "play", length: 0.13, variants: 8, render: (c, o, v, s) => { const f = (s === "space" ? 260 : 380 + ((v * 53) % 260)); tone(c, o, f, { to: f * 3.1, gain: 0.75, attack: 0.002, decay: 0.058 }); hiss(c, o, 2600, { at: 0.05, q: 2, gain: 0.14, decay: 0.008 }); } },
  { id: "raindrop", group: "play", length: 0.34, variants: 9, render: (c, o, v, s) => { const f = s === "space" ? 520 : 780 + ((v * 97) % 620); tone(c, o, f, { to: f * 1.75, gain: 0.55, attack: 0.003, decay: 0.07 }); tone(c, o, f * 1.32, { at: 0.085, to: f * 2.1, gain: 0.16, attack: 0.003, decay: 0.08 }); tone(c, o, f * 1.1, { at: 0.17, to: f * 1.8, gain: 0.05, attack: 0.003, decay: 0.09 }); } },
  { id: "arcade", group: "play", length: 0.12, variants: 8, render: (c, o, v, s) => { const f = s === "space" ? 196 : [392, 440, 523, 587, 659, 784, 880, 1047][v % 8]; tone(c, o, f, { type: "square", gain: 0.24, decay: 0.04 }); tone(c, o, f * 1.5, { at: 0.032, type: "square", gain: 0.2, decay: 0.05 }); } },
];
export const packById = (id: string): SoundPack => PACKS.find((p) => p.id === id) ?? PACKS[1];

/** A goat's "meh-eh-eh": a buzzy voice through three mouth shapes, with the wobble that makes it a goat. */
export function bleat(ctx: BaseAudioContext, out: AudioNode, seconds: number, pitch = 1) {
  const osc = ctx.createOscillator(), wobble = ctx.createOscillator(), depth = ctx.createGain(), trem = ctx.createGain(), tremDepth = ctx.createGain(), env = ctx.createGain();
  osc.type = "sawtooth"; osc.frequency.setValueAtTime(330 * pitch, 0); osc.frequency.linearRampToValueAtTime(395 * pitch, seconds * 0.18); osc.frequency.linearRampToValueAtTime(285 * pitch, seconds);
  wobble.frequency.value = 11.5; depth.gain.value = 24; wobble.connect(depth).connect(osc.frequency); trem.gain.value = 0.62; tremDepth.gain.value = 0.38; wobble.connect(tremDepth).connect(trem.gain);
  env.gain.setValueAtTime(0.0001, 0); env.gain.exponentialRampToValueAtTime(0.9, 0.025); env.gain.setValueAtTime(0.9, seconds * 0.62); env.gain.exponentialRampToValueAtTime(0.0001, seconds);
  ([[690, 5, 1], [1580, 8, 0.75], [2700, 9, 0.4]] as const).forEach(([f, q, g]) => { const b = ctx.createBiquadFilter(), a = ctx.createGain(); b.type = "bandpass"; b.frequency.value = f; b.Q.value = q; a.gain.value = g; osc.connect(b).connect(a).connect(trem); });
  trem.connect(env).connect(out); osc.start(0); wobble.start(0); osc.stop(seconds + 0.02); wobble.stop(seconds + 0.02);
}

export type ErrorSound = "thud" | "bleat" | "off";
export const ERROR_SOUNDS: ErrorSound[] = ["thud", "bleat", "off"];
export function thud(ctx: BaseAudioContext, out: AudioNode) { tone(ctx, out, 150, { to: 78, gain: 0.8, attack: 0.002, decay: 0.1 }); hiss(ctx, out, 260, { type: "lowpass", gain: 0.5, decay: 0.05 }); tone(ctx, out, 233, { type: "triangle", gain: 0.14, decay: 0.07 }); }

/** Result jingles by tier: a plod, a trot, then full fanfares. */
export function fanfare(ctx: BaseAudioContext, out: AudioNode, level: number) {
  const root = [196, 220, 261.63, 293.66, 329.63, 392][Math.min(level, 5)], line = [[0], [0, 4], [0, 4, 7], [0, 4, 7, 12], [0, 4, 7, 12, 16], [0, 4, 7, 12, 16, 19, 24]][Math.min(level, 5)];
  line.forEach((step, i) => { const f = root * 2 ** (step / 12), at = i * 0.085; tone(ctx, out, f, { at, gain: 0.34, attack: 0.004, decay: 0.5, type: "triangle" }); tone(ctx, out, f * 2, { at, gain: 0.1, attack: 0.004, decay: 0.32 }); });
}

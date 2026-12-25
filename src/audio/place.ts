import type { WorldName } from "../worlds";
import { sounds } from "./engine";

/**
 * What a place sounds like: wind, falling water, waves. All of it is noise, shaped until it sounds
 * like weather, so nothing has to be loaded. It stays far below the keys, and a fast run brings
 * a little more wind.
 */
interface Air { out: GainNode; stop: () => void }

/** Noise with as much energy in every octave, like wind and water. The end melts into the beginning, so it can go round for ever. */
function noise(ctx: BaseAudioContext, seconds = 7): AudioBuffer {
  const n = Math.floor(ctx.sampleRate * seconds), seam = Math.floor(ctx.sampleRate * 0.6), buffer = ctx.createBuffer(2, n, ctx.sampleRate);
  for (let c = 0; c < 2; c++) {
    const data = new Float32Array(n + seam); let a = 0, b = 0, d = 0; for (let i = 0; i < data.length; i++) { const w = Math.random() * 2 - 1; a = 0.99765 * a + w * 0.099046; b = 0.963 * b + w * 0.2965164; d = 0.57 * d + w * 1.0526913; data[i] = (a + b + d + w * 0.1848) * 0.16; }
    const out = buffer.getChannelData(c); out.set(data.subarray(0, n)); for (let i = 0; i < seam; i++) { const t = i / seam; out[i] = data[i] * Math.sqrt(t) + data[n + i] * Math.sqrt(1 - t); }
  }
  return buffer;
}

/** Loudness of each place, measured, so that all of them are equally quiet. */
const EVEN: Record<WorldName, number> = { night: 1.1, clouds: 0.92, mountains: 0.86, waterfall: 0.5, ocean: 1.05 };

export function build(ctx: BaseAudioContext, to: AudioNode, kind: WorldName): Air {
  const out = ctx.createGain(), raw = noise(ctx), parts: AudioScheduledSourceNode[] = []; let timer = 0; out.connect(to); const even = ctx.createGain(); even.gain.value = EVEN[kind]; even.connect(out);
  const layer = (type: BiquadFilterType, hz: number, q: number, gain: number) => { const s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain(); s.buffer = raw; s.loop = true; f.type = type; f.frequency.value = hz; f.Q.value = q; g.gain.value = gain; s.connect(f).connect(g).connect(even); s.start(0, Math.random() * 6); parts.push(s); return { hz: f.frequency, gain: g.gain }; };
  /** Nothing in nature stands still: a slow swing around the middle value. */
  const sway = (what: AudioParam, by: number, every: number) => { const o = ctx.createOscillator(), g = ctx.createGain(); o.frequency.value = 1 / every; g.gain.value = by; o.connect(g).connect(what); o.start(); parts.push(o); };
  const wind = (hz: number, whistle: number, much: number) => { const low = layer("lowpass", 150, 0.6, 0.5 * much), body = layer("bandpass", hz, 0.55, 0.8 * much), thin = layer("bandpass", whistle, 6, 0.09 * much); sway(low.gain, 0.2 * much, 13); sway(body.hz, hz * 0.4, 17); sway(body.hz, hz * 0.2, 7.3); sway(body.gain, 0.3 * much, 11); sway(thin.hz, whistle * 0.32, 23); sway(thin.gain, 0.07 * much, 9.1); };
  if (kind === "waterfall") { const deep = layer("lowpass", 620, 0.3, 1), mid = layer("bandpass", 1500, 0.45, 0.5), fizz = layer("highpass", 4200, 0.3, 0.16); sway(deep.gain, 0.09, 5.3); sway(mid.gain, 0.07, 3.1); sway(mid.hz, 240, 7.9); sway(fizz.gain, 0.04, 2.3); }
  else if (kind === "ocean") {
    // Two rows of waves that never fall into step: each one swells, breaks and runs out over the sand.
    layer("lowpass", 260, 0.5, 0.35); const rows = [layer("lowpass", 420, 0.4, 0.05), layer("lowpass", 420, 0.4, 0.05)], next = [ctx.currentTime + 0.2, ctx.currentTime + 4.4];
    const roll = () => { rows.forEach((w, i) => { while (next[i] < ctx.currentTime + 40) { const t = next[i], strong = 0.55 + Math.random() * 0.45, up = 2.2 + Math.random() * 1.2; w.gain.setValueAtTime(0.05, t); w.gain.linearRampToValueAtTime(0.95 * strong, t + up); w.gain.exponentialRampToValueAtTime(0.05, t + up + 4.4); w.hz.setValueAtTime(380, t); w.hz.exponentialRampToValueAtTime(1500 + 1300 * strong, t + up + 0.25); w.hz.exponentialRampToValueAtTime(520, t + up + 4.2); next[i] = t + up + 4.6 + Math.random() * 2.6; } }); }; roll(); timer = window.setInterval(roll, 15000);
  } else if (kind === "mountains") wind(640, 1500, 1); else if (kind === "clouds") wind(400, 1050, 1); else wind(270, 700, 0.8);
  return { out, stop: () => { window.clearInterval(timer); for (const p of parts) { try { p.stop(); } catch { /* never started */ } } out.disconnect(); } };
}

let now: (Air & { kind: WorldName }) | null = null, hushed = false, speed = 0;
const level = () => (hushed || !sounds.settings.on ? 0 : 0.5 * sounds.settings.volume ** 2 * (0.8 + Math.min(1, speed / 110) * 0.5));
const fade = (g: GainNode, value: number, time: number) => { const { ctx } = sounds.studio ?? {}; if (ctx) g.gain.setTargetAtTime(value, ctx.currentTime, time); };

/** Has to follow a click or a key press, like every sound in a browser. */
export function play(kind: WorldName) {
  if (now?.kind === kind) return; sounds.unlock(); const studio = sounds.studio; if (!studio) return; quiet(); const air = build(studio.ctx, studio.out, kind); air.out.gain.value = 0; now = { ...air, kind }; fade(air.out, level(), 0.9);
}
export function quiet() { const old = now; now = null; if (!old) return; fade(old.out, 0, 0.35); window.setTimeout(old.stop, 1800); }
/** Silent while nobody looks at the test. */
export function hush(on: boolean) { hushed = on; if (now) fade(now.out, level(), on ? 0.25 : 0.7); }
sounds.subscribe(() => { if (now) fade(now.out, level(), 0.15); });
export function pace(wpm: number) { speed = wpm; if (now) fade(now.out, level(), 1.4); }

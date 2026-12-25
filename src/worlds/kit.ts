import { light, type Program, type Source, type Vec3 } from "../chrome/gl";

/**
 * What every world is built from. A world is a picture behind the typing test that is computed
 * while you look at it: no video and no 3D library. It is fetched only when someone picks it.
 */
export interface View {
  /** Size of the stage in CSS pixels, and picture points per pixel. */
  w: number; h: number; ratio: number;
  /** What distances and heights in a world are measured by, in CSS pixels. It grows when someone starts to type: the camera moves in. */
  unit: number;
  /** Where the far horizon lies, and the sun: x, y and size in CSS pixels from the top left. */
  horizon: number; sun: [x: number, y: number, r: number];
  /** Seconds since the scene began, and since the last picture. */
  time: number; dt: number;
  /** How far the goat has run, in heights of the stage, and how fast it runs, in words per minute. */
  way: number; pace: number;
  /** The mouse, from -0.5 to 0.5, already smoothed. */
  px: number; py: number;
  look: Look;
}
/** Colours of the hour, in linear light. They come from the chosen theme. */
export interface Look { day: boolean; light: Vec3; core: Vec3; glow: Vec3; air: Vec3; shade: Vec3 }
export const blend = (a: number[], b: number[], t: number) => a.map((v, i) => v + (b[i] - v) * t) as Vec3, times = (a: number[], k: number) => a.map((v) => v * k) as Vec3, plus = (a: number[], b: number[]) => a.map((v, i) => v + b[i]) as Vec3;
/** The tones a camera would give, for a single colour. The same curve as film() in AIR. */
export const film = (c: number[]) => c.map((v) => Math.max(0, Math.min(1, (v * (2.51 * v + 0.03)) / (v * (2.43 * v + 0.59) + 0.14))) ** 0.4545);
/**
 * Dark themes get the last minutes before night, with a sun in the theme's own colour; light
 * themes get a clear day. A pure red lamp looks like a darkroom, so warm colours lean a little
 * towards the orange a real sunset has, and all of them towards white.
 */
export function lookNow(): Look {
  const moon = light("--app-moon", "#ff2548"), page = light("--app-canvas", "#050203"), day = !document.documentElement.classList.contains("dark"), top = Math.max(...moon, 0.05), hue = times(moon, 1 / top), warm = Math.max(0, hue[0] - hue[2]);
  const sun = blend([hue[0], hue[1] + warm * 0.07 * (1 - hue[1]), hue[2] + warm * 0.015], [1, 1, 1], 0.04), near = blend([hue[0], hue[1] + warm * 0.035 * (1 - hue[1]), hue[2]], [1, 1, 1], 0.012);
  if (day) return { day, light: times(blend([1, 0.95, 0.86], sun, 0.2), 1.35), core: [2.6, 2.5, 2.3], glow: blend(blend(page, [0.62, 0.8, 1], 0.55), sun, 0.1), air: blend(page, [0.05, 0.2, 0.62], 0.78), shade: blend(times(page, 0.3), [0.13, 0.24, 0.47], 0.62) };
  return { day, light: times(sun, 1.3), core: times(near, 1.4), glow: plus(times(sun, 0.09), times(page, 0.5)), air: plus(times(page, 0.62), plus(times(sun, 0.002), [0.0006, 0.0008, 0.003])), shade: plus(times(page, 0.6), plus(times(sun, 0.005), [0.003, 0.0035, 0.011])) };
}

export interface World {
  /** Paints the whole picture, w by h points, into the frame that is bound. */
  draw(v: View, w: number, h: number): void;
  destroy(): void;
}
export interface WorldModule {
  sources: Record<string, Source>;
  open(gl: WebGL2RenderingContext, p: Record<string, Program>): World | Promise<World>;
  birds: number;
  /** What the goat runs on: how long the grass is, how much snow lies there. */
  grass?: number; snow?: number;
  /** What is in the air. */
  flakes?: "snow" | "spray";
}

/** A picture kept on the graphics chip. */
export interface Plate { texture: WebGLTexture; frame: WebGLFramebuffer; w: number; h: number; free: () => void }
export function plate(gl: WebGL2RenderingContext, w: number, h: number): Plate {
  const texture = gl.createTexture()!, frame = gl.createFramebuffer()!; gl.activeTexture(gl.TEXTURE15); gl.bindTexture(gl.TEXTURE_2D, texture); gl.texStorage2D(gl.TEXTURE_2D, 1, gl.RGB10_A2, w, h);
  for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v);
  gl.bindFramebuffer(gl.FRAMEBUFFER, frame); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, texture, 0);
  return { texture, frame, w, h, free: () => { gl.deleteTexture(texture); gl.deleteFramebuffer(frame); } };
}

/** One triangle that covers everything. It needs no data at all. */
export const COVER = `out vec2 uv; void main() { vec2 p = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2)); uv = p; gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0); }`;

/** Shared by all worlds: the hour of the day, the sky and film-like tones. Places are 0 to 1 from the bottom left. */
export const AIR = `
uniform vec4 uFrame; /* width and height of the picture, height of the horizon, width / height */
uniform vec3 uSunAt; /* where the sun stands, and its size in heights */
uniform vec3 uLight; uniform vec3 uCore; uniform vec3 uGlow; uniform vec3 uAir; uniform vec3 uShade; uniform float uDay; uniform float uTime;
float sq(float v) { return v * v; }
float grain(vec2 p) { return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }
vec3 film(vec3 c) { c = max(c, 0.0); return pow(clamp((c * (2.51 * c + 0.03)) / (c * (2.43 * c + 0.59) + 0.14), 0.0, 1.0), vec3(0.4545)); }
float toSun(vec2 at) { return length((at - uSunAt.xy) * vec2(uFrame.w, 1.0)); }
vec3 sky(vec2 at) {
  float e = clamp((at.y - uFrame.z) / (1.0 - uFrame.z), 0.0, 1.0), d = toSun(at), side = abs(at.x - uSunAt.x) * uFrame.w; vec3 c = mix(uGlow, uAir, pow(e, mix(0.44, 0.6, uDay)));
  c *= mix(1.0, mix(0.45, 0.94, uDay), smoothstep(0.1, 1.5, side) * (1.0 - e * 0.5)); return c + mix(uLight, uCore, exp(-d * 5.0)) * (exp(-d * 4.0) * 0.14 + exp(-d * 11.0) * 0.3) * mix(1.0, 0.7, uDay);
}
/* The sun itself: a little deeper towards its edge and towards the horizon. */
vec3 disc(vec3 c, vec2 at) { float d = toSun(at) / uSunAt.z, edge = fwidth(d) * 1.2 + mix(0.012, 0.3, uDay), low = clamp((at.y - uSunAt.y) / uSunAt.z * 0.5 + 0.5, 0.0, 1.0); return mix(c, max(c, uCore * (1.0 - 0.25 * min(1.0, d * d)) * mix(vec3(1.0, 0.72, 0.8), vec3(1.0, 1.12, 1.0), mix(low, 1.0, uDay))), smoothstep(1.0 + edge, 1.0 - edge, d)); }`;

export function air(gl: WebGL2RenderingContext, p: Program, v: View, w: number, h: number) {
  const { look } = v; gl.uniform4f(p.at("uFrame"), w, h, 1 - v.horizon / v.h, v.w / v.h); gl.uniform3f(p.at("uSunAt"), v.sun[0] / v.w, 1 - v.sun[1] / v.h, v.sun[2] / v.h);
  for (const [name, c] of [["uLight", look.light], ["uCore", look.core], ["uGlow", look.glow], ["uAir", look.air], ["uShade", look.shade]] as const) gl.uniform3fv(p.at(name), c);
  gl.uniform1f(p.at("uDay"), look.day ? 1 : 0); gl.uniform1f(p.at("uTime"), v.time % 3600);
}

/** The open sky with its sun, and stars where it is dark enough for them. Below the horizon lies a soft floor of vapour. */
export const SKY: Source = [COVER, `${AIR}
in vec2 uv; out vec4 o; uniform vec2 uDrift;
void main() {
  vec3 c = disc(sky(uv), uv); float up = (uv.y - uFrame.z) / (1.0 - uFrame.z);
  if (uDay < 0.5 && up > 0.2) { vec2 q = (uv * vec2(uFrame.w, 1.0) * 10.5 + uDrift), id = floor(q); vec4 k = fract(sin(vec4(dot(id, vec2(12.99, 78.23)), dot(id, vec2(39.35, 11.14)), dot(id, vec2(73.16, 52.24)), dot(id, vec2(26.65, 94.67)))) * 43758.5); float px = 10.5 / uFrame.y, d = length(fract(q) - 0.12 - 0.76 * k.xy), size = px * (0.45 + k.z * k.z * 1.1); c += (0.22 + 0.5 * abs(sin(uTime * 0.7 + k.w * 6.28))) * smoothstep(size + px * 0.7, size - px * 0.3, d) * step(k.w, up * up * 0.62) * vec3(0.95, 0.9, 1.0); }
  o = vec4(film(mix(c, mix(uShade, c, 0.4), smoothstep(0.0, -0.3, up))), 1.0);
}`, []];

/** Always the same number between 0 and 1 for the same place, so the world is still there when you come back. */
export const dice = (a: number, b = 0, c = 0) => { let h = Math.imul(a | 0, 374761393) ^ Math.imul(b | 0, 668265263) ^ Math.imul(c | 0, 2147483647); h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };

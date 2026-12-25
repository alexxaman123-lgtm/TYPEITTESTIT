import type { Program, Source } from "../chrome/gl";
import { AIR, air, COVER, type View } from "./kit";

/**
 * Land that never ends: a strip of mountains or cliffs that repeats without a seam, computed once
 * by a script in scripts/worlds, with its shadows for a sun on the right (red) and on the left
 * (blue) and the light of the open sky (green). Several of them, one behind the other, make a valley.
 */
export const LAND: Source = [COVER, `${AIR}
in vec2 uv; out vec4 o; uniform sampler2D uSheet; uniform sampler2D uNoise; uniform vec4 uStrip; uniform vec4 uPlace; uniform vec4 uMood; uniform vec4 uMist; uniform float uUnit;
void main() {
  // The land opens into a valley in front of the sun.
  float gap = (uv.x - uSunAt.x) * uFrame.w / (0.27 * uUnit), t = (uv.y + uPlace.y * uStrip.w * exp(-gap * gap) - uPlace.x) / uPlace.y; if (t > 1.0) discard; vec2 at = vec2(uPlace.z + (uv.x - 0.5) * uPlace.w, uStrip.x + clamp(t, 0.006, 0.994) * uStrip.y); vec4 s = texture(uSheet, at); if (s.a < 0.004) discard;
  vec3 m = s.rgb / s.a; m *= m; float d = toSun(uv), close = exp(-d * 2.4), side = clamp(0.5 + (uSunAt.x - uv.x) * uFrame.w * 1.5, 0.0, 1.0), lit = mix(m.b, m.r, side); vec3 warm = mix(uLight, uCore, close * mix(0.8, 0.2, uDay));
  // Snow in shadow still sees the sky; where the sun stands behind a ridge its edge catches fire.
  float seam = clamp(s.a - texture(uSheet, at + vec2(0.0, uStrip.z)).a, 0.0, 1.0); vec3 c = (uShade * 1.9 + uAir * mix(1.6, 0.5, uDay) + uGlow * mix(0.55, 0.22, uDay)) * m.g + warm * lit * uMood.z * mix(0.55 + 0.9 * close, 1.0, uDay) + warm * seam * close * close * uMood.w;
  float n = texture(uNoise, vec2(uv.x * uFrame.w * 0.42 + uMist.x, uv.y * 0.9 + uMist.y)).r * 0.6 + texture(uNoise, vec2(uv.x * uFrame.w * 1.1 + uMist.x * 1.7, uv.y * 2.1)).g * 0.4, foot = 1.0 - smoothstep(0.0, uMist.z, t + (n - 0.5) * uMist.w), haze = clamp(uMood.x + (uMood.y - uMood.x) * foot, 0.0, 1.0) * mix(1.0, 0.8, uDay);
  c = mix(c, sky(vec2(uv.x, max(uv.y, uFrame.z + 0.02))), haze); o = vec4(film(c), 1.0) * s.a;
}`, []];

export interface Layer {
  /** Where the strip lies in the picture: bottom and height, 0 to 1. */
  strip: [bottom: number, height: number];
  /** On the stage: foot and height in CSS pixels, how wide one round of the strip is, and how far it has moved. */
  foot: number; high: number; round: number; moved: number;
  /** Haze at the top and at the foot, how strong the sun is, how far up the mist reaches and how ragged it is. */
  haze: [top: number, foot: number]; sun: number; mist: [reach: number, rags: number];
  /** How bright its edge burns in front of the sun, and how deep the valley there is, 0 to 1. */
  seam: number; valley: number;
}

/** Loads a picture for the graphics chip. The small format comes first; browsers that don't know it get the older one. */
export async function picture(gl: WebGL2RenderingContext, urls: string[], clear: boolean): Promise<WebGLTexture> {
  let image: HTMLImageElement | null = null; for (const url of urls) { const next = new Image(); next.src = url; try { await next.decode(); image = next; break; } catch { /* the next one */ } } if (!image) throw new Error("picture");
  const t = gl.createTexture()!; gl.activeTexture(gl.TEXTURE15); gl.bindTexture(gl.TEXTURE_2D, t); gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true); gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, gl.NONE);
  if (clear) gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE, image); else gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB8, gl.RGB, gl.UNSIGNED_BYTE, image); gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false); gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, gl.BROWSER_DEFAULT_WEBGL);
  gl.generateMipmap(gl.TEXTURE_2D); for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, clear ? gl.REPEAT : gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v); return t;
}

export function land(gl: WebGL2RenderingContext, p: Program, sheet: WebGLTexture, v: View, w: number, h: number, l: Layer) {
  p.use(); air(gl, p, v, w, h); gl.activeTexture(gl.TEXTURE12); gl.bindTexture(gl.TEXTURE_2D, sheet); gl.uniform1i(p.at("uSheet"), 12); gl.uniform1i(p.at("uNoise"), 4); const high = l.high / v.h, foot = 1 - l.foot / v.h;
  gl.uniform4f(p.at("uStrip"), l.strip[0], l.strip[1], (l.strip[1] / high) * (1.6 / v.h), l.valley); gl.uniform4f(p.at("uPlace"), foot, high, (l.moved / l.round) % 1, v.w / l.round); gl.uniform1f(p.at("uUnit"), v.unit / v.h); gl.uniform4f(p.at("uMood"), l.haze[0], l.haze[1], l.sun, l.seam); gl.uniform4f(p.at("uMist"), (l.moved / v.h) * 0.42 + v.time * 0.006, v.time * 0.003, l.mist[0], l.mist[1]);
  gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.drawArrays(gl.TRIANGLES, 0, 3); gl.disable(gl.BLEND);
}

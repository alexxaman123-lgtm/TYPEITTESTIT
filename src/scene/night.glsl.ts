import { LIGHT, type Source } from "../chrome/gl";

/** What the graphics chip draws for src/scene/night.ts. Distances are CSS pixels from the top left, the goat has its own units. */
const QUAD = `in vec2 aEdge; out vec2 uv; void main() { uv = vec2(aEdge.x, 1.0 - aEdge.y); gl_Position = vec4(aEdge * 2.0 - 1.0, 0.0, 1.0); }`;

/** Sky, stars, moon, cloud, three ranges with fog between them, and the ground. One pass, a handful of texture reads per pixel. */
const BACK = `
in vec2 uv; out vec4 o;
uniform vec2 uSize; uniform float uLevel; uniform float uTime; uniform vec4 uMoonAt; uniform vec4 uVeil; uniform vec4 uRange[3]; uniform vec4 uFog; uniform vec2 uStars; uniform float uSoilTop; uniform float uFlash;
uniform vec3 uSky; uniform vec3 uHorizon; uniform vec3 uRock[3]; uniform vec3 uEdge; uniform vec3 uGround; uniform vec3 uGroundLow; uniform vec3 uLine; uniform vec3 uCloud; uniform vec4 uStar;
uniform sampler2D uFar; uniform sampler2D uSoil; uniform sampler2D uFace; uniform sampler2D uNoise;
void main() {
  vec2 p = uv * uSize; float w = uSize.x, h = uSize.y, r = uMoonAt.z; vec3 c = mix(uSky, uHorizon, clamp((p.y / uLevel - 0.42) / 0.58, 0.0, 1.0));
  if (uStar.a > 0.0 && p.y < uLevel * 0.76) { vec2 q = (p + uStars) / 88.0, id = floor(q); vec4 k = fract(sin(vec4(dot(id, vec2(12.99, 78.23)), dot(id, vec2(39.35, 11.14)), dot(id, vec2(73.16, 52.24)), dot(id, vec2(26.65, 94.67)))) * 43758.5); float d = length((fract(q) - 0.12 - 0.76 * k.xy) * 88.0), size = 0.45 + k.z * k.z * 1.1; c += uStar.rgb * uStar.a * (0.25 + 0.6 * abs(sin(uTime * 0.7 + k.w * 6.28))) * smoothstep(size + 0.7, size - 0.3, d) * step(k.w, 0.86 - 0.5 * p.y / uLevel); }
  vec2 m = (p - uMoonAt.xy) / (r * 5.0) + 0.5; if (all(greaterThan(m, vec2(0.0))) && all(lessThan(m, vec2(1.0)))) { vec4 t = texture(uFace, m); c = c * (1.0 - t.a) + t.rgb; }
  if (uVeil.z > 0.005) {
    // A long cloud passes the moon where the text crosses it.
    vec2 q = vec2((p.x - uMoonAt.x) / r, (p.y - uVeil.x) / uVeil.y); float n = texture(uNoise, vec2(p.x / (r * 7.0) + uTime * 0.012 + uVeil.w, p.y / (uVeil.y * 5.0))).r, main_ = 1.0 - smoothstep(0.46, 1.0, length(q / vec2(2.2, 1.0)) + (n - 0.5) * 0.3), wisp = smoothstep(0.5, 0.74, n) * exp(-q.y * q.y * 0.5 - q.x * q.x * 0.36) * 0.8;
    c = mix(c, uCloud, uVeil.z * max(main_, wisp));
  }
  for (int i = 0; i < 3; i++) {
    // The ranges open into a valley around the moon, so the goat always stands out.
    float f = float(i), u = (p.x - uMoonAt.x) / (r * 1.75), open = 1.0 - (0.62 - f * 0.12) * exp(-u * u), y = uRange[i].y - texture(uFar, vec2((p.x + uRange[i].x) * uRange[i].z, (f + 0.5) / 3.0)).r * h * uRange[i].w * open + h * (0.015 + f * 0.012), d = p.y - y, px = max(fwidth(d), 0.0001);
    c = mix(c, uRock[i], clamp(d / px + 0.5, 0.0, 1.0)); c = mix(c, uEdge, (0.2 - f * 0.05) * clamp(1.4 - abs(d) / px, 0.0, 1.0));
    if (i < 2) { float b = (p.y - (i == 0 ? uFog.x : uFog.y)) / (h * 0.055); c = mix(c, uHorizon, exp(-b * b) * smoothstep(0.34, 0.72, texture(uNoise, vec2(p.x / (w * 1.7) + (i == 0 ? uFog.z : uFog.w), 0.21 + f * 0.37)).r) * (0.5 - f * 0.12)); }
  }
  float y = uSoilTop - texture(uSoil, vec2(uv.x, 0.5)).r, d = p.y - y, px = max(fwidth(d), 0.0001), lit = max(0.0, 1.0 - abs(p.x - uMoonAt.w) / (w * 0.55));
  c = mix(c, mix(uGround, uGroundLow, clamp((p.y - uLevel + 60.0) / max(1.0, h - uLevel + 60.0), 0.0, 1.0)), clamp(d / px + 0.5, 0.0, 1.0));
  c = mix(c, uLine, lit * max(0.95 * clamp(1.5 - abs(d) / px, 0.0, 1.0), 0.16 * smoothstep(4.5, 2.0, abs(d))));
  o = vec4(mix(c, uEdge, uFlash), 1.0);
}`;

/** Embers and dust: soft round points. */
const DOTS = [`in vec4 aDot; uniform vec2 uSize; uniform float uRatio; out float vA; void main() { vA = aDot.w; gl_PointSize = max(1.0, aDot.z * 2.0 * uRatio + 1.5); gl_Position = vec4(aDot.x / uSize.x * 2.0 - 1.0, 1.0 - aDot.y / uSize.y * 2.0, 0.0, 1.0); }`,
  `in float vA; out vec4 o; uniform vec3 uTint; void main() { float a = vA * smoothstep(0.5, 0.36, length(gl_PointCoord - 0.5)); o = vec4(uTint * a, a); }`] as const;

const BLUR = `in vec2 uv; out vec4 o; uniform sampler2D uA; uniform vec2 uStep; void main() { vec2 t = vec2(uv.x, 1.0 - uv.y); o = texture(uA, t) * 0.1964 + (texture(uA, t + uStep) + texture(uA, t - uStep)) * 0.1747 + (texture(uA, t + uStep * 2.0) + texture(uA, t - uStep * 2.0)) * 0.1209 + (texture(uA, t + uStep * 3.0) + texture(uA, t - uStep * 3.0)) * 0.0652 + (texture(uA, t + uStep * 4.0) + texture(uA, t - uStep * 4.0)) * 0.0274 + (texture(uA, t + uStep * 5.0) + texture(uA, t - uStep * 5.0)) * 0.0136; }`;

/** A piece of the scene around the goat: uBox is left, top, width, height in CSS pixels. */
const PIECE = `in vec2 aEdge; uniform vec4 uBox; uniform vec2 uSize; out vec2 uv; out float vY; void main() { uv = vec2(aEdge.x, 1.0 - aEdge.y); vec2 p = uBox.xy + uv * uBox.zw; vY = p.y; gl_Position = vec4(p.x / uSize.x * 2.0 - 1.0, 1.0 - p.y / uSize.y * 2.0, 0.0, 1.0); }`;

/** Body parts: soft copies hold far legs, trunk and near legs on the left, horn, head and ear on the right. */
const PARTS = `uniform sampler2D uSoft; uniform sampler2D uWide; vec2 side(vec2 u, float s) { return vec2((clamp(u.x, 0.004, 0.996) + s) * 0.5, u.y); }`;

/**
 * The goat in metal. The flat drawing is blown up like a balloon: how deep a point lies inside
 * its body part says how high the metal stands there, and the slope decides what it mirrors.
 */
const GOAT = `${LIGHT}
in vec2 uv; out vec4 o; uniform sampler2D uSkin; uniform sampler2D uNoise; ${PARTS} uniform vec3 uGold; uniform float uChrome; uniform float uGilt; uniform float uRun; uniform float uTime; uniform vec2 uEye; uniform float uAlpha;
vec3 dome(vec3 a) { return sqrt(clamp(a * 2.0 - 1.0, 0.0, 1.0)); }
float height(vec2 u) {
  vec3 a = texture(uSoft, side(u, 0.0)).rgb, b = texture(uSoft, side(u, 1.0)).rgb, A = texture(uWide, side(u, 0.0)).rgb, B = texture(uWide, side(u, 1.0)).rgb, s = dome(a), t = dome(b), S = dome(A), T = dome(B);
  return s.g * 4.0 + S.g * 23.0 + s.b * 6.5 * smoothstep(0.0, 0.6, s.b) + S.b * 9.0 * smoothstep(0.0, 0.6, S.b) + s.r * 6.5 * (1.0 - smoothstep(0.3, 0.7, max(a.g, a.b))) + t.r * 6.0 + t.g * 6.0 + T.g * 12.0 + t.b * 3.0;
}
void main() {
  vec4 skin = texture(uSkin, uv); if (skin.a < 0.004) discard; vec3 c = skin.rgb / skin.a;
  if (uChrome > 0.0) {
    float e = 1.1 / 240.0; vec2 g = vec2(height(uv + vec2(e, 0.0)) - height(uv - vec2(e, 0.0)), height(uv + vec2(0.0, e)) - height(uv - vec2(0.0, e))) / 2.2; g /= 1.0 + length(g) * 0.12;
    vec3 n = normalize(vec3(-g.x, g.y, 1.0)), v = normalize(vec3((uv.x - 0.5) * 0.5, (0.45 - uv.y) * 0.5, -1.0)), r = reflect(v, n); float a = 0.04, k = cos(a), q = sin(a); r = vec3(r.x, r.y * k + r.z * q, -r.y * q + r.z * k); a = uRun; k = cos(a); q = sin(a); r = vec3(r.x * k + r.z * q, r.y, -r.x * q + r.z * k);
    float edge = pow(1.0 - n.z, 2.0), far = texture(uSoft, side(uv, 0.0)).r * (1.0 - smoothstep(0.3, 0.7, max(texture(uSoft, side(uv, 0.0)).g, texture(uSoft, side(uv, 0.0)).b)));
    vec3 light = studio(r, 1.2) * 1.2 + uMoon * edge * 0.8; float lum = dot(light, vec3(0.34, 0.5, 0.16));
    // The change runs up from the hooves to the horns, with a glowing front.
    float up = 1.0 - uv.y + (texture(uNoise, uv * 0.9 + vec2(0.0, uTime * 0.05)).r - 0.5) * 0.22, turned = uChrome * 1.34 - 0.17 - up, gilded = uGilt * 1.34 - 0.17 - up;
    vec3 gold = mix(vec3(0.085, 0.028, 0.004), vec3(0.98, 0.5, 0.085), smoothstep(0.0, 0.42, lum)) + vec3(1.0, 0.8, 0.4) * smoothstep(0.3, 1.1, lum) * 0.9; vec3 metal = mix(light, gold, smoothstep(-0.025, 0.025, gilded)); metal *= 1.0 - far * 0.55;
    metal += mix(vec3(1.0), uGold, step(0.001, uGilt)) * 2.2 * exp(-pow((uGilt > 0.001 && uGilt < 0.999 ? gilded : turned) / 0.03, 2.0)) * step(0.001, uChrome * (1.0 - uChrome) + uGilt * (1.0 - uGilt));
    vec2 eye = (uv - uEye) * 240.0; metal = mix(metal, vec3(1.6, 1.1, 0.42), smoothstep(2.6, 1.4, length(eye)));
    c = mix(c, film(metal), smoothstep(-0.02, 0.02, turned));
  }
  o = vec4(c, 1.0) * skin.a * uAlpha;
}`;

/** The flares: heat leaves the goat, is blown back and up by a turbulent wind, and cools. */
const HEAT = `
in vec2 uv; out vec4 o; uniform sampler2D uFire; uniform sampler2D uNoise; ${PARTS} uniform vec4 uField; uniform vec4 uTile; uniform float uDt; uniform float uTime; uniform float uWind; uniform float uPower;
void main() {
  vec2 p = uField.xy + uv * uField.zw; vec2 a = texture(uNoise, p / 210.0 + vec2(uTime * 0.31, uTime * 0.47)).rg, b = texture(uNoise, p / 84.0 + vec2(uTime * 0.6, uTime * 1.05)).gr, wind = vec2(-uWind, -88.0 - 60.0 * uPower) + (a - 0.5) * 250.0 + (b - 0.5) * 150.0;
  vec2 f = (p - wind * uDt - uField.xy) / uField.zw; float old = texture(uFire, vec2(f.x, 1.0 - f.y)).r * step(0.0, f.x) * step(f.x, 1.0) * step(f.y, 1.0) * step(0.0, f.y), heat = old * exp(-uDt * mix(2.9, 1.9, uPower)) - uDt * 0.2;
  vec2 u = (p - uTile.xy) / uTile.zw; if (all(greaterThan(u, vec2(0.0))) && all(lessThan(u, vec2(1.0)))) {
    vec3 s = texture(uSoft, side(u, 0.0)).rgb, t = texture(uSoft, side(u, 1.0)).rgb; float body = smoothstep(0.3, 0.75, max(max(s.g, s.b), max(max(t.r, t.g), s.r))), spots = smoothstep(0.62 - 0.13 * uPower, 0.9 - 0.1 * uPower, texture(uNoise, p / 96.0 + vec2(uTime * 0.83, uTime * 1.31)).r + 0.12 * texture(uNoise, p / 31.0 - vec2(uTime * 1.7, 0.0)).g);
    heat = max(heat, body * spots * mix(0.5, 1.0, uPower));
  }
  o = vec4(max(heat, 0.0), 0.0, 0.0, 1.0);
}`;
const FLAME = `in vec2 uv; in float vY; out vec4 o; uniform float uCeiling; uniform sampler2D uFire; uniform vec3 uCore; uniform vec3 uBody; uniform float uGain; uniform float uCover; void main() { float h = texture(uFire, vec2(uv.x, 1.0 - uv.y)).r * uGain, a = smoothstep(0.03, 0.42, h); vec3 c = uBody * a * (0.35 + h * 0.9) + uCore * pow(smoothstep(0.34, 1.0, h), 1.6); vec2 e = smoothstep(vec2(0.0), vec2(0.12, 0.1), uv) * smoothstep(vec2(1.0), vec2(0.94, 0.985), uv); e.x *= mix(0.1, 1.0, smoothstep(uCeiling - 34.0, uCeiling + 30.0, vY)); o = vec4(c * e.x * e.y, a * uCover * e.x * e.y); }`;

export const SOURCES = {
  back: [QUAD, BACK, ["aEdge"]], dots: [DOTS[0], DOTS[1], ["aDot"]], blur: [QUAD, BLUR, ["aEdge"]], goat: [PIECE, GOAT, ["aEdge"]], heat: [QUAD, HEAT, ["aEdge"]], flame: [PIECE, FLAME, ["aEdge"]],
} satisfies Record<string, Source>;

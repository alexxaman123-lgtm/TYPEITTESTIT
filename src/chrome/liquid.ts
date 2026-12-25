import { Fluid, QUAD, SOLVER } from "./fluid";
import { LIGHT, type Program, type Source, type Vec3 } from "./gl";

/** The folded surface of molten metal, without a fluid in it yet. Shared by the pool and the wake. */
export const SURFACE = `float surface(vec2 p) { for (float i = 1.0; i < 4.0; i++) { p.x += 0.62 / i * sin(i * 1.55 * p.y + uTime * 0.23 + 0.3 * i); p.y += 0.58 / i * sin(i * 1.7 * p.x - uTime * 0.19 + 1.7 * i); } return sin(p.x * 1.3 + p.y) + 0.35 * sin(p.y * 2.1 - p.x); }`;

/**
 * Molten metal you can stir. The fluid does not carry colour but the shape of the surface: the
 * folds of the metal are dragged, stretched and slowly settle again.
 */
const METAL = `${LIGHT}
in vec2 uv; out vec4 o; uniform sampler2D uFoldMap; uniform float uTime; uniform float uAspect; uniform float uAlpha; uniform float uCalm; uniform vec3 uAccent;
${SURFACE}
void main() {
  vec2 fold = texture(uFoldMap, uv).xy, p = (uv - 0.5 + fold) * vec2(uAspect, 1.0) * 1.95 + 3.0; float e = 0.012, h = surface(p); vec2 g = vec2(surface(p + vec2(e, 0.0)) - h, surface(p + vec2(0.0, e)) - h) / e;
  vec3 n = normalize(vec3(-g * 0.52, 1.0)), r = reflect(vec3((uv - 0.5) * vec2(uAspect, 1.0) * 0.5, -1.0), n); float c = cos(0.95), s = sin(0.95); r = vec3(r.x, r.y * c + r.z * s, -r.y * s + r.z * c);
  vec3 metal = studio(normalize(r), 1.6) * 0.66; metal += uAccent * smoothstep(0.02, 0.16, length(fold)) * 0.1;
  // Dark where the words are, bright at the edges.
  vec2 q = (uv - 0.5) * vec2(min(uAspect, 1.7) / 1.7, 1.0); float quiet = mix(1.0, smoothstep(0.12, 0.66, length(q * vec2(1.0, 1.2))), uCalm); o = vec4(film(metal * mix(0.07, 1.0, quiet)), 1.0) * uAlpha;
}`;

/** Everything the pool needs from the graphics driver. */
export const LIQUID = { ...SOLVER, metal: [QUAD, METAL, ["aEdge"]] } satisfies Record<string, Source>;

export class Liquid extends Fluid {
  private metal: Program;
  private time = 20;
  constructor(private context: WebGL2RenderingContext, ready: Record<keyof typeof LIQUID, Program>) { super(context, { flow: [160, 96], load: [320, 192], rounds: 14, calm: 0.9, fade: 0.42 }, ready); this.metal = ready.metal; }
  override step(dt: number, aspect: number) { this.time += dt; super.step(dt, aspect); }

  /** Paints the surface over the whole canvas. `calm` darkens the middle, where text sits. */
  draw(w: number, h: number, moon: Vec3, accent: Vec3, white: number, alpha = 1, calm = 1) {
    const { context: gl, metal: q } = this; gl.viewport(0, 0, w, h); gl.disable(gl.DEPTH_TEST); gl.disable(gl.CULL_FACE); q.use(); gl.uniform1i(q.at("uStudio"), 0); gl.activeTexture(gl.TEXTURE2); gl.bindTexture(gl.TEXTURE_2D, this.carried); gl.uniform1i(q.at("uFoldMap"), 2); gl.activeTexture(gl.TEXTURE0);
    gl.uniform1f(q.at("uTime"), this.time); gl.uniform1f(q.at("uAspect"), w / h); gl.uniform1f(q.at("uAlpha"), alpha); gl.uniform1f(q.at("uCalm"), calm); gl.uniform1f(q.at("uWhite"), white); gl.uniform3fv(q.at("uMoon"), moon); gl.uniform3fv(q.at("uAccent"), accent); gl.bindVertexArray(this.quad); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); gl.bindVertexArray(null);
  }
}

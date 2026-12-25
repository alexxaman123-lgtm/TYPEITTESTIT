import { detail } from "../scene/ticker";
import { Fluid, QUAD, SOLVER } from "./fluid";
import { light, LIGHT, programs, studio, type Program, type Source } from "./gl";
import { SURFACE } from "./liquid";

/**
 * Scrolling leaves a wake. Liquid metal wells up along both edges of the window, is dragged along
 * with the page, curls behind it and has run off half a second later. It never reaches the words in
 * the middle, and it exists only while something moves: a page at rest costs nothing.
 */
const WAKE = `${LIGHT}
in vec2 uv; out vec4 o; uniform sampler2D uLoad; uniform float uTime; uniform float uAspect; uniform float uRolled; uniform float uCover; uniform float uReach;
${SURFACE}
// Above zero there is metal. The folds of its own surface shape the rim, so it breaks up into drops and tongues.
float depth(vec2 u, out vec2 p) { vec4 l = texture(uLoad, u); p = (u - 0.5 + l.xy) * vec2(uAspect, 1.0) * 2.4 + vec2(3.0, 3.0 + uRolled); return min(l.z, 1.0) * (1.0 - smoothstep(0.0, uReach, 0.5 - abs(u.x - 0.5))); }
void main() {
  float e = 0.014; vec2 p, q; float m = depth(uv, p), h = surface(p), rim = m * 1.3 + h * 0.15 - 0.34; if (rim < 0.0) discard;
  float right = depth(uv + vec2(e / uAspect, 0.0), q), hx = surface(q), up = depth(uv + vec2(0.0, e), q), hy = surface(q); vec2 slope = vec2(hx - h, hy - h) / (e * 2.1), fall = vec2((right - m) * 1.3 + (hx - h) * 0.15, (up - m) * 1.3 + (hy - h) * 0.15) / e;
  float bevel = 1.0 - smoothstep(0.0, 0.3, rim); vec3 n = normalize(vec3(-slope * 0.46 - fall * bevel * 0.5, 1.0)), r = reflect(normalize(vec3((uv - 0.5) * vec2(uAspect, 1.0) * 0.5, -1.0)), n); float c = cos(0.8), s = sin(0.8); r = vec3(r.x, r.y * c + r.z * s, -r.y * s + r.z * c);
  vec3 metal = film(studio(r, 1.5) * 0.78 + uMoon * 0.05); float a = smoothstep(0.0, 0.05, rim); o = vec4(metal, 1.0) * a * uCover;
}`;

const SOURCES = { ...SOLVER, metal: [QUAD, WAKE, ["aEdge"]] } satisfies Record<string, Source>;

export class Wake {
  private fluid: Fluid;
  private paint: Program;
  private frame = 0;
  private last = 0;
  private time = Math.random() * 40;
  /** Scrolling not yet handed to the fluid, in screens; all of it so far; and how lively everything is. */
  private moved = 0;
  private rolled = 0;
  private life = 0;

  static async create(): Promise<Wake | null> {
    const canvas = document.createElement("canvas"); canvas.className = "wake"; canvas.setAttribute("aria-hidden", "true"); const gl = canvas.getContext("webgl2", { alpha: true, antialias: false, depth: false, stencil: false, powerPreference: "low-power" }); if (!gl) return null;
    try { const wake = new Wake(canvas, gl, await programs(gl, SOURCES)); document.body.append(canvas); return wake; } catch { return null; }
  }
  private constructor(private canvas: HTMLCanvasElement, private gl: WebGL2RenderingContext, ready: Record<keyof typeof SOURCES, Program>) {
    studio(gl); this.fluid = new Fluid(gl, { flow: [96, 54], load: [192, 108], rounds: 8, calm: 3.2, fade: 2.6, drain: 3.6 }, ready); this.paint = ready.metal; canvas.hidden = true;
    // A dry run on a tiny picture, so the first scroll doesn't have to wait for the graphics driver.
    canvas.width = 64; canvas.height = 36; this.fluid.push(0.5, 0.5, 0, 0, 0.003, 0.001); this.fluid.step(1 / 60, 1.7); this.draw(64, 36, 64, 36);
  }

  /** The page moved by this many pixels. */
  scroll(px: number) {
    this.moved += px / window.innerHeight; this.life = Math.min(1.4, this.life + Math.abs(px) / 160); if (this.frame) return;
    this.canvas.hidden = false; this.last = 0; this.frame = requestAnimationFrame(this.run);
  }

  private run = (now: number) => {
    // Every second picture is enough for something this soft.
    if (this.last && now - this.last < 10.5) { this.frame = requestAnimationFrame(this.run); return; }
    const dt = this.last ? Math.min(0.034, (now - this.last) / 1000) : 1 / 60, { canvas, fluid } = this; this.last = now; this.time += dt; this.life *= Math.exp(-dt * 2.4);
    if (this.life < 0.03 && !this.moved) { this.frame = 0; canvas.hidden = true; return; }
    const step = Math.max(-0.14, Math.min(0.14, this.moved)), pull = Math.min(1, (Math.abs(step) / dt) * 0.42), w = window.innerWidth, h = window.innerHeight, narrow = w < 760; this.moved = 0; this.rolled += step * 1.4;
    if (pull > 0.02) for (const side of [-1, 1]) for (let i = 0; i < 2; i++) {
      // Two springs on each side wander up and down. A thin, tall stream hugs the edge of the window.
      const t = this.time * (0.9 + i * 0.5) + side * 1.3 + i * 2.6, x = 0.5 + side * (0.512 + Math.sin(t * 1.7) * 0.012), y = 0.5 + 0.44 * Math.sin(t); fluid.push(x, y, -side * (0.05 + 0.16 * pull) * (0.55 + 0.45 * Math.sin(t * 2.3)), step * 5, narrow ? 0.0014 : 0.003, 0.085 * pull, 5.5);
    }
    // The metal is dragged along with the page, but not quite as fast: that lag is what makes it look heavy.
    fluid.step(dt, w / h, step * 0.6); const scale = Math.min(1, window.devicePixelRatio || 1) * 0.62 * detail(), W = Math.round(w * scale), H = Math.round(h * scale); if (canvas.width !== W || canvas.height !== H) { canvas.width = W; canvas.height = H; }
    this.draw(W, H, w, h); this.frame = requestAnimationFrame(this.run);
  };

  private draw(W: number, H: number, w: number, h: number) {
    const { gl, fluid, paint: p } = this, dark = document.documentElement.classList.contains("dark"), narrow = w < 760; gl.viewport(0, 0, W, H); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); gl.bindVertexArray(fluid.quad); p.use(); gl.uniform1i(p.at("uStudio"), 0); gl.activeTexture(gl.TEXTURE2); gl.bindTexture(gl.TEXTURE_2D, fluid.carried); gl.uniform1i(p.at("uLoad"), 2); gl.activeTexture(gl.TEXTURE0);
    gl.uniform1f(p.at("uAspect"), w / h); gl.uniform1f(p.at("uTime"), this.time); gl.uniform1f(p.at("uRolled"), -this.rolled % 62.83); gl.uniform1f(p.at("uCover"), 0.95); gl.uniform1f(p.at("uReach"), narrow ? 0.056 : 0.1); gl.uniform1f(p.at("uWhite"), dark ? 1 : 1.15); gl.uniform3fv(p.at("uMoon"), light("--app-moon", "#e3203f"));
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); gl.bindVertexArray(null);
  }
}

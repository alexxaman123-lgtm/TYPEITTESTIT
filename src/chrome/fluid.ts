import type { Program, Source } from "./gl";

/**
 * A real fluid on the graphics card: flow, pressure, no gaps. It carries two things along in a
 * second pair of pictures: how far each point has been dragged (the folds in a surface) and an
 * amount of metal. The pool on the home page and the wake that follows the scrolling both run on it.
 */
export const QUAD = `in vec2 aEdge; out vec2 uv; void main() { uv = aEdge * 0.5 + 0.5; gl_Position = vec4(aEdge, 0.0, 1.0); }`;
const SPLAT = `in vec2 uv; out vec4 o; uniform sampler2D uA; uniform vec2 uAt; uniform vec4 uPush; uniform float uSize; uniform vec2 uShape; void main() { vec2 d = (uv - uAt) * uShape; o = texture(uA, uv) + uPush * exp(-dot(d, d) / uSize); }`;
const CARRY = `in vec2 uv; out vec4 o; uniform sampler2D uFlow; uniform sampler2D uA; uniform float uDt; uniform vec4 uKeep; uniform float uFold; uniform vec2 uSlide; void main() { vec2 v = texture(uFlow, uv).xy * uDt; o = (texture(uA, uv - v - uSlide) - vec4(v * uFold, 0.0, 0.0)) * uKeep; }`;
const GAPS = `in vec2 uv; out vec4 o; uniform sampler2D uA; uniform vec2 uPx; void main() { float l = texture(uA, uv - vec2(uPx.x, 0.0)).x, r = texture(uA, uv + vec2(uPx.x, 0.0)).x, b = texture(uA, uv - vec2(0.0, uPx.y)).y, t = texture(uA, uv + vec2(0.0, uPx.y)).y; o = vec4(0.5 * ((r - l) / uPx.x + (t - b) / uPx.y) * uPx.y, 0.0, 0.0, 1.0); }`;
const PRESS = `in vec2 uv; out vec4 o; uniform sampler2D uA; uniform sampler2D uB; uniform vec2 uPx; void main() { float l = texture(uA, uv - vec2(uPx.x, 0.0)).x, r = texture(uA, uv + vec2(uPx.x, 0.0)).x, b = texture(uA, uv - vec2(0.0, uPx.y)).x, t = texture(uA, uv + vec2(0.0, uPx.y)).x; o = vec4((l + r + b + t - texture(uB, uv).x) * 0.25, 0.0, 0.0, 1.0); }`;
const CLEAN = `in vec2 uv; out vec4 o; uniform sampler2D uA; uniform sampler2D uB; uniform vec2 uPx; void main() { float l = texture(uB, uv - vec2(uPx.x, 0.0)).x, r = texture(uB, uv + vec2(uPx.x, 0.0)).x, b = texture(uB, uv - vec2(0.0, uPx.y)).x, t = texture(uB, uv + vec2(0.0, uPx.y)).x; o = vec4(texture(uA, uv).xy - 0.5 * vec2(r - l, t - b) * vec2(uPx.y / uPx.x, 1.0), 0.0, 1.0); }`;

/** The five programs of the solver. Hand them to `programs()` together with your own. */
export const SOLVER = { splat: [QUAD, SPLAT, ["aEdge"]], carry: [QUAD, CARRY, ["aEdge"]], gaps: [QUAD, GAPS, ["aEdge"]], press: [QUAD, PRESS, ["aEdge"]], clean: [QUAD, CLEAN, ["aEdge"]] } satisfies Record<string, Source>;
export type Solver = Record<keyof typeof SOLVER, Program>;

interface Pool { texture: WebGLTexture; frame: WebGLFramebuffer; w: number; h: number }
type Pair = [Pool, Pool];
interface Push { x: number; y: number; dx: number; dy: number; size: number; pour: number; tall: number }

export interface FluidOptions {
  /** Width and height of the flow and of what it carries. */
  flow: [number, number]; load: [number, number];
  /** Rounds of pressure: more is more precise, and slower. */
  rounds: number;
  /** How fast the flow dies down, the folds settle and poured metal runs off, per second. */
  calm: number; fade: number; drain?: number;
}

export class Fluid {
  private flow: Pair;
  private load: Pair;
  private pressure: Pair;
  private gaps: Pool;
  readonly quad: WebGLVertexArrayObject;
  private wait: Push[] = [];

  constructor(private gl: WebGL2RenderingContext, private opt: FluidOptions, private p: Solver) {
    if (!gl.getExtension("EXT_color_buffer_float") && !gl.getExtension("EXT_color_buffer_half_float")) throw new Error("no float targets");
    this.quad = gl.createVertexArray()!; gl.bindVertexArray(this.quad); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0); gl.bindVertexArray(null);
    const pool = ([w, h]: [number, number]): Pool => { const texture = gl.createTexture()!, frame = gl.createFramebuffer()!; gl.activeTexture(gl.TEXTURE2); gl.bindTexture(gl.TEXTURE_2D, texture); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA16F, w, h, 0, gl.RGBA, gl.HALF_FLOAT, null); for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v); gl.bindFramebuffer(gl.FRAMEBUFFER, frame); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, texture, 0); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); return { texture, frame, w, h }; }, two = (size: [number, number]): Pair => [pool(size), pool(size)];
    this.flow = two(opt.flow); this.load = two(opt.load); this.pressure = two(opt.flow); this.gaps = pool(opt.flow); gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.activeTexture(gl.TEXTURE0);
  }

  /** What the fluid carries right now. */
  get carried(): WebGLTexture { return this.load[0].texture; }

  /** Push the fluid at a point (0 to 1, from the bottom left), in screens per second. `pour` adds metal there, `tall` stretches the spot upwards. */
  push(x: number, y: number, dx: number, dy: number, size = 0.0022, pour = 0, tall = 1) { if (this.wait.length < 16) this.wait.push({ x, y, dx, dy, size, pour, tall }); }

  private pass(p: Program, to: Pool, inputs: Record<string, WebGLTexture>, set?: () => void) {
    const { gl } = this; p.use(); gl.bindFramebuffer(gl.FRAMEBUFFER, to.frame); gl.viewport(0, 0, to.w, to.h); Object.entries(inputs).forEach(([name, t], i) => { gl.activeTexture(gl.TEXTURE2 + i); gl.bindTexture(gl.TEXTURE_2D, t); gl.uniform1i(p.at(name), 2 + i); }); set?.(); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  }

  /** @param slide moves everything along, in screens: the page underneath has been scrolled */
  step(dt: number, aspect: number, slide = 0) {
    const { gl, p, opt } = this; gl.disable(gl.BLEND); gl.disable(gl.DEPTH_TEST); gl.disable(gl.CULL_FACE); gl.bindVertexArray(this.quad); const px = (q: Program) => gl.uniform2f(q.at("uPx"), 1 / this.flow[0].w, 1 / this.flow[0].h);
    const splat = (pair: Pair, s: Push, value: [number, number, number, number]) => { this.pass(p.splat, pair[1], { uA: pair[0].texture }, () => { gl.uniform2f(p.splat.at("uAt"), s.x, s.y); gl.uniform4f(p.splat.at("uPush"), ...value); gl.uniform1f(p.splat.at("uSize"), s.size); gl.uniform2f(p.splat.at("uShape"), aspect, 1 / s.tall); }); pair.reverse(); };
    for (const s of this.wait.splice(0)) { splat(this.flow, s, [s.dx, s.dy, 0, 0]); if (s.pour) splat(this.load, s, [0, 0, s.pour, 0]); }
    this.pass(p.gaps, this.gaps, { uA: this.flow[0].texture }, () => px(p.gaps));
    for (let i = 0; i < opt.rounds; i++) { this.pass(p.press, this.pressure[1], { uA: this.pressure[0].texture, uB: this.gaps.texture }, () => px(p.press)); this.pressure.reverse(); }
    this.pass(p.clean, this.flow[1], { uA: this.flow[0].texture, uB: this.pressure[0].texture }, () => px(p.clean)); this.flow.reverse();
    const carry = (pair: Pair, keep: [number, number, number, number], fold: number) => { this.pass(p.carry, pair[1], { uFlow: this.flow[0].texture, uA: pair[0].texture }, () => { gl.uniform1f(p.carry.at("uDt"), dt); gl.uniform4f(p.carry.at("uKeep"), ...keep); gl.uniform1f(p.carry.at("uFold"), fold); gl.uniform2f(p.carry.at("uSlide"), 0, slide); }); pair.reverse(); };
    const settle = Math.exp(-dt * opt.fade), calm = Math.exp(-dt * opt.calm); carry(this.load, [settle, settle, Math.exp(-dt * (opt.drain ?? opt.fade)), 1], 1); carry(this.flow, [calm, calm, 1, 1], 0); gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.activeTexture(gl.TEXTURE0); gl.bindVertexArray(null);
  }
}

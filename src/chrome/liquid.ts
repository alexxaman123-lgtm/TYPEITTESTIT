import { LIGHT, program, type Program, type Vec3 } from "./gl";

/**
 * Molten metal you can stir. A real fluid is solved on the graphics card (flow, pressure,
 * no gaps), and what it carries along is not colour but the shape of the surface: the
 * folds of the metal are dragged, stretched and slowly settle again.
 */
const QUAD = `in vec2 aEdge; out vec2 uv; void main() { uv = aEdge * 0.5 + 0.5; gl_Position = vec4(aEdge, 0.0, 1.0); }`;
const SPLAT = `in vec2 uv; out vec4 o; uniform sampler2D uA; uniform vec2 uAt; uniform vec2 uPush; uniform float uSize; uniform float uAspect; void main() { vec2 d = uv - uAt; d.x *= uAspect; o = texture(uA, uv) + vec4(uPush * exp(-dot(d, d) / uSize), 0.0, 0.0); }`;
const CARRY = `in vec2 uv; out vec4 o; uniform sampler2D uFlow; uniform sampler2D uA; uniform float uDt; uniform float uKeep; uniform float uFold; void main() { vec2 v = texture(uFlow, uv).xy * uDt; o = (texture(uA, uv - v) - vec4(v * uFold, 0.0, 0.0)) * uKeep; }`;
const GAPS = `in vec2 uv; out vec4 o; uniform sampler2D uA; uniform vec2 uPx; void main() { float l = texture(uA, uv - vec2(uPx.x, 0.0)).x, r = texture(uA, uv + vec2(uPx.x, 0.0)).x, b = texture(uA, uv - vec2(0.0, uPx.y)).y, t = texture(uA, uv + vec2(0.0, uPx.y)).y; o = vec4(0.5 * ((r - l) / uPx.x + (t - b) / uPx.y) * uPx.y, 0.0, 0.0, 1.0); }`;
const PRESS = `in vec2 uv; out vec4 o; uniform sampler2D uA; uniform sampler2D uB; uniform vec2 uPx; void main() { float l = texture(uA, uv - vec2(uPx.x, 0.0)).x, r = texture(uA, uv + vec2(uPx.x, 0.0)).x, b = texture(uA, uv - vec2(0.0, uPx.y)).x, t = texture(uA, uv + vec2(0.0, uPx.y)).x; o = vec4((l + r + b + t - texture(uB, uv).x) * 0.25, 0.0, 0.0, 1.0); }`;
const CLEAN = `in vec2 uv; out vec4 o; uniform sampler2D uA; uniform sampler2D uB; uniform vec2 uPx; void main() { float l = texture(uB, uv - vec2(uPx.x, 0.0)).x, r = texture(uB, uv + vec2(uPx.x, 0.0)).x, b = texture(uB, uv - vec2(0.0, uPx.y)).x, t = texture(uB, uv + vec2(0.0, uPx.y)).x; o = vec4(texture(uA, uv).xy - 0.5 * vec2(r - l, t - b) * vec2(uPx.y / uPx.x, 1.0), 0.0, 1.0) ; }`;
const METAL = `${LIGHT}
in vec2 uv; out vec4 o; uniform sampler2D uFoldMap; uniform float uTime; uniform float uAspect; uniform float uAlpha; uniform float uCalm; uniform vec3 uAccent;
float surface(vec2 p) { for (float i = 1.0; i < 4.0; i++) { p.x += 0.62 / i * sin(i * 1.55 * p.y + uTime * 0.23 + 0.3 * i); p.y += 0.58 / i * sin(i * 1.7 * p.x - uTime * 0.19 + 1.7 * i); } return sin(p.x * 1.3 + p.y) + 0.35 * sin(p.y * 2.1 - p.x); }
void main() {
  vec2 fold = texture(uFoldMap, uv).xy, p = (uv - 0.5 + fold) * vec2(uAspect, 1.0) * 1.95 + 3.0; float e = 0.012, h = surface(p); vec2 g = vec2(surface(p + vec2(e, 0.0)) - h, surface(p + vec2(0.0, e)) - h) / e;
  vec3 n = normalize(vec3(-g * 0.52, 1.0)), r = reflect(vec3((uv - 0.5) * vec2(uAspect, 1.0) * 0.5, -1.0), n); float c = cos(0.95), s = sin(0.95); r = vec3(r.x, r.y * c + r.z * s, -r.y * s + r.z * c);
  vec3 metal = studio(normalize(r), 1.6) * 0.66; metal += uAccent * smoothstep(0.02, 0.16, length(fold)) * 0.1;
  // Dark where the words are, bright at the edges.
  vec2 q = (uv - 0.5) * vec2(min(uAspect, 1.7) / 1.7, 1.0); float quiet = mix(1.0, smoothstep(0.12, 0.66, length(q * vec2(1.0, 1.2))), uCalm); o = vec4(film(metal * mix(0.07, 1.0, quiet)), 1.0) * uAlpha;
}`;

interface Pool { texture: WebGLTexture; frame: WebGLFramebuffer; w: number; h: number }

export class Liquid {
  private p: Record<"splat" | "carry" | "gaps" | "press" | "clean" | "metal", Program>;
  private flow: [Pool, Pool];
  private fold: [Pool, Pool];
  private pressure: [Pool, Pool];
  private gaps: Pool;
  private vao: WebGLVertexArrayObject;
  private wait: Array<[number, number, number, number, number]> = [];
  private time = 20;

  constructor(private gl: WebGL2RenderingContext) {
    if (!gl.getExtension("EXT_color_buffer_float") && !gl.getExtension("EXT_color_buffer_half_float")) throw new Error("no float targets"); gl.getExtension("OES_texture_float_linear");
    const make = (f: string) => program(gl, QUAD, f, ["aEdge"]); this.p = { splat: make(SPLAT), carry: make(CARRY), gaps: make(GAPS), press: make(PRESS), clean: make(CLEAN), metal: make(METAL) };
    this.vao = gl.createVertexArray()!; gl.bindVertexArray(this.vao); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0); gl.bindVertexArray(null);
    const pool = (w: number, h: number): Pool => { const texture = gl.createTexture()!, frame = gl.createFramebuffer()!; gl.activeTexture(gl.TEXTURE2); gl.bindTexture(gl.TEXTURE_2D, texture); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA16F, w, h, 0, gl.RGBA, gl.HALF_FLOAT, null); for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v); gl.bindFramebuffer(gl.FRAMEBUFFER, frame); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, texture, 0); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); return { texture, frame, w, h }; }, two = (w: number, h: number): [Pool, Pool] => [pool(w, h), pool(w, h)];
    this.flow = two(160, 96); this.fold = two(320, 192); this.pressure = two(160, 96); this.gaps = pool(160, 96); gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.activeTexture(gl.TEXTURE0);
  }

  /** Push the metal at a point (0 to 1, from the bottom left), in screens per second. */
  push(x: number, y: number, dx: number, dy: number, size = 0.0022) { if (this.wait.length < 12) this.wait.push([x, y, dx, dy, size]); }

  private pass(p: Program, to: Pool, inputs: Record<string, WebGLTexture>, set?: () => void) {
    const { gl } = this; p.use(); gl.bindFramebuffer(gl.FRAMEBUFFER, to.frame); gl.viewport(0, 0, to.w, to.h); Object.entries(inputs).forEach(([name, t], i) => { gl.activeTexture(gl.TEXTURE2 + i); gl.bindTexture(gl.TEXTURE_2D, t); gl.uniform1i(p.at(name), 2 + i); }); set?.(); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  }

  step(dt: number, aspect: number) {
    const { gl, p } = this; this.time += dt; gl.disable(gl.BLEND); gl.disable(gl.DEPTH_TEST); gl.disable(gl.CULL_FACE); gl.bindVertexArray(this.vao); const px = (q: Program) => gl.uniform2f(q.at("uPx"), 1 / this.flow[0].w, 1 / this.flow[0].h);
    for (const [x, y, dx, dy, size] of this.wait.splice(0)) { this.pass(p.splat, this.flow[1], { uA: this.flow[0].texture }, () => { gl.uniform2f(p.splat.at("uAt"), x, y); gl.uniform2f(p.splat.at("uPush"), dx, dy); gl.uniform1f(p.splat.at("uSize"), size); gl.uniform1f(p.splat.at("uAspect"), aspect); }); this.flow.reverse(); }
    this.pass(p.gaps, this.gaps, { uA: this.flow[0].texture }, () => px(p.gaps));
    for (let i = 0; i < 14; i++) { this.pass(p.press, this.pressure[1], { uA: this.pressure[0].texture, uB: this.gaps.texture }, () => px(p.press)); this.pressure.reverse(); }
    this.pass(p.clean, this.flow[1], { uA: this.flow[0].texture, uB: this.pressure[0].texture }, () => px(p.clean)); this.flow.reverse();
    const carry = (pair: [Pool, Pool], keep: number, fold: number) => { this.pass(p.carry, pair[1], { uFlow: this.flow[0].texture, uA: pair[0].texture }, () => { gl.uniform1f(p.carry.at("uDt"), dt); gl.uniform1f(p.carry.at("uKeep"), keep); gl.uniform1f(p.carry.at("uFold"), fold); }); pair.reverse(); };
    carry(this.fold, Math.exp(-dt * 0.42), 1); carry(this.flow, Math.exp(-dt * 0.9), 0); gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.activeTexture(gl.TEXTURE0); gl.bindVertexArray(null);
  }

  /** Paints the surface over the whole canvas. `calm` darkens the middle, where text sits. */
  draw(w: number, h: number, moon: Vec3, accent: Vec3, white: number, alpha = 1, calm = 1) {
    const { gl } = this, q = this.p.metal; gl.viewport(0, 0, w, h); gl.disable(gl.DEPTH_TEST); gl.disable(gl.CULL_FACE); q.use(); gl.uniform1i(q.at("uStudio"), 0); gl.activeTexture(gl.TEXTURE2); gl.bindTexture(gl.TEXTURE_2D, this.fold[0].texture); gl.uniform1i(q.at("uFoldMap"), 2); gl.activeTexture(gl.TEXTURE0);
    gl.uniform1f(q.at("uTime"), this.time); gl.uniform1f(q.at("uAspect"), w / h); gl.uniform1f(q.at("uAlpha"), alpha); gl.uniform1f(q.at("uCalm"), calm); gl.uniform1f(q.at("uWhite"), white); gl.uniform3fv(q.at("uMoon"), moon); gl.uniform3fv(q.at("uAccent"), accent); gl.bindVertexArray(this.vao); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); gl.bindVertexArray(null);
  }
}

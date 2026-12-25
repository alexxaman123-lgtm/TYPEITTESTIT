import type { Program, Source } from "../chrome/gl";
import small from "../assets/worlds/clouds.avif?url";
import older from "../assets/worlds/clouds.webp?url";
import { AIR, air, type View } from "./kit";
import { picture } from "./strip";

/**
 * Real-looking clouds for little work: scripts/worlds/clouds.js computed ten of them once, with
 * the light inside them, and kept what they look like when the sun stands on the right (red) and
 * on the left (blue). Here they are lit again for the sun of the chosen theme, placed in depth
 * and moved past each other.
 */
export const TOWERS = [0, 1, 2, 3], BANKS = [4, 5, 7], PUFFS = [6, 9], VEIL = 8;
/** Left, bottom, width and height in the sheet, from 0 to 1. The same as CELLS in the script. */
const CELLS = [[0, 0.5, 0.25, 0.5], [0.25, 0.5, 0.25, 0.5], [0.5, 0.5, 0.25, 0.5], [0.75, 0.5, 0.25, 0.5], [0, 0.25, 0.375, 0.25], [0.375, 0.25, 0.375, 0.25], [0.75, 0.25, 0.25, 0.25], [0, 0, 0.375, 0.25], [0.375, 0, 0.375, 0.25], [0.75, 0, 0.25, 0.25]];
/** Width of each kind for a height of 1. */
export const SHAPE = CELLS.map(([, , w, h]) => (w * 2) / h);
const MOST = 160;

export const PUFFED: Source = [`
in vec4 aBox; in vec4 aCell; in vec4 aMood; uniform vec2 uStage; out vec2 vAt; out vec2 vIn; out vec4 vMood; out vec2 vWhere;
void main() { vec2 q = vec2(float(gl_VertexID & 1), float(gl_VertexID >> 1)); vIn = q; vAt = aCell.xy + vec2(aCell.z < 0.0 ? 1.0 - q.x : q.x, q.y) * abs(aCell.zw); vMood = vec4(aMood.x, aMood.y, aMood.z, aMood.w * (aCell.z < 0.0 ? -1.0 : 1.0)); vec2 p = aBox.xy + vec2(q.x, -q.y) * aBox.zw; vWhere = vec2(p.x, uStage.y - p.y) / uStage; gl_Position = vec4(vWhere * 2.0 - 1.0, 0.0, 1.0); }`,
`${AIR}
in vec2 vAt; in vec2 vIn; in vec4 vMood; in vec2 vWhere; out vec4 o; uniform sampler2D uSheet; uniform sampler2D uNoise; uniform float uLow;
void main() {
  // The air moves inside them: very slowly, every head of cloud keeps changing its shape.
  vec2 stir = (texture(uNoise, vIn * vec2(0.9, 0.6) + vec2(uTime * 0.006, -uTime * 0.013) + vWhere.x * 0.2).rg - 0.5) * vec2(0.012, 0.02) * smoothstep(0.0, 0.2, vIn.y) * smoothstep(1.0, 0.85, vIn.y);
  vec3 t = texture(uSheet, vAt + stir).rgb; float a = t.g; if (a < 0.006) discard; vec2 l = clamp((vMood.w < 0.0 ? t.br : t.rb) / a, 0.0, 1.0);
  float d = toSun(vWhere), side = clamp(0.5 + (uSunAt.x - vWhere.x) * uFrame.w * 1.7, 0.0, 1.0), lit = mix(l.y, l.x, side), open = (l.x + l.y) * 0.5, close = exp(-d * 2.6), thin = 1.0 - a;
  // Full sun on the side that faces it, light from the sky in the folds, and a bright seam where the sun shines through an edge.
  vec3 warm = mix(uLight, uCore, close * mix(0.9, 0.3, uDay)), c = uShade * (0.3 + 1.6 * open) + uAir * open * mix(0.8, 0.16, uDay) + warm * sq(lit) * vMood.y * mix(0.26 + 1.25 * close, 0.92, uDay) + warm * (thin * 1.5 + 0.2 * open) * close * close * mix(1.5, 0.5, uDay);
  c = mix(c, sky(vWhere), vMood.x); a *= mix(1.0, smoothstep(0.02, 0.34, vIn.y), uLow) * vMood.z; o = vec4(film(c) * a, a);
}`, ["aBox", "aCell", "aMood"]];

export class Sheet {
  private data = new Float32Array(MOST * 12); private n = 0; private buffer: WebGLBuffer; private shape: WebGLVertexArrayObject;
  private constructor(private gl: WebGL2RenderingContext, private p: Program, private texture: WebGLTexture) {
    this.buffer = gl.createBuffer()!; this.shape = gl.createVertexArray()!; gl.bindVertexArray(this.shape); gl.bindBuffer(gl.ARRAY_BUFFER, this.buffer); gl.bufferData(gl.ARRAY_BUFFER, this.data.byteLength, gl.DYNAMIC_DRAW);
    for (let i = 0; i < 3; i++) { gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, 4, gl.FLOAT, false, 48, i * 16); gl.vertexAttribDivisor(i, 1); } gl.bindVertexArray(null);
  }
  static async open(gl: WebGL2RenderingContext, p: Program): Promise<Sheet> {
    return new Sheet(gl, p, await picture(gl, [small, older], false));
  }
  /** Puts a cloud on the pile: middle, foot and width in CSS pixels, how much haze lies before it (0 to 1), how much sun reaches it. Far ones first. */
  add(kind: number, x: number, foot: number, w: number, haze = 0, seen = 1, flip = false, tall = 1, sunny = 1) {
    if (this.n >= MOST || seen <= 0) return; const [u, b, cw, ch] = CELLS[kind], inset = 0.0015, h = (w / SHAPE[kind]) * tall; this.data.set([x - w / 2, foot, w, h, u + inset, b + inset, (cw - inset * 2) * (flip ? -1 : 1), ch - inset * 2, haze, sunny, seen, 1], this.n++ * 12);
  }
  /** Paints the pile and clears it. `low` lets the feet of the clouds melt away, for a sea of them. */
  draw(v: View, w: number, h: number, low = 0) {
    const { gl, p } = this; if (!this.n) return; p.use(); air(gl, p, v, w, h); gl.activeTexture(gl.TEXTURE11); gl.bindTexture(gl.TEXTURE_2D, this.texture); gl.uniform1i(p.at("uSheet"), 11); gl.uniform1i(p.at("uNoise"), 4); gl.uniform2f(p.at("uStage"), v.w, v.h); gl.uniform1f(p.at("uLow"), low);
    gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.bindVertexArray(this.shape); gl.bindBuffer(gl.ARRAY_BUFFER, this.buffer); gl.bufferSubData(gl.ARRAY_BUFFER, 0, this.data, 0, this.n * 12); gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, this.n); gl.bindVertexArray(null); gl.disable(gl.BLEND); this.n = 0;
  }
  destroy() { const { gl } = this; gl.deleteTexture(this.texture); gl.deleteBuffer(this.buffer); gl.deleteVertexArray(this.shape); }
}

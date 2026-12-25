import type { Program, Source } from "../chrome/gl";
import type { View } from "./kit";

/** Small things in the air: snow in the mountains, spray at the waterfall. The graphics chip works out by itself where each one is. */
export const FLAKES: Source = [`
uniform vec4 uStage; uniform vec4 uWind; uniform float uSize; out float vA; out float vY; float h(float n) { return fract(sin(n * 12.9898) * 43758.5453); }
void main() {
  float n = float(gl_VertexID) + 1.0, z = 0.25 + 0.75 * h(n * 0.31) * h(n * 0.31), fall = uStage.z * (0.018 + 0.05 * h(n * 0.77)) * (0.5 + z); vec2 p = vec2(fract(h(n) - (uWind.x * z + uStage.z * 0.012) - 0.012 * sin(uStage.z * 0.9 * (0.6 + h(n * 1.7)) + n)), fract(h(n * 2.3) + fall * uWind.y));
  p = p * vec2(1.06, 1.08) - vec2(0.03, 0.04); vA = smoothstep(0.0, 0.08, p.y) * (0.25 + 0.75 * z) * (0.7 + 0.3 * sin(n + uStage.z)); vY = p.y * uStage.y; gl_PointSize = max(1.5, uSize * z * z * uStage.w + 1.0); gl_Position = vec4(p.x * 2.0 - 1.0, 1.0 - p.y * 2.0, 0.0, 1.0);
}`, `in float vA; in float vY; out vec4 o; uniform vec4 uTint; uniform vec4 uBand; void main() { float q = (vY - uBand.x) / uBand.y, a = vA * uTint.a * smoothstep(0.5, 0.12, length(gl_PointCoord - 0.5)) * (1.0 - 0.85 * uBand.z * exp(-q * q)); o = vec4(uTint.rgb * a, a); }`, []];

export function flakes(gl: WebGL2RenderingContext, p: Program, v: View, ratio: number, kind: "snow" | "spray", tint: number[], band: number[], seen: number) {
  const snow = kind === "snow", many = Math.round((v.w * v.h) / (snow ? 5200 : 9000)); p.use(); gl.uniform4f(p.at("uStage"), v.w, v.h, v.time % 3600, ratio); gl.uniform4f(p.at("uWind"), v.way * (snow ? 0.34 : 0.15), snow ? 1 : -0.45, 0, 0); gl.uniform1f(p.at("uSize"), snow ? 5.5 : 3.6);
  gl.uniform4f(p.at("uTint"), tint[0], tint[1], tint[2], seen * (snow ? 0.75 : 0.5)); gl.uniform4f(p.at("uBand"), band[0], band[1], band[2], 0); gl.drawArrays(gl.POINTS, 0, Math.min(320, many));
}

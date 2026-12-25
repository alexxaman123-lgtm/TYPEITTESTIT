import { animate, reducedMotion } from "../scene/ticker";
import { context, light, LIGHT, loadMesh, lookAt, mix, multiply, perspective, programs, studio, UNPACK, type Program, type Source, type Vec3 } from "./gl";

/** The GOAT in liquid chrome. He follows you with his head, and a tap sends a ripple through him. */
const VERTEX = `${UNPACK}
in vec3 aPosition; in vec2 aNormal; in float aShade; uniform mat4 uView; uniform mat3 uTurn; uniform float uReach; uniform float uTime; uniform vec4 uTap; uniform float uMelt; out vec3 vP; out vec3 vN; out float vShade;
void main() {
  vec3 p = aPosition * uReach, n = unpack(aNormal);
  // A ripple runs out from where he was touched.
  float d = distance(p, uTap.xyz), wave = sin(d * 1.15 - uTap.w * 17.0) * exp(-pow((d - uTap.w * 15.0) / 5.0, 2.0)) * exp(-uTap.w * 1.7) * 1.1; p += n * wave * 0.55; n = normalize(n + normalize(p - uTap.xyz + 1e-4) * -wave * 0.9);
  // Unformed metal: the surface swims before it settles into a goat.
  vec3 q = p * 0.33; vec3 swim = vec3(sin(q.y * 1.7 + uTime * 2.1) + sin(q.z * 2.3 - uTime * 1.3), sin(q.x * 2.1 - uTime * 1.7) + sin(q.z * 1.6 + uTime * 1.1), sin(q.x * 1.8 + uTime * 1.5) + sin(q.y * 2.4 + uTime * 0.9)); p = mix(p, normalize(p + vec3(0.0, 6.0, 4.0) + 1e-3) * 11.0 - vec3(0.0, 6.0, 4.0), uMelt * 0.92) + swim * uMelt * 1.3; n = normalize(mix(n, normalize(p + vec3(0.0, 6.0, 4.0)) + swim * 0.22, uMelt));
  vP = uTurn * p; vN = uTurn * n; vShade = aShade; gl_Position = uView * vec4(vP, 1.0);
}`;
const FRAGMENT = `${LIGHT}
in vec3 vP; in vec3 vN; in float vShade; out vec4 color; uniform vec3 uEye; uniform float uAlpha; uniform float uFoot;
void main() {
  vec3 n = normalize(vN), v = normalize(uEye - vP), r = reflect(-v, n); float f = 1.0 - max(dot(n, v), 0.0), shade = vShade * vShade;
  // What reflects upwards into his own shape sees himself, not the lamps.
  vec3 c = studio(r, 0.9) * mix(0.16, 1.0, shade) * mix(vec3(0.86, 0.88, 0.92), vec3(1.0), pow(f, 3.0)); c += uMoon * pow(f, 2.6) * 0.55 * shade * smoothstep(-0.4, 0.8, n.x * 0.5 - n.y * 0.6 + 0.2);
  float a = smoothstep(uFoot, uFoot + 9.0, vP.y) * uAlpha; color = vec4(film(c * 1.1) * a, a);
}`;
const SOURCES = { metal: [VERTEX, FRAGMENT, ["aPosition", "aNormal", "aShade"]] } satisfies Record<string, Source>;

export class Bust {
  private look = { x: 0, y: 0, tx: 0, ty: 0 };
  private tap = { at: [0, 0, 0] as Vec3, age: 9 };
  private alpha = 0;
  private melt = 1;
  private time = 0;
  private spin = 0;
  private asked = false;
  private stop: () => void = () => undefined;
  private part: { vao: WebGLVertexArrayObject; count: number; reach: number } | null = null;
  private onMove = (e: PointerEvent) => { const r = this.canvas.getBoundingClientRect(); if (e.pointerType === "touch") return; this.look.tx = Math.max(-1, Math.min(1, (e.clientX - r.left - r.width / 2) / (window.innerWidth * 0.5))); this.look.ty = Math.max(-1, Math.min(1, (e.clientY - r.top - r.height / 2) / (window.innerHeight * 0.6))); };
  private onTap = (e: PointerEvent) => { const r = this.canvas.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - 0.5, y = 0.5 - (e.clientY - r.top) / r.height; this.tap = { at: [x * 46 * (r.width / r.height), y * 46 - 2, 8], age: 0 }; };

  static async create(canvas: HTMLCanvasElement): Promise<Bust | null> { const gl = context(canvas); if (!gl) return null; try { return new Bust(canvas, gl, (await programs(gl, SOURCES)).metal); } catch { return null; } }
  private constructor(private canvas: HTMLCanvasElement, private gl: WebGL2RenderingContext, private program: Program) {
    studio(gl);
    window.addEventListener("pointermove", this.onMove, { passive: true }); canvas.addEventListener("pointerdown", this.onTap);
    if (!reducedMotion()) this.stop = animate(canvas, (dt) => this.frame(dt));
  }
  /** Fetches the goat himself. The rest can be prepared long before, but he is heavy, so he comes only when someone is about to see him. */
  load() {
    const { gl } = this; if (this.asked) return; this.asked = true;
    void loadMesh("/3d/goat.mesh").then((m) => { if (gl.isContextLost()) return; const vao = gl.createVertexArray()!; gl.bindVertexArray(vao); const put = (i: number, data: BufferSource, n: number, type: number) => { gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW); gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, n, type, true, 0, 0); };
      put(0, m.position as BufferSource, 3, gl.SHORT); put(1, m.normal as BufferSource, 2, gl.BYTE); put(2, m.shade as BufferSource, 1, gl.UNSIGNED_BYTE); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, m.index as BufferSource, gl.STATIC_DRAW); gl.bindVertexArray(null); this.part = { vao, count: m.count, reach: m.reach };
      if (reducedMotion()) { this.alpha = 1; this.melt = 0; this.frame(0.016); } }).catch(() => undefined);
  }
  destroy() { this.stop(); window.removeEventListener("pointermove", this.onMove); this.canvas.removeEventListener("pointerdown", this.onTap); this.gl.getExtension("WEBGL_lose_context")?.loseContext(); }
  /** Turns him with the scroll: -1 to 1. */
  setSpin(v: number) { this.spin = v; }

  private frame(dt: number) {
    const { gl, canvas, part, program: p } = this; if (!part) return; this.time += dt; const k = (rate: number) => 1 - Math.exp(-dt * rate); this.look.x = mix(this.look.x, this.look.tx, k(3.2)); this.look.y = mix(this.look.y, this.look.ty, k(3.2)); this.alpha = mix(this.alpha, 1, k(3)); this.melt = mix(this.melt, 0, k(1.9)); this.tap.age += dt;
    const w = canvas.clientWidth || 1, h = canvas.clientHeight || 1, ratio = Math.min(window.devicePixelRatio || 1, 2), W = Math.round(w * ratio), H = Math.round(h * ratio); if (canvas.width !== W || canvas.height !== H) { canvas.width = W; canvas.height = H; }
    const yaw = this.look.x * 0.62 + this.spin * 0.7 + Math.sin(this.time * 0.45) * 0.07, pitch = this.look.y * 0.26 + Math.sin(this.time * 0.6) * 0.025, cy = Math.cos(yaw), sy = Math.sin(yaw), cx = Math.cos(pitch), sx = Math.sin(pitch);
    const aspect = w / h, fov = 0.5, far = Math.max(31, 25 / aspect) / Math.tan(fov / 2), eye: Vec3 = [0, -1, far], view = multiply(perspective(fov, aspect, 10, 400), lookAt(eye, [0, -2.5, 0])), dark = document.documentElement.classList.contains("dark");
    gl.viewport(0, 0, W, H); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); gl.enable(gl.DEPTH_TEST); gl.enable(gl.CULL_FACE); p.use();
    gl.uniformMatrix4fv(p.at("uView"), false, view); gl.uniformMatrix3fv(p.at("uTurn"), false, new Float32Array([cy, sx * sy, -cx * sy, 0, cx, sx, sy, -sx * cy, cx * cy])); gl.uniform3fv(p.at("uEye"), eye); gl.uniform1i(p.at("uStudio"), 0); gl.uniform3fv(p.at("uMoon"), light("--app-moon", "#e3203f")); gl.uniform1f(p.at("uWhite"), dark ? 1.15 : 1.3); gl.uniform1f(p.at("uReach"), part.reach); gl.uniform1f(p.at("uTime"), this.time); gl.uniform4f(p.at("uTap"), ...this.tap.at, this.tap.age); gl.uniform1f(p.at("uMelt"), this.melt < 0.002 ? 0 : this.melt); gl.uniform1f(p.at("uAlpha"), this.alpha); gl.uniform1f(p.at("uFoot"), -31);
    gl.bindVertexArray(part.vao); gl.drawElements(gl.TRIANGLES, part.count, gl.UNSIGNED_SHORT, 0); gl.bindVertexArray(null);
  }
}

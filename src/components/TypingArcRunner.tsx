import { useCallback, useEffect, useLayoutEffect, useRef, type CSSProperties } from "react";

// The arc is inset from the SVG edges so the entire runner stays on-screen.
export const FOCUS_ARC_PATH = "M 70 350 Q 800 -160 1530 350";
export const FOCUS_ARC_FILL_PATH = FOCUS_ARC_PATH + " L 1530 380 L 70 380 Z";

interface TypingArcRunnerProps {
  /** Normalized progress through the current passage/lap, from 0 to 1. */
  progress: number;
  /** Recent typing speed in WPM (trailing window, not a test-long average). */
  wpm: number;
  active: boolean;
  reducedMotion: boolean;
}

function clampProgress(value: number): number {
  return Math.min(1, Math.max(0, Number.isFinite(value) ? value : 0));
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

/*
 * Procedural, logo-faced chibi goat — the GOATTYPE mascot on the focus-mode arc.
 *
 * The goat faces LEFT (the direction of travel): forward is local -x, the
 * ground is local y = 0, up is local -y. All four legs are placed from a
 * quadruped gait cycle and solved with two-bone IK every frame, so hooves
 * genuinely plant on the arc during stance instead of the body hovering.
 * Slow typing walks (lateral 4-beat sequence), faster typing blends into a
 * diagonal trot, and sprinting adds body rock and bounce. When typing
 * stops he settles into a standing pose and dips his head. The whole goat
 * is rotated to the arc's tangent, and hoof targets follow the curve's own
 * deviation from that tangent, so he stays grounded even at the steep ends.
 */
const FWD = -1;
const UPPER_LEG = 13;
const LOWER_LEG = 13;
const BODY_Y = -22; // leg attach height (belly line)
const FRONT_X = -8; // front leg attach x
const BACK_X = 9; // back leg attach x
const GOAT_SCALE = 1.22;

interface Vec {
  x: number;
  y: number;
}

/** Two-bone IK: returns the joint (knee/hock) for start -> target. */
function solveJoint(
  start: Vec,
  target: Vec,
  l1: number,
  l2: number,
  poleSign: 1 | -1,
): Vec {
  const dx = target.x - start.x;
  const dy = target.y - start.y;
  const rawDist = Math.hypot(dx, dy) || 0.0001;
  const dist = clamp(rawDist, Math.abs(l1 - l2) + 0.05, l1 + l2 - 0.05);
  const ux = dx / rawDist;
  const uy = dy / rawDist;
  const along = (l1 * l1 - l2 * l2 + dist * dist) / (2 * dist);
  const height = Math.sqrt(Math.max(0, l1 * l1 - along * along));
  const px = -uy;
  const py = ux;
  return {
    x: start.x + ux * along + px * height * poleSign,
    y: start.y + uy * along + py * height * poleSign,
  };
}

/** Tapered limb: a capsule that narrows from wa at a to wb at b, so thigh,
    cannon bone and joints read as anatomy instead of a stick. */
function setLimb(el: SVGPathElement | null, a: Vec, b: Vec, wa: number, wb: number) {
  if (!el) return;
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const len = Math.hypot(dx, dy) || 0.0001;
  const nx = (-dy / len) * 0.5;
  const ny = (dx / len) * 0.5;
  const p = (x: number, y: number) => `${x.toFixed(2)} ${y.toFixed(2)}`;
  const ra = wa / 2;
  const rb = wb / 2;
  el.setAttribute(
    "d",
    `M ${p(a.x + nx * wa, a.y + ny * wa)} L ${p(b.x + nx * wb, b.y + ny * wb)} A ${rb.toFixed(2)} ${rb.toFixed(2)} 0 0 0 ${p(b.x - nx * wb, b.y - ny * wb)} L ${p(a.x - nx * wa, a.y - ny * wa)} A ${ra.toFixed(2)} ${ra.toFixed(2)} 0 0 0 ${p(a.x + nx * wa, a.y + ny * wa)} Z`,
  );
}

/** Compact hoof sitting on the ground at the hoof point.
    The first point stays the exact hoof position (used by verification). */
function setHoofBox(el: SVGPolygonElement | null, hoof: Vec) {
  if (!el) return;
  const toe = hoof.x + FWD * 4.6;
  const heel = hoof.x + FWD * -0.6;
  el.setAttribute(
    "points",
    `${hoof.x.toFixed(2)},${hoof.y.toFixed(2)} ${toe.toFixed(2)},${hoof.y.toFixed(2)} ${(toe - FWD * 0.9).toFixed(2)},${(hoof.y - 3.6).toFixed(2)} ${heel.toFixed(2)},${(hoof.y - 3.6).toFixed(2)}`,
  );
}

/** Per-leg gait configuration. Walk = lateral sequence, trot = diagonal pairs. */
interface LegConfig {
  attachX: number;
  /** Phase offset (fraction of a cycle) in a walk. */
  walkOffset: number;
  /** Phase offset (fraction of a cycle) in a trot. */
  trotOffset: number;
  /** Front legs fold forward (+1), hind legs fold at the hock (-1). */
  pole: 1 | -1;
  idleOffset: number;
}

const LEG_CONFIGS: LegConfig[] = [
  // Order matches the ref arrays / JSX: frontNear, frontFar, backNear, backFar.
  { attachX: FRONT_X, walkOffset: 0.25, trotOffset: 0.0, pole: 1, idleOffset: 1 },
  { attachX: FRONT_X, walkOffset: 0.75, trotOffset: 0.5, pole: 1, idleOffset: -1.5 },
  { attachX: BACK_X, walkOffset: 0.0, trotOffset: 0.5, pole: -1, idleOffset: -1 },
  { attachX: BACK_X, walkOffset: 0.5, trotOffset: 0.0, pole: -1, idleOffset: 1.5 },
];

export default function TypingArcRunner({
  progress,
  wpm,
  active,
  reducedMotion,
}: TypingArcRunnerProps) {
  const pathRef = useRef<SVGPathElement | null>(null);
  const runnerRef = useRef<SVGGElement | null>(null);
  const bodyRef = useRef<SVGGElement | null>(null);
  const headRef = useRef<SVGGElement | null>(null);
  const tailRef = useRef<SVGGElement | null>(null);
  const eyeRef = useRef<SVGGElement | null>(null);
  const hopRef = useRef<{ t0: number; done: boolean }>({ t0: -1, done: false });

  const upperRefs = useRef<(SVGPathElement | null)[]>([]);
  const lowerRefs = useRef<(SVGPathElement | null)[]>([]);
  const hoofRefs = useRef<(SVGPolygonElement | null)[]>([]);
  const trailRefs = useRef<(SVGPathElement | null)[]>([]);

  const targetProgressRef = useRef(clampProgress(progress));
  const targetWpmRef = useRef(Math.max(0, wpm));
  const activeRef = useRef(active);
  const displayedProgressRef = useRef(0);
  const smoothedWpmRef = useRef(0);
  const moveBlendRef = useRef(0);
  const phaseRef = useRef(0);
  const lastTargetRef = useRef(clampProgress(progress));
  const lastProgressChangeAtRef = useRef(0);
  // How far the arc's curve sits from its tangent line 26 path-units to
  // either side of the goat (in the goat's rotated frame). Hooves follow
  // this so a planted hoof touches the curve itself, not the tangent line.
  const groundCurveRef = useRef({ plus: 0, minus: 0, plusSpan: 26, minusSpan: 26, scale: GOAT_SCALE });
  // Pixel scale of the (non-uniformly stretched) SVG, so the goat is drawn
  // undistorted at any viewport width.
  const viewScaleRef = useRef({ sx: 1, sy: 1 });
  const trailRef = useRef<SVGPathElement | null>(null);
  const trailGlowRef = useRef<SVGPathElement | null>(null);
  const pathLengthRef = useRef(0);
  const velocityRef = useRef(0);
  const kickRef = useRef({ value: 0, velocity: 0 });
  const lastPlacedRef = useRef(-1);

  // Keep the RAF loop stable while typing. React only updates its targets.
  targetProgressRef.current = clampProgress(progress);
  targetWpmRef.current = clamp(Math.max(0, Number.isFinite(wpm) ? wpm : 0), 0, 160);
  activeRef.current = active;

  /** Places the goat on the arc, rotated to the arc's tangent there (in
   *  screen space, so a stretched SVG never squashes the goat). */
  const placeRunner = useCallback((runnerProgress: number) => {
    const path = pathRef.current;
    const runner = runnerRef.current;
    if (!path || !runner) return;
    const totalLength = pathLengthRef.current || (pathLengthRef.current = path.getTotalLength());
    // Travel is right-to-left: progress 0 sits at the right-hand end.
    const distance = totalLength * (0.985 - 0.97 * clampProgress(runnerProgress));
    const point = path.getPointAtLength(distance);
    const before = path.getPointAtLength(Math.max(0, distance - 10));
    const after = path.getPointAtLength(Math.min(totalLength, distance + 10));
    const { sx, sy } = viewScaleRef.current;
    const theta = Math.atan2((after.y - before.y) * sy, (after.x - before.x) * sx);
    const cos = Math.cos(theta);
    const sin = Math.sin(theta);
    const k = GOAT_SCALE * Math.sqrt(sx * sy);
    runner.setAttribute(
      "transform",
      `matrix(${((k * cos) / sx).toFixed(4)} ${((k * sin) / sy).toFixed(4)} ${((-k * sin) / sx).toFixed(4)} ${((k * cos) / sy).toFixed(4)} ${point.x.toFixed(2)} ${point.y.toFixed(2)})`,
    );
    // Curve deviation from the tangent, measured in screen pixels at +/-26
    // path units, for hoof grounding.
    const deviationAt = (offset: number) => {
      const q = path.getPointAtLength(Math.min(totalLength, Math.max(0, distance + offset)));
      const vx = (q.x - point.x) * sx;
      const vy = (q.y - point.y) * sy;
      return { dev: -sin * vx + cos * vy, span: Math.max(1, Math.abs(cos * vx + sin * vy)) };
    };
    const plus = deviationAt(26);
    const minus = deviationAt(-26);
    groundCurveRef.current = { plus: plus.dev, minus: minus.dev, plusSpan: plus.span, minusSpan: minus.span, scale: k };

    // Lit trail behind the goat: the part of the arc already covered.
    const trail = trailRef.current;
    const glow = trailGlowRef.current;
    if (trail && glow) {
      const dash = `0 ${distance.toFixed(1)} ${(totalLength - distance).toFixed(1)} ${totalLength.toFixed(1)}`;
      trail.setAttribute("stroke-dasharray", dash);
      glow.setAttribute("stroke-dasharray", dash);
    }
  }, []);

  /** Ground height of the curve itself under a hoof at local x. */
  const groundYAt = useCallback((localX: number) => {
    const g = groundCurveRef.current;
    const u = localX * g.scale;
    const dev = u >= 0 ? g.plus : g.minus;
    const span = u >= 0 ? g.plusSpan : g.minusSpan;
    const t = Math.min(1, Math.abs(u) / span);
    return (dev * t * t) / g.scale;
  }, []);

  /**
   * Draws one goat frame.
   * @param phase gait cycle phase in radians
   * @param move  0 = standing idle, 1 = fully moving (blends every hoof
   *              target so starting/stopping never freezes a hoof mid-air)
   * @param intensity 0..1 speed factor (stride, cadence, rock, trails)
   * @param nowMs clock for idle-only motion (tail sway)
   */
  const applyPose = useCallback(
    (phase: number, move: number, intensity: number, nowMs: number) => {
      const trotBlend = clamp((intensity - 0.28) / 0.34, 0, 1);
      const strideAmp = move * (4.5 + 7.5 * intensity);
      const liftAmp = move * (1.6 + 4 * intensity);

      // Celebration hop when the text is finished: two little jumps,
      // lifting the whole goat (hooves included) off the curve.
      const prog = targetProgressRef.current;
      if (prog >= 0.995 && !hopRef.current.done && hopRef.current.t0 < 0) {
        hopRef.current.t0 = nowMs;
      }
      if (prog < 0.9) {
        hopRef.current.done = false;
        hopRef.current.t0 = -1;
      }
      let hopLift = 0;
      if (hopRef.current.t0 >= 0) {
        const elapsed = nowMs - hopRef.current.t0;
        if (elapsed < 950) {
          hopLift = -Math.abs(Math.sin((elapsed / 950) * Math.PI * 2)) * 6.5;
        } else {
          hopRef.current.t0 = -1;
          hopRef.current.done = true;
        }
      }

      const kick = kickRef.current.value;
      const bounce =
        -move * (0.5 + 1.5 * intensity) * Math.abs(Math.sin(phase)) + hopLift + kick * 0.6;
      const rockDeg = move * Math.sin(phase) * (0.8 + 3.2 * intensity * intensity);

      if (bodyRef.current) {
        // Idle breathing: a barely-there chest swell while standing.
        const breathe = 1 + (1 - move) * 0.012 * Math.sin(nowMs / 620);
        bodyRef.current.setAttribute(
          "transform",
          `translate(0 ${bounce.toFixed(2)}) rotate(${rockDeg.toFixed(2)} 2 -35) scale(1 ${breathe.toFixed(3)})`,
        );
      }
      // Head: up and eager while running; dips down curiously when idle.
      if (headRef.current) {
        const headBob = move * Math.sin(phase * 2 + 0.6) * 0.7 + kick * 0.9;
        // Positive tilt raises the muzzle: head low when idle, up when running.
        const tilt = lerp(-9, 4 + 3 * intensity, move) - kick * 1.4;
        headRef.current.setAttribute(
          "transform",
          `translate(-24 ${(-47 + headBob).toFixed(2)}) rotate(${(-tilt).toFixed(2)} 0 0)`,
        );
      }
      // Blink: a soft 200ms blink every ~4.3s (ported detail).
      if (eyeRef.current) {
        const bp = nowMs % 4300;
        const blinkAmt =
          bp > 4050 && bp < 4250 ? Math.sin(((bp - 4050) / 200) * Math.PI) : 0;
        const scaleY = 1 - 0.88 * blinkAmt;
        eyeRef.current.setAttribute(
          "transform",
          `translate(-7 0.2) scale(1 ${scaleY.toFixed(3)}) translate(7 -0.2)`,
        );
      }
      // Tail: lazy sway when idle, happy wagging while moving.
      if (tailRef.current) {
        const wag =
          move > 0.05
            ? Math.sin(phase * 2) * (4 + 7 * intensity)
            : Math.sin(nowMs / 700) * 5;
        tailRef.current.setAttribute(
          "transform",
          `translate(14 -43) rotate(${wag.toFixed(2)} 0 0)`,
        );
      }

      LEG_CONFIGS.forEach((cfg, i) => {
        const offset = lerp(cfg.walkOffset, cfg.trotOffset, trotBlend) * Math.PI * 2;
        const legPhase = phase + offset;
        const attach: Vec = { x: cfg.attachX, y: BODY_Y + bounce };
        const hoofX = lerp(
          cfg.attachX + cfg.idleOffset,
          cfg.attachX + FWD * strideAmp * -Math.cos(legPhase),
          move,
        );
        const hoof: Vec = {
          x: hoofX,
          y:
            groundYAt(hoofX) +
            lerp(0, -liftAmp * Math.max(0, Math.sin(legPhase)), move) +
            hopLift,
        };
        const joint = solveJoint(attach, hoof, UPPER_LEG, LOWER_LEG, cfg.pole);
        const hind = cfg.pole === -1;
        setLimb(upperRefs.current[i], attach, joint, hind ? 7.2 : 5.6, hind ? 3.4 : 3.1);
        // End the rounded shank inside the hoof, not below the ground.
        setLimb(lowerRefs.current[i], joint, { x: hoof.x, y: hoof.y - 2.4 }, hind ? 3.2 : 3, 2.1);
        setHoofBox(hoofRefs.current[i], hoof);
      });

      // Speed trails stream behind him (local +x, opposite the facing).
      trailRefs.current.forEach((trail, i) => {
        if (!trail) return;
        const y = -36 + bounce + i * 6.5;
        const x1 = 17;
        const len = (8 + 15 * intensity) * (1 - i * 0.22);
        trail.setAttribute("d", `M ${x1} ${y.toFixed(2)} H ${(x1 + len).toFixed(2)}`);
        trail.style.opacity = (0.32 * intensity * move).toFixed(2);
      });
    },
    [groundYAt],
  );

  // Set the first frame before paint so the goat never flashes on the left
  // before being moved to the right-hand starting point.
  useLayoutEffect(() => {
    const svg = pathRef.current?.ownerSVGElement;
    const measure = () => {
      if (!svg) return;
      const rect = svg.getBoundingClientRect();
      const vb = svg.viewBox.baseVal;
      if (rect.width > 0 && rect.height > 0 && vb && vb.width > 0 && vb.height > 0) {
        viewScaleRef.current = { sx: rect.width / vb.width, sy: rect.height / vb.height };
        lastPlacedRef.current = -1;
        placeRunner(displayedProgressRef.current);
      }
    };
    measure();
    if (!svg || typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver(measure);
    observer.observe(svg);
    return () => observer.disconnect();
  }, [placeRunner]);

  useLayoutEffect(() => {
    const initialProgress = clampProgress(targetProgressRef.current);
    displayedProgressRef.current = initialProgress;
    lastTargetRef.current = initialProgress;
    placeRunner(initialProgress);
    applyPose(0, 0, 0, 0);
  }, [applyPose, placeRunner]);

  // Reduced motion still keeps position synchronized with typing progress,
  // but removes the gait entirely.
  useLayoutEffect(() => {
    if (!reducedMotion) return;
    const next = clampProgress(progress);
    displayedProgressRef.current = next;
    placeRunner(next);
    applyPose(0, 0, 0, 0);
  }, [progress, reducedMotion, applyPose, placeRunner]);

  useEffect(() => {
    if (reducedMotion) return;

    let frame = 0;
    let lastFrameTime = 0;
    let lastDrawTime = 0;
    // Position spring: slightly under-damped so the goat glides and settles
    // instead of snapping to each keystroke. Velocity stays continuous.
    const OMEGA = 20;
    const ZETA = 0.86;

    const tick = (now: number) => {
      const target = targetProgressRef.current;

      // When a long passage loops, jump back to the right endpoint
      // intentionally instead of racing backwards across the whole arc.
      if (target < displayedProgressRef.current - 0.55) {
        displayedProgressRef.current = target;
        velocityRef.current = 0;
        placeRunner(target);
        lastPlacedRef.current = target;
        frame = requestAnimationFrame(tick);
        return;
      }

      const atRest =
        Math.abs(target - displayedProgressRef.current) < 0.00035 &&
        Math.abs(velocityRef.current) < 0.0004 &&
        smoothedWpmRef.current === 0 &&
        moveBlendRef.current < 0.005 &&
        Math.abs(kickRef.current.value) < 0.01 &&
        hopRef.current.t0 < 0;
      // Idle: only blink, breathing and tail sway are alive, so draw at
      // about 30 fps and skip all arc math instead of redrawing at 60+.
      if (atRest && now - lastDrawTime < 32) {
        frame = requestAnimationFrame(tick);
        return;
      }
      lastDrawTime = now;

      const deltaSeconds = lastFrameTime
        ? Math.min(0.05, Math.max(0, (now - lastFrameTime) / 1000))
        : 1 / 60;
      lastFrameTime = now;

      // Spring integration in fixed sub-steps so any refresh rate behaves
      // the same (60, 120 or 144 Hz).
      let remaining = deltaSeconds;
      while (remaining > 0) {
        const h = Math.min(remaining, 1 / 240);
        const accel =
          OMEGA * OMEGA * (target - displayedProgressRef.current) -
          2 * ZETA * OMEGA * velocityRef.current;
        velocityRef.current += accel * h;
        displayedProgressRef.current += velocityRef.current * h;
        // Keystroke kick spring (head dip and body nudge).
        const kickState = kickRef.current;
        kickState.velocity += (-260 * kickState.value - 22 * kickState.velocity) * h;
        kickState.value += kickState.velocity * h;
        remaining -= h;
      }
      if (
        Math.abs(target - displayedProgressRef.current) < 0.00035 &&
        Math.abs(velocityRef.current) < 0.0004
      ) {
        displayedProgressRef.current = target;
        velocityRef.current = 0;
      }
      displayedProgressRef.current = clampProgress(displayedProgressRef.current);
      if (Math.abs(displayedProgressRef.current - lastPlacedRef.current) > 1e-5) {
        placeRunner(displayedProgressRef.current);
        lastPlacedRef.current = displayedProgressRef.current;
      }

      /*
       * Speed comes from recent typing, never from a test-long average:
       * - the prop is already a trailing-window WPM from TypingTester;
       * - if progress has not changed for ~650ms the typist has paused,
       *   so the target speed drops to zero no matter what the prop says;
       * - attack is fast (he answers a burst of typing immediately) and
       *   decay is a touch slower (he coasts to a stop instead of freezing).
       */
      if (target !== lastTargetRef.current) {
        if (target > lastTargetRef.current && activeRef.current) {
          kickRef.current.velocity += 14;
        }
        lastTargetRef.current = target;
        lastProgressChangeAtRef.current = now;
      }
      const sinceLastKeystroke = now - lastProgressChangeAtRef.current;
      const targetSpeed =
        activeRef.current && sinceLastKeystroke < 650 ? targetWpmRef.current : 0;
      const tau = targetSpeed > smoothedWpmRef.current ? 0.18 : 0.45;
      smoothedWpmRef.current +=
        (targetSpeed - smoothedWpmRef.current) * (1 - Math.exp(-deltaSeconds / tau));
      if (smoothedWpmRef.current < 0.05) smoothedWpmRef.current = 0;
      const speed = smoothedWpmRef.current;

      // Move blend follows speed so stopping plants all four hooves in a
      // standing pose instead of freezing mid-stride.
      const targetMove = clamp(speed / 10, 0, 1);
      moveBlendRef.current +=
        (targetMove - moveBlendRef.current) * (1 - Math.exp(-deltaSeconds / 0.22));
      if (moveBlendRef.current < 0.001 && targetMove === 0) moveBlendRef.current = 0;
      const move = moveBlendRef.current;
      const intensity = clamp(speed / 95, 0, 1);

      // Cadence rises with speed: a stately walk up to a quick trot/gallop.
      const cadenceHz = 0.85 + 1.75 * intensity;
      if (move > 0.02) {
        phaseRef.current =
          (phaseRef.current + deltaSeconds * Math.PI * 2 * cadenceHz * Math.min(1, speed / 8)) %
          (Math.PI * 2);
      }

      const runner = runnerRef.current;
      if (runner) {
        runner.setAttribute("data-gait", speed < 18 ? "walk" : speed < 42 ? "jog" : "run");
        runner.style.opacity = activeRef.current ? "1" : "0.92";
      }
      applyPose(phaseRef.current, move, intensity, now);

      frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [reducedMotion, applyPose, placeRunner]);

  const runnerStyle = { opacity: active ? 1 : 0.92 } as CSSProperties;

  const legEls = (i: number) => (
    <>
      <path
        ref={(el) => {
          upperRefs.current[i] = el;
        }}
        className="focus-arc-runner-limb"
        d="M 0 0 L 0 0"
      />
      <path
        ref={(el) => {
          lowerRefs.current[i] = el;
        }}
        className="focus-arc-runner-limb"
        d="M 0 0 L 0 0"
      />
      <polygon
        ref={(el) => {
          hoofRefs.current[i] = el;
        }}
        className="focus-arc-runner-dark focus-arc-runner-foot"
        points="0,0 0,0 0,0 0,0"
      />
    </>
  );

  return (
    <>
      <path
        ref={pathRef}
        d={FOCUS_ARC_PATH}
        fill="none"
        stroke="none"
        aria-hidden="true"
      />
      <path
        ref={trailGlowRef}
        d={FOCUS_ARC_PATH}
        fill="none"
        stroke="var(--app-accent)"
        strokeWidth="10"
        strokeLinecap="round"
        strokeDasharray="0 0 0 0"
        vectorEffect="non-scaling-stroke"
        opacity="0.16"
        aria-hidden="true"
      />
      <path
        ref={trailRef}
        d={FOCUS_ARC_PATH}
        fill="none"
        stroke="var(--app-accent)"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeDasharray="0 0 0 0"
        vectorEffect="non-scaling-stroke"
        opacity="0.9"
        aria-hidden="true"
      />
      <g
        ref={runnerRef}
        className="focus-arc-runner"
        data-running={active ? "true" : "false"}
        data-gait="walk"
        data-reduced-motion={reducedMotion ? "true" : "false"}
        transform={`translate(1507 337) scale(${GOAT_SCALE})`}
        style={runnerStyle}
        aria-hidden="true"
        focusable="false"
      >
        {/* Faint contact shadow replaces the old per-frame drop-shadow filter. */}
        <ellipse cx="0" cy="1.5" rx="17" ry="1.6" fill="var(--app-accent)" opacity="0.14" />

        {/* Speed trails, streamed behind him. */}
        <g fill="none" stroke="var(--app-accent)" strokeWidth="1.2" strokeLinecap="round">
          {[0, 1, 2].map((i) => (
            <path
              key={i}
              ref={(el) => {
                trailRefs.current[i] = el;
              }}
              d="M 0 0 H 10"
              style={{ opacity: 0 }}
            />
          ))}
        </g>

        {/* Far-side legs, dimmed for depth. */}
        <g opacity={0.55}>
          {legEls(1)}
          {legEls(3)}
        </g>

        {/* Body, head and tail ride together on the bounce/rock group. */}
        <g ref={bodyRef}>
          {/* A short, upturned goat tail, not a stack of voxel cubes. */}
          <g ref={tailRef} transform="translate(14 -43)">
            <path className="goat-body" d="M -2 4 C 2 2 4 -2 3 -8 C 8 -6 8 1 3 6 Z" />
          </g>
          {/* Barrel, withers to rump, with a deeper chest and tucked flank. */}
          <path className="goat-body" d="M -13 -43 C -6 -46 6 -45 13 -44 C 17 -43 19 -38 17 -33 C 16 -28 12 -25 8 -25 C 2 -23 -6 -23 -11 -25 C -15 -27 -17 -33 -16 -37 C -16 -40 -15 -42 -13 -43 Z" />
          {/* Neck rising from the withers to the head. */}
          <path className="goat-body" d="M -10 -44 C -14 -48 -19 -50 -24 -50 L -26 -42 C -22 -38 -17 -33 -14 -30 Z" />
          {/* Quiet anatomy: shoulder, haunch and belly shading. */}
          <path className="goat-shade" d="M -6 -40 C -2 -36 -2 -30 -6 -26 C -9 -30 -9 -36 -6 -40 Z" />
          <path className="goat-shade" d="M 9 -40 C 14 -38 15 -31 11 -26 C 8 -30 7 -36 9 -40 Z" />
          <path className="goat-shade" d="M -11 -25 C -6 -23 2 -23 8 -25 C 3 -22 -6 -22 -11 -25 Z" />
          {/* Side-profile head, facing the direction of travel (left):
              swept-back horn, ear, tapered muzzle and beard from the logo. */}
          <g ref={headRef} transform="translate(-24 -47)">
            <path className="goat-horn" d="M -1 -3 C 0 -10 6 -14 12 -12 C 7 -10 4 -6 3 -1 Z" />
            <path className="goat-body" d="M 3 -1 C -2 -4 -8 -3 -11 1 C -14 3 -17 6 -16 9 C -15 11 -12 11 -10 10 C -7 9 -4 8 -1 7 C 2 6 5 3 3 -1 Z" />
            <path className="goat-body" d="M 1 0 C 5 -2 10 0 12 3 C 8 4 3 4 0 2 Z" />
            <path className="goat-shade" d="M 1 1 C 5 0 8 1 10 3 C 7 3 3 3 1 2 Z" />
            <path className="goat-body" d="M -11 9 C -11 12 -10.5 14.5 -9 16.5 C -8 14 -7.5 11.5 -7.5 9 Z" />
            <ellipse className="goat-detail" cx="-15.4" cy="6.4" rx="0.8" ry="0.6" />
            <path className="goat-detail-line" d="M -16 10 C -14 10.4 -12 10.4 -10 9.6" />
            <g ref={eyeRef}>
              <ellipse className="goat-detail" cx="-7" cy="0.2" rx="1.3" ry="1.5" />
            </g>
          </g>
        </g>

        {/* Near-side legs, full strength. */}
        {legEls(0)}
        {legEls(2)}
      </g>
    </>
  );
}

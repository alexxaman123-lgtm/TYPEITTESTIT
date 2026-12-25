import { GOAT_SHAPES } from "./goat-shape";

/** The mark: the goat itself, traced from src/scene/goat.ts, in front of the moon. */
export default function GoatLogo() {
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true" focusable="false">
      <defs><clipPath id="goat-mark"><circle cx="32" cy="32" r="32" /></clipPath></defs>
      <g clipPath="url(#goat-mark)">
        <rect width="64" height="64" fill="var(--app-moon)" />
        <g transform="translate(13.9 84.5) scale(0.4103)"><g fill="var(--logo-ink, var(--app-canvas))">{GOAT_SHAPES.map((d) => <path key={d} d={d} />)}</g><circle cx="69" cy="-126" r="3" fill="var(--app-moon)" /></g>
      </g>
    </svg>
  );
}

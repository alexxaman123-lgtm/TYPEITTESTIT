import { Goat } from "../scene/goat";
import { readPalette } from "../scene/palette";
import { skyline } from "../scene/skyline";

export interface CertificateText { kind: string; name: string; typed: string; wpm: string; unit: string; line: string; strokes: string; date: string; rule: string; place: string }
const W = 2000, H = 1414, PAPER = "#fbf6f1", INK = "#17090d", SOFT = "#6d5a5a";

/** An A4 sheet in the colours of your theme: your name, your speed, and the goat on the summit. */
export async function drawCertificate(canvas: HTMLCanvasElement, t: CertificateText): Promise<void> {
  await Promise.all([document.fonts.load("900 100px Anybody"), document.fonts.load("600 30px Onest")]).catch(() => undefined);
  canvas.width = W; canvas.height = H; const g = canvas.getContext("2d") as CanvasRenderingContext2D & { fontStretch?: string }, pal = readPalette(), display = "Anybody, 'Hiragino Sans', 'Noto Sans JP', 'Arial Black', sans-serif", text = "Onest, 'Hiragino Sans', 'Noto Sans JP', sans-serif";
  g.fillStyle = PAPER; g.fillRect(0, 0, W, H);
  const mx = 1530, my = 780, r = 300, moon = g.createRadialGradient(mx - 95, my - 110, 30, mx, my, r); pal.moon.forEach((tone, i) => moon.addColorStop(i / 2, tone)); g.fillStyle = moon; g.beginPath(); g.arc(mx, my, r, 0, 7); g.fill();
  // Two pale ranges behind, the summit in front.
  const far = skyline(11, [7, 17, 37, 79], 1.25), peak = (x: number) => Math.exp(-(((x - mx) / 300) ** 2)); ["#e9ddd6", "#d8c8c1"].forEach((tone, i) => { g.beginPath(); g.moveTo(0, H); for (let x = 0; x <= W; x += 8) g.lineTo(x, 1236 + i * 46 - far[Math.floor(x * 0.32 + i * 280) % far.length] * (150 - i * 40) * (1 - 0.55 * peak(x))); g.lineTo(W, H); g.globalAlpha = 0.8; g.fillStyle = tone; g.fill(); }); g.globalAlpha = 1;
  const ground = (x: number) => 1300 - 235 * peak(x) - 34 * Math.sin(x * 0.0051 + 1) - far[Math.floor(x * 0.5) % far.length] * 26; g.beginPath(); g.moveTo(0, H); for (let x = 0; x <= W; x += 6) g.lineTo(x, ground(x)); g.lineTo(W, H); g.fillStyle = INK; g.fill();
  const goat = new Goat(), size = 1.95; for (let i = 0; i < 90; i++) goat.update(1 / 60, (dx) => (ground(mx + dx * size) - ground(mx)) / size); goat.draw(g, mx, ground(mx) + 2, size, { ...pal.goat, body: INK, bodyLow: INK, far: "#2a1318", rim: pal.moon[0] });

  const fit = (value: string, weight: string, px: number, face: string, max: number) => { g.font = `${weight} ${px}px ${face}`; const w = g.measureText(value).width; if (w > max) g.font = `${weight} ${Math.floor((px * max) / w)}px ${face}`; };
  g.fillStyle = INK; g.fontStretch = "ultra-expanded"; g.font = `900 46px ${display}`; g.fillText("GOATTYPE", 130, 170); g.fontStretch = "normal"; g.fillStyle = SOFT; g.font = `500 40px ${text}`; g.fillText(t.kind, 130, 300);
  g.fillStyle = INK; g.fontStretch = "expanded"; fit(t.name, "900", 118, display, 1130); g.fillText(t.name, 124, 450); g.fontStretch = "normal"; g.fillStyle = SOFT; g.font = `500 40px ${text}`; g.fillText(t.typed, 130, 545);
  g.fillStyle = pal.moon[1]; g.fontStretch = "ultra-expanded"; fit(t.wpm, "900", 250, display, 780); g.fillText(t.wpm, 116, 770); g.fontStretch = "normal"; g.fillStyle = INK; g.font = `700 52px ${text}`; g.fillText(t.unit, 130, 850);
  // Everything left of the moon: longer languages get slightly smaller letters.
  fit(t.line, "600", 38, text, 1060); g.fillText(t.line, 130, 922); fit(t.strokes, "600", 38, text, 1060); g.fillText(t.strokes, 130, 974); g.font = `600 38px ${text}`; g.fillText(t.date, 130, 1026);
  g.fillStyle = SOFT; fit(t.rule, "500", 26, text, 1060); g.fillText(t.rule, 130, 1084); fit(t.place, "500", 26, text, 1060); g.fillText(t.place, 130, 1120);
}

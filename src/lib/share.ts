import type { TestScore } from "../engine/session";
import { Goat } from "../scene/goat";
import { readPalette } from "../scene/palette";
import { skyline } from "../scene/skyline";

const LINK = "https://typeittestit.com";

/** The result as a picture: your number, your rank and your own speed curve as the mountain. */
async function drawCard(score: TestScore, rank: string): Promise<HTMLCanvasElement> {
  await Promise.all([document.fonts.load("900 100px Anybody"), document.fonts.load("600 30px Onest")]).catch(() => undefined);
  const c = document.createElement("canvas"); c.width = 1200; c.height = 630;
  const g = c.getContext("2d")!, pal = readPalette(), css = getComputedStyle(document.documentElement), ink = css.getPropertyValue("--app-ink").trim(), soft = css.getPropertyValue("--app-text-muted").trim();
  const sky = g.createLinearGradient(0, 0, 0, 560); sky.addColorStop(0, pal.sky); sky.addColorStop(0.45, pal.sky); sky.addColorStop(1, pal.horizon); g.fillStyle = sky; g.fillRect(0, 0, 1200, 630);
  const glow = g.createRadialGradient(905, 300, 120, 905, 300, 430); glow.addColorStop(0, pal.halo); glow.addColorStop(1, "transparent"); g.fillStyle = glow; g.fillRect(0, 0, 1200, 630);
  const moon = g.createRadialGradient(850, 240, 20, 905, 300, 185); moon.addColorStop(0, pal.moon[0]); moon.addColorStop(0.6, pal.moon[1]); moon.addColorStop(1, pal.moon[2]); g.fillStyle = moon; g.beginPath(); g.arc(905, 300, 178, 0, 7); g.fill();
  const far = skyline(11, [7, 17, 37, 79], 1.25); [[0, 150, 430], [1, 100, 480]].forEach(([i, h, y]) => { g.beginPath(); g.moveTo(0, 630); for (let x = 0; x <= 1200; x += 6) g.lineTo(x, y - far[Math.floor(x * 0.42 + i * 300) % far.length] * h * (1 - 0.6 * Math.exp(-(((x - 905) / 230) ** 2)))); g.lineTo(1200, 630); g.fillStyle = pal.ridges[i]; g.fill(); });
  // The near ridge is the run itself.
  const s = score.samples.length > 4 ? score.samples.map((p) => p.wpm) : Array(8).fill(score.wpm), top = Math.max(...s, 1), y = (x: number) => { const u = Math.max(0, Math.min(1, x / 1200)) * (s.length - 1), i = Math.floor(u), f = u - i, v = s[i] + ((s[i + 1] ?? s[i]) - s[i]) * f * f * (3 - 2 * f); return 588 - (v / top) * 74; };
  g.beginPath(); g.moveTo(0, 640); for (let x = 0; x <= 1200; x += 6) g.lineTo(x, y(x)); g.lineTo(1200, 640); g.fillStyle = pal.ground; g.fill(); g.beginPath(); for (let x = -6; x <= 1206; x += 6) g.lineTo(x, y(x)); g.strokeStyle = pal.line; g.lineWidth = 3; g.stroke();
  const goat = new Goat(); for (let i = 0; i < 90; i++) goat.update(1 / 60, (dx) => y(905 + dx * 1.4) - y(905)); goat.draw(g, 905, y(905), 1.4, pal.goat);
  g.fillStyle = ink; (g as CanvasRenderingContext2D & { fontStretch?: string }).fontStretch = "ultra-expanded"; g.font = "900 40px Anybody, 'Arial Black', sans-serif"; g.fillText("GOATTYPE", 70, 104);
  const number = score.wpm.toFixed(score.wpm >= 100 ? 0 : 1); g.font = "900 190px Anybody, 'Arial Black', sans-serif"; const width = g.measureText(number).width; if (width > 560) g.font = `900 ${Math.floor((190 * 560) / width)}px Anybody, 'Arial Black', sans-serif`; g.fillText(number, 62, 316);
  g.font = "700 38px Onest, sans-serif"; g.fillStyle = soft; g.fillText("WPM", 72, 370);
  g.font = "700 38px Onest, 'Hiragino Sans', 'Noto Sans JP', sans-serif"; g.fillStyle = css.getPropertyValue("--app-accent").trim(); g.fillText(rank, 72, 428);
  g.font = "600 28px Onest, sans-serif"; g.fillStyle = ink; g.fillText(`${score.accuracy}%  ·  ${score.planned}s  ·  typeittestit.com`, 72, 474);
  return c;
}

export async function shareResult(score: TestScore, rank: string): Promise<"shared" | "copied" | "downloaded" | "failed"> {
  const text = `${score.wpm} WPM, ${score.accuracy}% (${rank}) 🐐 ${LINK}`;
  try {
    const canvas = await drawCard(score, rank), blob = await new Promise<Blob | null>((done) => canvas.toBlob(done, "image/png")), file = blob && new File([blob], "goattype.png", { type: "image/png" });
    if (file && navigator.canShare?.({ files: [file] }) && window.matchMedia("(pointer: coarse)").matches) { await navigator.share({ text, files: [file] }); return "shared"; }
    if (blob) { const url = URL.createObjectURL(blob), a = document.createElement("a"); a.href = url; a.download = "goattype.png"; document.body.append(a); a.click(); a.remove(); window.setTimeout(() => URL.revokeObjectURL(url), 2000); }
    await navigator.clipboard?.writeText(text).catch(() => undefined);
    return blob ? "downloaded" : "copied";
  } catch (error) { return (error as Error).name === "AbortError" ? "failed" : navigator.clipboard ? navigator.clipboard.writeText(text).then(() => "copied" as const).catch(() => "failed" as const) : "failed"; }
}

import { whenQuiet } from "../lib/quiet";
import { Goat } from "../scene/goat";
import { readPalette } from "../scene/palette";
import { Night } from "../scene/night";
import { animate, fitCanvas, reducedMotion } from "../scene/ticker";

/**
 * Motion shared by all pages. Elements opt in with data attributes; everything
 * is readable without this file, and nothing runs for people who ask for less.
 *
 *   data-rise            slides up into place the first time it is seen
 *   data-type            a heading that types itself into focus, letter by letter
 *   data-parallax="0.2"  drifts against the scroll
 *   data-gallop          letters stretch in a wave, like an animal running
 *   data-walk            a goat walks along the top edge of this element
 *   data-ridge           the night scene, on a canvas; the goat trots along and gallops while the page scrolls.
 *                        data-ridge="sky" leaves out the goat and its moon
 */
const still = reducedMotion();

if (!still) {
  const seen = new IntersectionObserver((list) => { for (const e of list) if (e.isIntersecting) { e.target.classList.add("is-seen"); seen.unobserve(e.target); } }, { rootMargin: "0px 0px -8% 0px" });
  const risers = [...document.querySelectorAll<HTMLElement>("[data-rise]")];
  // Only hide what is still below the fold, so nothing already visible blinks.
  for (const el of risers) if (el.getBoundingClientRect().top > window.innerHeight * 0.92) { el.classList.add("will-rise"); seen.observe(el); }

  for (const el of document.querySelectorAll<HTMLElement>("[data-type]")) {
    if (el.getBoundingClientRect().top < window.innerHeight * 0.9) continue;
    // Screen readers get the sentence; the letters are only for the eyes. Words stay whole at line ends.
    const text = el.textContent ?? ""; el.setAttribute("aria-label", text); let i = 0; const cjk = /[\u3040-\u30ff\u4e00-\u9fff]/.test(text);
    el.replaceChildren(...text.split(cjk ? /(?=)/ : /(\s+)/).map((word) => { if (/^\s+$/.test(word)) return document.createTextNode(" "); const w = document.createElement("span"); w.className = "tw"; w.setAttribute("aria-hidden", "true"); for (const c of word) { const s = document.createElement("i"); s.textContent = c; s.style.setProperty("--i", String(i++)); w.append(s); } return w; }));
    el.classList.add("will-type"); seen.observe(el);
  }

  for (const el of document.querySelectorAll<HTMLElement>("[data-parallax]")) {
    const depth = Number(el.dataset.parallax), axis = el.dataset.axis === "x"; let now = NaN;
    animate(el.parentElement ?? el, (dt) => {
      const r = (el.parentElement ?? el).getBoundingClientRect(), goal = ((r.top + r.height / 2) / window.innerHeight - 0.5) * depth * 100;
      now = Number.isNaN(now) ? goal : now + (goal - now) * (1 - Math.exp(-dt * 9));
      el.style.transform = axis ? `translate3d(${now.toFixed(2)}%, 0, 0)` : `translate3d(0, ${now.toFixed(2)}px, 0)`;
    });
  }

  for (const el of document.querySelectorAll<HTMLElement>("[data-gallop]")) {
    const letters = [...el.children] as HTMLElement[]; let t = 0, last = 0, pace = 1;
    window.addEventListener("scroll", () => { pace = 3.2; }, { passive: true });
    animate(el, (dt) => {
      pace += (1 - pace) * (1 - Math.exp(-dt * 1.4)); t += dt * pace * 1.5;
      if (t - last < 0.03) return; last = t;
      // Runs from the last letter to the first: right to left.
      letters.forEach((l, i) => { l.style.fontStretch = `${(98 + Math.sin(t * 2 + i * 0.82) * 44).toFixed(1)}%`; });
    });
  }
}

// The wake is fetched once the page has settled, or with the first scroll if that comes earlier. Never while someone types.
if (!still) {
  let at = window.scrollY, wake: import("../chrome/wake").Wake | null = null, asked = false;
  const prepare = () => { if (asked) return; asked = true; void import("../chrome/wake").then(({ Wake }) => Wake.create()).then((w) => { wake = w; }).catch(() => undefined); };
  whenQuiet(700, prepare);
  window.addEventListener("scroll", () => {
    const y = window.scrollY, moved = y - at; at = y; if (!moved || Math.abs(moved) > window.innerHeight * 2 || document.documentElement.hasAttribute("data-run")) return;
    if (wake) wake.scroll(moved); else prepare();
  }, { passive: true });
}

for (const canvas of document.querySelectorAll<HTMLCanvasElement>("canvas[data-ridge]")) {
  const small = canvas.clientWidth < 760, scene = new Night(canvas, canvas.dataset.ridge === "sky" ? { stay: true, sky: true, cruise: 30, level: 0.98 } : small ? { stay: true, cruise: 36, anchor: 0.76, zoom: 0.86 } : { stay: true, cruise: 36, anchor: 0.82, level: 0.84, zoom: 1.12, moon: 1.1 });
  let y = window.scrollY, at = performance.now(), rest = 0;
  window.addEventListener("scroll", () => {
    const now = performance.now(), speed = Math.abs(window.scrollY - y) / Math.max(16, now - at); y = window.scrollY; at = now;
    scene.run(true); scene.setSpeed(48 + speed * 60); scene.setScroll(Math.min(1, y / Math.max(1, canvas.clientHeight)) * 0.5);
    window.clearTimeout(rest); rest = window.setTimeout(() => scene.run(false), 260);
  }, { passive: true });
}

for (const el of document.querySelectorAll<HTMLElement>("[data-walk]")) {
  const canvas = document.createElement("canvas"); canvas.className = "walker"; canvas.setAttribute("aria-hidden", "true"); el.append(canvas);
  const goat = new Goat(), g = canvas.getContext("2d")!; let pal = readPalette().goat, x = 0.2, speed = 78;
  window.addEventListener("themechange", () => { pal = readPalette().goat; if (still) draw(0); });
  const draw = (dt: number) => {
    const { w, h, ratio } = fitCanvas(canvas), size = h / 236, floor = h - 3;
    goat.speed = still ? 0 : speed; goat.update(dt); x += (goat.speed * size * dt) / w; if (x > 1.12) { x = -0.14; speed = 62 + Math.random() * 150; }
    g.setTransform(ratio, 0, 0, ratio, 0, 0); g.clearRect(0, 0, w, h); goat.draw(g, x * w, floor, size, pal);
  };
  if (still) { for (let i = 0; i < 40; i++) goat.update(0.02); draw(0); } else animate(canvas, draw);
}

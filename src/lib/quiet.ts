/**
 * Calls back in a calm moment: the page has loaded, `wait` milliseconds have passed, nobody is
 * typing and the browser has nothing better to do. For everything that is nice to have ready.
 */
export function whenQuiet(wait: number, task: () => void): void {
  const run = () => { if (document.hidden || document.documentElement.hasAttribute("data-run")) window.setTimeout(run, 1500); else task(); };
  const idle = () => { window.setTimeout(() => { if (typeof window.requestIdleCallback === "function") window.requestIdleCallback(run, { timeout: 2500 }); else run(); }, wait); };
  if (document.readyState === "complete") idle(); else window.addEventListener("load", idle, { once: true });
}

/** Computers with room for it get the scenes further down prepared ahead of time. Phones and slow lines wait until they come near. */
export const canPrepare = (): boolean => { const n = navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } }; return window.innerWidth >= 900 && (n.deviceMemory ?? 8) >= 4 && !n.connection?.saveData; };

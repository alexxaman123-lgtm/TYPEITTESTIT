/**
 * Google Analytics and AdSense. Together they are heavier than the whole page, so they wait until
 * the page has settled, and they never start while someone is typing. What the visit was about is
 * noted right away and handed over once the scripts are there.
 */
const ANALYTICS = "G-SGDYN5GEJT", ADS = "ca-pub-9769426845506731";
/** Where cookies need a yes first: the European Economic Area, the United Kingdom and Switzerland. */
const ASK = ["AT", "BE", "BG", "HR", "CY", "CZ", "DK", "EE", "FI", "FR", "DE", "GR", "HU", "IS", "IE", "IT", "LV", "LI", "LT", "LU", "MT", "NL", "NO", "PL", "PT", "RO", "SK", "SI", "ES", "SE", "GB", "CH"];

import { whenQuiet } from "../lib/quiet";

declare global { interface Window { dataLayer?: unknown[] } }
const queue = (window.dataLayer ??= []);
// Google reads the arguments object itself, not a copy of it.
const gtag = function () { queue.push(arguments); } as (...args: unknown[]) => void; // eslint-disable-line prefer-rest-params
const all = (value: "granted" | "denied") => ({ ad_storage: value, ad_user_data: value, ad_personalization: value, analytics_storage: value });
gtag("consent", "default", { ...all("denied"), region: ASK, wait_for_update: 500 });
gtag("consent", "default", all("granted"));
gtag("js", new Date());
gtag("config", ANALYTICS);

let started = false;
function start() {
  if (started) return; started = true;
  const add = (src: string, own = false) => { const s = document.createElement("script"); s.async = true; s.src = src; if (own) s.crossOrigin = "anonymous"; document.head.append(s); };
  add(`https://www.googletagmanager.com/gtag/js?id=${ANALYTICS}`);
  // The ads after a breath, so the two never fall on top of each other.
  window.setTimeout(() => add(`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADS}`, true), 700);
}
whenQuiet(3800, start);
// Whoever scrolls is reading: no need to wait any longer.
window.addEventListener("scroll", () => whenQuiet(900, start), { once: true, passive: true });

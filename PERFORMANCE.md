# Performance notes

- Pages are plain HTML. Only the parts you interact with load JavaScript, and Preact keeps that small.
- The text to type is chosen per language, so nobody downloads the other twelve.
- The Supabase library (over 200 KB) loads only for people who are logged in or press "Log in". The leaderboard is read without it.
- Everything animated shares one loop in `src/scene/ticker.ts`. A scene stops when it leaves the screen or the tab is hidden.
- Canvases never draw more than 2.6 million pixels, however large the screen is.
- Key sounds are made by the browser, not downloaded.
- The goat video loads when someone scrolls towards it, and not at all with data saver on. Phones get a half-megabyte version, newer browsers an AV1 one. If the clip ever changes, give the files new names: browsers keep videos for a year.
- The 3D parts have no 3D library behind them. The keyboard and hands (about 110 KB) load on computers only, right after the page has woken up, so they are there for the first key. Their shaders compile in the background; whoever types even earlier sees the keyboard fade in. The chrome goat, the liquid and GSAP load shortly before they are seen. If a computer is slow, they draw fewer pixels.
- The loader starts from plain CSS, needs one small script and never holds anybody for more than about three seconds. Slow connections, data saver and "less motion" skip it.
- Built files have a fingerprint in their name and are cached for a year (`public/_headers`). Pages themselves are always checked for a newer version.

Measured on 25 December 2026 in Chrome with the processor slowed four times and a 10 Mbit line: main content painted after 0.5 to 0.7 seconds, no layout shift, and for the home page about 290 KB on a phone and 370 KB on a computer, 3D keyboard included.

# Performance notes

- Pages are plain HTML. Only the parts you interact with load JavaScript, and Preact keeps that small.
- The text to type is chosen per language, so nobody downloads the other twelve.
- The Supabase library (over 200 KB) loads only for people who are logged in or press "Log in". The leaderboard is read without it.
- Everything animated shares one loop in `src/scene/ticker.ts`. A scene stops when it leaves the screen or the tab is hidden.
- Canvases never draw more than 2.6 million pixels, however large the screen is. When the graphics chip is busy with something else, they get a little softer instead of slower (`detail()`), and screens with 120 or 144 pictures a second get every second one.
- The mountains, the moon and the goat's metal are drawn by the graphics chip. Only the goat's outline is drawn by the processor.
- Every scene hands its programs to the driver without waiting for them (`programs()` in `src/chrome/gl.ts`). Scenes further down the page are prepared in a calm moment (`src/lib/quiet.ts`), so the first scroll has nothing to wait for.
- Endless animations only use `transform` and `opacity`. One animated custom property on a button once made the browser restyle every page 140 times a second.
- Google Analytics and AdSense load after the page has settled, and never while someone types (`src/scripts/google.ts`). Together they are heavier than the page itself.
- The chosen theme travels in local storage. Pages carry only the default one.
- Key sounds are made by the browser, not downloaded.
- The goat video loads when someone scrolls towards it, and not at all with data saver on. Phones get a half-megabyte version, newer browsers an AV1 one. If the clip ever changes, give the files new names: browsers keep videos for a year.
- The 3D parts have no 3D library behind them. The keyboard and hands (about 110 KB) load on computers only, right after the page has woken up, so they are there for the first key. Their shaders compile in the background; whoever types even earlier sees the keyboard fade in. The chrome goat and the liquid are prepared a few seconds after the page has loaded; phones fetch them shortly before they are seen.
- The loader starts from plain CSS, needs one small script and never holds anybody for more than about three seconds. Slow connections, data saver and "less motion" skip it.
- Built files have a fingerprint in their name and are cached for a year (`public/_headers`). Pages themselves are always checked for a newer version.

Measured on 25 December 2026 in Chrome with the processor slowed four times and a 10 Mbit line, on a first visit before anyone scrolls: 194 KB on a phone and 297 KB on a computer for the home page, 3D keyboard included, and 137 KB for a guide. The round before needed 365, 487 and 212 KB. The main content stands 0.5 to 0.7 seconds after the page has arrived, and nothing shifts. Google's scripts, about 240 KB, are asked for after five seconds or more.

While Blender kept the same graphics chip busy, the home page used about 2% of it at rest and 5% while typing, where the round before used 6% and 11%.

Previews on workers.dev answer about 0.35 seconds later than the real address, so compare the time from the arrival of the page, not from the click.

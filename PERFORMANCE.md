# Performance notes

- Pages are plain HTML. Only the parts you interact with load JavaScript, and Preact keeps that small.
- The text to type is chosen per language, so nobody downloads the other twelve.
- The Supabase library (over 200 KB) loads only for people who are logged in or press "Log in". The leaderboard is read without it.
- Everything animated shares one loop in `src/scene/ticker.ts`. A scene stops when it leaves the screen or the tab is hidden.
- Canvases never draw more than 2.6 million pixels, however large the screen is.
- Key sounds are made by the browser, not downloaded. The goat video loads just before it scrolls into view, and not at all with data saver on.
- Built files have a fingerprint in their name and are cached for a year (`public/_headers`). Pages themselves are always checked for a newer version.

Measured on 25 December 2026 in Chrome with the processor slowed four times and a 10 Mbit line: main content visible after 0.5 to 1.4 seconds, no layout shift, about 285 KB for the home page.

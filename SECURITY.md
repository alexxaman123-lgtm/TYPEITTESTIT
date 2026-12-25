# Security notes

The site is static. The only server it talks to is Supabase, for login, typing history and the leaderboard.

## What protects it

- Security headers in `public/_headers`, and again in `_worker.js` for pages: content security policy, no framing by other sites, HTTPS only, no access to camera, microphone or location.
- The content security policy lists the Google hosts that analytics, ads and Google's consent window need. Any other outside script is refused. If you add a service, add its hosts in `public/_headers`, `_worker.js` and `security-headers.conf`.
- The key in `src/lib/supabaseConfig.ts` is the public one and is meant to be visible. What it may do is limited by row level security in the database.
- Scores and history are written only through database functions that check every value. Impossible speeds are refused.
- What someone types is never sent anywhere. Only the numbers of a finished test are saved, and only for people who are logged in.
- Everything read from the browser's storage is checked before use, and pasted text has a size limit.

## Rules

- Never put service-role keys, passwords or tokens in `src/` or in environment variables that reach the browser.
- `npm run security` and `npm run security:static` run on every change on GitHub.

To report a problem, see `public/.well-known/security.txt`.

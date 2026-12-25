# GOATTYPE

A free typing test in thirteen languages. You type, and a goat runs up the mountain as fast as you do.

**Live site:** https://typeittestit.com

## What is in it

- Typing tests from 15 seconds to 5 minutes: texts, single words, your own text or free typing
- Japanese typed in romaji (all common spellings) or kana, Chinese and Korean through the normal input method
- A 3D keyboard with your hands on it that shows the next key, with speed, time and accuracy live
- A goat that throws flares from 30 WPM, turns to liquid chrome at 50 and to gold at 100
- Five places to type in, drawn live: the night, a sea of clouds with birds, snowy mountains, a waterfall and the sea, with wind and water to listen to
- A typing course in every language: each lesson adds a few keys and uses only words you can already type
- A number pad test, a code test, a speed calculator, a certificate and a comparison of keyboard layouts
- Standard WPM, raw speed, accuracy and consistency, with a second-by-second chart
- Sixteen key sounds, most of them made in the browser, with a page to try them, and nineteen themes
- A keyboard test for US, ISO and Japanese layouts that also finds double presses
- Optional Google login with typing history and a leaderboard (Supabase)
- Guides, and tools for Japanese learners

## Built with

[Astro](https://astro.build/) (static pages), [Preact](https://preactjs.com/) through its React interface, TypeScript, plain CSS, WebGL, Canvas 2D and Web Audio. No CSS framework, no animation or 3D library. Hosted on Cloudflare Workers.

Astro is pinned to an exact version on purpose: newer releases contain a file that Windows Application Control blocks on some computers. Check `npm run build` on Windows before raising it.

## Run it

Needs Node.js 22.18 or newer.

```bash
npm install
npm run dev
```

On Windows you can also double-click `START-TYPEITTESTIT.bat`.

| Command | What it does |
| --- | --- |
| `npm run dev` | Development server |
| `npm run build` | Builds the site into `dist/` |
| `npm run preview` | Serves the built site |
| `npm test` | Tests the scoring, the typing engine, every lesson of the course and the themes |
| `npm run typecheck` | TypeScript |
| `npm run security` | Known problems in packages |
| `npm run security:static` | Checks the code and headers for risky patterns |

## Where things are

| Folder | What is in it |
| --- | --- |
| `src/engine` | Scoring, romaji, text streams and one typing run. No page code, fully tested |
| `src/scene` | The goat, the mountains and the moon |
| `src/worlds` | Other places to type in: clouds, mountains, waterfall, sea. Their pictures come from `scripts/worlds` |
| `src/chrome` | Everything in 3D chrome: keyboard, hands, goat, liquid, loader. No 3D library |
| `src/audio` | Key sounds |
| `src/components/stage` | The typing test itself |
| `src/practice` | The typing course: which words belong to which lesson, and judging key presses |
| `src/components/tools` | Number pad, code, calculator, certificate, layouts |
| `src/data/packs` | Texts and words to type, one file per language |
| `src/i18n` | Everything the site says, in thirteen languages |
| `src/seo` | Titles, descriptions, structured data, sitemap |
| `src/lib/themes.ts` | Themes |
| `scripts/3d` | How the 3D models in `public/3d` were made (Blender and Node) |
| `scripts/fonts.mjs` | Cuts the fonts down to what the site uses |
| `supabase/migrations` | Database changes, in order |

[`DESIGN.md`](DESIGN.md) explains how the site should look and move.

## Scoring

The formulas are in [`src/engine/scoring.ts`](src/engine/scoring.ts):

- **WPM**: characters in correctly typed words, with their spaces, divided by five, per minute
- **Raw**: the same, counting mistakes too
- **Accuracy**: correct key presses out of all key presses, including ones fixed later
- **Consistency**: 0 to 100, from how much raw speed varies second by second

## Database

`LEADERBOARD_SETUP.sql` and `SUPABASE_LEADERBOARD_SECURITY.sql` set up a new Supabase project. After that, run the files in `supabase/migrations` in order.

## Security

Never commit database credentials, service-role keys or tokens. Settings go in environment variables. Headers are in `public/_headers`; see [`SECURITY.md`](SECURITY.md).

## Licences

Fonts: Anybody, Onest and Dela Gothic One, all under the SIL Open Font License. Recorded sounds are credited in `public/sounds`. The hand model comes from the WebXR input profiles (MIT, `public/3d/LICENSE.txt`); the goat was made for this site.

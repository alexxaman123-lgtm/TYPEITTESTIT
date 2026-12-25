# GOATTYPE design guide

What the site looks like and why, so new work fits in. Colours and sizes live in `src/styles/` and `src/lib/themes.ts`; this page explains the ideas.

## One idea

You type, and a goat runs. It is night, there is a moon, and there are mountains. Everything on the site belongs to that place:

- the first screen is the mountain, and your typing speed is how fast the goat runs;
- the result chart is a mountain range made of your own speed, with the goat walking up to your best second;
- the themes are other nights and mornings on the same mountain;
- the leaderboard's top three stand on summits.

The second material is **chrome**: the loader, the keys that jump out of the pool, the goat among the ranks, the rim of the moon and the hands above the keyboard are all one liquid metal, lit by one studio (`studio()` in `src/chrome/gl.ts`). Its coloured light is the light of the moon, so the metal follows the theme. The same goes for the goat's outline and the glow of the keyboard: one theme, one light. Use it for things you can touch or play with, never as a background for reading.

## The goat earns his metal

What he is made of follows the speed on screen (`FLARES`, `CHROME`, `GOLD` in `src/scene/night.ts`): black below 30 WPM, black with flares from 30, liquid chrome from 50, gold with golden fire from 100. The flares have the colour of the moon, gold is the only colour that is the same in every theme. Falling back takes a drop of 6 WPM, so he doesn't flicker at the limits.

If a new section could sit on any other website, it isn't finished.

## Places to type

The night with the red moon is home. Whoever wants can take the goat somewhere else: above the clouds, into snowy mountains, to a waterfall, to the sea (`src/worlds`). The lenses below the test are the only control; while someone types they are gone until the mouse moves.

- A place is drawn live, never a video: the clouds, peaks and cliffs were computed once with real light and shadow (`scripts/worlds`) and are lit again for the sun of the chosen theme. Light themes are day, dark themes dusk. Nothing has a colour of its own.
- The goat, his ridge and the coloured edge stay in front, everywhere. The sun stands low and never behind the text; behind the text bright parts are dimmed as far as reading needs it.
- Waiting, the place keeps its distance. When a test begins, the camera moves in. Every word adds a bird to the flock; a wrong key startles it.
- Nothing is fetched before a place is picked: then 20 KB of code and 40 to 185 KB of pictures. On a weak graphics chip a picture takes about 5 of 16 milliseconds. Keep it that way.
- Wind and water (`src/audio/place.ts`) are off until someone turns them on.
## Colour

Red moon, near-black sky (`#050203`), warm white ink (`#fdf3f0`), one accent (`#ff2548`). The accent marks what is live: the current choice, the main button, the goat's rim light. It is not decoration.

Every theme is a sky, a moon and the light they throw. Add one in `ROWS` in `src/lib/themes.ts`. `npm test` checks that all its text is readable, including where words pass in front of the moon.

Components only use the variables (`--app-canvas`, `--app-ink`, `--app-accent`, `--app-moon` and so on), never fixed colours, so all themes keep working.

## Type

- **Anybody** (variable width) for headlines and big numbers, always heavy and wide. Its width axis is what makes the letters "run" in the logo and the footer.
- **Onest** for everything you read.
- **Dela Gothic One** for Japanese and Ukrainian headlines, cut down to the characters in use. After changing a Japanese headline, build and run `scripts/fonts.mjs headings`.

Sentence case. No all-caps labels, no small grey line above every headline. Headlines further down the page type themselves into focus, letter by letter (`data-type`).

## Things you press are keys

Buttons look like key caps: they have a side, and they go down when pressed. Use `.key`, and `.key-main` for the one main action. Choices out of a few use `.seg`.

No cards in grids, no icon-title-text triplets, no glass panels, no gradient text.

## Motion

- Things move from right to left, the way the scenery passes a running goat.
- **Before a test** the goat gallops by itself. **While typing** every key press is one push: type faster and it runs faster, stop and it stops about a second later. A wrong key makes it stumble.
- **While typing, everything on screen is about typing.** The header, the settings and the mouse pointer disappear. What stays is the text, the goat, three numbers (speed and accuracy on the left, time on the right) and the keyboard with your hands on it. It leans towards you so both hands and all letters can be seen, every key press moves the finger that belongs to it, and the next key already glows. The keyboard can be switched off in the settings, and phones never load it.
- Near things move more than far things. That is the whole parallax rule.
- One loop drives every scene (`src/scene/ticker.ts`) and stops when nothing is on screen.
- The loader runs once per visit and takes about two seconds. Any key skips it, and slow connections never see it.
- People who ask their device for less motion get still pictures, not slower animation.

## Length

The home page is one idea per screen: the test, the goat at his desk, the keys, the ranks, then the words. Before adding a section, take one away. Anything that deserves more room gets its own page, like the key sounds.

A page has to earn its place too: it is a tool people can use, or it answers a question with figures and sources of its own. No pages that repeat the same text for another search term.

## The course

The lessons are camps on a mountain, and the goat walks from one to the next. There is only one goat and one moon on that page, so the sky above it stays empty (`data-ridge="sky"`). Lessons are places on the keyboard, not letters, which is why the same course works for ö, ñ and ж; Japanese follows the kana table.

## Words

Short and plain, in the voice of someone who likes typing. Say what is true and leave out the rest: no invented user numbers, reviews or statistics. Figures come with a source or they don't go in.

Every phrase exists in thirteen languages. Write each one the way people say it there, not word for word.

## Check before publishing

1. 390 px and 1440 px wide, in Red Moon and in one light theme.
2. German and Ukrainian (long words) and Japanese.
3. Keyboard only: everything reachable, the focus always visible.
4. A full test, from the first key to the result.

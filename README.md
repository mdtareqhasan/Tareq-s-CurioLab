# Tareq's CurioLab

Four interactive courses in one place, taught with animated step-through
diagrams. No build step, no framework, no backend — open `index.html` and it
runs.

Developed by [Md. Tareq Hasan](https://md-tareq-hasan-portfolio.vercel.app/).

| Course | Lessons | Covers |
| --- | --- | --- |
| **System Design** | 40 | Load balancing, caching, sharding, queues, consensus, CAP |
| **Cryptography & Digital Security** | 80 | Ciphers, HTTPS, Bitcoin, power grids, AI, quantum |
| **Electronics Fundamentals** | 68 | Resistors, LEDs, capacitors, transistors, logic gates |
| **Electrical Wiring & Distribution** | 37 | Circuits, the distribution board, motors, thermostats, solar |

**225 lessons · 40 chapters · 24 languages · free, no accounts, no tracking.**

## Running it

```bash
python -m http.server 8777     # or any static server
open http://localhost:8777
```

ES modules need a real server — opening the file directly over `file://`
will not work.

## Tests

```bash
npm test              # 79 logic checks (Node)
npm run test:browser  # 138 UI checks (Playwright/Chromium)
```

`npm test` requires `node --experimental-vm-modules`; the npm script sets it.
Both suites need the dev server running on port 8777.

## Layout

```
index.html            shell, pre-paint theme script, JSON-LD
styles/
  base.css            design tokens, light/dark themes
  app.css             layout: header, landing, lesson viewer, chat
  diagram.css         SVG typography and diagram animation
src/
  main.js             router, rendering, event wiring
  courses.js          the course registry (all 225 lessons)
  lessons.js          step-by-step lesson content
  content.js          language-aware content resolver
  content-bn.js       the Bangla teaching content
  scenes.js           the animated SVG diagrams
  chat.js             the offline assistant
  i18n.js             language registry and translation
tests/
  check.mjs           logic checks
  browser.mjs         UI checks
```

## How it works

**Routing** is hash-based (`#/course/:id`, `#/lesson/:course/:slug`), so every
lesson is linkable and the site works on any static host.

**Languages** resolve in this order: `?lang=` query parameter → saved
preference → `navigator.languages` → English. The registry normalises browser
tags (`zh-TW` → `zh-hant`, `iw` → `he`) and Arabic, Hebrew and Persian switch
the document to RTL. Bangla is fully translated, including the assistant.

**Bangla goes all the way down.** `src/content-bn.js` carries the course,
chapter and lesson titles, the 19 hand-written lessons in full, and the shared
template that generates the other 153. `src/content.js` picks the right one
for the active language and falls back to English, so a lesson never renders
blank. The diagram chrome follows: labels inside the SVGs, the HUD metric
chips and the legend rows are all translated.

**Themes** are applied by an inline script before first paint, so there is no
flash of the wrong theme. The default follows the OS preference.

**Progress** is kept in `localStorage` under `dtl:progress` and survives
reloads. Nothing leaves the browser.

**The assistant** matches questions against a hand-written knowledge base and
the live lesson registry, with typo tolerance (Damerau–Levenshtein), so
"odmoss law" still finds Ohm's law. It answers in the active language and
links straight to the lesson it is talking about.

## Adding content

**A lesson** — add it to `src/courses.js` under the right chapter:

```js
{ slug: "my-topic", title: "My Topic" }
```

Every lesson needs a diagram, so give it a scene (see below).

**A scene** — add a function to `SCENES` in `src/scenes.js` returning SVG
markup. Use the helpers `box()`, `db()`, `wire()` and `flow()` so the diagram
follows the current theme automatically:

```js
"my-scene": () => `
  ${defs()}
  ${box(20, 110, 120, 60, "Thing", { fill: "var(--green-tile)" })}
  ${wire("M 140 140 H 300", { marker: true })}
`,
```

Keep content inside the `0 0 640 300` viewBox. Scenes are rendered at any
width, so they should fill the space rather than relying on a fixed size.

**Content for a lesson** — add an entry to `LESSONS` in `src/lessons.js` keyed
`course-id/lesson-slug`. Lessons without a bespoke entry fall back to a
generated five-step walkthrough, so nothing ever renders empty.

**A translation** — add the key to `src/i18n.js` under each language's
dictionary. Missing keys fall back to English.

**A Bangla lesson** — add the title to `LESSONS_BN` in `src/content-bn.js`.
Slugs used by two courses need their own wording in
`LESSON_TITLES_BN_BY_COURSE`. Diagram labels go in `SCENE_LABELS_BN` in
`src/scenes.js`, and lesson-page chrome (metric chips, legend rows) in
`METRIC_LABELS_BN` and `LEGEND_LABELS_BN` in `src/main.js`.

## Deploying

Any static host works. For Vercel, `vercel.json` is already set up with
caching, security headers and redirects for the clean lesson URLs.

The site is fully static — there is no server, no database and no API. It can
also be served from a CDN or GitHub Pages unchanged.

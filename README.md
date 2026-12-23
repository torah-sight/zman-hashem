# Calendar of the Merciful One · Zman HaShem

[Open the calendar](https://torah-sight.github.io/zman-hashem/en/)

**Languages:** English · [Русский](README.ru.md) · [עברית](README.he.md)

Calendar of the Merciful One: 13 months and 10 days of the Sefirot. English, Russian and Hebrew (right-to-left),
light and dark themes. Every language is prerendered to its own HTML file:
`/en/`, `/ru/`, `/he/`. The root `/` sends visitors to the language of their browser.

The language switches in place, through the History API, without reloading the page. Every URL is relative, so the same build works from a domain root, under `/<repo>/` and straight from disk.

Ending year: −3759…6240. [Calendar](docs/RULE-7-22.md) · [Zodiac](docs/ZODIAC.md)

Use the ending year: `calendar(2026)` opens the Capricorn cycle starting on 21 December 2025. Static HTML contains this full cycle. With JavaScript, the browser selects the current cycle by UTC. Dates can differ from the astronomical reference by one day. This is not the Jewish calendar.

[`@torah-sight/zman-hashem`](libraries/typescript/README.md) · [Carb Starter](https://github.com/PHPCraftdream/carb-starter/tree/d803b2b1c22dd82879fd7b34dd130f60c1abace6)

```sh
pnpm install --frozen-lockfile
pnpm build
pnpm verify
```

Code: MIT or Apache-2.0, at your option. Calendar materials: CC BY 4.0. [Licensing](LICENSE.md)

## Stack

- React 19 and TypeScript.
- [React Carburetor](https://www.npmjs.com/package/@react-carburetor/core): scoped classes for subscriptions, `memo` for pure views,
  stores in a per-render `CarburetorScope`; checked by `carburetor-lint`.
- Rsbuild (Rspack) builds a browser bundle and a Node bundle; `scripts/prerender.mjs` renders the pages.
- Tailwind CSS 4 with functional classes: one class per element, colours via Palette → Role → Tone.
- Interface strings: typed dictionaries in `src/i18n/dictionary`.
- Fonts: Inter and Frank Ruhl Libre (Hebrew), both SIL OFL, see `THIRD-PARTY-NOTICES.md`.
- Tests: [Rstest](https://rstest.rs) with jsdom and istanbul coverage.
- This README: [polydoc](https://www.npmjs.com/package/@ktav-lang/polydoc), sources in `root-docs/README`.

## Commands

Node.js 24+ and pnpm.

| Command | What it does |
|---|---|
| `pnpm dev` | dev server |
| `pnpm build` | build and prerender the site into `dist/site` |
| `pnpm preview` | serve the built site |
| `pnpm typecheck` | TypeScript check |
| `pnpm lint` | `carburetor-lint` over `src` and `scripts` |
| `pnpm verify` | check that every language page was prerendered |
| `pnpm test` / `pnpm test:coverage` | unit and DOM tests (Rstest, jsdom), with coverage |
| `pnpm run docs` / `pnpm docs:check` | regenerate / verify the READMEs |
| `node scripts/dev/serve.mjs [port]` | serve `dist/site` with a request log; `SLOW=<kB/s>`, `BLOCK=/sw.js` |
| `node scripts/dev/cdp.mjs <url> '<steps>'` | drive headless Chrome: clicks, taps, viewport, screenshots |

## CI and deploy

`.github/workflows/ci.yml` runs on pushes to `main` and on pull requests:
typecheck, lint, `docs:check`, tests with coverage, build and `verify`.

`.github/workflows/deploy-pages.yml` publishes every language to GitHub Pages.
It never runs in the template repository itself; in a repository created from it, it is off until enabled:

1. Settings → Pages → Build and deployment → Source: **GitHub Actions**.
2. Settings → Secrets and variables → Actions → Variables: `DEPLOY_PAGES` = `true`.
3. Run the deployment workflow manually after checking site visibility. A private repository does not imply a private site.

All site URLs are relative: the same `dist/site` works on a domain root, under `/<repo>/`
and when opened straight from disk (`dist/site/index.html`).

## Structure

```text
libraries/typescript   @torah-sight/zman-hashem
scripts          prerender, verify, docs; scripts/dev: a browser driver and a static server
docs             lessons.md: what cost time, and why the code is as it is
src/app          page tree and per-render store scope
src/components   month cards, ten Sefirot, print and year controls
src/i18n         locales, slugs, flags, typed dictionaries
src/stores       theme and locale stores
src/styles       design-system.css (shared) and home.css
src/entry        browser (hydrate) and Node (prerender) entries
src/routing      relative URLs (disk, sub-path, domain), the address bar, link clicks
tests            Rstest: locales, routing, stores, prerendered pages, the page in jsdom
public/flags     US, Russia and Israel flags
public/licenses  licences of the embedded fonts
root-docs        polydoc sources of this README
.github          CI and GitHub Pages deploy
```

Edit `root-docs/README`, then run `pnpm run docs`; never edit the generated `README*.md` by hand.

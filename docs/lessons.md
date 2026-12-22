# Lessons

Things that cost time in the first apps built from this template, and why the code is the way it is.
Each one is checked against a real browser or a real tool, not remembered from elsewhere.

## Addresses

- **Relative URLs, no base path.** The same `dist/site` has to work from a domain root, under `/<repo>/`
  and opened from disk. Every page lives one folder down (`/en/`, `/ru/`), so files at the site root are
  reached with `../` (`src/routing/fromSiteRoot.ts`) and Rsbuild writes assets with `assetPrefix: 'auto'`.
- **`file://` cannot change the path.** `history.pushState` to another path throws on a page opened from
  disk, so the language switch puts the language into the fragment (`#ru`) there
  (`pushLocaleAddress`, `addressLocale`).
- **`file://` does not open a folder's `index.html`.** A link to `../ru/` shows a directory listing;
  `openFolderLinksAsIndex` sends plain clicks to `index.html`.
- **An address without the trailing slash breaks relative URLs.** `/repo/ru` resolves `../x` one level too
  high. GitHub Pages adds the slash itself, other hosts may not, so the prerender puts a small script at the
  top of each page that redirects to the address with the slash.
- **Leave the browser its own clicks.** The language switch handles only plain primary clicks
  (`isPlainClick`); "open in a new tab" and middle clicks stay ordinary links.

## Layout and style

- **A blurred bar is a containing block.** `backdrop-filter` on an element makes it the containing block of
  its `position: fixed` children, so a fixed dock inside the header sticks to the header. The glass is drawn
  on a `::before` layer instead (`effect-glass`).
- **Keep the header left-to-right on every page.** `dir="ltr"` on the header stops the Hebrew page from
  mirroring the controls; Hebrew text inside still reads right-to-left. For Hebrew runs inside other text use
  `isolateHebrew`, which wraps them in `<bdi>`, and keeps formulas such as `465 = 15 · 31` left-to-right.
- **The linter counts unused classes as errors.** A tone, a trait, a colour role or a palette entry that no
  `@apply` reaches fails `carburetor-lint`. Add a class together with the first thing that uses it, and
  delete the ones that nothing uses.
- **Callbacks that capture nothing are module functions.** `require-module-function` applies to scripts
  too: `items.map((x) => f(x))` with no captured variable is a named function at module level.

## Tools

- **`pnpm docs` is a pnpm command**, not your script: it opens the documentation of a package. Run
  `pnpm run docs`.
- **polydoc and the last unit.** The last unit of `root-docs/README/manifest.js` must end with exactly one
  newline in every language, so its chunks have no blank line before the next `>>>>> lang=` marker.
- **A comment cannot contain `*/`.** Writing the jsdom pragma `/** @rstest-environment jsdom */` inside a
  doc comment ends the comment; escape it as `*\/`.

## Checking in a real browser

`scripts/dev/serve.mjs` serves `dist/site` with byte ranges and a request log; `SLOW=<kB/s>` throttles every
file and `BLOCK=/sw.js` answers the listed endings with 404. `scripts/dev/cdp.mjs` drives headless Chrome
with real mouse and touch input, a phone viewport, network throttling and screenshots; see its header for
the steps. Together they found what unit tests and desktop Chrome did not:

- **Mobile Chrome with data saving ignores `preload`.** It loads nothing until `play()` and fires only
  `loadstart` and `suspend`, so `duration` stays `NaN`. Code that waits for the duration before it starts
  hangs on an endless spinner. Start on `suspend`, or after a short stillness, without waiting for it.

>>>>> lang=en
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

>>>>> lang=ru
## Команды

Нужны Node.js 24+ и pnpm.

| Команда | Что делает |
|---|---|
| `pnpm dev` | dev-сервер |
| `pnpm build` | сборка и пререндер сайта в `dist/site` |
| `pnpm preview` | раздать собранный сайт |
| `pnpm typecheck` | проверка TypeScript |
| `pnpm lint` | `carburetor-lint` по `src` и `scripts` |
| `pnpm verify` | проверить, что страницы всех языков отрисованы |
| `pnpm test` / `pnpm test:coverage` | модульные и DOM-тесты (Rstest, jsdom), с покрытием |
| `pnpm run docs` / `pnpm docs:check` | пересобрать / проверить README |
| `node scripts/dev/serve.mjs [port]` | раздать `dist/site` с журналом запросов; `SLOW=<кБ/с>`, `BLOCK=/sw.js` |
| `node scripts/dev/cdp.mjs <url> '<steps>'` | управлять headless Chrome: клики, тапы, размер окна, скриншоты |

>>>>> lang=he
## פקודות

נדרשים Node.js 24+ ו-pnpm.

| פקודה | מה היא עושה |
|---|---|
| `pnpm dev` | שרת פיתוח |
| `pnpm build` | בנייה ורינדור מוקדם של האתר ל-`dist/site` |
| `pnpm preview` | הגשת האתר הבנוי |
| `pnpm typecheck` | בדיקת TypeScript |
| `pnpm lint` | `carburetor-lint` על `src` ו-`scripts` |
| `pnpm verify` | בדיקה שדפי כל השפות רונדרו מראש |
| `pnpm test` / `pnpm test:coverage` | בדיקות יחידה ו-DOM (Rstest, jsdom), עם כיסוי |
| `pnpm run docs` / `pnpm docs:check` | יצירה / בדיקה של קובצי README |
| `node scripts/dev/serve.mjs [port]` | הגשת `dist/site` עם יומן בקשות; `SLOW=<kB/s>`, `BLOCK=/sw.js` |
| `node scripts/dev/cdp.mjs <url> '<steps>'` | שליטה ב-Chrome ללא ממשק: לחיצות, נגיעות, גודל חלון, צילומי מסך |


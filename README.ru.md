# Календарь Милосердного · Zman HaShem

[Открыть календарь](https://torah-sight.github.io/zman-hashem/ru/)

**Языки:** [English](README.md) · Русский · [עברית](README.he.md)

Календарь Милосердного: 13 месяцев и 10 дней сфирот. Английский, русский и иврит (справа налево),
светлая и тёмная тема. Каждый язык заранее отрисован в отдельный HTML-файл:
`/en/`, `/ru/`, `/he/`. Корень `/` отправляет посетителя на язык его браузера.

Язык переключается на месте, через History API, без перезагрузки страницы. Все адреса относительные, поэтому одна и та же сборка работает в корне домена, под `/<repo>/` и прямо с диска.

Год окончания: −3759…6240. [Календарь](docs/RULE-7-22.ru.md) · [Зодиак](docs/ZODIAC.ru.md)

Указывайте год окончания: `calendar(2026)` открывает Козерога с 21 декабря 2025 года. Статический HTML содержит весь этот цикл. При включённом JavaScript браузер выбирает текущий цикл по UTC. Допуск дат относительно астрономического эталона — одни сутки. Это не еврейский календарь.

[`@torah-sight/zman-hashem`](libraries/typescript/README.ru.md) · [Carb Starter](https://github.com/PHPCraftdream/carb-starter/tree/d803b2b1c22dd82879fd7b34dd130f60c1abace6)

```sh
pnpm install --frozen-lockfile
pnpm build
pnpm verify
```

Код: MIT или Apache-2.0 на выбор. Материалы календаря: CC BY 4.0. [Условия](LICENSE.ru.md)

## Стек

- React 19 и TypeScript.
- [React Carburetor](https://www.npmjs.com/package/@react-carburetor/core): классы для подписок, `memo` для чистых компонентов,
  сторы в `CarburetorScope` на каждый рендер; проверка через `carburetor-lint`.
- Rsbuild (Rspack) собирает браузерный и Node-бандлы; `scripts/prerender.mjs` отрисовывает страницы.
- Tailwind CSS 4 с функциональными классами: один класс на элемент, цвета через Palette → Role → Tone.
- Строки интерфейса: типизированные словари в `src/i18n/dictionary`.
- Шрифты: Inter и Frank Ruhl Libre (иврит), оба под SIL OFL, см. `THIRD-PARTY-NOTICES.md`.
- Тесты: [Rstest](https://rstest.rs) с jsdom и покрытием istanbul.
- Этот README: [polydoc](https://www.npmjs.com/package/@ktav-lang/polydoc), исходники в `root-docs/README`.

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

## CI и деплой

`.github/workflows/ci.yml` запускается при пуше в `main` и в pull request:
typecheck, lint, `docs:check`, тесты с покрытием, build и `verify`.

`.github/workflows/deploy-pages.yml` публикует все языки на GitHub Pages.
В самом шаблоне он не запускается никогда; в репозитории, созданном из шаблона, выключен, пока его не включить:

1. Settings → Pages → Build and deployment → Source: **GitHub Actions**.
2. Settings → Secrets and variables → Actions → Variables: `DEPLOY_PAGES` = `true`.
3. Проверьте видимость сайта и запустите деплой вручную. Приватность репозитория не гарантирует приватности сайта.

Все адреса на сайте относительные: один и тот же `dist/site` работает в корне домена, под `/<repo>/`
и при открытии прямо с диска (`dist/site/index.html`).

## Структура

```text
libraries/typescript   @torah-sight/zman-hashem
scripts          пререндер, проверка, документация; scripts/dev: драйвер браузера и статический сервер
docs             lessons.md: что стоило времени и почему код такой
src/app          дерево страницы и scope сторов на каждый рендер
src/components   карточки месяцев, десять сфирот, печать и выбор года
src/i18n         языки, слаги, флаги, типизированные словари
src/stores       сторы темы и языка
src/styles       design-system.css (общее) и home.css
src/entry        входы для браузера (hydrate) и Node (пререндер)
src/routing      относительные адреса (диск, подпуть, домен), адресная строка, клики по ссылкам
tests            Rstest: языки, адреса, сторы, отрисованные страницы, страница в jsdom
public/flags     флаги США, России и Израиля
public/licenses  лицензии встроенных шрифтов
root-docs        исходники этого README для polydoc
.github          CI и деплой на GitHub Pages
```

Правьте `root-docs/README` и запускайте `pnpm run docs`; сгенерированные `README*.md` вручную не правятся.

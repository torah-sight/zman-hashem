>>>>> lang=en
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

>>>>> lang=ru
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

>>>>> lang=he
## טכנולוגיות

- React 19 ו-TypeScript.
- [React Carburetor](https://www.npmjs.com/package/@react-carburetor/core): מחלקות למנויים ו־`memo` לרכיבי תצוגה טהורים,
  מאגרים ב-`CarburetorScope` לכל רינדור; בדיקה באמצעות `carburetor-lint`.
- Rsbuild (Rspack) בונה חבילה לדפדפן וחבילת Node; `scripts/prerender.mjs` מרנדר את הדפים.
- Tailwind CSS 4 עם מחלקות פונקציונליות: מחלקה אחת לכל רכיב, צבעים דרך Palette → Role → Tone.
- מחרוזות ממשק: מילונים מוקלדים ב-`src/i18n/dictionary`.
- גופנים: Inter ו-Frank Ruhl Libre (עברית), שניהם תחת SIL OFL, ראו `THIRD-PARTY-NOTICES.md`.
- בדיקות: [Rstest](https://rstest.rs) עם jsdom וכיסוי istanbul.
- README זה: [polydoc](https://www.npmjs.com/package/@ktav-lang/polydoc), מקורות ב-`root-docs/README`.


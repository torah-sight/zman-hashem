>>>>> lang=en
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
  newline in every language, so its chunks have no blank line before the next language marker.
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
>>>>> lang=ru
- `backdrop-filter` меняет систему координат фиксированных потомков. Размытие нанесено на `::before` через `effect-glass`.
- Шапка всегда `dir="ltr"`. Для иврита внутри текста используйте `isolateHebrew` и `<bdi>`; формулы читаются слева направо.
- Линтер запрещает неиспользуемые классы, роли и цвета. Добавляйте их вместе с применением через `@apply`.
- `require-module-function` требует вынести функции без захвата переменных на уровень модуля, включая скрипты.

## Инструменты

- Используйте `pnpm run docs`, а не встроенную команду `pnpm docs`.
- Последний блок polydoc оканчивается одним переводом строки перед маркером следующего языка.
- Вложенное окончание комментария в TSDoc необходимо экранировать.

## Проверка в браузере

`scripts/dev/serve.mjs` поддерживает диапазоны, журнал запросов, `SLOW=<kB/s>` и `BLOCK=/sw.js`. `scripts/dev/cdp.mjs` управляет Chrome, мышью, касаниями, сетью и снимками экрана.

- При экономии трафика Chrome может игнорировать `preload` до `play()`. Не ждите `duration` бесконечно: учитывайте событие `suspend` или паузу загрузки.
>>>>> lang=he
- `backdrop-filter` משנה מיקום של צאצאים קבועים. הטשטוש מופעל על `::before` באמצעות `effect-glass`.
- הכותרת נשארת `dir="ltr"`. לעברית בטקסט השתמשו ב־`isolateHebrew` וב־`<bdi>`. נוסחאות נקראות משמאל לימין.
- הבודק אוסר מחלקות, תפקידים וצבעים ללא שימוש. הוסיפו אותם עם השימוש ב־`@apply`.
- `require-module-function` דורש פונקציות ברמת המודול כשאין לכידת משתנים, גם בתסריטים.

## כלים

- הריצו `pnpm run docs` ולא את הפקודה המובנית `pnpm docs`.
- היחידה האחרונה ב־polydoc מסתיימת בירידת שורה אחת לפני סמן השפה הבאה.
- יש להגן על סימון סיום הערה בתוך TSDoc.

## בדיקה בדפדפן

`scripts/dev/serve.mjs` תומך בטווחים, ביומן, ב־`SLOW=<kB/s>` וב־`BLOCK=/sw.js`. הכלי `scripts/dev/cdp.mjs` מפעיל את Chrome עם עכבר, מגע, הגבלות רשת וצילומי מסך.

- במצב חיסכון בנתונים Chrome עלול להתעלם מ־`preload` עד `play()`. אין להמתין ללא סוף ל־`duration`. יש להתחשב באירוע `suspend` או בהפסקת הטעינה.

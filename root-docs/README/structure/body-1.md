>>>>> lang=en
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
>>>>> lang=ru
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
>>>>> lang=he
## מבנה

```text
libraries/typescript   @torah-sight/zman-hashem
scripts          רינדור מוקדם, בדיקה, תיעוד; scripts/dev: מפעיל דפדפן ושרת סטטי
docs             lessons.md: מה עלה בזמן ולמה הקוד כפי שהוא
src/app          עץ הדף ו-scope של המאגרים לכל רינדור
src/components   כרטיסי החודשים, עשר הספירות, הדפסה ובחירת השנה
src/i18n         שפות, slugs, דגלים, מילונים מוקלדים
src/stores       מאגרי ערכת נושא ושפה
src/styles       design-system.css (משותף) ו-home.css
src/entry        כניסות לדפדפן (hydrate) ול-Node (רינדור מוקדם)
src/routing      כתובות יחסיות (דיסק, תת-נתיב, דומיין), שורת הכתובת, לחיצות על קישורים
tests            Rstest: שפות, כתובות, מאגרים, דפים מרונדרים, הדף ב-jsdom
public/flags     דגלי ארה"ב, רוסיה וישראל
public/licenses  רישיונות הגופנים המוטמעים
root-docs        מקורות polydoc של README זה
.github          CI ופריסה ל-GitHub Pages
```

ערכו את `root-docs/README` והריצו `pnpm run docs`; אין לערוך ידנית את קובצי `README*.md` שנוצרו.

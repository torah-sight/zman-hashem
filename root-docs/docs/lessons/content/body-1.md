>>>>> lang=en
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

>>>>> lang=ru
# Практика разработки

Замечания из первых приложений на основе Carb Starter.

## Адреса

- Относительные ссылки и `assetPrefix: 'auto'` позволяют использовать `dist/site` из корня, подкаталога или с диска. Из языковых папок ссылки начинаются с `../`.
- На `file://` переход по пути через `history.pushState` запрещён. `pushLocaleAddress` и `addressLocale` используют фрагмент `#ru`.
- На диске `openFolderLinksAsIndex` дописывает `index.html`, иначе браузер покажет каталог.
- При отсутствии завершающего `/` ссылки уводят на уровень выше. Пререндер добавляет перенаправление.
- `isPlainClick` оставляет браузеру модификаторы и среднюю кнопку.

## Вёрстка и стиль

>>>>> lang=he
# לקחים מעשיים

הערות מהיישומים הראשונים המבוססים על Carb Starter.

## כתובות

- קישורים יחסיים ו־`assetPrefix: 'auto'` מאפשרים לפתוח את `dist/site` בשורש, בתת־תיקייה או מהדיסק. קישורים מתיקיות השפה מתחילים ב־`../`.
- ב־`file://` אי אפשר לשנות נתיב באמצעות `history.pushState`. הפונקציות `pushLocaleAddress` ו־`addressLocale` משתמשות בעוגן `#ru`.
- בדיסק `openFolderLinksAsIndex` מוסיפה `index.html` כדי לא להציג רשימת קבצים.
- בלי `/` בסוף קישורים עלולים לעלות תיקייה אחת יותר מדי. הרינדור המוקדם מוסיף הפניה.
- `isPlainClick` משאירה לדפדפן לחיצות עם מקשי שינוי ולחצן אמצעי.

## פריסה וסגנון


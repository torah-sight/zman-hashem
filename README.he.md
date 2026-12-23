# לוח הרחמן · Zman HaShem

[פתיחת הלוח](https://torah-sight.github.io/zman-hashem/he/)

**שפות:** [English](README.md) · [Русский](README.ru.md) · עברית

לוח הרחמן: 13 חודשים ועשרה ימים של הספירות. אנגלית, רוסית ועברית (מימין לשמאל),
ערכת נושא בהירה וכהה. כל שפה מרונדרת מראש לקובץ HTML נפרד:
`/en/`, `/ru/`, `/he/`. השורש `/` מפנה את המבקר לשפת הדפדפן שלו.

השפה מתחלפת במקום, דרך History API, בלי לטעון את הדף מחדש. כל הכתובות יחסיות, ולכן אותה בנייה עובדת בשורש דומיין, תחת `/<repo>/` וישירות מהדיסק.

שנת סיום: ‎−3759…6240. [לוח](docs/RULE-7-22.he.md) · [מזלות](docs/ZODIAC.he.md)

בוחרים את שנת הסיום: `calendar(2026)` מציג את שנת גדי שהחלה ב־21 בדצמבר 2025. קובץ ה־HTML כולל את כל המחזור. הדפדפן בוחר את המחזור הנוכחי לפי UTC כש־JavaScript פעיל. תיתכן סטייה של יום אחד מהתאריך האסטרונומי. זה אינו הלוח העברי.

[`@torah-sight/zman-hashem`](libraries/typescript/README.he.md) · [Carb Starter](https://github.com/PHPCraftdream/carb-starter/tree/d803b2b1c22dd82879fd7b34dd130f60c1abace6)

```sh
pnpm install --frozen-lockfile
pnpm build
pnpm verify
```

קוד: MIT או Apache-2.0 לבחירתכם. חומרי הלוח: CC BY 4.0. [רישיונות](LICENSE.he.md)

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

## CI ופריסה

`.github/workflows/ci.yml` רץ בדחיפה ל־`main` ובכל pull request:
typecheck, lint, `docs:check`, בדיקות עם כיסוי, build ו-`verify`.

`.github/workflows/deploy-pages.yml` מפרסם את כל השפות ל-GitHub Pages.
במאגר התבנית עצמו הוא לעולם לא רץ; במאגר שנוצר ממנה הוא כבוי עד שמפעילים אותו:

1. Settings → Pages → Build and deployment → Source: **GitHub Actions**.
2. Settings → Secrets and variables → Actions → Variables: `DEPLOY_PAGES` = `true`.
3. יש לבדוק את הגדרות החשיפה ולהפעיל את הפריסה ידנית. מאגר פרטי אינו מבטיח אתר פרטי.

כל הכתובות באתר יחסיות: אותו `dist/site` עובד בשורש דומיין, תחת `/<repo>/`
וגם כשפותחים אותו ישירות מהדיסק (`dist/site/index.html`).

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

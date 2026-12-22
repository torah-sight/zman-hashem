# @torah-sight/zman-hashem

חבילת TypeScript עצמאית ללא React, DOM, רשת או אפמריס. במאגר משתמשים ב־`workspace:*`. ‏Node.js 24 מריץ את הקוד ישירות.

```ts
import {calendar, currentYear, fromGregorian, toGregorian, RULE} from '@torah-sight/zman-hashem';

const year = calendar(2026);
const active = calendar(currentYear(new Date()));
const firstDay = new Date(year.start * RULE.dayMs);
const converted = fromGregorian(2026, 12, 6);
const civil = toGregorian(2026, 13, 23);
const lastSefirah = toGregorian(2026, null, 10);
```

הפונקציות `fromGregorian(year, month, day)` ו־`toGregorian(endYear, month, day)` מונות ימים וחודשים החל מ־1. בימי הספירות החודש הוא `null`. תאריך לא תקין גורם ל־`RangeError`.

`calendar(endYear)` מקבל את **שנת הסיום** בטווח ‎−3759…6240 ולא את שנת ההתחלה כמו בממשק הישן של AstroPort. שבר או שנה מחוץ לטווח גורמים ל־`RangeError`. קיימת שנת אפס.

`start`, `tailStart`, `next` הם ימים מאז 01.01.1970. יש 13 רשומות `{month, start, length}` ב־`months` החל מ־1. עשרת ימי הספירות נמצאים בטווח `[tailStart, next)`. ‏`sign` מטלה (0) עד דגים (11). גדי 2026 הוא 9. `currentYear(date)` משתמש ב־UTC ומוגבל לטווח הנתמך.

[כלל 7/22](../../docs/RULE-7-22.he.md) · [מזלות](../../docs/ZODIAC.he.md)

## אימות

משורש הפרויקט: `pnpm --dir libraries/typescript test` או `pnpm --dir libraries/typescript run test:coverage`. נתוני הבדיקה אינם משמשים בזמן הריצה.

`tests/reference.txt` מבוסס על AstroPort `collectBoundaries.php`, ‏DE441, קו אורך 35.2354° מזרח. העמודות: שנת סיום, יום ראשון, מסכת חודשים ארוכים מהסיבית הנמוכה ומזל לפי אורך הירח. בשורה האחרונה רק השנה והיום הבאים.

בודקים 10,000 מזלות במדויק, 130,000 גבולות בסטייה של יום לכל היותר, אורכים, רציפות והתאמה מלאה של גדי 2026. אין הבטחה מחוץ לטווח.

## רישוי

[תוכנה](LICENSE): MIT או Apache-2.0. תיאורים וזכויות מוגנות בנתונים: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). מימוש עצמאי חופשי. [פרטים](../../LICENSE.he.md).

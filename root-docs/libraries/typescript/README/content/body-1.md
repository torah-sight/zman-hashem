>>>>> lang=en
# @torah-sight/zman-hashem

Standalone TypeScript package. No React, DOM, network or ephemeris dependency. Use `workspace:*` in the monorepo. Node.js 24 runs the sources directly.

```ts
import {calendar, currentYear, fromGregorian, toGregorian, RULE} from '@torah-sight/zman-hashem';

const year = calendar(2026);
const active = calendar(currentYear(new Date()));
const firstDay = new Date(year.start * RULE.dayMs);
const converted = fromGregorian(2026, 12, 6);
const civil = toGregorian(2026, 13, 23);
const lastSefirah = toGregorian(2026, null, 10);
```

`fromGregorian(year, month, day)` and `toGregorian(endYear, month, day)` use one-based numbers. A null calendar month denotes the ten closing days. Invalid dates throw `RangeError`.

`calendar(endYear)` takes the **ending year**, −3759…6240. Unlike the old AstroPort API it does not take the starting year. Fractions and out-of-range values throw `RangeError`. Year zero exists.

`start`, `tailStart`, `next` count days since 1970-01-01. `months` has 13 entries `{month, start, length}`, numbered from 1. The ten days of the Sefirot span `[tailStart, next)`. `sign` runs from Aries (0) to Pisces (11); Capricorn 2026 is 9. `currentYear(date)` uses UTC and clamps to the supported interval.

[Dates and 7/22](../../docs/RULE-7-22.md) · [Zodiac](../../docs/ZODIAC.md)

## Verification

At the project root run `pnpm --dir libraries/typescript test` or `pnpm --dir libraries/typescript run test:coverage`. The fixture is not used at runtime.

`tests/reference.txt` comes from AstroPort `collectBoundaries.php`, DE441, 35.2354° E. Columns: ending year, first day, long-month bitmask (low bit first), sign index from lunar longitude. The final row has only the next year and day.

Check all 10,000 signs exactly, 130,000 boundaries within one day, lengths, continuity and the exact Capricorn 2026 cycle. No guarantee beyond the sample.

## Licensing

[Software](LICENSE): MIT or Apache-2.0. Protected calendar descriptions and dataset rights: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Independent implementations are free. [Details](../../LICENSE.md).
>>>>> lang=ru
# @torah-sight/zman-hashem

Самостоятельный пакет TypeScript без зависимостей от React, DOM, эфемерид и сети. В монорепозитории подключается как `workspace:*`. Исходники исполняются Node.js 24 без предварительной компиляции.

```ts
import {calendar, currentYear, fromGregorian, toGregorian, RULE} from '@torah-sight/zman-hashem';

const year = calendar(2026);
const active = calendar(currentYear(new Date()));
const firstDay = new Date(year.start * RULE.dayMs);
const converted = fromGregorian(2026, 12, 6);
const civil = toGregorian(2026, 13, 23);
const lastSefirah = toGregorian(2026, null, 10);
```

`fromGregorian(year, month, day)` и `toGregorian(endYear, month, day)` нумеруют месяцы и дни с единицы. Для дней сфирот месяц равен `null`. Несуществующая дата вызывает `RangeError`.

`calendar(endYear)` принимает **год окончания**, от −3759 до 6240 включительно. Это отличается от старого API AstroPort, где аргументом служил год начала. Передача дроби или значения за границей диапазона вызывает `RangeError`. Используется астрономическая нумерация с годом 0.

`start`, `tailStart`, `next` — целые сутки от 01.01.1970. `next` не принадлежит циклу. `months` содержит 13 записей `{month, start, length}`, нумерация с 1. Десять дней сфирот занимают интервал `[tailStart, next)`. `sign` — индекс от Овна (0) до Рыб (11). Для Козерога 2026 он равен 9. `currentYear(date)` выбирает цикл по суткам UTC и ограничивает результат доступным диапазоном.

[Даты и правило 7/22](../../docs/RULE-7-22.ru.md) · [Арифметический зодиак](../../docs/ZODIAC.ru.md)

## Сверка

Из корня проекта: `pnpm --dir libraries/typescript test` или `pnpm --dir libraries/typescript run test:coverage`. Тестовый эталон не входит в календарное вычисление.

`tests/reference.txt` получен из выгрузок `collectBoundaries.php` AstroPort по эфемеридам DE441 с сеткой 35,2354° в. д. Каждая строка: год окончания, первые сутки, битовая маска 28-дневных месяцев (младший бит — первый месяц), индекс знака по фактической долготе Луны. Последняя строка содержит только метку следующего цикла и замыкающие сутки. Формулы сайта не использовались для создания эталона.

Проверяются 10 000 знаков без допуска, 130 000 абсолютных границ с допуском не более суток, длины месяцев, лет и хвоста, непрерывность и точное совпадение Козерога 2026. Совпадение на этом диапазоне не гарантирует точность за его пределами.

## Лицензирование

[Код](LICENSE): MIT **или** Apache-2.0 на ваш выбор. Авторские описания календаря и охраняемые права на тестовую выборку — [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Формулы и методы как таковые свободны для независимой реализации. См. [границы лицензий](../../LICENSE.ru.md).
>>>>> lang=he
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

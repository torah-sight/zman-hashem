>>>>> lang=en
Start: 21.12.2025. At month four, `16 + 7 * 4 = 44` adds the second day. The closing days are 11–20 December 2026. All dates match without exceptions.

## Checking 10,000 years

AstroPort, solstices −3760 to 6240, solar days at 35.2354° E. Compare absolute dates separately; the one-day tolerances do not add up.

| Measure | One less | Exact | One more | Outside tolerance |
|---|---:|---:|---:|---:|
| Year start including final boundary | 47 | 9937 | 17 | 0 |
| Month boundary | 10 518 | 110 998 | 8484 | 0 |
| Month length | 17 000 | 95 206 | 17 794 | 0 |
| Year length | 64 | 9872 | 64 | 0 |
| Closing period | 1514 | 7766 | 720 | 0 |

13 patterns; 1,229 full matches including the next start. No extrapolation guarantee.

From AstroPort use `dev/calendar/collectBoundaries.php` to produce `dump_data/calendar/boundaries-1-7000.csv` (−3760…3239) and `dump_data/calendar/boundaries-7000-10001.csv` (3239…6240). The shared date must agree.

```sh
node calendar13/test/tools/checkMillennia.ts
```

Read `7/22`. `cubic` uses fixed month patterns; `original` uses 26/107. `failedYears` counts years outside tolerance.

© 2026 Zman HaShem contributors · [CC BY 4.0](../LICENSE.md).
>>>>> lang=ru
Год начался 21.12.2025. Например, на четвёртой границе `16 + 7 * 4 = 44` части дают ровно двое добавочных суток. На третьей было одно, поэтому четвёртый месяц длинный. Хвост длится с 11 по 20 декабря включительно. Следующий год начинается 21.12.2026. Все даты совпадают с эталоном без отдельного исключения для Козерога.

## Проверка на 10 000 полных лет

Эталон AstroPort — от солнцестояния −3760 года до солнцестояния 6240 года. События переведены в солнечные сутки опорного меридиана 35,2354° в. д. Ошибка — календарная дата минус эталонная. Каждую дату сравниваем отдельно: допуск начала года и допуск месяца не складываются.

| Что сравнивается | На сутки меньше | Точно | На сутки больше | Вне допуска |
|---|---:|---:|---:|---:|
| Начало года, включая замыкающее | 47 | 9937 | 17 | 0 |
| Граница месяца | 10 518 | 110 998 | 8484 | 0 |
| Длина месяца | 17 000 | 95 206 | 17 794 | 0 |
| Длина года | 64 | 9872 | 64 | 0 |
| Длина хвоста | 1514 | 7766 | 720 | 0 |

Получилось 13 различных наборов длинных месяцев. В 1229 годах совпали все границы, включая начало следующего года. Это результаты на указанной выборке, а не гарантия для других эпох.

Для повторения из корня AstroPort нужны две локальные выгрузки `dev/calendar/collectBoundaries.php`: `dump_data/calendar/boundaries-1-7000.csv` (−3760…3239) и `dump_data/calendar/boundaries-7000-10001.csv` (3239…6240). Солнцестояние 3239 года должно совпасть в обеих частях.

```sh
node calendar13/test/tools/checkMillennia.ts
```

Строка `7/22` содержит результат этой модели. `cubic` использует тот же солнечный счётчик, но два фиксированных шаблона месяцев. `original` — прежнее правило 26/107. Поле `failedYears` считает годы с нарушением допуска, а не все годы с ненулевым отклонением.

Текст: © 2026 Zman HaShem contributors · [CC BY 4.0](../LICENSE.ru.md).
>>>>> lang=he
ההתחלה ב־21.12.2025. בחודש הרביעי `16 + 7 * 4 = 44` מתקבל היום הנוסף השני. ימי הסיום הם 11–20 בדצמבר 2026. כל התאריכים תואמים ללא חריגים.

## בדיקת 10,000 שנים

AstroPort, היפוכי החורף משנת ‎−3760 עד 6240, ימי שמש בקו אורך 35.2354° מזרח. לכל תאריך סטייה מותרת של יום אחד ללא הצטברות.

| מדד | פחות יום | מדויק | יותר יום | מחוץ לסף |
|---|---:|---:|---:|---:|
| תחילת שנה | 47 | 9937 | 17 | 0 |
| גבול חודש | 10 518 | 110 998 | 8484 | 0 |
| אורך חודש | 17 000 | 95 206 | 17 794 | 0 |
| אורך שנה | 64 | 9872 | 64 | 0 |
| ימי סיום | 1514 | 7766 | 720 | 0 |

13 תבניות, 1,229 התאמות מלאות כולל תחילת השנה הבאה. אין הבטחה מחוץ לטווח.

ב־AstroPort יוצרים באמצעות `dev/calendar/collectBoundaries.php` את `dump_data/calendar/boundaries-1-7000.csv` (‎−3760…3239) ואת `dump_data/calendar/boundaries-7000-10001.csv` (3239…6240). הגבול המשותף חייב להיות זהה.

```sh
node calendar13/test/tools/checkMillennia.ts
```

קוראים את `7/22`. ‏`cubic` משתמש בתבניות קבועות, `original` בכלל 26/107. ‏`failedYears` מונה שנים שחורגות מהסף.

© 2026 Zman HaShem contributors · [CC BY 4.0](../LICENSE.he.md).

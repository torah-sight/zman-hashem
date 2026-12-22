>>>>> lang=en
Start: 21.12.2025. At month four, `16 + 7 * 4 = 44` adds the second day. The closing days are 11–20 December 2026. All dates match without exceptions.

## Checking 10,000 years

JPL DE441, solstices −3760 to 6240, solar days at 35.2354° E. Compare absolute dates separately; the one-day tolerances do not add up.

| Measure | One less | Exact | One more | Outside tolerance |
|---|---:|---:|---:|---:|
| Year start including final boundary | 47 | 9937 | 17 | 0 |
| Month boundary | 10 518 | 110 998 | 8484 | 0 |
| Month length | 17 000 | 95 206 | 17 794 | 0 |
| Year length | 64 | 9872 | 64 | 0 |
| Closing period | 1514 | 7766 | 720 | 0 |

13 patterns; 1,229 full matches including the next start. No extrapolation guarantee.

From the repository root with Node.js 24, run the library tests against `libraries/typescript/tests/reference.txt`.

```sh
node --test libraries/typescript/tests/calendar.test.ts
```

The test reads the reference sign and month lengths, checks each date within one day and requires every sign to match.

© 2026 Zman HaShem contributors · [CC BY 4.0](../LICENSE.md).
>>>>> lang=ru
Год начался 21.12.2025. Например, на четвёртой границе `16 + 7 * 4 = 44` части дают ровно двое добавочных суток. На третьей было одно, поэтому четвёртый месяц длинный. Хвост длится с 11 по 20 декабря включительно. Следующий год начинается 21.12.2026. Все даты совпадают с эталоном без отдельного исключения для Козерога.

## Проверка на 10 000 полных лет

Астрономический эталон на основе JPL DE441 — от солнцестояния −3760 года до солнцестояния 6240 года. События переведены в солнечные сутки опорного меридиана 35,2354° в. д. Ошибка — календарная дата минус эталонная. Каждую дату сравниваем отдельно: допуск начала года и допуск месяца не складываются.

| Что сравнивается | На сутки меньше | Точно | На сутки больше | Вне допуска |
|---|---:|---:|---:|---:|
| Начало года, включая замыкающее | 47 | 9937 | 17 | 0 |
| Граница месяца | 10 518 | 110 998 | 8484 | 0 |
| Длина месяца | 17 000 | 95 206 | 17 794 | 0 |
| Длина года | 64 | 9872 | 64 | 0 |
| Длина хвоста | 1514 | 7766 | 720 | 0 |

Получилось 13 различных наборов длинных месяцев. В 1229 годах совпали все границы, включая начало следующего года. Это результаты на указанной выборке, а не гарантия для других эпох.

Из корня репозитория запустите тесты библиотеки в Node.js 24. Эталон уже включён в `libraries/typescript/tests/reference.txt`.

```sh
node --test libraries/typescript/tests/calendar.test.ts
```

Проверка восстанавливает даты по маскам длинных месяцев и сравнивает их с расчётом. Допуск для каждой даты — одни сутки, для знака — нулевой.

Текст: © 2026 Zman HaShem contributors · [CC BY 4.0](../LICENSE.ru.md).
>>>>> lang=he
ההתחלה ב־21.12.2025. בחודש הרביעי `16 + 7 * 4 = 44` מתקבל היום הנוסף השני. ימי הסיום הם 11–20 בדצמבר 2026. כל התאריכים תואמים ללא חריגים.

## בדיקת 10,000 שנים

JPL DE441, היפוכי החורף משנת ‎−3760 עד 6240, ימי שמש בקו אורך 35.2354° מזרח. לכל תאריך סטייה מותרת של יום אחד ללא הצטברות.

| מדד | פחות יום | מדויק | יותר יום | מחוץ לסף |
|---|---:|---:|---:|---:|
| תחילת שנה | 47 | 9937 | 17 | 0 |
| גבול חודש | 10 518 | 110 998 | 8484 | 0 |
| אורך חודש | 17 000 | 95 206 | 17 794 | 0 |
| אורך שנה | 64 | 9872 | 64 | 0 |
| ימי סיום | 1514 | 7766 | 720 | 0 |

13 תבניות, 1,229 התאמות מלאות כולל תחילת השנה הבאה. אין הבטחה מחוץ לטווח.

משורש המאגר מריצים את בדיקות הספרייה עם Node.js 24. נתוני הייחוס נמצאים בקובץ `libraries/typescript/tests/reference.txt`.

```sh
node --test libraries/typescript/tests/calendar.test.ts
```

הבדיקה משחזרת את התאריכים ממסכות החודשים הארוכים. הסטייה המותרת היא יום אחד לכל תאריך וללא סטייה במזל.

© 2026 Zman HaShem contributors · [CC BY 4.0](../LICENSE.he.md).

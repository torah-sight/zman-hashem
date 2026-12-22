>>>>> lang=en
The reference is 287.295354°. Only the sign matches exactly. Do not use `sectorPosition` as an ephemeris or for event timing.

## 6. Validation and trade-offs

| Model | Phase coefficients | Weights | Smoothing | Errors | Minimum margin |
|---|---:|---:|---:|---:|---:|
| 12 trigonometric terms | 25 | 12 | — | 0 | 0.012677614° |
| 5 sines | 14 | 5 | — | 0 | 0.000711404° |
| 5 arithmetic waves | 12 | 5 | 1 | 0 | 0.000367786° |

18 parameters: 12 + 5 + 1, excluding normalization and geometry. This is not a proof of minimality.

The smallest sector margin is 1.32 arcseconds in year −43. It is not astronomical accuracy. Use double precision, refit weights if changing the wave, and recheck all years.

From Gemini, 5805 steps of +4 and 4194 of +5 modulo 12 fit in 1250 bytes plus the first sign. The formula needs no table.

### Verify the public reference

From the repository root with Node.js 24, run the library tests against `libraries/typescript/tests/reference.txt`.

```sh
node --test libraries/typescript/tests/calendar.test.ts
```

The test reads the reference sign and month lengths, checks each date within one day and requires every sign to match.

© 2026 Zman HaShem contributors · [CC BY 4.0](../LICENSE.md).
>>>>> lang=ru
Эталонная долгота Луны — около 287.295354°. Оба числа лежат в секторе Козерога. **Точно совпадает знак, не долгота.** Нельзя подставлять `sectorPosition` в расчёт карты, лунных возвращений или времени события.

## 6. Проверка и цена упрощения

| Модель | Коэффициенты фаз | Веса | Сглаживание | Ошибки знака | Минимальный запас до границы |
|---|---:|---:|---:|---:|---:|
| 12 тригонометрических членов | 25 | 12 | — | 0 | 0.012677614° |
| 5 синусов | 14 | 5 | — | 0 | 0.000711404° |
| 5 арифметических волн | 12 | 5 | 1 | 0 | 0.000367786° |

В последней модели 18 числовых параметров: 12 + 5 + 1. Начало и масштаб диапазона, полный оборот и геометрическая нормировка волны в этот счёт не входят. Это самый короткий из найденных вариантов, не доказанный минимум.

Минимальный запас арифметической модели — около 1.32 угловой секунды в году −43. Это расстояние **вычисленного значения** до края его сектора, а не ошибка астрономического измерения. При переносе на другую платформу используйте двойную точность и повторите полную сверку. Подмена синуса волной без замены коэффициентов не эквивалентна этой модели.

В эталоне первый знак — Близнецы. Все 9999 переходов составили +4 (5805 раз) или +5 (4194 раза) по модулю 12. Можно сохранить их в 1250 байтах и задать первый знак отдельно. Самой формуле этот ряд не нужен.

### Как проверить по открытому эталону

Из корня репозитория запустите тесты библиотеки в Node.js 24. Эталон уже включён в `libraries/typescript/tests/reference.txt`.

```sh
node --test libraries/typescript/tests/calendar.test.ts
```

Проверка восстанавливает даты по маскам длинных месяцев и сравнивает их с расчётом. Допуск для каждой даты — одни сутки, для знака — нулевой.

Текст: © 2026 Zman HaShem contributors · [CC BY 4.0](../LICENSE.ru.md).
>>>>> lang=he
ערך הייחוס 287.295354°. רק המזל תואם בדיוק. אין להשתמש ב־`sectorPosition` כאפמריס או לחישוב מועדי אירועים.

## 6. בדיקה ומחיר הפישוט

| מודל | מקדמי שלב | משקלים | החלקה | שגיאות | מרחק מינימלי |
|---|---:|---:|---:|---:|---:|
| 12 איברים טריגונומטריים | 25 | 12 | — | 0 | 0.012677614° |
| 5 סינוסים | 14 | 5 | — | 0 | 0.000711404° |
| 5 גלים חשבוניים | 12 | 5 | 1 | 0 | 0.000367786° |

18 פרמטרים: 12 + 5 + 1, ללא נרמול וגאומטריה. אין כאן הוכחת מינימליות.

המרחק הקטן ביותר מגבול הוא 1.32 שניות קשת בשנת ‎−43. אין זה דיוק אסטרונומי. יש להשתמש בדיוק כפול, לכייל מחדש בשינוי הגל ולבדוק את כל השנים.

מתאומים מתקבלים 5805 צעדים של 4 ועוד 4194 של 5 מודולו 12. נדרשים 1250 בתים והמזל הראשון. הנוסחה אינה זקוקה לטבלה.

### בדיקה מול נתוני הייחוס הפתוחים

משורש המאגר מריצים את בדיקות הספרייה עם Node.js 24. נתוני הייחוס נמצאים בקובץ `libraries/typescript/tests/reference.txt`.

```sh
node --test libraries/typescript/tests/calendar.test.ts
```

הבדיקה משחזרת את התאריכים ממסכות החודשים הארוכים. הסטייה המותרת היא יום אחד לכל תאריך וללא סטייה במזל.

© 2026 Zman HaShem contributors · [CC BY 4.0](../LICENSE.he.md).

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

From Gemini, 5805 steps of +4 and 4194 of +5 modulo 12 fit in 1250 bytes plus the first sign. Decoding is checked but the formula needs no table.

### Reproduce in the separate AstroPort repository

Use PHP with engine dependencies, full blended splines and Node.js with TypeScript support. Skip the export if the CSV exists.

```sh
(set -C; php dev/calendar/collectBoundaries.php -3760 6239 --zodiac > dump_data/calendar/zodiac-10000.csv)
node calendar13/test/tools/checkZodiac.ts
```

CSV: `year,moon_deg,moon_sign`. The tool checks year order, longitude sector and all three models. It stops at the first mismatch. Supply 10,000 rows without a closing year.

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

В эталоне первый знак — Близнецы. Все 9999 переходов составили +4 (5805 раз) или +5 (4194 раза) по модулю 12. Можно сохранить их в 1250 байтах и задать первый знак отдельно. Инструмент дополнительно проверяет обратное декодирование. Самой формуле этот ряд не нужен.

### Как воспроизвести из корня отдельного репозитория AstroPort

Нужны PHP с зависимостями движка, сплайны `blended` с покрытием всех дат и Node.js с поддержкой запуска TypeScript. Сначала получите эталон в отсутствующий файл. Если он уже есть, достаточно второй команды.

```sh
(set -C; php dev/calendar/collectBoundaries.php -3760 6239 --zodiac > dump_data/calendar/zodiac-10000.csv)
node calendar13/test/tools/checkZodiac.ts
```

CSV содержит `year,moon_deg,moon_sign`. Для каждой строки проверяются порядок лет, соответствие знака исходной долготе и совпадение всех трёх формул. При первом расхождении инструмент завершает работу с ошибкой. Нужны именно 10 000 строк данных без дополнительного замыкающего года.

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

מתאומים מתקבלים 5805 צעדים של 4 ועוד 4194 של 5 מודולו 12. נדרשים 1250 בתים והמזל הראשון. הפענוח נבדק אך הנוסחה אינה זקוקה לטבלה.

### שחזור במאגר AstroPort הנפרד

נדרשים PHP עם תלויות המנוע, נתוני blended מלאים ו־Node.js שתומך ב־TypeScript. אם הקובץ קיים מדלגים על הייצוא.

```sh
(set -C; php dev/calendar/collectBoundaries.php -3760 6239 --zodiac > dump_data/calendar/zodiac-10000.csv)
node calendar13/test/tools/checkZodiac.ts
```

מבנה הקובץ: `year,moon_deg,moon_sign`. הכלי בודק את סדר השנים, המזל לפי האורך ואת שלושת המודלים ועוצר באי־התאמה הראשונה. יש לספק 10,000 שורות ללא שנת סיום נוספת.

© 2026 Zman HaShem contributors · [CC BY 4.0](../LICENSE.he.md).

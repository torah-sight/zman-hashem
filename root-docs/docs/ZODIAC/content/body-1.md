>>>>> lang=en
# Year name without trigonometry

The name uses the Moon sign at the December solstice, not the rounded [calendar date](RULE-7-22.md). For Capricorn 2026 use `startYear = 2025`.

All 10,000 names for −3760…6239 match AstroPort. No table or previous year is needed. Fitting and checking used the same sample; this is not a prediction beyond it.

Site implementation: [zodiacIndex.ts](../libraries/typescript/src/zodiacIndex.ts). Comparison tool: AstroPort.

## 1. Year and units

Astronomical numbering includes year zero. `floor` rounds down, `abs` gives magnitude. Angles are in degrees.

```text
firstYear = -3760
yearCount = 10000
halfSpanYears = yearCount / 2
centerYear = firstYear + halfSpanYears
normalizedYear = (startYear - centerYear) / halfSpanYears

fullTurnDegrees = 360
halfTurnDegrees = fullTurnDegrees / 2
signCount = 12
sectorDegrees = fullTurnDegrees / signCount
```

Keep `halfSpanYears = 5000` and `centerYear = 1240` fixed unless refitting all coefficients.

## 2. Three angles

>>>>> lang=ru
# Имя года: арифметическая формула без тригонометрии

Год называется по знаку Луны **в момент декабрьского солнцестояния**. Сдвиг календарной даты на сутки по [правилу 7/22](RULE-7-22.ru.md) не меняет имя. В формулу входит только год начала цикла. Для Козерога 2026 на странице это `startYear = 2025`.

На всех 10 000 годах начала от −3760 до 6239 включительно формула дала тот же знак, что и AstroPort. Для расчёта одного года не нужны другие годы, таблица знаков или эфемериды. Эфемериды использовались для подбора и проверки на том же диапазоне. Это не независимый прогноз и не гарантия за его пределами.

Формула сайта — [zodiacIndex.ts](../libraries/typescript/src/zodiacIndex.ts). Исходный инструмент сравнения находится в репозитории AstroPort.

## 1. Номер года и единицы

Нумерация астрономическая: между −1 и 1 есть год 0. `floor` округляет вниз, `abs` возвращает абсолютную величину. Все углы выражены в градусах. Десятичный разделитель в формулах — точка.

```text
firstYear = -3760
yearCount = 10000
halfSpanYears = yearCount / 2
centerYear = firstYear + halfSpanYears
normalizedYear = (startYear - centerYear) / halfSpanYears

fullTurnDegrees = 360
halfTurnDegrees = fullTurnDegrees / 2
signCount = 12
sectorDegrees = fullTurnDegrees / signCount
```

`halfSpanYears = 5000` и `centerYear = 1240` задают масштаб и начало координат для полиномов. При расширении диапазона их нельзя менять без нового подбора коэффициентов.

## 2. Три угла

>>>>> lang=he
# שם השנה ללא טריגונומטריה

השם נקבע לפי מזל הירח בהיפוך דצמבר ולא לפי [התאריך המעוגל](RULE-7-22.he.md). עבור גדי 2026 מציבים `startYear = 2025`.

כל 10,000 השמות בשנים ‎−3760…6239 תואמים ל־AstroPort. אין צורך בטבלה או בשנה קודמת. הכיול והבדיקה נעשו על אותו מדגם ואין הבטחה מחוץ לטווח.

מימוש באתר: [zodiacIndex.ts](../libraries/typescript/src/zodiacIndex.ts). כלי ההשוואה נמצא ב־AstroPort.

## 1. שנה ויחידות

המניין האסטרונומי כולל שנת אפס. `floor` מעגל מטה, `abs` נותן ערך מוחלט. הזוויות במעלות.

```text
firstYear = -3760
yearCount = 10000
halfSpanYears = yearCount / 2
centerYear = firstYear + halfSpanYears
normalizedYear = (startYear - centerYear) / halfSpanYears

fullTurnDegrees = 360
halfTurnDegrees = fullTurnDegrees / 2
signCount = 12
sectorDegrees = fullTurnDegrees / signCount
```

אין לשנות `halfSpanYears = 5000` או `centerYear = 1240` בלי כיול מחדש.

## 2. שלוש זוויות


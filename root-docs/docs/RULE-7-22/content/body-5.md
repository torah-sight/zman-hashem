>>>>> lang=en
## Lunar counter and boundaries

A day holds 22 parts. Each month adds 7 parts. These are not hours or days.

```text
initialParts = floor(phaseUnits * partsPerDay / unitsPerDay)
baseMonthDays = months * shortMonth
commonLongMonthCount = commonDays - tailDays - baseMonthDays
```

Thirteen short months give 351 days. That leaves four long months in a common year and five in a leap year.

Count long months through the specified month, inclusively.

```text
Before month one: longMonthsThrough(0) = 0
First month: longMonthsThrough(1) = leapDay

For monthNumber from 2 to 12:
    accumulatedParts = initialParts + partsPerMonth * monthNumber
    longMonthsThrough(monthNumber) = floor(accumulatedParts / partsPerDay)

Last month: longMonthsThrough(months) = commonLongMonthCount + leapDay
```

```text
previousLongCount = longMonthsThrough(monthNumber - 1)
longMonthCount = longMonthsThrough(monthNumber)
extraMonthDay = longMonthCount - previousLongCount
monthDays = shortMonth + extraMonthDay
boundaryDay = yearStartDay + shortMonth * monthNumber + longMonthCount
tailStartDay = nextYearStart - tailDays
```

>>>>> lang=ru
## Лунный счётчик и границы месяцев

`partsPerDay = 22` — вместимость счётчика в условных частях суток. `partsPerMonth = 7` — ежемесячное пополнение. Их отношение приближает дробную часть лунного обращения. Это не 22 часа и не 7 календарных дней.

```text
initialParts = floor(phaseUnits * partsPerDay / unitsPerDay)
baseMonthDays = months * shortMonth
commonLongMonthCount = commonDays - tailDays - baseMonthDays
```

`baseMonthDays = 351` — суммарная длина 13 коротких месяцев. Поэтому обычный год требует `365 - 10 - 351 = 4` длинных месяца, високосный — пяти.

`monthNumber` — номер завершившегося месяца. `longMonthsThrough(monthNumber)` — число длинных месяцев **с начала года**, включая этот месяц.

```text
До первого месяца: longMonthsThrough(0) = 0
Первый месяц:      longMonthsThrough(1) = leapDay

Для monthNumber от 2 до 12:
    accumulatedParts = initialParts + partsPerMonth * monthNumber
    longMonthsThrough(monthNumber) = floor(accumulatedParts / partsPerDay)

Последний месяц:   longMonthsThrough(months) = commonLongMonthCount + leapDay
```

```text
previousLongCount = longMonthsThrough(monthNumber - 1)
longMonthCount = longMonthsThrough(monthNumber)
extraMonthDay = longMonthCount - previousLongCount
monthDays = shortMonth + extraMonthDay
boundaryDay = yearStartDay + shortMonth * monthNumber + longMonthCount
tailStartDay = nextYearStart - tailDays
```

>>>>> lang=he
## מונה הירח וגבולות החודשים

ביממה 22 חלקים. כל חודש מוסיף 7 חלקים. אין אלו שעות או ימים.

```text
initialParts = floor(phaseUnits * partsPerDay / unitsPerDay)
baseMonthDays = months * shortMonth
commonLongMonthCount = commonDays - tailDays - baseMonthDays
```

שלושה עשר חודשים קצרים נותנים 351 ימים. לכן יש ארבעה חודשים ארוכים בשנה רגילה וחמישה בשנה מעוברת.

סופרים את החודשים הארוכים עד החודש הנקוב ועד בכלל.

```text
longMonthsThrough(0) = 0
longMonthsThrough(1) = leapDay

2 <= monthNumber <= 12:
    accumulatedParts = initialParts + partsPerMonth * monthNumber
    longMonthsThrough(monthNumber) = floor(accumulatedParts / partsPerDay)

longMonthsThrough(months) = commonLongMonthCount + leapDay
```

```text
previousLongCount = longMonthsThrough(monthNumber - 1)
longMonthCount = longMonthsThrough(monthNumber)
extraMonthDay = longMonthCount - previousLongCount
monthDays = shortMonth + extraMonthDay
boundaryDay = yearStartDay + shortMonth * monthNumber + longMonthCount
tailStartDay = nextYearStart - tailDays
```


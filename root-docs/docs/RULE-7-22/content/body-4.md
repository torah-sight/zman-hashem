>>>>> lang=en
```text
linearAccumulation = linearUnitsPerYear * startYear
quadraticCorrection = quadraticUnitsPerYearSquared * startYear²
cubicCorrection = cubicUnitsPerYearCubed * startYear³
solarUnits = initialPhaseUnits + linearAccumulation - quadraticCorrection - cubicCorrection
accumulatedLeapDays = floor(solarUnits / unitsPerDay)
phaseUnits = solarUnits - accumulatedLeapDays * unitsPerDay
```

The result is whole days and a remainder. All intermediate integers fit exactly in JavaScript Number over the checked range.

## Leap years and absolute dates

Subtract whole parts, not the rounded difference.

```text
epochLeapDays = solar(epochYear).accumulatedLeapDays
currentLeapDays = solar(startYear).accumulatedLeapDays
nextLeapDays = solar(startYear + 1).accumulatedLeapDays

elapsedYears = startYear - epochYear
leapDaysSinceEpoch = currentLeapDays - epochLeapDays
baseElapsedDays = elapsedYears * commonDays
yearStartDay = epochDay + baseElapsedDays + leapDaysSinceEpoch

leapDay = nextLeapDays - currentLeapDays
yearDays = commonDays + leapDay
nextYearStart = yearStartDay + yearDays
```

`epochLeapDays = 492` is derived. `leapDay` is 0 or 1. Each year starts exactly where the previous one ends.

>>>>> lang=ru
```text
linearAccumulation = linearUnitsPerYear * startYear
quadraticCorrection = quadraticUnitsPerYearSquared * startYear²
cubicCorrection = cubicUnitsPerYearCubed * startYear³
solarUnits = initialPhaseUnits + linearAccumulation - quadraticCorrection - cubicCorrection
accumulatedLeapDays = floor(solarUnits / unitsPerDay)
phaseUnits = solarUnits - accumulatedLeapDays * unitsPerDay
```

`solar(startYear)` возвращает `accumulatedLeapDays` и `phaseUnits`. На проверенном диапазоне целые промежуточные значения укладываются в точные целые JavaScript `Number`.

## Високосность и абсолютная дата

Вычислите счётчик для опорного, текущего и следующего года. Берите **разность целых частей**, а не целую часть разности.

```text
epochLeapDays = solar(epochYear).accumulatedLeapDays
currentLeapDays = solar(startYear).accumulatedLeapDays
nextLeapDays = solar(startYear + 1).accumulatedLeapDays

elapsedYears = startYear - epochYear
leapDaysSinceEpoch = currentLeapDays - epochLeapDays
baseElapsedDays = elapsedYears * commonDays
yearStartDay = epochDay + baseElapsedDays + leapDaysSinceEpoch

leapDay = nextLeapDays - currentLeapDays
yearDays = commonDays + leapDay
nextYearStart = yearStartDay + yearDays
```

`epochLeapDays = 492` — результат вычисления, не самостоятельная константа. `leapDay` равен 0 или 1. При последовательной проверке следующий год начинается на `nextYearStart`, без повторной привязки к эфемеридам.

>>>>> lang=he
```text
linearAccumulation = linearUnitsPerYear * startYear
quadraticCorrection = quadraticUnitsPerYearSquared * startYear²
cubicCorrection = cubicUnitsPerYearCubed * startYear³
solarUnits = initialPhaseUnits + linearAccumulation - quadraticCorrection - cubicCorrection
accumulatedLeapDays = floor(solarUnits / unitsPerDay)
phaseUnits = solarUnits - accumulatedLeapDays * unitsPerDay
```

התוצאה היא ימים שלמים ושארית. בטווח שנבדק כל מספרי הביניים השלמים מיוצגים בדיוק ב־JavaScript Number.

## עיבור ותאריך מוחלט

מחסרים את החלקים השלמים בלי לעגל את ההפרש.

```text
epochLeapDays = solar(epochYear).accumulatedLeapDays
currentLeapDays = solar(startYear).accumulatedLeapDays
nextLeapDays = solar(startYear + 1).accumulatedLeapDays

elapsedYears = startYear - epochYear
leapDaysSinceEpoch = currentLeapDays - epochLeapDays
baseElapsedDays = elapsedYears * commonDays
yearStartDay = epochDay + baseElapsedDays + leapDaysSinceEpoch

leapDay = nextLeapDays - currentLeapDays
yearDays = commonDays + leapDay
nextYearStart = yearStartDay + yearDays
```

`epochLeapDays = 492` הוא ערך מחושב. `leapDay` הוא 0 או 1. כל שנה מתחילה בגבול הסיום של קודמתה.


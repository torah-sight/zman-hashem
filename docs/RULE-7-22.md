# Calendar of the Merciful One: the 7/22 rule

One solar counter sets the start of the year and the pattern of long months. Whole days set the leap count. The remainder starts the lunar counter. No year table is needed.

Based on AstroPort. This rule computes dates. The [year name](ZODIAC.md) follows the Moon at the December solstice.

## In words

1. Thirteen months of Mercy last 27 or 28 days each. Ten days of the Sefirot close the year.
2. A rise of one in the integer part of the solar counter gives 366 days instead of 365.
3. Multiply the fractional part by 22 and round down to get the initial remainder, 0 to 21.
4. The first month has 27 days in a common year and 28 in a leap year.
5. For boundaries 2–12 add 7 parts per elapsed month, including the first, to the initial remainder. Every 22 parts give one extra day. A new extra day makes that month long.
6. Month 13 ends ten days before the next year. These days are outside the months.

The first and last boundaries override the ordinary carry rule.

## Date origin

| Name | Value | Meaning |
|---|---:|---|
| `startYear` | variable | December start year, including year zero |
| `epochYear` | 2025 | Start of Capricorn 2026 |
| `epochDay` | 20443 | Days from 01.01.1970 to 21.12.2025 |
| `commonDays` | 365 | Common year in days |
| `months` | 13 | Months per cycle |
| `shortMonth` | 27 | Days per short month |
| `tailDays` | 10 | Closing days |

`floor` rounds down: `floor(-0.2) = -1`. Intervals include the start and exclude the end.

## Solar counter

### Coefficients

Time is in millennia from astronomical year zero. Coefficients fit winter solstices; they are not physical constants.

| Name | Value | Meaning |
|---|---:|---|
| `yearsPerMillennium` | 1000 | Years per millennium |
| `milliDaysPerDay` | 1000 | Thousandths per day |
| `initialPhaseMilliDays` | 790 | Initial phase in thousandths |
| `linearWholeDays` | 243 | Whole extra days per millennium |
| `linearFractionMilliDays` | 60 | Remaining thousandths per millennium |
| `quadraticDriftMilliDays` | 47 | Quadratic correction in thousandths |
| `cubicDriftMilliDays` | 8 | Cubic correction in thousandths |

### Formula in days

```text
millennia = startYear / yearsPerMillennium
initialPhaseDays = initialPhaseMilliDays / milliDaysPerDay
linearDaysPerMillennium = linearWholeDays + linearFractionMilliDays / milliDaysPerDay
quadraticDaysPerMillenniumSquared = quadraticDriftMilliDays / milliDaysPerDay
cubicDaysPerMillenniumCubed = cubicDriftMilliDays / milliDaysPerDay

linearDays = linearDaysPerMillennium * millennia
quadraticDays = quadraticDaysPerMillenniumSquared * millennia²
cubicDays = cubicDaysPerMillenniumCubed * millennia³

solarDays = initialPhaseDays + linearDays - quadraticDays - cubicDays
accumulatedLeapDays = floor(solarDays)
phaseDays = solarDays - accumulatedLeapDays
```

`solarDays` corrects a 365-day base. `phaseDays` lies in [0, 1); it is not the Moon phase or an observed instant.

### Integer units in TypeScript

Scale thousandths of a day by the cube of years per millennium to avoid early rounding. Lower powers retain the remaining factors.

```text
yearsPerMillenniumSquared = yearsPerMillennium * yearsPerMillennium
unitsPerMilliDay = yearsPerMillenniumSquared * yearsPerMillennium
unitsPerDay = milliDaysPerDay * unitsPerMilliDay

linearMilliDays = linearWholeDays * milliDaysPerDay + linearFractionMilliDays
initialPhaseUnits = initialPhaseMilliDays * unitsPerMilliDay
linearUnitsPerYear = linearMilliDays * yearsPerMillenniumSquared
quadraticUnitsPerYearSquared = quadraticDriftMilliDays * yearsPerMillennium
cubicUnitsPerYearCubed = cubicDriftMilliDays
```

Derived values: `unitsPerDay = 1 000 000 000 000`, `initialPhaseUnits = 790 000 000 000`, `linearUnitsPerYear = 243 060 000 000`, `quadraticUnitsPerYearSquared = 47 000`, `cubicUnitsPerYearCubed = 8`.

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

`extraMonthDay` is 0 or 1. `boundaryDay` starts the next period. The last day of the month is `boundaryDay - 1`.

## Example: Capricorn 2026

```text
startYear = 2025
millennia = 2.025
solarDays = 492.7273405
currentLeapDays = 492
nextLeapDays = 492
leapDay = 0
initialParts = floor(0.7273405 * 22) = 16
```

| Month | Long months so far | Days | Next period starts |
|---:|---:|---:|---|
| 1 | 0 | 27 | 17.01.2026 |
| 2 | 1 | 28 | 14.02.2026 |
| 3 | 1 | 27 | 13.03.2026 |
| 4 | 2 | 28 | 10.04.2026 |
| 5 | 2 | 27 | 07.05.2026 |
| 6 | 2 | 27 | 03.06.2026 |
| 7 | 2 | 27 | 30.06.2026 |
| 8 | 3 | 28 | 28.07.2026 |
| 9 | 3 | 27 | 24.08.2026 |
| 10 | 3 | 27 | 20.09.2026 |
| 11 | 4 | 28 | 18.10.2026 |
| 12 | 4 | 27 | 14.11.2026 |
| 13 | 4 | 27 | 11.12.2026 |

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

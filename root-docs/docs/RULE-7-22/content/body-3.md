>>>>> lang=en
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

>>>>> lang=ru
solarDays = initialPhaseDays + linearDays - quadraticDays - cubicDays
accumulatedLeapDays = floor(solarDays)
phaseDays = solarDays - accumulatedLeapDays
```

`solarDays` — накопленная поправка к равномерному ходу по 365 дней в год. `phaseDays` — остаток от 0 включительно до 1 исключительно. Это модельная фаза, не измеренное время солнцестояния и не фаза Луны.

### Та же формула в целых единицах TypeScript

Чтобы не округлять дробные коэффициенты перед `floor`, в коде год остаётся целым. Общий знаменатель учитывает тысячные доли суток и три деления на число лет в тысячелетии для кубического члена. Для младших степеней недостающие множители входят в коэффициенты.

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

Для сверки: `unitsPerDay = 1 000 000 000 000`, `initialPhaseUnits = 790 000 000 000`, `linearUnitsPerYear = 243 060 000 000`, `quadraticUnitsPerYearSquared = 47 000`, `cubicUnitsPerYearCubed = 8`. Эти значения **получены** из именованных величин, а не подобраны ещё раз.

>>>>> lang=he
solarDays = initialPhaseDays + linearDays - quadraticDays - cubicDays
accumulatedLeapDays = floor(solarDays)
phaseDays = solarDays - accumulatedLeapDays
```

`solarDays` מתקן בסיס של 365 ימים. `phaseDays` בין אפס לאחד, ללא אחד. זה אינו מופע הירח או זמן שנמדד.

### יחידות שלמות ב־TypeScript

כדי למנוע עיגול מוקדם מכפילים אלפיות יום בחזקה שלישית של מספר השנים באלף. בחזקות נמוכות הגורמים הנותרים נכללים במקדם.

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

ערכים מחושבים: `unitsPerDay = 1 000 000 000 000`, `initialPhaseUnits = 790 000 000 000`, `linearUnitsPerYear = 243 060 000 000`, `quadraticUnitsPerYearSquared = 47 000`, `cubicUnitsPerYearCubed = 8`.


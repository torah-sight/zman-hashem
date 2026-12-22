# לוח הרחמים: כלל 7/22

מונה שמש אחד קובע את תחילת השנה ואת סדר החודשים הארוכים. הימים השלמים קובעים את מניין ימי העיבור והשארית מאתחלת את מונה הירח. אין צורך בטבלת שנים.

מבוסס על AstroPort. הכלל מחשב תאריכים. [שם השנה](ZODIAC.he.md) נקבע לפי הירח בעת היפוך דצמבר.

## הכלל במילים

1. שלושה עשר חודשי רחמים בני 27 או 28 יום ואחריהם עשרה ימים של הספירות.
2. אם החלק השלם של מונה השמש גדל באחד, השנה בת 366 ימים במקום 365.
3. מכפילים את השבר ב־22 ומעגלים מטה. השארית ההתחלתית בין 0 ל־21.
4. בחודש הראשון 27 ימים בשנה רגילה ו־28 בשנה מעוברת.
5. לגבולות 2–12 מוסיפים לשארית ההתחלתית 7 חלקים לכל חודש שחלף, כולל הראשון. כל 22 חלקים מוסיפים יום. תוספת יום לעומת הגבול הקודם מאריכה את החודש.
6. חודש 13 מסתיים עשרה ימים לפני השנה הבאה. ימים אלו אינם חלק מחודש.

הגבול הראשון והאחרון נקבעים בנפרד מכלל הצבירה.

## נקודת המוצא

| שם | ערך | משמעות |
|---|---:|---|
| `startYear` | משתנה | שנת התחלה בדצמבר, כולל שנת אפס |
| `epochYear` | 2025 | תחילת שנת גדי 2026 |
| `epochDay` | 20443 | ימים מ־01.01.1970 עד 21.12.2025 |
| `commonDays` | 365 | אורך שנה רגילה |
| `months` | 13 | חודשים בשנה |
| `shortMonth` | 27 | ימים בחודש קצר |
| `tailDays` | 10 | ימי סיום |

`floor` מעגל מטה: `floor(-0.2) = -1`. ההתחלה כלולה והסוף אינו כלול.

## מונה השמש

### המקדמים

הזמן נמדד באלפי שנים משנת אפס אסטרונומית. המקדמים הותאמו להיפוכי החורף ואינם קבועים פיזיקליים.

| שם | ערך | משמעות |
|---|---:|---|
| `yearsPerMillennium` | 1000 | שנים באלף |
| `milliDaysPerDay` | 1000 | אלפיות ביממה |
| `initialPhaseMilliDays` | 790 | שלב התחלתי באלפיות יום |
| `linearWholeDays` | 243 | תוספת ליניארית בימים שלמים לאלף |
| `linearFractionMilliDays` | 60 | יתרת התוספת באלפיות יום |
| `quadraticDriftMilliDays` | 47 | תיקון ריבועי באלפיות יום |
| `cubicDriftMilliDays` | 8 | תיקון מעוקב באלפיות יום |

### נוסחה בימים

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

`extraMonthDay` הוא 0 או 1. `boundaryDay` מתחיל את התקופה הבאה. היום האחרון בחודש הוא `boundaryDay - 1`.

## דוגמה: גדי 2026

```text
startYear = 2025
millennia = 2.025
solarDays = 492.7273405
currentLeapDays = 492
nextLeapDays = 492
leapDay = 0
initialParts = floor(0.7273405 * 22) = 16
```

| חודש | ארוכים מתחילת השנה | ימים | תחילת התקופה הבאה |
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

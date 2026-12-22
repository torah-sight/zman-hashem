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

כל שורה היא שלב במעלות במודל הסיווג ולא נתון מסלולי. העמודות לפי חזקות עולות. מקף מציין איבר חסר.

| שלב | התחלה | ליניארי | ריבועי | מעוקב | רביעי | חמישי |
|---|---:|---:|---:|---:|---:|---:|
| `meanLongitude` | 253.058 | 662922.69 | −18.328 | −14.745 | 1 | 2 |
| `moonAnomaly` | 95 | 459471.5 | 7 | −15 | — | — |
| `latitudeArgument` | 200 | 759608 | — | — | — | — |

מערכי `ARITHMETIC_ANGLES` מתחילים באיבר הקבוע. בשיטת הורנר מתחילים בחזקה הגבוהה, מכפילים ב־`normalizedYear` ומוסיפים את המקדם הבא.

```text
yearSquared = normalizedYear * normalizedYear
yearCubed = yearSquared * normalizedYear
yearFourth = yearCubed * normalizedYear
yearFifth = yearFourth * normalizedYear

meanLongitude = 253.058 + 662922.69 * normalizedYear
              - 18.328 * yearSquared - 14.745 * yearCubed
              + yearFourth + 2 * yearFifth

moonAnomaly = 95 + 459471.5 * normalizedYear
            + 7 * yearSquared - 15 * yearCubed

latitudeArgument = 200 + 759608 * normalizedYear
```

## 3. גל מחזורי במקום סינוס

מסירים סיבובים שלמים ומקבלים זווית בין ‎−180° ל־180° ללא הקצה העליון. מחלקים בחצי סיבוב לקבלת `phase` בין ‎−1 ל־1.

```text
peakPhase = 0.5
peakHeight = peakPhase * (1 - peakPhase)
smoothingWeight = 0.21

turns = floor((degrees + halfTurnDegrees) / fullTurnDegrees)
centeredDegrees = degrees - turns * fullTurnDegrees
phase = centeredDegrees / halfTurnDegrees
parabola = phase * (1 - abs(phase)) / peakHeight
correction = smoothingWeight * (abs(parabola) - 1)
wave(degrees) = parabola * (1 + correction)
```

בשיא `peakPhase = 0.5` הגובה הוא 0.25, לכן מנרמלים בכפל ב־4. המשקל 0.21 כויל עם הזוויות. 0.79 משלים אותו לאחד ואינו קשור למונה השמש.

```text
wave(degrees) = parabola * (0.79 + 0.21 * abs(parabola))
```

בזוויות 0°, 90°, 180°, 270° ערכי הגל הם בהתאמה 0, 1, 0, ‎−1. המחזור הוא 360°.

## 4. חמישה תיקונים ובחירת המזל

המשקלים ב־`ARITHMETIC_WEIGHTS` הם משרעות במעלות. זוויות כפולות נותנות הרמוניה שנייה. אורך השמש בהיפוך הוא 270°, ולכן אין צורך בפולינום נפרד למרחק הזוויתי.

```text
doubleLongitude = 2 * meanLongitude
evectionAngle = moonAnomaly - doubleLongitude

centerCorrection    =  6.273 * wave(moonAnomaly)
evectionCorrection  =  1.32  * wave(evectionAngle)
variationCorrection = -0.72  * wave(doubleLongitude)
anomalyCorrection   =  0.198 * wave(2 * moonAnomaly)
latitudeCorrection  = -0.12  * wave(2 * latitudeArgument)

score = meanLongitude + centerCorrection + evectionCorrection
      + variationCorrection + anomalyCorrection + latitudeCorrection

fullTurns = floor(score / fullTurnDegrees)
sectorPosition = score - fullTurns * fullTurnDegrees
zodiacIndex = floor(sectorPosition / sectorDegrees)
```

אינדקסים 0–11: טלה, שור, תאומים, סרטן, אריה, בתולה, מאזניים, עקרב, קשת, גדי, דלי, דגים. הגבול התחתון כלול. אין לעגל ערכי ביניים או לעגל שנים שליליות לאפס.

## 5. דוגמה: גדי 2026

```text
startYear = 2025
normalizedYear = (2025 - 1240) / 5000 = 0.157
meanLongitude ≈ 104331.412300
moonAnomaly ≈ 72232.139995
latitudeArgument = 119458.456
sectorPosition ≈ 287.441491
zodiacIndex = 9
moonSign = Capricorn
```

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

>>>>> lang=en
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

>>>>> lang=ru
`floor` означает округление вниз, в том числе до начала нашей эры: `floor(-0.2) = -1`. Все интервалы включают первую дату и не включают следующую границу.

## Солнечный счётчик

### Откуда берутся числа

Аргумент полинома в удобной для чтения форме — число тысячелетий от начала года 0. Коэффициенты подобраны по датам зимних солнцестояний. Это приближение, а не фундаментальные астрономические постоянные. Разбиение на единицы ниже не заменяет подбора коэффициентов.

| Имя | Значение | Единица и смысл |
|---|---:|---|
| `yearsPerMillennium` | 1000 | Лет в тысячелетии. |
| `milliDaysPerDay` | 1000 | Тысячных долей суток в одних сутках. |
| `initialPhaseMilliDays` | 790 | Фаза счётчика при годе 0 в тысячных суток. |
| `linearWholeDays` | 243 | Целая часть линейной прибавки в сутках за тысячелетие сверх базовых 365 суток в год. |
| `linearFractionMilliDays` | 60 | Дробная часть той же прибавки в тысячных суток за тысячелетие. |
| `quadraticDriftMilliDays` | 47 | Коэффициент вычитаемой поправки в тысячных суток на квадрат тысячелетия. |
| `cubicDriftMilliDays` | 8 | Коэффициент вычитаемой поправки в тысячных суток на куб тысячелетия. |

### Формула в сутках

```text
millennia = startYear / yearsPerMillennium
initialPhaseDays = initialPhaseMilliDays / milliDaysPerDay
linearDaysPerMillennium = linearWholeDays + linearFractionMilliDays / milliDaysPerDay
quadraticDaysPerMillenniumSquared = quadraticDriftMilliDays / milliDaysPerDay
cubicDaysPerMillenniumCubed = cubicDriftMilliDays / milliDaysPerDay

linearDays = linearDaysPerMillennium * millennia
quadraticDays = quadraticDaysPerMillenniumSquared * millennia²
cubicDays = cubicDaysPerMillenniumCubed * millennia³

>>>>> lang=he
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


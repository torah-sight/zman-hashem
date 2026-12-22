# Календарь Милосердного: правило 7/22

Один солнечный счётчик определяет и начало года, и расположение длинных месяцев. Его целая часть задаёт накопленные дополнительные сутки, а дробная — начальное положение лунного счётчика. Таблица конструкций не нужна.

Модель сайта основана на исследовании AstroPort. Она задаёт **даты**, но не вычисляет зодиакальное имя года. Имя по-прежнему определяется положением Луны в момент зимнего солнцестояния. Знак сайта вычисляется [арифметической формулой](ZODIAC.ru.md).

## Правило словами

1. Год включает 13 месяцев по 27 или 28 суток и ровно 10 заключительных дней. В оформлении календаря месяцы соответствуют 13 атрибутам Милосердия, заключительные дни — 10 сфирот.
2. Если к следующему году целая часть солнечного счётчика увеличивается на единицу, год високосный. В обычном году 365 дней, в високосном — 366.
3. Разделите дробную часть солнечного счётчика на шкале из 22 частей суток: умножьте её на 22 и отбросьте дробь. Получится начальный остаток от 0 до 21.
4. Первый месяц длится 27 дней в обычном году и 28 в високосном.
5. Для каждой границы со второй по двенадцатую прибавьте к **начальному** остатку по 7 частей за каждый прошедший месяц, включая первый. Каждые полные 22 части дают одни дополнительные сутки от начала года. Если число дополнительных суток выросло относительно предыдущей границы, месяц длинный.
6. Тринадцатый месяц заканчивается за 10 суток до начала следующего года. Эти 10 дней не входят ни в один месяц.

Важно: первая и последняя границы заданы отдельно. Нельзя просто прибавлять 7 и считать каждый перенос длинным месяцем без учёта этих двух условий.

## От какой даты считать

| Имя | Значение | Смысл |
|---|---:|---|
| `startYear` | переменная | Гражданский год декабрьского начала. Есть год 0; до него идёт −1. На странице выбирают год окончания, то есть `startYear + 1`. |
| `epochYear` | 2025 | Год начала опорного Козерога 2026. |
| `epochDay` | 20443 | Число суток от 01.01.1970 до 21.12.2025. Это метка дня, не время события. |
| `commonDays` | 365 | Продолжительность обычного года в сутках. |
| `months` | 13 | Число месяцев без хвоста. |
| `shortMonth` | 27 | Минимальная длина месяца в сутках. |
| `tailDays` | 10 | Постоянная длина хвоста в сутках. |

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

`extraMonthDay` равен 0 или 1. `boundaryDay` — первый день следующего месяца, а после 13-го — первый день хвоста. Последний день самого месяца равен `boundaryDay - 1`.

## Пример: Козерог 2026

```text
startYear = 2025
millennia = 2.025
solarDays = 492.7273405
currentLeapDays = 492
nextLeapDays = 492
leapDay = 0
initialParts = floor(0.7273405 * 22) = 16
```

| Месяц | Длинных с начала года | Дней | Первый день следующего периода |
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

Год начался 21.12.2025. Например, на четвёртой границе `16 + 7 * 4 = 44` части дают ровно двое добавочных суток. На третьей было одно, поэтому четвёртый месяц длинный. Хвост длится с 11 по 20 декабря включительно. Следующий год начинается 21.12.2026. Все даты совпадают с эталоном без отдельного исключения для Козерога.

## Проверка на 10 000 полных лет

Эталон AstroPort — от солнцестояния −3760 года до солнцестояния 6240 года. События переведены в солнечные сутки опорного меридиана 35,2354° в. д. Ошибка — календарная дата минус эталонная. Каждую дату сравниваем отдельно: допуск начала года и допуск месяца не складываются.

| Что сравнивается | На сутки меньше | Точно | На сутки больше | Вне допуска |
|---|---:|---:|---:|---:|
| Начало года, включая замыкающее | 47 | 9937 | 17 | 0 |
| Граница месяца | 10 518 | 110 998 | 8484 | 0 |
| Длина месяца | 17 000 | 95 206 | 17 794 | 0 |
| Длина года | 64 | 9872 | 64 | 0 |
| Длина хвоста | 1514 | 7766 | 720 | 0 |

Получилось 13 различных наборов длинных месяцев. В 1229 годах совпали все границы, включая начало следующего года. Это результаты на указанной выборке, а не гарантия для других эпох.

Для повторения из корня AstroPort нужны две локальные выгрузки `dev/calendar/collectBoundaries.php`: `dump_data/calendar/boundaries-1-7000.csv` (−3760…3239) и `dump_data/calendar/boundaries-7000-10001.csv` (3239…6240). Солнцестояние 3239 года должно совпасть в обеих частях.

```sh
node calendar13/test/tools/checkMillennia.ts
```

Строка `7/22` содержит результат этой модели. `cubic` использует тот же солнечный счётчик, но два фиксированных шаблона месяцев. `original` — прежнее правило 26/107. Поле `failedYears` считает годы с нарушением допуска, а не все годы с ненулевым отклонением.

Текст: © 2026 Zman HaShem contributors · [CC BY 4.0](../LICENSE.ru.md).

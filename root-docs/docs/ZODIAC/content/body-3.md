>>>>> lang=en
Remove full turns to center `degrees` in [−180°, 180°). Divide by a half turn to obtain `phase` in [−1, 1).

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

The peak at `peakPhase = 0.5` has height 0.25, so normalization multiplies by 4. Smoothing 0.21 was fitted jointly with the angles. Here 0.79 is its complement, unrelated to the solar counter.

```text
wave(degrees) = parabola * (0.79 + 0.21 * abs(parabola))
```

At 0°, 90°, 180° and 270° the wave equals 0, 1, 0 and −1 respectively. Period: 360°.

## 4. Five corrections and sign selection

The weights in `ARITHMETIC_WEIGHTS` are amplitudes in degrees. Doubled arguments give second harmonics. Solar longitude at the solstice is 270°, so no separate elongation polynomial is needed.

```text
doubleLongitude = 2 * meanLongitude
evectionAngle = moonAnomaly - doubleLongitude

>>>>> lang=ru
Для любого угла `degrees` сначала отбрасываем полные обороты, чтобы получить угол от −180° включительно до 180° исключительно. Затем делим его на половину оборота. Полученная `phase` лежит от −1 до 1, не включая 1.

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

`peakPhase` — середина положительной полуволны. Её высота до нормировки `peakHeight = 0.25`, поэтому деление на неё равносильно умножению на 4. Вес сглаживания `0.21` подобран вместе с углами и амплитудами. В сокращённой записи `0.79 = 1 - smoothingWeight`; это не ссылка на фазу солнечного счётчика календарных дат.

```text
wave(degrees) = parabola * (0.79 + 0.21 * abs(parabola))
```

Контрольные значения: `wave(0) = 0`, `wave(90) = 1`, `wave(180) = 0`, `wave(270) = -1`. Волна повторяется через 360°.

## 4. Пять поправок и выбор знака

Числа перед `wave` — амплитуды в градусах из `ARITHMETIC_WEIGHTS`. Удвоения аргумента задают вторую гармонику. В момент зимнего солнцестояния долгота Солнца равна 270°. Это позволило при подборе выразить две поправки через удвоенную среднюю долготу без отдельного полинома элонгации.

```text
doubleLongitude = 2 * meanLongitude
evectionAngle = moonAnomaly - doubleLongitude

>>>>> lang=he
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


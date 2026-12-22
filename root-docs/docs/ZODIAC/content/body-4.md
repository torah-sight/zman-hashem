>>>>> lang=en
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

Indices 0–11: Aries, Taurus, Gemini, Cancer, Leo, Virgo, Libra, Scorpio, Sagittarius, Capricorn, Aquarius, Pisces. Include the left endpoint. Never round intermediate values or truncate negative years toward zero.

## 5. Example: Capricorn 2026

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

>>>>> lang=ru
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

Индексы от 0 до 11: Овен, Телец, Близнецы, Рак, Лев, Дева, Весы, Скорпион, Стрелец, Козерог, Водолей, Рыбы. Границы секторов включаются слева: 270° — Козерог, 300° — уже Водолей. Не округляйте промежуточные значения и не заменяйте `floor` отбрасыванием дроби для отрицательных лет.

## 5. Пример: Козерог 2026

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

>>>>> lang=he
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


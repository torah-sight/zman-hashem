# Year name without trigonometry

The name uses the Moon sign at the December solstice, not the rounded [calendar date](RULE-7-22.md). For Capricorn 2026 use `startYear = 2025`.

All 10,000 names for −3760…6239 match AstroPort. No table or previous year is needed. Fitting and checking used the same sample; this is not a prediction beyond it.

Site implementation: [zodiacIndex.ts](../libraries/typescript/src/zodiacIndex.ts). Comparison tool: AstroPort.

## 1. Year and units

Astronomical numbering includes year zero. `floor` rounds down, `abs` gives magnitude. Angles are in degrees.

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

Keep `halfSpanYears = 5000` and `centerYear = 1240` fixed unless refitting all coefficients.

## 2. Three angles

Each row is a fitted classifier phase in degrees, not an orbital element. Columns follow increasing powers. A dash means no term.

| Phase | Initial | Linear | Quadratic | Cubic | Fourth | Fifth |
|---|---:|---:|---:|---:|---:|---:|
| `meanLongitude` | 253.058 | 662922.69 | −18.328 | −14.745 | 1 | 2 |
| `moonAnomaly` | 95 | 459471.5 | 7 | −15 | — | — |
| `latitudeArgument` | 200 | 759608 | — | — | — | — |

The `ARITHMETIC_ANGLES` arrays start with the constant. For Horner evaluation read from the right, multiply the accumulator by `normalizedYear` and add the next coefficient.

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

## 3. A periodic wave instead of sine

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

The reference is 287.295354°. Only the sign matches exactly. Do not use `sectorPosition` as an ephemeris or for event timing.

## 6. Validation and trade-offs

| Model | Phase coefficients | Weights | Smoothing | Errors | Minimum margin |
|---|---:|---:|---:|---:|---:|
| 12 trigonometric terms | 25 | 12 | — | 0 | 0.012677614° |
| 5 sines | 14 | 5 | — | 0 | 0.000711404° |
| 5 arithmetic waves | 12 | 5 | 1 | 0 | 0.000367786° |

18 parameters: 12 + 5 + 1, excluding normalization and geometry. This is not a proof of minimality.

The smallest sector margin is 1.32 arcseconds in year −43. It is not astronomical accuracy. Use double precision, refit weights if changing the wave, and recheck all years.

From Gemini, 5805 steps of +4 and 4194 of +5 modulo 12 fit in 1250 bytes plus the first sign. Decoding is checked but the formula needs no table.

### Reproduce in the separate AstroPort repository

Use PHP with engine dependencies, full blended splines and Node.js with TypeScript support. Skip the export if the CSV exists.

```sh
(set -C; php dev/calendar/collectBoundaries.php -3760 6239 --zodiac > dump_data/calendar/zodiac-10000.csv)
node calendar13/test/tools/checkZodiac.ts
```

CSV: `year,moon_deg,moon_sign`. The tool checks year order, longitude sector and all three models. It stops at the first mismatch. Supply 10,000 rows without a closing year.

© 2026 Zman HaShem contributors · [CC BY 4.0](../LICENSE.md).

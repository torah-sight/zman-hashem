>>>>> lang=en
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

>>>>> lang=ru
Это фазы классификатора, а не точные орбитальные элементы. Веса подобраны совместно. В таблице строка обозначает фазу, столбец — степень нормализованного года. Число в ячейке — коэффициент в градусах. Прочерк означает отсутствие члена.

| Фаза | Начальный угол | Линейный | Квадратичный | Кубический | Четвёртый | Пятый |
|---|---:|---:|---:|---:|---:|---:|
| `meanLongitude` — средняя долгота | 253.058 | 662922.69 | −18.328 | −14.745 | 1 | 2 |
| `moonAnomaly` — аномалия Луны | 95 | 459471.5 | 7 | −15 | — | — |
| `latitudeArgument` — широтная фаза | 200 | 759608 | — | — | — | — |

В TypeScript это массивы `ARITHMETIC_ANGLES` от свободного члена к старшему. Крупные коэффициенты углов — результаты калибровки, а не скрытые преобразования единиц. Полином удобно считать по схеме Горнера: начиная со старшего коэффициента, умножать промежуточный результат на `normalizedYear` и прибавлять следующий коэффициент справа налево.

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

## 3. Одна периодическая волна вместо синуса

>>>>> lang=he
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


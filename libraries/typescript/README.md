# @torah-sight/zman-hashem

Standalone TypeScript package. No React, DOM, network or ephemeris dependency. Use `workspace:*` in the monorepo. Node.js 24 runs the sources directly.

```ts
import {calendar, currentYear, fromGregorian, toGregorian, RULE} from '@torah-sight/zman-hashem';

const year = calendar(2026);
const active = calendar(currentYear(new Date()));
const firstDay = new Date(year.start * RULE.dayMs);
const converted = fromGregorian(2026, 12, 6);
const civil = toGregorian(2026, 13, 23);
const lastSefirah = toGregorian(2026, null, 10);
```

`fromGregorian(year, month, day)` and `toGregorian(endYear, month, day)` use one-based numbers. A null calendar month denotes the ten closing days. Invalid dates throw `RangeError`.

`calendar(endYear)` takes the **ending year**, −3759…6240. Unlike the old AstroPort API it does not take the starting year. Fractions and out-of-range values throw `RangeError`. Year zero exists.

`start`, `tailStart`, `next` count days since 1970-01-01. `months` has 13 entries `{month, start, length}`, numbered from 1. The ten days of the Sefirot span `[tailStart, next)`. `sign` runs from Aries (0) to Pisces (11); Capricorn 2026 is 9. `currentYear(date)` uses UTC and clamps to the supported interval.

[Dates and 7/22](../../docs/RULE-7-22.md) · [Zodiac](../../docs/ZODIAC.md)

## Verification

At the project root run `pnpm --dir libraries/typescript test` or `pnpm --dir libraries/typescript run test:coverage`. The fixture is not used at runtime.

`tests/reference.txt` comes from AstroPort `collectBoundaries.php`, DE441, 35.2354° E. Columns: ending year, first day, long-month bitmask (low bit first), sign index from lunar longitude. The final row has only the next year and day.

Check all 10,000 signs exactly, 130,000 boundaries within one day, lengths, continuity and the exact Capricorn 2026 cycle. No guarantee beyond the sample.

## Licensing

[Software](LICENSE): MIT or Apache-2.0. Protected calendar descriptions and dataset rights: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Independent implementations are free. [Details](../../LICENSE.md).

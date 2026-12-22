/** Winter solstice polynomial in thousandths of a day. */
const FIT = {
    yearsPerMillennium: 1000,
    milliDaysPerDay: 1000,
    initialPhaseMilliDays: 790,
    linearWholeDays: 243,
    linearFractionMilliDays: 60,
    quadraticDriftMilliDays: 47,
    cubicDriftMilliDays: 8,
} as const;

const unitsPerMilliDay = FIT.yearsPerMillennium ** 3;
const unitsPerDay = FIT.milliDaysPerDay * unitsPerMilliDay;
const initialPhase = FIT.initialPhaseMilliDays * unitsPerMilliDay;
const linearMilliDays = FIT.linearWholeDays * FIT.milliDaysPerDay + FIT.linearFractionMilliDays;
const linearRate = linearMilliDays * FIT.yearsPerMillennium ** 2;
const quadraticRate = FIT.quadraticDriftMilliDays * FIT.yearsPerMillennium;

/**
 * Whole days set the leap count; the remainder sets month timing.
 *
 * @param startYear - year in which the cycle begins in December
 */
export function solar(startYear: number) {
    const linear = linearRate * startYear;
    const quadratic = quadraticRate * startYear ** 2;
    const cubic = FIT.cubicDriftMilliDays * startYear ** 3;
    const total = initialPhase + linear - quadratic - cubic;
    const leapDays = Math.floor(total / unitsPerDay);
    const remainder = total - leapDays * unitsPerDay;

    return {leapDays, remainder, unitsPerDay};
}

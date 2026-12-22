import {RULE} from './RULE.ts';
import {solar} from './solar.ts';
import {zodiacIndex} from './zodiacIndex.ts';

const epochLeapDays = solar(RULE.epoch).leapDays;
const commonLongCount = RULE.commonDays - RULE.tailDays - RULE.months * RULE.shortDays;

/**
 * Counts extra days through the end of the given month.
 *
 * @param month - month number from 1 to 13
 * @param leapDay - extra day in a leap year, otherwise zero
 * @param initialParts - initial phase in twenty-seconds of a day
 */
function extraDays(month: number, leapDay: number, initialParts: number): number {
    if (month === 1) return leapDay;
    if (month === RULE.months) return commonLongCount + leapDay;

    const accumulatedParts = initialParts + RULE.partsPerMonth * month;

    return Math.floor(accumulatedParts / RULE.partsPerDay);
}

/**
 * Calculates dates from a fixed epoch to avoid cumulative drift.
 *
 * @param endYear - civil year in which the cycle ends
 */
export function calendar(endYear: number) {
    const startYear = endYear - 1;

    if (!Number.isInteger(endYear) || startYear < RULE.firstStart || startYear >= RULE.firstStart + RULE.years) {
        throw new RangeError(String(endYear));
    }

    const {leapDays, remainder, unitsPerDay} = solar(startYear);
    const leapDay = solar(endYear).leapDays - leapDays;
    const initialParts = Math.floor(remainder * RULE.partsPerDay / unitsPerDay);
    const elapsedYears = startYear - RULE.epoch;
    const start = RULE.epochDay + elapsedYears * RULE.commonDays + leapDays - epochLeapDays;
    const next = start + RULE.commonDays + leapDay;
    const months = [];
    let cursor = start;

    for (let month = 1; month <= RULE.months; month++) {
        const boundary = start + month * RULE.shortDays + extraDays(month, leapDay, initialParts);

        months.push({month, start: cursor, length: boundary - cursor});
        cursor = boundary;
    }

    return {endYear, start, next, months, tailStart: cursor, sign: zodiacIndex(startYear)};
}

import {calendar} from './calendar.ts';
import {currentYear} from './currentYear.ts';
import {RULE} from './RULE.ts';

/**
 * Convert a Gregorian date to a month or a closing day. Year zero is valid.
 *
 * @param year - astronomical Gregorian year
 * @param month - Gregorian month from 1 to 12
 * @param day - day of month starting at 1
 */
export function fromGregorian(year: number, month: number, day: number) {
    const date = new Date(0);
    date.setUTCFullYear(year, month - 1, day);

    if (date.getUTCFullYear() !== year || date.getUTCMonth() + 1 !== month || date.getUTCDate() !== day) {
        throw new RangeError('Invalid Gregorian date');
    }

    const absoluteDay = date.getTime() / RULE.dayMs;
    const cycle = calendar(currentYear(date));

    if (absoluteDay < cycle.start || absoluteDay >= cycle.next) {
        throw new RangeError('Outside calendar range');
    }

    const period = cycle.months.find(item => absoluteDay < item.start + item.length);
    const start = period?.start ?? cycle.tailStart;

    return {
        endYear: cycle.endYear,
        sign: cycle.sign,
        month: period?.month ?? null,
        day: absoluteDay - start + 1,
        length: period?.length ?? RULE.tailDays,
        absoluteDay,
    };
}

/**
 * Convert a calendar day to a proleptic Gregorian date in UTC.
 *
 * @param endYear - year in which the cycle ends
 * @param month - month 1 to 13 or null for the ten closing days
 * @param day - one-based day within the period
 */
export function toGregorian(endYear: number, month: number | null, day: number) {
    const cycle = calendar(endYear);
    const period = month === null ? {start: cycle.tailStart, length: RULE.tailDays} : cycle.months[month - 1];

    if (!period || !Number.isInteger(day) || day < 1 || day > period.length) {
        throw new RangeError('Invalid calendar date');
    }

    const absoluteDay = period.start + day - 1;
    const date = new Date(absoluteDay * RULE.dayMs);

    return {year: date.getUTCFullYear(), month: date.getUTCMonth() + 1, day: date.getUTCDate(), absoluteDay};
}

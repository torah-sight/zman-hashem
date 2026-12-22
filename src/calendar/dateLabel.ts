import {RULE} from '@torah-sight/zman-hashem';

/**
 * Formats a Gregorian date independently of the local time zone.
 *
 * @param day - days since 1970-01-01
 * @param full - whether to include the year
 */
export function dateLabel(day: number, full = true): string {
    const date = new Date(day * RULE.dayMs);
    const dayText = String(date.getUTCDate()).padStart(2, '0');
    const monthText = String(date.getUTCMonth() + 1).padStart(2, '0');
    const short = `${dayText}.${monthText}`;

    return full ? `${short}.${date.getUTCFullYear()}` : short;
}

import {calendar} from './calendar.ts';
import {RULE} from './RULE.ts';

/**
 * Finds the cycle containing the UTC date, excluding the end.
 *
 * @param now - current instant
 */
export function currentYear(now: Date): number {
    const civilYear = now.getUTCFullYear();
    const lastYear = RULE.firstStart + RULE.years;

    if (civilYear <= RULE.firstStart) return RULE.firstStart + 1;
    if (civilYear >= lastYear) return lastYear;

    const today = Math.floor(now.getTime() / RULE.dayMs);

    return today < calendar(civilYear).next ? civilYear : civilYear + 1;
}

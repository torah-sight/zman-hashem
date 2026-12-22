import {RULE, type CalendarYear} from '@torah-sight/zman-hashem';
import {YEAR_PATTERNS} from '@/calendar/YEAR_PATTERNS';

/**
 * Classify the computed months without changing the calendar algorithm.
 *
 * @param cycle - cycle returned by the calendar library
 */
export function yearType(cycle: CalendarYear): number {
    const longMonths: number[] = [];

    for (const month of cycle.months) {
        if (month.length > RULE.shortDays) longMonths.push(month.month);
    }

    const signature = longMonths.join(',');
    const index = YEAR_PATTERNS.findIndex(pattern => pattern.join(',') === signature);

    if (index < 0) throw new RangeError(`Unknown year pattern: ${signature}`);

    return index + 1;
}

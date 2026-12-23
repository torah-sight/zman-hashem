import {keyedComputed} from '@react-carburetor/core';
import {calendar, type CalendarYear} from '@torah-sight/zman-hashem';
import {YEAR_PATTERNS} from '@/calendar/YEAR_PATTERNS';
import {yearType} from '@/calendar/yearType';

/** Calendar data shared by the page views. */
export interface IYearDetails extends CalendarYear {
    /** One-based pattern number. */
    readonly type: number;

    /** One-based month numbers in this pattern. */
    readonly longMonths: readonly number[];
}

/** Share only deterministic data, never locale or page selection. */
export const yearByNumber = keyedComputed((_read, endYear: number): IYearDetails => {
    const cycle = calendar(endYear);
    const type = yearType(cycle);
    const longMonths = YEAR_PATTERNS[type - 1]!;

    return {...cycle, type, longMonths};
});

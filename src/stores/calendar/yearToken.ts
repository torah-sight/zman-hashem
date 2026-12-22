import {RULE, currentYear} from '@torah-sight/zman-hashem';
import {Carburetor, carburetorToken} from '@react-carburetor/core';

/** Selected calendar cycle for the page. */
interface IYearState {
    /** Cycle end year. */
    endYear: number;

    /** Current UTC day after hydration. */
    today: number | null;
}

/**
 * Applies the selected cycle.
 *
 * @param draft - mutable store state
 * @param selection - new cycle and date
 */
function assignCycle(draft: IYearState, selection: IYearState): void {
    draft.endYear = selection.endYear;
    draft.today = selection.today;
}

/**
 * Follow the rollover only when looking at the active cycle.
 *
 * @param draft - current selection
 * @param today - new UTC day
 */
function changeDay(draft: IYearState, today: number): void {
    if (draft.today !== null && draft.endYear === currentYear(new Date(draft.today * RULE.dayMs))) {
        draft.endYear = currentYear(new Date(today * RULE.dayMs));
    }
    draft.today = today;
}

/** Isolated store for one page instance. */
class YearCarburetor extends Carburetor<IYearState> {
    /** Refresh the marker after midnight. */
    public refresh(): void {
        this.update(changeDay, Math.floor(Date.now() / RULE.dayMs));
    }

    /**
     * Updates the selected year and today's marker together.
     *
     * @param endYear - cycle end year
     * @param now - current instant
     */
    public select(endYear: number, now: Date): void {
        const today = Math.floor(now.getTime() / RULE.dayMs);

        this.update(assignCycle, {endYear, today});
    }
}

/** Capricorn is the initial snapshot for HTML and hydration. */
function createYearStore(): YearCarburetor {
    return new YearCarburetor({endYear: RULE.epoch + 1, today: null});
}

/** Store token for the selected year. */
export const yearToken = carburetorToken(createYearStore, 'calendar');

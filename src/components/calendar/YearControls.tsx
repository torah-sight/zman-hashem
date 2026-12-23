import {YearPassport} from '@/components/calendar/YearPassport';
import {DateTools} from '@/components/dates/DateTools';
import {RULE, currentYear} from '@torah-sight/zman-hashem';
import {ScopedAntiHookComponent, bind} from '@react-carburetor/core';
import type {SyntheticEvent} from 'react';
import {downloadYear} from '@/calendar/downloadYear';
import {DICTIONARIES} from '@/i18n/dictionary/DICTIONARIES';
import {yearToken} from '@/stores/calendar/yearToken';
import {localeToken} from '@/stores/locale/localeToken';

/** First selectable civil end year. */
const firstYear = RULE.firstStart + 1;

/** Last selectable civil end year. */
const lastYear = RULE.firstStart + RULE.years;

/** Opens the browser print dialog. */
function printYear(): void {
    window.print();
}

/** Year navigation after hydration. */
export class YearControls extends ScopedAntiHookComponent {
    /** Opens the current cycle. */
    @bind
    protected showToday(): void {
        const now = new Date();

        this.scoped(yearToken).select(currentYear(now), now);
    }

    /**
     * Selects the entered year or an adjacent cycle.
     *
     * @param event - form submission event
     */
    @bind
    protected choose(event: SyntheticEvent<HTMLFormElement>): void {
        event.preventDefault();
        const submitter = (event.nativeEvent as SubmitEvent).submitter;
        const field = event.currentTarget.elements.namedItem('year') as HTMLInputElement;
        const value = submitter instanceof HTMLButtonElement && submitter.value
            ? Number(submitter.value) : field.valueAsNumber;

        if (Number.isInteger(value) && value >= firstYear && value <= lastYear) {
            this.scoped(yearToken).select(value, new Date());
        }
    }

    /** Renders the cycle end year selector. */
    public override render() {
        const {endYear, today} = this.useCarburetor(this.scoped(yearToken));
        const {locale} = this.useCarburetor(this.scoped(localeToken));
        const labels = DICTIONARIES[locale].calendar;
        const activeYear = today === null ? endYear : currentYear(new Date(today * RULE.dayMs));

        return (
            <div className="calendar-tools">
                <form id="choose-cycle" className="year-controls" onSubmit={this.choose} hidden={today === null}>
                    <label htmlFor="cycle-year">{labels.year}</label>
                    <input key={endYear} id="cycle-year" className="year-field" name="year" type="number"
                        min={firstYear} max={lastYear} required defaultValue={endYear} dir="ltr" />
                    <button className="year-action" type="submit">{labels.open}</button>
                    <button className="year-action" type="button" onClick={this.showToday}>
                        {labels.today} – {activeYear}
                    </button>
                </form>
                <DateTools />
                <YearPassport />
                <button className="year-action" type="button" onClick={printYear}>{labels.print}</button>
                <button className="year-action" type="button" onClick={downloadYear}>{labels.png}</button>
            </div>
        );
    }
}

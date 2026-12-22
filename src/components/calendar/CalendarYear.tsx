import {calendar} from '@torah-sight/zman-hashem';
import {ScopedAntiHookComponent} from '@react-carburetor/core';
import type {JSX} from 'react';
import {dateLabel} from '@/calendar/dateLabel';
import {MonthCard} from '@/components/calendar/MonthCard';
import {YearControls} from '@/components/calendar/YearControls';
import {DICTIONARIES} from '@/i18n/dictionary/DICTIONARIES';
import type {IDictionary} from '@/i18n/dictionary/IDictionary';
import {yearToken} from '@/stores/calendar/yearToken';
import {localeToken} from '@/stores/locale/localeToken';

/** Zodiac symbols in order from Aries to Pisces. */
const symbols = '♈♉♊♋♌♍♎♏♐♑♒♓';

/**
 * Builds the month cards and the ten closing days.
 *
 * @param cycle - calculated calendar cycle
 * @param labels - page dictionary
 * @param today - current UTC day
 */
function cards(cycle: ReturnType<typeof calendar>, labels: IDictionary['calendar'], today: number | null) {
    const result: JSX.Element[] = [];
    const closing: JSX.Element[] = [];

    for (const month of cycle.months) {
        result.push(<MonthCard key={month.month} {...month} labels={labels} today={today} />);
    }

    for (let day = cycle.tailStart; day < cycle.next; day++) {
        const index = day - cycle.tailStart;
        const current = day === today ? 'date' : undefined;

        closing.push(
            <li key={day} className="closing-day" aria-current={current}>
                <span>{index + 1}. {labels.sefirot[index]}</span>
                <bdi dir="ltr">{dateLabel(day)}</bdi>
            </li>,
        );
    }

    result.push(
        <article className="closing-card" key="tail" dir="auto">
            <h3 className="closing-title">{labels.ending}</h3>
            <ol className="closing-list">{closing}</ol>
        </article>,
    );

    return result;
}

/** Full calendar year for prerendering and language switching. */
export class CalendarYear extends ScopedAntiHookComponent {
    /** Renders the selected cycle without a server request. */
    public override render() {
        const {endYear, today} = this.useCarburetor(this.scoped(yearToken));
        const {locale} = this.useCarburetor(this.scoped(localeToken));
        const labels = DICTIONARIES[locale].calendar;
        const cycle = calendar(endYear);
        const days = cycle.next - cycle.start;

        return (
            <section className="calendar-year">
                <YearControls />
                <h2 className="cycle-title" aria-live="polite">
                    {symbols[cycle.sign]} {labels.signs[cycle.sign]} · <bdi dir="ltr">{endYear}</bdi>
                </h2>
                <p className="cycle-period">
                    <bdi dir="ltr">{dateLabel(cycle.start)} – {dateLabel(cycle.next - 1)}</bdi> · {days} {labels.days}
                </p>
                <div className="calendar-cards" dir="rtl">{cards(cycle, labels, today)}</div>
            </section>
        );
    }
}

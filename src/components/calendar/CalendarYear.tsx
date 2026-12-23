import {RULE} from '@torah-sight/zman-hashem';
import {ScopedAntiHookComponent} from '@react-carburetor/core';
import type {JSX} from 'react';
import {ATTRIBUTES} from '@/calendar/ATTRIBUTES';
import {dateLabel} from '@/calendar/dateLabel';
import {TodaySummary} from '@/components/dates/TodaySummary';
import {MonthCard} from '@/components/calendar/MonthCard';
import {YearControls} from '@/components/calendar/YearControls';
import {YearNavigation} from '@/components/calendar/YearNavigation';
import {DICTIONARIES} from '@/i18n/dictionary/DICTIONARIES';
import type {IDictionary} from '@/i18n/dictionary/IDictionary';
import {yearByNumber, type IYearDetails} from '@/stores/calendar/yearByNumber';
import {yearToken} from '@/stores/calendar/yearToken';
import {localeToken} from '@/stores/locale/localeToken';

/**
 * Builds the month cards and the ten closing days.
 *
 * @param cycle - calculated calendar cycle
 * @param labels - page dictionary
 * @param today - current UTC day
 */
function cards(cycle: IYearDetails, labels: IDictionary['calendar'], today: number | null) {
    const result: JSX.Element[] = [];
    const closing: JSX.Element[] = [];

    for (const month of cycle.months) {
        const card = <MonthCard key={month.month} {...month} labels={labels} today={today} />;

        if (month.month === RULE.months) {
            result.push(<div key="last" className="final-month">{card}</div>);
        } else {
            result.push(card);
        }
    }

    for (let day = cycle.tailStart; day < cycle.next; day++) {
        const index = day - cycle.tailStart;
        const current = day === today ? 'date' : undefined;

        closing.push(
            <li key={day} className="closing-day" data-day={day} tabIndex={-1} aria-current={current}>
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
        const cycle = this.useComputed(yearByNumber(endYear));
        const days = cycle.next - cycle.start;
        const type = cycle.type;
        const [name, reading] = ATTRIBUTES[type - 1]!;
        const caption = DICTIONARIES[locale].guide.attribute;

        return (
            <section className="calendar-year">
                <div className="year-dock">
                    <YearControls />
                    <YearNavigation />
                </div>
                <TodaySummary>
                    <p className="year-name" lang="he" dir="rtl">{name}</p>
                    <p className="mercy-reading" dir="ltr">{reading}</p>
                    <p className="summary-line">
                        <span>{caption} · {type} · {labels.attributes[type - 1]}</span>
                        <span className="cycle-period">
                            <bdi dir="ltr">{dateLabel(cycle.start)} – {dateLabel(cycle.next - 1)}</bdi>
                            {' · '}{days} {labels.days}
                        </span>
                    </p>
                </TodaySummary>
                <div className="calendar-cards" dir="rtl">{cards(cycle, labels, today)}</div>
            </section>
        );
    }
}

import {ScopedAntiHookComponent} from '@react-carburetor/core';
import {calendar, RULE, type CalendarYear} from '@torah-sight/zman-hashem';
import type {JSX} from 'react';
import {ATTRIBUTES} from '@/calendar/ATTRIBUTES';
import {dateLabel} from '@/calendar/dateLabel';
import {yearType} from '@/calendar/yearType';
import {ZodiacIcon} from '@/components/calendar/ZodiacIcon';
import {InfoDialog} from '@/components/controls/InfoDialog';
import {DICTIONARIES} from '@/i18n/dictionary/DICTIONARIES';
import type {IDictionary} from '@/i18n/dictionary/IDictionary';
import {localeToken} from '@/stores/locale/localeToken';
import {yearToken} from '@/stores/calendar/yearToken';

/**
 * Derive every value from the selected cycle, including its last boundary.
 *
 * @param cycle - calendar year selected on the main page
 * @param dictionary - labels in the current language
 */
function facts(cycle: CalendarYear, dictionary: IDictionary): JSX.Element[] {
    const {passport, guide, calendar: labels} = dictionary;
    const longMonths: number[] = [];

    for (const month of cycle.months) {
        if (month.length > RULE.shortDays) longMonths.push(month.month);
    }

    const duration = cycle.next - cycle.start;
    const rows = [
        [guide.pattern, yearType(cycle)],
        [passport.duration, `${duration} ${labels.days}`],
        [passport.start, dateLabel(cycle.start)],
        [passport.end, dateLabel(cycle.next - 1)],
        [passport.shortCount, cycle.months.length - longMonths.length],
        [passport.longCount, longMonths.length],
        [guide.longMonths, longMonths.join(', ')],
        [passport.firstClosing, dateLabel(cycle.tailStart)],
        [passport.lastClosing, dateLabel(cycle.next - 1)],
        [passport.next, dateLabel(cycle.next)],
    ] as const;
    const result: JSX.Element[] = [];

    for (const [label, value] of rows) {
        result.push(
            <div key={label} className="passport-row">
                <dt>{label}</dt>
                <dd className="passport-value"><bdi dir="auto">{value}</bdi></dd>
            </div>,
        );
    }

    return result;
}

/** A summary tied to the same selected year as the calendar grid. */
export class YearPassport extends ScopedAntiHookComponent {
    /** Present the year name and its measure separately. */
    public override render() {
        const {locale} = this.useCarburetor(this.scoped(localeToken));
        const {endYear} = this.useCarburetor(this.scoped(yearToken));
        const dictionary = DICTIONARIES[locale];
        const {passport, calendar: labels} = dictionary;
        const cycle = calendar(endYear);
        const index = yearType(cycle) - 1;
        const [name, reading] = ATTRIBUTES[index]!;

        return (
            <InfoDialog id="year-passport" title={passport.title}>
                <section className="passport-intro">
                    <h3 className="passport-title">
                        <ZodiacIcon sign={cycle.sign} /> {labels.signs[cycle.sign]} · <bdi dir="ltr">{endYear}</bdi>
                    </h3>
                    <p className="passport-name" lang="he" dir="rtl">{name}</p>
                    <p className="mercy-reading" dir="ltr">{reading}</p>
                    <p>{passport.measure} · {labels.attributes[index]}</p>
                </section>
                <dl>{facts(cycle, dictionary)}</dl>
            </InfoDialog>
        );
    }
}

import {ScopedAntiHookComponent} from '@react-carburetor/core';
import {calendar, RULE} from '@torah-sight/zman-hashem';
import type {JSX} from 'react';
import {YEAR_PATTERNS} from '@/calendar/YEAR_PATTERNS';
import {yearType} from '@/calendar/yearType';
import {ZodiacIcon} from '@/components/calendar/ZodiacIcon';
import {DICTIONARIES} from '@/i18n/dictionary/DICTIONARIES';
import type {IDictionary} from '@/i18n/dictionary/IDictionary';
import {yearToken} from '@/stores/calendar/yearToken';
import {localeToken} from '@/stores/locale/localeToken';

/** Rows that start a new group in the matrix. */
const groupStarts = [6, 10, 11];

/** Show two neighbors on either side unless the range ends. */
const neighborCount = 2;
const windowSize = neighborCount * 2 + 1;
const lastWindowStart = RULE.firstStart + RULE.years - windowSize + 1;

/**
 * Render a header row with explicit column scopes.
 *
 * @param labels - localized column names
 */
function headings(labels: readonly string[]) {
    const cells: JSX.Element[] = [];

    for (const label of labels) cells.push(<th key={label} scope="col">{label}</th>);

    return <thead><tr>{cells}</tr></thead>;
}

/**
 * Keep month numbering left to right even in the Hebrew edition.
 *
 * @param selected - one-based pattern number
 * @param dictionary - localized column names and day unit
 */
function matrix(selected: number, dictionary: IDictionary) {
    const columns = ['№'];
    const rows: JSX.Element[] = [];

    for (let month = 1; month <= RULE.months; month++) columns.push(String(month));

    for (const [index, pattern] of YEAR_PATTERNS.entries()) {
        const type = index + 1;
        const cells: JSX.Element[] = [];
        const active = type === selected ? 'true' : undefined;

        for (let month = 1; month <= RULE.months; month++) {
            const long = pattern.includes(month);
            const label = `${RULE.shortDays + Number(long)} ${dictionary.calendar.days}`;

            cells.push(<td key={month} aria-label={label} title={label}>{long ? '●' : '○'}</td>);
        }

        if (groupStarts.includes(type)) {
            rows.push(<tr key={`gap-${type}`} aria-hidden="true" className="matrix-gap" />);
        }

        rows.push(
            <tr key={type} className="year-pattern-row" aria-current={active}>
                <th scope="row">{type}</th>{cells}
            </tr>,
        );
    }

    return (
        <table className="year-matrix" dir="ltr" aria-label={dictionary.guide.patterns}>
            {headings(columns)}
            <tbody>{rows}</tbody>
        </table>
    );
}

/**
 * Read the sign and length from the same library as the main calendar.
 *
 * @param endYear - selected civil end year
 * @param dictionary - localized labels for this page
 */
function nearbyYears(endYear: number, dictionary: IDictionary) {
    const {guide, dates, calendar: labels} = dictionary;
    const first = Math.max(RULE.firstStart + 1, Math.min(lastWindowStart, endYear - neighborCount));
    const columns = [dates.year, guide.zodiacColumn, guide.typeColumn, guide.attribute, guide.dayColumn];
    const rows: JSX.Element[] = [];

    for (let year = first; year < first + windowSize; year++) {
        const cycle = calendar(year);
        const type = yearType(cycle);
        const active = year === endYear ? 'true' : undefined;

        rows.push(
            <tr key={year} className="year-pattern-row" aria-current={active}>
                <th className="year-cell" scope="row" dir="ltr">{year}</th>
                <td className="year-cell"><ZodiacIcon sign={cycle.sign} /> {labels.signs[cycle.sign]}</td>
                <td className="year-cell">{type}</td>
                <td className="year-cell">{labels.attributes[type - 1]}</td>
                <td className="year-cell">{cycle.next - cycle.start}</td>
            </tr>,
        );
    }

    return (
        <table className="neighbor-table" aria-label={guide.nearby}>
            {headings(columns)}
            <tbody>{rows}</tbody>
        </table>
    );
}

/** The selected year ties the two views together. */
export class YearPatterns extends ScopedAntiHookComponent {
    /** Show the matrix and the five-year window in the guide. */
    public override render() {
        const {locale} = this.useCarburetor(this.scoped(localeToken));
        const {endYear} = this.useCarburetor(this.scoped(yearToken));
        const dictionary = DICTIONARIES[locale];
        const {guide, calendar: labels} = dictionary;
        const selected = yearType(calendar(endYear));

        return (
            <section className="year-patterns">
                <h3 className="guide-heading">{guide.patterns}</h3>
                <p>{guide.legend}</p>
                <p className="matrix-key">○ — 27 {labels.days}　 ● — 28 {labels.days}</p>
                {matrix(selected, dictionary)}
                <p className="matrix-key">{endYear} · {guide.pattern} {selected} · {labels.attributes[selected - 1]}</p>
                <h3 className="guide-heading">{guide.nearby}</h3>
                <p>{guide.mapping}</p>
                {nearbyYears(endYear, dictionary)}
            </section>
        );
    }
}

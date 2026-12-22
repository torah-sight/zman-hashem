import {RULE} from '@torah-sight/zman-hashem';
import {AntiHookComponent} from '@react-carburetor/core';
import type {JSX} from 'react';
import {ATTRIBUTES} from '@/calendar/ATTRIBUTES';
import {dateLabel} from '@/calendar/dateLabel';
import type {IDictionary} from '@/i18n/dictionary/IDictionary';

/** Sunday to Shabbat, rendered right to left. */
const weekdays = ['1', '2', '3', '4', '5', '6', 'ש'];

/** Data for one calendar month. */
interface IMonthProps {
    /** One-based month number. */
    readonly month: number;

    /** First day of the month. */
    readonly start: number;

    /** Number of days. */
    readonly length: number;

    /** Current UTC day. */
    readonly today: number | null;

    /** Localized calendar labels. */
    readonly labels: IDictionary['calendar'];
}

/**
 * Lays out weeks from Sunday on the right to Shabbat on the left.
 *
 * @param props - month boundaries and labels
 */
function dayCells(props: IMonthProps): JSX.Element[] {
    const cells: JSX.Element[] = [];
    const offset = new Date(props.start * RULE.dayMs).getUTCDay();

    for (const weekday of weekdays) {
        const shabbat = weekday === weekdays.at(-1) ? true : undefined;

        cells.push(<span key={weekday} className="week-label" data-shabbat={shabbat}>{weekday}</span>);
    }

    for (let empty = 0; empty < offset; empty++) {
        cells.push(<span key={`blank${empty}`} aria-hidden="true" />);
    }

    for (let index = 0; index < props.length; index++) {
        const day = props.start + index;
        const shabbat = day !== props.today && (offset + index + 1) % weekdays.length === 0 ? true : undefined;
        const current = day === props.today ? 'date' : undefined;

        cells.push(
            <span className="month-day" key={day} data-shabbat={shabbat}
                data-day={day} tabIndex={-1} aria-current={current} title={dateLabel(day)}>
                <small className="civil-label" data-today={current} dir="ltr">{dateLabel(day, false)}</small>
                <strong>{index + 1}</strong>
            </span>,
        );
    }

    return cells;
}

/** A month and its attribute of Mercy. */
export class MonthCard extends AntiHookComponent<IMonthProps> {
    /** Renders the month labels and day grid. */
    public override render() {
        const {month, start, length, labels} = this.props;
        const [hebrew, transcription] = ATTRIBUTES[month - 1]!;
        const end = start + length - 1;

        return (
            <article className="month-card" data-month={month} dir="auto">
                <header className="month-heading">
                    <div>
                        <p className="month-index">{labels.month} {month} · {length} {labels.days}</p>
                        <h3 className="mercy-name" lang="he" dir="rtl">{hebrew}</h3>
                        <p className="mercy-reading" dir="ltr">{transcription}</p>
                        <p className="mercy-meaning" dir="auto">{labels.attributes[month - 1]}</p>
                    </div>
                    <p className="month-period" dir="ltr">{dateLabel(start)} – {dateLabel(end)}</p>
                </header>
                <div className="month-week" dir="rtl">{dayCells(this.props)}</div>
            </article>
        );
    }
}

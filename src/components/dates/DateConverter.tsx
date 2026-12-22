import {ScopedAntiHookComponent, bind} from '@react-carburetor/core';
import {fromGregorian, RULE, toGregorian} from '@torah-sight/zman-hashem';
import type {JSX, MouseEvent, SyntheticEvent} from 'react';
import {dayInfo} from '@/components/dates/dayInfo';
import {DICTIONARIES} from '@/i18n/dictionary/DICTIONARIES';
import type {IDictionary} from '@/i18n/dictionary/IDictionary';
import {converterToken} from '@/stores/calendar/converterToken';
import {localeToken} from '@/stores/locale/localeToken';

/** Days of the Sefirot form a separate period, not a fourteenth month. */
const closing = 'tail';

/**
 * Show only the thirteen months plus the closing period.
 *
 * @param labels - localized labels
 */
function options(labels: IDictionary['dates']): JSX.Element[] {
    const result: JSX.Element[] = [];

    for (let month = 1; month <= RULE.months; month++) {
        result.push(<option key={month} value={month}>{labels.month} {month}</option>);
    }

    result.push(<option key={closing} value={closing}>{labels.tail}</option>);
    return result;
}

/** Calendar navigation after a successful conversion. */
interface IConverterProps {
    /** Reveal the result in the year grid. */
    readonly openDay: (day: number) => void;
}

/** Two independent forms, with explicit conversion direction. */
export class DateConverter extends ScopedAntiHookComponent<IConverterProps> {
    /**
     * Remember the edited side so Open never jumps to a stale result.
     *
     * @param event - input in either form
     */
    @bind
    protected edited(event: SyntheticEvent<HTMLDialogElement>): void {
        const field = event.target as HTMLInputElement | HTMLSelectElement;
        event.currentTarget.dataset.source = field.form!.name;
    }

    /**
     * Open the most recently edited date or the last valid result.
     *
     * @param event - open button click
     */
    @bind
    protected open(event: MouseEvent<HTMLButtonElement>): void {
        const dialog = event.currentTarget.closest('dialog')!;
        const source = dialog.dataset.source ?? 'civil';
        const form = dialog.querySelector<HTMLFormElement>(`form[name="${source}"]`)!;

        if (!form.reportValidity()) return;

        const day = this.translate(form);

        if (day !== null) {
            dialog.close();
            this.props.openDay(day);
        }
    }

    /**
     * Validate the source with the library and update the other form.
     *
     * @param event - submitted date
     */
    @bind
    protected convert(event: SyntheticEvent<HTMLFormElement>): void {
        event.preventDefault();
        this.translate(event.currentTarget);
    }

    /**
     * Convert only the chosen source form.
     *
     * @param form - source fields
     */
    protected translate(form: HTMLFormElement): number | null {
        form.closest('dialog')!.dataset.source = form.name;
        const fields = new FormData(form);
        const year = Number(fields.get('year'));
        const month = fields.get('month');
        const day = Number(fields.get('day'));
        const store = this.scoped(converterToken);

        try {
            const result = form.name === 'civil'
                ? fromGregorian(year, Number(month), day)
                : toGregorian(year, month === closing ? null : Number(month), day);

            store.setDay(result.absoluteDay);
            return result.absoluteDay;
        } catch (error) {
            if (!(error instanceof RangeError)) throw error;
            store.setDay(null);
            return null;
        }
    }

    /** Render the two calendars, keeping zero and negative years editable. */
    public override render() {
        const {locale} = this.useCarburetor(this.scoped(localeToken));
        const {day, invalid, revision} = this.useCarburetor(this.scoped(converterToken));
        const labels = DICTIONARIES[locale].dates;
        const info = dayInfo(day ?? RULE.epochDay, locale);

        return (
            <dialog className="date-dialog" aria-label={labels.converter} onInput={this.edited}>
                <form method="dialog" className="dialog-heading">
                    <h2 className="guide-heading">{labels.converter}</h2>
                    <button className="date-action" aria-label={labels.close}>×</button>
                </form>
                <ConversionForm key={`civil-${revision}`} info={info} civil={true} convert={this.convert} />
                <Directions />
                <ConversionForm key={`cycle-${revision}`} info={info} civil={false} convert={this.convert} />
                <output className="date-output" aria-live="polite">
                    {invalid ? labels.invalid : `${info.civil} · ${info.name} · ${info.position}`}
                </output>
                <button type="button" className="date-action" onClick={this.open}>{labels.openDate}</button>
            </dialog>
        );
    }
}

/** Values for one direction of conversion. */
interface IFormProps {
    /** Both representations of the same day. */
    readonly info: ReturnType<typeof dayInfo>;
    /** Gregorian input when true. */
    readonly civil: boolean;
    /** Validate the active form only. */
    readonly convert: (event: SyntheticEvent<HTMLFormElement>) => void;
}

/** Numeric fields avoid the Gregorian year limits of native date pickers. */
class ConversionForm extends ScopedAntiHookComponent<IFormProps> {
    /** One input calendar. */
    public override render() {
        const {locale} = this.useCarburetor(this.scoped(localeToken));
        const {dates, calendar} = DICTIONARIES[locale];
        const {info, civil, convert} = this.props;
        const year = civil ? info.year : info.cycle.endYear;
        const day = civil ? info.day : info.cycle.day;
        const title = civil ? dates.civil : dates.cycle;
        const period = civil ? (
            <input className="date-field" type="number" name="month" required defaultValue={info.month} />
        ) : (
            <select className="date-field" name="month" defaultValue={info.cycle.month ?? closing}>
                {options(dates)}
            </select>
        );

        return (
            <form className="date-form" id={civil ? 'from-civil' : 'from-cycle'}
                name={civil ? 'civil' : 'cycle'} aria-label={title} onSubmit={convert}>
                <h3 className="date-caption">{title}</h3>
                <label>{dates.day}
                    <input className="date-field" type="number" name="day" required defaultValue={day} />
                </label>
                <label>{dates.month}{period}</label>
                <label>{civil ? dates.year : calendar.year}
                    <input className="date-field" type="number" name="year" required defaultValue={year} />
                </label>
            </form>
        );
    }
}

/** Direction buttons submit only their associated form, also on Enter. */
class Directions extends ScopedAntiHookComponent {
    /** Use vertical directions consistently across locales. */
    public override render() {
        const {locale} = this.useCarburetor(this.scoped(localeToken));
        const {dates} = DICTIONARIES[locale];
        const down = `${dates.convert}: ${dates.civil} ↓ ${dates.cycle}`;
        const up = `${dates.convert}: ${dates.cycle} ↑ ${dates.civil}`;

        return (
            <div className="date-directions" dir="ltr">
                <button className="date-arrow" form="from-civil" aria-label={down} title={down}>↓</button>
                <button className="date-arrow" form="from-cycle" aria-label={up} title={up}>↑</button>
            </div>
        );
    }
}

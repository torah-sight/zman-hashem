import {ScopedAntiHookComponent, bind} from '@react-carburetor/core';
import {currentYear, RULE} from '@torah-sight/zman-hashem';
import {createRef} from 'react';
import {DateConverter} from '@/components/dates/DateConverter';
import {DICTIONARIES} from '@/i18n/dictionary/DICTIONARIES';
import {converterToken} from '@/stores/calendar/converterToken';
import {yearToken} from '@/stores/calendar/yearToken';
import {localeToken} from '@/stores/locale/localeToken';

/** Date converter, excluded from print and PNG. */
export class DateTools extends ScopedAntiHookComponent {
    /** Scope DOM operations to the current application. */
    private readonly tools = createRef<HTMLElement>();

    /** Open the converter at today's date. */
    @bind
    protected open(): void {
        this.scoped(converterToken).setDay(Math.floor(Date.now() / RULE.dayMs));
        this.tools.current!.querySelector('dialog')!.showModal();
    }

    /**
     * Select the cycle before focusing the converted day.
     *
     * @param absoluteDay - result of the last conversion
     */
    @bind
    protected openDay(absoluteDay: number): void {
        const endYear = currentYear(new Date(absoluteDay * RULE.dayMs));
        this.scoped(yearToken).select(endYear, new Date());
        window.requestAnimationFrame(() => this.revealCell(`[data-day="${absoluteDay}"]`));
    }

    /**
     * Focus the result without letting the browser cover it with the dock.
     *
     * @param selector - target day within this page
     */
    protected revealCell(selector: string): void {
        const main = this.tools.current?.closest('main');
        const cell = main?.querySelector<HTMLElement>(selector);
        const dock = main?.querySelector('.year-dock');

        if (!cell || !dock) return;

        cell.focus({preventScroll: true});
        const header = parseFloat(getComputedStyle(dock).top) || 0;
        const top = header + dock.getBoundingClientRect().height;
        const target = cell.getBoundingClientRect();

        window.scrollBy(0, target.top + target.height / 2 - (window.innerHeight + top) / 2);
    }

    /** Keep the static snapshot and the initial browser render identical. */
    public override render() {
        const {locale} = this.useCarburetor(this.scoped(localeToken));
        const {dates} = DICTIONARIES[locale];

        return (
            <section className="date-tools" ref={this.tools}>
                <button className="converter-toggle" type="button" onClick={this.open}>{dates.converter}</button>
                <DateConverter openDay={this.openDay} />
            </section>
        );
    }
}

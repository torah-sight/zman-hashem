import {ScopedAntiHookComponent, bind} from '@react-carburetor/core';
import {currentYear, RULE} from '@torah-sight/zman-hashem';
import {createRef} from 'react';
import {DateConverter} from '@/components/dates/DateConverter';
import {dayInfo} from '@/components/dates/dayInfo';
import {DICTIONARIES} from '@/i18n/dictionary/DICTIONARIES';
import {converterToken} from '@/stores/calendar/converterToken';
import {yearToken} from '@/stores/calendar/yearToken';
import {localeToken} from '@/stores/locale/localeToken';

/** Today's card and date converter, excluded from print and PNG. */
export class DateTools extends ScopedAntiHookComponent {
    /** Scope DOM operations to the current application. */
    private readonly tools = createRef<HTMLElement>();

    /** Keep the card current when the page stays open overnight. */
    protected override useEffects(): void {
        this.useEffect('utcMidnight', this.followDate, []);
    }

    /** Recalculate the delay after each midnight or tab restore. */
    @bind
    protected followDate(): () => void {
        const store = this.scoped(yearToken);
        let timer: number;
        const schedule = (): void => {
            window.clearTimeout(timer);
            const delay = RULE.dayMs - Date.now() % RULE.dayMs;
            timer = window.setTimeout(refresh, delay);
        };
        const refresh = (): void => {
            store.refresh();
            schedule();
        };

        schedule();
        document.addEventListener('visibilitychange', refresh);
        return () => {
            document.removeEventListener('visibilitychange', refresh);
            window.clearTimeout(timer);
        };
    }

    /** Open the converter at today's date. */
    @bind
    protected open(): void {
        this.scoped(converterToken).setDay(Math.floor(Date.now() / RULE.dayMs));
        this.tools.current!.querySelector('dialog')!.showModal();
    }

    /** Navigate to the current year before looking for the highlighted cell. */
    @bind
    protected jump(): void {
        const now = new Date();
        this.scoped(yearToken).select(currentYear(now), now);
        window.requestAnimationFrame(this.reveal);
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

    /** Center the cell below both sticky bars. */
    @bind
    protected reveal(): void {
        this.revealCell('[aria-current="date"]');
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
        const {today} = this.useCarburetor(this.scoped(yearToken));
        const {dates} = DICTIONARIES[locale];
        const info = dayInfo(today ?? RULE.epochDay, locale);

        return (
            <section className="date-tools" ref={this.tools} hidden={today === null}>
                <button className="today-card" type="button" onClick={this.jump} title={dates.jump}>
                    <span>{dates.today} · {info.civil}</span>
                    <strong className="today-name">{info.attribute?.[0]} {info.name}</strong>
                    <span>{info.position}</span>
                    <progress className="day-progress" value={info.cycle.day} max={info.cycle.length} />
                </button>
                <button className="date-action" type="button" onClick={this.open}>{dates.converter}</button>
                <DateConverter openDay={this.openDay} />
            </section>
        );
    }
}

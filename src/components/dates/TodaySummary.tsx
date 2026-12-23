import {ScopedAntiHookComponent} from '@react-carburetor/core';
import type {ReactNode} from 'react';
import {dayInfo} from '@/components/dates/dayInfo';
import {DICTIONARIES} from '@/i18n/dictionary/DICTIONARIES';
import {localeToken} from '@/stores/locale/localeToken';
import {yearToken} from '@/stores/calendar/yearToken';

/** Content between the two representations of today. */
interface ISummaryProps {
    /** Attribute of the selected year. */
    readonly children: ReactNode;
}

/** The selected year and today's date are independent. */
export class TodaySummary extends ScopedAntiHookComponent<ISummaryProps> {
    /** Keep both dates outside the printable year. */
    public override render() {
        const {locale} = this.useCarburetor(this.scoped(localeToken));
        const {today} = this.useCarburetor(this.scoped(yearToken));
        const {dates} = DICTIONARIES[locale];
        const info = today === null ? null : dayInfo(today, locale);

        return (
            <div className="year-summary">
                <div className="today-card" aria-busy={info === null}>
                    <span className="today-label">{dates.today}</span>
                    <span className="today-civil">{info?.civil ?? '—'}</span>
                </div>
                <div className="year-attribute" aria-live="polite">{this.props.children}</div>
                <div className="today-card" aria-busy={info === null}>
                    <strong className="today-name">
                        <bdi lang="he">{info?.attribute?.[0]}</bdi> {info?.name ?? '—'}
                    </strong>
                    <span className="today-position">{info?.position ?? '—'}</span>
                </div>
            </div>
        );
    }
}

import {ScopedAntiHookComponent} from '@react-carburetor/core';
import {RULE} from '@torah-sight/zman-hashem';
import {StickyQuality} from '@/components/calendar/StickyQuality';
import {ZodiacIcon} from '@/components/calendar/ZodiacIcon';
import {DICTIONARIES} from '@/i18n/dictionary/DICTIONARIES';
import {yearByNumber} from '@/stores/calendar/yearByNumber';
import {yearToken} from '@/stores/calendar/yearToken';
import {localeToken} from '@/stores/locale/localeToken';

/** Keep both arrows aligned around the selected year. */
export class YearNavigation extends ScopedAntiHookComponent {
    /** Render the cycle title and adjacent-year controls. */
    public override render() {
        const {endYear, today} = this.useCarburetor(this.scoped(yearToken));
        const {locale} = this.useCarburetor(this.scoped(localeToken));
        const labels = DICTIONARIES[locale].calendar;
        const cycle = this.useComputed(yearByNumber(endYear));
        const next = endYear + 1;
        const previous = endYear - 1;
        const last = next > RULE.firstStart + RULE.years;
        const first = previous <= RULE.firstStart;
        const nextLabel = last ? labels.next : `${labels.next}: ${next}`;
        const previousLabel = first ? labels.previous : `${labels.previous}: ${previous}`;

        return (
            <div className="cycle-navigation" dir="ltr">
                <button type="submit" form="choose-cycle" className="cycle-arrow" value={next}
                    aria-label={nextLabel} title={nextLabel} formNoValidate
                    hidden={today === null} disabled={last}>{last ? '←' : `← ${next}`}</button>
                <h2 className="cycle-title" aria-live="polite" dir="auto">
                    <ZodiacIcon sign={cycle.sign} /> {labels.signs[cycle.sign]} · <bdi dir="ltr">{endYear}</bdi>
                </h2>
                <button type="submit" form="choose-cycle" className="cycle-arrow" value={previous}
                    aria-label={previousLabel} title={previousLabel} formNoValidate
                    hidden={today === null} disabled={first}>{first ? '→' : `${previous} →`}</button>
                <StickyQuality number={cycle.type} />
            </div>
        );
    }
}

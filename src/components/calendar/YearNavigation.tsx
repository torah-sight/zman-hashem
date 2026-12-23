import {ScopedAntiHookComponent} from '@react-carburetor/core';
import {RULE} from '@torah-sight/zman-hashem';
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

        return (
            <div className="cycle-navigation" dir="ltr">
                <button type="submit" form="choose-cycle" className="cycle-arrow" value={endYear + 1}
                    aria-label={labels.next} title={labels.next} formNoValidate
                    hidden={today === null} disabled={endYear === RULE.firstStart + RULE.years}>←</button>
                <h2 className="cycle-title" aria-live="polite" dir="auto">
                    <ZodiacIcon sign={cycle.sign} /> {labels.signs[cycle.sign]} · <bdi dir="ltr">{endYear}</bdi>
                </h2>
                <button type="submit" form="choose-cycle" className="cycle-arrow" value={endYear - 1}
                    aria-label={labels.previous} title={labels.previous} formNoValidate
                    hidden={today === null} disabled={endYear === RULE.firstStart + 1}>→</button>
            </div>
        );
    }
}

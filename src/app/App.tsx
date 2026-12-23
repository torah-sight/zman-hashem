import {ScopedAntiHookComponent, bind} from '@react-carburetor/core';
import {currentYear, RULE} from '@torah-sight/zman-hashem';
import {HistoryPage} from '@/components/home/HistoryPage';
import {ClosingPrayer} from '@/components/layout/ClosingPrayer';
import {SectionNav} from '@/components/layout/SectionNav';
import {localeToken} from '@/stores/locale/localeToken';
import {yearToken} from '@/stores/calendar/yearToken';
import {CalendarGuide} from '@/components/calendar/CalendarGuide';
import {CalendarYear} from '@/components/calendar/CalendarYear';
import {HeroSection} from '@/components/home/HeroSection';
import {SiteFooter} from '@/components/layout/SiteFooter';
import {SiteHeader} from '@/components/layout/SiteHeader';

/** Calendar-only tools and grid. */
function calendarPage() {
    return (
        <>
            <HeroSection />
            <CalendarYear />
        </>
    );
}

/** Keep the selection and midnight timer alive between sections. */
export class App extends ScopedAntiHookComponent {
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

        const now = new Date();

        store.select(currentYear(now), now);
        schedule();
        document.addEventListener('visibilitychange', refresh);
        return () => {
            document.removeEventListener('visibilitychange', refresh);
            window.clearTimeout(timer);
        };
    }

    /** Render only the active document. */
    public override render() {
        const {section} = this.useCarburetor(this.scoped(localeToken));

        return (
            <div className="page-shell">
                <SiteHeader><SectionNav /></SiteHeader>
                <main className="page-main" tabIndex={-1}>
                    {section === 'calendar' && calendarPage()}
                    {section === 'history' && <HistoryPage />}
                    {section === 'guide' && <CalendarGuide />}
                </main>
                <ClosingPrayer />
                <SiteFooter />
            </div>
        );
    }
}

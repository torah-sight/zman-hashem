import {memo} from 'react';
import {CalendarGuide} from '@/components/calendar/CalendarGuide';
import {CalendarYear} from '@/components/calendar/CalendarYear';
import {YearPassport} from '@/components/calendar/YearPassport';
import {DateTools} from '@/components/dates/DateTools';
import {HeroSection} from '@/components/home/HeroSection';
import {SiteFooter} from '@/components/layout/SiteFooter';
import {SiteHeader} from '@/components/layout/SiteHeader';

/** Page layout: header, main content, footer. */
export const App = memo(function App() {
    return (
        <div className="page-shell">
            <SiteHeader />
            <main className="page-main">
                <HeroSection />
                <div className="calendar-tools">
                    <DateTools />
                    <YearPassport />
                    <CalendarGuide />
                </div>
                <CalendarYear />
            </main>
            <SiteFooter />
        </div>
    );
});

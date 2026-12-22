import {AntiHookComponent} from '@react-carburetor/core';
import {CalendarYear} from '@/components/calendar/CalendarYear';
import {HeroSection} from '@/components/home/HeroSection';
import {SiteFooter} from '@/components/layout/SiteFooter';
import {SiteHeader} from '@/components/layout/SiteHeader';

/** Page layout: header, main content, footer. */
export class App extends AntiHookComponent {
    /** Renders the page. */
    public override render() {
        return (
            <div className="page-shell">
                <SiteHeader />
                <main className="page-main">
                    <HeroSection />
                    <CalendarYear />
                </main>
                <SiteFooter />
            </div>
        );
    }
}

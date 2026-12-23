import {ScopedAntiHookComponent} from '@react-carburetor/core';
import {createRef} from 'react';
import {ATTRIBUTES} from '@/calendar/ATTRIBUTES';
import {DICTIONARIES} from '@/i18n/dictionary/DICTIONARIES';
import {localeToken} from '@/stores/locale/localeToken';

/** Selected year pattern. */
interface IQualityProps {
    /** One-based attribute number. */
    readonly number: number;
}

/** Show the attribute when the sticky navigation covers its original. */
export class StickyQuality extends ScopedAntiHookComponent<IQualityProps> {
    /** Compact copy, initially hidden in static HTML. */
    private readonly badge = createRef<HTMLDivElement>();

    /** Observe the two edges that determine visibility. */
    protected override useEffects(): void {
        this.useEffect('quality', this.follow, []);
    }

    /** Keep scrolling local to the DOM without rerendering the calendar. */
    protected follow = (): (() => void) | undefined => {
        const badge = this.badge.current;
        const dock = badge?.closest('.year-dock');
        const original = dock?.closest('.calendar-year')?.querySelector('.year-attribute');

        if (!badge || !dock || !original) return undefined;

        const sync = (): void => {
            const hidden = original.getBoundingClientRect().bottom > dock.getBoundingClientRect().bottom;

            if (hidden !== badge.hidden) badge.hidden = hidden;
        };
        const observer = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(sync);

        observer?.observe(dock);
        observer?.observe(original);
        window.addEventListener('scroll', sync, {passive: true});
        window.addEventListener('resize', sync);
        sync();

        return () => {
            observer?.disconnect();
            window.removeEventListener('scroll', sync);
            window.removeEventListener('resize', sync);
        };
    };

    /** The full attribute remains available to screen readers. */
    public override render() {
        const {locale} = this.useCarburetor(this.scoped(localeToken));
        const {number} = this.props;
        const [name, reading] = ATTRIBUTES[number - 1]!;
        const meaning = DICTIONARIES[locale].calendar.attributes[number - 1];

        return (
            <div className="sticky-quality" ref={this.badge} hidden aria-hidden="true" title={reading}>
                <span className="quality-name" lang="he" dir="rtl">{name}</span>
                <span dir="auto">{number} · {meaning}</span>
            </div>
        );
    }
}

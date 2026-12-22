import {ScopedAntiHookComponent} from '@react-carburetor/core';
import {createRef, type ReactNode} from 'react';
import {LanguageSwitcher} from '@/components/layout/LanguageSwitcher';
import {ThemeToggle} from '@/components/layout/ThemeToggle';
import {DICTIONARIES} from '@/i18n/dictionary/DICTIONARIES';
import {localePath} from '@/i18n/locale/localePath';
import {localeToken} from '@/stores/locale/localeToken';

/** Props of {@link SiteHeader}. */
export interface ISiteHeaderProps {
    /** Page-specific content centred on the page between the site name and the controls, e.g. a player. */
    readonly children?: ReactNode;
}

/**
 * Top bar, always visible over the page as frosted glass: site name, an optional page slot,
 * language switcher, theme toggle. Its layout stays left-to-right on every page, so switching
 * to Hebrew does not mirror it; Hebrew text inside still reads right-to-left.
 */
export class SiteHeader extends ScopedAntiHookComponent<ISiteHeaderProps> {
    /** The brand can wrap after a resize, a locale change or a font load. */
    private readonly header = createRef<HTMLElement>();

    /** Track the actual height including the border. */
    protected override useEffects(): void {
        this.useEffect('headerHeight', this.observeHeight, []);
    }

    /** Publish the offset only to this page's descendants. */
    protected observeHeight = (): (() => void) | undefined => {
        const header = this.header.current;
        const shell = header?.parentElement;

        if (!header || !shell || typeof ResizeObserver === 'undefined') return undefined;

        const measure = (): void => {
            const height = header.getBoundingClientRect().height;
            shell.style.setProperty('--header-height', `${height}px`);
        };
        const observer = new ResizeObserver(measure);

        measure();
        observer.observe(header, {box: 'border-box'});

        return () => {
            observer.disconnect();
            shell.style.removeProperty('--header-height');
        };
    };

    /** Renders the header. */
    public override render() {
        const {locale} = this.useCarburetor(this.scoped(localeToken));
        return (
            <header ref={this.header} className="site-header" dir="ltr">
                <a className="site-brand" href={localePath(locale)} dir="auto">
                    {DICTIONARIES[locale].siteName}
                </a>
                <div className="header-slot">{this.props.children}</div>
                <div className="header-controls">
                    <LanguageSwitcher />
                    <ThemeToggle />
                </div>
            </header>
        );
    }
}

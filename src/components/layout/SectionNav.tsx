import {ScopedAntiHookComponent, bind} from '@react-carburetor/core';
import type {JSX, MouseEvent} from 'react';
import {DICTIONARIES} from '@/i18n/dictionary/DICTIONARIES';
import {localePath} from '@/i18n/locale/localePath';
import {LOCALE_INFO} from '@/i18n/locale/LOCALE_INFO';
import {addressLocale} from '@/routing/addressLocale';
import {addressSection} from '@/routing/addressSection';
import {isPlainClick} from '@/routing/isPlainClick';
import {pushLocaleAddress} from '@/routing/pushLocaleAddress';
import {applyLocale} from '@/stores/locale/applyLocale';
import {localeToken} from '@/stores/locale/localeToken';

/** The same links work with and without client navigation. */
export class SectionNav extends ScopedAntiHookComponent {
    /**
     * Keep the year selection on plain clicks.
     *
     * @param event - section link click
     */
    @bind
    protected navigate(event: MouseEvent<HTMLAnchorElement>): void {
        if (!isPlainClick(event)) return;

        const target = event.currentTarget.dataset.section;

        if (target !== 'calendar' && target !== 'history' && target !== 'guide') return;

        event.preventDefault();
        const locale = addressLocale();

        if (target !== addressSection()) {
            pushLocaleAddress(locale, target);
            this.scoped(localeToken).setSection(target);
            applyLocale(locale);
        }

        const main = document.querySelector('main');
        main?.focus({preventScroll: true});
        if (document.scrollingElement) document.scrollingElement.scrollTop = 0;
    }

    /** Underline only the current document. */
    public override render() {
        const {locale, section} = this.useCarburetor(this.scoped(localeToken));
        const {nav} = DICTIONARIES[locale];
        const links: JSX.Element[] = [];

        for (const key of ['calendar', 'history', 'guide'] as const) {
            const active = section === key;

            links.push(
                <a key={key} className={active ? 'section-current' : 'section-link'}
                    href={localePath(locale, key)} data-section={key}
                    aria-current={active ? 'page' : undefined} onClick={this.navigate}>{nav[key]}</a>,
            );
        }

        return <nav className="section-nav" dir={LOCALE_INFO[locale].dir} aria-label={nav.label}>{links}</nav>;
    }
}

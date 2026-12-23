import type {TSection} from '@/routing/TSection';
import type {TLocale} from '@/i18n/locale/TLocale';
import {fromSiteRoot} from '@/routing/fromSiteRoot';

/**
 * The relative URL of a locale's page.
 *
 * @param locale - target language
 * @param section - target document
 */
export function localePath(locale: TLocale, section: TSection = 'calendar'): string {
    const file = section === 'calendar' ? '' : `${section}.html`;

    return fromSiteRoot(`${locale}/${file}`);
}

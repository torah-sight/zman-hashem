import type {TSection} from '@/routing/TSection';
import type {TLocale} from '@/i18n/locale/TLocale';
import {localePath} from '@/i18n/locale/localePath';

/**
 * Puts a language into the address bar through the History API, without loading anything. Over
 * http(s) the address becomes `/ru/`; over file:// pages may only change their fragment, so `#ru`.
 *
 * @param locale - language to show in the address
 * @param section - target document
 */
export function pushLocaleAddress(locale: TLocale, section?: TSection): void {
    const fragment = section ? `#${locale}/${section}` : `#${locale}`;
    const address = window.location.protocol === 'file:' ? fragment : localePath(locale, section);
    window.history.pushState(null, '', address);
}

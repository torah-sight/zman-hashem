import type {TSection} from '@/routing/TSection';
import {CarburetorScope} from '@react-carburetor/core';
import type {TLocale} from '@/i18n/locale/TLocale';
import {LocaleCarburetor} from '@/stores/locale/LocaleCarburetor';
import {localeToken} from '@/stores/locale/localeToken';

/**
 * Creates the stores of one page render; the same call runs on the server and in the browser.
 *
 * @param locale - language of the page
 * @param section - initial document
 */
export function createPageScope(locale: TLocale, section: TSection = 'calendar'): CarburetorScope {
    const scope = new CarburetorScope();
    scope.set(localeToken, new LocaleCarburetor({locale, section}));
    return scope;
}

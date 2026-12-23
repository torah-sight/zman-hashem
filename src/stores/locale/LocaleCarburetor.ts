import type {TSection} from '@/routing/TSection';
import {Carburetor} from '@react-carburetor/core';
import type {TLocale} from '@/i18n/locale/TLocale';
import type {ILocaleState} from '@/stores/locale/ILocaleState';

/**
 * Writes the page language.
 *
 * @param draft - store draft
 * @param locale - language to set
 */
function assignLocale(draft: ILocaleState, locale: TLocale): void {
    draft.locale = locale;
}

/**
 * Select a document without discarding page stores.
 *
 * @param draft - current route
 * @param section - requested document
 */
function assignSection(draft: ILocaleState, section: TSection): void {
    draft.section = section;
}

/** Holds the language of the page; changing it re-renders the page in place. */
export class LocaleCarburetor extends Carburetor<ILocaleState> {
    /**
     * Switch the active document.
     *
     * @param section - requested document
     */
    public setSection(section: TSection): void {
        this.update(assignSection, section);
    }

    /**
     * Sets the language.
     *
     * @param locale - language to set
     */
    public setLocale(locale: TLocale): void {
        this.update(assignLocale, locale);
    }
}

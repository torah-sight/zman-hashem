import type {TSection} from '@/routing/TSection';
import {renderToString} from 'react-dom/server';
import {createPageScope} from '@/app/createPageScope';
import {renderPageTree} from '@/app/renderPageTree';
import {DICTIONARIES} from '@/i18n/dictionary/DICTIONARIES';
import {LOCALE_INFO} from '@/i18n/locale/LOCALE_INFO';
import {LOCALES} from '@/i18n/locale/LOCALES';
import {localePath} from '@/i18n/locale/localePath';
import type {TLocale} from '@/i18n/locale/TLocale';

/** One prerendered language version, consumed by `scripts/prerender.mjs`. */
export interface IRenderedPage {
    /** Language slug. */
    readonly locale: TLocale;
    /** Relative URL of the page from any language page, e.g. `../ru/`. */
    readonly path: string;
    /** Text direction. */
    readonly dir: 'ltr' | 'rtl';
    /** The `<title>` text. */
    readonly title: string;
    /** The meta description. */
    readonly description: string;
    /** Markup of `#root`. */
    readonly html: string;
}

/**
 * Renders one language version with its own scope.
 *
 * @param locale - language of the page
 * @param section - document to render
 */
function renderPage(locale: TLocale, section: TSection): IRenderedPage {
    const scope = createPageScope(locale, section);
    try {
        const labels = DICTIONARIES[locale];
        const title = section === 'calendar' ? labels.meta.title : `${labels.nav[section]} · ${labels.siteName}`;
        const description = section === 'history' ? labels.story.lead : labels.meta.description;
        const html = renderToString(renderPageTree(scope));
        const path = localePath(locale, section);
        return {locale, path, dir: LOCALE_INFO[locale].dir, title, description, html};
    } finally {
        scope.dispose();
    }
}

/**
 * Render the same document in all languages.
 *
 * @param section - document to render
 */
export function renderPages(section: TSection = 'calendar'): IRenderedPage[] {
    return LOCALES.map(locale => renderPage(locale, section));
}

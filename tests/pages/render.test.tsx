import {renderToStaticMarkup} from 'react-dom/server';
import {describe, expect, it} from '@rstest/core';
import {isolateHebrew} from '@/components/controls/isolateHebrew';
import {DICTIONARIES} from '@/i18n/dictionary/DICTIONARIES';
import {LOCALE_INFO} from '@/i18n/locale/LOCALE_INFO';
import {LOCALES} from '@/i18n/locale/LOCALES';
import {renderPages} from '@/entry/server';

/**
 * How many times a pattern occurs in a text.
 *
 * @param text - the text
 * @param pattern - what to count
 */
function count(text: string, pattern: RegExp): number {
    return [...text.matchAll(pattern)].length;
}

describe('prerendered pages', () => {
    const pages = renderPages();

    it('exist for every language, once, in switcher order', () => {
        expect(pages.map((page) => page.locale)).toEqual([...LOCALES]);
        expect(pages.map((page) => page.path)).toEqual(['../en/', '../ru/', '../he/']);
    });

    it('carry their own title, description and direction', () => {
        for (const page of pages) {
            expect(page.title).toBe(DICTIONARIES[page.locale].meta.title);
            expect(page.description).toBe(DICTIONARIES[page.locale].meta.description);
            expect(page.dir).toBe(LOCALE_INFO[page.locale].dir);
        }
    });

    it('link every language and mark the current one', () => {
        for (const page of pages) {
            for (const locale of LOCALES) {
                expect(page.html.toLowerCase()).toContain(`hreflang="${locale}"`);
                expect(page.html).toContain(`href="../${locale}/"`);
            }
            expect(count(page.html, /aria-current="page"/g)).toBe(2);
        }
    });

    it('ends every section with one localized prayer before the footer', () => {
        for (const page of [...pages, ...renderPages('history'), ...renderPages('guide')]) {
            const {story} = DICTIONARIES[page.locale];
            expect(count(page.html, /class="story-prayer"/g)).toBe(1);
            const closing = page.html.split('</main>')[1]!.split('<footer')[0]!;
            expect(closing).toContain('לְעוֹלָם רַחֲמָיו עַל כֻּלָּם');
            if (page.locale !== 'he') expect(closing).toContain(story.prayer);
            expect(closing).toContain(story.amen);
        }
    });

    it('say the lead in their own language', () => {
        for (const page of pages) {
            expect(page.html).toContain(DICTIONARIES[page.locale].hero.lead);
        }
    });
});

describe('isolateHebrew', () => {
    it('wraps a run of Hebrew in a right-to-left island and leaves the rest', () => {
        const html = renderToStaticMarkup(<p>{isolateHebrew('Say «לא תחמד» now')}</p>);
        expect(html).toBe('<p>Say «<bdi lang="he">לא תחמד</bdi>» now</p>');
    });

    it('keeps two quoted Hebrew phrases apart', () => {
        const html = renderToStaticMarkup(<p>{isolateHebrew('«אב», «גד»')}</p>);
        expect(count(html, /<bdi lang="he">/g)).toBe(2);
    });

    it('keeps a formula left-to-right', () => {
        const html = renderToStaticMarkup(<p>{isolateHebrew('465 = 15 · 31')}</p>);
        expect(html).toContain('<bdi dir="ltr">465 = 15 · 31</bdi>');
    });

    it('leaves text without Hebrew or formulas as it is', () => {
        expect(renderToStaticMarkup(<p>{isolateHebrew('plain 5 text')}</p>)).toBe('<p>plain 5 text</p>');
    });
});

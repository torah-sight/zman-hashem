import {existsSync} from 'node:fs';
import {describe, expect, it} from '@rstest/core';
import {DICTIONARIES} from '@/i18n/dictionary/DICTIONARIES';
import {LOCALE_INFO} from '@/i18n/locale/LOCALE_INFO';
import {LOCALES} from '@/i18n/locale/LOCALES';

/** Dictionary paths where a language may legitimately have no value, e.g. `'hero.caption'`. */
const OPTIONAL = new Set<string>();

/**
 * The leaf paths of a nested object, with arrays counted by whether they are empty.
 *
 * @param value - the object
 * @param path - the path so far
 */
function paths(value: unknown, path = ''): string[] {
    if (OPTIONAL.has(path)) {
        return [`${path}?`];
    }
    if (Array.isArray(value)) {
        return [`${path}[${value.length > 0 ? 'n' : '0'}]`];
    }
    if (value !== null && typeof value === 'object') {
        return Object.entries(value).flatMap(([key, child]) => paths(child, path === '' ? key : `${path}.${key}`));
    }
    return [path];
}

/**
 * Every string in a nested object.
 *
 * @param value - the object
 */
function strings(value: unknown): string[] {
    if (typeof value === 'string') {
        return [value];
    }
    if (Array.isArray(value)) {
        return value.flatMap(strings);
    }
    if (value !== null && typeof value === 'object') {
        return Object.values(value).flatMap(strings);
    }
    return [];
}

describe('dictionaries', () => {
    it('have the same entries in every language', () => {
        const base = paths(DICTIONARIES.en).sort();
        for (const locale of LOCALES) {
            expect(paths(DICTIONARIES[locale]).sort()).toEqual(base);
        }
    });

    it('have no empty strings', () => {
        for (const locale of LOCALES) {
            for (const text of strings(DICTIONARIES[locale])) {
                expect(text.trim().length).toBeGreaterThan(0);
            }
        }
    });

    it('give every page a title and a description', () => {
        for (const locale of LOCALES) {
            const {title, description} = DICTIONARIES[locale].meta;
            expect(title.length).toBeGreaterThan(0);
            expect(description.length).toBeGreaterThan(20);
        }
    });
});

describe('locales', () => {
    it('say which way each language is written', () => {
        expect(LOCALE_INFO.he.dir).toBe('rtl');
        expect(LOCALE_INFO.en.dir).toBe('ltr');
        expect(LOCALE_INFO.ru.dir).toBe('ltr');
    });

    it('point at flags that exist in public/', () => {
        for (const locale of LOCALES) {
            expect(existsSync(`public/${LOCALE_INFO[locale].flag}`)).toBe(true);
        }
    });
});

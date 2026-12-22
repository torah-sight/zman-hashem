import {CarburetorScope} from '@react-carburetor/core';
import {afterEach, describe, expect, it, rs} from '@rstest/core';
import {createPageScope} from '@/app/createPageScope';
import {LocaleCarburetor} from '@/stores/locale/LocaleCarburetor';
import {localeToken} from '@/stores/locale/localeToken';
import {selectLocale} from '@/stores/locale/selectLocale';
import {applyTheme} from '@/stores/theme/applyTheme';
import {readDocumentTheme} from '@/stores/theme/readDocumentTheme';
import {selectTheme} from '@/stores/theme/selectTheme';
import {ThemeCarburetor} from '@/stores/theme/ThemeCarburetor';
import {themeToken} from '@/stores/theme/themeToken';
import {dataOf} from '../helpers/dataOf';

afterEach(() => {
    rs.unstubAllGlobals();
});

describe('LocaleCarburetor', () => {
    it('starts on the language of the page scope and switches in place', () => {
        const scope = createPageScope('ru');
        const store = scope.get(localeToken);
        expect(store).toBeInstanceOf(LocaleCarburetor);
        expect(dataOf(store).locale).toBe('ru');
        store.setLocale('he');
        expect(dataOf(store).locale).toBe('he');
        expect(selectLocale(dataOf(store))).toBe('he');
        scope.dispose();
    });

    it('gives each page render its own store', () => {
        const first = createPageScope('en');
        const second = createPageScope('he');
        expect(dataOf(first.get(localeToken)).locale).toBe('en');
        expect(dataOf(second.get(localeToken)).locale).toBe('he');
        first.dispose();
        second.dispose();
    });

    it('falls back to English for a scope that was not given a language', () => {
        const scope = new CarburetorScope();
        expect(dataOf(scope.get(localeToken)).locale).toBe('en');
        scope.dispose();
    });
});

describe('ThemeCarburetor', () => {
    it('starts undetected, sets and flips', () => {
        const store = new CarburetorScope().get(themeToken);
        expect(store).toBeInstanceOf(ThemeCarburetor);
        expect(selectTheme(dataOf(store))).toBeNull();
        store.toggle();
        expect(dataOf(store).theme).toBe('dark');
        store.toggle();
        expect(dataOf(store).theme).toBe('light');
        store.setTheme('dark');
        expect(dataOf(store).theme).toBe('dark');
    });
});

describe('theme on the document', () => {
    /**
     * A fake document with `<html data-theme>` and a storage.
     *
     * @param theme - theme already on the page
     */
    function stubPage(theme?: string): {dataset: Record<string, string>; storage: Map<string, string>} {
        const dataset: Record<string, string> = theme === undefined ? {} : {theme};
        const storage = new Map<string, string>();
        rs.stubGlobal('document', {documentElement: {dataset}});
        rs.stubGlobal('localStorage', {setItem: (key: string, value: string) => storage.set(key, value)});
        return {dataset, storage};
    }

    it('reads dark only when the head script said so', () => {
        stubPage('dark');
        expect(readDocumentTheme()).toBe('dark');
        stubPage('light');
        expect(readDocumentTheme()).toBe('light');
        stubPage();
        expect(readDocumentTheme()).toBe('light');
    });

    it('mirrors the theme onto the page but does not remember the first detection', () => {
        const {dataset, storage} = stubPage();
        applyTheme('dark', undefined);
        expect(dataset['theme']).toBe('dark');
        applyTheme('dark', null);
        expect(storage.size).toBe(0);
    });

    it('remembers a change made by the reader', () => {
        const {dataset, storage} = stubPage('light');
        applyTheme('dark', 'light');
        expect(dataset['theme']).toBe('dark');
        expect(storage.get('theme')).toBe('dark');
    });

    it('ignores an undetected theme', () => {
        const {dataset} = stubPage();
        applyTheme(null, undefined);
        expect(dataset['theme']).toBeUndefined();
    });
});

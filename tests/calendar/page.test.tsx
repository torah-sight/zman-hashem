/** @rstest-environment jsdom */
import {expect, it, rs} from '@rstest/core';
import {mountPage, resetDocument} from '../helpers/mountPage';
import {renderPages} from '@/entry/server';

it('все языки содержат полный статический снимок Козерога', () => {
    for (const page of renderPages()) {
        const root = document.createElement('div');
        root.innerHTML = page.html;
        expect(root.querySelectorAll('[data-month]')).toHaveLength(13);
        expect(root.querySelectorAll('.month-day')).toHaveLength(355);
        expect(root.querySelectorAll('.closing-day')).toHaveLength(10);
        expect(root.querySelector('.cycle-title')?.textContent).toContain('♑');
        expect(root.querySelector('.cycle-period')?.textContent).toContain('21.12.2025 – 20.12.2026');
        expect(root.querySelector<HTMLElement>('.month-week')?.dir).toBe('rtl');
    }
});

it('переключает годы и язык без потери выбора, вызывает печать', async () => {
    resetDocument('/ru/');
    const page = await mountPage('ru');
    const root = page.container;
    const input = () => root.querySelector<HTMLInputElement>('#cycle-year')!;
    const buttons = () => root.querySelectorAll<HTMLButtonElement>('.year-action');
    const print = rs.spyOn(window, 'print').mockImplementation(() => {});

    try {
        const active = input().valueAsNumber;
        expect(root.querySelectorAll('[aria-current="date"]')).toHaveLength(1);
        input().value = '2026';
        await page.act(() => buttons()[0]!.click());
        expect(root.querySelector('.cycle-title')?.textContent).toContain('Козерог');
        await page.act(() => buttons()[2]!.click());
        expect(input().valueAsNumber).toBe(2027);
        await page.act(() => buttons()[1]!.click());
        await page.act(() => root.querySelector<HTMLAnchorElement>('a[hreflang="he"]')!.click());
        expect(input().valueAsNumber).toBe(2026);
        expect(root.querySelector('.cycle-title')?.textContent).toContain('גדי');
        await page.act(() => buttons()[3]!.click());
        expect(input().valueAsNumber).toBe(active);
        await page.act(() => buttons()[4]!.click());
        expect(print).toHaveBeenCalledTimes(1);
    } finally {
        print.mockRestore();
        await page.unmount();
    }
});

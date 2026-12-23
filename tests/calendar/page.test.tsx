/** @rstest-environment jsdom */
import {calendar} from '@torah-sight/zman-hashem';
import {yearByNumber} from '@/stores/calendar/yearByNumber';
import {yearType} from '@/calendar/yearType';
import {expect, it, rs} from '@rstest/core';
import {mountPage, resetDocument} from '../helpers/mountPage';
import {renderPages} from '@/entry/server';

it('все языки содержат полный статический снимок Козерога', () => {
    for (const page of renderPages()) {
        const root = document.createElement('div');
        root.innerHTML = page.html;
        expect(root.querySelectorAll('[data-month]')).toHaveLength(13);
        expect(root.querySelector('.date-tools:not([hidden]) .converter-toggle')).not.toBeNull();
        expect(root.querySelector('.today-card[aria-busy="true"] .today-civil')?.textContent).toBe('—');
        expect(root.querySelectorAll('#calendar-guide .guide-chapter')).toHaveLength(9);
        expect(root.querySelectorAll('.year-matrix .year-pattern-row')).toHaveLength(13);
        expect(root.querySelectorAll('.year-matrix td')).toHaveLength(169);
        const leap = root.querySelector('.year-matrix .leap-years');
        expect(leap?.querySelector('[scope="rowgroup"]')?.textContent).toContain('366');
        const types = Array.from(leap!.querySelectorAll('[scope="row"]'), cell => cell.textContent);
        expect(types).toEqual(['11', '12', '13']);
        expect(root.querySelector('.year-matrix [aria-current] th')?.textContent).toBe('10');
        expect(root.querySelector('.neighbor-table [aria-current] td:last-child')?.textContent).toBe('365');
        expect(root.querySelectorAll('.year-dock .cycle-arrow')).toHaveLength(2);
        expect(root.querySelector('.year-dock .year-controls')).not.toBeNull();
        expect(root.querySelector('.site-footer .repository-link')?.getAttribute('href'))
            .toBe('https://github.com/torah-sight/zman-hashem');
        expect(root.querySelectorAll('.guide-code[dir="ltr"]')).toHaveLength(2);
        expect(root.querySelector('.guide-example')?.textContent).toContain('2, 4, 8, 11');
        const names = {ru: 'Господь', en: 'Lord', he: 'אֲדֹנָי'};
        const firstTwo = Array.from(root.querySelectorAll('.mercy-meaning')).slice(0, 2);
        expect(firstTwo.map(label => label.textContent)).toEqual([names[page.locale], names[page.locale]]);
        expect(root.querySelector('.final-month [data-month="13"]')).not.toBeNull();
        expect(root.querySelector('.final-month + .closing-card')).not.toBeNull();
        expect(root.querySelectorAll('.month-day')).toHaveLength(355);
        expect(root.querySelectorAll('.closing-day')).toHaveLength(10);
        expect(root.querySelectorAll('.month-heading + .month-week')).toHaveLength(13);
        expect(root.querySelectorAll('.closing-title + .closing-list')).toHaveLength(1);
        expect(root.querySelector('.cycle-title svg[data-sign="9"] path')?.getAttribute('d')).toBeTruthy();
        expect(root.querySelector('.year-name')?.textContent).toBe('לָאֲלָפִים');
        expect(root.querySelector('.year-attribute')?.textContent).toContain('LAALAFIM');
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
    const arrows = () => root.querySelectorAll<HTMLButtonElement>('.cycle-arrow');
    const print = rs.spyOn(window, 'print').mockImplementation(() => {});

    try {
        const guide = root.querySelector<HTMLDialogElement>('#calendar-guide')!;
        const passport = root.querySelector<HTMLDialogElement>('#year-passport')!;
        const active = input().valueAsNumber;
        expect(root.querySelectorAll('[aria-current="date"]')).toHaveLength(1);
        input().value = '2026';
        await page.act(() => buttons()[0]!.click());
        expect(root.querySelector('.cycle-title')?.textContent).toContain('Козерог');
        await page.act(() => arrows()[0]!.click());
        expect(input().valueAsNumber).toBe(2027);
        const rows = root.querySelectorAll<HTMLTableRowElement>('.neighbor-table tbody tr');
        expect(Array.from(rows, row => row.cells[0]!.textContent)).toEqual(['2025', '2026', '2027', '2028', '2029']);
        expect(root.querySelector('.year-name')?.textContent).toBe('וְנַקֵּה');
        expect(root.querySelector('.year-attribute')?.textContent).toContain('Атрибут года · 13 · И очищающий');
        expect(rows[2]!.textContent).toContain('И очищающий');
        expect(rows[2]!.textContent).toContain('366');
        expect(root.querySelector('.year-matrix [aria-current] th')?.textContent).toBe('13');
        expect(guide.querySelector('.guide-example')?.textContent).toContain('Телец · 2027');
        expect(passport.textContent).toContain('366 дней');
        expect(passport.textContent).toContain('1, 4, 7, 10, 13');
        expect(buttons()[1]!.textContent).toBe(`Текущий год – ${active}`);
        expect(arrows()[0]!.textContent).toBe('←');
        expect(arrows()[1]!.textContent).toBe('→');
        await page.act(() => arrows()[1]!.click());
        await page.act(() => root.querySelector<HTMLAnchorElement>('a[hreflang="he"]')!.click());
        expect(input().valueAsNumber).toBe(2026);
        expect(root.querySelector('.cycle-title')?.textContent).toContain('גדי');
        expect(passport.textContent).toContain('גדי · 2026');
        expect(guide.querySelector('.guide-example')?.textContent).toContain('גדי · 2026');
        await page.act(() => buttons()[1]!.click());
        expect(input().valueAsNumber).toBe(active);
        await page.act(() => buttons()[2]!.click());
        expect(print).toHaveBeenCalledTimes(1);
    } finally {
        print.mockRestore();
        await page.unmount();
    }
});

it('shares one result per year without mixing common and leap years', () => {
    const selected = yearByNumber(2026);
    const cycle = selected.get();
    expect(yearByNumber(2026)).toBe(selected);
    expect(yearByNumber(2026).get()).toBe(cycle);
    expect(cycle).toMatchObject({type: 10, longMonths: [2, 4, 8, 11]});
    expect(yearByNumber(2027).get()).toMatchObject({type: 13, longMonths: [1, 4, 7, 10, 13]});
    expect(yearByNumber(2026).get()).toBe(cycle);
});

it('keeps the selected row at either end of the supported range', async () => {
    resetDocument('/ru/');
    const page = await mountPage('ru');
    const root = page.container;

    try {
        for (const year of [-3759, 6240]) {
            root.querySelector<HTMLInputElement>('#cycle-year')!.value = String(year);
            await page.act(() => root.querySelector<HTMLButtonElement>('.year-action')!.click());
            const rows = root.querySelectorAll('.neighbor-table tbody tr');
            expect(rows).toHaveLength(5);
            const active = rows[year < 0 ? 0 : 4]!;
            expect(active.getAttribute('aria-current')).toBe('true');
            expect(active.querySelector('th')?.textContent).toBe(String(year));
            expect(root.querySelector('.year-matrix [aria-current] th')?.textContent).toBe(String(yearType(calendar(year))));
        }
    } finally {
        await page.unmount();
    }
});

it('classifies all 10,000 years by the long months in the guide', () => {
    const counts = Array<number>(13).fill(0);

    for (let year = -3759; year <= 6240; year++) {
        const type = yearType(calendar(year));
        counts[type - 1] = counts[type - 1]! + 1;
    }

    expect(counts).toEqual([455, 453, 455, 451, 1821, 457, 452, 456, 2267, 306, 152, 453, 1822]);
});

it('opens the passport and guide independently with the selected year', async () => {
    resetDocument('/ru/');
    const page = await mountPage('ru');
    const root = page.container;
    const passport = root.querySelector<HTMLDialogElement>('#year-passport')!;
    const guide = root.querySelector<HTMLDialogElement>('#calendar-guide')!;

    try {
        for (const dialog of [passport, guide]) {
            dialog.showModal = () => { dialog.open = true; };
            dialog.close = () => { dialog.open = false; };
        }
        root.querySelector<HTMLInputElement>('#cycle-year')!.value = '2026';
        await page.act(() => root.querySelector<HTMLButtonElement>('#choose-cycle button')!.click());
        root.querySelector<HTMLButtonElement>('[aria-controls="year-passport"]')!.click();
        expect(passport.open).toBe(true);
        expect(guide.open).toBe(false);
        expect(passport.textContent).toContain('Козерог · 2026');
        expect(passport.textContent).toContain('Для тысяч поколений');
        expect(passport.textContent).toContain('11.12.2026');
        expect(passport.textContent).toContain('21.12.2026');
        passport.querySelector<HTMLElement>('dl')!.click();
        expect(passport.open).toBe(true);
        passport.click();
        expect(passport.open).toBe(false);
        root.querySelector<HTMLButtonElement>('[aria-controls="calendar-guide"]')!.click();
        expect(guide.open).toBe(true);
        expect(guide.querySelectorAll('details')).toHaveLength(9);
    } finally {
        await page.unmount();
    }
});

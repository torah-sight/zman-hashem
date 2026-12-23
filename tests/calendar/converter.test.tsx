/** @rstest-environment jsdom */
import {expect, it, rs} from '@rstest/core';
import {mountPage, resetDocument} from '../helpers/mountPage';

it('keeps today informational and navigates only from the converter', async () => {
    resetDocument('/ru/');
    const page = await mountPage('ru');
    const root = page.container;
    const dialog = root.querySelector('dialog')!;
    const show = rs.fn();
    dialog.showModal = show;
    dialog.close = rs.fn();
    const answer = () => root.querySelector('output')!.textContent;
    const form = (name: string) => root.querySelector<HTMLFormElement>(`form[name="${name}"]`)!;
    const submit = async (name: string, year: number, month: number | string, day: number) => {
        const source = form(name);
        for (const [field, value] of Object.entries({year, month, day})) {
            (source.elements.namedItem(field) as HTMLInputElement).value = String(value);
        }
        const arrow = root.querySelector<HTMLButtonElement>(`.date-arrow[form="from-${name}"]`)!;
        expect(arrow.textContent).toBe(name === 'civil' ? '↓' : '↑');
        await page.act(() => arrow.click());
    };

    try {
        const scroll = rs.spyOn(window, 'scrollBy').mockImplementation(() => {});
        rs.spyOn(window, 'requestAnimationFrame').mockImplementation(callback => { callback(0); return 1; });
        await page.act(() => root.querySelector<HTMLButtonElement>('.converter-toggle')!.click());
        expect(show).toHaveBeenCalledOnce();
        await submit('civil', 2026, 12, 11);
        expect(answer()).toContain('Кетер');
        expect(answer()).toContain('1/10');
        await submit('cycle', 2026, 'tail', 10);
        expect(answer()).toContain('20.12.2026');
        await submit('civil', 2026, 2, 31);
        expect(answer()).toContain('Проверьте');
        await submit('cycle', 2026, 1, 1);
        expect(answer()).toContain('21.12.2025');
        await page.act(() => { document.dispatchEvent(new Event('visibilitychange')); });
        const today = root.querySelector<HTMLElement>('.today-card')!;
        expect(today.tabIndex).toBe(-1);
        await page.act(() => today.click());
        expect(scroll).not.toHaveBeenCalled();
        rs.restoreAllMocks();
        const open = dialog.querySelector<HTMLButtonElement>('button:last-child[type="button"]')!;
        const field = form('civil').elements.namedItem('year') as HTMLInputElement;
        field.value = '1987';
        (form('civil').elements.namedItem('day') as HTMLInputElement).value = '3';
        (form('civil').elements.namedItem('month') as HTMLInputElement).value = '11';
        field.dispatchEvent(new Event('input', {bubbles: true}));
        let frame: FrameRequestCallback | undefined;
        rs.spyOn(window, 'requestAnimationFrame').mockImplementation(callback => { frame = callback; return 1; });
        rs.spyOn(window, 'scrollBy').mockImplementation(() => {});
        await page.act(() => open.click());
        frame?.(0);
        expect(dialog.close).toHaveBeenCalledOnce();
        expect(document.activeElement?.getAttribute('title')).toBe('03.11.1987');
    } finally {
        rs.restoreAllMocks();
        await page.unmount();
    }
});

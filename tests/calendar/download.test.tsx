/** @rstest-environment jsdom */
import {afterEach, expect, it, rs} from '@rstest/core';
import {mountPage, resetDocument} from '../helpers/mountPage';

const fonts = Object.getOwnPropertyDescriptor(document, 'fonts');

afterEach(() => {
    rs.restoreAllMocks();
    if (fonts) Object.defineProperty(document, 'fonts', fonts);
    else Reflect.deleteProperty(document, 'fonts');
});

it('скачивает показанный год без формы и освобождает временную разметку', async () => {
    resetDocument('/ru/');
    const page = await mountPage('ru');
    const root = page.container;
    const field = root.querySelector<HTMLInputElement>('#cycle-year')!;
    const year = field.value;
    const button = root.querySelector<HTMLButtonElement>('.calendar-tools > .year-action:last-child')!;
    const text = rs.fn();
    const save = rs.fn();
    const path = rs.fn();
    rs.stubGlobal('Path2D', class { constructor(data: string) { path(data); } });
    const context = {save: rs.fn(), restore: rs.fn(), translate: rs.fn(), scale: rs.fn(), beginPath: rs.fn(), roundRect: rs.fn(), fill: rs.fn(), stroke: rs.fn(), fillText: text};
    const canvas = HTMLCanvasElement.prototype;
    const error = rs.spyOn(window, 'alert').mockImplementation(() => {});
    Object.defineProperty(document, 'fonts', {value: {ready: Promise.resolve()}, configurable: true});
    const original = Range.prototype.getBoundingClientRect;
    Range.prototype.getBoundingClientRect = () => new DOMRect(0, 0, 50, 20);
    const getContext = rs.spyOn(canvas, 'getContext').mockReturnValue(context as unknown as CanvasRenderingContext2D);
    const encode = rs.spyOn(canvas, 'toBlob').mockImplementation((callback, type) => {
        expect(type).toBe('image/png');
        callback(new Blob(['png'], {type: 'image/png'}));
    });
    rs.spyOn(HTMLAnchorElement.prototype, 'click').mockImplementation(function (this: HTMLAnchorElement) {
        save(this.download);
    });
    const create = URL.createObjectURL;
    const revoke = URL.revokeObjectURL;
    URL.createObjectURL = () => 'blob:calendar';
    URL.revokeObjectURL = rs.fn();

    try {
        expect(root.querySelector('#calendar-guide')).toBeNull();
        root.querySelector<HTMLDialogElement>('#year-passport')!.open = true;
        field.value = '1987';
        expect(button.textContent).toBe('Скачать PNG');
        await page.act(() => button.click());
        expect(path).toHaveBeenCalledWith(root.querySelector('.cycle-title .zodiac-icon path')!.getAttribute('d'));
        expect(save).toHaveBeenCalledWith(`zman-hashem-${year}-ru.png`);
        const painted = text.mock.calls.map(call => call[0]);
        expect(painted.filter(value => value === root.querySelector('.year-name')?.textContent).length)
            .toBeGreaterThanOrEqual(2);
        expect(painted).toContain('И очищающий');
        expect(painted).toContain('Малхут');
        expect(painted).not.toContain('←');
        expect(painted).not.toContain('→');
        expect(painted).not.toContain('Как устроен календарь');
        expect(painted).not.toContain('Паспорт года');
        expect(painted).not.toContain('Сегодня');
        expect(painted).not.toContain('Конвертер дат');
        expect(painted).not.toContain('Печать');
        expect(painted).not.toContain('Скачать PNG');
        expect(document.querySelectorAll('main')).toHaveLength(1);
        expect(button.disabled).toBe(false);

        encode.mockImplementationOnce(callback => callback(null));
        await page.act(() => button.click());
        getContext.mockReturnValueOnce(null);
        await page.act(() => button.click());
        expect(error).toHaveBeenCalledTimes(2);
        expect(save).toHaveBeenCalledTimes(1);
        expect(button.disabled).toBe(false);
        expect(document.querySelectorAll('main')).toHaveLength(1);
    } finally {
        rs.unstubAllGlobals();
        URL.createObjectURL = create;
        URL.revokeObjectURL = revoke;
        if (original) Range.prototype.getBoundingClientRect = original;
        else Reflect.deleteProperty(Range.prototype, 'getBoundingClientRect');
        await page.unmount();
    }
});

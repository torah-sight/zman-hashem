import type {MouseEvent} from 'react';
import {DICTIONARIES} from '@/i18n/dictionary/DICTIONARIES';
import {isLocale} from '@/i18n/locale/isLocale';

/** Keep the poster readable on phones and below 16 MP at normal font sizes. */
const POSTER = {width: 1200, columns: 3, scale: 2, pixelLimit: 16_000_000, releaseMs: 30_000} as const;


/** Fixed poster geometry independent of the visitor's viewport. */
const posterStyle = `position:fixed;top:0;left:-${POSTER.width * 2}px;width:${POSTER.width}px;max-width:none`;

/** Always use three full-size columns for exported images. */
const posterColumns = `repeat(${POSTER.columns}, minmax(0, 1fr))`;

/**
 * Paint a text run at the position determined by the browser's layout engine.
 *
 * @param context - poster canvas
 * @param text - direct text child of the styled element
 * @param style - resolved typography
 * @param origin - top left corner of the calendar
 */
function paintText(context: CanvasRenderingContext2D, text: Text, style: CSSStyleDeclaration, origin: DOMRect): void {
    const range = document.createRange();
    range.selectNodeContents(text);
    const box = range.getBoundingClientRect();
    const value = text.data.trim();

    if (!value || !box.width) return;

    context.font = `${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
    context.fillStyle = style.color;
    context.direction = style.direction === 'rtl' ? 'rtl' : 'ltr';
    context.textAlign = 'center';
    context.textBaseline = 'middle';
    context.letterSpacing = style.letterSpacing === 'normal' ? '0px' : style.letterSpacing;
    context.fillText(value, box.left - origin.left + box.width / 2, box.top - origin.top + box.height / 2, box.width);
}

/**
 * Replay the inline zodiac path at its measured position and theme color.
 *
 * @param context - poster canvas
 * @param icon - sign in the cloned title
 * @param origin - calendar bounds
 */
function paintSign(context: CanvasRenderingContext2D, icon: SVGSVGElement, origin: DOMRect): void {
    const box = icon.getBoundingClientRect();
    const size = Number(icon.getAttribute('viewBox')!.split(' ')[2]);
    const path = icon.querySelector('path')!.getAttribute('d')!;

    context.save();
    context.translate(box.left - origin.left, box.top - origin.top);
    context.scale(box.width / size, box.height / size);
    context.lineCap = 'round';
    context.lineJoin = 'round';
    context.lineWidth = Number(icon.getAttribute('stroke-width'));
    context.strokeStyle = getComputedStyle(icon).color;
    context.stroke(new Path2D(path));
    context.restore();
}

/**
 * Draw the calendar's rounded boxes and text using the loaded local fonts.
 *
 * @param context - poster canvas
 * @param element - box in the detached copy of the page layout
 * @param origin - calendar bounds
 */
function paintBox(context: CanvasRenderingContext2D, element: Element, origin: DOMRect): void {
    if (element instanceof SVGSVGElement) return paintSign(context, element, origin);

    const style = getComputedStyle(element);
    const box = element.getBoundingClientRect();
    const radius = parseFloat(style.borderTopLeftRadius);
    const border = parseFloat(style.borderTopWidth);

    context.beginPath();
    context.roundRect(box.left - origin.left, box.top - origin.top, box.width, box.height, radius);
    context.fillStyle = style.backgroundColor;
    context.fill();

    if (border) {
        context.lineWidth = border;
        context.strokeStyle = style.borderTopColor;
        context.stroke();
    }

    for (const child of element.childNodes) {
        if (child instanceof Text) paintText(context, child, style, origin);
        if (child instanceof Element) paintBox(context, child, origin);
    }
}

/**
 * Render the whole year at a fixed width regardless of viewport and scroll.
 *
 * @param main - page content without the site header and footer
 */
function poster(main: HTMLElement): HTMLCanvasElement {
    const copy = main.cloneNode(true) as HTMLElement;
    const controls = copy.querySelectorAll('form, button, .calendar-tools, .today-card, .sticky-quality');

    for (const control of controls) control.remove();
    copy.setAttribute('aria-hidden', 'true');
    copy.inert = true;
    copy.style.cssText = posterStyle;
    copy.querySelector<HTMLElement>('.year-dock')!.style.display = 'contents';
    copy.querySelector<HTMLElement>('.year-summary')!.style.display = 'block';
    copy.querySelector<HTMLElement>('.cycle-navigation')!.style.display = 'block';
    copy.style.backgroundColor = getComputedStyle(main.parentElement!).backgroundColor;
    const grid = copy.querySelector<HTMLElement>('.calendar-cards')!;
    grid.style.gridTemplateColumns = posterColumns;
    document.body.append(copy);

    try {
        const bounds = copy.getBoundingClientRect();
        const scale = Math.min(POSTER.scale, Math.sqrt(POSTER.pixelLimit / (bounds.width * bounds.height)));
        const canvas = document.createElement('canvas');
        canvas.width = Math.ceil(bounds.width * scale);
        canvas.height = Math.ceil(bounds.height * scale);
        const context = canvas.getContext('2d');

        if (!context) throw new Error('Canvas unavailable');

        context.scale(scale, scale);
        paintBox(context, copy, bounds);
        return canvas;
    } finally {
        copy.remove();
    }
}

/**
 * Export the displayed year rather than an unsubmitted input value.
 *
 * @param event - download button click
 */
export async function downloadYear(event: MouseEvent<HTMLButtonElement>): Promise<void> {
    const button = event.currentTarget;
    const main = button.closest('main')!;
    button.disabled = true;

    try {
        await document.fonts.ready;
        const year = main.querySelector('.cycle-title bdi')!.textContent;
        const language = document.documentElement.lang;
        const canvas = poster(main);
        const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, 'image/png'));

        if (!blob) throw new Error('PNG encoding failed');

        const link = document.createElement('a');
        link.download = `zman-hashem-${year}-${language}.png`;
        link.href = URL.createObjectURL(blob);
        window.setTimeout(() => URL.revokeObjectURL(link.href), POSTER.releaseMs);
        link.click();
    } catch {
        const language = document.documentElement.lang;
        window.alert(DICTIONARIES[isLocale(language) ? language : 'en'].calendar.pngError);
    } finally {
        button.disabled = false;
    }
}

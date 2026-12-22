import {fromGregorian, RULE} from '@torah-sight/zman-hashem';
import {ATTRIBUTES} from '@/calendar/ATTRIBUTES';
import {dateLabel} from '@/calendar/dateLabel';
import {DICTIONARIES} from '@/i18n/dictionary/DICTIONARIES';
import type {TLocale} from '@/i18n/locale/TLocale';

/**
 * Describe a day independently of the year currently on screen.
 *
 * @param absoluteDay - day since the Unix epoch
 * @param locale - active interface language
 */
export function dayInfo(absoluteDay: number, locale: TLocale) {
    const date = new Date(absoluteDay * RULE.dayMs);
    const year = date.getUTCFullYear();
    const month = date.getUTCMonth() + 1;
    const day = date.getUTCDate();
    const cycle = fromGregorian(year, month, day);
    const {calendar, dates} = DICTIONARIES[locale];
    const attribute = cycle.month === null ? null : ATTRIBUTES[cycle.month - 1];
    const name = cycle.month === null ? calendar.sefirot[cycle.day - 1] : calendar.attributes[cycle.month - 1];
    const period = cycle.month === null ? dates.tail : `${dates.month} ${cycle.month}`;
    const weekday = date.toLocaleDateString(locale, {weekday: 'long', timeZone: 'UTC'});
    const sign = calendar.signs[cycle.sign];
    const civil = `${weekday} · ${dateLabel(absoluteDay)}`;
    const position = `${period} · ${dates.day} ${cycle.day}/${cycle.length} · ${sign} · ${cycle.endYear}`;

    return {year, month, day, cycle, name, attribute, civil, position};
}

import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {test} from 'node:test';
import {calendar, currentYear, fromGregorian, toGregorian} from '../src/index.ts';

const fixture = new URL('./reference.txt', import.meta.url);
const rows = readFileSync(fixture, 'utf8').trim().split(/\r?\n/).map(line => line.split(' ').map(Number));

/**
 * Checks absolute dates as well as durations.
 *
 * @param actual - calculated value
 * @param expected - astronomical reference value
 * @param label - year and event
 */
function withinDay(actual: number, expected: number, label: string) {
    assert.ok(Math.abs(actual - expected) <= 1, `${label}: ${actual} против ${expected}`);
}

test('10 000 знаков и 130 000 возвращений Луны без накопления ошибки', () => {
    assert.equal(rows.length, 10001);
    const patterns = new Set<string>();
    let previousEnd: number | undefined;
    let exactStarts = 0;
    let exactReturns = 0;

    for (let index = 0; index < 10000; index++) {
        const [year, start, mask, sign] = rows[index] as [number, number, number, number];
        const next = rows[index + 1]![1]!;
        const cycle = calendar(year);
        const label = String(year);

        assert.equal(year, index - 3759);
        assert.equal(cycle.endYear, year);
        assert.equal(cycle.sign, sign, label);
        assert.equal(cycle.months.length, 13);
        assert.ok([365, 366].includes(cycle.next - cycle.start));
        assert.equal(cycle.next - cycle.tailStart, 10);
        if (previousEnd !== undefined) assert.equal(cycle.start, previousEnd);
        withinDay(cycle.start, start, label);
        withinDay(cycle.next, next, label);
        withinDay(cycle.next - cycle.start, next - start, label);
        if (cycle.start === start) exactStarts++;

        let referenceDay = start;
        let cursor = cycle.start;
        const longMonths: number[] = [];

        for (const [offset, month] of cycle.months.entries()) {
            const length = 27 + ((mask >> offset) & 1);
            const name = `${year}/${offset + 1}`;

            assert.equal(month.month, offset + 1);
            assert.equal(month.start, cursor, name);
            assert.ok([27, 28].includes(month.length), name);
            if (month.length === 28) longMonths.push(month.month);
            cursor += month.length;
            referenceDay += length;
            withinDay(month.length, length, name);
            withinDay(cursor, referenceDay, name);
            if (cursor === referenceDay) exactReturns++;
        }

        patterns.add(longMonths.join(','));
        assert.equal(cursor, cycle.tailStart);
        withinDay(10, next - referenceDay, label);
        previousEnd = cycle.next;
    }

    if (previousEnd === rows[10000]![1]) exactStarts++;
    assert.equal(patterns.size, 13);
    assert.equal(exactStarts, 9937);
    assert.equal(exactReturns, 110998);
});

test('Козерог 2026: точные даты, месяцы и знак', () => {
    const cycle = calendar(2026);

    assert.equal(cycle.sign, 9);
    assert.deepEqual(cycle.months.map(month => month.start), [
        20443, 20470, 20498, 20525, 20553, 20580, 20607, 20634, 20662, 20689, 20716, 20744, 20771,
    ]);
    assert.equal(cycle.tailStart, 20798);
    assert.equal(cycle.next, 20808);
});

test('Переход в новый цикл по UTC, границы диапазона и год 0', () => {
    assert.equal(currentYear(new Date('2026-12-20T23:59:59Z')), 2026);
    assert.equal(currentYear(new Date('2026-12-21T00:00:00Z')), 2027);
    assert.equal(currentYear(new Date('-004000-01-01T00:00:00Z')), -3759);
    assert.equal(currentYear(new Date('6240-12-31T00:00:00Z')), 6240);
    assert.equal(currentYear(new Date('0000-06-01T00:00:00Z')), 0);
    for (const year of [-3760, 6241, 1.5, NaN, Infinity]) assert.throws(() => calendar(year), RangeError);
});

test('round trips across leap days, closing days and astronomical year zero', () => {
    for (const year of [-3759, -1, 0, 1, 42, 99, 1987, 2000, 2026, 2027, 6240]) {
        const cycle = calendar(year);

        for (let absolute = cycle.start; absolute < cycle.next; absolute++) {
            const date = new Date(absolute * 86_400_000);
            const civil = [date.getUTCFullYear(), date.getUTCMonth() + 1, date.getUTCDate()] as const;
            const converted = fromGregorian(...civil);
            const restored = toGregorian(year, converted.month, converted.day);

            assert.equal(converted.endYear, year);
            assert.equal(converted.month === null, absolute >= cycle.tailStart);
            assert.equal(converted.absoluteDay, absolute);
            assert.equal(restored.absoluteDay, absolute);
            assert.deepEqual([restored.year, restored.month, restored.day], civil);
        }
    }

    assert.equal(fromGregorian(2026, 12, 11).day, 1);
    assert.equal(fromGregorian(2026, 12, 20).day, 10);
    assert.equal(fromGregorian(2026, 12, 21).month, 1);
    assert.equal(fromGregorian(1987, 11, 3).month, 12);
    assert.throws(() => fromGregorian(2026, 2, 29), RangeError);
    assert.throws(() => fromGregorian(-3760, 1, 1), RangeError);
    assert.throws(() => fromGregorian(6240, 12, 31), RangeError);
    assert.throws(() => toGregorian(2026, 1, 28), RangeError);
    assert.throws(() => toGregorian(2026, null, 11), RangeError);
    assert.throws(() => toGregorian(2026, 14, 1), RangeError);
    assert.throws(() => toGregorian(2026, 2, 0), RangeError);
    assert.throws(() => toGregorian(2026, 2, 1.5), RangeError);
});

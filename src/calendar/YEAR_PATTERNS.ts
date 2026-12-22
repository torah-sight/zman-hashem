/** Long month numbers ordered by initial balance, common years first on ties. */
export const YEAR_PATTERNS: readonly (readonly number[])[] = [
    [4, 7, 10, 13],
    [3, 7, 10, 13],
    [3, 6, 10, 13],
    [3, 6, 9, 13],
    [3, 6, 9, 12],

    [2, 6, 9, 12],
    [2, 5, 9, 12],
    [2, 5, 8, 12],
    [2, 5, 8, 11],

    [2, 4, 8, 11],

    [1, 4, 8, 11, 13],
    [1, 4, 7, 11, 13],
    [1, 4, 7, 10, 13],
];

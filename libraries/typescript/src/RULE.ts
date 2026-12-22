/** The displayed year is the year the cycle ends. */
export const RULE = {
    /** First December start year in the reference data. */
    firstStart: -3760,

    /** Number of complete years checked. */
    years: 10_000,

    /** Start year of the reference Capricorn cycle. */
    epoch: 2025,

    /** December 21, 2025, in days since 1970-01-01. */
    epochDay: 20443,

    /** Days in a common year. */
    commonDays: 365,

    /** Number of months of Mercy. */
    months: 13,

    /** Days in a short month. */
    shortDays: 27,

    /** Number of closing days. */
    tailDays: 10,

    /** Parts added to the lunar counter each month. */
    partsPerMonth: 7,

    /** Parts per full day. */
    partsPerDay: 22,

    /** Milliseconds per UTC day. */
    dayMs: 24 * 60 * 60 * 1000,
} as const;

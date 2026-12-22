import type {IDictionary} from '@/i18n/dictionary/IDictionary';

/** English (US) strings. */
export const en: IDictionary = {
    meta: {
        title: 'Calendar of the Merciful One',
        description: '13 months of Mercy and 10 days of the Sefirot',
    },
    siteName: 'Calendar of the Merciful One',
    languageNav: 'Language',
    theme: {
        toDark: 'Switch to dark theme',
        toLight: 'Switch to light theme',
    },
    hero: {
        title: 'Calendar of the Merciful One',
        lead: '13 months of Mercy and 10 days of the Sefirot',
    },
    guide: {
        title: 'How the calendar works',
        chapters: [
            [
                'How to read the calendar',
                'Choose 2026. Capricorn runs from 21 December 2025 through 20 December 2026. The '
                    + 'number is the ending year. Capricorn is the sign the Moon occupied at the December '
                    + 'solstice that defines the cycle. It names the whole year, not a month.',
                'The large number in each cell is the day of the calendar month. The small date above '
                    + 'it is Gregorian. Read weeks from right to left: 1 is Sunday and ש is Shabbat. The 13 '
                    + 'months honor the attributes of Mercy. Ten days of the Sefirot follow, outside the '
                    + 'months.',
            ],
            [
                'Why thirteen months?',
                'Imagine a circle on which we mark the Moon’s position at the northern winter '
                    + 'solstice. The first month ends when the Moon returns to that mark. The second ends '
                    + 'at the next return. We follow position on the circle, not the phases of the Moon.',
                'One circuit takes about 27.32 days. Thirteen take about 355 days, leaving roughly '
                    + 'ten days until the next solstice. A fourteenth circuit would not fit.',
            ],
            [
                'Why a reference in Jerusalem?',
                'A lunar return happens at one instant, but a calendar needs a date. If midnight has '
                    + 'passed in one city but not in another, they give the same event different dates. We '
                    + 'saw this when comparing Moscow and Jerusalem.',
                'We chose one meridian for the world: 35.2354° east, near the Temple Mount in '
                    + 'Jerusalem. In the reference calculation each day begins at solar midnight there. The '
                    + 'meridian is a convention, not a claim about the Temple’s exact location.',
            ],
            [
                'From celestial events to a rule',
                'We first calculated dates from the motions of the Sun and Moon. Over 6,999 years we '
                    + 'found 94 combinations of month lengths and closing periods of 9, 10 or 11 days. Long '
                    + 'formulas reproduced them, and a compressed table stored them. Neither made it easy '
                    + 'to explain why one month was longer than another.',
                'We allowed each date to shift by at most one day and reserved exactly ten days for '
                    + 'the Sefirot. If the Moon returned on 14 February, the next month could start on the '
                    + '13th, 14th or 15th. A shift in the year start cannot add a second day of error. No '
                    + 'change of sign was allowed.',
            ],
            [
                'How long are the year and its months?',
                'Solstices are slightly more than 365 days apart. We add up the fractions. When they '
                    + 'make a whole day, the year has 366 days. Our first rule added 26 days every 107 '
                    + 'years. It drifted over longer spans, so the formula now accounts for the slow change '
                    + 'in the fraction.',
                'Thirteen months of 27 days plus ten closing days make 361. To reach 365 we need four '
                    + 'more days; for 366 we need five. So a common year has four 28-day months and a leap '
                    + 'year has five.',
            ],
            [
                'How the 7/22 rule works',
                'Divide a day into 22 parts. The fractional remainder of the solar calculation gives '
                    + 'the starting balance. Month one has 27 days in a common year and 28 in a leap year. '
                    + 'For months two through twelve, count seven parts for every elapsed month, including '
                    + 'the first. Every full 22 parts gives an extra day.',
                'Capricorn 2026 starts with 16 parts. After three months we have 16 + 3 × 7 = 37 '
                    + 'parts, one day and 15 parts. After four months we have 44 parts, exactly two days. '
                    + 'The new extra day makes month four long. Month thirteen ends ten days before the new '
                    + 'year.',
            ],
            [
                'Checking the dates and names',
                'The zodiac has twelve sectors of 30° each. To find the sign at the solstice, we '
                    + 'replaced the full calculation of lunar motion with three angles and five '
                    + 'corrections. They select the sector, not the precise longitude within it.',
                'We checked every ending year from −3759 through 6240, including year zero. All '
                    + '10,000 signs and 110,998 of 130,000 month boundaries matched. The other boundaries '
                    + 'differed by one day. Every date in Capricorn 2026 matched exactly.',
            ],
        ],
        patterns: '13 year patterns',
        legend: 'Each row is one pattern. Columns are months 1 to 13 from left to right. Filled '
            + 'circles mark the extra days. Rows 1–10 have four; rows 11–13 have five. The '
            + 'highlighted row matches the selected year.',
        pattern: 'Year pattern',
        nearby: 'Nearby years',
        zodiacColumn: 'Zodiac',
        dayColumn: 'Days',
        typeColumn: 'Type',
        attribute: 'Attribute of the year',
        mapping: 'A pattern describes the long months, not the Moon sign. We numbered patterns by the '
            + 'starting balance of the 7/22 counter. At 16 parts the common year comes before the '
            + 'leap year. In this calendar we associate each pattern with the attribute of Mercy of '
            + 'the same number. Taurus 2024 has pattern 5, but Taurus 2027 has pattern 13.',
        formulas: 'Show formulas',
        notation: 'The start year is one less than the selected ending year. floor rounds down and abs '
            + 'gives the absolute value. A dot marks decimals.',
        dates: 'Year and long months',
        zodiac: 'Moon sign',
        sectors: 'Angles are in degrees. Indices 0 to 11 run from Aries to Pisces. The wave function uses '
            + 'a smoothed parabola instead of a sine.',
        example: 'Selected cycle',
        longMonths: 'Months with 28 days',
    },
    dates: {
        today: 'Today',
        converter: 'Date converter',
        civil: 'Gregorian date',
        day: 'Day',
        month: 'Month',
        year: 'Year',
        cycle: 'Calendar of the Merciful One',
        tail: 'Days of the Sefirot',
        convert: 'Convert',
        close: 'Close',
        invalid: 'Check the date and calendar range.',
        openDate: 'Open in calendar',
        jump: 'Show in calendar',
    },
    calendar: {
        year: 'Ending year',
        open: 'Show',
        previous: 'Previous',
        next: 'Next',
        today: 'Current year',
        png: 'Download PNG',
        pngError: 'Could not save the calendar as PNG.',
        print: 'Print',
        days: 'days',
        month: 'Month',
        ending: 'Ten Sefirot',
        signs: [
            'Aries',
            'Taurus',
            'Gemini',
            'Cancer',
            'Leo',
            'Virgo',
            'Libra',
            'Scorpio',
            'Sagittarius',
            'Capricorn',
            'Aquarius',
            'Pisces',
        ],
        attributes: [
            'Lord',
            'Lord',
            'Almighty God',
            'Merciful',
            'Gracious',
            'Slow to Anger',
            'Abundant in Kindness',
            'And Truth',
            'Preserver of Kindness',
            'For Thousands of Generations',
            'Forgiver of Iniquity',
            'Transgression and Sin',
            'And He Cleanses',
        ],
        sefirot: [
            'Keter',
            'Chokhmah',
            'Binah',
            'Chesed',
            'Gevurah',
            'Tiferet',
            'Netzach',
            'Hod',
            'Yesod',
            'Malkhut',
        ],
    },
    software: 'Code',
    materials: 'Calendar materials',
    footer: 'An independent calendar. Use the Jewish calendar for religious observances.',
};

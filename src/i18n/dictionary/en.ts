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
    passport: {
        title: 'Year passport',
        measure: 'Measure of the year',
        duration: 'Length',
        start: 'Start of the year',
        end: 'End of the year',
        shortCount: '27-day months',
        longCount: '28-day months',
        firstClosing: 'First closing day · Keter',
        lastClosing: 'Last closing day · Malkhut',
        next: 'Next year starts',
    },
    guide: {
        introduction: 'The Calendar of the Merciful One honors the thirteen attributes of divine mercy. '
            + 'Each month invites us to reflect on one of them and how to express it in our '
            + 'relationships. The Sun and Moon provide the reference, but arithmetic rules set '
            + 'the dates. Across the 10,000 years checked, each date is within one day of its '
            + 'astronomical reference.',
        title: 'How the calendar works',
        chapters: [
            [
                'The structure of a year',
                'The year begins in December, near the solstice. It takes its name from the zodiac '
                    + 'sign occupied by the Moon at the solstice. Its number is the Gregorian year in which '
                    + 'it ends.',
                'Each of the 13 months honors one of the 13 attributes of divine mercy. The year '
                    + 'closes with 10 days dedicated to the ten Sefirot. These days fall outside the '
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
                'To give everyone the same dates we chose the meridian of the Temple Mount in '
                    + 'Jerusalem, 35.2354° east. In the reference calculation each day begins when the Sun '
                    + 'reaches the lowest point of its daily path there. This is solar midnight, which need '
                    + 'not coincide with midnight on a local clock.',
            ],
            [
                'From celestial events to a rule',
                'We first calculated dates from the motions of the Sun and Moon. Over 6,999 years we '
                    + 'found 94 combinations of month lengths and closing periods of 9, 10 or 11 days. Long '
                    + 'formulas reproduced them, and a compressed table stored them. Neither made it easy '
                    + 'to explain why one month was longer than another.',
                'We allowed a difference of at most one day and set aside exactly ten days for the '
                    + 'Sefirot. If the Moon returned on 14 February, the next month could start on the '
                    + '13th, 14th or 15th. The sign still comes from the instant of the solstice. If the '
                    + 'Moon was in Capricorn then, the year remains Capricorn even if its starting date '
                    + 'shifts by a day.',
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
                'Why 7 and 22? A lunar circuit takes about 27 days plus a third. We approximate that '
                    + 'fraction with 7 parts out of 22. The first month lasts 27 days in a common year and '
                    + '28 in a leap year. For months two through twelve, add 7 parts to the initial balance '
                    + 'for every elapsed month, including the first.',
                'For Capricorn 2026 the solar formula gives 492.7273405. Take the fraction: 0.7273405 '
                    + '× 22 = 16.001491. Round down to 16 parts. After three months there are 16 + 3 × 7 = '
                    + '37 parts, one full day and 15 parts. After four months there are 44 parts, exactly '
                    + 'two days. Month four therefore gets a 28th day. The final ten days fall outside '
                    + 'month thirteen.',
            ],
            [
                'Checking the dates and names',
                'To name the year we only need to know which of the twelve sectors of the zodiac '
                    + 'contains the Moon at the solstice. Capricorn, for example, spans 270° to just below '
                    + '300°. See “Show formulas” below for the calculation from the year alone. It '
                    + 'determines the sign, not the precise position within it.',
                'We checked every ending year from −3759 through 6240, including year zero. All '
                    + '10,000 signs and 110,998 of 130,000 month boundaries matched. The other boundaries '
                    + 'differed by one day. Every date in Capricorn 2026 matched exactly.',
            ],
        ],
        patterns: '13 year patterns',
        leapYears: 'Leap years · 366 days',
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

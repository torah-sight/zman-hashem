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
                'The Sun sets the year, the Moon sets the months',
                'We began with ephemerides, records of celestial motion. AstroPort found the December '
                    + 'solstice, when the Sun reaches 270° of longitude. We recorded the Moon’s longitude at '
                    + 'that instant. Its zodiac sign gave the new year its name.',
                'Each month ended when the Moon returned to that longitude. This takes about 27.32 days, '
                    + 'not the interval between new moons. After 13 returns, 9 to 11 days remained until the '
                    + 'next solstice.',
            ],
            [
                'One calendar for the whole Earth',
                'The solstice happens at one instant, but two cities on opposite sides of local midnight '
                    + 'may assign it different dates. We first compared Moscow and Jerusalem. Then we chose a '
                    + 'single reference: the meridian of the Temple Mount in Jerusalem, 35.2354° east.',
                'Reference days begin at local solar midnight on that meridian. This is a convention, '
                    + 'not a claim about the precise location of the Temple. The calendar shows the same dates '
                    + 'wherever you open it.',
            ],
            [
                'From 94 year patterns to 13',
                'The first 6,999 years yielded 94 combinations of month lengths and closing days. We '
                    + 'first reproduced them with long series of periodic corrections, then packed dates and '
                    + 'signs into 3,612 bytes. A table, however, could not easily explain why one month was '
                    + 'longer than another.',
                'We changed one requirement. Each boundary may differ from its astronomical date by at '
                    + 'most one day. If the start of the year has already shifted, a second day of error is '
                    + 'not allowed. The name must always match.',
            ],
            [
                'Why a year has 365 or 366 days',
                'Our anchor is Capricorn, beginning on 21 December 2025. The page labels it by its '
                    + 'ending year, 2026. Every date in that cycle is exact. Our first rule added 26 days '
                    + 'every 107 years. Over a longer interval it drifted away from the solstices, so we '
                    + 'replaced the fixed average with a gradual correction.',
                'When the whole part of the solar counter increases by one, the year has 366 days. '
                    + 'Otherwise it has 365. We reserve the final 10 days for the ten Sefirot. That leaves 355 '
                    + 'or 356 days for the 13 months of Mercy. Starting with 27 days each leaves 4 or 5 extra '
                    + 'days to distribute.',
            ],
            [
                'Which months get the extra days?',
                'Express the solar remainder in 22 parts of a day. Month one has 27 days in a common '
                    + 'year and 28 in a leap year. For boundaries two through twelve add 7 parts to the '
                    + 'initial remainder for each elapsed month, including the first. Each full 22 parts '
                    + 'counts as an extra day. When the count rises the month is long.',
                'Capricorn 2026 starts with 16 parts. After three months we have 16 + 3 × 7 = 37 parts; '
                    + 'after four we have 44. That makes two full days instead of one, so month four is long. '
                    + 'Month thirteen ends exactly 10 days before the next year.',
            ],
            [
                'How the year gets its name',
                'The name depends on the Moon at the instant of the solstice, not on a rounded date. We '
                    + 'divided the circle into 12 signs of 30°. For the site we fitted three angles and five '
                    + 'arithmetic corrections. They select a sign, not a precise lunar longitude.',
                'We compared 10,000 cycles with AstroPort. All 10,000 names and 110,998 of 130,000 month '
                    + 'boundaries matched exactly. The remaining boundaries differed by one day. We found 13 '
                    + 'patterns of long months. The checked ending years run from −3759 to 6240, including '
                    + 'year zero.',
            ],
        ],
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

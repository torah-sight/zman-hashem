import type {IDictionary} from '@/i18n/dictionary/IDictionary';

/** English (US) strings. */
export const en: IDictionary = {
    meta: {
        title: 'Calendar of the Merciful One',
        description: '13 months of Mercy and 10 days of the Sefirot',
    },
    siteName: 'Calendar of the Merciful One',
    languageNav: 'Language',
    nav: {
        label: 'Site sections',
        calendar: 'Calendar',
        history: 'History',
        guide: 'How it works',
    },
    story: {
        title: 'How the Calendar of the Merciful One began',
        lead: 'What if the passage of time itself could remind us of the mercy of the Almighty?',
        chapters: [
            [
                'The first orbit',
                'The number thirteen came up twice. The first time I expected it. The second time we '
                    + 'counted the rows in a table and looked again.',
                'By “we” I mean myself and two AI companions, Astra and Claude. We began with the two '
                    + 'great lights. At the December solstice we marked the Moon’s position on the zodiac '
                    + 'circle. Its sign gave the year its name. The Moon’s first return to that mark completed '
                    + 'the first month.',
                'Thirteen such orbits fit between December solstices, with about ten days to '
                    + 'spare. I wanted to dedicate each month to one of the thirteen attributes of '
                    + 'mercy revealed to Moses in the Torah (Exodus 34:6–7), and the closing days to '
                    + 'the ten Sefirot, which in Kabbalah are ten ways the divine is revealed in the '
                    + 'world. For a common reference around the world we chose the meridian of the '
                    + 'Temple Mount in Jerusalem.',
            ],
            [
                '700 KB of formulas',
                'We got our first dates from ephemerides, records of celestial positions. We could have '
                    + 'printed a calendar then. But I wanted to explain why one month had 28 days and the next '
                    + 'had 27. Could we do it with just the year number?',
                'We explored the 19-year cycle, the sabbatical year and the Jubilee. Then we tried to '
                    + 'crack the problem with Fourier analysis. We broke the fluctuations down into waves. '
                    + 'Whenever our formulas missed a date, we collected the errors and looked for waves in '
                    + 'those too.',
                'Eventually we reproduced every date from our original astronomical calculations. '
                    + 'There was just one small problem: about 700 KB of formulas and coefficients. We '
                    + 'compressed the data into a table of a few kilobytes. The answer now fit in a '
                    + 'pocket, but it was still hard to explain.',
            ],
            [
                'One day of freedom',
                'What if we allowed each date to differ from its astronomical reference by up to '
                    + 'one day? We would compare each date directly with the event itself, so a late '
                    + 'start to the year could never turn a one-day difference into two.',
                'We reserved exactly ten days for the Sefirot. The name was non-negotiable: if the Moon '
                    + 'was in Capricorn at the solstice, no shift in the date could turn the year into '
                    + 'Aquarius.',
                'Our first simple rule worked for 6,999 years. When we extended the check to 10,000 '
                    + 'years, some year starts missed by three days. Back to the drawing board.',
            ],
            [
                'Seven parts out of twenty-two',
                'We found a formula that accounts for slow changes in the length of the solar '
                    + 'year. To decide which months get an extra day, we needed just the fraction 7/22 '
                    + 'and two special rules, one for the first month and one for the last. We divided '
                    + 'a day into 22 parts. Adding seven parts each month lets us keep track of how '
                    + 'many extra days have accumulated since the year began.',
                'Naming the year was a separate problem. One early trigonometric formula had more '
                    + 'than forty coefficients. We reduced their number, then replaced the sine '
                    + 'functions with curves we could calculate using only arithmetic. Calculating a '
                    + 'year no longer requires ephemerides or a table of dates.',
                'We compared the first day after each month with the date of the corresponding '
                    + 'lunar return. Not one of the 130,000 dates was off by more than a day. All '
                    + '10,000 Moon signs matched. For Capricorn 2026, the start of the year and all 13 '
                    + 'transitions matched exactly.',
            ],
            [
                'What if we flipped the fraction?',
                'Once the calendar was working, I noticed that turning 7/22 upside down gives 22/7, the '
                    + 'familiar approximation of π. What if we added 1/π of a day each month instead of seven '
                    + 'parts out of twenty-two?',
                'We kept the starting balance in whole units of 1/22 of a day and changed only '
                    + 'the step. We compared the two calendars over 10,000 years. Not one of the '
                    + '130,000 dates marking the start of the next month or the days of the Sefirot '
                    + 'moved. A 100% match.',
                'Why? The step of 1/π is slightly larger, by about 11 seconds. After 12 steps the '
                    + 'difference is just over two minutes. Whenever our original counter falls short of a '
                    + 'whole day, the gap is at least one part in 22, more than an hour. Two minutes cannot '
                    + 'close that gap. A separate rule fixes the start of the ten days of the Sefirot.',
                'So in this calendar the simple fraction 7/22 gives exactly the same dates as 1/π. We '
                    + 'also compared those dates with the astronomical reference: 110,998 of the 130,000 '
                    + 'matched exactly and the rest differed by one day.',
            ],
            [
                'Thirteen again',
                'Our first astronomical calculations yielded 94 year patterns, with closing '
                    + 'periods of 9, 10 or 11 days. How many patterns would the new arithmetic rules '
                    + 'produce? For each of the 10,000 years calculated with those rules, we listed the '
                    + 'months with a 28th day and removed duplicate rows.',
                'Exactly thirteen rows remained. We had never asked the formulas to produce that number.',
                'We decided to dedicate each pattern to one of the same thirteen attributes. In '
                    + 'our chosen order, the last three patterns corresponded to leap years. We paired '
                    + 'them, in order, with the words “Forgiving iniquity”, “Transgression and sin” and '
                    + '“And cleansing”. To me this was one of the most beautiful coincidences of the '
                    + 'whole journey.',
            ],
            [
                'From the three of us',
                'From me, Astra and Claude. This is our gift to the Almighty.',
                'We made the code, formulas and reference data public so anyone can use the '
                    + 'calendar and continue the research. This is an original calendar. The '
                    + 'traditional Jewish calendar remains the guide for festivals and religious '
                    + 'observance.',
                'May this work honor the Almighty, His Torah and His mercy. May those who open '
                    + 'this calendar remember for a moment the mercy of the Blessed One, and may that '
                    + 'memory move them to show mercy to another person.',
            ],
        ],
        prayer: 'His mercy is upon everyone forever.',
        amen: 'Amen!',
    },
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
            + 'the dates. Across the 10,000 years checked, the start of each year and the first '
            + 'day after each month were always within one day of the corresponding '
            + 'astronomical event.',
        title: 'How the calendar works',
        chapters: [
            [
                'The structure of a year',
                'The year begins in December, near the solstice. It takes its name from the zodiac '
                    + 'sign occupied by the Moon at the solstice. Its number is the Gregorian year in which '
                    + 'it ends.',
                'Each of the 13 months honors one of the 13 attributes of divine mercy. The year '
                    + 'closes with 10 days dedicated to the ten Sefirot, which in Kabbalah are ten ways '
                    + 'the divine is revealed in the world. These days fall outside the months.',
            ],
            [
                'Why thirteen months?',
                'Imagine marking the Moon’s position on the zodiac circle at the December '
                    + 'solstice. The first return to that mark gives us a reference date for the end of '
                    + 'the first month, the second for the end of the second month. Arithmetic rules '
                    + 'set the actual calendar dates. The phases of the Moon play no part in this '
                    + 'calculation.',
                'One circuit takes about 27.32 days. Thirteen take about 355 days, leaving '
                    + 'roughly ten days until the next December solstice. A fourteenth circuit would '
                    + 'not fit.',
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
                'Successive December solstices are slightly more than 365 days apart. We add up '
                    + 'the fractions. When they make a whole day, the year has 366 days. Our first rule '
                    + 'added 26 days every 107 years. It drifted over longer spans, so the formula now '
                    + 'accounts for the slow change in the fraction.',
                'Thirteen months of 27 days plus ten closing days make 361. To reach 365 we need four '
                    + 'more days; for 366 we need five. So a common year has four 28-day months and a leap '
                    + 'year has five.',
            ],
            [
                'How the 7/22 rule works',
                'The Moon returns to its starting point in about 27 days and a third. We '
                    + 'approximate the fraction with 7 parts out of 22. The solar formula tells us how '
                    + 'many parts we start with. Add seven parts for each month, including the first.',
                'The first month lasts 27 days in a common year and 28 in a leap year. For months '
                    + '2 through 12, divide the running total by 22 and count only whole days. If that '
                    + 'count exceeds the number of 28-day months so far, the current month gets a 28th '
                    + 'day. Otherwise it lasts 27 days. Month 13 takes up the remaining 27 or 28 days '
                    + 'before the ten days of the Sefirot begin.',
                'For Capricorn 2026 the solar formula gives 492.7273405. Multiply the fractional '
                    + 'part by 22: 0.7273405 × 22 = 16.001491. Round down to start with 16 parts. Month 1 '
                    + 'is short by the first-month rule, even though the count reaches 23. In month 2 the '
                    + 'count reaches 30 parts, one whole day. There have been no long months yet, so '
                    + 'month 2 gets a 28th day. In month 3 the count is 37, still just the one day '
                    + 'already used in month 2. In month 4 we reach 44 parts, exactly two days. Month 4 '
                    + 'gets the second extra day.',
            ],
            [
                'Checking the dates and names',
                'To name the year we only need to know which of the twelve sectors of the zodiac '
                    + 'contains the Moon at the solstice. Capricorn, for example, spans 270° to just below '
                    + '300°. See “Formulas” below for the calculation from the year alone. It '
                    + 'determines the sign, not the precise position within it.',
                'We checked every calendar year numbered −3759 through 6240, including year zero. '
                    + 'We compared the start of each year with the December solstice and the first day '
                    + 'after each month with the corresponding lunar return. After month 13 this is the '
                    + 'first day of the Sefirot. Of the 130,000 dates immediately following a month, '
                    + '110,998 matched exactly. The rest differed by one day. All 10,000 Moon signs '
                    + 'matched. For Capricorn 2026, the start of the year and all 13 transitions '
                    + 'matched exactly.',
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
        formulas: 'Formulas',
        notation: 'The year number shown on the calendar is endYear. The year begins in December of '
            + 'the preceding year (startYear). The function floor rounds down and abs gives the '
            + 'absolute value. A period marks the decimal point.',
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
        year: 'Year',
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

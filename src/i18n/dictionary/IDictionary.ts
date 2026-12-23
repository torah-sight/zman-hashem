/** Every interface string of the page; each locale must provide all of them. */
export interface IDictionary {
    /** Document head. */
    readonly meta: {
        /** The `<title>` text. */
        readonly title: string;
        /** The meta description. */
        readonly description: string;
    };
    /** Site name shown in the header. */
    readonly siteName: string;
    /** Accessible name of the language switcher. */
    readonly languageNav: string;
    /** Section navigation. */
    readonly nav: {
        /** Navigation landmark. */
        readonly label: string;
        /** Year grid. */
        readonly calendar: string;
        /** Origin story. */
        readonly history: string;
        /** Calendar rules. */
        readonly guide: string;
    };
    /** Author's account. */
    readonly story: {
        /** Page title. */
        readonly title: string;
        /** Opening question. */
        readonly lead: string;
        /** Section headings and paragraphs. */
        readonly chapters: readonly (readonly [string, ...string[]])[];
        /** Prayer translation. */
        readonly prayer: string;
        /** Closing response. */
        readonly amen: string;
    };
    /** Theme toggle labels. */
    readonly theme: {
        /** Label when the light theme is on. */
        readonly toDark: string;
        /** Label when the dark theme is on. */
        readonly toLight: string;
    };
    /** Main section. */
    readonly hero: {
        /** Page heading. */
        readonly title: string;
        /** Lead paragraph. */
        readonly lead: string;
    };
    /** Selected year summary. */
    readonly passport: {
        /** Dialog title. */
        readonly title: string;
        /** Attribute of the pattern. */
        readonly measure: string;
        /** Year length. */
        readonly duration: string;
        /** First day. */
        readonly start: string;
        /** Last day. */
        readonly end: string;
        /** Short month count. */
        readonly shortCount: string;
        /** Long month count. */
        readonly longCount: string;
        /** First day of the Sefirot. */
        readonly firstClosing: string;
        /** Last day of the Sefirot. */
        readonly lastClosing: string;
        /** Start of the following year. */
        readonly next: string;
    };
    /** Calendar history and worked example. */
    readonly guide: {
        /** Introductory paragraph. */
        readonly introduction: string;
        /** Main disclosure label. */
        readonly title: string;
        /** Headings and paragraphs in reading order. */
        readonly chapters: readonly (readonly [string, ...string[]])[];
        /** Heading for the year patterns. */
        readonly patterns: string;
        /** Heading for 366-day patterns. */
        readonly leapYears: string;
        /** How to read the rows, columns and circles. */
        readonly legend: string;
        /** Year pattern label. */
        readonly pattern: string;
        /** Nearby cycles. */
        readonly nearby: string;
        /** Moon sign column. */
        readonly zodiacColumn: string;
        /** Short pattern label. */
        readonly typeColumn: string;
        /** Length of the year in days. */
        readonly dayColumn: string;
        /** Attribute of the year. */
        readonly attribute: string;
        /** How the attributes are assigned. */
        readonly mapping: string;
        /** Caption for the optional mathematical details. */
        readonly formulas: string;
        /** Calendar model notation. */
        readonly notation: string;
        /** Year and month formula heading. */
        readonly dates: string;
        /** Sign formula heading. */
        readonly zodiac: string;
        /** Explanation of the classification step. */
        readonly sectors: string;
        /** Worked example for the selected cycle. */
        readonly example: string;
        /** Long month numbers. */
        readonly longMonths: string;
    };
    /** Current day and bidirectional date conversion. */
    readonly dates: {
        /** Today label. */
        readonly today: string;
        /** Converter label. */
        readonly converter: string;
        /** Civil label. */
        readonly civil: string;
        /** Day label. */
        readonly day: string;
        /** Month label. */
        readonly month: string;
        /** Year label. */
        readonly year: string;
        /** Cycle label. */
        readonly cycle: string;
        /** Tail label. */
        readonly tail: string;
        /** Convert label. */
        readonly convert: string;
        /** Close label. */
        readonly close: string;
        /** Invalid label. */
        readonly invalid: string;
        /** Navigate to the conversion result. */
        readonly openDate: string;
    };
    /** Calendar labels. */
    readonly calendar: {
        /** Open the selected year. */
        readonly open: string;

        /** Cycle end year. */
        readonly year: string;
        /** Previous cycle. */
        readonly previous: string;
        /** Next cycle. */
        readonly next: string;
        /** Current cycle. */
        readonly today: string;
        /** Print action. */
        readonly print: string;

        /** Download a poster without navigation controls. */
        readonly png: string;

        /** PNG encoding failure. */
        readonly pngError: string;
        /** Unit for day counts. */
        readonly days: string;
        /** Month number label. */
        readonly month: string;
        /** Closing days. */
        readonly ending: string;
        /** Signs from Aries to Pisces. */
        readonly signs: readonly string[];
        /** Meanings of the attributes. */
        readonly attributes: readonly string[];
        /** Names of the Sefirot. */
        readonly sefirot: readonly string[];
    };
    /** Software license label. */
    readonly software: string;

    /** Calendar content license label. */
    readonly materials: string;

    /** Footer note. */
    readonly footer: string;
}

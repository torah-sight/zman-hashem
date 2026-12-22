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

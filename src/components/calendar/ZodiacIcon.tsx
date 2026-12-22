import {AntiHookComponent} from '@react-carburetor/core';

/** Original monoline paths in zodiac order on a 32-unit square. */
const paths = [
    // Aries
    'M9 16C2 15 2 5 8 5C15 5 16 18 16 27C16 18 17 5 24 5C30 5 30 15 23 16',
    // Taurus
    'M4 5C8 5 8 12 16 12S24 5 28 5M16 12a8 8 0 1 0 0 16a8 8 0 1 0 0-16',
    // Gemini
    'M6 5Q16 9 26 5M6 27Q16 23 26 27M11 6.5V25.5M21 6.5V25.5',
    // Cancer
    'M27 9C18 3 5 8 5 14a4.5 4.5 0 1 0 9 0a4.5 4.5 0 1 0-9 0'
        + 'M5 23C14 29 27 24 27 18a4.5 4.5 0 1 0-9 0a4.5 4.5 0 1 0 9 0',
    // Leo
    'M13 20a4.5 4.5 0 1 1-9 0a4.5 4.5 0 1 1 9 0C13 16 9 14 9 10C9 1 25 2 25 11C25 17 16 26 23 27Q26 27 28 24',
    // Virgo
    'M3 6Q6 6 6 11V22M6 11C6 4 13 4 13 10V22M13 11C13 4 20 4 20 10V19Q20 25 27 28M16 27C28 22 31 7 24 12L20 17',
    // Libra
    'M4 25H28M4 20H12A7 7 0 1 1 20 20H28',
    // Scorpio
    'M3 6Q6 6 6 11V22M6 11C6 4 13 4 13 10V22M13 11C13 4 20 4 20 10V21Q20 29 28 23M23 22L28 23L27 28',
    // Sagittarius
    'M5 27L26 6M15 6H26V17M6 15L17 26',
    // Capricorn
    'M3 7Q6 4 8 9L12 22L17 6Q20 2 20 9V21C20 29 29 27 28 21C27 15 19 17 17 23Q15 28 10 28',
    // Aquarius
    'M3 14L10 9L13 14L20 9L23 14L29 9M3 23L10 18L13 23L20 18L23 23L29 18',
    // Pisces
    'M6 5Q17 16 6 27M26 5Q15 16 26 27M5 16H27',
] as const;

/** Sign index from the calendar library. */
interface IZodiacIconProps {
    /** Aries is zero. */
    readonly sign: number;
}

/** Decorative icon next to the localized sign name. */
export class ZodiacIcon extends AntiHookComponent<IZodiacIconProps> {
    /** Use the same vector path for the page, print and PNG. */
    public override render() {
        return (
            <svg className="zodiac-icon" viewBox="0 0 32 32" aria-hidden="true" fill="none" stroke="currentColor"
                strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" data-sign={this.props.sign}>
                <path d={paths[this.props.sign]} />
            </svg>
        );
    }
}

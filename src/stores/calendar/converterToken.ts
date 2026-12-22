import {Carburetor, carburetorToken} from '@react-carburetor/core';

/** The last conversion drives both inputs. */
interface IConversion {
    /** UTC day or null before opening. */
    day: number | null;
    /** Refresh both fields even when submitting the same day. */
    revision: number;
    /** Invalid input stays editable. */
    invalid: boolean;
}

/**
 * Preserve the last successful answer for corrections.
 *
 * @param draft - form state
 * @param day - converted UTC day or null on error
 */
function assignDay(draft: IConversion, day: number | null): void {
    draft.invalid = day === null;
    if (day !== null) {
        draft.day = day;
        draft.revision++;
    }
}

/** Local to the page, independent of year navigation. */
class Converter extends Carburetor<IConversion> {
    /**
     * Record a conversion attempt.
     *
     * @param day - UTC day or null on error
     */
    public setDay(day: number | null): void {
        this.update(assignDay, day);
    }
}

/** Start without a result on the server. */
function createConverter(): Converter {
    return new Converter({day: null, invalid: false, revision: 0});
}

/** Scope token for the dialog. */
export const converterToken = carburetorToken(createConverter, 'date-converter');

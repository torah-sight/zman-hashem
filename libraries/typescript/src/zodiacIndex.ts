import {RULE} from './RULE.ts';

const halfSpanYears = RULE.years / 2;
const centerYear = RULE.firstStart + halfSpanYears;
const fullTurnDegrees = 360;
const signCount = 12;
const sectorDegrees = fullTurnDegrees / signCount;

/** Phase coefficients in degrees, lowest power first. */
const ARITHMETIC_ANGLES = {
    meanLongitude: [253.058, 662922.69, -18.328, -14.745, 1, 2],
    moonAnomaly: [95, 459471.5, 7, -15],
    latitudeArgument: [200, 759608],
} as const;

/** Amplitudes fitted to the parabolic wave. */
const ARITHMETIC_WEIGHTS = {
    center: 6.273,
    evection: 1.32,
    variation: -0.72,
    doubleAnomaly: 0.198,
    doubleLatitude: -0.12,
} as const;

const halfTurnDegrees = fullTurnDegrees / 2;
const peakPhase = 0.5;
const peakHeight = peakPhase * (1 - peakPhase);
const smoothingWeight = 0.21;

/**
  * Arithmetic wave with a peak amplitude of one.
  *
  * @param degrees - angle in degrees
  */
function arithmeticWave(degrees: number) {
    const turns = Math.floor((degrees + halfTurnDegrees) / fullTurnDegrees);
    const phase = (degrees - turns * fullTurnDegrees) / halfTurnDegrees;
    const parabola = phase * (1 - Math.abs(phase)) / peakHeight;
    const correction = smoothingWeight * (Math.abs(parabola) - 1);

    return parabola * (1 + correction);
}


/**
 * Evaluates a polynomial with the constant term listed first.
 *
 * @param coefficients - weights in degrees
 * @param normalizedYear - year relative to the series midpoint
 */
function angle(coefficients: readonly number[], normalizedYear: number): number {
    let result = 0;

    for (let index = coefficients.length - 1; index >= 0; index--) {
        result = result * normalizedYear + coefficients[index]!;
    }

    return result;
}

/**
 * Sign index from Aries to Pisces, not a longitude measurement.
 *
 * @param startYear - year of the December solstice
 */
export function zodiacIndex(startYear: number): number {
    const normalizedYear = (startYear - centerYear) / halfSpanYears;
    const meanLongitude = angle(ARITHMETIC_ANGLES.meanLongitude, normalizedYear);
    const moonAnomaly = angle(ARITHMETIC_ANGLES.moonAnomaly, normalizedYear);
    const latitudeArgument = angle(ARITHMETIC_ANGLES.latitudeArgument, normalizedYear);
    const doubleLongitude = 2 * meanLongitude;
    const center = ARITHMETIC_WEIGHTS.center * arithmeticWave(moonAnomaly);
    const evection = ARITHMETIC_WEIGHTS.evection * arithmeticWave(moonAnomaly - doubleLongitude);
    const variation = ARITHMETIC_WEIGHTS.variation * arithmeticWave(doubleLongitude);
    const anomaly = ARITHMETIC_WEIGHTS.doubleAnomaly * arithmeticWave(2 * moonAnomaly);
    const latitude = ARITHMETIC_WEIGHTS.doubleLatitude * arithmeticWave(2 * latitudeArgument);
    const score = meanLongitude + center + evection + variation + anomaly + latitude;
    const position = score - fullTurnDegrees * Math.floor(score / fullTurnDegrees);

    return Math.floor(position / sectorDegrees);
}

export declare const mod: (n: number, d: number) => number;
export declare function deltaT(y: number): number;
/** Apparent geocentric solar longitude, true equinox of date, degrees. */
export declare function solarLongitude(ms: number): number;
/** Bracketed root in January-based chronological order, internal adjacent years allowed. */
export declare function termInstant(year: number, index: number): number;

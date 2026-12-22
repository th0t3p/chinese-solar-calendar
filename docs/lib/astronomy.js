import earth from './vendor/earth.js?v=ea943a31c552';
import nutationTerms from './vendor/nutation.js?v=ea943a31c552';
const RAD = Math.PI / 180;
export const mod = (n, d) => ((n % d) + d) % d;
const poly = (x, ...c) => c.reduceRight((v, a) => v * x + a, 0);
// Espenak/Meeus historical and forecast TT-UT1 model. Future UTC is not knowable.
export function deltaT(y) {
    if (y < 1900)
        return poly(y - 1860, 7.62, .5737, -.251754, .01680668, -.0004473624, 1 / 233174);
    if (y < 1920)
        return poly(y - 1900, -2.79, 1.494119, -.0598939, .0061966, -.000197);
    if (y < 1941)
        return poly(y - 1920, 21.20, .84493, -.076100, .0020936);
    if (y < 1961)
        return poly(y - 1950, 29.07, .407, -1 / 233, 1 / 2547);
    if (y < 1986)
        return poly(y - 1975, 45.45, 1.067, -1 / 260, -1 / 718);
    if (y < 2005)
        return poly(y - 2000, 63.86, .3345, -.060374, .0017275, .000651814, .00002373599);
    if (y < 2050)
        return poly(y - 2000, 62.92, .32217, .005589);
    return -20 + 32 * ((y - 1820) / 100) ** 2 - .5628 * (2150 - y);
}
function series(data, t) {
    return Object.entries(data).reduce((s, [k, terms]) => s + t ** Number(k) * terms.reduce((a, [v, b, c]) => a + v * Math.cos(b + c * t), 0), 0);
}
/** Apparent geocentric solar longitude, true equinox of date, degrees. */
export function solarLongitude(ms) {
    const date = new Date(ms);
    const y = date.getUTCFullYear() + (date.getUTCMonth() + .5) / 12;
    const jde = ms / 86400000 + 2440587.5 + deltaT(y) / 86400;
    const T = (jde - 2451545) / 36525;
    const t = T / 10;
    const lon = series(earth.L, t) / RAD + 180;
    const r = series(earth.R, t);
    const args = [
        poly(T, 297.85036, 445267.11148, -.0019142, 1 / 189474),
        poly(T, 357.52772, 35999.05034, -.0001603, -1 / 300000),
        poly(T, 134.96298, 477198.867398, .0086972, 1 / 56250),
        poly(T, 93.27191, 483202.017538, -.0036825, 1 / 327270),
        poly(T, 125.04452, -1934.136261, .0020708, 1 / 450000)
    ].map(a => a * RAD);
    const nutation = nutationTerms.reduce((s, row) => s + (row[5] + row[6] * T) * Math.sin(row.slice(0, 5).reduce((a, v, i) => a + v * args[i], 0)), 0) * .0001 / 3600;
    // FK5 longitude correction, annual aberration, then nutation.
    return mod(lon - .09033 / 3600 - 20.4898 / r / 3600 + nutation, 360);
}
/** Bracketed root in January-based chronological order, internal adjacent years allowed. */
export function termInstant(year, index) {
    const target = mod(285 + index * 15, 360);
    const guess = Date.UTC(year, 0, 5, 12) + index * 365.2422 / 24 * 86400000;
    let lo = guess - 5 * 86400000, hi = guess + 5 * 86400000;
    const error = (ms) => mod(solarLongitude(ms) - target + 180, 360) - 180;
    if (error(lo) >= 0 || error(hi) <= 0)
        throw new Error('Solar longitude root is not bracketed');
    while (hi - lo > 1) {
        const mid = (lo + hi) / 2;
        if (error(mid) < 0)
            lo = mid;
        else
            hi = mid;
    }
    return Math.round((lo + hi) / 2);
}

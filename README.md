# Chinese Solar Calendar

[**Try Qilin Quest**](https://qilinquest.com/) · [Interactive Demo](https://th0t3p.github.io/chinese-solar-calendar/?lang=en) · [简体中文](README.zh-CN.md) · [MIT](LICENSE)

![Chinese Solar Calendar interactive demo](assets/demo-preview-en.png)

A dependency-free TypeScript library for the 24 solar terms, GanZhi year/month/day pillars, the Chinese zodiac and five-element symbol counts. Learn BaZi, I Ching and Chinese wisdom interactively with [Qilin Quest](https://qilinquest.com/).

```ts
import { getGanZhi, getSolarTerm, getZodiac, getFiveElementsProfile } from './dist/index.js';
const date = '2024-02-04T17:00:00+08:00';
console.log(getGanZhi(date));
console.log(getSolarTerm(date), getZodiac(date));
console.log(getFiveElementsProfile(date));
```

| API | Returns |
| --- | --- |
| `getYearSolarTerms(year)` | 24 chronological crossings with UTC instants, bilingual names, longitude and Jie classification |
| `getSolarTerm(date, options?)` | Current and next term, elapsed and remaining milliseconds |
| `getGanZhi(date, options?)` | Solar year and year/month/day pillars with bilingual symbol metadata |
| `getZodiac(date, options?)` | Lichun-based zodiac animal, branch and solar year |
| `getFiveElementsProfile(date, options?)` | Counts, proportions, percentages and tied dominant elements |
| `STEMS`, `BRANCHES`, `SOLAR_TERMS`, `FIVE_ELEMENTS` | Bilingual glossaries |


## Calendar conventions

- Supported civil dates: 1900-01-01 through 2100-12-31, inclusive. Gregorian calendar throughout.
- `Date` values and ISO timestamps with `Z` or an explicit offset identify an instant. Timezone-free date-times are rejected.
- `YYYY-MM-DD` means **local noon**, by default fixed UTC+08:00. It does not recover an unknown birth time. Use an explicit timestamp to inspect a crossing day.
- `offsetMinutes` chooses a fixed civil offset, from -840 to +840. It affects day boundaries and date-only interpretation, never the physical instant of a solar term. DST, historical zone changes and local apparent solar time are not inferred.
- Year pillars and zodiac switch at Lichun (315°), not Lunar New Year or January 1. Months switch only at the twelve Jie crossings. Days switch at civil midnight, not 23:00. There is no hour pillar.
- Element profiles count the six visible stem/branch symbols equally using each branch's primary element. They are not complete BaZi strength calculations. Missing elements do not imply a personal deficiency. All tied leaders are returned.
- Pinyin glossary entries are ASCII transliterations without tone marks. English animal names are cultural labels, not personality claims.

## Astronomy and precision

The engine solves apparent geocentric solar longitude using full VSOP87D Earth coefficients, FK5 correction, annual aberration and IAU 1980 nutation. It uses an Espenak/Meeus TT-UT1 polynomial approximation when mapping the dynamical model onto a JavaScript civil timestamp.

The numerical root is resolved to a millisecond; **that is not a millisecond accuracy claim**. Minute-level model agreement is checked against published 2024 HKO values and an independent astronomy-engine development comparator. Unknown future Earth rotation and leap seconds prevent a guaranteed absolute UTC accuracy through 2100. Do not use this educational toolkit for legal or observatory timing.

Sources: [HKO solar terms](https://www.hko.gov.hk/en/gts/time/24solarterms.htm), [HKO time conventions](https://www.hko.gov.hk/en/gts/astronomy/Solar_Term.htm), [HKO 2024 almanac](https://www.hko.gov.hk/en/gts/astron2024/files/HKO_almanac_2024.pdf), [NASA ΔT polynomials](https://eclipse.gsfc.nasa.gov/SEcat5/deltatpoly.html), [astronomia](https://github.com/commenthol/astronomia), [independent astronomy-engine](https://github.com/cosinekitty/astronomy).

## Development

```sh
npm ci
npm run typecheck
npm test
npm run validate:astronomy
npm run preview
```

`npm run build` emits native ESM and TypeScript declarations into `dist/`. The library has zero runtime dependencies. TypeScript and astronomy-engine are development-only dependencies. The independent validation command writes its detailed report one directory above this package. Runtime data licenses are preserved in [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

MIT. This package contains general calendar calculations only. It contains no Qilin Quest lessons, exercises, payment logic, private configuration or application source.

The demo uses a fixed UTC+8 civil clock with editable date/time, Lichun presets and a Today shortcut. It calculates on-device without sending input dates to a server. `npm run preview` serves the built demo on port 8789 and exits after 30 minutes without HTTP requests. For UI tests, install the development browser once with `npx playwright install chromium`; `PLAYWRIGHT_EXECUTABLE_PATH` optionally selects a local Chrome executable. GitHub Pages serves `main` / `docs`.

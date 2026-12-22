# Data provenance

Only public astronomia data were used. No Qilin Quest app or website source was opened or copied.

- Earth coefficient source: https://raw.githubusercontent.com/commenthol/astronomia/master/data/vsop87Dearth.js
- Nutation coefficient source: https://raw.githubusercontent.com/commenthol/astronomia/master/src/nutation.js
- License source: https://raw.githubusercontent.com/commenthol/astronomia/master/LICENSE
- Retrieved: 2026-12-23 (Asia/Shanghai).
- Earth source SHA-256: `a077bbb80bc2f4dba5682dec2357b642a4643ac075451d1e86a39b1ea9a7496a`
- Nutation source SHA-256: `40e6ccbf1220bc429a10ea98ce48265f80ea7ab0945223af89ebd98045a524fd`

Earth data are preserved without coefficient changes, with an added TypeScript annotation. The IAU 1980 table is extracted without coefficient changes; the evaluator is implemented locally. The complete upstream MIT license is preserved in source and in THIRD_PARTY_NOTICES.md.

The algorithm's time conversion follows https://eclipse.gsfc.nasa.gov/SEcat5/deltatpoly.html . Published reference instants are in the Hong Kong Observatory 2024 almanac, February, April and December, at https://www.hko.gov.hk/en/gts/astron2024/files/HKO_almanac_2024.pdf . The two February day-pillar anchors also come from that almanac. The 2000-01-07 Jia Zi anchor is an additional published day-count example, not an independently observed astronomical event.

The transparent plum blossom illustration was generated for this project using an earlier project-owned concept as a style reference. It is decorative and is not a diagram or evidence of an astronomical calculation.

## Editorial calendar (December 2026)

- All 72 traditional pentad names follow the public-domain *月令七十二候集解* (Wu Cheng), with modern simplified characters and common variants. Source text: https://zh.wikisource.org/zh-hans/月令七十二候集解 . Cross-check and context: China Agricultural Museum, https://www.ciae.com.cn/detail/zh/147.html . English translations are original. Historical transformation stories are marked as old lore in English; they are not scientific claims. The bilingual footer explains that traditional pentads are not local weather forecasts.
- The Lichun line “春到人间草木知” is from Zhang Shi's public-domain *立春偶成*. Other seasonal lines and suggestions are original editorial copy, not attributed classical quotations, predictions or prescriptions.
- The lotus, osmanthus and pine illustrations were generated for this repository with the built-in image_gen tool on 2026-12-23 as one three-panel botanical strip, then encoded as a 1536×512 WebP. Each panel is displayed in a clipped image viewport; no app source or private app illustration was copied. The original generation is retained in the authorized task run's images directory.
- The longitude wheel uses evenly spaced 15-degree term nodes, with 315° at the top as an explicitly rotated display convention, and calculates the pointer from the active term's longitude. It represents the active term boundary, not the Sun's continuously varying position within a term.

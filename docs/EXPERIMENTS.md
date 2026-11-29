# What was tested, what was kept, and why

Every change to how this engine handles refraction is measured against the same benchmark: **2,209 sunrises that
observers watched and timed** (Rabbi Chaim Keller's published collection: Rav Druk at Armon HaNatziv 1985–96, R' Yisroel
Golan at Neve Yaakov 2009–13, Rav Yosef Zuriel in Bnei Brak 1961–92), each computed over that spot's real skyline
(`test/compare-observations.js`). An idea was kept only if it made the times closer to what people saw.

The tests below were run on the first 656 of them (Rav Druk 1993–96 only). On 2026-11-10 an error in reading Rav Druk's
1993–96 file was found and fixed (63 times had been filed under the wrong year and 153 left out) and his 1985–92 sunrises
were added. On all 2,209 the kept method gives mean 3.7 s, rms 16.3 s (Rav Druk 4.4 / 17.0, R' Golan 0.4 / 10.9, Rav
Zuriel −4.1 / 11.2); standard fixed refraction gives 23.3 / 29.7. On 2026-11-20 the skyline was extended from 60 to
100 km (below): the kept method now gives mean 1.2 s, rms 14.0 s (Rav Druk 1.6 / 14.4, R' Golan 0.3 / 10.8, Rav Zuriel
−4.1 / 11.2). On 2026-11-29 it was extended to 150 km, with the same scores at these sites (below). The comparisons
between methods below were not redone.

"Mean" is the average of observed − computed (positive: the Sun was seen later than computed); "rms" is the typical
size of the error, including the day-to-day scatter.

## Kept

| Choice | Mean | rms | Why |
|---|---|---|---|
| Standard refraction scaled to the place's **daily-mean** temperature and pressure (ERA5 1991–2020 monthly normals) | 2.0 s | 15.2 s | The baseline. Fixed standard refraction, as most zmanim sites use, is far off on cold mornings. |
| Monthly normals **blended day by day** (each month's value at mid-month, straight line between) | 2.0 s | 15.2 s | Same accuracy, and no jump in the times from the last day of one month to the first of the next. |
| The **day's forecast** averaged over the day, when a forecast covers the date (apps) | 2.2 s | 15.1 s | No better on the Israeli observations, where daily swings are small, but it follows cold snaps and heat waves, which move sunrise by up to about 10 s in a variable climate. |
| Dawn and nightfall in degrees measured **below the true horizon** | — | — | Twilight light comes from rays that skim the Earth far away and high above the local air, so the morning's local refraction should not move dawn. Measuring below the day's own rise point would. |
| Over the sea, the horizon's dip from the **standard bending of light, with no temperature term** (1.80′ × √height in metres) | — | — | What today's nautical tables use (the Nautical Almanac and Bowditch: 1.76′ × √h, less than a second of sunrise apart at ordinary heights). A correction for the water's temperature was tested and not adopted (below). |
| The skyline searched to **100 km**, full resolution to 60 km and the maps' 4″ overview beyond (2026-11-20, below) | 1.2 s | 14.0 s | Was 60 km (3.7 s / 16.3 s). Rav Druk's Moab skyline has peaks 60–76 km away. The 4″ blocks are already in the phone's download for Rabbi Diskin's far horizon, so the download does not grow. |
| The skyline searched to **150 km** (2026-11-29, below) | 1.2 s | 14.0 s | Higher ranges farther off: Jabal al-Druze 119 km from Tzfat, San Gorgonio 140 km from Los Angeles put those sunrises up to 2 min early at 100 km. |
| With no weather data, the visible sunrise takes **standard air at the eye's height**, not the sea-level 34.48′ (2026-11-29) | — | — | Standard refraction on the 2,209: mean +8.2 s, rms 17.9 s (was about +21 s / 27 s). |
| Each high point's near skyline from **Zemaneh Yosef's horizon server** in the app (2026-11-29, below) | — | — | Bare earth without city buildings; same far horizon at the observation sites (within 0.7 s). |
| The new moon from Meeus' full lunar theory (astronomia) | — | — | Within 6 s of JPL Horizons; Astronomy Engine's new-moon search was 31–42 s late. Astronomy Engine is still used for moonrise and moonset, where its Moon agrees with JPL to 0.002°. |

## Kept since 2026-11-20: how far the skyline reaches

The engine searched the skyline out to 60 km (`MAX_KM`). Zemaneh Yosef (ROYZmanim) pointed out that, with the same
standard refraction, their computed sunrises for Rav Druk come about 20 s later than ours, which points to the skyline
rather than the air. Rav Druk looks over the Moab plateau, 40 to over 70 km away, and at several sunrise directions
our highest point sat right at the 60 km limit. The test reruns all 2,209 sunrises with the skyline searched to 150 km
(`node test/compare-observations.js --maxkm=150`):

| Observed − computed, mean / rms (s), monthly normals | Skyline to 60 km | To 150 km | Zemaneh Yosef (normals) |
|---|---|---|---|
| Rav Druk 1993–96 (521) | +5.7 / 16.5 | +2.5 / 13.1 | −4.2 / 13.5 |
| Rav Druk 1985–92 (1,400) | +3.9 / 17.1 | +0.7 / 14.6 | −6.0 / 15.7 |
| R' Golan (200) | +0.4 / 10.9 | +0.3 / 10.8 | −1.2 / 10.5 |
| Rav Zuriel (88) | −4.1 / 11.2 | −4.1 / 11.2 | 12.6 rms |
| All 2,209 | +3.7 / 16.3 | +0.9 / 13.8 | |

- Better for Rav Druk (17.0 → 14.2 s rms over his 1,921 sunrises), a hair better for R' Golan, unchanged for Rav Zuriel:
  better or equal everywhere.
- The skyline rose in 140 directions for Rav Druk, by up to 0.11° toward the northeast (the summer sunrises), and in
  16 for R' Golan, by up to 0.02°. Every newly seen point lies 60–76 km away, so a 100 km limit would give the same.
- With standard refraction our mean is still +20 s against their +5 s, so the geometry still differs in part (the
  terrain's own refraction, the elevation data, or the eye height). With the normals the mean is now within 1 s.
- Their ERA5 along the line of sight (columns to 400 km, the air varying along the path) gives 10.5 / 12.3 s on Rav
  Druk. Our ERA5 test averaged the columns into one profile, so it was not a test of their method.

**Kept, with a light far ring.** The phone already downloads the maps' 4″ overview from 38 to 100 km (for Rabbi
Diskin's far horizon), so the skyline now reads full resolution to 60 km and that overview from 60 to 100 km (`LEVELS`,
`MAX_KM` in `src/terrain/skyline.js`). Against full resolution to 150 km, every day of a year (`skyline-reach.mjs`):

| Visible sunrise against 1″ to 150 km | Old: 1″ to 60 km | Now: 1″ to 60 km, 4″ to 100 km |
|---|---|---|
| Rav Druk | mean 2.6 s, max 37 s | mean 0.3 s, max 3 s |
| R' Golan | mean 0.1 s, max 8 s | mean 0.0 s, max 1 s |
| Rav Zuriel | 0 | 0 |
| All 2,209 observed sunrises, rms | 16.3 s | 14.0 s (full resolution: 13.8 s) |

The overview averages the ground, so where it differs the sunrise comes a little earlier (up to 3 s). With "Far
mountains in full detail" on, the app reads full resolution to 100 km as well.

## Kept since 2026-11-29: comparison with Zemaneh Yosef's horizon server

Maor Naim opened his zmanim-sky-server to us (hanetz.royzmanim.com/selfhost/v1; any use of the results allowed). His
horizons at 15 points (Israel, the US, Paris) were run through our calculator next to our own skylines from the same spot
and eye height, every day of 2027.

- **Reach.** Ours stopped at 100 km. From Tzfat the sunrise at about 105° is hidden by Jabal al-Druze 119 km away, from
  Los Angeles at about 87° by San Gorgonio and San Jacinto 135–143 km away: our sunrises were up to 129 s and 132 s
  early. With 150 km (4″ beyond 60 km) against his horizon: Tzfat 45.7 → 7.9 s rms, Los Angeles 22.6 → 3.6 s; Keller's
  three sites and Jerusalem unchanged (0.0 s). Kept: `MAX_KM` and `FAR_MAX_KM` 150. Our own skyline then downloads
  43 MB at Great Neck instead of 35 MB.
- **City terrain.** GEDTM30 keeps buildings in dense cities: Paris 15 m above IGN's lidar at the Hôtel de Ville (ridges
  within 10 km +4 m), Bnei Brak equal to Copernicus's roof-and-tree surface where his FathomDEM is 4.6 m lower. A ridge
  1–2 km away inside the city then put sunsets 35–60 s early in Bnei Brak and Jerusalem and minutes early in Paris. His
  heights are within 0.1–0.2 m of IGN's and the USGS's point services; ours 0.3–0.7 m in the US. Kept: the app asks his
  server for each high point's near skyline (`terrain: 'royzmanim'`, `src/terrain/royhorizon.js`), our own skyline when
  it fails; the far skylines (from 38.4 km) stay ours, as the server ignores at most the nearest 20 km. The app's
  download for Great Neck: 16.5 MB, against 44 MB with our own skylines to 150 km.
- **Refraction with no weather data.** Ours used 34.48′ at any height; his scales it for height. Kept: standard air at
  the eye's height (`standardAirAt`), which agrees with his published standard-refraction scores within 1–2 s.
- **Not adopted:** van der Werf's exponents (T^−1.68, P^1.09) for our formula: 13.5 s rms on the 2,209 against 14.0 s,
  but the mean moved to −3.2 s and R' Golan and Rav Zuriel got worse. His GFS climatology air at the observer, in our
  tracer: 14.4 s rms against our normals' 14.0 s (8 s late at Bnei Brak).

## 2026-11-29: Zemaneh Yosef's own calculator on the same sunrises

His validator (royzmanimwebsite `_denoDebug/validateSunrise.mjs`; he allowed any use of his code) was run on Keller's
2,209 sunrises: over his horizons, and over our skylines at the same points. Each run used six kinds of air. Observed −
computed, mean / rms (s), at Keller's points:

| Air (sunrise) | Druk: his tracer | Druk: ours | Golan: his | Golan: ours | Zuriel: his | Zuriel: ours |
|---|---|---|---|---|---|---|
| Keller's monthly minimum, traced, + Keller & Hall's rule | −1.1 / 12.3 | +1.3 / 12.3 | −2.8 / 10.0 | −1.5 / 9.4 | −6.9 / 12.5 | −6.7 / 12.3 |
| the same, without the rule | −4.7 / 14.7 | −2.3 / 13.7 | −4.1 / 11.5 | −3.2 / 10.9 | −6.9 / 12.5 | −6.7 / 12.3 |

- **The tracers agree** to within 0.5 s rms on the same air.
- **The terrain agrees inside his calculator too**: our skyline scores within 0.1 s of his horizon at all three points.
- **His better Jerusalem score is his method**, not his tracer: the morning's air (the monthly minimum), traced rather
  than scaled from 34.48′, plus Keller & Hall's rule. With our tracer and open ERA5 minimum temperatures the same method
  gives −0.2 s / 12.1 s on all 2,209.
- How it does on every other timing we have, and what was adopted, is in the next section.

## 2026-11-29: every timed sunrise and sunset, every method (`research/sunsets/all-methods.mjs`, `blend.mjs`)

Two engine corrections first. (1) The apparent altitude of the Sun's limb is found by repeating apparent = geometric +
refraction(apparent); it started at the geometric altitude and stopped after 3 rounds, 12–29″ short of the answer near
the horizon (1–2.5 s of sunrise). It now starts near the answer and is exact to 1″. On the 2,209 sunrises the kept method
gives −0.3 s / 14.2 s (Rav Druk −0.2 / 14.5, R' Golan −1.0 / 11.0, Rav Zuriel −4.4 / 11.3). (2) With a ray-traced table
the limb far below the horizon gave no number, so a visible sunset over the sea from a height was never found; such a
point now counts as hidden.

Then all 2,950 events, observed − computed rms (s): Keller's sunrises, Sampson's Edmonton sunrises (↑) and sunsets (↓)
over his measured horizon, Schaefer & Liller's sunsets over the Pacific, Rarogiewicz's Mount Wilson sunsets.

| Method | Druk | Golan | Zuriel | Edmonton ↑ | Edmonton ↓ | Chile/Hawaii ↓ | Mount Wilson ↓ |
|---|---|---|---|---|---|---|---|
| Kept: daily-mean normals, 34.48′ scaled by P/T | 14.5 | 11.0 | 11.3 | 88.5 | 51.5 | 55.6 | 100.1 |
| Plain 34.48′ (standard air at the eye) | 17.8 | 14.3 | **10.5** | 93.9 | 58.9 | 55.8 | 96.0 |
| Traced standard atmosphere, daily mean | 16.6 | 14.3 | 14.0 | 89.8 | 49.4 | 58.4 | 126.9 |
| Traced, monthly minimum (the morning's air) | 14.9 | 12.1 | 12.7 | **84.9** | **46.3** | 60.2 | 127.2 |
| Traced minimum + Keller & Hall's rule (Zemaneh Yosef's) | **12.4** | 10.1 | 12.7 | 84.9 | 46.3 | 60.2 | 127.2 |
| **Kept + Keller & Hall's rule** | 13.0 | **9.5** | 11.3 | 88.5 | 51.5 | 55.6 | 100.1 |

- Every method wins somewhere. The traced standard atmosphere fails looking far down over the sea (Mount Wilson,
  −1.25°: the marine layer bends the light more than a standard atmosphere does); plain 34.48′ wins over the raised
  horizon on the coast; the morning minimum wins in Edmonton's cold.
- A smooth choice by the horizon's angle (blending two methods between two angles) was searched and tested group by
  group, each scored by the rule fitted without it: 46.4 s against 47.5 s on average, but worse at Neve Yaakov and Bnei
  Brak. Not better everywhere, so not adopted.
- **Kept + Keller & Hall's rule is better or equal on every set**: it only acts on sunrises after a night of more than
  13 h over a horizon at or below level, and it is Keller & Hall's published 15 s, not fitted here. A smooth version
  (the 15 s growing with the night from 12.5 to 13.5 h and with the horizon from +0.1° down to −0.1°) scores the same
  (Druk 12.9, Golan 9.7) without a 15 s jump at the thresholds. **Kept** (2026-11-29, on by default with averaged air; `dawnInversion: false` turns it off): all 2,209 now 2.9 s / 12.6 s.

## Tested and not adopted

### The air at the moment of sunrise instead of the day's mean

| Weather given to the formula | Mean | rms |
|---|---|---|
| Daily-mean normals (kept) | 2.0 s | 15.2 s |
| That day's own daily mean (ERA5) | 2.2 s | 15.1 s |
| That morning's air at the hour of sunrise (ERA5) | 5.0 s | 16.1 s |
| Normals for the hour of sunrise | 4.5 s | 16.0 s |

**Why it is worse:** the standard refraction value was measured from real sunrises, so it already contains typical
cold morning air. Feeding it the colder sunrise-hour air counts that cold twice and makes every sunrise too early.

### Recalibrating the formula so that each morning's weather could be used

The formula was allowed any base value and any weighting of that morning's sunrise temperature, day mean, pressure,
and the night's cooling (day mean − sunrise temperature), each version scored only on mornings it was not fitted to.

| Extra information | rms (cross-validated) |
|---|---|
| None | 15.1 s |
| Sunrise temperature | 15.1 s |
| Day-mean temperature | 15.1 s |
| Pressure | 15.0 s |
| Night cooling (day mean − sunrise) | 13.8 s |

**Why it was not adopted:** almost all of the night-cooling gain comes from its typical value for the month, not from
the day's own weather (5.2 s per °C for the monthly part, 0.9 s per °C for the day's departure). It appears only for the
two Jerusalem observers, who look east over the Judean desert and the Jordan rift; for Bnei Brak, on the coastal plain,
it does nothing. It is a property of that view, not a general rule about the air, and would not carry over to other
places. One thermometer reading cannot show what bends the light: how temperature changes with height along tens of
kilometres of air.

### Weather-balloon profiles (NOAA IGRA v2: Bet Dagan 1963–2010, Ashdod 2008–)

The sounding nearest each sunrise (within 4 hours, 174 mornings) traced through the ray tracer:

| Method | Mean | rms |
|---|---|---|
| Monthly normals (on the same 174 mornings) | 5.1 s | 16.8 s |
| That morning's sounding, traced | 3.6 s | 16.7 s |
| Normals scaled by that morning's traced refraction | 5.2 s | 17.8 s |

**Why it was not adopted:** no gain. The balloons go up on the coast; the light reaching the Jerusalem hills crosses
different air.

### ERA5 upper air along the line of sight (Copernicus Climate Data Store)

ERA5 temperature on 16 pressure levels (1000–500 hPa) with surface temperature and pressure, linear in time to the
moment of sunrise, sampled 0–80 km toward the sunrise and traced from the observer's own eye height. First run on 656
sunrises; rerun on all 2,209 (2026-11-11), with the Golan and Druk months the first run had only in part:

| Method: rms (scatter without the bias) | Druk (1,919) | Golan (200) | Zuriel (88) | All |
|---|---|---|---|---|
| Monthly normals (kept) | 16.9 s (16.4) | 10.9 s (10.9) | 11.2 s (10.4) | 16.3 s (15.9) |
| That morning's air at the observer only | 16.3 s | 10.4 s | 12.8 s | 15.7 s |
| That morning's air, averaged along the path | 15.1 s (14.2) | 10.0 s (9.8) | 12.5 s (10.7) | 14.6 s (14.0) |
| The same, the coastal near point moved 0.15° inland | 15.0 s (14.2) | 9.8 s (9.6) | 12.3 s (10.7) | 14.5 s (14.0) |
| The site-month's typical path (other years' mornings) | 15.9 s (15.2) | 10.8 s (10.7) | 12.5 s (10.4) | 15.3 s (14.9) |

Three checks on why Rav Zuriel (Bnei Brak, the coast) gets worse when the hill observers get better:
- **Not the era.** ERA5 has no satellite data before 1979, but his mornings before and after are both worse
  (11.9 → 13.3 s, 9.3 → 10.4 s).
- **Not the sea in the grid cell.** Moving the near point inland changes almost nothing (12.5 → 12.3 s).
- **Mostly a constant shift, not the day-to-day.** The traced air puts his sunrises 2.4 s later on average (±0.2 s);
  R' Golan's shift by the same 2.5 s. With the normals Rav Zuriel was already 4.1 s early, and R' Golan was on time,
  so the same shift hurts one and helps the other. His scatter rises only 10.4 → 10.7 s on that morning's air (a 92%
  chance it is real) and does not rise at all on the typical-month profile. So ERA5 adds nothing day to day on the
  coast, where the dawn layer is finer than its 30 km grid. On the hills it removes 2 s of scatter (certain: none of 2,000
  resamples was worse).

A blend of the normals and that morning's path does not rescue the coast: weighted on the other two observers
(leave one out), it is better for Druk (15.2 s) and Golan (10.0 s) and worse for Zuriel (12.2 s).

**Why it was not adopted:** that morning's air is the best result of any test, but it is known only after the
fact; a printed luach, or the app for any future date, would need it from a forecast at several points along every
sunrise direction. The form that could be used, the site-month's typical ERA5 layering, does help on the hills
(Druk 16.9 → 15.9 s), but it carries the same constant shift on the coast. A harmless version would keep each place's
average refraction equal to the normals' and take from ERA5 only the season's layering. Worked out from the shifts
above, that would give Druk about 15.8 s, Golan 10.7 s, Zuriel 11.2 s: better, better, unchanged.

**Tested (2026-11-12) with the product a worldwide table would use:** ERA5 monthly means by hour of day, 1991–2020,
at each observer's sunrise hour and line of sight. Each month's mean dawn air is ray traced into a refraction table.
The table is multiplied by one constant per place, found model against model over every day of a year with no
observations, so that the year's mean computed sunrise equals the normals'. The constants were 1.009 Druk, 1.021 Golan
and 1.026 Zuriel.

| rms (scatter) | Druk (1,921) | Golan (200) | Zuriel (88) | All |
|---|---|---|---|---|
| Monthly normals (kept) | 17.0 s (16.4) | 10.9 s (10.9) | 11.2 s (10.4) | 16.3 s (15.9) |
| ERA5 monthly dawn layering, yearly mean kept | 16.2 s (15.6) | 10.6 s (10.6) | 11.3 s (10.5) | 15.6 s (15.2) |
| Chance it is worse (2,000 paired resamples) | 0 % | 2 % | 96 % | 0 % |
| How far the times move: mean / max | 2.6 / 11.5 s | 0.8 / 5.0 s | 0.6 / 1.8 s | 2.4 / 11.5 s |
| Displayed minute changes | 3 % of days | 2 % | 1 % | 3 % |

A first attempt that took one factor per month from a level ray and multiplied the normals by it was much worse
(16.3 → 19.7 s). Over the hills the Sun is seen above or below level, where the traced and the scaled-formula
refraction differ in shape, so the factor has to be applied to the traced table itself.

**Result:** better on the hills (Druk −0.8 s, Golan −0.3 s), and on the coast a hair worse (+0.1 s). That is
consistent but tiny: the times there move 0.6 s on average. So it is not strictly ours-more-accurate everywhere.
Worldwide, it would need these monthly means for every grid point (the source data is large, the finished table a few
MB) and would be checked only where observations exist. It has not been built.

### Keller's winter rule (2026-11-20)

Chai Tables removes its 15 s cushion from sunrise in winter months, which puts the sunrise 15 s earlier. Keller and
Hall (Computers & Geosciences, 2022) treat the winter dawn inversion the same way. The rule as Keller's program states
it (netzski6.c, version 18): a month is winter when its mean daily minimum temperature is below half the warmest
month's. With ERA5 2011–2020 minimums that is December–March in Jerusalem, December–February in Tel Aviv, and October–May
in Edmonton (`research/sunsets/winter-rule.mjs`, on the engine's default 100 km skyline):

| Sunrises, mean / rms (s) | Engine | With the winter rule |
|---|---|---|
| Rav Druk (1,921) | +1.6 / 14.4 | +5.5 / 14.5 |
| R' Golan (200) | +0.3 / 10.8 | +2.9 / 10.1 |
| Rav Zuriel (88) | −4.1 / 11.2 | +0.5 / 13.3 |
| All 2,209 | +1.2 / 14.0 | +5.1 / 14.1 |
| Edmonton (244) | −71 / 112 | −59 / 105 |

**Not adopted.** It helps R' Golan and Edmonton and hurts Bnei Brak, and on Rav Druk it changes nothing. His sunrises
do run early in winter (November–January 11–14 s before the engine's) and late in summer (June–August 8–9 s after),
but March, inside Keller's winter, is on time, so a flat 15 s over four months overshoots. Bnei Brak shows no seasonal
pattern. Zemaneh Yosef report the rule as a gain on Rav Druk (13.5 → 11.4 s) and say it never triggers at Bnei Brak, so
their version has a condition Keller's comment does not state. As with the night-cooling term above, the winter
pattern belongs to the view over the Judean desert and the Jordan rift, not to winter as such.

### Local weather stations

Not tested separately: even each day's real weather at the place (ERA5 above, which assimilates the stations) leaves the
same scatter, so a nearer thermometer cannot help.

### Views over water: the sea's temperature

Where sunrise or sunset is over the sea, the Sun is seen when its edge reaches the sea horizon, and how far below eye
level that horizon lies depends on whether the water is warmer or colder than the air. There are no timed sunrises over
water to test against, so the test uses 76 measurements of the sea horizon itself: Sinzi and Owaki (Japan Hydrographic
Department, 1959) measured its dip with a theodolite about 3 m above the sea at Shirahama in February 1959, with the air
temperature at the eye and the sea's surface temperature each time (`test/compare-sea-dip.js`, not part of `npm test`).

| Dip computed with | Mean (observed − computed) | rms |
|---|---|---|
| The standard dip (no temperatures; the engine's) | 0.90′ | 1.24′ |
| The ray traced, the air at the water taken at the water's temperature | −5.76′ | 6.51′ (8 measurements left out: no horizon predicted) |
| The standard dip + 0.22′ per °C of water − air (fitted to these same data) | 0.05′ | 0.54′ |

| Water − air | Measurements | Observed | Standard | Traced |
|---|---|---|---|---|
| below 0 °C (water colder) | 11 | 2.67′ | 2.99′ | 1.88′ |
| 0 to 2 °C | 19 | 3.70′ | 3.17′ | 6.49′ |
| 2 to 4 °C | 9 | 3.90′ | 3.12′ | 8.68′ |
| 4 to 8 °C | 24 | 4.50′ | 3.22′ | 11.38′ |
| 8 to 13 °C | 13 | 4.95′ | 3.07′ | 15.09′ |

The effect is real: warm water lowers the horizon, cold water raises it, by up to about 2′ here, which in New York is
roughly 10 seconds of sunrise or sunset over water. The ray tracer gets the direction right but the size about six times
too large, and where the water was colder it predicts light bending all the way round with the sea, while a horizon was
still seen. The temperature changes in a very thin layer just above the water, with mirages, which a layered tracer fed
only the eye-height air and the water temperature cannot represent.

The other published series give only fitted formulas, no individual measurements to test against:

| Source | Change in dip per °C of water − air |
|---|---|
| Sinzi and Owaki, Shirahama 1959 (above, 3 m) | 0.22′ |
| Koss and Thun-Hohenstein, Adriatic 1898–99 (6–42 m, all seasons), analysed by Kohlschütter 1903; in the German nautical tables of 1917–19 | 0.33′ |
| US Coast and Geodetic Survey, Georges Bank, 1930 season (star sights) | 0.30′ |
| US Coast and Geodetic Survey, Georges Bank 1931 (its author: "somewhat incomplete and unsatisfactory") | 0.41′ |

**Why it was not adopted:** all four agree that warm water lowers the horizon and cold water raises it, but they differ
by a factor of two in how much, and none of them times a sunrise: they measure the horizon, so there is no way to show
that the correction brings sunrise or sunset over water closer to what is seen. Today's nautical tables carry no
temperature term either; the old German one was dropped, the real water and air temperatures out at the horizon being
rarely known (Freiesleben, 1934 and 1949, adds that the air just above the water, which nobody measures, matters
more than the water itself). The effect would be about 5–10 seconds for a typical 3–5 °C difference. The ray tracer
as it stands is also wrong over water (above), so it is not used there. Revisit only with timed sunrises or sunsets
over water.

## The limit

With every source of weather data available today, about 14–15 s rms remains: the layering of the air along the light's
path on that particular morning, which nobody measures. In plain terms, with the kept method, on all 2,209 sunrises:

| Observer | Typical error (median) | Within 10 s | Within 20 s | Within 40 s | Within 60 s |
|---|---|---|---|---|---|
| All 2,209 | 10.1 s | 50 % | 82 % | 98 % | 100 % |
| R' Golan, Neve Yaakov | 5.5 s | 79 % | 95 % | 99 % | 100 % |
| Rav Zuriel, Bnei Brak | 5.9 s | 68 % | 89 % | 100 % | 100 % |
| Rav Druk, Armon HaNatziv | 10.9 s | 46 % | 80 % | 97 % | 100 % |
| *For comparison: level sunrise, all 2,209* | *29 s* | *14 %* | *33 %* | *61 %* | *72 %* |

Level sunrise (over a flat horizon, what most calendars print) is a different definition, not an error, but it shows
how much the real terrain matters for the moment the Sun is seen.

## Published work on observed sunrise and sunset (searched 2026-11-12)

Other timed observations exist, some from exactly the case these tests could not check: high ground near the sea.
- **Mount Wilson, California (1,740 m, above the Los Angeles basin and the Pacific).** About 250 sunsets timed by
  L. Rarogiewicz, 1987–1991, analysed by J. Hilton (US Naval Observatory technical note, 2015, DTIC AD1094328).
  The Sun set on average about 41 s later than computed, with ±58 s scatter and some extreme events. He put the cause
  in the lowest air's temperature profile, possibly cooled by the cold Pacific beneath, not in the refraction formula.
- **Chile (Schaefer and Liller, 1990).** Sunsets timed from Cerro Tololo (2,215 m) and Viña del Mar (120 m), both near
  the Pacific coast. They found large day-to-day changes in refraction, which Schaefer put down to temperature
  inversions.
- **Edmonton, Alberta (Sampson, Lozowski, Peterson, Hube, 2003–2005).** 244 sunrises and 135 sunsets, inland. Refraction
  is greatest in the coldest months, and sunrise refraction is larger and more variable than sunset. Their ray traces
  through same-day weather-balloon profiles fitted most photographed sunsets. They also warn that this may do no better
  than a standard atmosphere adjusted to the ground's temperature and pressure, as found here. Their Barbados
  comparison tied the day's variability to the temperature gradient at the surface.
- **Teresa Wilson (Michigan Technological University dissertation, 2018).** She tested refraction models of increasing
  complexity against observations from Mount Wilson, Edmonton, Chile and a ship in the Atlantic. More complex models did
  not do significantly better. She called for a larger worldwide set of timed rises and sets with matching weather,
  collected through a phone app.
- **"Using a ray tracing program to calculate sunrise times over a digital terrain model based visible horizon using a
  simplified atmospheric model, part II" (Computers & Geosciences, 2022).** Jerusalem sunrises recomputed by ray tracing
  over a terrain model with Siebren van der Werf's simplified atmosphere, with inversion layers. It reports staying within
  about ±15 s, the accuracy needed for published sunrise tables.

No published work was found that uses a reanalysis such as ERA5 to predict horizon refraction against timed
observations, which is what the ERA5 tests above do.

### Testing the engine on these timings (2026-11-12)

**What each study timed, against the halachic definition.** The halachic visible sunrise / sunset is the first / last
point of the Sun over the real horizon. Schaefer and Liller timed "the last gleam" of the Sun over the sea, mostly with
the unaided eye. Sampson timed the first / last point of sunlight over Edmonton's real horizon, with 7×20 binoculars,
and measured that horizon's altitude by theodolite. So both timed the halachic event. They then reduced the timings to
secular definitions: Schaefer and Liller to a sea horizon with the geometric dip, Sampson to a zero horizon. Wilson
(2018) compared them with sunrise calculators that assume a flat horizon. Here the raw timings are scored three ways:
the engine's visible time over the real horizon, the same over the sea horizon or the horizon as measured, and the
secular almanac time (the centre 50′ below a level horizon). Scripts: [research/sunsets](../research/sunsets).

**Chile and Hawaii: 110 sunsets over the Pacific** (Schaefer and Liller 1990, Table 1; transcribed, and checked against
their own computed angle: 109 of 110 rows within 0.006°, the last one a long green flash). Terrain from Copernicus
GLO-30 out to 150 km. It never hid the sea: even at Cerro Tololo the coastal range rises above the sea horizon only to
the south-west, not where the Sun sets. So the real horizon and the sea horizon give the same times here.

| Observed − computed: mean / rms (s) | Viña del Mar, 200 m (77) | La Serena, 300 m (4) | Cerro Tololo, 2,215 m (21) | Hawaii (8) | All (110) |
|---|---|---|---|---|---|
| Engine, visible over the real horizon | −38 / 41 | −104 / 106 | +43 / 91 | −4 / 56 | −22 / 58 |
| The same, refraction ray traced (standard air at the normals) | −30 / 33 | −96 / 98 | +21 / 82 | −14 / 71 | −21 / 53 |
| Secular: 34′ with the geometric dip (their reduction) | −17 / 22 | −77 / 80 | +60 / 99 | −7 / 61 | −4 / 52 |
| Secular: almanac (level horizon) | +118 / 119 | +91 / 94 | +518 / 524 | +198 / 287 | +199 / 262 |

- **Viña del Mar is the "hill by the coast"** (200 m, sunsets over the sea). Its 77 sunsets are very consistent
  (scatter 14 s), and the Sun went out 38 s before the engine's visible sunset. Part of that, about 9 s, is the
  engine's refraction formula (Bennett's), which is fitted to the sky above the horizon. Below it, from a height, it
  bends the light too much; a ray trace through the same air gives 30 s. The rest matches what Wilson found: observers
  with the unaided eye lose the last speck of the Sun before it is gone. Observers with binoculars (Mount Wilson,
  Edmonton) see it longer.
- **Which way it errs:** over the sea from Viña del Mar's hills, the engine's sunset is about half a minute *later*
  than these observers saw it. From Mount Wilson (below), with binoculars, it is the other way. Its 15 s cushion takes back half of that. In Israel (Rabbi Keller's sunrises, mostly over mountains
  that stand above the horizon) this did not show.
- **High sites are where refraction is least predictable:** Cerro Tololo scatters by 80 s. Inversions over the cold
  coastal sea lie below the observatory, and the light from the sea horizon crosses them.

**Edmonton: 244 sunrises and 125 sunsets** (Sampson 1994, Appendix D; transcribed and checked against his refraction
column: over 348 rows the difference is −0.016° on average with 0.036° scatter, the larger ones where his
zero-horizon correction is large; one sunset, 14 April 1993, differs by 0.38°, and the scan shows it printed so). The
engine's refraction from the monthly normals; for "measured air", the temperature and pressure he recorded at each
event.

| Observed − computed: n / mean / rms (s) | Sunrises | Sunsets |
|---|---|---|
| Engine, visible over the horizon he measured | 244 / −71 / 112 | 125 / +18 / 50 |
| The same, with the air measured at the time | 244 / −67 / 108 | 125 / +19 / 49 |
| Engine, visible over terrain (Copernicus, with trees and roofs) | 244 / −50 / 103 | 125 / +13 / 52 |
| Secular: almanac (level horizon) | 244 / −16 / 118 | 125 / +29 / 82 |

- Edmonton (53.5° N, a continental winter) is far harder than Israel: the Sun climbs at a low angle, so each arc-minute
  of refraction is several seconds. The cold dawn air bends the light more than the normals say. Winter sunrises came
  on average more than a minute *before* the engine's visible sunrise, with a scatter of 87 s. Sunsets, after a day's
  mixing, are within 18 s on average.
- The temperature and pressure measured at the moment improve this by only 4 s. The difference is the layering, which
  ground readings do not show, as in Israel.
- The bare-earth terrain (GEDTM30) could not be reached during the test. The run used Copernicus GLO-30, which counts
  trees and roofs as ground: closer to what Sampson saw, but not the engine's halachic horizon.

**Mount Wilson: 250 sunsets over the Pacific, from 1,739 m, with binoculars** (`mount-wilson-obs.mjs`). Lucian
Rarogiewicz timed them from the observatory, March 1987 to November 1991. For most he also timed the Sun's lower limb
touching the horizon (109) and its centre (217). He wrote down the NWS station's temperature, dew point and pressure
from 15:50 PST, and whether a mirage (the Novaya Zemlya effect) was noted. Hilton analysed them (USNO/AA Technical
Notes 2014-05 and 2016-04, DTIC AD1094328 and AD1097511), but neither note lists the times. The US Naval Observatory
Library sent the log itself in November 2026, approved for public release. It is here as
`research/sunsets/rarogiewicz-mount-wilson.dat`, with each sunset scored against the engine.

| Last light, observed − computed: n / mean / median / scatter (s) | Engine, the day's air | Over the real skyline | Engine, monthly normals | Standard (Hilton's method) |
|---|---|---|---|---|
| No mirage noted | 178 / +44 / +37 / 57 | +47 / +40 / 57 | +39 / +34 / 56 | +35 / +29 / 59 |
| Mirage possible | 55 / +114 / +102 / 75 | +117 | +107 | +109 |
| Mirage noted | 17 / +203 / +193 / 75 | +207 | +196 | +199 |
| All | 250 / +70 / +55 / 78 | +73 / +59 / 78 | +64 / +50 / 77 | +62 / +50 / 81 |

| Contact on the sea horizon, observed − computed: n / mean / median / scatter (s) | Engine | Standard |
|---|---|---|
| Lower limb, no mirage noted | 80 / +9 / +18 / 47 | −2 / +5 / 45 |
| Centre, no mirage noted | 150 / −1 / +4 / 33 | −10 / −8 / 32 |
| Centre, all | 217 / −1 / +2 / 36 | −10 / −9 / 35 |

"Standard" is Hilton's computation redone with the engine's ray tracer: 6.5 K/km from the air measured at the
observer, the upper limb on the sea horizon lifted by ordinary terrestrial refraction. It gives +35 s on ordinary
nights against Hilton's +41, and the same scatter (59 against 58), so the log is read the same way. Six seconds come
from the two ray tracers.

- **The engine has the body of the Sun right.** The centre touches the sea horizon within 1 s of the engine's
  computed time on average, and the lower limb within 9 s. The standard calculation, from the same air, is 10 s
  late on the centre.
- **The last sliver is late.** The upper limb went out 44 s after the engine's visible sunset on ordinary nights
  (median 37). With a mirage noted it was over three minutes. Hilton's explanation fits: from 1,739 m the horizon is
  about 150 km away, and the last sliver is seen through the cold layer on the sea there, which no reading taken on
  the mountain shows. Rarogiewicz's remarks fit the same layer: the Sun setting "into a smog layer", flickering
  specks after sunset. At Viña del Mar the unaided eye lost the Sun 38 s *before* the engine's sunset; here, with
  binoculars, it was seen 44 s after. Binoculars and the height both count.
- **The day's air does not help.** With the air measured that afternoon, the scatter is the same as with the monthly
  normals (57 against 56 s), and the mean is 5 s worse. The measured temperature explains little (r = 0.25, about
  1 s per °F). The air that matters is at the far horizon, not on the mountain. Monthly means on ordinary nights:
  September +39, October +35, November +43, December +46, January +57, February +17, March +44.
- **The real skyline is right.** 52 of the sunsets fall where the Santa Monica Mountains (55–90 km) or Santa Cruz
  Island (about 165 km) rise above the sea horizon. There the engine's sunset over the real skyline is on average
  14 s earlier than over the sea, and on those nights the observed sunset came earlier too:
  - over the open sea (ordinary nights), observed − engine was +48 ± 5 s (141 sunsets);
  - behind land, against the same open-sea time, it was +31 ± 10 s (37), where the skyline predicts 12 s earlier;
  - where the skyline predicts more than 10 s, it was +18 ± 13 s (18), against 20 s predicted.

  The difference is small for the number of sunsets (about 1.6 standard errors), but it goes the way the terrain says.
  Hilton's note says nothing stood in the foreground; he checked only the islands. A second elevation source (SRTM
  30 m, sampled every 750 m) gives the same mountains within 0.05°. The highest, about −0.95° against the sea
  horizon's −1.25°, is Boney Mountain / Sandstone Peak (840 m in SRTM, 82 km away, azimuth 262°). Only two sunsets
  were logged between azimuth 255° and 264°, both at 255.1°. That is where the mountains stand highest, so the
  observer most likely skipped sunsets that set on land.
- **Earlier estimates.** Before the log arrived, Hilton's statistics carried across gave +54 s on ordinary nights,
  against the +44 now measured; the difference is the standard's ray tracer. Wilson (2018) scored the same times with
  Bennett and a dip: +26 ± 62 s.

**ERA5's typical layering on these timings** (`era5-layering.mjs`). This repeats the worldwide test done on Keller's
sunrises. The air is ERA5's 2011–2020 monthly mean at that hour, ray traced along each line of sight, over the horizon
each observer saw. "Kept" scales it by one constant per site and event, so that the average computed time equals the
normals'. That leaves ERA5 only the shape through the year and the day.

| Observed − computed: mean / scatter / rms (s) | Edmonton sunrises (244) | Edmonton sunsets (125) | Viña del Mar (77) | Cerro Tololo (21) |
|---|---|---|---|---|
| Normals (the engine) | −71 / 87 / 112 | +18 / 47 / 50 | −34 / 14 / 37 | +43 / 79 / 90 |
| ERA5 monthly layering | −40 / 88 / 97 | +4 / 39 / 39 | −41 / 14 / 44 | −8 / 79 / 80 |
| The same, yearly mean kept | −71 / 88 / 113 | +18 / 42 / 46 | −34 / 14 / 37 | +43 / 79 / 90 |

(The Chile normals here differ by a few seconds from the table above: this script puts the limb straight on the sea
horizon instead of going through the skyline.)

- **The shape through the year adds almost nothing.** With the mean kept, the scatter is unchanged except at Edmonton's
  sunsets (47 → 42 s), the same as on Keller's sunrises.
- **The level ERA5 gives helps where the air is unusual:** Edmonton's cold dawns (31 s closer) and Cerro Tololo above
  the coastal inversion (51 s closer). Over the sea from Viña del Mar's hills it is 7 s worse.
- So a monthly ERA5 layer would change the average refraction at places like these, not the day-to-day error. The
  day-to-day error needs the day's own air, as the dated ERA5 test on Keller's sunrises showed.

Sampson's thesis may not be reproduced, so its timings are not in this repository: the script reads a local
transcription.

### Two follow-ups tested on all these timings (2026-11-19)

**1. A correction for cold dawns** (`era5-layering.mjs`). Edmonton's sunrises come 71 s before the engine's visible
sunrise on average. ERA5's typical dawn layering, used as it is (not scaled to keep the normals' mean), brings that to
−40 s. The idea was to use it only where it is cold, so that Israel and Chile would be untouched. The data does not
support that:

| Edmonton, by the normal daily temperature: n / mean / rms (s) | Sunrises, normals | Sunrises, ERA5 | Sunsets, normals | Sunsets, ERA5 |
|---|---|---|---|---|
| below −10 °C | 64 / −103 / 148 | −74 / 129 | 26 / +76 / 99 | +37 / 66 |
| −10 to −5 °C | 43 / −81 / 145 | −54 / 134 | 14 / +32 / 50 | −10 / 55 |
| −5 to 0 °C | 29 / −65 / 87 | −31 / 68 | 11 / −3 / 8 | −10 / 16 |
| 0 to 5 °C | 27 / −35 / 41 | −5 / 28 | 16 / +1 / 30 | +1 / 30 |
| above 5 °C | 81 / −55 / 79 | −21 / 62 | 58 / −3 / 13 | −4 / 17 |

- **The early sunrises are not a cold effect.** They are 55 s early even in months above 5 °C, and ERA5 helps by
  about 30 s at every temperature. It is the prairie's dawn inversion, which forms on clear nights all year. A
  temperature rule would keep only part of the gain (below 0 °C: rms 112 → 102 s; everywhere: 97 s).
- **Sunsets are the other way.** ERA5 helps only in deep cold (below −10 °C) and is slightly worse in mild weather.
- **Elsewhere it is mixed.** ERA5 used as it is helps Rav Druk (16.9 → 15.9 s rms) and Cerro Tololo (90 → 80 s), and
  hurts Rav Zuriel (11.2 → 12.5 s) and Viña del Mar (37 → 44 s). Neither the temperature nor the height nor sea
  against land separates the two groups cleanly: Rav Zuriel also looks east over land.

**Not adopted.** It is not more accurate everywhere, and no simple rule picks out where it is. The version that keeps
each place's mean (tested on Keller's sunrises, above) is harmless but cannot remove a bias like Edmonton's.
Edmonton's early sunrises are also on the near side of the printed time (below), so they do not make a printed sunrise
come too early.

**2. A cushion sized to the place** (`cushion.mjs`). The engine prints the visible sunrise 15 s after the computed
one and the visible sunset 15 s before it. The question is how often the Sun was actually seen on the near side of
the printed time: a sunrise no later than printed, a sunset no earlier.

| Event and place | n | Mean / scatter (s) | Covered: no cushion / 15 s / 30 s / 60 s | Cushion for 90% / 95% / 99% |
|---|---|---|---|---|
| Sunrise, Israel hills (Rav Druk, R' Golan) | 2,121 | +4 / 16 | 33% / 79% / 96% / 100% | 21 / 26 / 41 s |
| Sunrise, Israel coastal plain (Rav Zuriel) | 88 | −4 / 10 | 66% / 98% / 100% / 100% | 8 / 11 / 29 s |
| Sunrise, Edmonton prairie | 244 | −71 / 87 | 95% / 100% / 100% / 100% | 0 / 0 / 6 s |
| Sunset, Edmonton prairie | 125 | +18 / 47 | 52% / 91% / 99% / 100% | 14 / 21 / 28 s |
| Sunset over the sea, up to 300 m (Hawaii's coast, Viña del Mar, La Serena) | 86 | −39 / 28 | 2% / 3% / 21% / 94% | 54 / 68 / 125 s |
| Sunset over the sea, 800–4,205 m (Hawaii, Cerro Tololo) | 24 | +35 / 78 | 71% / 75% / 83% / 100% | 48 / 53 / 56 s |
| Sunset over the sea, 1,739 m, binoculars (Mount Wilson) | 250 | +73 / 78 | 90% / 93% / 94% / 97% | 2 / 33 / 110 s |
| The same, no mirage noted | 178 | +47 / 56 | 86% / 90% / 93% / 96% | 14 / 49 / 123 s |

- **On land, 15 s covers most days.** It covers 79% of the Israeli hill sunrises and 91% of Edmonton's sunsets.
  About 25 s would cover 95% in both.
- **Sunsets over the sea from low down are the problem.** The unaided eye lost the Sun about 40 s before the engine's
  sunset, and 15 s covers only 3% of them. About a minute would cover 90%. 77 of the 86 are one observer team at Viña
  del Mar, so this needs more data before it is relied on. It is also the case closest to an ordinary person watching
  sunset at the beach.
- **From high up the scatter is large both ways.** At Mount Wilson the binocular observer usually saw the Sun after
  the engine's sunset, which is on the safe side. But on a few nights it went out early (into haze), and covering 99%
  would take two minutes.
- **The engine already knows which case it is in.** `visibleRiseSet` reports the angle and distance of what the Sun
  rises or sets behind, whether it is near ground (`near`) or the open sea-level horizon (`open`), and the observer's
  height. So a cushion by horizon type could be built with no new data.

**Not changed.** How sure the printed time must be (90%, 95%, 99%), and on which side, is a halachic decision, not a
numerical one. These tables give what each choice would cost.

## Data used

ERA5 (Copernicus Climate Change Service, CC BY 4.0) through the Copernicus Climate Data Store and Open-Meteo; NOAA IGRA v2
radiosonde data (public domain); generated using Copernicus Climate Change Service information [2026]; Rabbi Chaim Keller's observations (downloaded by the test, not redistributed); the sea-horizon dips from Sinzi and Owaki,
"Studies on abnormal refraction over sea surface, I. Observation of dip of sea horizon" (Japan Hydrographic Department, 1959),
Table 4, typed into the test; for the other series, the reports reprinted in the International Hydrographic Review
(Hubbard, "Refraction on Georges Bank 1931"; Freiesleben, "Researches on the dip of the sea horizon", 1934, and
"Refraction occurring immediately above the water surface"; Moll, "Measurement of the dip of the horizon", 1906); the
nautical tables' dip from Bowditch, *The American Practical Navigator* (2019), and the Nautical Almanac. Timed sunsets
from Schaefer and Liller, "Refraction near the horizon", PASP 102:796 (1990), Table 1, through the NASA Astrophysics Data
System; timed sunrises and sunsets from R. D. Sampson, "Atmospheric refraction and its effects on sunrise and sunset", MSc
thesis, University of Alberta (1994), doi:10.7939/R3T14V04F, Appendix D (used, not redistributed); T. Wilson,
"Evaluating the effectiveness of current atmospheric refraction models in predicting sunrise and sunset times", PhD
dissertation, Michigan Technological University (2018). Terrain for these sites: Copernicus GLO-30 (produced using
Copernicus WorldDEM-30 © DLR e.V. 2010-2014 and © Airbus Defence and Space GmbH 2014-2018 provided under COPERNICUS by
the European Union and ESA).

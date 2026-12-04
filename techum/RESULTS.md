# The halachic-city module against published rulings (4 Dec 2026)

Module: `soferbooks-zmanim/src/techum.js` (not committed). Buildings come from OpenStreetMap; Lakewood uses Microsoft's
ML footprints, because OSM has only about 3,000 buildings there.

Scripts:
- `compare-rulings.mjs`, `lakewood.mjs`, `gap.mjs`, `path.mjs`
- `fetch-osm.mjs` downloads the data into `osm/` (not redistributed).

| Place, ruling | What the module gives | Matches |
|---|---|---|
| Ramot vs Ramat Shlomo (Rav Elyashiv: over 141⅓ amot apart) | separate, under every setting | ✔ |
| Tel Aviv (Rav Elyashiv: the Ayalon and the Yarkon divide it) | divided, under every setting; the corridors are wider than 141⅓ amot | ✔ |
| Jerusalem (Machaneh Yisrael: Givat Shaul and Har Nof inside) | at 48 cm: separate (Givat Shaul's gap is 74 m against 68 m); at 54 or 57.6 cm: inside | ✔ only at 54 cm or more |
| Jerusalem (Machaneh Yisrael: Ramat Shlomo inside, Ramot outside) | Ramat Shlomo is 100 m away and joins under no setting that also keeps Ramot out | ✘ (may be his bow / L-shape fill, not built yet) |
| Brooklyn + Queens (Halachipedia / Zecher Tzvi outline) | 79–80% of buildings agree at 48 or 54 cm, distance only, squares not joining | ✔ mostly |
| Bronx–Westchester (Halachipedia outline, one city to White Plains) | strict: 31% agreement. With squares joining (Rav Shlomo Miller): 69%, and every named town in | ✔ with squares joining |
| Lakewood (Gvul HaYam's summary of the dispute) | squares not joining (Rav Elyashiv, Rav Nissim Karelitz, Rav Belsky): North and South separate, Kimball and Brick beyond the techum. Squares joining (Rav Shlomo Miller; Minchas Yitzchak, Rav Wosner, the Kamenetskys): one city, both hospitals within | ✔ reproduces both sides |

Settings this supports:
- **Highways and rivers as walls:** rejected. It cut Ramat Shlomo off from Jerusalem and the Bronx down to 7% agreement. Distance alone already divides Tel Aviv at the Ayalon and the Yarkon.
- **Only dwellings join (398:6):** kept. It made no difference to the outcomes tested.
- **The amah:**
  - It is the setting that moves the borders most.
  - Jerusalem's Givat Shaul needs 54 cm or more.
  - Brooklyn + Queens fits 48 and 54 cm, and overshoots at 57.6 cm.
- **Overlapping squares joining cities:** the main dispute, with the poskim split. The Bronx outline follows the joining view; the Brooklyn outline and Rav Elyashiv do not. This should be a choice, not a default we pick.
- **The three-village rule (398:8):** no modern application was found. It joins large areas (in Great Neck, Bayside), so it stays off by default.

Not built yet:
- bow and L-shape fill (398:4), which Machaneh Yisrael uses for Jerusalem;
- squaring along a straight side (the Chazon Ish);
- measuring along slopes;
- havla'ah.

## NYC region, squares joining (4 Dec 2026)

Data: Microsoft footprints, 7 tiles (3.9 million buildings), every building counted. Script: the posek report's `wide.mjs` (scratchpad).
- **Squared again after joining** ('repeat'): one city of 3.25 million buildings, covering the whole area tested.
- **Joined once, no new square** (Rav Shlomo Miller, 'once'): Great Neck's city has 2.32 million buildings: NYC, Long Island to central Suffolk, Westchester to White Plains, and northern and central NJ. It reaches the data edge in Middlesex County. Monsey, Lakewood and Connecticut stay separate.
  - It matches 6 of 9 published rulings: Brooklyn+Queens; Bronx–White Plains; Monsey not reaching Manhattan (Otzros Halacha); Manhattan+Brooklyn (Satmar); Riverdale→Washington Heights; South Lakewood.
  - It misses 3, all across water: Washington Heights→Riverdale forbidden (Rav Schachter, who doesn't join squares); Staten Island (Halachipedia); the Williamsburg Bridge (Rav Yaakov Kamenetsky, which disputes Satmar).
- The default is now 'once'.
- Water: Meishiv Davar 4:58 and Minchas Yitzchak 8:33 were read, and neither treats water as a wall. No source was found on squares that overlap across wide water.
- **One-box rule** (later on 4 Dec, Mordy): only the towns whose own squares overlap one's own town's square join, with no chain onward (`oneBoxCity()` in techum.js).
  - Great Neck's city is 249,921 buildings, all on Long Island: Great Neck, Kings Point, Port Washington, Manhasset–Roslyn, Bayside, and western Nassau down to the Five Towns.
  - It meets 6 of 9 rulings. The misses: Brooklyn+Queens; South Lakewood; the Williamsburg Bridge (a dispute). The first two may come from counting every building.

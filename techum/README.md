# Techum Shabbat and ibur ha'ir

Which houses make one city (ibur ha'ir, Shulchan Aruch O.C. 398), where its techum ends, and which high point of the
city gives netz hanirah, computed from building footprints. These are calculations for a posek to review, not rulings.
The engine code is [`src/techum.js`](../src/techum.js) (ibur ha'ir and the techum) and
[`src/terrain/cityvantage.js`](../src/terrain/cityvantage.js) (the town's highest houses, for visible sunrise).

## What is here

| | |
|---|---|
| [reports/Great-Neck-techum-all-options.pdf](reports/Great-Neck-techum-all-options.pdf) | Great Neck under every view: the city, the published rulings, netz hanirah, contradictions (English) |
| [reports/Great-Neck-techum-all-options-he.pdf](reports/Great-Neck-techum-all-options-he.pdf) | The same in rabbinic Hebrew |
| [reports/Lakewood-techum-all-options.pdf](reports/Lakewood-techum-all-options.pdf) | Lakewood from the yeshiva, English then Hebrew: close-up of the towns, 48 and 54 cm, netz, contradictions |
| [workbench/lakewood-techum-workbench.html](workbench/lakewood-techum-workbench.html) | Offline workbench: 263,722 Lakewood-area buildings built in; edit the opinions (amah, every measure in amot, how squares join) and the data (buildings, walls, places), and compare every view |
| [RULINGS.md](RULINGS.md) | The published rulings and sources found, with what was read and what is only cited |
| [RESULTS.md](RESULTS.md) | Results of the earlier runs, rule by rule |
| [tools/](tools/) | The scripts that made the reports and the workbench |

Download the workbench file and open it in Edge or Chrome; it needs no internet.

## The five views on squares that overlap

| View | What it does | Who holds it |
|---|---|---|
| A. Squares do not join | Each town is squared alone | Rav Elyashiv (Machaneh Yisrael pp. 19–22; also reported lenient in need), Rav Nissim Karelitz, Rav Belsky (cited, Gvul HaYam), Rav Dovid Landau (Dirshu 398:21); Rav Dovid Feinstein (cited both ways) |
| B. One box | Only towns whose own squares overlap the home town's square join; they bring in no others | No posek found who says it outright; it does not match Rav Shlomo Miller's Lakewood ruling |
| C. A chain of squares | Overlapping squares join, square to square, but no new square is drawn | Rav Shlomo Miller (cited, Gvul HaYam: "no new, bigger box") |
| D. Common square within 4000 amot | One common square, unless its empty corner is more than 4000 amot from the two squares | Peninei Halacha, Shabbat 30:9 |
| E. Squared again and again | The joined city is squared again, and so on | Minchas Yitzchak 8:33 ("מרבעין כולם") |

Shared rules: 70⅔ amot from house to house (398:6), 141⅓ amot between towns (398:7), squared by the directions of the
world (398:3), the techum 2000 amot beyond the square; water is open space measured by distance (Meishiv Davar 4:58).
Amah 48 cm (Rav Chaim Na'eh) unless stated. Not yet applied: the bow shape (398:4), the Chazon Ish's squaring along a
straight side, the Rema's extra 70⅔ amot, measuring along slopes.

## Results in short

- **No view fits every published ruling.** One box fits the New York rulings (Rav Hershel Schachter both ways, Staten
  Island) but not Rav Shlomo Miller's Lakewood ruling; the views that fit Lakewood (C, D, E) make Great Neck's city
  reach New Jersey and miss those New York rulings.
- **Great Neck** (Microsoft footprints, every building counted): A 13,118 buildings; B 249,921; C 2.32 million; D 2.96
  million; E 3.25 million (83% of all 3.9 million buildings from Lakewood to Suffolk and Rockland).
- **Lakewood** from the yeshiva: A 4,241; B 7,021; C 215,573; D and E one city with Manhattan, Monsey and Great Neck.
  South Lakewood is a separate town under A and B, the same city under C, D and E.
- **Peninei's 4000-amah limit** hardly holds the city back (2.96 against 3.25 million), because it stops only the common
  square, not the joining.

## Netz hanirah in the engine

For now the engine takes the strictest view, A (Mordy, 2026-12-04): visible sunrise and sunset are computed from the
highest houses of the town the place stands in, under view A, as Luach Ahavat Shalom stands "on the highest hill in the
city"; each day the earliest sunrise and the latest sunset of the 8 highest. For Great Neck that town has 13,644
OpenStreetMap buildings and its highest house stands on 73 m of ground at Lake Success. Where the place is not in a town,
or the buildings cannot be downloaded, the engine searches the ground within a techum as before. Which view the
Seder HaYom app follows is still to be decided.

## Running the tools

```bash
cd techum/tools
node fetch-tiles.mjs       # Microsoft footprint tiles for the New York area and Lakewood into ../data/osm (about 300 MB)
node alloptions.mjs        # every view for Great Neck and the published rulings (about 25 minutes, 14 GB of memory)
node lakewood-all.mjs      # every view from the Lakewood yeshiva, with netz times
node build-all.mjs         # the Great Neck reports (HTML; print to PDF in a browser)
node build-lakewood.mjs    # the Lakewood report
node pack-lakewood.mjs && node build-tool.mjs   # the offline workbench
```

`alloptions.mjs` and `lakewood-all.mjs` need `--max-old-space-size=14000`. `build-all.mjs` also reads `report.json`
from `gn-report.mjs` (the Great Neck close-up with OpenStreetMap dwellings).

## Data and licences

Buildings: Microsoft Global ML Building Footprints and OpenStreetMap contributors (both ODbL; the workbench's built-in
data is a derived database under the same licence). Heights: USGS 3DEP. Horizons: Zemaneh Yosef's horizon server (Maor
Naim). Weather averages: ERA5 via Open-Meteo (CC BY 4.0). Algorithms after Techum.app (Shimon Lyons, MIT). The code is
GPL-3.0-or-later, as the rest of this repository.

# Published sunrise and sunset timings, scored with the engine

The results are in [docs/EXPERIMENTS.md](../../docs/EXPERIMENTS.md), under "Testing the engine on these timings".

| Script | What it does |
|---|---|
| `schaefer-liller.mjs` | 110 sunsets over the Pacific from Hawaii and Chile (Schaefer and Liller 1990, Table 1, transcribed in `schaefer-liller-1990.tsv`). Builds each site's skyline from Copernicus GLO-30 out to 150 km and scores the engine's visible sunset over the real horizon, the same ray traced, and two secular definitions. |
| `sampson-edmonton.mjs` | 244 sunrises and 125 sunsets in Edmonton (Sampson 1994, Appendix D). The thesis may not be reproduced, so its table is not here: transcribe it into `cache/sampson-1994.tsv` to run this. Pass `gedtm` (bare earth, the default) or `copernicus` for the terrain. |
| `mount-wilson-obs.mjs` | Rarogiewicz's 250 sunsets over the Pacific from Mount Wilson, 1987-1991 (`rarogiewicz-mount-wilson.dat`: the observer's log, sent by the US Naval Observatory Library in 2026, approved for public release). Scores each last light, lower-limb and centre contact against the engine with the day's measured air, the monthly normals, the real skyline (Copernicus GLO-30 to 250 km, both observing points), and Hilton's standard ray trace. |
| `mount-wilson.mjs` | The earlier, indirect test, from before the log arrived: the engine's offset from Hilton's standard ray trace over the season, with his published statistics (USNO/AA TN 2014-05) carried across. |
| `skyline-reach.mjs` | Every day of a year at Keller's three observation points: the visible sunrise with the skyline to 60 km, to 150 km at full resolution, and to 100 km with the 4″ overview beyond 60 km (the engine's default since 2026-11-20). Reads the skylines `test/compare-observations.js --maxkm=…` saves. |
| `cushion.mjs` | How often the Sun was seen on the near side of the printed time (the 15 s cushion), and the cushion each kind of place would need for 90 / 95 / 99%. Reads the per-event results the other scripts save in `cache/`, and Keller's from `node test/compare-observations.js --dump=research/sunsets/cache/keller-residuals.json`. |
| `fetch_clim.py`, `extract_clim.py`, `era5-layering.mjs` | ERA5 monthly means by hour of day (2011-2020) around Edmonton and the Chilean coast, ray traced along each event's line of sight, against the engine's normals. |

Run the `.mjs` scripts with `node` from the repository root. They download terrain blocks and Open-Meteo normals on the
first run into `cache/` (not committed). The ERA5 scripts need a Copernicus key in `~/.cdsapirc`.
| `method-edmonton.mjs` | Sampson's Edmonton timings under Zemaneh Yosef's sunrise method (the monthly minimum temperature traced through a standard atmosphere, plus Keller & Hall's rule; sunsets with the monthly mean, traced), against the app's method and plain 34.48′ (2026-11-29). |
| `all-methods.mjs`, `blend.mjs`, `smoothrule.mjs` | Every timed sunrise and sunset (Keller, Edmonton, Schaefer & Liller, Mount Wilson) under each refraction method; a search for a smooth choice of method by the horizon's angle, tested group by group; Keller & Hall's rule hard and smooth (2026-11-29). |

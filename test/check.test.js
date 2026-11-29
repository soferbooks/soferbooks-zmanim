// Bad input throws instead of giving NaN or another day's times, and a failed terrain download is an error, not the sea
// (review ZM-04 and ZM-06, 2026-11-23).
// Usage: node test/check.test.js
import { dayZmanim, pick } from '../src/zmanim.js';
import { moonRiseSet } from '../src/moon.js';
import { Dem } from '../src/terrain/dem.js';

let n = 0, bad = 0;
const ok = (cond, what) => { n++; if (!cond) { bad++; console.log(`FAIL ${what}`); } };
const throwsType = (f, what) => { let e = null; try { f(); } catch (x) { e = x; } ok(e instanceof TypeError, `${what} throws a TypeError${e ? ` (${e.message})` : ' (did not throw)'}`); };

const GN = { lat: 40.8007, lon: -73.7285, elevation: 33 };
const D = { y: 2027, m: 6, d: 21 };
throwsType(() => dayZmanim(D, { lat: 40.8007, lng: -73.7285 }), 'lng instead of lon');
throwsType(() => dayZmanim(D, { lat: '40.8', lon: '-73.7' }), 'lat / lon as strings');
throwsType(() => dayZmanim(D, { lat: 95, lon: 0 }), 'lat 95');
throwsType(() => dayZmanim(D, { lat: 40.8, lon: 286.25 }), 'lon 286.25 (0-360)');
throwsType(() => dayZmanim({ y: 2026, m: 13, d: 1 }, GN), 'month 13');
throwsType(() => dayZmanim({ y: 2027, m: 2, d: 30 }, GN), '30 February');
throwsType(() => dayZmanim(new Date(Date.UTC(2027, 5, 21)), GN), 'a JavaScript Date');
throwsType(() => dayZmanim({ year: 2027, month: 6, day: 21 }, GN), '{ year, month, day }');
throwsType(() => dayZmanim(D, { ...GN, utcOffset: 20 }), 'utcOffset 20');
throwsType(() => pick(dayZmanim(D, GN), 'degree'), "pick's unknown set 'degree'");
throwsType(() => moonRiseSet(D, GN, 2), 'moonRiseSet direction 2');
throwsType(() => moonRiseSet(D, { lat: 40.8 }, 1), 'moonRiseSet without lon');
// Good input still works: date fields as numeric strings, no elevation, and a time for every set.
ok(Number.isFinite(dayZmanim({ y: '2027', m: '6', d: '21' }, { lat: 40.8007, lon: -73.7285 }).opinions['sunset.seaLevel']), 'string date fields and no elevation give a sunset');
for (const set of ['degrees', 'fixed', 'seasonal']) ok(Number.isFinite(pick(dayZmanim(D, GN), set).sunset), `pick ${set}`);

// Terrain: a file the server does not have is the sea; a failed download rejects with its cause, and is tried again.
{
  const missing = new Dem({ source: 'copernicus', open: async () => { throw new Error('Error fetching data.'); } });
  await missing.load([[40.5, -73.5, 0]]);
  ok(missing.elevation(40.5, -73.5, 0) === 0, 'no file: the sea (elevation 0)');
  let calls = 0;
  const offline = new Dem({ source: 'copernicus', open: async () => { calls++; throw new TypeError('fetch failed'); } });
  let err = null;
  try { await offline.load([[31.5, 35.5, 0]]); } catch (e) { err = e; }
  ok(err && err.cause instanceof TypeError, `a failed download rejects with its cause (${err?.message})`);
  try { await offline.load([[31.5, 35.5, 0]]); } catch { /* expected */ }
  ok(calls === 2, 'a failed cell is tried again on the next load');
  let gErr = null;
  const global = new Dem({ source: 'gedtm', open: async () => { throw new Error('Error fetching data.'); } });
  try { await global.load([[31.5, 35.5, 0]]); } catch (e) { gErr = e; }
  ok(gErr !== null, 'the global GEDTM file failing is an error, never the sea');
}

// The skyline's pause works without setTimeout (JavaScriptCore, QuickJS, Hermes).
{
  const saved = globalThis.setTimeout;
  delete globalThis.setTimeout;
  let e = null;
  try {
    const { computeSkyline } = await import('../src/terrain/skyline.js');
    // A DEM that is all sea: no network; the work reaches the pauses.
    const sea = new Dem({ source: 'copernicus', open: async () => { throw new Error('Error fetching data.'); } });
    await computeSkyline({ lat: 40.8, lon: -73.7 }, { dem: sea, maxKm: 3, vantage: { lat: 40.8, lon: -73.7, eye: 10 } });
  } catch (x) { e = x; }
  globalThis.setTimeout = saved;
  ok(e === null, `a skyline is computed without setTimeout${e ? ` (${e.message})` : ''}`);
}

// Zemaneh Yosef's horizon server (royhorizon.js), with a fake server: a 503 "computing" answer is asked again, and the
// answer becomes a skyline whose angle is the point's apparent elevation (curvature, k = 0.13).
{
  const { fetchRoyHorizon, skylineFromRoy } = await import('../src/terrain/royhorizon.js');
  const entry = (az, d, h) => ({ azimuthDeg: az, distanceKm: d, heightM: h, floorM: 0 });
  const answer = { params: { eyeM: 1.6, minKm: 0.3, maxKm: 150 }, terrain: { layers: 'x' }, points: [{ lat: 31.75, lon: 35.24, ground: 750, height: 751.6,
    sunrise: [entry(60, 60, 950), entry(60.1, 60, 950)], sunset: [entry(240, 1.2, 790), entry(240.1, 1.2, 790)] }] };
  let calls = 0;
  const fake = async () => (++calls === 1 ? { ok: false, status: 503, json: async () => ({ computing: true, retryAfterS: 0 }) } : { ok: true, status: 200, json: async () => answer });
  const saved = globalThis.setTimeout; globalThis.setTimeout = (f) => saved(f, 0);
  const j = await fetchRoyHorizon(31.75, 35.24, { fetchFn: fake });
  globalThis.setTimeout = saved;
  ok(calls === 2 && j.points[0].height === 751.6, 'the horizon server: a 503 while computing is asked again');
  const sky = skylineFromRoy(j);
  const R = 6371000, want = Math.atan((950 - 751.6) / 60000 - (60000 * 0.87) / (2 * R)) * 180 / Math.PI;
  ok(Math.abs(sky.east.angle[0] - want) < 0.002 && sky.vantage.eye === 751.6 && sky.east.az0 === 60 && sky.west.dist[0] === 1200, `the server's horizon as a skyline (${sky.east.angle[0]}° against ${want.toFixed(4)}°)`);
}
// With no weather data, the visible sunrise takes the standard air at the eye's height: the standard 34.48′ at sea level,
// less up high.
{
  const { standardAirAt, horizonRefraction, STANDARD_REFRACTION_DEG } = await import('../src/refraction.js');
  ok(Math.abs(horizonRefraction(standardAirAt(0)) - STANDARD_REFRACTION_DEG) < 1e-12, 'standard air at sea level is the standard 34.48′');
  const r750 = horizonRefraction(standardAirAt(750)) * 60;
  ok(r750 > 31.5 && r750 < 32.5, `standard air at 750 m: ${r750.toFixed(2)}′`);
}

console.log(bad ? `${bad} of ${n} input checks failed` : `checks: all ${n} pass (bad input throws; a failed terrain download is an error)`);
process.exit(bad ? 1 : 0);

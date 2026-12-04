// Every squares-joining option over the 7 Microsoft footprint tiles already on disk (no new downloads), and Lakewood:
// 'no' (Rav Elyashiv), one box ('no' + oneBoxCity), 'once' (chain, each town keeps its square), 'repeat' (squared
// again and again), 'peninei' (common square unless the corner gap exceeds 4000 amot). For each: Great Neck's city,
// the nine published NYC rulings, Lakewood at 48 and 54 cm, highest dwelling ground and its visible sunrise/sunset 2027.
import { fileURLToPath } from 'node:url';
import { readFileSync, writeFileSync, createReadStream } from 'node:fs';
import { createGunzip } from 'node:zlib';
import { createInterface } from 'node:readline';
const RUL = process.env.TECHUM_DATA ?? fileURLToPath(new URL('../data/', import.meta.url)), E = new URL('../../src/', import.meta.url).href; // data/osm/ms-*.csv.gz: Microsoft footprint tiles (see ../README.md)
const { halachicCities, cityAt, oneBoxCity } = await import(E + 'techum.js');
const { Dem } = await import(E + 'terrain/dem.js');
const { fetchRoyHorizon, skylineFromRoy } = await import(E + 'terrain/royhorizon.js');
const { visibleRiseSet } = await import(E + 'terrain/visible.js');
const { stationPressure, normalForDay } = await import(E + 'refraction.js');
const OPTS = [['elyashiv', 'no'], ['onebox', 'no'], ['once', 'once'], ['peninei', 'peninei'], ['repeat', 'repeat']];
const ONLY = process.argv[2]; // optional: run only this part ('lakewood' or 'nyc')
// one option's view from town k: its towns (city indices), squares, member count
const view = (key, r, k) => {
  if (k == null || k < 0) return null; const c = r.cities[k];
  if (key === 'elyashiv') return { ks: new Set([k]), squares: [c.ribua], members: c.members, ribua: c.ribua };
  if (key === 'onebox') { const o = oneBoxCity(r, k); return { ks: new Set(o.cities), squares: o.squares, members: o.members, ribua: o.ribua }; }
  return { ks: new Set([k]), squares: c.squares ?? [c.ribua], members: c.members, ribua: c.ribua };
};
const within = (r, squares, p) => { const F = r.frame, T = 2000 * r.amah, [x, y] = F.to(...p); return squares.some((sq) => { const [a, b] = F.to(sq.south, sq.west), [c, d] = F.to(sq.north, sq.east); return x >= a - T && x <= c + T && y >= b - T && y <= d + T; }); };
const status = (r, v, at, p) => (at >= 0 && v.ks.has(at) ? 'same city' : within(r, v.squares, p) ? 'within the techum' : 'beyond the techum');
const FILE = 'alloptions-result.json';
let out; try { out = JSON.parse(readFileSync(FILE)); } catch { out = { nyc: {}, lakewood: {} }; }
// ---- Lakewood (small file)
if (ONLY !== 'nyc') {
  const B = JSON.parse(readFileSync(RUL + 'osm/lakewood-ms.json'));
  const P = { yeshiva: [40.1007, -74.2202], south: [40.0830, -74.2150], kimball: [40.0732, -74.2194], brick: [40.0766, -74.1330] };
  for (const [key, rj] of OPTS) for (const amah of ['naeh', 'moshe']) {
    const r = halachicCities(B, 40.09, -74.2, { amah, triangle: false, ribuaJoins: rj, dwellingsOnly: false });
    const at = Object.fromEntries(Object.entries(P).map(([n, p]) => [n, cityAt(r, ...p, 600)]));
    for (const from of ['yeshiva', 'south']) {
      const v = view(key, r, at[from]);
      const row = Object.fromEntries(Object.keys(P).filter((n) => n !== from).map((n) => [n, status(r, v, at[n], P[n])]));
      (out.lakewood[key] ??= {})[`${amah}-${from}`] = { ...row, buildings: v.members.length, squares: v.squares.length };
      console.log('lakewood', key, amah, from, JSON.stringify(out.lakewood[key][`${amah}-${from}`]));
    }
  }
  writeFileSync(FILE, JSON.stringify(out));
}
if (ONLY === 'lakewood') process.exit(0);
// ---- NYC region
const TILES = ['032010111', '032010110', '032011000', '030232333', '032010101', '030232332', '032010112'];
const B = [];
for (const q of TILES) for await (const line of createInterface({ input: createReadStream(`${RUL}osm/ms-${q}.csv.gz`).pipe(createGunzip()) })) {
  if (!line) continue; const g = JSON.parse(line).geometry; const ring = g.type === 'Polygon' ? g.coordinates[0] : g.coordinates[0][0];
  B.push({ ring: ring.map(([lo, la]) => [la, lo]), tag: 'yes' });
}
console.log('buildings', B.length);
const cen = (b) => { let la = 0, lo = 0; for (const p of b.ring) { la += p[0]; lo += p[1]; } return [la / b.ring.length, lo / b.ring.length]; };
const P = { greatNeck: [40.807934, -73.746343], brooklyn: [40.6501, -73.9496], williamsburg: [40.7081, -73.9571], lowerEastSide: [40.7150, -73.9843], midtown: [40.7549, -73.9840], washHeights: [40.8501, -73.9352], riverdale: [40.8896, -73.9097], bronx: [40.8448, -73.8648], yonkers: [40.9312, -73.8987], whitePlains: [41.0340, -73.7629], statenIsland: [40.6020, -74.1110], monsey: [41.1112, -74.0685], lakewood: [40.1007, -74.2202], southLakewood: [40.0830, -74.2150], flushing: [40.7580, -73.8303], fiveTowns: [40.6290, -73.7300], glenCove: [40.8623, -73.6335], hicksville: [40.7684, -73.5251], newark: [40.7357, -74.1724] };
const dem = new Dem({ source: 'auto-bare' });
let last = null;
for (const [key, rj] of OPTS) {
  if (ONLY && ONLY !== 'nyc' && ONLY !== key) continue;
  const t0 = Date.now();
  const r = last && last.rj === rj ? last.r : (last = null, { rj, r: halachicCities(B, 40.8, -73.75, { triangle: false, ribuaJoins: rj, dwellingsOnly: false }) }).r;
  last = { rj, r };
  const at = {}, V = {}; for (const [n, p] of Object.entries(P)) { at[n] = cityAt(r, ...p, 300); V[n] = view(key, r, at[n]); }
  const same = (a, b) => !!V[a] && at[b] >= 0 && V[a].ks.has(at[b]), reach = (a, b) => !!V[a] && (same(a, b) || within(r, V[a].squares, P[b]));
  const checks = {
    brooklynQueens: same('brooklyn', 'flushing'), bronxWhitePlains: same('bronx', 'yonkers') && same('bronx', 'whitePlains'),
    monseyManhattan: !reach('monsey', 'midtown'), manhattanBrooklyn: same('midtown', 'williamsburg') || same('williamsburg', 'midtown'),
    riverdaleToWH: reach('riverdale', 'washHeights'), southLakewood: same('lakewood', 'southLakewood') || same('southLakewood', 'lakewood'),
    whToRiverdale: !reach('washHeights', 'riverdale'), statenIsland: !reach('brooklyn', 'statenIsland'), williamsburgLES: !reach('williamsburg', 'lowerEastSide'),
  };
  const gn = V.greatNeck, inGN = Object.fromEntries(Object.keys(P).map((n) => [n, status(r, gn, at[n], P[n])]));
  const pts = gn.members.map((i) => cen(B[i]));
  const cells = new Map(); for (const [la, lo] of pts) { const kk = `${Math.floor(la * 100)},${Math.floor(lo * 100)}`; cells.set(kk, (cells.get(kk) ?? 0) + 1); }
  await dem.load(pts.map((p) => [p[0], p[1], 3]));
  const coarse = pts.map((p, i) => [dem.elevation(p[0], p[1], 3), i]).filter((x) => Number.isFinite(x[0])).sort((a, b) => b[0] - a[0]).slice(0, 400);
  await dem.load(coarse.map(([, i]) => [pts[i][0], pts[i][1], 0]));
  let best = null; for (const [, i] of coarse) { const g = dem.elevation(pts[i][0], pts[i][1], 0); if (Number.isFinite(g) && (!best || g > best.g)) best = { g, at: pts[i] }; }
  out.nyc[key] = { members: pts.length, towns: gn.ks.size, squares: gn.squares.length, ribua: gn.ribua, inGN, checks, score: Object.values(checks).filter(Boolean).length, highest: best, cells: [...cells], squaresList: gn.squares.length <= 400 ? gn.squares : [], share: pts.length / B.length };
  console.log(key, pts.length, 'towns', gn.ks.size, 'squares', gn.squares.length, 'score', out.nyc[key].score, JSON.stringify(checks), 'highest', best.g.toFixed(1), best.at.map((x) => x.toFixed(5)).join(','), JSON.stringify(gn.ribua), ((Date.now() - t0) / 1000).toFixed(0), 's');
  console.log('  inGN', JSON.stringify(inGN));
  writeFileSync(FILE, JSON.stringify(out));
}
// visible sunrise and sunset in 2027 at each option's highest point
const N = { monthlyT: [-0.24, 0.4, 4.09, 9.85, 15.44, 20.89, 24.22, 23.37, 19.87, 13.74, 7.91, 2.97], monthlyP: [1015.8, 1015.1, 1014.7, 1013.2, 1013.7, 1012.4, 1012.5, 1013.9, 1015.6, 1015.4, 1016.6, 1015.9], alt: 18 };
async function times(at) {
  const sky = skylineFromRoy(await fetchRoyHorizon(at[0], at[1], { eyeM: 1.6, minKm: 0.3 })), days = [];
  for (let t = Date.UTC(2027, 0, 1); t < Date.UTC(2028, 0, 1); t += 86400000) {
    const g = new Date(t), date = { y: g.getUTCFullYear(), m: g.getUTCMonth() + 1, d: g.getUTCDate() }, eye = sky.vantage.eye;
    const air = { tempC: normalForDay(N.monthlyT, date) - 0.0065 * (eye - N.alt), pressure: stationPressure(normalForDay(N.monthlyP, date), eye) };
    const v = visibleRiseSet(date, sky, { refraction: { sunrise: air, sunset: air }, cushionS: 0 });
    days.push({ date: `${date.m}/${date.d}`, rise: v.sunrise?.raw ?? null, set: v.sunset?.raw ?? null });
  }
  return { eye: sky.vantage.eye, ground: sky.vantage.ground, at: [sky.vantage.lat, sky.vantage.lon], days };
}
const cache = new Map();
for (const key of Object.keys(out.nyc)) { if (out.nyc[key].times) continue; const a = out.nyc[key].highest.at, id = a.join(); if (!cache.has(id)) cache.set(id, await times(a)); out.nyc[key].times = cache.get(id); console.log('times', key, out.nyc[key].times.eye); }
writeFileSync(FILE, JSON.stringify(out)); console.log('written');

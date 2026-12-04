// Lakewood under every view on joining squares, from the yeshiva (BMG), over the 7 Microsoft footprint tiles on disk
// (48 cm amah; 54 cm comes from alloptions-result.json's Lakewood file run). For each view: the yeshiva's city, where
// nearby places fall, the highest dwelling ground (whole city, and within 2000 amot of the yeshiva), visible sunrise and
// sunset in 2027 with Lakewood's ERA5 normals; the close-up of the towns around Lakewood for the map; nearest gaps.
import { fileURLToPath } from 'node:url';
import { readFileSync, writeFileSync, createReadStream } from 'node:fs';
import { createGunzip } from 'node:zlib';
import { createInterface } from 'node:readline';
const ROOT = process.env.TECHUM_DATA ?? fileURLToPath(new URL('../data/', import.meta.url)), RUL = ROOT, E = new URL('../../src/', import.meta.url).href;
const { halachicCities, cityAt, oneBoxCity } = await import(E + 'techum.js');
const { Dem } = await import(E + 'terrain/dem.js');
const { fetchRoyHorizon, skylineFromRoy } = await import(E + 'terrain/royhorizon.js');
const { visibleRiseSet } = await import(E + 'terrain/visible.js');
const { stationPressure, normalForDay } = await import(E + 'refraction.js');
const NL = JSON.parse(readFileSync(ROOT + 'normals.json')).lakewood;
const OPTS = [['elyashiv', 'no'], ['onebox', 'no'], ['once', 'once'], ['peninei', 'peninei'], ['repeat', 'repeat']];
const YESHIVA = [40.1007, -74.2202];
const P = { yeshiva: YESHIVA, south: [40.0830, -74.2150], kimball: [40.0732, -74.2194], brick: [40.0766, -74.1330], tomsRiver: [39.9537, -74.1979], jackson: [40.1005, -74.3560], howell: [40.1426, -74.1900], freehold: [40.2601, -74.2738], monsey: [41.1112, -74.0685], midtown: [40.7549, -73.9840], greatNeck: [40.807934, -73.746343] };
const view = (key, r, k) => {
  const c = r.cities[k];
  if (key === 'elyashiv') return { ks: new Set([k]), squares: [c.ribua], members: c.members, ribua: c.ribua, techum: c.techum };
  if (key === 'onebox') { const o = oneBoxCity(r, k); return { ks: new Set(o.cities), squares: o.squares, members: o.members, ribua: o.ribua, techum: o.techum }; }
  return { ks: new Set([k]), squares: c.squares ?? [c.ribua], members: c.members, ribua: c.ribua, techum: c.techum };
};
const within = (r, squares, p) => { const F = r.frame, T = 2000 * r.amah, [x, y] = F.to(...p); return squares.some((sq) => { const [a, b] = F.to(sq.south, sq.west), [c, d] = F.to(sq.north, sq.east); return x >= a - T && x <= c + T && y >= b - T && y <= d + T; }); };
const status = (r, v, at, p) => (at >= 0 && v.ks.has(at) ? 'same city' : within(r, v.squares, p) ? 'within the techum' : 'beyond the techum');
const TILES = ['032010111', '032010110', '032011000', '030232333', '032010101', '030232332', '032010112'];
const B = [];
for (const q of TILES) for await (const line of createInterface({ input: createReadStream(`${RUL}osm/ms-${q}.csv.gz`).pipe(createGunzip()) })) {
  if (!line) continue; const g = JSON.parse(line).geometry; const ring = g.type === 'Polygon' ? g.coordinates[0] : g.coordinates[0][0];
  B.push({ ring: ring.map(([lo, la]) => [la, lo]), tag: 'yes' });
}
console.log('buildings', B.length);
const cen = (b) => { let la = 0, lo = 0; for (const p of b.ring) { la += p[0]; lo += p[1]; } return [la / b.ring.length, lo / b.ring.length]; };
const KX = Math.cos((40.1 * Math.PI) / 180), metres = (a, b) => Math.hypot((a[0] - b[0]) * 110574, (a[1] - b[1]) * 111320 * KX);
const AREA = [39.99, -74.34, 40.20, -74.07]; // close-up map
const dem = new Dem({ source: 'auto-bare' });
const out = { views: {}, closeup: null, gaps: [] };
let last = null;
for (const [key, rj] of OPTS) {
  const t0 = Date.now();
  const r = last && last.rj === rj ? last.r : halachicCities(B, 40.1, -74.2, { triangle: false, ribuaJoins: rj, dwellingsOnly: false });
  last = { rj, r };
  const at = Object.fromEntries(Object.entries(P).map(([n, p]) => [n, cityAt(r, ...p, 600)]));
  const v = view(key, r, at.yeshiva), places = Object.fromEntries(Object.keys(P).filter((n) => n !== 'yeshiva').map((n) => [n, status(r, v, at[n], P[n])]));
  // from South Lakewood back to the yeshiva
  const vs = view(key, r, at.south), back = status(r, vs, at.yeshiva, YESHIVA);
  const pts = v.members.map((i) => cen(B[i]));
  await dem.load(pts.map((p) => [p[0], p[1], 3]));
  const top = (list) => { const c = list.map((i) => [dem.elevation(pts[i][0], pts[i][1], 3), i]).filter((x) => Number.isFinite(x[0])).sort((a, b) => b[0] - a[0]).slice(0, 300); return c; };
  const all = pts.map((_, i) => i), near = all.filter((i) => metres(pts[i], YESHIVA) <= 960);
  const best = async (list) => { const c = top(list); await dem.load(c.map(([, i]) => [pts[i][0], pts[i][1], 0])); let b = null; for (const [, i] of c) { const g = dem.elevation(pts[i][0], pts[i][1], 0); if (Number.isFinite(g) && (!b || g > b.g)) b = { g, at: pts[i] }; } return b; };
  const highest = await best(all), nearHigh = await best(near);
  const cells = new Map(); for (const [la, lo] of pts) { const k = `${Math.floor(la * 100)},${Math.floor(lo * 100)}`; cells.set(k, (cells.get(k) ?? 0) + 1); }
  out.views[key] = { members: pts.length, towns: v.ks.size, squares: v.squares.length, ribua: v.ribua, techum: v.techum, places, southToYeshiva: back, highest, nearHigh, cells: [...cells], squaresList: v.squares.length <= 400 ? v.squares : [] };
  console.log(key, pts.length, 'towns', v.ks.size, 'squares', v.squares.length, JSON.stringify(places), 'back', back, 'highest', highest.g.toFixed(1), highest.at.map((x) => x.toFixed(5)).join(','), 'near', nearHigh.g.toFixed(1), nearHigh.at.map((x) => x.toFixed(5)).join(','), ((Date.now() - t0) / 1000).toFixed(0), 's');
  if (key === 'onebox') {
    // close-up: every building in the map area with its town (view A), the one-box towns and their squares
    const ys = new Set(v.ks), cityOf = new Map(); r.cities.forEach((c, k) => { for (const i of c.members) cityOf.set(i, k); });
    const bl = []; B.forEach((b, i) => { const p = cen(b); if (p[0] >= AREA[0] && p[0] <= AREA[2] && p[1] >= AREA[1] && p[1] <= AREA[3]) { const k = cityOf.get(i) ?? -1; bl.push([+p[0].toFixed(5), +p[1].toFixed(5), k === at.yeshiva ? 2 : ys.has(k) ? 1 : k >= 0 ? 0 : -1]); } });
    const A = r.cities[at.yeshiva];
    out.closeup = { area: AREA, buildings: bl, home: { ribua: A.ribua, techum: A.techum, members: A.members.length }, joined: [...ys].filter((k) => k !== at.yeshiva).map((k) => ({ n: r.cities[k].members.length, ribua: r.cities[k].ribua, c: cen(B[r.cities[k].members[0]]) })) };
    // nearest gaps (wall vertex to wall vertex) from the yeshiva's town to the towns nearest it
    const grid = new Map(), G = 0.004, gk = (la, lo) => `${Math.floor(la / G)},${Math.floor(lo / G)}`;
    for (const i of A.members) for (const p of B[i].ring) { const k = gk(...p); (grid.get(k) ?? grid.set(k, []).get(k)).push(p); }
    const bestTo = new Map();
    r.cities.forEach((c, k) => { if (k === at.yeshiva) return; const box = c.ribua; if (box.north < A.ribua.south - 0.03 || box.south > A.ribua.north + 0.03 || box.east < A.ribua.west - 0.04 || box.west > A.ribua.east + 0.04) return;
      let bd = Infinity, bp = null; for (const i of c.members) for (const p of B[i].ring) { const [gy, gx] = [Math.floor(p[0] / G), Math.floor(p[1] / G)]; for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) for (const q of grid.get(`${gy + dy},${gx + dx}`) ?? []) { const d = metres(p, q); if (d < bd) { bd = d; bp = [p, q]; } } }
      if (bd < Infinity) bestTo.set(k, { k, n: c.members.length, metres: Math.round(bd), at: bp, oneBox: ys.has(k) }); });
    out.gaps = [...bestTo.values()].filter((g) => g.n >= 30).sort((a, b) => a.metres - b.metres).slice(0, 8);
    console.log('gaps', JSON.stringify(out.gaps.map((g) => [g.n, g.metres, g.oneBox, g.at[0].map((x) => x.toFixed(4))])));
  }
  writeFileSync('lakewood-result.json', JSON.stringify(out));
}
// visible sunrise and sunset, 2027, Lakewood normals
async function times(at, eyeM = 1.6) {
  const sky = skylineFromRoy(await fetchRoyHorizon(at[0], at[1], { eyeM, minKm: 0.3 })), days = [];
  for (let t = Date.UTC(2027, 0, 1); t < Date.UTC(2028, 0, 1); t += 86400000) {
    const g = new Date(t), date = { y: g.getUTCFullYear(), m: g.getUTCMonth() + 1, d: g.getUTCDate() }, eye = sky.vantage.eye;
    const air = { tempC: normalForDay(NL.monthlyT, date) - 0.0065 * (eye - NL.tempStationAlt), pressure: stationPressure(normalForDay(NL.monthlyP, date), eye) };
    const v = visibleRiseSet(date, sky, { refraction: { sunrise: air, sunset: air }, cushionS: 0 });
    days.push({ date: `${date.m}/${date.d}`, rise: v.sunrise?.raw ?? null, set: v.sunset?.raw ?? null });
  }
  return { eye: sky.vantage.eye, ground: sky.vantage.ground, at: [sky.vantage.lat, sky.vantage.lon], days };
}
const cache = new Map(), T = async (at, eyeM) => { const id = at.join() + '|' + (eyeM ?? 1.6); if (!cache.has(id)) cache.set(id, await times(at, eyeM)); return cache.get(id); };
for (const [key, o] of Object.entries(out.views)) {
  o.times = await T(o.highest.at); o.nearTimes = await T(o.nearHigh.at);
  // a far point's height applied over the yeshiva's within-2000-amot spot
  if (metres(o.highest.at, YESHIVA) > 20000) o.raised = await T(o.nearHigh.at, +(o.times.eye - o.nearTimes.ground).toFixed(1));
  console.log('times', key, o.times.eye, o.nearTimes.eye, o.raised?.eye ?? '');
}
writeFileSync('lakewood-result.json', JSON.stringify(out)); console.log('written');

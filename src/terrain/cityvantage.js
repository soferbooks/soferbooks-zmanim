// The candidate high points for visible sunrise and sunset, taken from the town the location stands in (ibur ha'ir,
// techum.js) under the strictest view on joining squares: squares that overlap do not join towns (view A: Rav Elyashiv,
// Machaneh Yisrael pp. 19–22; Rav Nissim Karelitz; Rav Belsky). The whole town counts, as Luach Ahavat Shalom stands "on the
// highest hill in the city" (Mordy, 2026-12-04: "for now we can for sure use the strictest opinion for techum").
// Only dwellings are high points: a house's ground, eye 1.6 m above it. The town's buildings come from OpenStreetMap
// (fetchOsmBuildings) or from opts.fetchBuildings; the box around the location grows until the town lies inside it.
import { Dem } from './dem.js';
import { halachicCities, cityAt, fetchOsmBuildings } from '../techum.js';

export const CITY_OPINION = { ribuaJoins: 'no', amah: 'naeh' }; // view A; Rav Chaim Na'eh's 48 cm amah
const M_LAT = 110574, mLon = (lat) => 111320 * Math.cos((lat * Math.PI) / 180);

/**
 * The town around a place and its highest dwellings: { candidates: [{ lat, lon, ground }], city: { buildings, ribua,
 * techum, edge } } or null when the place is not in a town (no 6 dwellings joined within 70⅔ amot of it).
 * opts: { dem, source, fetchBuildings(bbox) → [{ ring: [[lat, lon], …], tag }], fetchFn, opinion, count, windowM, sepM,
 *   startKm, maxKm, reachM }. edge: the town reached maxKm and may be larger still.
 */
export async function cityVantages(place, opts = {}) {
  const fetchBuildings = opts.fetchBuildings ?? ((bbox) => fetchOsmBuildings(bbox, { fetchFn: opts.fetchFn ?? fetch }));
  const opinion = { ...CITY_OPINION, ...opts.opinion }, reach = opts.reachM ?? 150;
  let half = (opts.startKm ?? 3) * 1000, r, k, B, edge = false;
  for (;;) {
    const dLa = half / M_LAT, dLo = half / mLon(place.lat), bbox = [place.lat - dLa, place.lon - dLo, place.lat + dLa, place.lon + dLo];
    B = await fetchBuildings(bbox);
    r = halachicCities(B, place.lat, place.lon, opinion);
    k = cityAt(r, place.lat, place.lon, reach);
    if (k < 0) return null;
    const q = r.cities[k].ribua, m = 300 / M_LAT, mo = 300 / mLon(place.lat);
    const touches = q.south < bbox[0] + m || q.north > bbox[2] - m || q.west < bbox[1] + mo || q.east > bbox[3] - mo;
    if (!touches) break;
    if (half >= (opts.maxKm ?? 24) * 1000) { edge = true; break; }
    half *= 2;
  }
  const city = r.cities[k], pts = city.members.map((i) => { const ring = B[i].ring; let a = 0, b = 0; for (const p of ring) { a += p[0]; b += p[1]; } return [a / ring.length, b / ring.length]; });
  const dem = opts.dem ?? new Dem({ source: opts.source ?? 'auto-bare' });
  await dem.load(pts.map((p) => [p[0], p[1], 0]));
  const hs = pts.map((p) => ({ lat: p[0], lon: p[1], ground: dem.elevation(p[0], p[1], 0) })).filter((h) => Number.isFinite(h.ground));
  // local high points among the dwellings: no other dwelling within windowM stands higher; highest first, sepM apart
  const windowM = opts.windowM ?? 90, sepM = opts.sepM ?? 150, count = opts.count ?? 8, G = windowM, grid = new Map();
  const xy = (h) => [(h.lon - place.lon) * mLon(place.lat), (h.lat - place.lat) * M_LAT];
  hs.forEach((h, i) => { const [x, y] = xy(h), key = `${Math.floor(x / G)},${Math.floor(y / G)}`; (grid.get(key) ?? grid.set(key, []).get(key)).push(i); });
  const peaks = hs.filter((h) => { const [x, y] = xy(h), gx = Math.floor(x / G), gy = Math.floor(y / G);
    for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) for (const j of grid.get(`${gx + a},${gy + b}`) ?? []) { const o = hs[j], [u, v] = xy(o); if (o.ground > h.ground && Math.hypot(u - x, v - y) <= windowM) return false; }
    return true; }).sort((a, b) => b.ground - a.ground);
  const out = [];
  for (const p of peaks) { if (out.length >= count) break; const [x, y] = xy(p); if (out.every((q) => { const [u, v] = xy(q); return Math.hypot(u - x, v - y) >= sepM; })) out.push(p); }
  return { candidates: out, city: { buildings: city.members.length, ribua: city.ribua, techum: city.techum, edge, opinion } };
}

// Great Neck for the posek's report: the halachic city under the majority view (overlapping squares join, the joined city is
// squared again) and under Rav Elyashiv (squares do not join); each city's square and techum; the highest dwelling ground
// (vantage for netz hanirah) within 2000 amot of the location and in the whole city; visible sunrise and sunset over 2027
// from each vantage. Writes report.json and per-building classes for the maps.
import { readFileSync, writeFileSync } from 'node:fs';
const E = new URL('../../src/', import.meta.url).href;
const { halachicCities, cityAt, oneBoxCity, NOT_DWELLING } = await import(E + 'techum.js');
const { Dem } = await import(E + 'terrain/dem.js');
const { fetchRoyHorizon, skylineFromRoy } = await import(E + 'terrain/royhorizon.js');
const { visibleRiseSet } = await import(E + 'terrain/visible.js');
const { stationPressure, normalForDay } = await import(E + 'refraction.js');
const B = [], seen = new Set();
for (let i = 1; i <= 4; i++) for (const e of JSON.parse(readFileSync(`tile${i}.json`)).elements) {
  const id = `${e.type}/${e.id}`; if (seen.has(id)) continue; seen.add(id);
  const rings = e.type === 'way' ? [e.geometry] : (e.members ?? []).filter((m) => m.role === 'outer' && m.geometry).map((m) => m.geometry);
  for (const g of rings) if (g && g.length >= 3) B.push({ ring: g.map((p) => [p.lat, p.lon]), tag: e.tags?.building ?? 'yes' });
}
const ME = [40.807934, -73.746343];
const PLACES = { 'Great Neck': ME, 'Kings Point': [40.8198, -73.7354], 'Great Neck Plaza': [40.7868, -73.7265], 'Lake Success': [40.7706, -73.7179], 'Little Neck': [40.7629, -73.7323],
  'Douglaston': [40.7687, -73.747], 'Bayside': [40.7685, -73.7771], 'Manhasset': [40.7979, -73.6996], 'Port Washington': [40.8257, -73.6982], 'New Hyde Park': [40.7468, -73.6879], 'Roslyn': [40.7998, -73.6510] };
const centroid = (b) => [b.ring.reduce((s, p) => s + p[0], 0) / b.ring.length, b.ring.reduce((s, p) => s + p[1], 0) / b.ring.length];
const dem = new Dem({ source: 'auto-bare' });
await dem.load(B.map((b) => [...centroid(b), 0]));
const N = { monthlyT: [-0.24, 0.4, 4.09, 9.85, 15.44, 20.89, 24.22, 23.37, 19.87, 13.74, 7.91, 2.97], monthlyP: [1015.8, 1015.1, 1014.7, 1013.2, 1013.7, 1012.4, 1012.5, 1013.9, 1015.6, 1015.4, 1016.6, 1015.9], alt: 18 };
const skyCache = new Map();
async function times(at) {
  const k = at.join(','); if (!skyCache.has(k)) skyCache.set(k, skylineFromRoy(await fetchRoyHorizon(at[0], at[1], { eyeM: 1.6, minKm: 0.3 })));
  const sky = skyCache.get(k), out = [];
  for (let t = Date.UTC(2027, 0, 1); t < Date.UTC(2028, 0, 1); t += 86400000) {
    const g = new Date(t), date = { y: g.getUTCFullYear(), m: g.getUTCMonth() + 1, d: g.getUTCDate() }, eye = sky.vantage.eye;
    const air = { tempC: normalForDay(N.monthlyT, date) - 0.0065 * (eye - N.alt), pressure: stationPressure(normalForDay(N.monthlyP, date), eye) };
    const v = visibleRiseSet(date, sky, { refraction: { sunrise: air, sunset: air }, cushionS: 0 });
    out.push({ date: `${date.m}/${date.d}`, rise: v.sunrise?.raw ?? null, set: v.sunset?.raw ?? null, angle: v.sunrise?.angle, dist: v.sunrise?.dist });
  }
  return { eye: sky.vantage.eye, ground: sky.vantage.ground, at: [sky.vantage.lat, sky.vantage.lon], days: out };
}
const report = { built: new Date().toISOString(), buildings: B.length, area: [40.745, -73.79, 40.875, -73.62], opinions: {} };
const classes = {};
for (const [key, ribuaJoins] of [['majority', 'no'], ['elyashiv', 'no']]) {
  const r = halachicCities(B, 40.81, -73.7, { triangle: false, ribuaJoins });
  const home = cityAt(r, ...ME, 250), ob = key === 'majority' ? oneBoxCity(r, home) : null, inC = new Set(ob ? ob.cities : [home]);
  const c = ob ? { members: ob.members, ribua: ob.ribua, techum: ob.techum, squares: ob.squares, links: r.cities[home].links } : r.cities[home], members = new Set(c.members);
  const T = 2000 * r.amah;
  // vantages: highest dwelling ground in the city, (1) within 2000 amot of the location, (2) anywhere in the city (within the map)
  let near = null, whole = null; const me = r.frame.to(...ME);
  for (const i of members) { const p = centroid(B[i]), g = dem.elevation(p[0], p[1], 0), q = r.frame.to(...p);
    if (Math.hypot(q[0] - me[0], q[1] - me[1]) <= T && (!near || g > near.g)) near = { g, at: p };
    if (!whole || g > whole.g) whole = { g, at: p }; }
  const joined = Object.entries(PLACES).filter(([n, p]) => n !== 'Great Neck' && inC.has(cityAt(r, ...p, 250))).map(([n]) => n);
  const links = c.links.filter((l) => l.how !== 'squares overlap').map((l) => Math.round(l.metres));
  report.opinions[key] = { squares: c.squares ?? [c.ribua], ribuaJoins, amah: r.amah, members: members.size, ribua: c.ribua, techum: c.techum, joined,
    joinedBySquares: c.links.some((l) => l.how === 'squares overlap'), linksCount: links.length, reachesMapEdge: c.ribua.west < -73.785 || c.ribua.east > -73.625 || c.ribua.north > 40.87 || c.ribua.south < 40.75,
    vantageNear: { ground: near.g, at: near.at }, vantageWhole: { ground: whole.g, at: whole.at } };
  classes[key] = B.map((b, i) => { if (r.excluded.has(i)) return r.excluded.get(i).startsWith('smaller') ? 's' : 'x'; const k = r.cityOf.get(i); return inC.has(k) ? 'h' : k >= 0 ? 'o' : 'l'; });
  console.log(key, members.size, 'buildings; joined:', joined.join(', '), '| near vantage', near.g.toFixed(1), near.at.map((x) => x.toFixed(5)), '| whole', whole.g.toFixed(1), whole.at.map((x) => x.toFixed(5)));
}
// times from each distinct vantage
const vantages = { near: report.opinions.elyashiv.vantageNear.at, elyashivWhole: report.opinions.elyashiv.vantageWhole.at, majorityWhole: report.opinions.majority.vantageWhole.at };
report.times = {};
for (const [k, at] of Object.entries(vantages)) { report.times[k] = await times(at); console.log('times', k, report.times[k].eye); }
writeFileSync('report.json', JSON.stringify(report));
writeFileSync('report-classes.json', JSON.stringify({ centroids: B.map((b) => centroid(b).map((x) => +x.toFixed(6))), tags: B.map((b) => b.tag), classes }));
console.log('written');

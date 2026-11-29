// Every timed sunrise and sunset we have, scored under each refraction method, with the features that might say where
// each method works (event, horizon angle, eye height). For choosing how to apply Zemaneh Yosef's sunrise method
// (2026-11-29). Writes cache/all-methods.json (one row per event) and prints a summary.
//   Keller   2,209 sunrises, Armon HaNatziv / Neve Yaakov / Bnei Brak (test/fixtures/observations.json, not redistributed)
//   Edmonton 243 sunrises + 125 sunsets (Sampson 1994; cache/sampson-1994.tsv, not redistributed), over his measured horizon
//   SL       110 sunsets over the Pacific, Hawaii and Chile (Schaefer & Liller 1990), real horizon + sea
//   MW       250 sunsets over the Pacific from Mount Wilson (Rarogiewicz), real horizon
// Methods (observed − computed, s):
//   app      34.48′ (Bennett) scaled by P/T, daily-mean normals            (the app today)
//   std      34.48′ scaled to standard air at the eye                       (no weather)
//   trMean   ray traced through a standard atmosphere from the daily-mean normal
//   trMin    ray traced from the monthly mean daily MINIMUM (the morning's air)
//   rule     +15 s at sunrise when the night is over 13 h and the horizon is at or below 0.01° (Keller & Hall)
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
const Z = new URL('../../', import.meta.url).href;
const { visibleRiseSet } = await import(Z + 'src/terrain/visible.js');
const { stationPressure, normalForDay, standardAirAt } = await import(Z + 'src/refraction.js');
const { tableFor } = await import(Z + 'src/airprofiles.js');
const { crossing, transit } = await import(Z + 'src/sun.js');
const CACHE = new URL('./cache/', import.meta.url);
const J = (u) => JSON.parse(readFileSync(u));

// Monthly normals 1991-2020 (Open-Meteo ERA5): daily mean and minimum 2 m temperature, surface pressure, at a grid point.
async function minmean(id, lat, lon) {
  const f = new URL(`minmean_${id}.json`, CACHE);
  if (existsSync(f)) return J(f);
  for (let a = 0; a < 5; a++) {
    const r = await fetch(`https://archive-api.open-meteo.com/v1/archive?latitude=${lat}&longitude=${lon}&start_date=1991-01-01&end_date=2020-12-31&daily=temperature_2m_mean,temperature_2m_min,surface_pressure_mean&timezone=GMT`);
    if (r.status === 429) { await new Promise((res) => setTimeout(res, 65000)); continue; }
    const j = await r.json(), acc = { mean: [], min: [], p: [] };
    for (const k of Object.keys(acc)) acc[k] = Array.from({ length: 12 }, () => []);
    j.daily.time.forEach((d, i) => { const m = +d.slice(5, 7) - 1; acc.mean[m].push(j.daily.temperature_2m_mean[i]); acc.min[m].push(j.daily.temperature_2m_min[i]); acc.p[m].push(j.daily.surface_pressure_mean[i]); });
    const avg = (v) => { const x = v.filter((y) => y != null); return x.reduce((s, y) => s + y, 0) / x.length; };
    const out = { elevation: j.elevation, meanC: acc.mean.map(avg), minC: acc.min.map(avg), pressure: acc.p.map(avg) };
    writeFileSync(f, JSON.stringify(out)); return out;
  }
  throw new Error('Open-Meteo refused ' + id);
}
const air = (c, which, date, eye) => ({ tempC: normalForDay(which === 'min' ? c.minC : c.meanC, date) - 0.0065 * (eye - c.elevation),
  pressure: (normalForDay(c.pressure, date) * stationPressure(1, eye)) / stationPressure(1, c.elevation) });
const traced = (a, eye, lat) => tableFor({ levels: [{ h: eye, t: a.tempC }, { h: eye + 1000, t: a.tempC - 6.5 }], pressure: { h: eye, p: a.pressure } }, eye, lat);
const nightHours = (date, place) => {
  const g = new Date(Date.UTC(date.y, date.m - 1, date.d - 1)), prev = { y: g.getUTCFullYear(), m: g.getUTCMonth() + 1, d: g.getUTCDate() };
  return (crossing(date, place, -0.833, +1, transit(date, place)) - crossing(prev, place, -0.833, -1, transit(prev, place))) / 3600000;
};
const rows = [];
// One event under every method. sky: a skyline from the observer's eye; c: minmean normals; cfgExtra: e.g. { diskin }.
function score(set, site, date, ev, obsMs, sky, c, extra = {}) {
  const eye = sky.vantage.eye, lat = sky.vantage.lat, place = { lat, lon: sky.vantage.lon, elevation: eye };
  const airs = { app: air(c, 'mean', date, eye), std: standardAirAt(eye), trMean: traced(air(c, 'mean', date, eye), eye, lat), trMin: traced(air(c, 'min', date, eye), eye, lat) };
  const row = { set, site, ev, date: `${date.y}-${date.m}-${date.d}`, m: date.m, eye };
  for (const [k, a] of Object.entries(airs)) {
    const v = visibleRiseSet(date, sky, { ...extra, refraction: { sunrise: a, sunset: a } })[ev];
    if (!v) return;
    row[k] = (obsMs - v.raw) / 1000;
    if (k === 'app') { row.angle = v.angle; row.dist = v.dist; row.open = !!v.open; }
  }
  row.ruleOn = ev === 'sunrise' && nightHours(date, place) > 13 && row.angle <= 0.01;
  if (Object.values(row).some((x) => typeof x === 'number' && Math.abs(x) > 400 && x !== row.eye && x !== row.dist)) return; // mis-recorded
  rows.push(row);
}

// ---- Keller ----
const kel = J(new URL('../../test/fixtures/observations.json', import.meta.url));
const kSky = J(new URL('../../test/fixtures/fixture-skylines-observations-1200-auto-bare-150km-far2.json', import.meta.url));
const kClim = { druk: await minmean('jerusalem', 31.739893, 35.222088), golan: await minmean('jerusalem', 31.739893, 35.222088), zuriel: await minmean('telaviv', 32.09139, 34.782608) };
for (const r of kel.rows) {
  const [y, m, d] = r.date.split('-').map(Number), [hh, mi, ss] = r.time.split(':').map(Number);
  score('Keller', r.site, { y, m, d }, 'sunrise', Date.UTC(y, m - 1, d, hh - 2, mi, ss), kSky[r.site], kClim[r.site]);
}
// ---- Edmonton (over the horizon Sampson measured) ----
if (existsSync(new URL('sampson-1994.tsv', CACHE))) {
  const A = { lat: 53.52599, lon: -113.48732 }, B = { lat: 53.5281, lon: -113.5194 };
  const siteFor = (rise, y, m, d) => { const md = m * 100 + d;
    if (rise) return md >= 1103 || md <= 202 ? { ...A, eye: 687 } : { ...A, eye: 704 };
    if ((y === 1992 && md >= 1005) || (y === 1993 && (md <= 326 || (md >= 510 && md <= 717)))) return { ...B, eye: 728 };
    if (md >= 914 && md <= 1003) return { ...A, eye: 704 };
    return { ...A, eye: 687 }; };
  const c = await minmean('edmonton', A.lat, A.lon);
  const flat = (s, a, dkm) => { const side = (az0) => ({ az0, step: 0.1, angle: new Array(1801).fill(a), dist: new Array(1801).fill(dkm * 1000) }); return { vantage: { lat: s.lat, lon: s.lon, eye: s.eye }, params: { k: 0.13 }, east: side(0), west: side(180) }; };
  for (const l of readFileSync(new URL('sampson-1994.tsv', CACHE), 'utf8').trim().split('\n').slice(1)) {
    const x = l.split('\t'); const [mm, dd, yy] = x[2].split('/').map(Number), a = parseFloat(x[12]), dkm = parseFloat(x[13]);
    if (!x[3] || !Number.isFinite(a)) continue;
    const obs = Date.parse(`${1900 + yy}-${String(mm).padStart(2, '0')}-${String(dd).padStart(2, '0')}T${x[3]}Z`), rise = x[1] === 'D.1';
    const loc = new Date(obs + (A.lon / 15) * 3600e3), date = { y: loc.getUTCFullYear(), m: loc.getUTCMonth() + 1, d: loc.getUTCDate() };
    score('Edmonton', 'Edmonton', date, rise ? 'sunrise' : 'sunset', obs, flat(siteFor(rise, date.y, date.m, date.d), a, dkm || 15), c);
  }
}
// ---- Schaefer & Liller (sunsets over the Pacific; terrain, else the sea from the eye) ----
for (const l of readFileSync(new URL('schaefer-liller-1990.tsv', import.meta.url), 'utf8').trim().split('\n').slice(1)) {
  const [, site, lat, lon, alt, , date, ut] = l.split('\t');
  const id = `${site.replace(/\W/g, '')}_${alt}`, sky = J(new URL(`sky_${id}.json`, CACHE));
  const c = await minmean(id, +lat, +lon), obs = Date.parse(`${date}T${ut}Z`), loc = new Date(obs + (+lon / 15) * 3600e3);
  score('SL', site, { y: loc.getUTCFullYear(), m: loc.getUTCMonth() + 1, d: loc.getUTCDate() }, 'sunset', obs, sky, c, { diskin: true });
}
// ---- Mount Wilson (last light; real skyline) ----
{
  const S = { A: { lat: 34 + 13 / 60 + 34.6 / 3600, lon: -(118 + 3 / 60 + 56.2 / 3600) }, B: { lat: 34 + 13 / 60 + 37.0 / 3600, lon: -(118 + 4 / 60 + 1.7 / 3600) } };
  const sky = { A: J(new URL('sky_MountWilson_1739_250km.json', CACHE)), B: J(new URL('sky_MountWilson_B_1725_250km.json', CACHE)) };
  const c = await minmean('mountwilson', S.A.lat, S.A.lon);
  for (const l of readFileSync(new URL('rarogiewicz-mount-wilson.dat', import.meta.url), 'utf8').split(/\r?\n|\r/).filter((x) => /^\d{6} /.test(x))) {
    const y = 1900 + +l.slice(0, 2), m = +l.slice(2, 4), d = +l.slice(4, 6), last = l.slice(21, 27).trim(), loc = l[28];
    if (!last || !sky[loc]) continue;
    score('MW', `MountWilson${loc}`, { y, m, d }, 'sunset', Date.UTC(y, m - 1, d, +last.slice(0, 2) + 8, +last.slice(2, 4), +last.slice(4, 6)), sky[loc], c, { diskin: true });
  }
}
writeFileSync(new URL('all-methods.json', CACHE), JSON.stringify(rows));
const st = (v) => { v = v.filter(Number.isFinite); const n = v.length, m = v.reduce((a, b) => a + b, 0) / n; return `${m.toFixed(1).padStart(6)} / ${Math.sqrt(v.reduce((a, b) => a + b * b, 0) / n).toFixed(1).padStart(5)}`; };
const groups = [['Keller druk', (r) => r.site === 'druk'], ['Keller golan', (r) => r.site === 'golan'], ['Keller zuriel', (r) => r.site === 'zuriel'],
  ['Edmonton sunrise', (r) => r.set === 'Edmonton' && r.ev === 'sunrise'], ['Edmonton sunset', (r) => r.set === 'Edmonton' && r.ev === 'sunset'],
  ['SL sunset', (r) => r.set === 'SL'], ['MW sunset', (r) => r.set === 'MW']];
console.log('group'.padEnd(18), '   n', '  horizon°', '  app'.padEnd(16), 'std'.padEnd(15), 'trMean'.padEnd(15), 'trMin'.padEnd(15), 'trMin+rule'.padEnd(15), 'app+rule');
for (const [g, f] of groups) {
  const s = rows.filter(f); if (!s.length) continue;
  const med = [...s.map((r) => r.angle)].sort((a, b) => a - b)[Math.floor(s.length / 2)];
  console.log(g.padEnd(18), String(s.length).padStart(4), med.toFixed(3).padStart(9), ' ', ['app', 'std', 'trMean', 'trMin'].map((k) => st(s.map((r) => r[k])).padEnd(14)).join(' '),
    st(s.map((r) => r.trMin + (r.ruleOn ? 15 : 0))).padEnd(14), st(s.map((r) => r.app + (r.ruleOn ? 15 : 0))));
}

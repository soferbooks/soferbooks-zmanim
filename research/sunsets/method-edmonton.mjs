// Sampson's Edmonton timings (Appendix D; the table is not redistributed: cache/sampson-1994.tsv) under the sunrise
// method Zemaneh Yosef uses and our engine reproduced on Keller's sunrises (2026-11-29): the monthly MINIMUM temperature
// traced through a standard atmosphere, plus Keller & Hall's rule (night > 13 h and horizon <= 0.01 deg -> 15 s earlier);
// sunsets with the monthly mean, traced. Against the app's method (daily mean, 34.48' scaled by P/T) and plain 34.48'.
// Both over the horizon Sampson measured ("seen") and over the bare-earth terrain ("halachic").
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
const Z = new URL('../../', import.meta.url).href;
const { visibleRiseSet } = await import(Z + 'src/terrain/visible.js');
const { stationPressure, normalForDay, STANDARD_REFRACTION_DEG } = await import(Z + 'src/refraction.js');
const { tableFor } = await import(Z + 'src/airprofiles.js');
const { crossing, transit } = await import(Z + 'src/sun.js');
const CACHE = new URL('./cache/', import.meta.url);
const A = { lat: 53.52599, lon: -113.48732 }, B = { lat: 53.5281, lon: -113.5194 };
const siteFor = (rise, y, m, d) => {
  const md = m * 100 + d;
  if (rise) return md >= 1103 || md <= 202 ? { ...A, eye: 687, id: 'A687' } : { ...A, eye: 704, id: 'A704' };
  if ((y === 1992 && md >= 1005) || (y === 1993 && (md <= 326 || (md >= 510 && md <= 717)))) return { ...B, eye: 728, id: 'B728' };
  if (md >= 914 && md <= 1003) return { ...A, eye: 704, id: 'A704' };
  return { ...A, eye: 687, id: 'A687' };
};
const rows = readFileSync(new URL('sampson-1994.tsv', CACHE), 'utf8').trim().split('\n').slice(1).map((l) => {
  const c = l.split('\t'); const [mm, dd, yy] = c[2].split('/').map(Number);
  return { table: c[1], y: 1900 + yy, m: mm, d: dd, time: c[3], a: parseFloat(c[12]), dkm: parseFloat(c[13]) };
});
const climF = new URL('climate_edmonton_minmean.json', CACHE);
if (!existsSync(climF)) {
  const a = await (await fetch(`https://archive-api.open-meteo.com/v1/archive?latitude=${A.lat}&longitude=${A.lon}&start_date=1991-01-01&end_date=2020-12-31&daily=temperature_2m_min,temperature_2m_mean,surface_pressure_mean&timezone=GMT`)).json();
  const acc = { min: [], mean: [], p: [] }; for (const k of Object.keys(acc)) acc[k] = Array.from({ length: 12 }, () => []);
  a.daily.time.forEach((d, i) => { const m = +d.slice(5, 7) - 1; acc.min[m].push(a.daily.temperature_2m_min[i]); acc.mean[m].push(a.daily.temperature_2m_mean[i]); acc.p[m].push(a.daily.surface_pressure_mean[i]); });
  const avg = (v) => { const x = v.filter((y) => y != null); return x.reduce((s, y) => s + y, 0) / x.length; };
  writeFileSync(climF, JSON.stringify({ elevation: a.elevation, minC: acc.min.map(avg), meanC: acc.mean.map(avg), pressure: acc.p.map(avg) }));
}
const C = JSON.parse(readFileSync(climF));
const SKY = Object.fromEntries(['A687', 'A704', 'B728'].map((id) => [id, JSON.parse(readFileSync(new URL(existsSync(new URL(`sky_edmonton_${id}_gedtm.json`, CACHE)) ? `sky_edmonton_${id}_gedtm.json` : `sky_edmonton_${id}_copernicus.json`, CACHE)))]));
const flatSky = (s, a, dkm) => { const n = 1801, side = (az0) => ({ az0, step: 0.1, angle: new Array(n).fill(a), dist: new Array(n).fill(dkm * 1000) }); return { vantage: { lat: s.lat, lon: s.lon, eye: s.eye }, params: { k: 0.13 }, east: side(0), west: side(180) }; };
const pAt = (date, eye) => (normalForDay(C.pressure, date) * stationPressure(1, eye)) / stationPressure(1, C.elevation);
const tAt = (arr, date, eye) => normalForDay(arr, date) - 0.0065 * (eye - C.elevation);
const traced = (t, p, eye, lat) => tableFor({ levels: [{ h: eye, t }, { h: eye + 1000, t: t - 6.5 }], pressure: { h: eye, p } }, eye, lat);
const res = {};
const add = (k, v) => { if (Number.isFinite(v) && Math.abs(v) < 600) (res[k] ??= []).push(v); };
for (const r of rows) {
  if (!r.time || !Number.isFinite(r.a)) continue;
  const obs = Date.parse(`${r.y}-${String(r.m).padStart(2, '0')}-${String(r.d).padStart(2, '0')}T${r.time}Z`);
  const rise = r.table === 'D.1', ev = rise ? 'sunrise' : 'sunset';
  const loc = new Date(obs + (A.lon / 15) * 3600e3), date = { y: loc.getUTCFullYear(), m: loc.getUTCMonth() + 1, d: loc.getUTCDate() };
  const s = siteFor(rise, date.y, date.m, date.d), place = { lat: s.lat, lon: s.lon, elevation: s.eye };
  const pg = new Date(Date.UTC(date.y, date.m - 1, date.d - 1)), prev = { y: pg.getUTCFullYear(), m: pg.getUTCMonth() + 1, d: pg.getUTCDate() };
  const night = (crossing(date, place, -0.833, +1, transit(date, place)) - crossing(prev, place, -0.833, -1, transit(prev, place))) / 3600000;
  const airs = {
    'plain 34.48′': STANDARD_REFRACTION_DEG,
    'app (daily mean, scaled)': { tempC: tAt(C.meanC, date, s.eye), pressure: pAt(date, s.eye) },
    'traced (min at sunrise, mean at sunset)': traced(tAt(rise ? C.minC : C.meanC, date, s.eye), pAt(date, s.eye), s.eye, s.lat),
  };
  for (const [hz, sky] of [['seen', flatSky(s, r.a, r.dkm || 15)], ['halachic', SKY[s.id]]]) for (const [k, air] of Object.entries(airs)) {
    const v = visibleRiseSet(date, sky, { refraction: { sunrise: air, sunset: air } })[ev]; if (!v) continue;
    const x = (obs - v.raw) / 1000;
    add(`${ev} | ${hz} | ${k}`, x);
    if (rise && k.startsWith('traced')) add(`${ev} | ${hz} | traced + Keller & Hall rule`, night > 13 && v.angle <= 0.01 ? x + 15 : x);
    if (rise && k.startsWith('app')) add(`${ev} | ${hz} | app + Keller & Hall rule`, night > 13 && v.angle <= 0.01 ? x + 15 : x);
  }
}
const st = (v) => { const n = v.length, m = v.reduce((a, b) => a + b, 0) / n; return `n ${String(n).padStart(3)}  mean ${m.toFixed(1).padStart(6)}  rms ${Math.sqrt(v.reduce((a, b) => a + b * b, 0) / n).toFixed(1).padStart(5)}`; };
for (const [k, v] of Object.entries(res).sort()) console.log(k.padEnd(62), st(v));

// Keller & Hall's rule, hard (night > 13 h, horizon <= 0.01 deg, 15 s) against a smooth version: the 15 s ramps in with
// the night from 12.5 to 13.5 h and with the horizon from +0.1 deg down to -0.1 deg, so a day or a hill a little either
// side of the threshold does not jump the time by 15 s. Needs the night length: recomputed here.
import { readFileSync } from 'node:fs';
const Z = new URL('../../', import.meta.url).href;
const { crossing, transit } = await import(Z + 'src/sun.js');
const rows = JSON.parse(readFileSync(new URL('./cache/all-methods.json', import.meta.url)));
const SITE = { druk: [31.7486, 35.2374], golan: [31.8424, 35.2472], zuriel: [32.0843, 34.8322], Edmonton: [53.526, -113.487] };
const ramp = (x, a, b) => Math.max(0, Math.min(1, (x - a) / (b - a)));
const rms = (v) => Math.sqrt(v.reduce((a, b) => a + b * b, 0) / v.length), mean = (v) => v.reduce((a, b) => a + b, 0) / v.length;
const res = {};
for (const r of rows.filter((x) => x.ev === 'sunrise')) {
  const [lat, lon] = SITE[r.site]; const [y, m, d] = r.date.split('-').map(Number), date = { y, m, d }, place = { lat, lon, elevation: r.eye };
  const g = new Date(Date.UTC(y, m - 1, d - 1)), prev = { y: g.getUTCFullYear(), m: g.getUTCMonth() + 1, d: g.getUTCDate() };
  const night = (crossing(date, place, -0.833, +1, transit(date, place)) - crossing(prev, place, -0.833, -1, transit(prev, place))) / 3600000;
  const smooth = 15 * ramp(night, 12.5, 13.5) * ramp(-r.angle, -0.1, 0.1);
  const k = r.site;
  (res[k] ??= { app: [], hard: [], smooth: [], win: [], winApp: [], winHard: [] });
  res[k].app.push(r.app); res[k].hard.push(r.app + (r.ruleOn ? 15 : 0)); res[k].smooth.push(r.app + smooth);
}
for (const [k, v] of Object.entries(res)) console.log(k.padEnd(9), ['app', 'hard', 'smooth'].map((m) => `${m} ${mean(v[m]).toFixed(1).padStart(5)} / ${rms(v[m]).toFixed(1).padStart(5)}`).join('   '));

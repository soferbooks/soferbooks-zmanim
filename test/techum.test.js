// Ibur ha'ir and the views on joining squares (src/techum.js), on toy towns of 10 × 10 m houses: no network.
import { halachicCities, oneBoxCity, cityAt } from '../src/techum.js';

let n = 0, bad = 0;
const ok = (c, what) => { n++; if (!c) { bad++; console.error('FAIL', what); } };
const lat0 = 40, lon0 = -74, m2lat = (m) => m / 110574, m2lon = (m) => m / (111320 * Math.cos((lat0 * Math.PI) / 180));
const house = (x, y) => ({ ring: [[0, 0], [10, 0], [10, 10], [0, 10]].map(([dx, dy]) => [lat0 + m2lat(y + dy), lon0 + m2lon(x + dx)]), tag: 'house' });
// a row of houses 30 m apart from (x0, y0) to (x1, y1)
const row = (x0, y0, x1, y1) => { const out = [], k = Math.ceil(Math.hypot(x1 - x0, y1 - y0) / 30); for (let i = 0; i <= k; i++) out.push(house(x0 + ((x1 - x0) * i) / k, y0 + ((y1 - y0) * i) / k)); return out; };
const run = (B, ribuaJoins, extra = {}) => halachicCities(B, lat0, lon0, { triangle: false, dwellingsOnly: false, ribuaJoins, ...extra });

// 398:6 and 398:7: houses 30 m apart are one town; two towns 60 m apart (under 141⅓ amot = 67.8 m) are one; 80 m apart are two.
ok(run([...row(0, 0, 600, 0), ...row(670, 0, 1200, 0)], 'no').cities.length === 1, 'two towns 60 m apart join (398:7)');
ok(run([...row(0, 0, 600, 0), ...row(690, 0, 1200, 0)], 'no').cities.length === 2, 'two towns 80 m apart stay two');
ok(run([...row(0, 0, 600, 0), ...row(690, 0, 1200, 0)], 'no', { mergeAmot: 200 }).cities.length === 1, 'a wider town-to-town measure joins them');
ok(run([...row(0, 0, 600, 0), ...row(670, 0, 1200, 0)], 'no', { amah: 0.4 }).cities.length === 2, 'a smaller amah keeps them apart');

// Diagonal rows whose squares overlap while their houses stay far apart.
const pair = (k) => [...row(0, 0, 3000 * k, 1000 * k), ...row(2900 * k, -800 * k, 3200 * k, 200 * k)];
const noJ = run(pair(1), 'no');
ok(noJ.cities.length === 2, 'view A: overlapping squares do not join');
ok(oneBoxCity(noJ, 0).cities.length === 2, 'one box: the overlapping town joins the home town');
const once = run(pair(1), 'once');
ok(once.cities.length === 1 && once.cities[0].squares.length === 2, 'chain: one city, each keeps its square');
ok(run(pair(1), 'repeat').cities[0].squares.length === 1, 'squared again: one square');
const pSmall = run(pair(0.3), 'peninei'), pWide = run(pair(1), 'peninei');
ok(pSmall.cities.length === 1 && pSmall.cities[0].squares.length === 1, 'Peninei: corners within 4000 amot, one common square');
ok(pWide.cities.length === 1 && pWide.cities[0].squares.length === 2, 'Peninei: corners over 4000 amot, each keeps its square');
ok(run(pair(1), 'peninei', { penineiAmot: 9000 }).cities[0].squares.length === 1, 'Peninei with a larger limit: one square');

// The techum: 2000 amot (960 m) beyond the square.
const one = run(row(0, 0, 600, 0), 'no'), t = one.cities[0].techum, q = one.cities[0].ribua;
ok(Math.abs((q.west - t.west) / m2lon(1) - 960) < 1, `techum 2000 amot beyond the square (${((q.west - t.west) / m2lon(1)).toFixed(1)} m)`);
ok(cityAt(one, lat0 + m2lat(5), lon0 + m2lon(300)) === 0 && cityAt(one, lat0 + m2lat(500), lon0) === -1, 'cityAt finds the town from a house, not from 500 m away');

console.log(bad ? `${bad} of ${n} techum checks failed` : `techum: all ${n} pass (398:6–7, the five views on joining squares, the techum)`);
process.exit(bad ? 1 : 0);

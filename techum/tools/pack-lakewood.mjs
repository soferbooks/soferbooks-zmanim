// Pack the Lakewood-area building footprints (Microsoft, from the tiles on disk) with each building's ground height
// (USGS 3DEP, bare earth, 1″) for the offline HTML tool. Rings are stored in decimetres from (40.1, −74.2): the first
// point as Int32, the rest as Int16 deltas.
import { fileURLToPath } from 'node:url';
import { writeFileSync, createReadStream } from 'node:fs';
import { createGunzip } from 'node:zlib';
import { createInterface } from 'node:readline';
const RUL = process.env.TECHUM_DATA ?? fileURLToPath(new URL('../data/', import.meta.url)), E = new URL('../../src/', import.meta.url).href; // data/osm/ms-*.csv.gz: Microsoft footprint tiles (see ../README.md)
const { Dem } = await import(E + 'terrain/dem.js');
const AREA = [39.92, -74.45, 40.27, -74.02], LAT0 = 40.1, LON0 = -74.2, KX = 111320 * Math.cos((LAT0 * Math.PI) / 180), KY = 110574;
const TILES = ['032010111', '032010110', '032011000', '030232333', '032010101', '030232332', '032010112'];
const B = [];
for (const q of TILES) for await (const line of createInterface({ input: createReadStream(`${RUL}osm/ms-${q}.csv.gz`).pipe(createGunzip()) })) {
  if (!line) continue; const g = JSON.parse(line).geometry; const ring = g.type === 'Polygon' ? g.coordinates[0] : g.coordinates[0][0];
  const [lo, la] = ring[0]; if (la < AREA[0] || la > AREA[2] || lo < AREA[1] || lo > AREA[3]) continue;
  B.push(ring.map(([x, y]) => [y, x]));
}
console.log('buildings', B.length);
const cen = (r) => { let a = 0, b = 0; for (const p of r) { a += p[0]; b += p[1]; } return [a / r.length, b / r.length]; };
const dem = new Dem({ source: 'auto-bare' }); const C = B.map(cen);
await dem.load(C.map((p) => [p[0], p[1], 0]));
const counts = new Uint8Array(B.length), heights = new Int16Array(B.length), first = new Int32Array(B.length * 2), deltas = [];
let bad = 0;
B.forEach((r0, i) => {
  let r = r0; if (r.length > 1 && r[0][0] === r[r.length - 1][0] && r[0][1] === r[r.length - 1][1]) r = r.slice(0, -1);
  if (r.length > 255) r = r.filter((_, k) => k % Math.ceil(r.length / 255) === 0);
  const pts = r.map(([la, lo]) => [Math.round((lo - LON0) * KX * 10), Math.round((la - LAT0) * KY * 10)]);
  counts[i] = pts.length; first[2 * i] = pts[0][0]; first[2 * i + 1] = pts[0][1];
  for (let k = 1; k < pts.length; k++) { const dx = pts[k][0] - pts[k - 1][0], dy = pts[k][1] - pts[k - 1][1]; if (Math.abs(dx) > 32767 || Math.abs(dy) > 32767) bad++; deltas.push(dx, dy); }
  const g = dem.elevation(C[i][0], C[i][1], 0); heights[i] = Number.isFinite(g) ? Math.round(g * 10) : -32768;
});
const b64 = (ta) => Buffer.from(ta.buffer, ta.byteOffset, ta.byteLength).toString('base64');
const out = { area: AREA, lat0: LAT0, lon0: LON0, n: B.length, counts: b64(counts), first: b64(first), deltas: b64(new Int16Array(deltas)), heights: b64(heights) };
writeFileSync('lakewood-pack.json', JSON.stringify(out));
console.log('bad', bad, 'size MB', (JSON.stringify(out).length / 1e6).toFixed(1), 'no height', [...heights].filter((h) => h === -32768).length);

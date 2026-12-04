// Download the Microsoft building-footprint tiles the techum tools use (Global ML Building Footprints, ODbL) into
// ../data/osm/ms-<quadkey>.csv.gz, and cut the Lakewood file (osm/lakewood-ms.json) from them. About 300 MB, once.
//   node fetch-tiles.mjs
import { existsSync, mkdirSync, writeFileSync, createReadStream } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { createGunzip } from 'node:zlib';
import { createInterface } from 'node:readline';
const DATA = process.env.TECHUM_DATA ?? fileURLToPath(new URL('../data/', import.meta.url)), OSM = DATA + 'osm/';
// New York City, Long Island, Westchester, Rockland, Fairfield, northern and central New Jersey, Lakewood (level-9 quadkeys)
export const TILES = ['032010111', '032010110', '032011000', '030232333', '032010101', '030232332', '032010112'];
mkdirSync(OSM, { recursive: true });
const csv = await (await fetch('https://minedbuildings.z5.web.core.windows.net/global-buildings/dataset-links.csv')).text();
const links = new Map(csv.trim().split('\n').filter((l) => l.startsWith('UnitedStates,')).map((l) => { const c = l.split(','); return [c[1], c[2]]; }));
for (const q of TILES) {
  const f = `${OSM}ms-${q}.csv.gz`;
  if (existsSync(f)) continue;
  const r = await fetch(links.get(q)); if (!r.ok) throw new Error(`download ${q}: ${r.status}`);
  writeFileSync(f, Buffer.from(await r.arrayBuffer())); console.log('downloaded', q);
}
// Lakewood: 40.03–40.14° N, 74.11–74.29° W
const LW = [40.029, -74.291, 40.141, -74.109], out = [];
for await (const line of createInterface({ input: createReadStream(`${OSM}ms-032010112.csv.gz`).pipe(createGunzip()) })) {
  if (!line) continue; const g = JSON.parse(line).geometry, ring = (g.type === 'Polygon' ? g.coordinates[0] : g.coordinates[0][0]).map(([lo, la]) => [la, lo]);
  if (ring.every(([la, lo]) => la >= LW[0] && la <= LW[2] && lo >= LW[1] && lo <= LW[3])) out.push({ ring, tag: 'yes' });
}
writeFileSync(`${OSM}lakewood-ms.json`, JSON.stringify(out)); console.log('lakewood-ms.json', out.length, 'buildings');

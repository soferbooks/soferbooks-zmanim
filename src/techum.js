// The halachic city (ibur ha'ir) and its techum Shabbat, from building footprints, per Shulchan Aruch Orach Chaim 398:
//   398:6  a dwelling (bayit dirah, at least 4×4 amot) within 70⅔ amot of the city joins it, and so on house by house,
//          "even for a walk of several days"; a synagogue, warehouse, bridge or cemetery joins only with a dwelling in it;
//   398:7  two cities within 141⅓ amot of each other are one city;
//   398:8  three villages: when the middle one is within 2000 amot of both outer ones and the outer ones are within
//          282⅔ amot of each other, counting the middle one's width as if it stood between them, all are one;
//   398:3  the city is squared to the directions of the world (ribua);
//   the techum: 2000 amot out from each side of the ribua, with square corners.
// The algorithms follow Techum.app (github.com/llimos/techumin, MIT, © 2026 Shimon Lyons), rewritten here in plain
// JavaScript: buildings are joined by their real outline-to-outline distance; a group needs 6 buildings to be a city
// (techumin's rule); the three-village rule needs the middle city to stand opposite the gap, and no other city's
// building on the line between the outer two. Not yet here: bow-shaped cities (398:4), the Chazon Ish's squaring
// along a straight side, measuring the 2000 amot along slopes, and havla'ah.
// No network: the caller supplies the buildings (fetchOsmBuildings below, or any GeoJSON-like source).

export const AMAH_M = { naeh: 0.48, moshe: 0.54, chazonIsh: 0.576 };
export const DEFAULTS = {
  amah: 'naeh',          // Rav Chaim Na'eh's 48 cm (Mordy, 2026-12-04)
  dwellingsOnly: true,   // 398:6: only a dwelling joins (garages, shops, offices, schools, houses of worship do not)
  minBuildings: 6,       // a group of fewer is not a city (techumin)
  triangle: true,        // 398:8
  triangleWideMiddle: 'noMerge', // a middle village wider than the gap: Tur / Chazon Ish 'noMerge', Gr"a 'merge'
  // Squares (ribua) that overlap join the cities: 'no' (Rav Elyashiv, Machaneh Yisrael pp. 19–22; Rav Nissim Karelitz; Rav
  // Belsky), 'once' (Rav Shlomo Miller: the original squares join, no new bigger square), 'repeat' (the joined city is
  // squared again, and so on: Minchas Yitzchak 8:33, Rav Yaakov and Rav Shmuel Kamenetsky, Rav Wosner, as they are
  // usually cited without the limit). Lakewood's dispute (Gvul HaYam pp. 25-28).
  // The majority view as applied is the one-box rule, oneBoxCity() below, run on a 'no' result (Mordy, 2026-12-04):
  // 'repeat' made one city of the whole NYC region tested, and 'once' (joining square to square in a chain) still reached
  // New Jersey. 'no' alone is Rav Elyashiv.
  ribuaJoins: 'no',
};
// OSM building tags that are not dwellings by their nature.
export const NOT_DWELLING = new Set(['garage', 'garages', 'shed', 'carport', 'warehouse', 'industrial', 'commercial', 'retail', 'roof',
  'parking', 'service', 'kiosk', 'greenhouse', 'storage_tank', 'transformer_tower', 'bunker', 'construction', 'church', 'synagogue',
  'mosque', 'temple', 'chapel', 'cathedral', 'religious', 'school', 'university', 'college', 'kindergarten', 'hospital', 'office',
  'supermarket', 'train_station', 'transportation', 'public', 'civic', 'government', 'fire_station', 'sports_hall', 'stadium',
  'grandstand', 'boathouse', 'barn', 'stable', 'cowshed', 'farm_auxiliary', 'hangar', 'toilets', 'pavilion', 'gazebo', 'tent',
  'ruins', 'utility', 'water_tower', 'manufacture']);

// ---- a local flat frame (metres) around a centre --------------------------------------------------------------------
export function frame(lat0, lon0) {
  const KX = 111320 * Math.cos((lat0 * Math.PI) / 180), KY = 110574;
  return { to: (lat, lon) => [(lon - lon0) * KX, (lat - lat0) * KY], from: ([x, y]) => [lat0 + y / KY, lon0 + x / KX] };
}

// ---- geometry ----------------------------------------------------------------------------------------------------------
const segDist = (p, a, b) => { const dx = b[0] - a[0], dy = b[1] - a[1], L = dx * dx + dy * dy; let t = L ? ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / L : 0; t = Math.max(0, Math.min(1, t)); return Math.hypot(p[0] - a[0] - t * dx, p[1] - a[1] - t * dy); };
const ringDist = (P, Q) => ringNear(P, Q).d;
// Nearest approach of two rings: { d, p, q } (p on P, q on Q).
function ringNear(P, Q) {
  let best = { d: Infinity };
  for (const [A, C, swap] of [[P, Q, false], [Q, P, true]]) for (const p of A) for (let i = 0; i < C.length; i++) {
    const a = C[i], b = C[(i + 1) % C.length], dx = b[0] - a[0], dy = b[1] - a[1], L = dx * dx + dy * dy;
    let t = L ? ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / L : 0; t = Math.max(0, Math.min(1, t));
    const q = [a[0] + t * dx, a[1] + t * dy], d = Math.hypot(p[0] - q[0], p[1] - q[1]);
    if (d < best.d) best = swap ? { d, p: q, q: p } : { d, p, q };
  }
  return best;
}
const bboxOf = (pts) => { let a = Infinity, b = Infinity, c = -Infinity, d = -Infinity; for (const [x, y] of pts) { if (x < a) a = x; if (y < b) b = y; if (x > c) c = x; if (y > d) d = y; } return [a, b, c, d]; };
const boxGap = (a, b) => Math.hypot(Math.max(0, a[0] - b[2], b[0] - a[2]), Math.max(0, a[1] - b[3], b[1] - a[3]));
function hull(points) { // Andrew's monotone chain
  const p = [...points].sort((a, b) => a[0] - b[0] || a[1] - b[1]); if (p.length < 3) return p;
  const cr = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
  const lo = [], up = [];
  for (const q of p) { while (lo.length >= 2 && cr(lo[lo.length - 2], lo[lo.length - 1], q) <= 0) lo.pop(); lo.push(q); }
  for (let i = p.length - 1; i >= 0; i--) { const q = p[i]; while (up.length >= 2 && cr(up[up.length - 2], up[up.length - 1], q) <= 0) up.pop(); up.push(q); }
  return lo.slice(0, -1).concat(up.slice(0, -1));
}
const segCross = (a, b, c, d) => { const o = (p, q, r) => Math.sign((q[0] - p[0]) * (r[1] - p[1]) - (q[1] - p[1]) * (r[0] - p[0])); return o(a, b, c) !== o(a, b, d) && o(c, d, a) !== o(c, d, b); };
function uf(n) { const p = Int32Array.from({ length: n }, (_, i) => i); const f = (x) => { while (p[x] !== x) { p[x] = p[p[x]]; x = p[x]; } return x; }; return { find: f, join: (a, b) => { a = f(a); b = f(b); if (a !== b) p[a] = b; } }; }

// Pairs of items (with .ring, .box) within `dist` of each other, found through a grid.
function* pairsWithin(items, dist, blocked = null) {
  // Each item is put in every grid cell its box (grown by dist) touches; a pair is tested only in the first cell the
  // two share (the larger of their lowest cell columns and rows), so each pair once, with no list of pairs kept.
  const cell = Math.max(dist, 50), grid = new Map();
  const lo = items.map((b) => [Math.floor((b.box[0] - dist) / cell), Math.floor((b.box[1] - dist) / cell)]);
  items.forEach((b, i) => { for (let gx = lo[i][0]; gx <= Math.floor((b.box[2] + dist) / cell); gx++) for (let gy = lo[i][1]; gy <= Math.floor((b.box[3] + dist) / cell); gy++) { const k = `${gx},${gy}`; (grid.get(k) ?? grid.set(k, []).get(k)).push(i); } });
  for (const [k, list] of grid) {
    const [gx, gy] = k.split(',').map(Number);
    for (let a = 0; a < list.length; a++) for (let c = a + 1; c < list.length; c++) {
      const i = Math.min(list[a], list[c]), j = Math.max(list[a], list[c]);
      if (Math.max(lo[i][0], lo[j][0]) !== gx || Math.max(lo[i][1], lo[j][1]) !== gy) continue;
      if (boxGap(items[i].box, items[j].box) > dist) continue;
      const r = ringNear(items[i].ring, items[j].ring); if (r.d <= dist && !(blocked && blocked(r.p, r.q))) yield [i, j, r.d];
    }
  }
}

/**
 * The halachic cities among `buildings` ([{ ring: [[lat, lon], ...], tag, dwelling? }]; dwelling true/false from parcel
 * data overrides the tag) around the centre (lat0, lon0).
 * Returns { amah, cities: [{ members (building indices), box, hull (local), ribua: {south, west, north, east},
 * techum: {...}, links: [{ how, from, to, metres }] }], cityOf (building index → city index or -1), excluded
 * (building index → reason), frame }.
 */
export function halachicCities(buildings, lat0, lon0, opts = {}) {
  const o = { ...DEFAULTS, ...opts }, A = AMAH_M[o.amah] ?? o.amah, F = frame(lat0, lon0);
  // The measures in amot can be changed to try other opinions (defaults: SA 398): gapAmot 70⅔ (398:6), mergeAmot 141⅓
  // (398:7; the three-village span is twice it), techumAmot 2000, penineiAmot 4000 (Peninei Halacha 30:9), minAmot 4.
  const GAP = (o.gapAmot ?? 70 + 2 / 3) * A, MERGE = (o.mergeAmot ?? 141 + 1 / 3) * A, SIDE = (o.techumAmot ?? 2000) * A, SPAN = 2 * MERGE, MIN4 = (o.minAmot ?? 4) * A, PEN = (o.penineiAmot ?? 4000) * A;
  // Walls (opts.barriers: polylines [[lat, lon], ...], e.g. motorways and rivers): a join whose line crosses one is refused.
  const bseg = [], bgrid = new Map(), BC = 200;
  for (const line of o.barriers ?? []) { const pts = line.map(([la, lo]) => F.to(la, lo)); for (let i = 0; i < pts.length - 1; i++) bseg.push([pts[i], pts[i + 1]]); }
  bseg.forEach(([a, b], k) => { for (let gx = Math.floor(Math.min(a[0], b[0]) / BC); gx <= Math.floor(Math.max(a[0], b[0]) / BC); gx++) for (let gy = Math.floor(Math.min(a[1], b[1]) / BC); gy <= Math.floor(Math.max(a[1], b[1]) / BC); gy++) { const key = `${gx},${gy}`; (bgrid.get(key) ?? bgrid.set(key, []).get(key)).push(k); } });
  const blocked = bseg.length ? (p, q) => { const seen = new Set(); for (let gx = Math.floor(Math.min(p[0], q[0]) / BC); gx <= Math.floor(Math.max(p[0], q[0]) / BC); gx++) for (let gy = Math.floor(Math.min(p[1], q[1]) / BC); gy <= Math.floor(Math.max(p[1], q[1]) / BC); gy++) for (const k of bgrid.get(`${gx},${gy}`) ?? []) { if (seen.has(k)) continue; seen.add(k); if (segCross(p, q, bseg[k][0], bseg[k][1])) return true; } return false; } : null;
  const excluded = new Map(), items = [];
  buildings.forEach((b, idx) => {
    const ring = b.ring.map(([la, lo]) => F.to(la, lo)), box = bboxOf(ring);
    if (box[2] - box[0] < MIN4 || box[3] - box[1] < MIN4) { excluded.set(idx, 'smaller than 4×4 amot'); return; }
    // b.dwelling (from outside data, e.g. a tax parcel with residential units) overrides the map tag: a shop with
    // apartments above is a dwelling (398:6 asks only whether people live in it), a tagged house used only as an office is not.
    const dwelling = b.dwelling ?? !NOT_DWELLING.has(b.tag);
    if (o.dwellingsOnly && !dwelling) { excluded.set(idx, `not a dwelling (${b.tag})`); return; }
    items.push({ idx, ring, box });
  });
  // 1. chains within 70⅔ amot
  const U = uf(items.length);
  for (const [i, j, d] of pairsWithin(items, GAP, blocked)) { U.join(i, j); o.onLink?.(items[i].idx, items[j].idx, d, '70⅔'); }
  const groups = new Map(); items.forEach((_, i) => (groups.get(U.find(i)) ?? groups.set(U.find(i), []).get(U.find(i))).push(i));
  let cities = [...groups.values()].filter((g) => g.length >= o.minBuildings).map((g) => {
    const pts = g.flatMap((i) => items[i].ring); return { items: g, box: bboxOf(pts), hull: hull(pts), links: [] };
  });
  // 2. cities within 141⅓ amot (398:7)
  const cityItem = new Map(); cities.forEach((c, k) => c.items.forEach((i) => cityItem.set(i, k)));
  const inCity = items.map((it, i) => ({ ...it, i0: i, city: cityItem.get(i) })).filter((x) => x.city !== undefined);
  const V = uf(cities.length), links = [];
  for (const [i, j, d] of pairsWithin(inCity, MERGE, blocked)) {
    const a = inCity[i].city, c = inCity[j].city; if (a === c || V.find(a) === V.find(c)) continue;
    V.join(a, c); links.push({ how: '141⅓ amot (398:7)', a, c, metres: d }); o.onLink?.(items[inCity[i].i0].idx, items[inCity[j].i0].idx, d, '141⅓');
  }
  cities = regroup(cities, V, links);
  const blockedLine = (p, q) => !!blocked && blocked(p, q);
  // 3. three villages (398:8), one pass over the merged cities
  if (o.triangle && cities.length >= 3) {
    const n = cities.length, W = uf(n), tlinks = [];
    const gap = (a, c) => (boxGap(cities[a].box, cities[c].box) > SIDE ? Infinity : ringDist(cities[a].hull, cities[c].hull));
    const proj = (h, ux, uy) => { let lo = Infinity, hi = -Infinity; for (const [x, y] of h) { const t = x * ux + y * uy; if (t < lo) lo = t; if (t > hi) hi = t; } return [lo, hi]; };
    for (let a = 0; a < n; a++) for (let c = a + 1; c < n; c++) {
      if (boxGap(cities[a].box, cities[c].box) > SPAN + 6000) continue;
      // the shortest line between A and C (between their outlines' nearest vertices, near enough for the test)
      let best = { d: Infinity }; for (const p of cities[a].hull) for (const q of cities[c].hull) { const d = Math.hypot(p[0] - q[0], p[1] - q[1]); if (d < best.d) best = { d, p, q }; }
      const gAC = gap(a, c); if (!(gAC > MERGE) || gAC > SPAN + 6000) continue;
      const ux = (best.q[0] - best.p[0]) / best.d, uy = (best.q[1] - best.p[1]) / best.d;
      for (let b = 0; b < n; b++) {
        if (b === a || b === c || W.find(a) === W.find(c)) continue;
        if (!(gap(a, b) <= SIDE && gap(b, c) <= SIDE)) continue;
        const [lo, hi] = proj(cities[b].hull, ux, uy), width = hi - lo;
        const uA = best.p[0] * ux + best.p[1] * uy, uC = best.q[0] * ux + best.q[1] * uy;
        if (hi < Math.min(uA, uC) || lo > Math.max(uA, uC)) continue;          // B must stand opposite the gap
        if (gAC > SPAN + width) continue;                                        // B, moved into the gap, must close it
        if (o.triangleWideMiddle === 'noMerge' && width > gAC) continue;         // Tur / Chazon Ish
        const blocked = cities.some((x, d) => d !== a && d !== c && d !== b && x.items.some((i) => { const r = items[i].ring; for (let e = 0; e < r.length; e++) if (segCross(best.p, best.q, r[e], r[(e + 1) % r.length])) return true; return false; }));
        if (blocked || (o.barriers?.length && bseg.length && blockedLine(best.p, best.q))) continue;
        W.join(a, c); W.join(a, b); tlinks.push({ how: 'three villages (398:8)', a, c, via: b, metres: gAC });
      }
    }
    cities = regroup(cities, W, tlinks);
  }
  // 4. overlapping squares (ribua) join, by opinion
  if (o.ribuaJoins === 'once' || o.ribuaJoins === 'repeat') {
    const overlap = (a, b) => a[0] <= b[2] && b[0] <= a[2] && a[1] <= b[3] && b[1] <= a[3];
    for (let round = 0; round < (o.ribuaJoins === 'repeat' ? 50 : 1); round++) {
      const n = cities.length, R = uf(n), rlinks = []; let joined = false;
      for (let a = 0; a < n; a++) for (let c = a + 1; c < n; c++) if (overlap(cities[a].box, cities[c].box) && R.find(a) !== R.find(c)) { R.join(a, c); rlinks.push({ how: 'squares overlap', a, c, metres: 0 }); joined = true; }
      if (!joined) break;
      if (o.ribuaJoins === 'once') {
        // Rav Shlomo Miller: the cities are one, but each keeps its own square (no new square around the whole)
        const by = new Map(); cities.forEach((c, k) => (by.get(R.find(k)) ?? by.set(R.find(k), []).get(R.find(k))).push(k));
        cities = [...by.values()].map((ks) => ({ items: ks.flatMap((k) => cities[k].items), box: ks.map((k) => cities[k].box).reduce((p, b) => [Math.min(p[0], b[0]), Math.min(p[1], b[1]), Math.max(p[2], b[2]), Math.max(p[3], b[3])]),
          hull: hull(ks.flatMap((k) => cities[k].hull)), links: [...ks.flatMap((k) => cities[k].links), ...rlinks.filter((l) => ks.includes(l.a))], boxes: ks.flatMap((k) => cities[k].boxes ?? [cities[k].box]) }));
      } else cities = regroup(cities, R, rlinks);
    }
  }
  if (o.ribuaJoins === 'peninei') {
    // Peninei Halacha, Shabbat 30:9: towns whose squares overlap are one city, and one common square is drawn around them,
    // but not where the corners of the two squares are more than 4000 amot apart (then each keeps its own square). The
    // corner gap: where the common square's corner is covered by neither square, the distance between the two squares'
    // corners that bound that notch. Repeated until nothing changes; the city is everything joined by any overlap.
    const R = uf(cities.length), rlinks = [];
    let boxes = cities.map((c, k) => ({ b: c.box, k }));
    const mouthOk = (a, b) => {
      const U = [Math.min(a[0], b[0]), Math.min(a[1], b[1]), Math.max(a[2], b[2]), Math.max(a[3], b[3])];
      for (const [sx, sy] of [[1, 1], [1, -1], [-1, 1], [-1, -1]]) {
        // corner of U in direction (sx, sy); a box "reaches" x if its edge on that side equals U's
        const ex = (q) => (sx > 0 ? q[2] : q[0]), ey = (q) => (sy > 0 ? q[3] : q[1]), ux = sx > 0 ? U[2] : U[0], uy = sy > 0 ? U[3] : U[1];
        if ((ex(a) === ux && ey(a) === uy) || (ex(b) === ux && ey(b) === uy)) continue;
        const X = ex(a) === ux ? a : b, Y = X === a ? b : a; // X reaches the x side, Y the y side
        if (Math.hypot(ex(X) - ex(Y), ey(X) - ey(Y)) > PEN) return false;
      }
      return true;
    };
    for (let round = 0; round < 200; round++) {
      boxes.sort((p, q) => p.b[0] - q.b[0]);
      const Q = uf(boxes.length); let merged = false;
      for (let i = 0; i < boxes.length; i++) for (let j = i + 1; j < boxes.length && boxes[j].b[0] <= boxes[i].b[2]; j++) {
        const a = boxes[i].b, b = boxes[j].b; if (!(a[1] <= b[3] && b[1] <= a[3])) continue;
        if (R.find(boxes[i].k) !== R.find(boxes[j].k)) { R.join(boxes[i].k, boxes[j].k); rlinks.push({ how: 'squares overlap', a: boxes[i].k, c: boxes[j].k, metres: 0 }); }
        if (Q.find(i) !== Q.find(j) && mouthOk(a, b)) { Q.join(i, j); merged = true; }
      }
      if (!merged) break;
      const by = new Map(); boxes.forEach((x, i) => (by.get(Q.find(i)) ?? by.set(Q.find(i), []).get(Q.find(i))).push(x));
      boxes = [...by.values()].map((xs) => ({ k: xs[0].k, b: xs.map((x) => x.b).reduce((p, b) => [Math.min(p[0], b[0]), Math.min(p[1], b[1]), Math.max(p[2], b[2]), Math.max(p[3], b[3])]) }));
    }
    const byCity = new Map(); boxes.forEach((x) => { const r = R.find(x.k); (byCity.get(r) ?? byCity.set(r, []).get(r)).push(x.b); });
    const merged = regroup(cities, R, rlinks);
    // regroup keeps the order of first appearance; give each merged city its boxes
    const order = []; const seen = new Set(); cities.forEach((_, k) => { const r = R.find(k); if (!seen.has(r)) { seen.add(r); order.push(r); } });
    cities = merged.map((c, i) => ({ ...c, boxes: byCity.get(order[i]) }));
  }
  // ribua (north–south, 398:3) and techum (2000 amot out, square corners)
  const cityOf = new Map(buildings.map((_, i) => [i, -1]));
  const out = cities.map((c, k) => {
    c.items.forEach((i) => cityOf.set(items[i].idx, k));
    const [sw, ne] = [F.from([c.box[0], c.box[1]]), F.from([c.box[2], c.box[3]])], [tsw, tne] = [F.from([c.box[0] - SIDE, c.box[1] - SIDE]), F.from([c.box[2] + SIDE, c.box[3] + SIDE])];
    return { members: c.items.map((i) => items[i].idx), box: c.box, hull: c.hull, links: c.links.map((l) => ({ ...l, a: undefined, c: undefined })),
      ribua: { south: sw[0], west: sw[1], north: ne[0], east: ne[1] }, techum: { south: tsw[0], west: tsw[1], north: tne[0], east: tne[1] },
      squares: (c.boxes ?? [c.box]).map((b) => { const [p, q] = [F.from([b[0], b[1]]), F.from([b[2], b[3]])]; return { south: p[0], west: p[1], north: q[0], east: q[1] }; }) };
  });
  // Every member building's box with its city, for cityAt.
  const memberBoxes = cities.flatMap((c, k) => c.items.map((i) => [items[i].box, k]));
  return { amah: A, cities: out, cityOf, excluded, frame: F, memberBoxes };
}
// Merge cities by a union-find, keeping the links that joined them.
function regroup(cities, U, links) {
  const by = new Map(); cities.forEach((c, k) => (by.get(U.find(k)) ?? by.set(U.find(k), []).get(U.find(k))).push(k));
  return [...by.values()].map((ks) => {
    const items = ks.flatMap((k) => cities[k].items), pts = ks.flatMap((k) => cities[k].hull);
    return { items, box: ks.map((k) => cities[k].box).reduce((p, b) => [Math.min(p[0], b[0]), Math.min(p[1], b[1]), Math.max(p[2], b[2]), Math.max(p[3], b[3])]),
      hull: hull(pts), links: [...ks.flatMap((k) => cities[k].links), ...links.filter((l) => ks.includes(l.a))] };
  });
}

/**
 * One-box rule (Mordy, 2026-12-04; the majority view as applied): from a result computed with ribuaJoins 'no', the home
 * city joins every city whose own square overlaps the home city's square, and stops there. A city joined this way brings
 * in no further cities through its own square, and no new square is drawn around the whole (Rav Shlomo Miller's "no
 * newer bigger box"). Each joined city keeps its own square, and the techum is 2000 amot beyond each square.
 * Returns { cities: [indices, home first], members, squares, ribua (their outer edge), techum (outer edge) }.
 */
export function oneBoxCity(result, home) {
  const H = result.cities[home].ribua, over = (a, b) => a.south <= b.north && b.south <= a.north && a.west <= b.east && b.west <= a.east;
  const ks = [home, ...result.cities.map((c, k) => k).filter((k) => k !== home && over(result.cities[k].ribua, H))];
  const outer = (key) => ks.map((k) => result.cities[k][key]).reduce((p, b) => ({ south: Math.min(p.south, b.south), west: Math.min(p.west, b.west), north: Math.max(p.north, b.north), east: Math.max(p.east, b.east) }));
  return { cities: ks, members: ks.flatMap((k) => result.cities[k].members), squares: ks.map((k) => result.cities[k].ribua), ribua: outer('ribua'), techum: outer('techum') };
}

/** The city a point belongs to (index), or -1: the city of the nearest member building, if within 70⅔ amot of it. */
export function cityAt(result, lat, lon, maxM = null) {
  const p = result.frame.to(lat, lon), reach = maxM ?? (70 + 2 / 3) * result.amah, pt = [p[0], p[1], p[0], p[1]];
  let best = -1, bd = Infinity;
  for (const [box, k] of result.memberBoxes) { const d = boxGap(box, pt); if (d < bd) { bd = d; best = k; } }
  return bd <= reach ? best : -1;
}

/**
 * Buildings from OpenStreetMap (Overpass API) inside south, west, north, east: [{ ring: [[lat, lon], ...], tag, id }].
 * Busy servers are retried with a pause.
 */
export async function fetchOsmBuildings([s, w, n, e], { fetchFn = fetch, servers = ['https://overpass-api.de/api/interpreter', 'https://overpass.private.coffee/api/interpreter'], tries = 6 } = {}) {
  const q = `[out:json][timeout:180];(way["building"](${s},${w},${n},${e});relation["building"](${s},${w},${n},${e}););out tags geom;`;
  let wait = 15000;
  for (let t = 0; t < tries; t++) {
    for (const url of servers) {
      try {
        const r = await fetchFn(url, { method: 'POST', body: `data=${encodeURIComponent(q)}`, headers: { 'Content-Type': 'application/x-www-form-urlencoded' } });
        if (!r.ok) continue;
        const j = await r.json(); if (!j.elements) continue;
        // A relation's outer parts are separate outlines (gluing them would make one "building" kilometres long).
        return j.elements.flatMap((el) => {
          const rings = el.type === 'way' ? [el.geometry] : (el.members ?? []).filter((m) => m.role === 'outer' && m.geometry).map((m) => m.geometry);
          return rings.filter((g) => g && g.length >= 3).map((g, k) => ({ id: `${el.type}/${el.id}${rings.length > 1 ? `#${k}` : ''}`, ring: g.map((p) => [p.lat, p.lon]), tag: el.tags?.building ?? 'yes' }));
        });
      } catch { /* next server */ }
    }
    await new Promise((res) => setTimeout(res, wait)); wait = Math.min(wait * 2, 120000);
  }
  throw new Error('OpenStreetMap buildings could not be downloaded');
}

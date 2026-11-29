// Skylines from Maor Naim's zmanim-sky-server (Zemaneh Yosef; github.com/zemaneh-yosef/zemaneh-shamayim, `/v1/horizon`):
// the terrain horizon of a point, computed from the best bare-earth model it has there (USGS 3DEP with the 1/3″ lidar
// within 10 km in the US, NRCan in Canada, IGN RGE ALTI in France, Rabbi Keller's 10 m DTM around Jerusalem, FathomDEM, FABDEM and
// DeltaDTM elsewhere), out to 150 km. He allows unlimited requests and any use of the results (2026-11-29).
// Why: against France's and the USGS's official heights his terrain is within 0.1–0.2 m where the global GEDTM30 our
// own skylines read keeps city buildings (Paris +15 m at the observer, Bnei Brak equal to a roof-and-tree surface model),
// which put city sunsets 35–60 s early in Israel and minutes early in Paris (docs/EXPERIMENTS.md, 2026-11-29).
// The answer lists, every 0.1° of azimuth over the year's sunrise and sunset directions, the point that hides the Sun
// (distance, height); here it becomes our skyline's apparent angles with the same curvature and k = 0.13.
import { K_STANDARD } from '../refraction.js';
import { earthRadius } from './skyline.js';

export const ROY_HORIZON_URL = 'https://hanetz.royzmanim.com/selfhost/v1/horizon';
const R2D = 180 / Math.PI;
const wait = (ms) => (typeof globalThis.setTimeout === 'function' ? new Promise((r) => globalThis.setTimeout(r, ms)) : Promise.resolve());

/**
 * The server's point horizon at (lat, lon), the eye eyeM above its ground; terrain nearer than minKm (0.3–20) ignored.
 * A new place can take a minute or two: the server answers 503 with retryAfterS while it computes, and is asked again.
 */
export async function fetchRoyHorizon(lat, lon, { eyeM = 1.6, minKm = 0.3, fetchFn = fetch, url = ROY_HORIZON_URL, tries = 20 } = {}) {
  const q = `${url}?lat=${lat.toFixed(6)}&lon=${lon.toFixed(6)}&eye=${eyeM}&min_km=${minKm}`;
  let last = null;
  for (let i = 0; i < tries; i++) {
    const r = await fetchFn(q);
    if (r.ok) {
      const j = await r.json();
      if (!j.points?.[0]?.sunrise?.length || !j.points[0].sunset?.length) throw new Error('The horizon server sent no horizon');
      return j;
    }
    let after = 15;
    try { const j = await r.json(); after = j.retryAfterS ?? after; last = j.error ?? `HTTP ${r.status}`; } catch { last = `HTTP ${r.status}`; }
    if (r.status !== 503) break;
    await wait(Math.min(60, Math.max(3, after)) * 1000);
  }
  throw new Error(`The horizon server did not answer (${last})`);
}

/** The server's answer as a skyline (computeSkyline's shape), from its own observer point and eye height. */
export function skylineFromRoy(j, { k = K_STANDARD } = {}) {
  const pt = j.points[0], eye = pt.height, R = earthRadius(pt.lat);
  const side = (arr) => {
    const angle = [], dist = [];
    for (const e of arr) {
      const d = e.distanceKm * 1000;
      angle.push(+(Math.atan((e.heightM - eye) / d - (d * (1 - k)) / (2 * R)) * R2D).toFixed(4));
      dist.push(Math.round(d));
    }
    return { az0: arr[0].azimuthDeg, step: +(arr[1].azimuthDeg - arr[0].azimuthDeg).toFixed(4), angle, dist };
  };
  return {
    version: 1, vantage: { lat: pt.lat, lon: pt.lon, eye, ground: pt.ground },
    params: { source: 'royzmanim', terrain: j.terrain?.layers ?? null, eye: j.params?.eyeM, techum: (j.params?.minKm ?? 1) * 1000, maxKm: j.params?.maxKm ?? 150, k, azStep: 0.1 },
    east: side(pt.sunrise), west: side(pt.sunset),
  };
}

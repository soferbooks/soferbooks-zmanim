// Can one smooth rule choose between methods by the horizon's angle and the event, and beat the app everywhere?
// Reads cache/all-methods.json. Groups are scored by rms; a candidate is judged by the average of the group rms values
// (each place counts once, so Rav Druk's 1,921 do not outvote the rest) and by leave-one-group-out: the rule's
// thresholds are fitted on the other groups and scored on the one left out.
import { readFileSync } from 'node:fs';
const rows = JSON.parse(readFileSync(new URL('./cache/all-methods.json', import.meta.url)));
const G = { 'Jerusalem (Druk)': (r) => r.site === 'druk', 'Neve Yaakov (Golan)': (r) => r.site === 'golan', 'Bnei Brak (Zuriel)': (r) => r.site === 'zuriel',
  'Edmonton sunrise': (r) => r.set === 'Edmonton' && r.ev === 'sunrise', 'Edmonton sunset': (r) => r.set === 'Edmonton' && r.ev === 'sunset',
  'Chile/Hawaii sunset': (r) => r.set === 'SL', 'Mount Wilson sunset': (r) => r.set === 'MW' };
const groups = Object.entries(G).map(([k, f]) => [k, rows.filter(f)]);
const rms = (v) => Math.sqrt(v.reduce((a, b) => a + b * b, 0) / v.length);
const meanOf = (v) => v.reduce((a, b) => a + b, 0) / v.length;
// A rule: the residual for row r. low/high: method names; between a0 and a1 (degrees) blended linearly by the horizon
// angle (low below a0, high above a1); ruleOn: Keller & Hall's 15 s applied where it fires, scaled by the low weight.
const M = ['app', 'std', 'trMean', 'trMin'];
const make = (low, high, a0, a1, kh) => (r) => {
  const w = r.angle <= a0 ? 1 : r.angle >= a1 ? 0 : (a1 - r.angle) / (a1 - a0);
  return w * r[low] + (1 - w) * r[high] + (kh && r.ruleOn ? 15 * w : 0);
};
const score = (f, gs) => meanOf(gs.map(([, s]) => rms(s.map(f))));
const A = [-0.6, -0.3, -0.1, 0, 0.1, 0.2, 0.4, 0.6, 1.0];
const cands = [];
for (const low of M) for (const high of M) for (const a0 of A) for (const a1 of A) if (a1 > a0 || (low === high && a0 === A[0] && a1 === A[1])) for (const kh of [false, true]) {
  if (low === high && !(a0 === A[0] && a1 === A[1])) continue;
  cands.push({ name: `${low} below ${a0}°, ${high} above ${a1}°${kh ? ', +rule' : ''}`, f: make(low, high, a0, a1, kh), low, high, a0, a1, kh });
}
// Fixed references
const ref = { 'app (today)': (r) => r.app, 'plain 34.48′ at the eye': (r) => r.std, 'trMin + rule everywhere': (r) => r.trMin + (r.ruleOn ? 15 : 0), 'app + rule': (r) => r.app + (r.ruleOn ? 15 : 0) };
const line = (name, f) => console.log(name.padEnd(46), groups.map(([, s]) => `${meanOf(s.map(f)).toFixed(0).padStart(4)}/${rms(s.map(f)).toFixed(1).padStart(5)}`).join(' '), '  avg rms', score(f, groups).toFixed(2));
console.log(''.padEnd(46), groups.map(([k]) => k.slice(0, 10).padStart(10)).join(' '));
for (const [k, f] of Object.entries(ref)) line(k, f);
cands.sort((x, y) => score(x.f, groups) - score(y.f, groups));
console.log('\nbest rules fitted on all groups:');
for (const c of cands.slice(0, 8)) line(c.name, c.f);
// Leave one group out: fit on the others, score the one left out; compare with the app on that group.
console.log('\nleave-one-group-out (rule fitted without the group, then scored on it):');
let sumRule = 0, sumApp = 0;
for (let i = 0; i < groups.length; i++) {
  const train = groups.filter((_, j) => j !== i), test = groups[i];
  const best = cands.reduce((b, c) => (score(c.f, train) < score(b.f, train) ? c : b));
  const rr = rms(test[1].map(best.f)), ra = rms(test[1].map(ref['app (today)']));
  sumRule += rr; sumApp += ra;
  console.log(`  ${test[0].padEnd(22)} rule "${best.name}": ${rr.toFixed(1)} s   app: ${ra.toFixed(1)} s`);
}
console.log(`  average over the groups: rule ${(sumRule / groups.length).toFixed(2)} s, app ${(sumApp / groups.length).toFixed(2)} s`);

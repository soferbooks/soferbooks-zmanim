// Assemble the offline Lakewood workbench: the UI, the packed buildings, the engine (techum.js) and the netz results.
import { readFileSync, writeFileSync } from 'node:fs';
const ui = readFileSync('tool-ui.html', 'utf8'), pack = readFileSync('lakewood-pack.json', 'utf8');
const engine = readFileSync(new URL('../../src/techum.js', import.meta.url), 'utf8').replace(/^export /gm, ''); // a plain worker: no modules from a local file
if (engine.includes('</script')) throw new Error('engine text would close the script tag');
const LW = JSON.parse(readFileSync('lakewood-result.json')), KEYS = ['elyashiv', 'onebox', 'once', 'peninei', 'repeat'];
const SH = { elyashiv: 'A', onebox: 'B', once: 'C', peninei: 'D', repeat: 'E' }, V = LW.views, vs = [];
const add = (lab, p, tm) => { const u = vs.find((x) => Math.hypot(x.at[0] - p.at[0], x.at[1] - p.at[1]) < 0.0003); if (u) { if (!u.labs.includes(lab)) u.labs.push(lab); } else vs.push({ labs: [lab], at: p.at, g: p.g, days: tm.days }); };
for (const k of KEYS) add(`${SH[k]}, within 2000 amot`, V[k].nearHigh, V[k].nearTimes);
for (const k of KEYS) add(`${SH[k]}, whole city`, V[k].highest, V[k].times);
const netz = JSON.stringify({ vantages: vs });
const n = JSON.parse(pack).n.toLocaleString('en-US');
const html = ui.split('__N__').join(n).split('__PACK__').join(pack).split('__NETZ__').join(netz).split('__ENGINE__').join(engine);
const OUT = new URL('../workbench/lakewood-techum-workbench.html', import.meta.url);
writeFileSync(OUT, html); console.log('written', (html.length / 1e6).toFixed(1), 'MB', vs.length, 'vantages');

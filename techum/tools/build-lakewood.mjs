// The Lakewood report for the posek: every view on joining squares, the close-up of the towns around the yeshiva, the
// published rulings, 48 and 54 cm, netz hanirah, contradictions. English and rabbinic Hebrew in one document.
import { fileURLToPath } from 'node:url';
import { readFileSync, writeFileSync } from 'node:fs';
import { T, sharedText } from './shared.mjs';
const LW = JSON.parse(readFileSync('lakewood-result.json')), A = JSON.parse(readFileSync('alloptions-result.json'));
const DIR = fileURLToPath(new URL('../reports/', import.meta.url));
const KEYS = ['elyashiv', 'onebox', 'once', 'peninei', 'repeat'], V = LW.views;
const YESHIVA = [40.1007, -74.2202];
const clock = (ms) => (ms ? `<span dir="ltr">${new Intl.DateTimeFormat('en-US', { timeZone: 'America/New_York', hour: 'numeric', minute: '2-digit', second: '2-digit', hour12: true }).format(new Date(ms))}</span>` : '—');
const DAYS = ['1/21', '2/21', '3/21', '4/21', '5/21', '6/21', '7/21', '8/21', '9/21', '10/21', '11/21', '12/21'];
const sgn = (s) => `${s > 0 ? '+' : s < 0 ? '−' : ''}${Math.abs(s)}`;
const n = (x) => x.toLocaleString('en-US');
const KX = Math.cos((40.1 * Math.PI) / 180), metres = (a, b) => Math.hypot((a[0] - b[0]) * 110574, (a[1] - b[1]) * 111320 * KX);
const BASE = V.elyashiv.nearTimes; // (1): within 2000 amot of the yeshiva, in its own town
const diff = (t, ev, d) => { const a = t.days.find((x) => x.date === d)?.[ev], b = BASE.days.find((x) => x.date === d)?.[ev]; return a && b ? Math.round((a - b) / 1000) : null; };
const avg = (t, ev) => { const d = t.days.map((x, i) => (x[ev] && BASE.days[i][ev] ? (x[ev] - BASE.days[i][ev]) / 1000 : NaN)).filter(Number.isFinite); return { m: Math.round(d.reduce((a, b) => a + b, 0) / d.length), lo: Math.round(Math.min(...d)), hi: Math.round(Math.max(...d)) }; };
const PLACES = [[40.1007, -74.2202, 'the yeshiva', 'הישיבה'], [40.0830, -74.2150, 'South Lakewood', 'דרום לייקווד'], [40.974, -74.3468, 'Kinnelon, Morris County, N.J.', 'קינלון, ניו ג\'רזי'], [41.18511, -74.46721, 'the northern New Jersey highlands', 'הרי צפון ניו ג\'רזי'],
  [40.1005, -74.356, 'Jackson', 'ג\'קסון'], [40.1426, -74.19, 'Howell', 'האוול'], [40.2601, -74.2738, 'Freehold', 'פריהולד'], [39.9537, -74.1979, 'Toms River', 'טומס ריבר'], [40.0766, -74.133, 'Brick', 'בריק']];
const dirOf = (p, he) => { const dy = p[0] - YESHIVA[0], dx = (p[1] - YESHIVA[1]) * KX, a = (Math.atan2(dy, dx) * 180) / Math.PI; const i = Math.round(((a + 360) % 360) / 45) % 8;
  return (he ? ['מזרח', 'צפון מזרח', 'צפון', 'צפון מערב', 'מערב', 'דרום מערב', 'דרום', 'דרום מזרח'] : ['east', 'northeast', 'north', 'northwest', 'west', 'southwest', 'south', 'southeast'])[i]; };
const place = (at, he) => { let b = null, bd = 1e9; for (const p of PLACES) { const d = metres(p, at); if (d < bd) { bd = d; b = p; } }
  if (bd < 1500) return he ? `סמוך ל${b[3]}` : `near ${b[2]}`; if (bd < 6000) return he ? `${(bd / 1000).toFixed(1)} ק"מ מ${b[3]}` : `${(bd / 1000).toFixed(1)} km from ${b[2]}`;
  const km = metres(at, YESHIVA) / 1000; return he ? `${km.toFixed(0)} ק"מ ל${dirOf(at, true)} מהישיבה` : `${km.toFixed(0)} km ${dirOf(at, false)} of the yeshiva`; };
// ---- maps
function closeup(he) {
  const C = LW.closeup, [S0, W0, N0, E0] = C.area, WPX = 1000, K = WPX / ((E0 - W0) * KX), HPX = Math.round((N0 - S0) * K);
  const P = (la, lo) => [+((lo - W0) * KX * K).toFixed(1), +((N0 - la) * K).toFixed(1)];
  const rect = (q, st) => { const [x0, y0] = P(q.north, q.west), [x1, y1] = P(q.south, q.east); return `<rect x="${x0}" y="${y0}" width="${(x1 - x0).toFixed(1)}" height="${(y1 - y0).toFixed(1)}" ${st}/>`; };
  const col = { 2: '#1e3a8a', 1: '#60a5fa', 0: '#9ca3af', '-1': '#d6d3d1' };
  let s = `<svg xmlns="http://www.w3.org/2000/svg" width="${WPX}" height="${HPX}" viewBox="0 0 ${WPX} ${HPX}" font-family="Segoe UI, Arial, sans-serif" direction="ltr"><rect width="100%" height="100%" fill="#fff"/>`;
  for (const c of [-1, 0, 1, 2]) { s += `<g fill="${col[c]}">`; for (const [la, lo, k] of C.buildings) if (k === c) { const [x, y] = P(la, lo); s += `<rect x="${x}" y="${y}" width="1.3" height="1.3"/>`; } s += '</g>'; }
  for (const j of C.joined) s += rect(j.ribua, 'fill="none" stroke="#2563eb" stroke-width="1.5" stroke-dasharray="6 3"');
  s += rect(C.home.ribua, 'fill="none" stroke="#1e3a8a" stroke-width="2.5" stroke-dasharray="10 4"') + rect(C.home.techum, 'fill="none" stroke="#047857" stroke-width="2" stroke-dasharray="2 3"');
  for (const g of LW.gaps.slice(0, 6)) { const [a, b] = [P(...g.at[0]), P(...g.at[1])]; s += `<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="#dc2626" stroke-width="2.5"/><circle cx="${a[0]}" cy="${a[1]}" r="7" fill="none" stroke="#dc2626" stroke-width="2"/><text x="${a[0] + 9}" y="${a[1] - 6}" font-size="13" font-weight="700" fill="#b91c1c" stroke="#fff" stroke-width="3" paint-order="stroke">${g.metres} ${he ? 'מ\'' : 'm'}</text>`; }
  const star = (p, t, colr) => { const [x, y] = P(...p); return `<path transform="translate(${x},${y}) scale(1.2)" d="M0,-9 L2.6,-3 9,-3 4,1.5 6,8 0,4 -6,8 -4,1.5 -9,-3 -2.6,-3Z" fill="${colr}" stroke="#fff" stroke-width="1"/><text x="${x + 13}" y="${y + 5}" font-size="13" font-weight="700" fill="${colr}" stroke="#fff" stroke-width="3.5" paint-order="stroke">${t}</text>`; };
  const dot = (p, t) => { const [x, y] = P(...p); return `<circle cx="${x}" cy="${y}" r="4.5" fill="#111"/><text x="${x + 8}" y="${y + 4}" font-size="13" font-weight="600" fill="#111" stroke="#fff" stroke-width="3.5" paint-order="stroke">${t}</text>`; };
  s += dot([40.0830, -74.2150], he ? 'דרום לייקווד' : 'South Lakewood') + dot([40.0732, -74.2194], he ? 'בית החולים קימבל' : 'Kimball hospital') + dot([40.0766, -74.1330], he ? 'בית החולים בבריק' : 'Brick hospital');
  s += star(YESHIVA, he ? 'הישיבה' : 'the yeshiva', '#111') + star(V.elyashiv.nearHigh.at, he ? `המקום הגבוה בתוך אלפים אמה: ${V.elyashiv.nearHigh.g.toFixed(0)} מ'` : `highest within 2000 amot: ${V.elyashiv.nearHigh.g.toFixed(0)} m`, '#7c2d12');
  if (metres(V.onebox.highest.at, V.elyashiv.nearHigh.at) > 300) s += star(V.onebox.highest.at, he ? `הגבוה לשיטה ב': ${V.onebox.highest.g.toFixed(0)} מ'` : `highest, view B: ${V.onebox.highest.g.toFixed(0)} m`, '#b45309');
  return s + '</svg>';
}
const LON0 = -75.0, LON1 = -72.35, LAT0 = 39.85, LAT1 = 41.58, KW = Math.cos((40.7 * Math.PI) / 180), WP = 520, SW = WP / ((LON1 - LON0) * KW), HP = Math.round((LAT1 - LAT0) * SW);
const PW = (la, lo) => [+((lo - LON0) * KW * SW).toFixed(1), +((LAT1 - la) * SW).toFixed(1)];
function regional(key, he) {
  const o = V[key], cw = (0.01 * KW * SW).toFixed(2), ch = (0.01 * SW).toFixed(2);
  let s = `<svg xmlns="http://www.w3.org/2000/svg" width="${WP}" height="${HP}" viewBox="0 0 ${WP} ${HP}" font-family="Segoe UI, Arial, sans-serif" direction="ltr"><rect width="100%" height="100%" fill="#f1f5f9"/><g fill="#1d4ed8">`;
  for (const [k] of o.cells) { const [la, lo] = k.split(',').map((x) => +x / 100); const [a, b] = PW(la + 0.01, lo); s += `<rect x="${a}" y="${b}" width="${cw}" height="${ch}"/>`; }
  s += '</g>';
  for (const [la, lo, en, h] of [[40.758, -73.985, 'Manhattan', 'מנהטן'], [40.65, -73.95, 'Brooklyn', 'ברוקלין'], [40.86, -73.87, 'Bronx', 'ברונקס'], [40.735, -74.172, 'Newark', 'ניוארק'], [41.111, -74.068, 'Monsey', 'מאנסי'], [40.808, -73.746, 'Great Neck', 'גרייט נעק'], [40.26, -74.27, 'Freehold', 'פריהולד'], [39.95, -74.20, 'Toms River', 'טומס ריבר']]) { const [a, b] = PW(la, lo); s += `<text x="${a}" y="${b}" font-size="11" font-weight="600" fill="#111" text-anchor="middle" stroke="#fff" stroke-width="3" paint-order="stroke">${he ? h : en}</text>`; }
  const [gx, gy] = PW(...YESHIVA); s += `<circle cx="${gx}" cy="${gy}" r="5" fill="#dc2626" stroke="#fff" stroke-width="1.5"/>`;
  const [vx, vy] = PW(...o.highest.at); s += `<path transform="translate(${vx},${vy})" d="M0,-8 L2.3,-2.7 8,-2.7 3.6,1.3 5.3,7 0,3.6 -5.3,7 -3.6,1.3 -8,-2.7 -2.3,-2.7Z" fill="#b45309" stroke="#fff" stroke-width="1"/>`;
  return s + '</svg>';
}
// ---- body, by language
const TT = { en: { title: 'Lakewood, N.J.: ibur ha\'ir, the techum and netz hanirah under every view on joining squares', sub: 'Computed 4 December 2026 for review by a posek, from the yeshiva (Beth Medrash Govoha). This is a calculation, not a ruling. Each view is computed separately, with who holds it; contradictions are listed in section 7. The Hebrew version follows the English.' },
  he: { title: 'לייקווד: עיבור העיר, תחום שבת והנץ החמה הנראית, לכל השיטות בצירוף ריבועים', sub: 'חושב בי"ג כסלו תשפ"ז (4 בדצמבר 2026) להעמיד לפני מורה הוראה, ממקום הישיבה (בית מדרש גבוה). אין זה פסק אלא חשבון בלבד. כל שיטה חושבה לעצמה ונכתב מי אומרה; הסתירות נמנו בסעיף ז\'.' } };
function body(L) {
  const he = L === 'he', t = T[L], tr = (en, h) => (he ? h : en), ok = (b) => (b ? '<span class="ok">✔</span>' : '<span class="no">✘</span>');
  const r = `<span class="r">${t.read}</span>`, c = `<span class="s">${t.cited}</span>`, { OPT, rules, CH } = sharedText(tr, c, r);
  const st = { 'same city': tr('same city', 'עיר אחת'), 'within the techum': tr('within the techum', 'בתוך התחום'), 'beyond the techum': tr('beyond the techum', 'חוץ לתחום') };
  const stc = (v) => `<span class="${v === 'same city' ? 'ok' : v === 'within the techum' ? 'mid' : 'no'}">${st[v]}</span>`;
  const H = (s) => `<h2>${s}</h2>`, m = tr('m', 'מ\''), sec = tr('s', 'שנ\'');
  const optTable = `<table><tr><th style="width:17%">${tr('View', 'שיטה')}</th><th style="width:33%">${tr('What it does', 'מה היא אומרת')}</th><th>${tr('Who holds it', 'מי אומרה')}</th></tr>${KEYS.map((k) => `<tr><td><b>${t.name[k]}</b></td><td>${OPT[k][0]}</td><td>${OPT[k][1]}</td></tr>`).join('')}</table>`;
  const rulesTable = `<table><tr><th style="width:36%">${tr('Rule', 'דין')}</th><th>${tr('Source, and how applied', 'מקור, ואופן החשבון')}</th></tr>${rules.map((x) => `<tr><td>${x[0]}</td><td>${x[1]}</td></tr>`).join('')}</table>`;
  const PL = [['south', 'South Lakewood', 'דרום לייקווד'], ['kimball', 'Kimball hospital', 'בית החולים קימבל'], ['brick', 'Brick hospital', 'בית החולים בבריק'], ['jackson', 'Jackson', 'ג\'קסון'], ['howell', 'Howell', 'האוול'], ['tomsRiver', 'Toms River', 'טומס ריבר'], ['freehold', 'Freehold', 'פריהולד'], ['midtown', 'Manhattan', 'מנהטן'], ['monsey', 'Monsey', 'מאנסי'], ['greatNeck', 'Great Neck', 'גרייט נעק']];
  const km = (q) => `${((q.north - q.south) * 110.57).toFixed(q.north - q.south < 0.1 ? 1 : 0)} × ${((q.east - q.west) * 111.32 * KX).toFixed(q.north - q.south < 0.1 ? 1 : 0)} ${tr('km', 'ק"מ')}`;
  const resTable = `<table class="c"><tr><th>${tr('From the yeshiva', 'מן הישיבה')}</th>${KEYS.map((k) => `<th>${t.short[k]}</th>`).join('')}</tr>
<tr><td>${tr('Buildings in the yeshiva\'s city', 'בניינים בעירה של הישיבה')}</td>${KEYS.map((k) => `<td>${n(V[k].members)}</td>`).join('')}</tr>
<tr><td>${tr('Towns joined', 'עיירות שנצטרפו')}</td>${KEYS.map((k) => `<td>${k === 'onebox' || k === 'elyashiv' ? V[k].towns : '—'}</td>`).join('')}</tr>
<tr><td>${tr('Squares', 'ריבועים')}</td>${KEYS.map((k) => `<td>${n(V[k].squares)}</td>`).join('')}</tr>
<tr><td>${tr('Extent, north–south × east–west', 'אורך ורוחב, צפון–דרום × מזרח–מערב')}</td>${KEYS.map((k) => `<td>${km(V[k].ribua)}</td>`).join('')}</tr>
${PL.map(([p, en, h]) => `<tr><td>${tr(en, h)}</td>${KEYS.map((k) => `<td>${stc(V[k].places[p])}</td>`).join('')}</tr>`).join('\n')}
<tr><td>${tr('From South Lakewood: the yeshiva', 'מדרום לייקווד: הישיבה')}</td>${KEYS.map((k) => `<td>${stc(V[k].southToYeshiva)}</td>`).join('')}</tr></table>`;
  const AM = 0.48 * (70 + 2 / 3), AM2 = 0.48 * (141 + 1 / 3);
  const gapTable = `<table class="c"><tr><th>${tr('Neighbouring town (view A)', 'עיירה סמוכה (לשיטה א\')')}</th><th>${tr('Buildings', 'בניינים')}</th><th>${tr('Nearest walls apart', 'המרחק בין הכתלים הסמוכים')}</th><th>${tr('Direction from the yeshiva', 'כיוון מן הישיבה')}</th><th>${tr('Joins under B (one box)', 'מצטרפת לשיטה ב\'')}</th></tr>
${LW.gaps.map((g, i) => `<tr><td>${i + 1}. ${g.n === A.lakewood.elyashiv['naeh-south'].buildings ? tr('<b>South Lakewood</b> (with Kimball hospital)', '<b>דרום לייקווד</b> (עם בית החולים קימבל)') : tr(`a town ${(metres(g.at[0], YESHIVA) / 1000).toFixed(1)} km ${dirOf(g.at[0], false)} of the yeshiva`, `עיירה ${(metres(g.at[0], YESHIVA) / 1000).toFixed(1)} ק"מ ל${dirOf(g.at[0], true)} מהישיבה`)}</td><td>${n(g.n)}</td><td>${g.metres} ${m}</td><td>${dirOf(g.at[0], he)}</td><td>${ok(g.oneBox)}</td></tr>`).join('')}</table>
<p>${tr(`View A: the yeshiva's town has ${n(LW.closeup.home.members)} buildings. Every neighbouring town is more than 141⅓ amot (${AM2.toFixed(1)} m) away, so none joins by distance (SA 398:7).`, `לשיטה א': בעירה של הישיבה ${n(LW.closeup.home.members)} בניינים. כל העיירות הסמוכות רחוקות יותר מקמ״א אמה ושליש (${AM2.toFixed(1)} מ'), ולכן אין אחת מהן מצטרפת מחמת קירוב (שו"ע שצח:ז).`)}</p>`;
  const chTable = `<table class="c"><tr><th>${tr('Published ruling', 'פסק שנדפס')}</th><th>${tr('Source', 'מקור')}</th>${KEYS.map((k) => `<th>${t.short[k]}</th>`).join('')}</tr>
${CH.map(([k, a, b]) => `<tr${k === 'southLakewood' ? ' style="background:#fef9c3"' : ''}><td>${a}</td><td>${b}</td>${KEYS.map((o) => `<td>${ok(A.nyc[o].checks[k])}</td>`).join('')}</tr>`).join('\n')}
<tr><td><b>${tr('Met', 'מתאים')}</b></td><td></td>${KEYS.map((o) => `<td><b>${A.nyc[o].score} / 9</b></td>`).join('')}</tr></table>`;
  const LF = A.lakewood, lrow = (amah, from, to) => KEYS.map((k) => `<td>${stc(LF[k][`${amah}-${from}`][to])}</td>`).join('');
  const lwTable = `<table class="c"><tr><th>${tr('Amah', 'אמה')}</th><th>${tr('From', 'מ')}</th><th>${tr('To', 'ל')}</th>${KEYS.map((k) => `<th>${t.short[k]}</th>`).join('')}</tr>
${['naeh', 'moshe'].map((a) => [['yeshiva', 'south'], ['yeshiva', 'kimball'], ['yeshiva', 'brick'], ['south', 'yeshiva']].map(([f, to], i) => `<tr>${i === 0 ? `<td rowspan="4">${a === 'naeh' ? tr('48 cm (Rav Chaim Na\'eh)', 'מ"ח ס"מ (הגר"ח נאה)') : tr('54 cm (Rav Moshe Feinstein)', 'נ"ד ס"מ (הגר"מ פיינשטיין)')}</td>` : ''}<td>${f === 'yeshiva' ? tr('the yeshiva', 'הישיבה') : tr('South Lakewood', 'דרום לייקווד')}</td><td>${{ south: tr('South Lakewood', 'דרום לייקווד'), kimball: tr('Kimball hospital', 'בית החולים קימבל'), brick: tr('Brick hospital', 'בית החולים בבריק'), yeshiva: tr('the yeshiva', 'הישיבה') }[to]}</td>${lrow(a, f, to)}</tr>`).join('\n')).join('\n')}</table>
<p>${tr('From the Lakewood-area building file (40.03–40.14° N, 74.11–74.29° W). Under C, D and E the city runs past the edge of this file; the regional data (section 3) shows how far.', 'מתוך קובץ הבניינים של סביבת לייקווד (40.03–40.14° צפון, 74.11–74.29° מערב). לשיטות ג, ד, ה העיר עוברת את גבול הקובץ, ובנתונים הרחבים (סעיף ג\') נראה עד היכן.')}</p>`;
  // netz: unique vantages
  const VS = []; const add = (lab, p, tm) => { const u = VS.find((x) => metres(x.at, p.at) < 30); if (u) { if (!u.labs.includes(lab)) u.labs.push(lab); } else VS.push({ labs: [lab], at: p.at, g: p.g, tm }); };
  for (const k of KEYS) add(tr(`${t.short[k]}, within 2000 amot`, `${t.short[k]}, בתוך אלפים אמה`), V[k].nearHigh, V[k].nearTimes);
  for (const k of KEYS) add(tr(`${t.short[k]}, whole city`, `${t.short[k]}, כל העיר`), V[k].highest, V[k].times);
  const raised = KEYS.filter((k) => V[k].raised).map((k) => ({ k, r: V[k].raised })).filter((x, i, a) => a.findIndex((y) => Math.abs(y.r.eye - x.r.eye) < 1) === i);
  const vTable = `<table><tr><th>${tr('Vantage', 'מקום הראייה')}</th><th>${tr('Views', 'שיטות')}</th><th>${tr('Ground, place', 'גובה הקרקע, מקום')}</th><th>${tr('Sunrise vs. (1), year average (range)', 'הנץ לעומת (1), ממוצע השנה (טווח)')}</th><th>${tr('Sunset vs. (1)', 'שקיעה לעומת (1)')}</th></tr>
${VS.map((v, i) => { const a = avg(v.tm, 'rise'), b = avg(v.tm, 'set'); return `<tr><td>(${i + 1})</td><td>${v.labs.join('; ')}</td><td>${v.g.toFixed(0)} ${m}, ${place(v.at, he)}</td><td>${i === 0 ? '0' : `${sgn(a.m)} ${sec} (${sgn(a.lo)}…${sgn(a.hi)})`}</td><td>${i === 0 ? '0' : `${sgn(b.m)} ${sec} (${sgn(b.lo)}…${sgn(b.hi)})`}</td></tr>`; }).join('\n')}
${raised.map(({ k, r: x }) => { const a = avg(x, 'rise'), b = avg(x, 'set'); return `<tr><td>—</td><td>${tr(`${t.short[k]}: the far point read as a height over the yeshiva`, `${t.short[k]}: הנקודה הרחוקה כגובה מעל הישיבה`)}</td><td>${tr(`eye at ${x.eye.toFixed(0)} m above sea level, over (1)`, `עין בגובה ${x.eye.toFixed(0)} מ' מעל פני הים, על מקום (1)`)}</td><td>${sgn(a.m)} ${sec} (${sgn(a.lo)}…${sgn(a.hi)})</td><td>${sgn(b.m)} ${sec} (${sgn(b.lo)}…${sgn(b.hi)})</td></tr>`; }).join('\n')}</table>`;
  const MON = he ? ['ינואר', 'פברואר', 'מרץ', 'אפריל', 'מאי', 'יוני', 'יולי', 'אוגוסט', 'ספטמבר', 'אוקטובר', 'נובמבר', 'דצמבר'] : ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const ev = (e) => `<table class="c"><tr><th>${tr('Date', 'תאריך')}</th>${VS.map((v, i) => `<th>(${i + 1})</th>`).join('')}</tr>${DAYS.map((d, i) => `<tr><td>${MON[i]} 21</td>${VS.map((v, j) => { const s = diff(v.tm, e, d); return `<td>${clock(v.tm.days.find((x) => x.date === d)[e])}${j === 0 || s == null ? '' : ` <small>(${sgn(s)})</small>`}</td>`; }).join('')}</tr>`).join('')}</table>`;
  // contradictions
  const fits = (pred) => KEYS.filter(pred).map((k) => t.short[k]).join(', ') || tr('none', 'אף אחת');
  const one48 = (k) => LF[k]['naeh-yeshiva'].south === 'same city', one54 = (k) => LF[k]['moshe-yeshiva'].south === 'same city';
  const CON = [
    tr(`<b>Rav Shlomo Miller's ruling</b> that South Lakewood is one city with Lakewood is met only by ${fits(one48)} (at 48 cm; at 54 cm: ${fits(one54)}). Under A and B South Lakewood is a separate town.`,
      `<b>פסק הגר"ש מילר</b> שדרום לייקווד עיר אחת עם לייקווד אינו מתאים אלא לשיטות ${fits(one48)} (בשיעור מ"ח; ובשיעור נ"ד: ${fits(one54)}). ולשיטות א, ב דרום לייקווד עיירה בפני עצמה.`),
    tr(`<b>But the views that fit Lakewood break New York.</b> Under C (the chain) Lakewood's city is ${n(V.once.members)} buildings, and in New York the same rule makes Great Neck one city out to New Jersey and misses Rav Schachter's Washington Heights ruling and Staten Island. Under D and E Lakewood is one city with ${V.repeat.places.midtown === 'same city' ? 'Manhattan, ' : ''}${V.repeat.places.monsey === 'same city' ? 'Monsey and ' : ''}${V.repeat.places.greatNeck === 'same city' ? 'Great Neck' : '…'} (${n(V.repeat.members)} buildings), against Otzros Halacha (from Monsey, Manhattan is beyond the techum).`,
      `<b>אבל השיטות המתאימות ללייקווד סותרות את פסקי ניו יורק.</b> לשיטה ג (שלשלת) עירה של לייקווד ${n(V.once.members)} בניינים, ובניו יורק אותו כלל עושה את גרייט נעק עיר אחת עד ניו ג'רזי, ואינו מתאים לפסק הגר"צ שכטר בוושינגטון הייטס ולסטטן איילנד. ולשיטות ד, ה לייקווד עיר אחת עם ${V.repeat.places.midtown === 'same city' ? 'מנהטן, ' : ''}${V.repeat.places.monsey === 'same city' ? 'מאנסי ו' : ''}${V.repeat.places.greatNeck === 'same city' ? 'גרייט נעק' : '…'} (${n(V.repeat.members)} בניינים), דלא כאוצרות הלכה (ממאנסי, מנהטן חוץ לתחום).`),
    tr(`<b>One box (B) fits New York but not Lakewood.</b> It meets Rav Schachter in both directions and Staten Island, yet leaves South Lakewood ${st[LF.onebox['naeh-yeshiva'].south]} from the yeshiva. So no single reading of joining fits both cities' rulings.`,
      `<b>"ריבוע אחד" (ב) מתאים לניו יורק ולא ללייקווד.</b> מתאים לדברי הגר"צ שכטר בשני הכיוונים ולסטטן איילנד, ואילו דרום לייקווד נשארת מן הישיבה ${st[LF.onebox['naeh-yeshiva'].south]}. ואם כן אין אופן אחד של צירוף המתאים לפסקי שתי הערים.`),
    tr(`<b>The techum is not symmetric under A.</b> At 48 cm, from the yeshiva South Lakewood is ${st[LF.elyashiv['naeh-yeshiva'].south]}, but from South Lakewood the yeshiva is ${st[LF.elyashiv['naeh-south'].yeshiva]}: each town's techum is measured from its own square, as in Rav Schachter's Riverdale ruling.`,
      `<b>לשיטה א' התחום אינו שווה לשני הצדדים.</b> בשיעור מ"ח, מן הישיבה דרום לייקווד ${st[LF.elyashiv['naeh-yeshiva'].south]}, ומדרום לייקווד הישיבה ${st[LF.elyashiv['naeh-south'].yeshiva]}: שתחום כל עיר נמדד מריבועה, כפסק הגר"צ שכטר בריברדייל.`),
    tr(`<b>The amah changes the answer.</b> Under B, Kimball hospital is ${st[LF.onebox['naeh-yeshiva'].kimball]} from the yeshiva at 48 cm and ${st[LF.onebox['moshe-yeshiva'].kimball]} at 54 cm.`,
      `<b>שיעור האמה משנה את הדין.</b> לשיטה ב', בית החולים קימבל מן הישיבה ${st[LF.onebox['naeh-yeshiva'].kimball]} בשיעור מ"ח, ו${st[LF.onebox['moshe-yeshiva'].kimball]} בשיעור נ"ד.`),
    tr('<b>Rav Dovid Feinstein</b> is reported both ways; <b>Chacham Ovadia Yosef</b>: no ruling found. <b>Highways:</b> Rav Elyashiv and Mi-Darkei HaTechum (divide) against Rav Heinemann (does not); here they count only as open space.',
      '<b>הגר"ד פיינשטיין</b> מובא בשני האופנים; <b>הגר"ע יוסף</b>: לא מצאנו. <b>כבישים:</b> הגרי"ש אלישיב ומדרכי התחום (מפסיקים) נגד הגר"מ היינעמאן (אינם מפסיקים); וכאן נחשבו רק כאויר פנוי.'),
    tr('<b>Every building counts</b> in this data (no building types), including warehouses and shops. This can only join more; a dwellings-only count could move a border.', '<b>כל בניין נחשב</b> בנתונים אלו (אין בהם סוגי בניינים), ואף מחסנים וחנויות. ואין זה אלא מוסיף צירוף; ובמניין בתי דירה בלבד אפשר שישתנה גבול.'),
  ];
  const Q = [
    tr('Do overlapping squares join towns (B–E) or not (A)? If they join, how far: one box, a chain, Peninei\'s common square within 4000 amot, or squared again?', 'האם ריבועים הנוגעים זה בזה מצרפים ערים (ב–ה) או לא (א)? ואם מצרפין, עד היכן: ריבוע אחד, שלשלת, ריבוע משותף עד ד\' אלפים אמה, או חוזרין ומרבעין?'),
    tr('Is Rav Shlomo Miller\'s Lakewood ruling a chain (C)? If so, does it also apply in New York, where it reaches New Jersey?', 'האם פסק הגר"ש מילר בלייקווד הוא מטעם שלשלת (ג)? ואם כן, האם כן הוא גם בניו יורק, שמגיע עד ניו ג\'רזי?'),
    tr('For netz hanirah, is the highest point sought in the whole city, or within 2000 amot of where one is?', 'לענין הנץ החמה, האם מבקשים המקום הגבוה בכל העיר, או בתוך אלפים אמה ממקומו?'),
    tr('Which amah: 48, 54 or 57.6 cm?', 'איזו אמה: מ"ח, נ"ד או נ"ז וחצי ס"מ?'),
    tr('Should warehouses, shops and other non-dwellings be left out (a dwellings-only count)?', 'האם יש להוציא מחסנים, חנויות ושאר בניינים שאינם בתי דירה?'),
  ];
  return `<section dir="${t.dir}" lang="${t.lang}" class="${L}">
<h1>${TT[L].title}</h1><div class="sub">${TT[L].sub}</div>
${H(tr('1. The five views on overlapping squares', 'א. חמש השיטות בריבועים הנוגעים זה בזה'))}<p>${t.readNote}</p>${optTable}
${H(tr('2. Rules shared by every view', 'ב. דינים השווים לכל השיטות'))}${rulesTable}
<p>${tr(`Data: Microsoft building footprints (ODbL), ${n(3925472)} buildings from Ocean County to Rockland and Long Island; every building counts. Dwellings join within 70⅔ amot (${AM.toFixed(1)} m at 48 cm), 6 or more make a town, towns within 141⅓ amot join, techum 2000 amot beyond each square. Not applied: three villages (398:8), bow shapes (398:4), the Chazon Ish's squaring, the Rema's extra 70⅔ amot, slope measuring, an eruv as a wall.`, `נתונים: מפת הבניינים של מיקרוסופט (ODbL), ${n(3925472)} בניינים ממחוז אושן עד רוקלנד ולונג איילנד; כל בניין נחשב. בתים מצטרפים בתוך ע׳ אמה ושיריים (${AM.toFixed(1)} מ' בשיעור מ"ח), ששה בתים ויותר עיר, עיירות שבתוך קמ״א אמה ושליש מצטרפות, והתחום אלפים אמה מכל ריבוע. לא חושבו: שלשה כפרים (שצח:ח), קשת (שצח:ד), ריבוע החזו"א, ע׳ אמה ושיריים של הרמ"א, מדידה במדרון, עירוב כמחיצה.`)}</p>
${H(tr('3. The yeshiva\'s city under each view', 'ג. עירה של הישיבה לכל שיטה'))}${resTable}
<h3>${tr('Why the borders fall where they do (view A)', 'מפני מה הגבולות כך (לשיטה א\')')}</h3>${gapTable}
<div class="pb"></div>${H(tr('Close-up: the towns around the yeshiva', 'מפה קרובה: העיירות שסביב הישיבה'))}
<figure class="big">${closeup(he)}</figure>
<p class="key">${tr('Dark blue: the yeshiva\'s town (view A). Light blue: towns whose own squares overlap its square (joined under B). Grey: other towns. Pale: fewer than 6 buildings together. Dark dashed: the yeshiva town\'s square; blue dashed: each joined town\'s square; green dotted: the techum under A. Red lines: the nearest gaps to the neighbouring towns. Stars: the yeshiva and the highest ground.', 'כחול כהה: עירה של הישיבה (לשיטה א\'). תכלת: עיירות שריבוען נוגע בריבועה (מצטרפות לשיטה ב\'). אפור: שאר העיירות. בהיר: פחות מששה בניינים יחד. מקווקו כהה: ריבוע עיר הישיבה; מקווקו כחול: ריבוע כל עיירה שנצטרפה; מנוקד ירוק: התחום לשיטה א\'. קווים אדומים: המרחק הקרוב לעיירות הסמוכות. כוכבים: הישיבה והמקום הגבוה.')}</p>
<div class="pb"></div>${H(tr('Maps: the yeshiva\'s city in the region, under each view', 'מפות: עירה של הישיבה בכל הסביבה, לכל שיטה'))}
<p class="key">${tr('Blue: 0.01° squares holding buildings of the yeshiva\'s city. Red dot: the yeshiva. Brown star: the highest ground of the city.', 'כחול: משבצות של מאית מעלה שיש בהן בניינים מעירה של הישיבה. נקודה אדומה: הישיבה. כוכב חום: המקום הגבוה שבעיר.')}</p>
<div class="maps">${KEYS.map((k) => `<figure>${regional(k, he)}<figcaption>${t.name[k]}</figcaption></figure>`).join('')}</div>
<div class="pb"></div>${H(tr('4. Checked against the published rulings', 'ד. בדיקה מול הפסקים שנדפסו'))}${chTable}
<p>${tr('The New York rulings are tested over the same regional data (see the Great Neck report); the Lakewood ruling is highlighted.', 'פסקי ניו יורק נבדקו באותם נתונים (עיין בחיבור על גרייט נעק); ופסק לייקווד מודגש.')}</p>
${H(tr('5. Lakewood at 48 and 54 cm', 'ה. לייקווד בשיעור מ"ח ונ"ד'))}${lwTable}
<div class="pb"></div>${H(tr('6. Netz hanirah under each view', 'ו. הנץ החמה הנראית לכל שיטה'))}
<p>${tr('From the highest dwelling ground, eye 1.6 m above it (Luach Ahavat Shalom\'s practice: "the highest hill in the city"), either within 2000 amot of the yeshiva or in the whole city. Heights from USGS 3DEP (bare earth); horizon from Zemaneh Yosef\'s server; refraction from Lakewood\'s average monthly weather (ERA5). Seconds are against (1). No 15-second safety margin.', 'מן המקום הגבוה שבבתי העיר, והעין מטר ושישים ס"מ מעל הקרקע (כמנהג לוח אהבת שלום: "העומד על ההר הגבוה שבעיר"), אם בתוך אלפים אמה מן הישיבה ואם בכל העיר. הגבהים מ-USGS 3DEP; האופק משרת זמני יוסף; השבירה לפי מזג האויר הממוצע בלייקווד לכל חודש (ERA5). השניות לעומת (1). בלא תוספת ט"ו שניות לחומרא.')}</p>
${vTable}
<h3>${tr('Visible sunrise, 2027 (local clock time; in brackets, seconds against (1))', 'הנץ החמה הנראית, שנת 2027 (שעון מקומי; בסוגריים, שניות לעומת (1))')}</h3>${ev('rise')}
<h3>${tr('Visible sunset, 2027', 'שקיעה נראית, שנת 2027')}</h3>${ev('set')}
${H(tr('7. Contradictions', 'ז. סתירות'))}<ol>${CON.map((x) => `<li>${x}</li>`).join('')}</ol>
${H(tr('8. Questions for the posek', 'ח. שאלות למורה ההוראה'))}<ol>${Q.map((x) => `<li>${x}</li>`).join('')}</ol>
<p class="foot">${tr('Data: Microsoft Global ML Building Footprints (ODbL); USGS 3DEP; Zemaneh Yosef\'s horizon server (Maor Naim); ERA5 via Open-Meteo (CC BY 4.0). Algorithm after Techum.app (Shimon Lyons, MIT). Computed with the soferbooks zmanim engine (GPL-3.0). A calculation for review, not a ruling.', 'נתונים: מפת הבניינים של מיקרוסופט (ODbL); USGS 3DEP; שרת האופק של זמני יוסף (מאור נעים); ERA5 דרך Open-Meteo (CC BY 4.0). השיטה ע"פ Techum.app (שמעון ליונס, MIT). חושב במנוע הזמנים של soferbooks (GPL-3.0). חשבון להעמיד לפני מורה הוראה, ואינו פסק.')}</p>
</section>`;
}
const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Lakewood techum and netz hanirah, all views</title>
<style>
@page { size: Letter; margin: 14mm 13mm; }
body { color: #111; line-height: 1.4; margin: 0; } section.en { font-family: "Segoe UI", Arial, sans-serif; font-size: 10.5pt; } section.he { font-family: "David", "Frank Ruehl CLM", "Times New Roman", serif; font-size: 12pt; page-break-before: always; }
h1 { font-size: 18pt; margin: 0 0 4px; } section.he h1 { font-size: 20pt; } h2 { font-size: 13.5pt; margin: 16px 0 6px; border-bottom: 1.5px solid #1e3a8a; padding-bottom: 2px; color: #1e3a8a; page-break-after: avoid; } section.he h2 { font-size: 15pt; }
h3 { font-size: 11.5pt; margin: 10px 0 4px; } .sub { color: #444; margin-bottom: 10px; }
table { border-collapse: collapse; width: 100%; margin: 6px 0 10px; font-size: 9.3pt; } section.he table { font-size: 10.5pt; } tr { page-break-inside: avoid; }
th, td { border: 1px solid #bbb; padding: 3px 5px; text-align: start; vertical-align: top; } th { background: #eef2ff; }
table.c td:not(:first-child), table.c th:not(:first-child) { text-align: center; }
small { color: #555; direction: ltr; unicode-bidi: isolate; } .pb { page-break-before: always; } .key { font-size: 9.5pt; color: #333; } .foot { color: #555; font-size: 9pt; margin-top: 14px; }
ul, ol { margin: 4px 0 8px; padding-inline-start: 20px; } li { margin: 3px 0; }
.r { color: #047857; font-weight: 600; } .s { color: #92400e; font-weight: 600; } .ok { color: #047857; font-weight: 700; } .no { color: #b91c1c; font-weight: 700; } .mid { color: #a16207; font-weight: 700; }
figure { margin: 0; } figure.big svg { width: 100%; height: auto; border: 1px solid #ccc; }
.maps { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; } .maps figure { page-break-inside: avoid; } .maps svg { width: 100%; height: auto; border: 1px solid #ccc; } figcaption { font-weight: 600; font-size: 10pt; margin-top: 2px; }
</style></head><body>${body('en')}${body('he')}</body></html>`;
writeFileSync(DIR + 'lakewood-techum-all-options.html', html); console.log('written', (html.length / 1e6).toFixed(1), 'MB');

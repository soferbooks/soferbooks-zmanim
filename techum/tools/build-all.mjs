// The all-options report for the posek, in English and in rabbinic Hebrew (HTML; printed to PDF by Edge).
// Data: alloptions-result.json (every joining option, NYC region and Lakewood), report.json (the Great Neck close-up,
// dwellings only, and the within-2000-amot vantage), report-once.json (the chain's highest point as a height over Great Neck).
import { fileURLToPath } from 'node:url';
import { readFileSync, writeFileSync } from 'node:fs';
const A = JSON.parse(readFileSync('alloptions-result.json')), R = JSON.parse(readFileSync('report.json')), RO = JSON.parse(readFileSync('report-once.json'));
const DIR = fileURLToPath(new URL('../reports/', import.meta.url));
const KEYS = ['elyashiv', 'onebox', 'once', 'peninei', 'repeat'];
const NEAR = R.times.near, RAISED = RO.times.majorityRaised;
const clock = (ms) => (ms ? `<span dir="ltr">${new Intl.DateTimeFormat('en-US', { timeZone: 'America/New_York', hour: 'numeric', minute: '2-digit', second: '2-digit', hour12: true }).format(new Date(ms))}</span>` : '—');
const DAYS = ['1/21', '2/21', '3/21', '4/21', '5/21', '6/21', '7/21', '8/21', '9/21', '10/21', '11/21', '12/21'];
const sgn = (s) => `${s > 0 ? '+' : s < 0 ? '−' : ''}${Math.abs(s)}`;
const diff = (t, ev, d) => { const a = t.days.find((x) => x.date === d)?.[ev], b = NEAR.days.find((x) => x.date === d)?.[ev]; return a && b ? Math.round((a - b) / 1000) : null; };
const avg = (t, ev) => { const d = t.days.map((x, i) => (x[ev] && NEAR.days[i][ev] ? (x[ev] - NEAR.days[i][ev]) / 1000 : NaN)).filter(Number.isFinite); return { m: Math.round(d.reduce((a, b) => a + b, 0) / d.length), lo: Math.round(Math.min(...d)), hi: Math.round(Math.max(...d)) }; };
const n = (x) => x.toLocaleString('en-US');
// named places near a vantage point
const PLACES = [[40.81022, -73.73871, 'Great Neck', 'גרייט נעק'], [40.76966, -73.71438, 'Lake Success', 'לייק סקסס'], [40.78986, -73.66999, 'Manhasset', 'מנהסט'], [40.79877, -73.6377, 'Roslyn', 'רוזלין'],
  [40.80137, -73.61687, 'Roslyn Heights', 'רוזלין'], [40.974, -74.3468, 'Kinnelon, Morris County, N.J.', 'קינלון, ניו ג\'רזי'], [41.18511, -74.46721, 'the northern New Jersey highlands', 'הרי צפון ניו ג\'רזי'], [41.2, -74.3, 'the Ramapo hills', 'הרי ראמאפו']];
const place = (at, he) => { let b = null, bd = 1e9; for (const p of PLACES) { const d = Math.hypot(p[0] - at[0], (p[1] - at[1]) * 0.76); if (d < bd) { bd = d; b = p; } } return bd < 0.06 ? b[he ? 3 : 2] : `${at[0].toFixed(3)}°, ${at[1].toFixed(3)}°`; };
// ---- inline regional map of one option
const LON0 = -75.0, LON1 = -72.35, LAT0 = 39.85, LAT1 = 41.58, KX = Math.cos((40.7 * Math.PI) / 180), WPX = 520, S = WPX / ((LON1 - LON0) * KX), HPX = Math.round((LAT1 - LAT0) * S);
const P = (lat, lon) => [+((lon - LON0) * KX * S).toFixed(1), +((LAT1 - lat) * S).toFixed(1)];
function map(key, he) {
  const o = A.nyc[key]; const cw = (0.01 * KX * S).toFixed(2), ch = (0.01 * S).toFixed(2);
  let s = `<svg xmlns="http://www.w3.org/2000/svg" width="${WPX}" height="${HPX}" viewBox="0 0 ${WPX} ${HPX}" font-family="Segoe UI, Arial, sans-serif" direction="ltr"><rect width="100%" height="100%" fill="#f1f5f9"/><g fill="#1d4ed8">`;
  for (const [k] of o.cells) { const [la, lo] = k.split(',').map((x) => +x / 100); const [a, b] = P(la + 0.01, lo); s += `<rect x="${a}" y="${b}" width="${cw}" height="${ch}"/>`; }
  s += '</g>';
  for (const sq of o.squaresList) { const [x0, y0] = P(sq.north, sq.west), [x1, y1] = P(sq.south, sq.east); s += `<rect x="${x0}" y="${y0}" width="${(x1 - x0).toFixed(1)}" height="${(y1 - y0).toFixed(1)}" fill="none" stroke="#1e3a8a" stroke-width="1" stroke-dasharray="4 2"/>`; }
  const lab = [[40.758, -73.985, 'Manhattan', 'מנהטן'], [40.65, -73.95, 'Brooklyn', 'ברוקלין'], [40.585, -74.15, 'Staten Is.', 'סטטן איילנד'], [40.86, -73.87, 'Bronx', 'ברונקס'], [40.735, -74.172, 'Newark', 'ניוארק'], [41.111, -74.068, 'Monsey', 'מאנסי'], [40.10, -74.22, 'Lakewood', 'לייקווד'], [40.77, -73.30, 'Long Island', 'לונג איילנד']];
  for (const [la, lo, en, h] of lab) { const [a, b] = P(la, lo); s += `<text x="${a}" y="${b}" font-size="11" font-weight="600" fill="#111" text-anchor="middle" stroke="#fff" stroke-width="3" paint-order="stroke">${he ? h : en}</text>`; }
  const [gx, gy] = P(40.807934, -73.746343); s += `<circle cx="${gx}" cy="${gy}" r="5" fill="#dc2626" stroke="#fff" stroke-width="1.5"/>`;
  const [vx, vy] = P(...o.highest.at); s += `<path transform="translate(${vx},${vy})" d="M0,-8 L2.3,-2.7 8,-2.7 3.6,1.3 5.3,7 0,3.6 -5.3,7 -3.6,1.3 -8,-2.7 -2.3,-2.7Z" fill="#b45309" stroke="#fff" stroke-width="1"/>`;
  return s + '</svg>';
}
// ---- text, by language
const T = {
  en: {
    dir: 'ltr', lang: 'en', font: '"Segoe UI", Arial, sans-serif', file: 'Great-Neck-techum-all-options.pdf', html: 'great-neck-techum-all-options.html',
    title: 'Great Neck, N.Y.: ibur ha\'ir, the techum and netz hanirah under every view on joining squares',
    sub: 'Computed 4 December 2026 for review by a posek. This is a calculation, not a ruling. Each view is computed separately, with who holds it, so a posek can rule on each part; contradictions between the views and the published rulings are listed in section 7.',
    read: 'read', cited: 'cited', readNote: '<span class="r">Read</span> = we read the source itself. <span class="s">Cited</span> = as reported by a secondary work (named), not checked in the original.',
    name: { elyashiv: 'A. Squares do not join', onebox: 'B. One box', once: 'C. A chain of squares', peninei: 'D. Common square within 4000 amot', repeat: 'E. Squared again and again' },
    short: { elyashiv: 'A. No join', onebox: 'B. One box', once: 'C. Chain', peninei: 'D. Peninei', repeat: 'E. Repeat' },
  },
  he: {
    dir: 'rtl', lang: 'he', font: '"David", "Frank Ruehl CLM", "Times New Roman", serif', file: 'Great-Neck-techum-all-options-he.pdf', html: 'great-neck-techum-all-options-he.html',
    title: 'גרייט נעק: עיבור העיר, תחום שבת והנץ החמה הנראית, לכל השיטות בצירוף ריבועים',
    sub: 'חושב בי"ג כסלו תשפ"ז (4 בדצמבר 2026) להעמיד לפני מורה הוראה. אין זה פסק אלא חשבון בלבד. כל שיטה חושבה לעצמה, ונכתב מי אומרה, כדי שיוכל המורה להכריע בכל פרט ופרט; הסתירות בין השיטות ובין הפסקים שנדפסו נמנו בסעיף ז\'.',
    read: 'עיינתי', cited: 'מובא', readNote: '<span class="r">עיינתי</span> = עיינו במקור עצמו. <span class="s">מובא</span> = כפי שהובא בספר אחר (נזכר שמו), ולא עיינו במקור.',
    name: { elyashiv: 'א. אין ריבועים מצטרפים', onebox: 'ב. "ריבוע אחד"', once: 'ג. שלשלת ריבועים', peninei: 'ד. ריבוע משותף עד ד\' אלפים אמה', repeat: 'ה. מרבעין וחוזרין ומרבעין' },
    short: { elyashiv: 'א. אין צירוף', onebox: 'ב. ריבוע אחד', once: 'ג. שלשלת', peninei: 'ד. פניני הלכה', repeat: 'ה. חוזרין ומרבעין' },
  },
};
function build(L) {
  const he = L === 'he', t = T[L], tr = (en, h) => (he ? h : en), ok = (b) => (b ? '<span class="ok">✔</span>' : '<span class="no">✘</span>');
  const r = `<span class="r">${t.read}</span>`, c = `<span class="s">${t.cited}</span>`;
  const st = { 'same city': tr('same city', 'עיר אחת'), 'within the techum': tr('within the techum', 'בתוך התחום'), 'beyond the techum': tr('beyond the techum', 'חוץ לתחום') };
  const stc = (v) => `<span class="${v === 'same city' ? 'ok' : v === 'within the techum' ? 'mid' : 'no'}">${st[v]}</span>`;
  // 1. the five options
  const OPT = {
    elyashiv: [tr('Each town is squared alone. Squares that overlap do not join the towns.', 'כל עיר מרבעין לעצמה, וריבועים הנוגעים זה בזה אינם מצרפים את הערים.'),
      tr(`Rav Elyashiv (Machaneh Yisrael pp. 19–22), Rav Nissim Karelitz, Rav Belsky ${c}, Gvul HaYam pp. 25–28 as summarized by R. Yair Hoffman; Rav Dovid Feinstein ${c}, Mi-Darkei HaTechum (other reports say he joins).`,
        `הגרי"ש אלישיב (מחנה ישראל עמ' יט–כב), הגר"נ קרליץ, הגר"י בעלסקי ${c}, בספר גבול הים עמ' כה–כח כפי שסיכמו הר"י הופמן; הגר"ד פיינשטיין ${c}, בספר מדרכי התחום (ויש מביאים בשמו שמצרפין).`)],
    onebox: [tr('Only the towns whose own squares overlap the home town\'s square join it. A town joined this way brings in no further towns, and each keeps its own square.', 'רק הערים שריבוען נוגע בריבוע עירו מצטרפות אליה, ועיר שנצטרפה כך אינה מצרפת עוד ערים אחרות, וכל אחת עומדת בריבועה.'),
      tr('No posek found who says this in so many words. It was built as one reading of Rav Shlomo Miller\'s "no new, bigger box" (Gvul HaYam). Lakewood (section 5) shows it does not match his ruling there, so it is not his view.', 'לא מצאנו פוסק שאמר כן בפירוש. נבנה כפירוש אחד בדברי הגר"ש מילר "אין עושין ריבוע חדש גדול" (גבול הים). ובלייקווד (סעיף ה\') אינו מתאים לפסקו שם, ואם כן אין זו שיטתו.')],
    once: [tr('Towns whose squares overlap join, and so on from square to square without end; but no new square is drawn around them, so each town keeps its own square.', 'ערים שריבועיהן נוגעים זה בזה מצטרפות, וכן מריבוע לריבוע בלי סוף; אבל אין עושין ריבוע חדש סביב כולן, אלא כל עיר עומדת בריבועה.'),
      tr(`Rav Shlomo Miller ${c}, Gvul HaYam ("no new, bigger box"). It fits his ruling that South Lakewood is one city with Lakewood.`, `הגר"ש מילר ${c}, בגבול הים ("אין עושין ריבוע חדש גדול"). ומתאים לפסקו שדרום לייקווד עיר אחת עם לייקווד.`)],
    peninei: [tr('Towns whose squares overlap are one city, and one common square is drawn around both; but where a corner of that common square lies more than 4000 amot from the two squares (the gap between their corners), no common square is drawn and each keeps its own. Repeated until nothing changes.', 'ערים שריבועיהן נוגעים זה בזה הן עיר אחת, ועושין ריבוע משותף לשתיהן; אבל אם בין קרנות שני הריבועים יותר מד\' אלפים אמה, אין עושין ריבוע משותף אלא כל אחת בריבועה. וחוזרין חלילה עד שאין עוד מה לצרף.'),
      tr(`Peninei Halacha, Shabbat 30:9 ${r}. Built here for the first time; the measure of the gap (between the corners of the two squares bounding an empty corner) is our reading of his words.`, `פניני הלכה, שבת ל:ט ${r}. נבנה כאן לראשונה; אופן מדידת הרווח (בין קרנות שני הריבועים הסוגרים את הקרן הריקה) הוא פירושנו בדבריו.`)],
    repeat: [tr('Towns whose squares overlap join; the joined city is squared again, that square joins further towns, and so on.', 'ערים שריבועיהן נוגעים זה בזה מצטרפות, ומרבעין את העיר המצורפת שוב, והריבוע החדש מצרף ערים נוספות, וכן הלאה.'),
      tr(`Minchas Yitzchak 8:33 ${r} ("מרבעין כולם"; towns whose techumin overlap are one city, from the bow of Eruvin 55a and the Rambam). Rav Yaakov and Rav Shmuel Kamenetsky and Rav Wosner join squares ${c} (Gvul HaYam), without saying how far.`, `שו"ת מנחת יצחק ח:לג ${r} ("מרבעין כולם"; ערים שתחומיהן נוגעים זה בזה עיר אחת הן, מן הקשת בעירובין נה. ומן הרמב"ם). הגר"י קמנצקי, הגר"ש קמנצקי והגר"ש וואזנר מצרפין ריבועים ${c} (גבול הים), ולא נתבאר עד היכן.`)],
  };
  const optTable = `<table><tr><th style="width:17%">${tr('View', 'שיטה')}</th><th style="width:33%">${tr('What it does', 'מה היא אומרת')}</th><th>${tr('Who holds it', 'מי אומרה')}</th></tr>${KEYS.map((k) => `<tr><td><b>${t.name[k]}</b></td><td>${OPT[k][0]}</td><td>${OPT[k][1]}</td></tr>`).join('')}</table>`;
  // 2. shared rules
  const rules = [
    [tr('A row of dwellings, each within 70⅔ amot of the next, is one city, with no limit on size ("even several days\' walk")', 'בתים שאין בין זה לזה ע׳ אמה ושיריים עיר אחת הם, ואין לדבר שיעור, "אפילו מהלך כמה ימים"'), tr(`Shulchan Aruch O.C. 398:6 ${r}. No posek found who sets a maximum.`, `שו"ע או"ח שצח:ו ${r}. לא מצאנו פוסק שנתן שיעור למעלה.`)],
    [tr('Only a dwelling of at least 4×4 amot joins', 'אין מצטרף אלא בית דירה שיש בו ד׳ על ד׳ אמות'), tr(`SA 398:6; Mishnah Berurah 398:25, 27 ${r}. Close-up map: OSM building types. Regional data: no types, so every building counts (this can only join more).`, `שו"ע שם; משנה ברורה שצח ס"ק כה, כז ${r}. במפה הקרובה: לפי סוגי הבניינים ב-OSM. במפה הרחבה: אין סוגים, ולכן כל בניין נחשב (ואין זה אלא מוסיף צירוף).`)],
    [tr('Two cities within 141⅓ amot are one', 'שתי עיירות שאין ביניהן קמ״א אמה ושליש עיר אחת הן'), tr(`SA 398:7; MB 398:37–38 ${r}.`, `שו"ע שצח:ז; מ"ב ס"ק לז–לח ${r}.`)],
    [tr('Squared by the directions of the world', 'מרבעין לפי רוחות העולם'), tr(`SA 398:3; MB 398:7 ${r}.`, `שו"ע שצח:ג; מ"ב ס"ק ז ${r}.`)],
    [tr('Water between houses', 'מים בין הבתים'), tr(`Not a wall; judged as open space by distance. Meishiv Davar 4:58 ${r} (Galata, from Ardashir and Ktesifon, Eruvin 57b); MB 398:46 ${r}. No source found either way on squares that overlap across wide water.`, `אינם מחיצה, אלא כאויר פנוי ונמדדים במרחק. משיב דבר ד:נח ${r} (גלאטא, מאדרשיר וקטיספון, עירובין נז:); מ"ב שם ס"ק מו ${r}. לא מצאנו מקור לכאן או לכאן בריבועים הנוגעים זה בזה מעבר למים רחבים.`)],
    [tr('A highway or park over 64 m wide divides the city', 'כביש או גן רחב יותר מס"ד מטר מפסיק את העיר'), tr(`Peninei Halacha 30:10 and n. 10 ${r}: Rav Elyashiv (Tel Aviv divided; Kiryat Ariel); Peninei leans lenient. Divides: Mi-Darkei HaTechum ${c}. Does not divide: Rav Moshe Heinemann ${c}. Applied here by distance only.`, `פניני הלכה ל:י והערה י ${r}: הגרי"ש אלישיב (תל אביב נחלקת; קרית אריאל), ופניני נוטה להקל. מפסיק: מדרכי התחום ${c}. אינו מפסיק: הגר"מ היינעמאן ${c}. כאן נמדד במרחק בלבד.`)],
    [tr('Amah', 'שיעור אמה'), tr('48 cm Rav Chaim Na\'eh (used here); 54 cm Rav Moshe Feinstein (Lakewood also at 54); 57.6 cm Chazon Ish.', 'מ"ח ס"מ להגר"ח נאה (וכן חושב כאן); נ"ד ס"מ להגר"מ פיינשטיין (בלייקווד חושב גם כן); נ"ז וחצי ס"מ לחזו"א.')],
    [tr('Chacham Ovadia Yosef', 'הגר"ע יוסף'), tr(`No ruling found on squares or ibur for techum (Bar-Ilan searched). Yabia Omer 7 O.C. 58 ${r} uses ibur for Purim only.`, `לא מצאנו בדבריו לענין ריבוע ועיבור לתחום (חיפשנו בפרויקט השו"ת). ביביע אומר ח"ז או"ח נח ${r} דן בעיבור לענין פורים בלבד.`)],
  ];
  const rulesTable = `<table><tr><th style="width:36%">${tr('Rule', 'דין')}</th><th>${tr('Source, and how applied', 'מקור, ואופן החשבון')}</th></tr>${rules.map((x) => `<tr><td>${x[0]}</td><td>${x[1]}</td></tr>`).join('')}</table>`;
  // 3. results for Great Neck
  const PL = [['glenCove', 'Glen Cove', 'גלן קוב'], ['hicksville', 'Hicksville', 'היקסוויל'], ['fiveTowns', 'Five Towns', 'חמש העיירות'], ['flushing', 'Flushing (Queens)', 'פלאשינג (קווינס)'], ['midtown', 'Manhattan', 'מנהטן'], ['brooklyn', 'Brooklyn', 'ברוקלין'], ['bronx', 'Bronx', 'ברונקס'], ['statenIsland', 'Staten Island', 'סטטן איילנד'], ['newark', 'Newark, N.J.', 'ניוארק'], ['monsey', 'Monsey', 'מאנסי'], ['lakewood', 'Lakewood', 'לייקווד']];
  const resTable = `<table class="c"><tr><th>${tr('From Great Neck', 'מגרייט נעק')}</th>${KEYS.map((k) => `<th>${t.short[k]}</th>`).join('')}</tr>
<tr><td>${tr('Buildings in Great Neck\'s city', 'בניינים בעירו של גרייט נעק')}</td>${KEYS.map((k) => `<td>${n(A.nyc[k].members)}</td>`).join('')}</tr>
<tr><td>${tr('Share of all buildings in the data', 'חלק מכל הבניינים שבנתונים')}</td>${KEYS.map((k) => `<td>${(A.nyc[k].share * 100).toFixed(1)}%</td>`).join('')}</tr>
<tr><td>${tr('Towns joined', 'עיירות שנצטרפו')}</td>${KEYS.map((k) => `<td>${k === 'onebox' || k === 'elyashiv' ? A.nyc[k].towns : '—'}</td>`).join('')}</tr>
<tr><td>${tr('Squares', 'ריבועים')}</td>${KEYS.map((k) => `<td>${n(A.nyc[k].squares)}</td>`).join('')}</tr>
<tr><td>${tr('Extent, north–south × east–west', 'אורך ורוחב, צפון–דרום × מזרח–מערב')}</td>${KEYS.map((k) => { const q = A.nyc[k].ribua; return `<td>${((q.north - q.south) * 111.0).toFixed(0)} × ${((q.east - q.west) * 111.32 * 0.757).toFixed(0)} ${tr('km', 'ק"מ')}</td>`; }).join('')}</tr>
${PL.map(([p, en, h]) => `<tr><td>${tr(en, h)}</td>${KEYS.map((k) => `<td>${stc(A.nyc[k].inGN[p])}</td>`).join('')}</tr>`).join('\n')}
</table><p>${tr('C, D and E reach the edge of the building data in New Jersey, so the city they make is larger still ("and beyond"); D and E also take in Monsey and Lakewood. The highest point is searched only within the data.', 'שיטות ג, ד, ה מגיעות עד סוף הנתונים בניו ג\'רזי, ואם כן העיר גדולה עוד יותר ("ולהלן"); ושיטות ד, ה כוללות גם את מאנסי ולייקווד. המקום הגבוה נבדק בתוך הנתונים בלבד.')}</p>`;
  // 4. checks
  const CH = [['brooklynQueens', tr('Brooklyn and Queens one city', 'ברוקלין וקווינס עיר אחת'), tr('Halachipedia, from Zecher Tzvi', 'הלכהפדיה, בשם זכר צבי')],
    ['bronxWhitePlains', tr('Bronx, Yonkers and White Plains one city', 'ברונקס, יונקרס ווייט פליינס עיר אחת'), tr('Halachipedia\'s Bronx map', 'מפת הברונקס בהלכהפדיה')],
    ['monseyManhattan', tr('From Monsey, Manhattan is beyond the techum', 'ממאנסי, מנהטן חוץ לתחום'), tr('Otzros Halacha v. 6 p. 427', 'אוצרות הלכה ח"ו עמ\' תכז')],
    ['manhattanBrooklyn', tr('Manhattan and Brooklyn one city', 'מנהטן וברוקלין עיר אחת'), tr('Satmar Rebbe, R. Yechezkel Roth (via Halachipedia)', 'האדמו"ר מסאטמאר, הגר"י ראטה (ע"פ הלכהפדיה)')],
    ['williamsburgLES', tr('Do not cross the Williamsburg Bridge', 'אין לעבור גשר וויליאמסבורג'), tr('Rav Yaakov Kamenetsky (Gvul Binyamin)', 'הגר"י קמנצקי (גבול בנימין)')],
    ['riverdaleToWH', tr('Riverdale to Washington Heights permitted', 'מריברדייל לוושינגטון הייטס מותר'), tr('Rav Hershel Schachter (YU shiur)', 'הגר"צ שכטר (שיעור בישיבה)')],
    ['whToRiverdale', tr('Washington Heights to Riverdale forbidden', 'מוושינגטון הייטס לריברדייל אסור'), tr('Rav Hershel Schachter', 'הגר"צ שכטר')],
    ['statenIsland', tr('Staten Island beyond Brooklyn\'s techum', 'סטטן איילנד חוץ לתחום ברוקלין'), tr('Halachipedia\'s Brooklyn map', 'מפת ברוקלין בהלכהפדיה')],
    ['southLakewood', tr('South Lakewood one city with Lakewood', 'דרום לייקווד עיר אחת עם לייקווד'), tr('Rav Shlomo Miller (Gvul HaYam)', 'הגר"ש מילר (גבול הים)')]];
  const chTable = `<table class="c"><tr><th>${tr('Published ruling', 'פסק שנדפס')}</th><th>${tr('Source', 'מקור')}</th>${KEYS.map((k) => `<th>${t.short[k]}</th>`).join('')}</tr>
${CH.map(([k, a, b]) => `<tr><td>${a}</td><td>${b}</td>${KEYS.map((o) => `<td>${ok(A.nyc[o].checks[k])}</td>`).join('')}</tr>`).join('\n')}
<tr><td><b>${tr('Met', 'מתאים')}</b></td><td></td>${KEYS.map((o) => `<td><b>${A.nyc[o].score} / 9</b></td>`).join('')}</tr></table>`;
  // 5. Lakewood
  const LW = A.lakewood, lrow = (amah, from, to) => KEYS.map((k) => `<td>${stc(LW[k][`${amah}-${from}`][to])}</td>`).join('');
  const lwTable = `<table class="c"><tr><th>${tr('Amah', 'אמה')}</th><th>${tr('From', 'מ')}</th><th>${tr('To', 'ל')}</th>${KEYS.map((k) => `<th>${t.short[k]}</th>`).join('')}</tr>
${['naeh', 'moshe'].map((a) => [['yeshiva', 'south'], ['yeshiva', 'kimball'], ['yeshiva', 'brick'], ['south', 'yeshiva']].map(([f, to], i) => `<tr>${i === 0 ? `<td rowspan="4">${a === 'naeh' ? tr('48 cm', 'מ"ח ס"מ') : tr('54 cm', 'נ"ד ס"מ')}</td>` : ''}<td>${f === 'yeshiva' ? tr('the yeshiva (North Lakewood)', 'הישיבה (צפון לייקווד)') : tr('South Lakewood', 'דרום לייקווד')}</td><td>${{ south: tr('South Lakewood', 'דרום לייקווד'), kimball: tr('Kimball hospital', 'בית החולים קימבל'), brick: tr('Brick hospital', 'בית החולים בבריק'), yeshiva: tr('the yeshiva', 'הישיבה') }[to]}</td>${lrow(a, f, to)}</tr>`).join('\n')).join('\n')}</table>`;
  // 6. netz
  const vant = KEYS.map((k) => ({ k, ...A.nyc[k].times, g: A.nyc[k].highest.g }));
  const uniq = []; for (const v of vant) { const u = uniq.find((x) => x.at.join() === v.at.join()); if (u) u.ks.push(v.k); else uniq.push({ ...v, ks: [v.k] }); }
  const label = (u) => u.ks.map((k) => t.short[k]).join(', ');
  const vTable = `<table><tr><th>${tr('Views', 'שיטות')}</th><th>${tr('Highest dwelling ground in the city', 'המקום הגבוה שבבתי העיר')}</th><th>${tr('Sunrise vs. (1), year average (range)', 'הנץ לעומת (1), ממוצע השנה (טווח)')}</th><th>${tr('Sunset vs. (1)', 'שקיעה לעומת (1)')}</th></tr>
<tr><td>${tr('(1) within 2000 amot of Great Neck, every view', '(1) בתוך אלפים אמה מגרייט נעק, לכל השיטות')}</td><td>${NEAR.ground.toFixed(0)} ${tr('m', 'מ\'')}, ${place(NEAR.at, he)}</td><td>0</td><td>0</td></tr>
${uniq.map((u, i) => { const a = avg(u, 'rise'), b = avg(u, 'set'); return `<tr><td>(${i + 2}) ${label(u)}</td><td>${u.g.toFixed(0)} ${tr('m', 'מ\'')}, ${place(u.at, he)}</td><td>${sgn(a.m)} ${tr('s', 'שנ\'')} (${sgn(a.lo)}…${sgn(a.hi)})</td><td>${sgn(b.m)} ${tr('s', 'שנ\'')} (${sgn(b.lo)}…${sgn(b.hi)})</td></tr>`; }).join('\n')}
${(() => { const far = uniq.find((u) => Math.hypot(u.at[0] - 40.81, u.at[1] + 73.74) > 0.3); if (!far) return ''; const a = avg(RAISED, 'rise'), b = avg(RAISED, 'set'); return `<tr><td>${tr('The chain\'s far point read as a height over Great Neck', 'הנקודה הרחוקה שבשלשלת, כגובה מעל גרייט נעק')}</td><td>${tr(`eye at ${RAISED.eye.toFixed(0)} m above sea level, over (1)`, `עין בגובה ${RAISED.eye.toFixed(0)} מ' מעל פני הים, על מקום (1)`)}</td><td>${sgn(a.m)} ${tr('s', 'שנ\'')} (${sgn(a.lo)}…${sgn(a.hi)})</td><td>${sgn(b.m)} ${tr('s', 'שנ\'')} (${sgn(b.lo)}…${sgn(b.hi)})</td></tr>`; })()}
</table>`;
  const MON = he ? ['ינואר', 'פברואר', 'מרץ', 'אפריל', 'מאי', 'יוני', 'יולי', 'אוגוסט', 'ספטמבר', 'אוקטובר', 'נובמבר', 'דצמבר'] : ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const ev = (e) => `<table class="c"><tr><th>${tr('Date', 'תאריך')}</th><th>(1)</th>${uniq.map((u, i) => `<th>(${i + 2})</th>`).join('')}</tr>${DAYS.map((d, i) => `<tr><td>${MON[i]} 21</td><td>${clock(NEAR.days.find((x) => x.date === d)[e])}</td>${uniq.map((u) => { const s = diff(u, e, d); return `<td>${clock(u.days.find((x) => x.date === d)[e])}${s == null ? '' : ` <small>(${sgn(s)})</small>`}</td>`; }).join('')}</tr>`).join('')}</table>`;
  // 7. contradictions
  const C = (k, o) => A.nyc[o].checks[k];
  const lwOne = (o) => LW[o]['naeh-yeshiva'].south === 'same city';
  const CON = [
    tr(`<b>No single reading of joining fits all the published rulings.</b> One box fits Rav Schachter (both directions) and Staten Island but not South Lakewood (${lwOne('onebox') ? 'joined' : 'not joined'} at 48 cm); the chain fits South Lakewood but not Rav Schachter's Washington Heights ruling ${C('whToRiverdale', 'once') ? '(met)' : '(missed)'} nor Staten Island ${C('statenIsland', 'once') ? '(met)' : '(missed)'}. So either the NYC rulings or the Lakewood ruling follow a different rule, or the poskim who join squares differ among themselves on how far.`,
      `<b>אין שום אופן של צירוף המתאים לכל הפסקים שנדפסו.</b> "ריבוע אחד" מתאים לדברי הגר"צ שכטר בשני הכיוונים ולסטטן איילנד, אבל לא לדרום לייקווד (${lwOne('onebox') ? 'מצטרפת' : 'אינה מצטרפת'} בשיעור מ"ח ס"מ); ה"שלשלת" מתאימה לדרום לייקווד, אבל לא לפסק הגר"צ שכטר בוושינגטון הייטס ${C('whToRiverdale', 'once') ? '(מתאים)' : '(אינו מתאים)'} ולא לסטטן איילנד ${C('statenIsland', 'once') ? '(מתאים)' : '(אינו מתאים)'}. ואם כן, או שפסקי ניו יורק ופסק לייקווד נאמרו על פי כללים שונים, או שהמצרפין עצמם נחלקו עד היכן מצרפין.`),
    tr(`<b>Rav Shlomo Miller.</b> "No new, bigger box" fits both the chain and one box; his Lakewood ruling (South Lakewood one city) fits only the chain, and in the NYC region the chain makes Great Neck one city with ${n(A.nyc.once.members)} buildings, out to New Jersey.`,
      `<b>הגר"ש מילר.</b> "אין עושין ריבוע חדש גדול" סובל בין "שלשלת" ובין "ריבוע אחד"; ופסקו בלייקווד (דרום לייקווד עיר אחת) מתאים רק לשלשלת, ובמחוז ניו יורק השלשלת עושה את גרייט נעק עיר אחת עם ${n(A.nyc.once.members)} בניינים, עד ניו ג'רזי.`),
    tr(`<b>Rav Yaakov Kamenetsky</b> is listed among those who join squares (Gvul HaYam), yet forbade crossing the Williamsburg Bridge (Gvul Binyamin). That ruling is met under ${KEYS.filter((o) => C('williamsburgLES', o)).map((o) => t.short[o]).join(', ') || 'none of the views'} and missed under ${KEYS.filter((o) => !C('williamsburgLES', o)).map((o) => t.short[o]).join(', ') || 'none'}.`,
      `<b>הגר"י קמנצקי</b> נמנה בין המצרפין ריבועים (גבול הים), ואעפ"כ אסר לעבור גשר וויליאמסבורג (גבול בנימין). פסק זה מתאים לשיטות ${KEYS.filter((o) => C('williamsburgLES', o)).map((o) => t.short[o]).join(', ') || 'אף אחת'}, ואינו מתאים ל${KEYS.filter((o) => !C('williamsburgLES', o)).map((o) => t.short[o]).join(', ') || 'אף אחת'}.`),
    tr('<b>The Satmar Rebbe and R. Yechezkel Roth</b> (Manhattan and Brooklyn one city) against <b>Rav Yaakov Kamenetsky</b> (do not cross the bridge): a direct dispute; every view must miss one of them.',
      '<b>האדמו"ר מסאטמאר והגר"י ראטה</b> (מנהטן וברוקלין עיר אחת) נגד <b>הגר"י קמנצקי</b> (אין לעבור הגשר): מחלוקת מפורשת, וכל שיטה בהכרח אינה מתאימה לאחד מהם.'),
    tr(`<b>Minchas Yitzchak</b> ("מרבעין כולם") squared again and again makes Great Neck's city ${(A.nyc.repeat.share * 100).toFixed(0)}% of every building in the data (${n(A.nyc.repeat.members)}). From Monsey, Manhattan is then ${C('monseyManhattan', 'repeat') ? 'still beyond the techum' : 'within the city or techum, against Otzros Halacha'}.`,
      `<b>המנחת יצחק</b> ("מרבעין כולם"), כשחוזרין ומרבעין, עושה את עירו של גרייט נעק ${(A.nyc.repeat.share * 100).toFixed(0)}% מכל הבניינים שבנתונים (${n(A.nyc.repeat.members)}). וממאנסי, מנהטן ${C('monseyManhattan', 'repeat') ? 'עדיין חוץ לתחום' : 'בתוך העיר או התחום, דלא כאוצרות הלכה'}.`),
    tr(`<b>Peninei Halacha's 4000-amah limit</b> ${A.nyc.peninei.members < A.nyc.repeat.members * 0.9 ? 'does hold the city back' : 'hardly holds the city back'} here: ${n(A.nyc.peninei.members)} buildings against ${n(A.nyc.repeat.members)} without the limit, because the limit stops only the common square, not the joining itself.`,
      `<b>שיעור ד' אלפים אמה שבפניני הלכה</b> ${A.nyc.peninei.members < A.nyc.repeat.members * 0.9 ? 'מעכב' : 'כמעט אינו מעכב'} את העיר כאן: ${n(A.nyc.peninei.members)} בניינים, לעומת ${n(A.nyc.repeat.members)} בלא השיעור, לפי שאינו מונע אלא את הריבוע המשותף, ולא את הצירוף עצמו.`),
    tr('<b>Rav Dovid Feinstein</b> is reported both ways: not joining (Mi-Darkei HaTechum) and joining (other reports).', '<b>הגר"ד פיינשטיין</b> מובא בשני האופנים: שאין מצרפין (מדרכי התחום), ושמצרפין (במקומות אחרים).'),
    tr('<b>Highways and parks:</b> Rav Elyashiv (Tel Aviv divided) and Mi-Darkei HaTechum against Rav Heinemann and Techum Shabbat U\'Medidato; Peninei leans lenient but is strict without great need.', '<b>כבישים וגנים:</b> הגרי"ש אלישיב (תל אביב נחלקת) ומדרכי התחום, נגד הגר"מ היינעמאן וספר תחום שבת ומדידתו; ופניני נוטה להקל, אבל מחמיר שלא במקום צורך גדול.'),
    tr(`<b>Brooklyn and Queens</b> (Halachipedia: one city) ${KEYS.filter((o) => !C('brooklynQueens', o)).length ? `come out separate under ${KEYS.filter((o) => !C('brooklynQueens', o)).map((o) => t.short[o]).join(', ')}. Our test point in Queens is Flushing, beyond Flushing Meadows park; Halachipedia may mean western Queens. Not a contradiction in the sources, but a question of where the test is made.` : 'come out one city under every view.'}`,
      `<b>ברוקלין וקווינס</b> (בהלכהפדיה: עיר אחת) ${KEYS.filter((o) => !C('brooklynQueens', o)).length ? `יוצאות נפרדות לשיטות ${KEYS.filter((o) => !C('brooklynQueens', o)).map((o) => t.short[o]).join(', ')}. נקודת הבדיקה בקווינס היא פלאשינג, שמעבר לגן פלאשינג מדואוס, ושמא כוונת הלכהפדיה למערב קווינס. אין זו סתירה במקורות, אלא שאלה היכן לבדוק.` : 'יוצאות עיר אחת לכל השיטות.'}`),
    tr(`<b>Rav Schachter's ruling is one-directional</b> (Riverdale to Washington Heights permitted, back forbidden). That fits only views where a town's techum is measured from its own squares: ${KEYS.filter((o) => C('riverdaleToWH', o) && C('whToRiverdale', o)).map((o) => t.short[o]).join(', ') || 'none'}. Lakewood at 48 cm under A has the same shape: from the yeshiva South Lakewood is ${st[LW.elyashiv['naeh-yeshiva'].south]}, from South Lakewood the yeshiva is ${st[LW.elyashiv['naeh-south'].yeshiva]}.`,
      `<b>פסק הגר"צ שכטר הולך לכיוון אחד</b> (מריברדייל לוושינגטון הייטס מותר, ולהיפך אסור). ואינו מתאים אלא לשיטות שבהן תחום העיר נמדד מריבועיה שלה: ${KEYS.filter((o) => C('riverdaleToWH', o) && C('whToRiverdale', o)).map((o) => t.short[o]).join(', ') || 'אף אחת'}. וכן בלייקווד בשיעור מ"ח לשיטה א': מן הישיבה, דרום לייקווד ${st[LW.elyashiv['naeh-yeshiva'].south]}; ומדרום לייקווד, הישיבה ${st[LW.elyashiv['naeh-south'].yeshiva]}.`),
    tr('<b>Chacham Ovadia Yosef:</b> no ruling found, so he is not counted on either side.', '<b>הגר"ע יוסף:</b> לא מצאנו בדבריו, ולכן לא נמנה לכאן ולכאן.'),
  ];
  const Q = [
    tr('Do overlapping squares join towns (B–E) or not (A)?', 'האם ריבועים הנוגעים זה בזה מצרפים ערים (ב–ה) או לא (א)?'),
    tr('If they join: one box, a chain, a common square within 4000 amot, or squared again without limit?', 'ואם מצרפין: "ריבוע אחד", שלשלת, ריבוע משותף עד ד\' אלפים אמה, או חוזרין ומרבעין בלי גבול?'),
    tr('Do squares join across wide water (the East River, the Narrows, Long Island Sound)?', 'האם ריבועים מצטרפים מעבר למים רחבים (איסט ריבר, המיצר, לונג איילנד סאונד)?'),
    tr('For netz hanirah, is the "highest point in the city" sought in the whole city, or within 2000 amot of where one is? And if the city reaches New Jersey, is the far point\'s height applied over Great Neck?', 'לענין הנץ החמה, האם מבקשים "המקום הגבוה שבעיר" בכל העיר, או בתוך אלפים אמה ממקומו? ואם העיר מגעת לניו ג\'רזי, האם מעמידין את גובה המקום הרחוק על גרייט נעק?'),
    tr('Which amah: 48, 54 or 57.6 cm?', 'איזו אמה: מ"ח, נ"ד או נ"ז וחצי ס"מ?'),
    tr('Do highways or parks divide a city by themselves, or only as open space between houses?', 'האם כבישים וגנים מפסיקים את העיר מצד עצמם, או רק כאויר פנוי שבין הבתים?'),
  ];
  const H = (s) => `<h2>${s}</h2>`;
  return `<!doctype html><html lang="${t.lang}" dir="${t.dir}"><head><meta charset="utf-8"><title>${t.title}</title>
<style>
@page { size: Letter; margin: 14mm 13mm; }
body { font-family: ${t.font}; font-size: ${he ? '12pt' : '10.5pt'}; color: #111; line-height: 1.4; }
h1 { font-size: ${he ? '20pt' : '18pt'}; margin: 0 0 4px; } h2 { font-size: ${he ? '15pt' : '13.5pt'}; margin: 16px 0 6px; border-bottom: 1.5px solid #1e3a8a; padding-bottom: 2px; color: #1e3a8a; page-break-after: avoid; }
h3 { font-size: 11.5pt; margin: 10px 0 4px; } .sub { color: #444; margin-bottom: 10px; }
table { border-collapse: collapse; width: 100%; margin: 6px 0 10px; font-size: ${he ? '10.5pt' : '9.3pt'}; page-break-inside: auto; } tr { page-break-inside: avoid; }
th, td { border: 1px solid #bbb; padding: 3px 5px; text-align: start; vertical-align: top; } th { background: #eef2ff; }
table.c td:not(:first-child), table.c th:not(:first-child) { text-align: center; }
small { color: #555; direction: ltr; unicode-bidi: isolate; } .pb { page-break-before: always; }
.note { background: #f8fafc; border-inline-start: 3px solid #94a3b8; padding: 6px 9px; margin: 8px 0; } ul, ol { margin: 4px 0 8px; padding-inline-start: 20px; } li { margin: 3px 0; }
.r { color: #047857; font-weight: 600; } .s { color: #92400e; font-weight: 600; } .ok { color: #047857; font-weight: 700; } .no { color: #b91c1c; font-weight: 700; } .mid { color: #a16207; font-weight: 700; }
.maps { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; } .maps figure { margin: 0; page-break-inside: avoid; } .maps svg { width: 100%; height: auto; border: 1px solid #ccc; } figcaption { font-weight: 600; font-size: 10pt; margin-top: 2px; }
</style></head><body>
<h1>${t.title}</h1><div class="sub">${t.sub}</div>
${H(tr('1. The five views on overlapping squares', 'א. חמש השיטות בריבועים הנוגעים זה בזה'))}
<p>${t.readNote}</p>${optTable}
${H(tr('2. Rules shared by every view', 'ב. דינים השווים לכל השיטות'))}${rulesTable}
<p>${tr(`Data: Microsoft building footprints (ODbL), ${n(3925472)} buildings over New York City, Long Island, Westchester, Rockland, Fairfield County and northern and central New Jersey; Lakewood separately. Dwellings join within 70⅔ amot, 6 or more make a town, towns within 141⅓ amot join, techum 2000 amot beyond each square. Not applied: three villages (398:8), bow shapes (398:4), the Chazon Ish's squaring, the Rema's extra 70⅔ amot, slope measuring, an eruv as a wall.`, `נתונים: מפת הבניינים של מיקרוסופט (ODbL), ${n(3925472)} בניינים בעיר ניו יורק, לונג איילנד, ווסטצ'סטר, רוקלנד, פיירפילד וצפון ומרכז ניו ג'רזי; ולייקווד בפני עצמה. בתים מצטרפים בתוך ע׳ אמה ושיריים, ששה בתים ויותר עיר, עיירות שבתוך קמ״א אמה ושליש מצטרפות, והתחום אלפים אמה מכל ריבוע. לא חושבו: שלשה כפרים (שצח:ח), קשת (שצח:ד), ריבוע החזו"א, ע׳ אמה ושיריים של הרמ"א, מדידה במדרון, עירוב כמחיצה.`)}</p>
${H(tr('3. Great Neck\'s city under each view', 'ג. עירו של גרייט נעק לכל שיטה'))}${resTable}
<p>${tr(`Close-up map with dwellings only (OpenStreetMap types): view A ${n(R.opinions.elyashiv.members)} dwellings (Great Neck with Great Neck Plaza, Lake Success, Little Neck, Douglaston); view B ${n(R.opinions.majority.members)} dwellings on the close-up map.`, `במפה הקרובה, בתי דירה בלבד (לפי OpenStreetMap): לשיטה א' ${n(R.opinions.elyashiv.members)} בתים (גרייט נעק עם גרייט נעק פלאזה, לייק סקסס, ליטל נעק ודאגלסטון); לשיטה ב' ${n(R.opinions.majority.members)} בתים במפה הקרובה.`)}</p>
<div class="pb"></div>${H(tr('Maps: Great Neck\'s city under each view', 'מפות: עירו של גרייט נעק לכל שיטה'))}
<p>${tr('Blue: 0.01° squares holding buildings of Great Neck\'s city. Dashed: its squares (where 400 or fewer). Red dot: Great Neck. Brown star: the highest dwelling ground.', 'כחול: משבצות של מאית מעלה שיש בהן בתים מעירו של גרייט נעק. מקווקו: ריבועיה (כשאינם יותר מת׳). נקודה אדומה: גרייט נעק. כוכב חום: המקום הגבוה שבבתי העיר.')}</p>
<div class="maps">${KEYS.map((k) => `<figure>${map(k, he)}<figcaption>${t.name[k]}</figcaption></figure>`).join('')}</div>
<div class="pb"></div>${H(tr('4. Checked against the published rulings', 'ד. בדיקה מול הפסקים שנדפסו'))}${chTable}
<p>${tr('Each place is tested from its own town under that view, with 2000 amot beyond each of its squares.', 'כל מקום נבדק מעירו שלו לפי אותה שיטה, ואלפים אמה מכל אחד מריבועיה.')}</p>
${H(tr('5. Lakewood', 'ה. לייקווד'))}${lwTable}
<p>${tr(`Buildings in the yeshiva's town at 48 cm: ${KEYS.map((k) => `${t.short[k]} ${n(LW[k]['naeh-yeshiva'].buildings)}`).join('; ')}.`, `בניינים בעירה של הישיבה בשיעור מ"ח: ${KEYS.map((k) => `${t.short[k]} ${n(LW[k]['naeh-yeshiva'].buildings)}`).join('; ')}.`)}</p>
<div class="pb"></div>${H(tr('6. Netz hanirah under each view', 'ו. הנץ החמה הנראית לכל שיטה'))}
<p>${tr('From the highest dwelling ground in the city, eye 1.6 m above it (Luach Ahavat Shalom\'s practice: "the highest hill in the city"). Regional heights count every building; on the close-up map with dwellings only, A\'s highest is ' + R.times.elyashivWhole.ground.toFixed(0) + ' m and B\'s ' + R.times.majorityWhole.ground.toFixed(0) + ' m. Seconds are against (1). No 15-second safety margin.', 'מן המקום הגבוה שבבתי העיר, והעין מטר ושישים ס"מ מעל הקרקע (כמנהג לוח אהבת שלום: "העומד על ההר הגבוה שבעיר"). הגבהים במפה הרחבה מונים כל בניין; ובמפה הקרובה, בתי דירה בלבד, המקום הגבוה לשיטה א\' ' + R.times.elyashivWhole.ground.toFixed(0) + ' מ\' ולשיטה ב\' ' + R.times.majorityWhole.ground.toFixed(0) + ' מ\'. השניות לעומת (1). בלא תוספת ט"ו שניות לחומרא.')}</p>
${vTable}
<h3>${tr('Visible sunrise, 2027 (local clock time; in brackets, seconds against (1))', 'הנץ החמה הנראית, שנת 2027 (שעון מקומי; בסוגריים, שניות לעומת (1))')}</h3>${ev('rise')}
<h3>${tr('Visible sunset, 2027', 'שקיעה נראית, 2027')}</h3>${ev('set')}
${H(tr('7. Contradictions', 'ז. סתירות'))}<ol>${CON.map((x) => `<li>${x}</li>`).join('')}</ol>
${H(tr('8. Questions for the posek', 'ח. שאלות למורה ההוראה'))}<ol>${Q.map((x) => `<li>${x}</li>`).join('')}</ol>
<p style="color:#555;font-size:9pt;margin-top:14px">${tr('Data: Microsoft Global ML Building Footprints (ODbL); OpenStreetMap contributors (ODbL); USGS 3DEP; Zemaneh Yosef\'s horizon server (Maor Naim); ERA5 via Open-Meteo (CC BY 4.0). Algorithm after Techum.app (Shimon Lyons, MIT). Computed with the soferbooks zmanim engine (GPL-3.0). A calculation for review, not a ruling.', 'נתונים: מפת הבניינים של מיקרוסופט (ODbL); OpenStreetMap (ODbL); USGS 3DEP; שרת האופק של זמני יוסף (מאור נעים); ERA5 דרך Open-Meteo (CC BY 4.0). השיטה ע"פ Techum.app (שמעון ליונס, MIT). חושב במנוע הזמנים של soferbooks (GPL-3.0). חשבון להעמיד לפני מורה הוראה, ואינו פסק.')}</p>
</body></html>`;
}
for (const L of ['en', 'he']) { writeFileSync(DIR + T[L].html, build(L)); console.log('written', T[L].html); }

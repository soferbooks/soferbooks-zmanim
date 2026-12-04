// Text shared by the reports (from build-all.mjs): the five views, the shared rules, the published rulings.
export const T = {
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
export function sharedText(tr, c, r) {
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
  const CH = [['brooklynQueens', tr('Brooklyn and Queens one city', 'ברוקלין וקווינס עיר אחת'), tr('Halachipedia, from Zecher Tzvi', 'הלכהפדיה, בשם זכר צבי')],
    ['bronxWhitePlains', tr('Bronx, Yonkers and White Plains one city', 'ברונקס, יונקרס ווייט פליינס עיר אחת'), tr('Halachipedia\'s Bronx map', 'מפת הברונקס בהלכהפדיה')],
    ['monseyManhattan', tr('From Monsey, Manhattan is beyond the techum', 'ממאנסי, מנהטן חוץ לתחום'), tr('Otzros Halacha v. 6 p. 427', 'אוצרות הלכה ח"ו עמ\' תכז')],
    ['manhattanBrooklyn', tr('Manhattan and Brooklyn one city', 'מנהטן וברוקלין עיר אחת'), tr('Satmar Rebbe, R. Yechezkel Roth (via Halachipedia)', 'האדמו"ר מסאטמאר, הגר"י ראטה (ע"פ הלכהפדיה)')],
    ['williamsburgLES', tr('Do not cross the Williamsburg Bridge', 'אין לעבור גשר וויליאמסבורג'), tr('Rav Yaakov Kamenetsky (Gvul Binyamin)', 'הגר"י קמנצקי (גבול בנימין)')],
    ['riverdaleToWH', tr('Riverdale to Washington Heights permitted', 'מריברדייל לוושינגטון הייטס מותר'), tr('Rav Hershel Schachter (YU shiur)', 'הגר"צ שכטר (שיעור בישיבה)')],
    ['whToRiverdale', tr('Washington Heights to Riverdale forbidden', 'מוושינגטון הייטס לריברדייל אסור'), tr('Rav Hershel Schachter', 'הגר"צ שכטר')],
    ['statenIsland', tr('Staten Island beyond Brooklyn\'s techum', 'סטטן איילנד חוץ לתחום ברוקלין'), tr('Halachipedia\'s Brooklyn map', 'מפת ברוקלין בהלכהפדיה')],
    ['southLakewood', tr('South Lakewood one city with Lakewood', 'דרום לייקווד עיר אחת עם לייקווד'), tr('Rav Shlomo Miller (Gvul HaYam)', 'הגר"ש מילר (גבול הים)')]];
  return { OPT, rules, CH };
}

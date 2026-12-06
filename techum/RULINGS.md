# Published techum / ibur ha'ir rulings for specific places (research, 2026-12-04)

Purpose: find modern rabbinic rulings that pin down a city's techum boundary (or which areas join or stay apart) closely enough to check our OSM-footprint calculator (SA OC 398) against them.

Method: web search and page fetches only. Many Hebrew Torah sites (yeshiva.org.il, hamichlol, bhol) block automated fetching with HTTP 403. Where I could only see a search-engine summary, I say so. Nothing below is invented. Anything marked UNVERIFIED was seen only second-hand.

**Bottom line:** I found **no community-issued techum map or street list** from an eruv committee or rav, in either the US or Israel. The comparable material is:
1. Halachipedia's NYC maps, downloadable as KML. They are built from published sefarim, not issued by a rav.
2. A few published distances and separations: Ramot in Jerusalem, Tel Aviv, Har Shmuel to Ramot, and Bnei Brak to Petach Tikva.
3. Lists of points inside or outside the techum: Monsey, NYC, Chicago.
4. Landmark descriptions: Jerusalem per *Machaneh Yisrael*, and Lakewood.

---

## Ranking (best comparable first)

| # | Place | Kind of data | Geometry? |
|---|---|---|---|
| 1 | Bronx / Brooklyn+Queens / Manhattan (Halachipedia) | Outline of the contiguous city (no gap over 141⅓ amot) plus both squaring methods | **Yes, KML** (Google My Maps) |
| 2 | Jerusalem: Ramot to Ramat Shlomo gap (Purim connection) | Gap bridged by 7 trailers spaced ≤35 m (R. Yitzchak Yosef, 2021). Rav Elyashiv: the gap is over 141⅓ amot | Named gap location; no map |
| 3 | Jerusalem: whole-city outline (*Machaneh Yisrael* pp. 73–91, via Halachipedia) | Landmark border list (N/W/S) | Rough Halachipedia image only ("do not rely") |
| 4 | Tel Aviv (Rav Elyashiv via *Kiryat Ariel*; R. Eliezer Melamed) | Named dividing features: Ayalon, Namir north of the Yarkon, and the Yarkon | Linear features, easy to place on OSM |
| 5 | NYC point tests (Rav Hershel Schachter, Otzros Halacha, Poalim L'Torah) | Riverdale ↔ Washington Heights, Williamsburg Bridge, Staten Island | Points / directional |
| 6 | Monsey / New Square (Otzros Halacha v.6 p.427) | Point tests: hospitals inside; Manhattan and Westchester outside | Points |
| 7 | Chicago (*Mi-Darkei HaTechum*, R. Mordechai Melamchik) | Skokie and West Rogers Park in one techum | Pair test |
| 8 | Israel: Har Shmuel↔Ramot; Bnei Brak↔Petach Tikva; Bnei Brak + Bar-Ilan + Givat Shmuel | "More than 2000 amot" or "joined" statements | Pair tests |
| 9 | Lakewood | North and South Lakewood split by Lake Carasaljo and parks (disputed); three seforim | None online |
| 10 | Beit Shemesh | Only the eruv map is pointed to | Eruv PDF (not a techum map) |

---

## 1. New York City: Bronx, Brooklyn/Queens, Manhattan (Halachipedia "Techum")

- **Source:** https://halachipedia.com/index.php?title=Techum, section "Techum of Specific Cities". Raw wikitext: `...&action=raw`.
- **Who:** A Halachipedia editor drew the maps. The rulings come from these sources:
  - R. Yitzchak Shpitzer and R. Yechezkel Shraga Weiss, *Poalim L'Torah* v.17 pp. 113–131
  - *Kovetz Chaburos Halacha* v.3 pp. 32–36
  - Rav Hershel Schachter, YU Eruvin shiur 118, minutes 50–56: https://www.yutorah.org/lectures/lecture.cfm/728838/rabbi-hershel-schachter/eruvin-shiur-118/
  - *Gvul Binyamin* pp. 298, 302
  - Zecher Tzvi, *Techum Shabbat U'Medidato* pp. 11, 34
  - Minchas Yitzchak 7:24; Igros Moshe OC 4:88
  - *Otzros Halacha* v.6 p.427

  The page warns: "The above maps should not be used for halachic purposes without consulting one's local Orthodox rabbi."
- **What it says:**
  - **Bronx:**
    - Most of the Bronx, Yonkers, New Rochelle, Scarsdale and White Plains is one continuous settlement with no break over 141.3 amot.
    - The map shows where highways break up the settlement: Bronx River Parkway, I-95 and I-287. Parks and rivers also break it.
    - The settlement does not reach Connecticut.
    - Squaring is shown two ways: along the straight eastern side (possible Chazon Ish 110:23 method), or by the cardinal directions (Rav Schachter).
  - **Riverdale → Washington Heights is permitted** if the Bronx is squared by the cardinal directions. Its 2000 amot then reach Washington Heights. **Washington Heights → Riverdale is forbidden**, because Manhattan's square does not reach most of Riverdale (Rav Schachter).
  - **Brooklyn + Queens = one city** by continuous settlement. *Kovetz Chaburos Halacha* v.3 p.36 "documents how to cross Prospect Parkway, Ocean Blvd, etc."
    - It is squared by the cardinal directions, since the shape has no straight side.
    - The open question is the L-shape near Red Hook, with a stretch over 4000 amot. Method 1 squares the whole city and reaches Union City NJ and lower Manhattan. Method 2 (Zecher Tzvi) starts the squaring only from about the Queens Midtown Tunnel.
    - Staten Island is beyond Brooklyn's techum.
  - **Manhattan:**
    - Chazon Ish method: a rectangle along the straight west side. It takes in a small part of Brooklyn and maybe a sliver of Jersey City.
    - Cardinal method: reaches into Brooklyn and Fort Lee.
    - Whether one may cross the Williamsburg Bridge or the George Washington Bridge depends on the method. It also depends on the overlap-joins rule (Chazon Ish yes, Rav Elyashiv and Rav Dovid Feinstein no), on guard booths (Minchas Yitzchak 7:24 yes, Shevet HaLevi 4:40 no), and on tunnels.
    - The Satmar Rebbe, R. Yechezkel Roth and *Otzros Halacha* hold Manhattan and Brooklyn are one city. *Gvul Binyamin* quotes Rav Yaakov Kamenetsky forbidding crossing the Williamsburg Bridge.
- **Settings implied:**
  - 141⅓ amot merges areas.
  - Highways, parks and rivers separate (the editor's choice for the Bronx). Rav Heinemann and *Techum Shabbat U'Medidato* p.34 hold highways do NOT separate. *Mi-Darkei HaTechum* p.10 holds they do.
  - Both squaring methods are shown, plus the L/keshes 4000-amah rule.
  - Distances were measured on Google Maps, which *Kovetz Chaburos Halacha* v.3 p.32 calls acceptable.
- **Geometry: downloadable KML.** Download works with `https://www.google.com/maps/d/kml?mid=<id>&forcekml=1`. I tested it on 2026-12-04 and all three files downloaded.
  - Bronx `1uOaGMZ15akbgsoFYcisTlIciia1QzSY`: a 170-vertex polygon of the continuous city ("Ikar Ha'ir") plus the "Chazon Ish" and "Ruchot Haolam" squares.
  - Brooklyn `1wfOMpI1VOBTg5gAd9Qr8DIskFN5ENtc`: a 35-vertex city outline, the cardinal rectangle, and a 14-vertex "Zecher Tzvi" polygon.
  - Manhattan `1C_35EvqooOX1dJDROrMgWiz__xSp1J8`: two squares (Chazon Ish, Ruchot Haolam).

  **This is the single best calibration target found.** Compare our continuous-city outline (141⅓ merge, highways counted as gaps) with the Bronx and Brooklyn outlines, and our two squarings with theirs.

## 2. Jerusalem: Ramot vs. Ramat Shlomo (Purim connection; same 70⅔ / 141⅓ geometry)

This is the Purim "connected to the walled city" question, not techum. Under the Maharam Alashkar view that Peninei Halacha cites, it uses the same distances as ibur ha'ir: 70⅔ amot from a single house, 141⅓ between two areas.

- **R. Yitzchak Yosef (Rishon LeZion), February 2021:**
  - Residents set up **seven trailers between Ramot and Ramat Shlomo**, "each trailer was placed within 35 meters of each other." This made "a continuous row of homes connecting Ramot to the neighborhood of Ramat Shlomo."
  - Source: YWN, 25 Feb 2021, https://www.theyeshivaworld.com/news/israel-news/1952140/ahead-of-purim-meshulash-ramot-is-connected-to-yerushalayim.html
  - **R. Shlomo Amar** rejected temporary trailers and keeps doubt, so Ramot reads on both days (per YWN 398191).
- **Rav Elyashiv** first ruled the 14th (Minchas Yitzchak 8:62), then changed to the 15th once Ramot expanded, "even with an undeveloped area of over 141 amot between Ramot and the city."
  - **R. Shlomo Zalman Auerbach:** the 15th, because the eruv connects the neighbourhoods (Halichos Shlomo 20:8–9).
  - **Chazon Ish 153:2–3:** Givat Shaul reads on the 15th despite hundreds of metres of empty land, because its residents depended on the city.
  - Source: Peninei Halacha, Zemanim 17:2, https://ph.yhb.org.il/en/?p=8807
- **Comparable:**
  - Without the trailers, our calculator should leave Ramot as a separate cluster from Ramat Shlomo and the rest of Jerusalem. The gap should be over 141⅓ amot (about 68 m), and no house-to-house chain at ≤70⅔ amot should exist.
  - A 35 m spacing as "within 70⅔ amot" implies an amah of about 0.495 m or more, or a rounded figure.
  - Peninei gives 141⅓ amot = 67.8 m and 70⅔ amot = 32.2 m. That is an amah of about 0.456 m (their footnote: "70 amot and four tefachim, about 32.224 m").
- **Geometry:** none published. The gap location (between Ramot and Ramat Shlomo) is named.

## 3. Jerusalem: whole-city ibur (*Machaneh Yisrael*, R. Dimitrovsky, pp. 73–91)

- Seen only through Halachipedia's summary; the sefer itself was not seen. UNVERIFIED in the original.
- **Borders:**
  - North: "Ramat Shlomo is the northmost border and Ramot is excluded."
  - West: "roughly a border from Gavat Shaul to Har Nof to Hadasah Ein Karem."
  - South: "a border from Ganim to Gila."
  - "Generally, there is no very large squaring off of the city in his opinion because there are several sections which are in the shape of a bow or an L that are filled in. Once that section is already filled in, another larger square is not drawn around it."
- He also raises squaring by the Rabbanut eruv map, but is hesitant because Ramot may not join.
- **Settings implied:**
  - 141⅓ amot merge.
  - Keshes/L fill-in, with no second squaring around the filled-in shape. This matches R. Shlomo Miller's "no newer bigger box" (see Lakewood).
  - Joining by eruv is not accepted, or at least not relied on.
- **Geometry:** Halachipedia has a rough image ("Ikar Ha'ir of Yerushalayim.png"). It says: "Do not rely on this map at all … drawn imprecisely".
- **Related:** dinonline (2020) says contemporary poskim disagree about the status of the **northern parts of Ramot**, and that southern construction is changing it: https://dinonline.org/2020/12/04/how-far-may-one-walk-on-shabbos/

## 4. Tel Aviv

- **Rav Elyashiv**, cited by R. Ephraim Ariel Buchwald in *Kiryat Ariel*: "the Ayalon Highway, Namir Highway (north of the Yarkon River), and the Yarkon itself" divide Tel Aviv into **five cities**.
- **R. Eliezer Melamed** (Peninei Halacha, Shabbat 30:10, note 10) disagrees. The Tel Aviv eruv encloses all the parts and joins them into one city; walled-city logic applies, and an eruv still counts if most of it stands (R. Shmuel Auerbach, *Orchos Shabbos* ch. 28 n. 163). Overlapping rectangles and shared public use also join the parts. His primary view is lenient, but he advises being strict when there is no great need.
- **General rule stated there:** a highway, park or garden more than **64 m** wide that runs the full length of a city divides it in two. Sources: SA 398:7; Rema.
- https://ph.yhb.org.il/en/01-30-10/
- **Comparable:** these are well-defined linear features. Our "strict" profile (gaps over 141⅓ separate, eruv ignored) should split Tel Aviv along them. A "Melamed" profile (eruv as wall) should merge them.

## 5–6. NYC / Monsey point tests (*Otzros Halacha* v.6 p.427, via Halachipedia)

- Starting Shabbos in Monsey, **Manhattan and Westchester are beyond the techum**.
- **Good Samaritan Hospital (Suffern) is within the techum of Monsey.**
- "Mount Cisco [Kisco] Hospital is within techum of New Square."
  - This is as reported. Geographically it is surprising, since Mount Kisco is across the Hudson, so treat it as UNVERIFIED and possibly a transcription error.
- Staten Island is beyond Brooklyn's techum.
- **Note:** the Monsey eruv now reaches Good Samaritan Hospital (Rockland Daily). An eruv is not a techum. It matters only under the "eruv = wall" view.

## 7. Chicago

- "Skokie and West Rogers Park are within the same techum according to many rabbonim." Two reasons are given:
  1. A highway may not divide a city.
  2. The two halves' squares overlap, which joins them under the Chazon Ish's suggestion.
- Source: *Mi-Darkei HaTechum*, R. Mordechai Melamchik (via Halachipedia). The sefer was not found online.
- *Mi-Darkei HaTechum* p.10 itself reports a Chicago rabbis' debate. **Rav Moshe Heinemann** holds a highway "certainly" does not divide. The sefer concludes that it does.
- **Comparable:** a pair test. Do our clusters join across the highway, or join through overlapping squares?

## 8. Israel pair statements

- **Har Shmuel ↔ Ramot:**
  - "more than two thousand amot." An eruv placed from Ramot toward Har Shmuel covers all of Har Shmuel. One from Har Shmuel toward Ramot covers only part of Ramot.
  - R. Israel Cohen, Beit Horaah of R. Amram Fried, 28 June 2026: https://sheilot.com/en/answers/shabbos/leaving-shabbos-boundary/view/22074/
- **Bnei Brak ↔ Petach Tikva (Beilinson):**
  - More than 2000 amot apart, so an eruv techumin is needed, placed 2000 amot from "the end of Bnei Brak's city limits." The answer refers to the eruv organization "Eravtem," which I could not find.
  - Beit Horaah of R. Amram Fried, undated: https://sheilot.com/en/answers/shabbos/rabbinical-prohibitions-on-shabbos/leaving-shabbos-boundary/view/9662/
- **Bnei Brak / Bar-Ilan / Givat Shmuel / Ramat Gan** (https://www.yeshiva.org.il/ask/13053). The page returns 403; I saw only search summaries, and the rav's name is UNVERIFIED. The answer says:
  - A city surrounded by an eruv is one city, measured from the eruv's edge.
  - Bnei Brak and Bar-Ilan are connected by the eruv, and Givat Shmuel's eruv apparently overlaps Bnei Brak.
  - A wide road over 70 amot does not interrupt.
  - Only a residential dwelling counts as a "house" for the 70⅔ rule, not a garden or a bridge.
- **Beit Shemesh:** a 2006 Kipa answer (rav "Shlomo", makshivim.org.il) measures from 70 amot past the outermost dwelling, squared. For the city's extent it refers only to the Beit Shemesh rabbinate's eruv map (BSMAP12.pdf).
  - https://www.kipa.co.il/שאל-את-הרב/מה-אומר-תחום-שבת-למעשה/

## 9. Lakewood

- **Sources:** R. Yair Hoffman, "Lakewood's Techum Shabbos Wars," YWN: https://www.theyeshivaworld.com/news/headlines-breaking-stories/476502/lakewoods-techum-shabbos-wars.html
- **Dispute:** are North Lakewood (the yeshiva) and South Lakewood one city? They are separated by Lake Carasaljo and its parks. Boxing out North Lakewood takes in parts of South Lakewood. Boxing out South Lakewood may not reach much of North Lakewood.
- **Positions on whether a box (ribua) joins another city:**
  - Joins: Minchas Yitzchak 8:33, Rav Yaakov Kamenetsky, Rav Wosner, Rav Shmuel Kamenetsky, and Rav Shlomo Miller (who adds that no newer, bigger box may be drawn). Rav Chaim Kanievsky and Rav Dovid Feinstein read the Chazon Ish this way. (Halachipedia, citing *Mi-Darkei HaTechum* p.18, instead lists Rav Dovid Feinstein as not joining.)
  - Does not join: Rav Elyashiv (cited in *Machaneh Yisrael* pp. 19–22 and *Kiryat Ariel*), Rav Nissim Karelitz, and Rav Belsky ("should not rely").
  - Chazon Ish 110:16 left it open. See section 11 for the fuller picture.
  - Keshes (bow) and three-village (Eruvin 57b) questions are raised but not settled.
- **Seforim:**
  - R. Chaim Tzvi Gorelick (republished 5774)
  - R. Yoseph Chananya Jacobovits (5772)
  - *Gvul HaYam*, R. Yitzchok Menachem Weiss (5775), pp. 25–28 summarize the positions
  - These may contain maps. **None was found online.**
- **Amah sizes given:** Rav Moshe 21.25 in, so 2000 amot is about ½ to ⅔ mile. Chazon Ish about 10% more; R. Chaim Na'eh about 10% less.

## 10. Catskills

- R. Yair Hoffman (YWN, 14 July 2017, https://www.theyeshivaworld.com/?p=1317635): "No Seforim, to this author's knowledge, have been written about the Catskills."
- A 2014 JDN photo set, "checking the techum Shabbos in the Catskills," has no captions, names or boundary.
- Halachically Speaking (Vol. 12 Issue 11, Kof-K) says "maps are available" and "A fenced-in bungalow colony would be like a city," citing *A Guide to Techum Shabbos* p.19. Neither the maps nor that book could be located.

## 11. Added after Gemini Deep Research (checked 4 Dec 2026)

Gemini's report (shared 4 Dec 2026) mostly relied on Halachipedia, Peninei Halacha's *Harchavot* and R. Yair Hoffman.
Each item below says what I checked it against.

**Read in the original:**

- **Shoneh Halachos (Rav Chaim Kanievsky), vol. 2, hilchos techumin 398:18–21, pp. 383–384** (HebrewBooks 49174):
  - 398:18: houses inside the place that is squared count as the city even if they are more than 70 amot from it
    (Chazon Ish O.C. 80, s.v. 55a).
  - 398:19: a group of houses on one side, more than 141⅓ amot from the city but inside its square. Chazon Ish 80 counts
    it with the city because it is swallowed in the square. Chazon Ish 110:16 also concludes "נחשב הכל כעיר אחת כיון
    שהיוצא השמאלי מובלע תוך המקום שמרבעין", but adds that this is not so clear: "הדבר צריך הכרע".
  - So in Shoneh Halachos the Chazon Ish's doubt is about **houses that fall inside the city's own square** (view B,
    "one box"). It is not stated there as two towns whose squares only overlap.
  - 398:21 (p. 384) is the bow shape: the arms join if the diagonal is under 4000 amot, or neither corner is more than
    2000 amot from the gap; beyond 4000 amot they do not join (Chazon Ish 110:16).
- **Peninei Halacha, Harchavot 30:8** (https://ph.yhb.org.il/plus/01-30-08/):
  - 30:8c asks whether the next house must be within 70⅔ amot of a house, or only within 70⅔ amot of the square
    drawn around the city so far (פגום לפגום; Yerushalmi Eruvin 5:1 with Korban HaEdah; Rema 398:5). This is another way
    to grow a city, house by house from the square, which our five views do not model.
  - It reads Chazon Ish 110:16 as "ריבוע עיר הפוגש בריבוע של עיר אחרת מחבר את הערים", and says that this is Rashi's view
    on 55a. Chazon Ish 80 says the square does not join towns, but its heading reads "הערות שלא בעיון בספרי המפרשים
    והפוסקים". Minchas Yitzchak 8:33 rules the same way. Tikkun Eruvin (5, n. 119) cites Yeshuas David O.C. 45 that this is
    the Meiri's view.
  - Against it: the Shulchan Aruch's wording (398:6), house next to house, and Rav Elyashiv (*Kiryat Ariel*).
  - **The smallest town:** three courtyards of two houses each (SA 398:10); six houses with a courtyard each (Chazon
    Ish 110:19); 50 residents where there are no courtyards (Tikkun Eruvin 5:43); 100 residents (Maharsham, Daas Torah
    398:1).
- **Mechzeh Eliyahu (R. Pesach Eliyahu Falk) 1:74** (HebrewBooks 21547, p. 250) is a long piece, "קונטרס בענין
  מרבעין את העיר", on whether Gateshead and Newcastle are one city, in nine teshuvos. I saw only the opening page.
  Halachipedia says he is lenient. **Not read to the end.**

**Confirmed on Halachipedia's Techum page (a secondary source; the sefarim themselves not seen):**

- *Gvul Rishonim* p. 78: Rav Shmuel Kamenetsky, Rav Yaakov Blau, Rav Yaakov Kamenetsky and Rav Moshe Feinstein join
  towns by their squares. The author heard from reliable people that Rav Elyashiv was lenient when there was need, and
  that Rav Dovid Feinstein was lenient, while others quote both as strict. (Gemini put these oral reports in
  *Mi-Darkei HaTechum*; Halachipedia has them in *Gvul Rishonim*.)
- *Machaneh Yisrael* (R. Dimitrovsky) pp. 19–22: **whoever is lenient has what to rely on**, from the Rambam and the
  Meiri. He cites Rav Elyashiv as strict. (We had cited this as "Machaneh Yisrael 3:6"; Halachipedia gives pp. 19–22.)
- Dirshu Mishnah Berurah 398:21: Rav Dovid Landau is strict, because the Chazon Ish left it open. Rav Wosner (*Kitzur
  Hilchos Medidas Techumin*) is lenient. Rav Elyashiv is strict.
- Zecher Tzvi, *Techum Shabbat U'Medidato* p. 21: lenient on the strength of the Chazon Ish.
- *Gvul Binyamin* is p. 298, not p. 302. It quotes Rav Yeshayahu Shimonovitz, in the name of his father and of Rav
  Yaakov Kamenetsky, that crossing the Williamsburg Bridge is forbidden. It explains the custom of crossing by the
  squares, not by joining: Brooklyn's square takes in most of Manhattan, and Manhattan's takes in Williamsburg.
- Manhattan and Brooklyn are one city: the Satmar Rebbe (cited in **Minchas Yitzchak 7:24**), Rav Yechezkel Roth (*Emek
  HaHalacha* 3:25), *Otzros Halacha* v.6 p.427; see Mishneh Halachos 8:178.

**Not checked (Gemini's word only):**

- **What counts as a home** (Asif, Aug. 2024, file 9.-99-166.pdf):
  - Factories, offices and shops do not count unless they have a permanent dining room.
  - Schools that serve regular meals, and dormitories, do count.
  - By that measure Bnei Brak, Givat Shmuel and Kiryat Ono join, through the Bnei Akiva dormitories and Bar-Ilan's wall.
  - It uses the Chazon Ish's amah (57.6 cm).
  - A Daat.ac.il essay is said to exclude a workplace with no eating or sleeping.
  - The site sent the PDF as a download, so it was not opened.
- Rav Asher Weiss (*Ohalei HaAmud*, Dirshu sheet 155): on whether an unfinished house counts.
- Netz hanirah and the techum: a blog (R. Yoel Amital) and a forum thread only. Nothing found from Luach Ahavat Shalom,
  Rav Yaakov Hillel or Chai Tables.

**What it means for the engine:**

- The views are unchanged.
- Two open questions now have sources:
  1. **Which buildings count.** The Asif article, if confirmed, would leave out shops, offices and factories.
  2. **Growing a city from its square** (פגום לפגום, Peninei Harchavot 30:8c). This is not modelled yet.

## 12. Israeli cities: practical borders (Gemini follow-up, checked 6 Dec 2026)

A second Gemini conversation (shared 6 Dec 2026) repeats the report in section 11, then answers a follow-up on the
practical techum borders of Israeli cities. Below is what I checked.

**Read at the source:**

- **Bnei Brak, walking out of the city** (eruv.org.il, city page, compiled with the techum committee "ערבתם",
  https://eruv.org.il/cities/בני-ברק/). It applies only to walking from Bnei Brak, not to walking into it:
  - No eruv techumin needed: Givatayim, Ramat Gan, Ramat Efal, Tel HaShomer hospital.
  - With an eruv techumin: Tel Aviv, Holon, Bat Yam, Kiryat Ono, Ganei Tikva, Yehud, Savyon, Petach Tikva. The page
    adds "תתכן אפשרות הליכה ללא עירוב תחומין בחלק מן המקרים".
  - **A calibration target:** under view A, Bnei Brak's city should reach Givatayim, Ramat Gan and Ramat Efal (or their
    techum should take them in), but not Tel Aviv west of the Ayalon or Petach Tikva. The full table of cities is
    below.
- **Tel Aviv split by the Ayalon; squares that meet do not join** (Dirshu, Me'oros HaDaf HaYomi,
  https://www.dirshu.co.il/520887/):
  - The Kozhnitzer Rebbe asked Rav Elyashiv about walking between Bnei Brak and Tel Aviv.
  - Taking the Ayalon as splitting Tel Aviv into two cities, the two parts' squares meet. Rav Elyashiv ruled "יש להניח
    עירובי תחומין עבור המעוניינים ללכת בין שני חלקי העיר".
  - Further discussion: Beis Aharon V'Yisrael 101 (5762) and 118 (5765), the second a teshuva of R. A. Bookwald. Not seen.
  - This is a first-hand report of Rav Elyashiv applying view A to a real city.
  - **Kiryat Ariel p. 117**, cited there: industrial zones at a city's edge do not join the city, so the built shape
    and the halachic shape often differ, and maps alone are not enough. This bears on our counting every building.
- **Gush Dan, and the eruv as a wall** (din.org.il, 4 Dec 2020, https://din.org.il/2020/12/04/תחום-שבת-9/):
  - Poskim dispute whether the Ayalon splits Gush Dan in two. One may walk in eastern Tel Aviv and all of Bnei Brak,
    Ramat Gan and Givatayim; crossing the Ayalon allows only 2000 amot more.
  - Jerusalem: poskim dispute whether outlying neighbourhoods like Ramot are part of the city; building in southern
    Ramot is changing it.
  - An eruv as a wall: the Chazon Ish (O.C. 110:20) holds that only a protective city wall joins the city, not an eruv
    or a light fence. Rav Shlomo Zalman Auerbach (Minchas Shlomo 2:59) holds that an eruv of tzuras hapesach does
    join it, even across a gap of 141 amot.
  - Shevet HaLevi 4:40 disagrees with Minchas Yitzchak 7:24 on the guard booth on the Williamsburg Bridge, but leaves the
    decision to the city's rabbis.
  - Gaps of more than 141 amot (it gives 67–81 m): roads, parks, waste land, a river. It says to ask a local rav.
- **Elad to Petach Tikva** (Shoresh, R. Yaniv Chanya, 2007, https://www.shoresh.org.il/spages/shut/shut2867.htm):
  forbidden, with "כמה וכמה תחומי שבת" between them. He measures the techum from about 30 m beyond the last house.

**Read at the source on 6 Dec 2026 (these were Gemini's word only before):**

- **Petach HaEruv** (Moked HaEruv HaShechunati, Bnei Brak, summer 5777; anonymous; it says "אין ללמוד הלכה למעשה
  מחוברת זו"):
  - p. 143: the 70 amot are measured from the house (34 m by Rav Chaim Na'eh, 40.6 m by the Chazon Ish). Wide roads with
    grass strips (64–81 m) commonly split a city. The Ayalon is about 90 m at its narrowest, so Rav Elyashiv (in Dror
    Yikra) held Tel Aviv is two cities. Jerusalem is split into several cities: Ramot, Ramat Shlomo, and even Givat
    Shaul and Bayit Vegan from the centre, Geula and Ezras Torah. It refers to the booklets "דרך התחומין" 1–3.
  - p. 89: people wrongly walk from Bnei Brak to Petach Tikva, from Ramot to the city, and from Givat Shaul to Geula.
    Guard booths built only to extend the techum do not count (Sha'arei Teshuva 398:6).
  - p. 111: Kiryat Ariel (in Dror Yikra) suggests placing an eruv in the neighbouring city, so that whole city counts as
    4 amot.
  - pp. 141, 144: Bar Yochai is almost all within Meron's techum; Meron is about 1.5 km long. Ohr HaGanuz is more than
    2000 amot away; squared by the local eruv's shape part of it falls in the corner, by the directions of the world
    only a little.
- **Asif 9, pp. 99–166** (R. Avraham Yeshaya Shapira, "חיבורי ערים ומקומות לתחומי‑שבת בזמנינו לדעת החזו"א"):
  - The Chazon Ish measured Tel Aviv's techum with a 57.6 cm amah (70⅔ amot = 40.6 m, 141⅓ = 81.2 m).
  - Factories, offices and shops are not dwellings unless they have a permanent eating place. Most today have a dining
    room or a managers' eating room, and then the whole building counts. (This tempers Kiryat Ariel p. 117 above.)
- **Asif 111.pdf** is about Purim in Jerusalem's new neighbourhoods (Neve Yaakov and Pisgat Ze'ev joined by a run of
  houses, even non-Jewish ones; Ramot; Har Nof by industrial buildings; Ramat Shlomo), not techum. It uses the same
  70⅔ geometry, so it is a cross-check, not a ruling on techum.
- **eruv.org.il** (HaMachon HaOlami LeEruvin, with "ערבתם – הועד לענייני תחום שבת"). Its general pages:
  - Amah: "הדעה המקובלת היא שיטת ר' חיים נאה" (48 cm), stricter by the Chazon Ish (57.6 cm) where possible.
  - A town is a run of at least 3 houses within 70⅔ amot; a bigger gap makes two cities. "נחל הירקון בתל אביב מחלק את
    הצד הצפוני של תל אביב מצידה הדרומי". A neighbourhood cut off by more than 71 m (141⅓ amot) is its own city, even
    where it joins others by an eruv (Shulchan Aruch 398:6).
  - Squaring: poskim dispute whether the square follows the city's own borders or the directions of the world.
  - The techum is measured from the last house or from the end of the karpef (70⅔ amot); both views are given.
  - If the 2000 amot end in the middle of another town, one stops there, even if that town is walled or has an eruv
    (Shulchan Aruch 408:1, Mishnah Berurah 8).
- **eruv.org.il city lists** (walking FROM the first city; X = forbidden even with an eruv techumin, E = with an eruv
  techumin, F = free):

  | From | Free | With an eruv techumin | Forbidden |
  |---|---|---|---|
  | Bnei Brak | Givatayim, Ramat Gan, Ramat Efal, Tel HaShomer | Tel Aviv, Holon, Bat Yam, Kiryat Ono, Ganei Tikva, Yehud, Savyon, Petach Tikva | |
  | Givatayim | Ramat Gan, Bnei Brak | Tel Aviv, Holon, Bat Yam, Kiryat Ono, Ganei Tikva, Yehud, Savyon, Petach Tikva | |
  | Tel Aviv | from section A (site map): Holon, Bat Yam | Bnei Brak, Ramat Gan, Givatayim, Kiryat Ono, Ganei Tikva, Yehud, Savyon, Rishon LeZion, HaKfar HaYarok; Petach Tikva from the east side (only part of it from the west side); part of Holon and Bat Yam from sections B–D | |
  | Holon / Bat Yam | each other, Tel Aviv section A | Tel Aviv sections B–D, Bnei Brak, Ramat Gan, Givatayim, Kiryat Ono, Ganei Tikva, Yehud, Savyon, Petach Tikva, Rishon LeZion | |
  | Petach Tikva | Kfar Ma'as, Gat Rimon | Tel Aviv, Bnei Brak, Yehud, Kiryat Ono, Ganei Tikva, Nehalim, Ramat Gan, Givatayim, Holon, Bat Yam | Rishon LeZion |
  | Kiryat Ono, Yehud, Savyon, Ganei Tikva, Kfar Ma'as, Gat Rimon | one another | Petach Tikva, Bnei Brak, Ramat Gan, Givatayim, Or Yehuda, Nehalim, Tel Aviv, Holon, Bat Yam | |
  | Ramat Efal, Kfar Azar | Tel HaShomer | Petach Tikva, Bnei Brak, Ramat Gan, Givatayim, Nehalim, Tel Aviv, Holon, Bat Yam (Ramat Efal also Or Yehuda) | Ramat HaSharon, Rishon LeZion |
  | Tel HaShomer (Sheba) | Ramat Efal | Ramat Gan, Bnei Brak, Givatayim, Kiryat Ono, Ganei Tikva, Tel Aviv, Or Yehuda | Rishon LeZion |
  | Or Yehuda | | Tel HaShomer hospital, Kiryat Ono, Yehud, Ganei Tikva, Bnei Brak, Givatayim, Tel Aviv, Ramat Gan, Holon, Bat Yam | Kfar Chabad (a Q&A page repeats: not even with an eruv) |
  | Herzliya (centre), Ramat HaSharon | each other, HaKfar HaYarok | Hod HaSharon | |
  | Rishon LeZion | | central Tel Aviv, from Ramat Eliyahu, Neve Yam and Neve Hof | |
  | Ramla | RamLOD junction, Yashresh, most of Matzliach, part of Lod | Lod, Nir Tzvi, Assaf Harofeh, Ahisamakh, Tzrifin, Netzer Sereni | Kiryat Ekron, Kaplan hospital |
  | Small places | Adora: Ein Adora. Biankini: Kalia and Neve Midbar beaches | Tsor'a: Beit Shemesh, Yish'i. Shadmot Dvora: Kfar Tavor. Adora: Telem. Beit Meir: Shoresh. Biankini: Beit HaArava | Mevo Choron: Modi'in, Sha'alvim. Beit Meir: Shoeva. Biankini: Kibbutz Kalia |

  - The lists are not symmetric, as expected when the techum is measured from each city's own square: Bnei Brak walks
    free to Tel HaShomer, but Tel HaShomer needs an eruv for Bnei Brak. The site does not give its gaps or method
    ("מאחורי הקלעים נעשים חישובים רבים"), so these are results to test against, not a method.
  - The Tel Aviv section map (A–D) is referred to but was not found on the page.

**Still not checked:**

- din.org.il, 13 Oct 2020: Givat Ze'ev is beyond Ramot's techum. The page returned 403.
- Mevaseret Zion's religious council: the techum is measured from the outermost houses.
- The Asif article on Bnei Brak, Givat Shmuel and Kiryat Ono (see section 11).
- The booklets "דרך התחומין" 1–3, which Petach HaEruv relies on.

---

## Tools

### TchumShabbos.com
- **The "Reviewed city library" is EMPTY.** The page's JS calls `/api/registry`, which on 2026-12-04 returned `{"entries":[]}`. The UI shows "No published reviewed snapshots yet."
- **No cities and no reviewing rabbanim are listed anywhere.** The /about page names no operator and no reviewers.
- **Format when entries exist:** `/api/registry/<slug>`. Each entry holds `cityLabel`, `review.reviewerName`, `review.reviewedAt`, `revision`, and a replayable snapshot.
- **Exports:** PNG/PDF review sheets, and **KML, KMZ and GeoJSON** that "carry the active settings and audit record."
- **Settings offered:**
  - Amah: Na'eh 960 m / Feinstein 1080 m / Chazon Ish 1152 m per 2000 amot. The default profile is MB/Ashkenazi.
  - Rema +70⅔ karpef (MB 398:36).
  - 141⅓ applies only between validated residential yard perimeters.
  - Squaring: keep the orientation of a clearly rectangular city (SA/MB 398:1), otherwise cardinal (398:2–3).
  - City minimum: "3 courtyards × 2 houses" (six footprints are only a provisional fallback).
  - Buildings: dwellings count. Unknown use is included. Hotels, shuls and schools need a rav. Non-dwellings are excluded. Under 4×4 amot is excluded (SA HaRav 398:10).
- The older site **techumshabbos.com** (with an e), linked by Halachipedia, returned HTTP 522 (down).

### Techum.app (github.com/llimos/techumin, MIT)
- **Cites no validated examples and no rabbinic approval.**
- **Pipeline:** OSM buildings → clusters at 70⅔ amot with at least 6 buildings → merge at 141⅓ plus the triangle (three-village) rule → squaring with keshet/gam and an optional Rema 70⅔ → 2000 amot, with a terrain-gradient rule and havla'ah.
- **Options:**
  - Amah 48 / 54 / 57.6 cm
  - Third city absorbed or not
  - A middle city wider than the gap merges or not (Tur/Chazon Ish vs. Gra)
  - Chazon Ish straight-side squaring
- **States it ignores** karpef, water bodies, mechitzot and eruvin.

---

## Halachic settings implied by the rulings (for the calculator's profiles)

1. **Amah:** 48 cm (Na'eh), 53.975 cm (Igros Moshe), 57.6–58 cm (Chazon Ish). Peninei Halacha uses 70⅔ amot = 32.2 m and 141⅓ amot = 64–67.8 m. R. Yitzchak Yosef treated 35 m as within the house-to-house limit.
2. **What counts as a house:** a residential dwelling only (yeshiva.org.il 13053; Rav Schachter even questions whether modern houses make a "city" at all). A bridge with a guard booth counts per Minchas Yitzchak 7:24, but not per Shevet HaLevi 4:40. A tunnel with a dwelling counts per MB, but only the dwelling itself per Chazon Ish 110:28. Temporary trailers count for R. Yitzchak Yosef, but not for R. Amar.
3. **141⅓ merge:** universal.
4. **Highways:**
   - Separate if wider than 64 m / 141⅓ amot: *Mi-Darkei HaTechum*, Rav Elyashiv (Tel Aviv), Halachipedia's Bronx map.
   - Do not separate: Rav Heinemann, *Techum Shabbat U'Medidato* p.34, yeshiva.org.il 13053.
5. **Rivers** (corrected 4 Dec 2026, after reading the sources on Bar-Ilan): no source read says water is a wall. Water is a gap with no dwellings, judged by distance like any gap. **Meishiv Davar 4:58**: a city split by a river (Galata) is two cities for techum only where more than 141⅓ amot separate the parts; he brings Ardashir and Ktesifon on the two banks of the Tigris (Eruvin 57b), joined when no more than two karpefs apart, and a bridge joins them within that. **Minchas Yitzchak 8:33** (to London): towns whose techumim or squares overlap are one city; water is not mentioned. **MB 398:46**: a stream is part of the city only if a platform makes it usable by all; otherwise it is counted in the 2000 amot. Not checked: whether squares overlapping across wide water join (no source found either way). **Parks** separate unless an eruv is treated as a wall. The squared box may extend over water (Poalim L'Torah 17:118; Chasam Sofer 94; not read).
6. **Eruv as city wall:**
   - Joins: R. Melamed (Peninei), the yeshiva.org.il answer, and R. S. Z. Auerbach (for Purim).
   - Not relied on: Machaneh Yisrael, Rav Elyashiv (Tel Aviv).

   This needs its own profile switch.
7. **Overlapping boxes join cities:**
   - Join: Chazon Ish's suggestion, Minchas Yitzchak, Rav Wosner, Rav Shmuel Kamenetsky, Rav Shlomo Miller; also, per
     Halachipedia, Rav Moshe Feinstein, Rav Yaakov Kamenetsky and Rav Yaakov Blau (*Gvul Rishonim* p. 78), Mechzeh
     Eliyahu 1:74 and 77, Zecher Tzvi p. 21. *Machaneh Yisrael* pp. 19–22: the lenient have what to rely on.
   - Do not join: Rav Elyashiv, Rav Nissim Karelitz, Rav Belsky, Rav Dovid Feinstein per *Mi-Darkei HaTechum*, Rav Dovid
     Landau (Dirshu 398:21). (Rav Elyashiv and Rav Dovid Feinstein are also reported lenient: *Gvul Rishonim* p. 78.)
   - Peninei: overlapping squares join unless the corners are more than 4000 amot apart.
   - Rav Shlomo Miller: no second, bigger box.
8. **Squaring:** keep a straight side (Chazon Ish 110:23) or use cardinal directions (SA HaRav 398:3, Chayei Adam 68:14, Rav Schachter). L/keshes is filled in if the ends are under 4000 amot. Machaneh Yisrael: no new square around a filled-in shape.
9. **Three villages (Eruvin 57b):** raised, but no applied modern ruling found. Not in the Shulchan Aruch.
10. **Rema +70⅔ karpef:** MB 398:5 says not to protest those who follow the Tur's leniency.

## Not found (searched, nothing usable)
- **US/Canada:** Five Towns / Far Rockaway, Kew Gardens Hills, Great Neck, Passaic, Teaneck, Baltimore, Los Angeles, Cleveland, Detroit, Toronto, Montreal, Miami, Kiryas Joel. Only eruv maps or hospital-eruv news came up; none is a techum ruling.
- **Israel:** Modiin Illit / Kiryat Sefer, Beitar Illit, Elad, Bnei Brak as a whole city map.
- **IDF Military Rabbinate** techum rules for settlements: no public document found.
- **Not readable online:** the modern NYC/Chicago techum seforim cited above (*Gvul Binyamin*, *Mi-Darkei HaTechum*, *Techum Shabbat U'Medidato*, *Kovetz Chaburos Halacha* v.3, *Otzros Halacha* v.6, *Machaneh Yisrael*, *Kiryat Ariel*) and the Lakewood seforim. Their maps, if any, would be the next thing to obtain, for example from Otzar HaChochma or a seforim store.
- **Rabbi Bechhofer's *The Contemporary Eruv*:** nothing techum-specific found online.

# Eder Hotels · Team (`/eder`)

German for the staff of Eder Hotels GmbH: hotel facts, Maria Alm, six departments, Salzburg / Pinzgau dialect.
It is not a second app: modules `eder-m01…m12` (Turkish explanations) and `en-eder-m01…m12` (English) are normal
typed courses, so lessons, tests, review cards, pronunciation, Hata Defteri and smart practice work unchanged.

## Private link

- Link: `https://www.deutschda.org/eder#k=<key>`. The key is **not** in the repo (public repo); `src/lib/teamAccess.ts` holds its SHA-256.
- The key sits after `#`, so it never reaches server logs; it is removed from the address bar after it was checked.
- Opening the link: name + explanation language + department → guest mode, no account, no personal data sent anywhere.
- Staff guests may open the whole A1–B1 course and the review tools. Pages that spend AI quota (Sprechen, C1, exams) still need an account.
- **New link** (someone leaves, link leaked): pick a new random key, put `sha256(key)` into `TEAM_KEY_HASH`, deploy. Every device needs the new link; progress on the device stays.
- This is a door, not a vault: the lesson text ships in the app bundle. **Only put public hotel information here** — no prices, codes, guest data, internal rules.

## Content

- `src/content/team/{region,departments,team}.ts`, one authoring format → both languages (`build.ts`). Every sentence is `[Deutsch, Türkçe, English]`.
- Another explanation language (hr, hu, ro, uk …) = a new column + a builder language + a `Course.lang` value.
- Guests are addressed with du/ihr (hotel culture); hint about Sie in `eder-m02-l2`.

## Fact sources (read 2026-12-23)

| Fact | Source |
|---|---|
| FriDa 93 rooms (82 before the 2026 extension) | tageskarte.io, ahgz.de, tophotel.de (Feb 2026) |
| Company, address, hotel concepts | theedercollection.com |
| 1961, Opa Sepp + Franzi, Sepp + Tanja Schwaiger, about 160 hosts | theedercollection.com/gastgeber |
| Times, pools, depots, slide 80 m, dogs | hoteleder.com/faq, edersepp.com/en/faq, ederfrida.com/faq |
| 120 km slopes, 34 lifts, Königstour 35 km / 6 peaks, season to 4 April 2027 | skiamade.com |
| Hochkönig 2,941 m | austria.info |
| Maria Alm 802 m | salzburg.gv.at |
| Church tower 76 m | alpen-guide.de (not an official source) |
| Almer Wallfahrt, Saturday after 24 August | berchtesgaden.de |
| Pinzgau words Mötz, Iachtaug, agratt, Doggl; region differences | salzburg24.at (Sept 2026), salzburgerland.com |

To verify by the hotel: number of rooms at Hotel eder and Hotel SEPP (not published, therefore not taught), current times, assembly points.
To verify by a local speaker: all spellings and meanings in `eder-m11` / `eder-m12` that are not in the table (general Central Bavarian forms).

## Pictures

Generic scenes that already exist in the app plus an own SVG drawing of the village. No hotel photos or logos.

# Eder Hotels · Team (`/eder`)

German for the staff of Eder Hotels GmbH: hotel facts, Maria Alm, six departments, Salzburg / Pinzgau dialect.
It is not a second app: modules `eder-m00…m13` (Turkish explanations), `en-eder-…` (English) `es-eder-…` (Spanish) and `de-eder-…` (German) are normal
typed courses (plus `es-eder-…`, Spanish), so lessons, tests, review cards, pronunciation, Hata Defteri and smart practice work unchanged.

## Presentation page (`/eder`, `/eder?info=1`)

- `/eder` shows a noindex presentation to visitors without an active account or invitation. `/eder?info=1` shows it to existing users; `/eder?learn=1` opens the private access flow. Member dashboards, invitation hashes and protected subroutes keep their gates (`presentationRoute.ts`).
- Four languages with a switch in the header (`presentationCopy.ts`: `de` is the master, the others must have the same keys). Language: chosen app language, else phone language, else German (`presentationLang.ts`).
- Try-it block: one real sentence per department from `replies.ts`. Sound only on tap. Sample video: check-in lesson in the page language.
- Lesson and module names come from `src/content/team/outline.json`, so the full course is not downloaded. After a course change run `npx vitest run src/test/eder-presentation.test.ts -u`; the test also checks the numbers, sentences and files on the page.
- App screens `public/images/landing/eder/<lang>-<name>.webp` (phone) and `…-pc.webp` (computer with side menu, shown from 768 px) are real, light theme with the calm glass style (owner's choice), taken 2027-01-01 with the sample profile "Alex": `npx vite --port 5180` without Supabase settings, `node scripts/eder-screens.mjs <folder>`, then save as WebP (phone 560 px, computer 1440 px wide).
- The six photos (reception, housekeeping, service, kitchen, family, tech) are AI generated. They do not show the Eder Hotels; the footer says so. Never present them as the real hotels.
- Informational only: no certification or hotel endorsement, no prices, no staff data.

## Private link

- Link to share: `https://www.deutschda.org/eder-collection#<word>` (`TEAM_WORD_HASH`). A readable word is easier to guess than the long key; it only opens the sign-up, and lessons hold no internal information. The word is not in the repo either.
- Older link, still valid: `https://www.deutschda.org/eder#k=<key>`. The key is **not** in the repo (public repo); `src/lib/teamAccess.ts` holds its SHA-256.
- The key sits after `#`, so it never reaches server logs; it is removed from the address bar after it was checked.
- Opening the link: language (Español / English / Deutsch / Türkçe) → **account is required** (Google, Microsoft, passkey or e-mail + password; no guest mode) → name, German level, department.
- Progress, words, cards, mistakes and the membership (`settings.team`: link tag, department, level) are saved to the account (`user_profile_state`, RLS). On a new phone signing in is enough; the link is not needed again.
- If the cloud cannot be read at sign-in, no empty profile is opened: a retry screen appears. `/eder` shows whether the last progress reached the account; it is pushed again when the phone is back online.
- `/eder/bilder` (topic: `?t=zimmer`) teaches words with picture and sound only, no translation: 11 topics in `src/content/team/pictures.ts`, topics of the own department first. Three stages: hear → picture, picture → word and article, sentence → picture (counting; auf/unter/neben + dative). Wrong answers come back at the end; the score counts first tries; 80 % completes a stage (`progress.pics`). Pictures: `pictureArt.json`, Microsoft Fluent Emoji (MIT) plus three own drawings (table, towel, pillow). The teacher panel does not show these rounds.
- `/eder/hoeren` is a listening round of up to 8 sentences from `replies.ts`: finished lessons only, at least half from the own job, wrong answers come back at the end.
- E-mail sign-up needs confirmation (`mailer_autoconfirm: false`, read 2026-12-23). The built-in Supabase mail service has a very low hourly limit: for a whole team use Google / Microsoft or set up custom SMTP.
- The Supabase project was **paused** on 2026-12-23 (sign-in impossible) and restored on the owner's request. Free projects pause again after a period without activity.
- **New link** (someone leaves, link leaked): pick a new random key, put `sha256(key)` into `TEAM_KEY_HASH`, deploy. Everybody needs the new link, accounts included; progress stays.
- The lesson text is its own file, downloaded only for staff (`loadTeamCourses()` in `src/content/course.ts`, `useTeamContent.ts`), but anyone who looks for it can read it. This is a door, not a vault. **Only put public hotel information here** — no prices, codes, guest data, internal rules.

## Teacher panel (`/eder/lehrer`)

- Shows per person: name, department, finished staff lessons, best result / last attempt / attempts / date per module test, days studied, last save. A second view lists every test with average and who has not passed. Export as CSV for Excel.
- **Language**: switch German / Turkish on the login and on every state of the panel (`TeacherLang.tsx`); it sets the app language. First visit: Turkish phone → Turkish, otherwise German. Own login screen `TeacherLogin.tsx`; after Google/Microsoft the teacher comes back to the panel (`pendingTeacher`), not to the learner setup.
- **Access is decided in the database**, not in the app (`supabase/migrations/0007_team_teachers.sql`, `0008_team_teacher_grants.sql`). RLS on `user_profile_state` is unchanged.
  - **Owner** = a row in `team_teachers`, added only in the SQL Editor. Sees the whole Eder Collection and has the tab "Öğretmenler" to give, change and remove access. Never add an ordinary teacher here.
  - **Teacher** = a row in `team_teacher_grants` (e-mail + `eder`, `frida`, `sepp` or `all`), written only through `team_grant_set()` / `team_grant_remove()` by the owner. Works before the person has an account: it applies when somebody signs in with that confirmed e-mail. "Confirm email" in Supabase Auth must stay ON.
  - `team_role()` says who the signed-in user is; `team_overview()` filters by it, the "waiting" count included. Everybody else gets error 42501.
- Staff choose their hotel in the setup (`settings.team.hotel`, can be changed at the bottom of `/eder`). People without a hotel are visible only to the owner and `all`.
- **Only staff who saw the notice** (`settings.team.share`): new people see it in the setup, earlier members get a card on `/eder`. Until then they are only counted ("waiting"). The notice can be withdrawn at the bottom of `/eder`; the person then disappears from the list again. Other users of deutschda.org are never included. Not returned: e-mail, notes, words, mistakes, answers, recordings. The privacy page says the same in TR/DE/EN: keep all three places in step.
- `progress.quizLog` (last score, attempts, day) exists since 2026-12-23; older tests have only the best score.
- Results come from the person's own account data, so they are a learning aid, not proof for an official exam.
- Open: the hotel should clarify with its employment-law adviser / works council whether staff learning data may be evaluated this way.

## Content

**No typing** (owner's decision, 2026-12-23: open answers are too hard for beginners). Every question in the staff lessons and tests is tapped:
- Reading: three choices. Right answer in the lesson (`reading.qa`), two wrong ones in `choices.ts` (`READING_WRONG`).
- Gap (`k: 'fill'`): three choices (`FILL_WRONG`). Find the mistake: tap the word, then choose the fix (`SPOT_WRONG`).
- `say` and `dict`: tap the words into order; `dict` (and `say` in the German-in-German version) is heard first. Very short sentences get extra words (`EXTRA_WORDS`). Other correct orders: `orders.ts`.
- Speaking without a microphone: order the words instead of typing. The free "your own answer" part is off (`repeatOnly`).
- New lessons need their entries in `choices.ts`; `team.test.tsx` fails otherwise. The general A1–B1 courses are unchanged.


- `src/content/team/{region,departments,team}.ts`, one authoring format → all languages (`build.ts`). Every sentence is `[Deutsch, Türkçe, English, Español?]`.
- `basics.ts` = `m00`, five lessons from zero (sounds, numbers and time, introducing yourself, articles and word order, days, months, dates and spelling), Spanish inline and written for Spanish speakers.
- `es.ts` = Spanish for m01–m12, keyed by the German sentence or, for explanations, by the English text. Changing a text changes its key: the test reports it.
- `de.ts` = German explained in simple German: explanations, a description for every word, standard German for dialect sentences. Plain sentences have no translation; translation exercises become dictations.
- `more.ts` = one more job lesson per department (m05–m08 lesson 3, m09 lessons 3 and 4, m10 lesson 3 working safely: cleaning agents, accidents at work, poison centre), all four languages inline.
- `arrival.ts` = `m13` "Neu in Österreich" (town office, contract and pay, doctor and e-card, everyday life) plus `m01` lesson 3 (all six houses, getting here) and `m02` lesson 3 (trips by season and weather), all four languages inline. `m13` teaches **Sie** for offices and doctors; everywhere else guests stay du/ihr. In the path it follows the own job (`ARRIVAL` in `plan.ts`).
- `/eder/ort` (`guide.ts`, `PlaceGuide.tsx`): checklist for the first weeks (ticks in localStorage `deutschweg:eder-first:<profileId>`, this device only), houses, work rights, everyday life, bus, lifts, trips, addresses. No amounts for fees or wages; the text is information, not legal advice.
- `replies.ts` = "your turn": three situations per lesson (heard sentence, right answer, two wrong ones), German only, shown as its own step after the dialogue.
- A module whose lessons are done but whose test is below the pass score is marked on `/eder` and offered on the next-lesson card (`pendingTest` in `plan.ts`).
- `tips.ts` = one extra pitfall per hotel lesson for English and for Spanish speakers.
- Interface: `src/i18n/es.ts` is a partial layer over English (`getLang()` stays `en`, `getAppLang()` says `es`). Sprechen, Dein Weg, games and grammar are hidden from staff who do not learn in Turkish; their middle tab opens `/eder/hoeren`. Not in Spanish: general A1–B1 course (English A1 instead), Goethe, C1, games, Sprechen.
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
| Dogs, parking, late check-out, painting workshop, Tiki Bar and package drinks | FAQ pages of the three hotels, read again 2026-12-23. Prices are left out on purpose |
| Frida: dogs allowed, two at the same time, 30 euros per night; check-in 15, check-out 11 | FAQ page and Furkan (works at the hotel), 2026-12-23 |
| Eder, Sepp: dogs on request, 30 euros per dog per night, not in the wellness area | hoteleder.com/faq, edersepp.com/en/faq, read 2026-12-23. Where a time differs, the website wins (Furkan) |
| Guide: lines 620, 621, shuttles, ski pass rule, valley stations, parking | hochkoenig.at (Anreise ins Skigebiet), winter 2026/27, read 2026-12-23 |
| Guide: stops of line 620 | moovitapp.com, transitapp.com (not official); the timetable from 2026-12-13 could not be read, so the page links to salzburg-verkehr.at |
| Guide: heights and capacity of the lifts | skiamade.com lift table |
| Guide: Gemeindeamt, bank, pharmacy, doctor, supermarket | maria-alm.at, raiffeisen.at, hochkoenig-apotheke.at, doktor-gems.at, herold.at (Billa) |
| Guide: registration in 3 days, Anmeldebescheinigung in 4 months, 141, 1450 | oesterreich.gv.at, wko.at, gesundheit.gv.at |
| Read 2026-12-25: guests ride 620/621 and all public transport in Salzburg with the Guest Mobility Ticket (guest card and HochkönigCard alone are not valid) | hochkoenig.at (arrival to the ski region, arrival and mobility), salzburg-verkehr.at, theedercollection.com |
| Read 2026-12-25: registration 3 days, deregistration 3 days before/after; Anmeldebescheinigung in 4 months, in person, fee | oesterreich.gv.at (Melden, Seite.120810) |
| Read 2026-12-25: seasonal visa for people from outside the EU | migration.gv.at (Saisoniers) |
| Read 2026-12-25: e-card photo, insurance valid without the card | chipkarte.at, wko.at |
| Read 2026-12-25: 40 h, 11 h and 36 h rest, rota two weeks ahead, trial month, extra payments, 4 months for overtime claims | wko.at (collective agreement hotel and catering, text from November 2024; wage agreement 2026), arbeiterkammer.at |
| Read 2026-12-25: sick leave, private diagnosis | arbeiterkammer.at, wko.at |
| Read 2026-12-25: Arbeiterkammer Pinzgau, Bezirkshauptmannschaft Zell am See, UNDOK | sbg.arbeiterkammer.at, oesterreich.gv.at, undok.at |
| Read 2026-12-25: deposit 25 cents, not on milk; winter tyres 1 Nov – 15 April; alcohol limits | oesterreich.gv.at, recycling-pfand.at |
| Read 2026-12-25: six businesses, tom Almhütte 1,166 m and hours, eleven apartments, Maria & Josef | theedercollection.com, edertom.com, ederapartments.com |
| Read 2026-12-25: Prinzenberg, Jufenalm, Biberg, ice rink, Krimml, Großglockner, Kitzsteinhorn, Nationalparkwelten | salzburgerland.com, jufenalm.at, skiamade.com, theedercollection.com, wasserfaelle-krimml.at, grossglockner.at, kitzsteinhorn.at, nationalparkzentrum.at |
| Alcohol from 16, spirits from 18 | salzburg.gv.at (Jugendschutz) |
| Poison information centre 01 406 43 43, day and night (read 2026-12-31) | gesundheit.gv.at/service/notruf/vergiftungsinformationszentrale.html |

To verify by the hotel: the work and arrival information in `arrival.ts` and `guide.ts` (who signs the Meldezettel, where e-card photos are taken), number of rooms at Hotel eder and Hotel SEPP (not published, therefore not taught), current times, assembly points.
To verify by a native Spanish speaker: `es.ts`, `basics.ts`, `tips.ts`, `arrival.ts`, `guide.ts` and `src/i18n/es.ts` (written by the AI, not reviewed).
To verify by a local speaker: all spellings and meanings in `eder-m11` / `eder-m12` that are not in the table (general Central Bavarian forms).

## Pictures

Generic scenes that already exist in the app plus an own SVG drawing of the village. No hotel photos.

**Logo**: "Viva Las Eders" (`public/images/brand/las-eders.svg`), taken unchanged from theedercollection.com (`logo-las-eders-dunkelgruen.svg`, read 2026-12-25) at the owner's request. Shown with `LasEdersLogo.tsx` on the setup, `/eder`, the guide, the teacher login and the menu entries. Keep the original green on white; do not recolour. The hotel's written permission is not in the repo (docs/CONTENT_RIGHTS.md).

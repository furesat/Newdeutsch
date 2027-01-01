st: active
phase: active
last: "Footer credit is now Powered by Singra (singra.space); the old Fures case study link left the landing footer; legal pages keep the operator data. Before that: Presentation page /eder (?info=1) rebuilt: four languages, try-it sentence per department, sample video, dialect sounds, course plan, FAQ, new photos and app screens; access rules unchanged. Before that: Staff area review: two new lessons (m00-l5 days/dates/spelling, m10-l3 working safely), two German errors fixed, module test shown on /eder, Turkish choice no longer overridden by the phone language, 11 tests red on main since the 2026-12-27 dependency update fixed (test-only). Before that: AI teacher in the app (prepared, not live without the owner's word). 12 hotel-work videos live (HOTEL_VIDEOS, four languages, docs/hotel-videos). Lesson videos: 25 videos (tr/en/es) spoken again with the new voices Harper, Emily, Marta; player also opens from later steps and has a retry. 45 videos live: m01-l1, eight hard topics and three hotel topics in tr/en/es/de; new ones come as pull requests from Singra (singra_lesson_video, docs/LESSON_VIDEOS.md). Before that: Staff area: module eder-m13 (first weeks in Austria), m01-l3 all six houses, m02-l3 trips, and a much larger guide /eder/ort with a first-steps checklist, work rights, everyday life and trips. Sources read 2026-12-25: docs/EDER_TEAM.md."
chg:
- f: src/pages/EderPresentation.tsx, src/features/team/{presentationCopy,presentationLang}.ts, src/content/team/outline.json, src/lib/pageMeta.ts, public/images/landing/eder, scripts/eder-screens.mjs, src/test/eder-presentation.test.ts
  a: edit
  n: "Course names come from outline.json: after a course change run npx vitest run src/test/eder-presentation.test.ts -u. Photos are AI illustrations, app screens are real (docs/EDER_TEAM.md)"
- f: src/content/team/{basics,more,team,replies,choices,tips,arrival,departments,es}.ts
  a: add
  n: "Two staff lessons in four languages (AI written, need a native check); fixed grammar in m13 probation dialogue and named the person in the m06 reading"
- f: src/features/team/{TeamHome,TeamJoin,plan,copy}, src/i18n/index.ts
  a: fix
  n: "setLang stores tr too, hasLangChoice(); pending module test on the home page"
- f: src/test/{speaker-ear,voice-station}.test.tsx, src/features/games/sprachdetektiv/Sprachdetektiv.test.tsx
  a: fix
  n: "jsdom 29 Blob and accessible names; same assertions"
- f: src/features/lesson/{AskSingra.tsx,askGrammar.ts,singra-helfer.js}, src/components/Layout.tsx, src/index.css, src/pages/Privacy.tsx, src/test/ask-singra.test.tsx
  a: add
  n: "Ask your teacher: Singra chat, text and voice. Answers come from a local model on the owner's computer through nous.tfvtech.art/yardim/v1; when it is off the window says so. Page text goes along only from lesson, C1 lesson and grammar pages, plus the up to three Grammar Bank topics that fit the question (askGrammar.ts), because the small model alone gets rules wrong. It explains in the learner's app language, only examples stay German. Hidden in tests, games, the teacher panel and the native app. singra-helfer.js is copied unchanged from the Singra repository (nous/src/site_widget). Read aloud by browser voices, never /api/tts"
- f: src/content/videos.json, public/videos/lessons, src/lib/lessonVideo.ts, src/features/lesson/LessonVideo.tsx, src/pages/LessonPage.tsx, src/i18n/{tr,de,en,es}.ts
  a: add
  n: "Hard topics in tr/en/es/de: src/content/videoTopics.ts; staff lessons and Grammar Bank share videos. Video replaces the cover on step 1; lessons without a video stay as they were; not precached"
- f: src/content/team/{arrival,guide,build,replies,choices,orders,tips}.ts, src/features/team/{PlaceGuide,TeamHome}.tsx, src/features/team/{plan,copy}.ts
  a: add
  n: "New lessons in four languages; dialogue.formal marks Sie; ticks in deutschweg:eder-first:<profileId>"
- f: public/images/{vocab,lessons,c1-lessons,modules}, src/lib/scenes.ts, src/content/covers.json
  a: add
  n: "Word cards 128/128; covers 37/223, the rest wait for the ChatGPT limit (resets 2026-12-26 23:49 CET)"
- f: src/features/team/LasEdersLogo.tsx, public/images/brand/las-eders.svg
  a: add
  n: "Original green on white, never recolour"
- f: src/types/progress.ts, src/content/romantic.ts, src/features/auth/AccountProfileGate.tsx
  a: fix
  n: "No real names in the bundle; SEED_PROFILE_IDS keeps old installs working"
- f: vite.config.ts, src/lib/turkishOnly.ts, src/components/Layout.tsx, src/pages/{Landing,Dashboard}.tsx
  a: edit
  n: "VITE_SONGS_AUDIO=off: no songs in menus, landing, sitemap, manifest or dist"
- f: src/features/team/{Pictures.tsx,PictureScene.tsx,pictures.ts,picturesCopy.ts}, src/content/team/{pictures.ts,pictureArt.json,choices.ts}
  a: add
  n: "Picture + sound, 11 topics, progress.pics; pictures Microsoft Fluent Emoji (MIT)"
- f: docs/SALES_READINESS.md
  a: docs
  n: "Open points, most need the owner"
vfy:
- c: "Presentation page: Chromium 320, 390, 820, 1440 px in de/en/es/tr"
  r: pass (no errors, no overflow); live and real phones not checked
- c: "npm run lint; npm test; npm run build"
  r: pass
- c: "axe scan, 25 pages, light and dark"
  r: fail (14 colour-contrast findings, older than this change: accent Gül with white text)
- c: "Chromium: 484 routes, 2840 lesson steps, 390 px and 1440 px"
  r: pass
- c: "Real accounts, real phones, native speakers"
  r: skip
next: ["Native speakers read the presentation page texts (en/es/tr/de, AI written)", "Native or teacher check of m00-l5 and m10-l3; hotel confirms its own cleaning and accident rules; no cover pictures or prompts for these two lessons yet", "Native speakers check the 12 hotel-work videos (check-in, complaint, room cleaning; docs/hotel-videos/*.json), above all Spanish", "OPEN: lesson videos did not play in the app on the owner's iPhone (Safari, MediaError 4, also from a blob), cause unknown. The same files played there on a plain test page, so the files are fine: do not re-encode. Since PR #349 LessonVideo tries full player, bare player, downloaded film, then offers the film on its own page; the message lists each result (F/B/L code, S1 = service worker active). Plays on the owner's Mac (2026-12-26); wait for the result on the iPhone", "VideoShelf (Curriculum, /eder) and the Videolu mark list the lessons with a video; most lessons have none yet", "Listen to one lesson video per language on a real phone; then videos for the other lessons (a staff es-/de- lesson must be named in STAFF_VIDEOS, src/content/videoTopics.ts, or Singra cannot send it)", "Make the 192 missing covers (6 new staff lessons included) from docs/image-prompts/education.json, then scripts/education-image-thumbs.py", "Hotel pilot: one staff member and one teacher, link to first test result on real phones", "Owner: logo and staff-data agreement with the hotel, songs, Impressum address (docs/SALES_READINESS.md)", "Native Spanish and Pinzgau speakers read the lessons", "Custom SMTP before a whole team signs up by e-mail", "Hotel confirms times, alcohol rules and the work/arrival information", "Check the guide again when the season or the collective agreement changes"]
avoid: ["Vercel Blob (speech archive) is suspended until about 2027-01-24 because the free quota is used up; speech comes straight from Azure meanwhile, so no needless /api/tts calls", "Every deployment holds all videos (about 170 MB of the free 10 GB): bundle changes; nous/** branches and docs-only changes are not deployed (vercel.json)", "No macOS voices in videos (licence: personal use only)", "No offer page, price or payment: owner decided on 2026-12-25 that there is no paid sale for now", "No internal hotel information in src/content/team; no prices except the confirmed dog fee", "Never commit the plain link key", "No guest mode for /eder", "No real names or e-mail in defaultProfiles"]

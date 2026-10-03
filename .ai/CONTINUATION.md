st: stable
phase: split
last: "feature 2 Artikel-Trainer done (/artikel); earlier: Goethe A1 two mock tests + Hata Defteri link, feature 1 Hata Defteri"
chg:
- f: src/lib/articles.ts (+test)
  a: add
  n: "nouns from COURSE vocab blocks (162 unique, slash entries → first noun, plural-only die-words dropped); hints only when consistent with the answer (season, weather, compound = last part is a known noun with same article, suffix rules); Leitner 5 boxes (correct → next box, 1/2/4/8/16 days; wrong → box 1, tomorrow); session = due (low box first) + max 6 new from unlocked modules"
- f: src/lib/db.ts
  a: db
  n: "kv articles:<profileId> load/update (transaction); deleteProfileData + backup export/import articlesByProfile; not cloud"
- f: src/pages/Articles.tsx, src/App.tsx, src/lib/pageMeta.ts, src/pages/{More,Grammar,Mistakes}.tsx, src/lib/mistakes.ts, src/i18n/*
  a: add
  n: "/artikel (noindex): box chart, round with der/die/das buttons (repo der/die/das color tokens + text, keys 1/2/3, Enter), misses re-asked once at end, wrong → Hata Defteri mc (source article); entries More + Grammar card"
vfy:
- c: "npm test / npm run lint / npm run build"
  r: pass (354)
- c: "Chromium 402px /artikel round → done → /mistakes"
  r: pass (no page errors)
next: ["next feature: 3 Yolda Almanca (hands-free lesson vocab/dialogue playlist via /api/tts, background + lock screen)", "Goethe AI letter assessment: ASSIGNED TO ChatGPT/Codex by user — do not start here unless asked; more mock tests = new GoetheTest file + add to GOETHE_TESTS (unique question ids)", "FEATURE ROADMAP: 1 Hata defteri DONE; 2 DONE (/artikel); 2 Artikel-Trainer der/die/das — 174 nouns with article in modules, rule hints, SRS per noun; 3 Eller-serbest dinleme modu — lesson vocab/dialogue audio playlist via /api/tts, background + lock screen; 4 A1 konuşma arkadaşı — module-bound AI chat with dialogue characters, new guarded endpoint; 5 Yazma atölyesi — AI-corrected writing A1 SMS → hotel guest email → C1 Stellungnahme (exam write = self-checklist today); errors from 4/5 feed 1", "C1 lesson section titles come from markdown (content, stays TR)", "use manifest alt texts (de/tr/en) if any generated image becomes informative", "user: Xcode re-run for new icon", "desktop: consider wider center column on xl for Cam pages"]
avoid: ["Goethe A1: do not copy official exam questions/recordings or imply Goethe endorsement; writing/speaking results are self-assessed estimates", "never translate(lang) for a de/en dict that may not be loaded — use LANG_NAMES / loadLang first", "no @/i18n import in src/lib/labFeedback.ts, labReplay.ts, content/speaking/liveScenarios.ts (shared with api/ serverless)", "do not translate lesson/song/C1 content (Turkish course for Turkish speakers)", "every new UI string needs tr+de+en", "do not use public/images/learning-generated/03-lernen-motivation.avif", "no precaching of photos", "keep classic look untouched (html.cam only)", "never Sie in Speaking Lab content", "production merge only on explicit user instruction"]
risk: "Client-only metadata: non-JavaScript crawlers/share previews still read the static Turkish head; no SSR or prerender."

st: stable
phase: split
last: "entry bundle 729→436 KB: supabase client dynamic import, de/en dictionaries lazy (initLang awaited before render, LANG_NAMES for switch)"
chg:
- f: src/lib/pageMeta.ts, src/App.tsx
  a: add
  n: "route table; usePageMeta via existing useLang; title, description, OG, Twitter, html lang; noindex removed when leaving personal routes"
- f: index.html, vite.config.ts
  a: edit
  n: "OG tr_TR with de_DE/en_GB alternates; PWA description in three languages, lang tr and dir ltr; canonical unchanged"
- f: src/test/page-meta.test.ts
  a: add
  n: "32 tests: exact route coverage, three languages, unique titles, dynamic matching, head fields, language events/query/storage, noindex exit and sitemap/robots"
- f: AGENTS.md, .ai/MAP.md
  a: docs
  n: "metadata architecture and verified handoff"
vfy:
- c: "npm test / npm run lint / npm run build"
  r: pass (269)
- c: "Chromium 402px /curriculum C1, /c1/module/c1-m3, /sprechen calm rehearsal"
  r: pass (no page errors)
next: ["FEATURE ROADMAP (proposed, user to pick): 1 Hata defteri — wrong exercise/test/song answers stored profile-scoped + spaced re-test session (recordExercise today stores only a boolean); 2 Artikel-Trainer der/die/das — 174 nouns with article in modules, rule hints, SRS per noun; 3 Eller-serbest dinleme modu — lesson vocab/dialogue audio playlist via /api/tts, background + lock screen; 4 A1 konuşma arkadaşı — module-bound AI chat with dialogue characters, new guarded endpoint; 5 Yazma atölyesi — AI-corrected writing A1 SMS → hotel guest email → C1 Stellungnahme (exam write = self-checklist today); errors from 4/5 feed 1", "C1 lesson section titles come from markdown (content, stays TR)", "use manifest alt texts (de/tr/en) if any generated image becomes informative", "user: Xcode re-run for new icon", "desktop: consider wider center column on xl for Cam pages"]
avoid: ["never translate(lang) for a de/en dict that may not be loaded — use LANG_NAMES / loadLang first", "no @/i18n import in src/lib/labFeedback.ts, labReplay.ts, content/speaking/liveScenarios.ts (shared with api/ serverless)", "do not translate lesson/song/C1 content (Turkish course for Turkish speakers)", "every new UI string needs tr+de+en", "do not use public/images/learning-generated/03-lernen-motivation.avif", "no precaching of photos", "keep classic look untouched (html.cam only)", "never Sie in Speaking Lab content", "production merge only on explicit user instruction"]
risk: "Client-only metadata: non-JavaScript crawlers/share previews still read the static Turkish head; no SSR or prerender."

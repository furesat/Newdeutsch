st: stable
phase: split
last: "Goethe A1 finished: 2 original mock tests (picker, best score, per-test history), wrong Hören/Lesen → Hata Defteri, text-only advert cards, replay count label; feature 1 Hata Defteri done earlier"
chg:
- f: src/content/goetheA1.ts, src/content/goetheA1Test02.ts, src/content/goetheTests.ts
  a: add
  n: "GoetheTest type (hearing/reading/form/letter/speaking); TEST_01 wraps existing constants (still exported); original TEST_02 (ids b-*); GOETHE_TESTS, goetheTest(id) (missing → test 1), goetheTrack cache"
- f: src/lib/goetheA1.ts
  a: edit
  n: "attempt/history testId (optional, old drafts = test 1); grading/replay/safeDraft per test; listeningSlot takes track; wrongObjective()"
- f: src/features/goethe/{GoetheA1,Documents,copy}.tsx/ts
  a: edit
  n: "test picker (defaults to first unfinished test), header + history show test; finish() records wrong answers as mc mistakes (listening keeps audioText, reading keeps document); result links /mistakes; adverts without image = two HTML cards; 'Dinle · N kez dinlendi'"
- f: src/test/goethe-a1-tests.test.ts, src/test/goethe-a1-ui.test.tsx
  a: add
  n: "structure per test, id uniqueness across tests, grading/validation for test 2, mistakes recorded once"
vfy:
- c: "npm test / npm run lint / npm run build"
  r: pass (345)
- c: "Chromium 402px /exam?mode=goethe-a1 Deneme 2 practice, Lesen Teil 2 ads"
  r: pass (no page errors)
next: ["Goethe optional: AI letter assessment via the planned Yazma Atölyesi endpoint (self-assessment stays fallback); more mock tests = new GoetheTest file + add to GOETHE_TESTS (unique question ids)", "FEATURE ROADMAP: 1 Hata defteri DONE; 2 Artikel-Trainer der/die/das — 174 nouns with article in modules, rule hints, SRS per noun; 3 Eller-serbest dinleme modu — lesson vocab/dialogue audio playlist via /api/tts, background + lock screen; 4 A1 konuşma arkadaşı — module-bound AI chat with dialogue characters, new guarded endpoint; 5 Yazma atölyesi — AI-corrected writing A1 SMS → hotel guest email → C1 Stellungnahme (exam write = self-checklist today); errors from 4/5 feed 1", "C1 lesson section titles come from markdown (content, stays TR)", "use manifest alt texts (de/tr/en) if any generated image becomes informative", "user: Xcode re-run for new icon", "desktop: consider wider center column on xl for Cam pages"]
avoid: ["Goethe A1: do not copy official exam questions/recordings or imply Goethe endorsement; writing/speaking results are self-assessed estimates", "never translate(lang) for a de/en dict that may not be loaded — use LANG_NAMES / loadLang first", "no @/i18n import in src/lib/labFeedback.ts, labReplay.ts, content/speaking/liveScenarios.ts (shared with api/ serverless)", "do not translate lesson/song/C1 content (Turkish course for Turkish speakers)", "every new UI string needs tr+de+en", "do not use public/images/learning-generated/03-lernen-motivation.avif", "no precaching of photos", "keep classic look untouched (html.cam only)", "never Sie in Speaking Lab content", "production merge only on explicit user instruction"]
risk: "Client-only metadata: non-JavaScript crawlers/share previews still read the static Turkish head; no SSR or prerender."

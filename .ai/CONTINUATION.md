st: stable
phase: split
last: "desktop Cam right panel (CamRightPanel): day rings (not on /), due card with scene, level ProgressTrail, week Sprechen chart (not on /sprechen), Wort im Bild (not on /), saved-word chips; classic RightPanel unchanged"
chg:
- f: src/lib/scenes.ts
  a: add
  n: "c1Image(num, variant), realLifeImage(id, variant), genWordImage(slug); variants hero/card/thumb"
- f: src/content/wordImages.ts, src/test/word-images.test.ts
  a: edit
  n: "20 words (11 new authored TR meaning + example); test checks file exists + unique ids"
- f: src/pages/{Curriculum,C1ModulePage}.tsx, src/features/speaking/{Explain,TransferMission}.tsx
  a: edit
  n: "Cam only: C1 thumbs with number, C1 module hero (card), real-life thumbs/cards"
vfy:
- c: "npm test / npm run lint / npm run build"
  r: pass (269)
- c: "Chromium 402px /curriculum C1, /c1/module/c1-m3, /sprechen calm rehearsal"
  r: pass (no page errors)
next: ["C1 lesson section titles come from markdown (content, stays TR)", "codex (parallel, branch codex/i18n-meta-seo): src/lib/pageMeta.ts per-route title/description tr/de/en, index.html og:locale, manifest description, sitemap/noindex check — do not touch those files here until merged", "i18n phase 4: PWA manifest/index.html meta per language (decide)", "use manifest alt texts (de/tr/en) if any generated image becomes informative", "user: Xcode re-run for new icon", "desktop: consider wider center column on xl for Cam pages"]
avoid: ["no @/i18n import in src/lib/labFeedback.ts, labReplay.ts, content/speaking/liveScenarios.ts (shared with api/ serverless)", "do not translate lesson/song/C1 content (Turkish course for Turkish speakers)", "every new UI string needs tr+de+en", "do not use public/images/learning-generated/03-lernen-motivation.avif", "no precaching of photos", "keep classic look untouched (html.cam only)", "never Sie in Speaking Lab content", "production merge only on explicit user instruction"]

st: stable
phase: done
last: "33 additional Newdeutsch scenes generated and delivered as 99 optimized WebP variants; synthetic elderly Future and Memory scenes approved by user; assets only, not wired"
chg:
- f: public/images/generated-2026-10/
  a: add
  n: "C1 14 topics, realLife 8 exact IDs, words 11; manifest with DE/TR/EN alt, dimensions, hashes; prompts, README, preview"
- f: AGENTS.md
  a: docs
  n: "asset pack usage and verification"
vfy:
- c: "WebP decoding, dimensions, SHA-256, sizes and visual crop review"
  r: pass
- c: "npm test / npm run lint / npm run build"
  r: skip (static assets/docs only; full source checkout and dependencies unavailable locally)
- c: "robots.txt / sitemap.xml"
  r: pass (asset delivery creates no new route)
next: ["review asset-only PR; integrate selected variants in existing SceneImage only on a separate UI request", "continue existing unfinished i18n and C1 Cam work as appropriate"]
previous_pending: ["unused portraits for later: terrasse-pasta, hund-see, seepromenade-spaziergang, schreibtisch-katze, kaffee-balkon, gulben-laptop-terrasse (e.g. Sprechen, Profil, success screens)", "i18n phase 2b: Onboarding, exam in-task chrome (Dinle/Gönder/Model cevap…), lesson blocks chrome (blocks.tsx, ExerciseItem), EmptyState texts", "i18n phase 3: Sprechen (+ features/speaking UI chrome only), Settings remaining rows, Dictionary, Vocabulary, Grammar, C1 pages, SongStudy tabs/buttons, classic Dashboard/Music", "i18n phase 4: PWA manifest/index.html meta per language (decide), percent/number formats everywhere", "user: merge PR #63; Xcode re-run for new icon", "C1 Cam pass; desktop right panel restyle"]
avoid: ["do not replace existing visuals or change UI as part of this asset upload", "do not precache photos", "do not add generated words to SRS without authored vocabulary", "user-supplied raw reference photos stay outside this package", "production merge only on explicit user instruction", "never Sie in Speaking Lab content"]


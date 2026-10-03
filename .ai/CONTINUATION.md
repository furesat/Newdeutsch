st: stable
phase: split
last: "collapsible dock + vinyl bubble mini player; 19 portrait photos wired (module heroes, onboarding, review, lesson summary, night home)"
chg:
- f: src/i18n/*
  a: add
  n: typed tr/de/en dictionaries, useT, formatPct, ?lang param
- f: src/components/Layout.tsx, src/features/native/*, src/pages/{More,Music,Dashboard,Settings}.tsx, src/features/music/{NowPlaying,MiniPlayer}.tsx
  a: edit
  n: strings → t()
vfy:
- c: "npm test"
  r: pass (265)
- c: "npm run lint"
  r: pass
- c: "npm run build"
  r: pass
next: ["unused portraits for later: terrasse-pasta, hund-see, seepromenade-spaziergang, schreibtisch-katze, kaffee-balkon, gulben-laptop-terrasse (e.g. Sprechen, Profil, success screens)", "i18n phase 2b: Onboarding, exam in-task chrome (Dinle/Gönder/Model cevap…), lesson blocks chrome (blocks.tsx, ExerciseItem), EmptyState texts", "i18n phase 3: Sprechen (+ features/speaking UI chrome only), Settings remaining rows, Dictionary, Vocabulary, Grammar, C1 pages, SongStudy tabs/buttons, classic Dashboard/Music", "i18n phase 4: PWA manifest/index.html meta per language (decide), percent/number formats everywhere", "user: merge PR #63; Xcode re-run for new icon", "C1 Cam pass; desktop right panel restyle"]
avoid: ["do not translate lesson/song/C1 content (Turkish course for Turkish speakers)", "every new UI string needs tr+de+en", "do not use public/images/learning-generated/03-lernen-motivation.avif", "no precaching of photos", "keep classic look untouched (html.cam only)", "never Sie in Speaking Lab content"]

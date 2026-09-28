st: stable
phase: split
last: "UI language DE/TR/EN phase 1: i18n infra + nav, home, music, players, More, Settings switch, ?lang=de link"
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
next: ["i18n phase 2: Curriculum (show module titleDe when de), ModuleDetail, LessonPage chrome + block labels, Review, Exam, Profile, Onboarding, ScoreGauge/RoundBars captions", "i18n phase 3: Sprechen (+ features/speaking UI chrome only), Settings remaining rows, Dictionary, Vocabulary, Grammar, C1 pages, SongStudy tabs/buttons, classic Dashboard/Music", "i18n phase 4: PWA manifest/index.html meta per language (decide), percent/number formats everywhere", "user: merge PR #63; Xcode re-run for new icon", "C1 Cam pass; desktop right panel restyle"]
avoid: ["do not translate lesson/song/C1 content (Turkish course for Turkish speakers)", "every new UI string needs tr+de+en", "do not use public/images/learning-generated/03-lernen-motivation.avif", "no precaching of photos", "keep classic look untouched (html.cam only)", "never Sie in Speaking Lab content"]

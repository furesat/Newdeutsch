st: stable
phase: done
last: "Phase 2 complete: 20 original visual B1 mock exams and independent modular engine; merged A2 phase preserved"
chg:
- f: src/content/goetheB1.ts, src/content/goetheB1Cases.ts, src/lib/goetheB1.ts
  a: add
  n: "20 cases; 1200 objective items, 160 TTS scripts, 60 writing tasks, 3-part speaking with two topic choices; module scores and clocks"
- f: src/features/goethe/GoetheB1.tsx, src/features/goethe/copyB1.ts
  a: add
  n: "TR/DE/EN; unlimited practice, timed modules, 15-min speaking prep, last-tab/draft resume, rubric, device-local recordings and history"
- f: src/features/goethe/PlayButton.tsx, src/features/goethe/GoetheA2.tsx, src/features/goethe/A2Documents.tsx
  a: edit
  n: "shared audio control and document renderer; A2 behaviour retained; B1 failed pre-playback attempt does not consume allowance"
- f: src/store/useStore.ts, src/types/progress.ts, src/pages/Exam.tsx
  a: edit
  n: "profile-scoped goetheB1 progress and stale-write guard; lazy /exam?mode=goethe-b1 entry; guest restriction unchanged"
- f: public/images/goethe-b1/scenarios.webp
  a: add
  n: "20 photographic case illustrations in a 366330-byte atlas, CSS cell rendering, not precached"
- f: src/features/landing/stats.ts, src/features/landing/copy.ts, src/lib/pageMeta.ts
  a: edit
  n: "49 exact mock exams; public TR/DE/EN copy/metadata covers A1/A2/B1"
- f: src/test/goethe-b1.test.tsx, src/test/landing.test.tsx, docs/GOETHE_B1.md, docs/GOETHE_A2_EXPANSION.md, AGENTS.md, .ai/MAP.md
  a: docs
  n: "format/score/timer/draft/guest/image/audio failure tests; official structural references, image prompt, limitations and map"
vfy:
- c: "npm test -- B1 + A1/A2 content/UI/audio + sync-profile + page-meta (9 related test files)"
  r: pass
  n: "186 tests"
- c: "npm test -- src/test/landing.test.tsx -t 'same structure|states independence|renders one h1'"
  r: pass
  n: "3 targeted copy/entry tests; unrelated complete asset checks not selected"
- c: "npm run lint / npm run build"
  r: pass
  n: "existing large-chunk warning; no new app dependencies"
- c: "Chromium 390x844 + 1280x900 UI and screenshots"
  r: pass
  n: "photograph loaded; actual IndexedDB draft/last-tab/history reload; timed module isolation and submission locks; English UI; no page errors"
- c: "React condensed review + functional async counter updates"
  r: pass
  n: "lazy feature, typed guards, labelled controls, effect cleanup and concurrent clip starts checked"
- c: "Live production audio/microphone hardware"
  r: skip
  n: "synthetic provider pipeline unit-tested; no production credentials or hardware test"
seo: "Existing /exam metadata expanded to A1/A2/B1; canonical/sitemap/robots checked; no new indexable path"
map: "B1 engine, bank, renderer, progress and image entry updated"
next: ["Review and merge the B1 PR only when explicitly requested"]
avoid:
- "Never copy official Goethe questions/images/audio or imply endorsement; writing/speaking scores are estimates"
- "B1 modules pass separately at 60/100; do not apply A2 aggregate pass rules"
- "Never merge until user explicitly instructs"
- "No precaching photos; do not use public/images/learning-generated/03-lernen-motivation.avif"
- "No extra glass lens layer on chips/tabs; keep classic look untouched"
- "Before public launch restore LAB_ACCESS_CODE; open mode exposes Azure/Gemini quota"
- "API relative runtime imports end in .js; no @ aliases in shared server code"
- "New UI copy requires TR/DE/EN; German task text stays German"
- "Never translate an unloaded language dict; use LANG_NAMES/loadLang"
- "Speaking Lab keeps du/ihr; exam task register may use Sie"

st: stable
phase: done
last: "Added Gülben's eight-week A1 foundation path for A2 preparation (not Goethe exam preparation)."
chg:
- f: src/features/gulben/{plan.ts,words.json}, src/pages/GulbenPlan.tsx
  a: add
  n: "Eight weekly themes, existing A1 modules and tests, 400 fixed structured vocabulary entries, Turkish YouTube links, speaking tasks, profile-scoped device-only checklist. Existing lesson progress remains in the normal profile store."
- f: src/App.tsx, src/pages/{Curriculum,More}.tsx, src/i18n/{tr,de,en}.ts, src/lib/pageMeta.ts
  a: edit
  n: "Lazy noindex /gulben route and navigation; course text remains Turkish."
- f: src/test/{gulben-plan,page-meta}.test.ts, AGENTS.md, .ai/MAP.md
  a: edit
  n: "Content integrity, metadata and route documentation."
vfy:
- c: "npm run lint; npm run build"
  r: pass
- c: "NODE_OPTIONS=--localstorage-file=/tmp/deutschweg-vitest-storage npm test -- src/test/gulben-plan.test.ts src/test/page-meta.test.ts"
  r: pass
- c: "Full npm test (Node 26 with --localstorage-file): 189 files passed, 8 failed; 1433 tests passed, 14 failed (existing exercise/placement/game UI and storage tests). One storage failure also reproduces on unchanged HEAD; remaining failures not isolated. See /tmp/deutschweg-tests.log in this session."
  r: fail
- c: "Browser: local page and video checkbox persist after reload"
  r: pass
next: ["Investigate the 14 full-suite failures under the project-supported Node version; focused new-path tests pass.", "Review YouTube videos periodically for availability and instructional quality; link titles and descriptions were researched, not fully watched.", "A1 course data and the 400-word selection benefit from pedagogical review."]
avoid: ["Do not present the checklist as a proficiency assessment; word/video marks are self-reported and local only.", "Noindex is not access control; do not describe the route as private.", "Do not weaken the existing guest/auth gate."]

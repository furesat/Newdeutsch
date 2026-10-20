st: stable
phase: done
last: "Sprachdetektiv: six original A1–B1 detective cases on codex/sprachdetektiv"
chg:
- f: src/features/games/sprachdetektiv/
  a: add
  n: "18 clues, 6 deductions, 6 sentence tasks; DE/TR/EN; profile-local bests and recall"
- f: src/features/games/catalog.ts, src/pages/GamePlay.tsx, src/lib/pageMeta.ts
  a: edit
  n: "catalog + lazy entry; specific metadata under existing noindex game route"
- f: src/test/games-gluecksrad.test.tsx, src/test/page-meta.test.ts
  a: edit
  n: "updated mini-game count and localized detective metadata coverage"
- f: docs/SPRACHDETEKTIV.md, AGENTS.md, .ai/MAP.md
  a: docs
  n: "integration, learning rules, storage limits and route handoff"
vfy:
- c: "npm run lint"
  r: pass
- c: "npm run build"
  r: pass
- c: "focused game, sound, page-meta and smoke regression tests (81 tests)"
  r: pass
- c: "Chromium 390 TR full case + persisted reload; 1440 desktop; 320 DE/EN overflow"
  r: pass
next:
- "Owner can review/copy codex/sprachdetektiv; do not merge without explicit request"
- "Claude's other game work continues separately; preserve its catalog/lazy registrations when combining branches"
- "Future optional extension: more reviewed cases; scheduled SRS/backup integration is not implemented"
- "Previously paused academy module 7 remains paused; see docs/IT_ACADEMY.md"
avoid:
- "No edits to Claude's game implementations; no automatic merge or production deployment"
- "No invented pronunciation/proficiency score; game accuracy is not a CEFR assessment"
- "No cloud/XP/SRS writes from this game; unfinished sessions are not persisted"

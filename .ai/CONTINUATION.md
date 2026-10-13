st: stable
phase: split
last: "Phase 1 complete: 20 new original visual A2 exams (4–23); B1's 20 exams remain requested"
chg:
- f: src/content/goetheA2Expansion.ts
  a: add
  n: "20 typed cases; 800 objective items, 240 TTS scripts, 40 writing tasks, 60 speaking parts"
- f: src/content/goetheA2.ts, src/features/goethe/GoetheA2.tsx, src/features/goethe/A2Documents.tsx
  a: edit
  n: "existing registry/engine extended; selectable printed documents and photographic matching board"
- f: public/images/goethe-a2/activities.webp
  a: add
  n: "one built-in-generated nine-photo board, 277056 bytes, not precached"
- f: src/features/landing/stats.ts, src/test/goethe-a2.test.tsx, src/test/goethe-a2-expansion.test.tsx
  a: edit
  n: "exact 29 exam landing count; 23-test format checks, scoring/draft/image fallback/new-exam resume tests"
- f: docs/GOETHE_A2_EXPANSION.md, AGENTS.md, .ai/MAP.md
  a: docs
  n: "format/image sources, limitations and B1 continuation"
vfy:
- c: "npm test -- src/test/goethe-a2.test.tsx src/test/goethe-a2-expansion.test.tsx src/test/goethe-audio.test.ts"
  r: pass
  n: "64 tests; existing React act/router warnings"
- c: "npm run lint"
  r: pass
- c: "npm run build"
  r: pass
  n: "existing large-chunk warning; generated build from recovered text source and new asset"
- c: "Chromium mobile browser verification"
  r: skip
  n: "browser absent; download failed with truncated ZIP; no screenshot/end-to-end claim"
seo: "Existing /exam route and metadata retained; landing count accurately updated"
map: "A2 bank/documents/image entry added"
next:
- "On devam: read docs/GOETHE_A2_EXPANSION.md and implement B1-specific modular engine plus 20 original visual exams; inspect official format first"
avoid:
- "Never copy official Goethe questions/images/audio or imply endorsement; writing/speaking are estimated"
- "Do not relabel A2 as B1: B1 module timing, task counts and scoring differ"
- "Never merge until user explicitly instructs"
- "No precaching photos; do not use public/images/learning-generated/03-lernen-motivation.avif"
- "No extra glass lens layer on chips/tabs; keep classic look untouched"
- "Before public launch restore LAB_ACCESS_CODE; open mode exposes Azure/Gemini quota"
- "API relative runtime imports end in .js; no @ aliases in shared server code"
- "New UI copy requires TR/DE/EN; German task text stays German"
- "Never translate an unloaded language dict; use LANG_NAMES/loadLang"
- "Speaking Lab keeps du/ihr; exam task register can use Sie"

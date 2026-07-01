# AI_STATE

style: compact handoff; auditable shorthand; no client-style reports
keys: st=state, phase=current phase, last=last work, chg=changes, f=file, a=action, n=note, vfy=verification, c=command, r=result, risk=real risk, next=required action, avoid=do-not-do

st: stable
phase: done
last: "iOS/Safari long-press protection added for tappable German learning text and song lyric tokens without disabling global selection or lyric scrolling."

proj:
- React + Vite + TypeScript PWA; npm; routes in src/App.tsx; Tailwind + UI primitives
- A1 typed content in src/content/**; C1 runtime markdown in public/c1/*.md; songs in public/songs/**
- Dexie local source of truth; optional Supabase backup/sync; Azure TTS serverless proxy

chg:
- f: src/index.css
  a: edit
  n: added scoped learning-no-select utility with user-select, webkit user-select/touch-callout, touch-action manipulation, and tap highlight suppression
- f: src/components/ui/TappableText.tsx
  a: fix
  n: applied scoped no-select wrapper/token classes and movement-aware long-press pointer handling while preserving click/context menu/keyboard menu behavior
- f: src/pages/SongStudy.tsx
  a: fix
  n: applied no-select to lyric line/token containers; long-press timers cancel on scroll movement/unmount and keep right-click word menu
- f: src/test/c1.test.tsx, src/test/songs.test.tsx
  a: test
  n: guards no-select application, context-menu word actions, and song lyric token protection

vfy:
- c: npm run validate:vocabulary
  r: pass
- c: npm test
  r: pass
- c: npm run lint
  r: pass
- c: npm run build
  r: pass
- c: git diff --check
  r: pass

seo: unchanged; no public route/metadata/content/indexing change
map: unchanged; no structure/route/entry-point change
next:
- No open split phase.

risk:
- Native iOS callout behavior cannot be fully simulated in jsdom; protection is covered by scoped CSS/class/static tests plus existing menu interaction tests.
- Existing tests still print React Router future-flag and jsdom act warnings while passing.
- Build still prints existing >500 kB main chunk warning.

audit_first:
- AGENTS.md
- .ai/CONTINUATION.md
- .ai/MAP.md
- src/components/ui/TappableText.tsx
- src/pages/SongStudy.tsx
- src/index.css
- src/test/c1.test.tsx
- src/test/songs.test.tsx

avoid:
- disable global selection or scrolling; remove tappable text, word popup, copy/listen/add-to-vocabulary, lyrics/karaoke/C1/A1/SRS/vocabulary systems
- invent translations/content; auto-split prose into vocabulary; make TR explanation text addable
- embed full song lyrics or full C1 markdown into source code
- verbose final chat; output only `done`/`devam` unless exception applies

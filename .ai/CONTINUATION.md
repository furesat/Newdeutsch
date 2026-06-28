# AI_STATE

style: compact handoff; auditable shorthand; no client-style reports
keys: st=state, phase=current phase, last=last work, chg=changes, f=file, a=action, n=note, vfy=verification, c=command, r=result, risk=real risk, next=required action, avoid=do-not-do

st: stable
phase: done
last: "C1 vocabulary audit now guards reviewed redemittel inclusion and excludes unreviewed long prose/examples from addable vocabulary."

proj:
- React + Vite + TypeScript PWA; npm; routes in src/App.tsx; Tailwind + UI primitives
- A1 typed content in src/content/**; C1 runtime markdown in public/c1/*.md; songs in public/songs/**
- Dexie local state; optional Supabase device sync; Azure TTS serverless proxy

protocol:
- final_ok: exactly `done`
- final_split_wait: exactly `devam`
- final_blocked: compact `blocked/cmd/need` only
- pr_normal_title: short action title
- pr_normal_body: empty if allowed; otherwise exactly `done`
- pr_detail_only_if: user asks OR security/auth/db/deploy changed OR tests failed OR repo unstable OR manual user action required
- details_go_to: commits, diffs, checks, .ai/CONTINUATION.md, AGENTS.md when relevant

chg:
- f: src/test/vocabulary-audit.test.ts
  a: test
  n: added C1 prose/long-example exclusion guard plus reviewed redemittel presence check
- f: AGENTS.md
  a: docs
  n: recorded phase in recent changes
- f: .ai/CONTINUATION.md
  a: docs
  n: overwritten latest useful snapshot

vfy:
- c: npm run validate:vocabulary
  r: pass
- c: npm run lint
  r: pass
- c: git diff --check
  r: pass

seo: unchanged; no public routes/metadata/indexable pages changed
map: unchanged; no sitemap/robots files added because no new public indexable route changed

next:
- If user writes `devam`, continue documented unfinished task if phase != done; currently no open unfinished phase.
- Product backlog: manually review remaining C1 prose/examples before making any of them addable; do not auto-split prose.

risk:
- C1 prose examples remain intentionally excluded unless manually paired with sourced Turkish meanings.
- Existing tests may print React Router/jsdom warnings; build may print existing large chunk warning.

audit_first:
- AGENTS.md
- .ai/CONTINUATION.md
- git log --oneline -8
- src/test/vocabulary-audit.test.ts
- src/content/c1-vocabulary.ts
- public/c1/modules.md
- public/c1/reference.md

avoid:
- verbose final chat; output only `done`/`devam` unless exception applies
- verbose PR/MR body for normal success; use empty body or `done`
- invent translations/content; auto-split prose into vocabulary; make TR explanation text addable
- embed full song lyrics or full C1 content into source code; expose secrets; duplicate systems
- skip relevant checks or hide failures; silently continue after split phase

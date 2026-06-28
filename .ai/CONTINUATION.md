# AI_STATE

style: compact handoff; clear keys; no secret shorthand
keys: st=state, phase=current phase, last=last work, chg=changes, f=file, a=action, n=note, vfy=verification, c=command, r=result, risk=real risk, next=required action, avoid=do-not-do

st: stable
phase: done
last: "AI-to-AI compact report notation documented; compact reports and snapshot handoff remain default."

proj:
- React + Vite + TypeScript PWA
- npm; routes in src/App.tsx; Tailwind + repo UI primitives
- A1 typed content in src/content/**; C1 runtime markdown in public/c1/*.md; songs in public/songs/**
- Dexie local state; optional Supabase device sync; Azure TTS serverless proxy

chg:
- f: AGENTS.md
  a: docs
  n: token discipline rule + compact auditable AI-to-AI report notation
- f: .ai/CONTINUATION.md
  a: docs
  n: refreshed compact snapshot with report notation status

vfy:
- c: npm run lint
  r: pass
- c: git diff --check
  r: pass

recent:
- 2026-06-28: AI-to-AI compact report notation added to AGENTS.md; continuation snapshot refreshed.
- 2026-06-28: Token discipline rule added to AGENTS.md; continuation snapshot refreshed.
- 2026-06-28: C1 table vocabulary guard in src/test/vocabulary-audit.test.ts; protects reviewed C1 markdown table rows in dictionary.
- 2026-06-28: A1 speaking prompt/count alignment.
- 2026-06-28: Listening dictation UX + audio gap-fill for A1 m01-m13.
- 2026-06-28: Free Web Speech pronunciation scoring.
- 2026-06-28: A1 speaking model phrases gained TR translations.
- 2026-06-28: PWA install/update UX.
- 2026-06-28: /c1/reference page surfaced public/c1/reference.md.

next:
- If continuing vocab backlog: manually review C1 prose vocabulary beyond table rows; do not auto-split prose.
- Alternative product backlog: A1 grammar/pitfall vocabulary, C1/more A1 Hören, adaptive SRS analytics, writing feedback.

risk:
- C1 prose still needs manual review; table rows are guarded.
- A1 grammar prose mixes TR explanations + DE examples; only reviewed DE terms with TR meanings should become addable.
- Existing tests may print React Router future-flag + jsdom act warnings.
- Build may print existing large chunk warning.

audit_first:
- AGENTS.md
- .ai/CONTINUATION.md
- git log --oneline -8
- relevant source/content files for requested task

avoid:
- keep token use disciplined; do not paste unchanged AGENTS/continuation content into chat
- invent translations or content
- auto-split arbitrary prose into vocabulary
- make Turkish explanation/translation text addable
- embed full song lyrics or full C1 content into source code
- expose Supabase/Azure secrets
- duplicate systems when existing architecture can be extended
- skip relevant checks or hide failures
- silently continue after split phase; wait for `devam`

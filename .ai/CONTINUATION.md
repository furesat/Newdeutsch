# AI_STATE

style: compact handoff; auditable shorthand; no client-style reports
keys: st=state, phase=current phase, last=last work, chg=changes, f=file, a=action, n=note, vfy=verification, c=command, r=result, risk=real risk, next=required action, avoid=do-not-do

st: stable
phase: done
last: "Silent Chat Output Rule documented; final chat defaults to exactly done/devam."

proj:
- React + Vite + TypeScript PWA; npm; routes in src/App.tsx; Tailwind + UI primitives
- A1 typed content in src/content/**; C1 runtime markdown in public/c1/*.md; songs in public/songs/**
- Dexie local state; optional Supabase device sync; Azure TTS serverless proxy

protocol:
- final_ok: exactly `done`
- final_split_wait: exactly `devam`
- final_blocked: compact `blocked/cmd/need` only
- reports_go_to: .ai/CONTINUATION.md, commit msg, PR body, diffs, test logs
- no_chat_sections: Changed/Files/Checks/SEO/Sitemap/AGENTS/Continuation/Tests/Phase/Next/Commit/PR/logs/diff unless explicitly requested or urgent risk/failure

chg:
- f: AGENTS.md
  a: docs
  n: replaced report-style final format with strict Silent Chat Output Rule + continuation add-on
- f: .ai/CONTINUATION.md
  a: docs
  n: overwritten latest useful snapshot; no endless history

vfy:
- c: npm run lint
  r: pass
- c: git diff --check
  r: pass

next:
- If user writes `devam`, continue documented unfinished task if phase != done; currently no open unfinished phase.
- Product backlog: manually review remaining C1 prose/examples beyond guarded table rows; do not auto-split prose.

risk:
- C1 prose still needs manual review; guarded tables are safer but not exhaustive.
- Existing tests may print React Router/jsdom warnings; build may print existing large chunk warning.

audit_first:
- AGENTS.md
- .ai/CONTINUATION.md
- git log --oneline -8
- relevant source/content files for requested task

avoid:
- verbose final chat; output only `done`/`devam` unless exception applies
- invent translations/content; auto-split prose into vocabulary; make TR explanation text addable
- embed full song lyrics or full C1 content into source code; expose secrets; duplicate systems
- skip relevant checks or hide failures; silently continue after split phase

# AI_STATE

style: compact handoff; auditable shorthand; no client-style reports
keys: st=state, phase=current phase, last=last work, chg=changes, f=file, a=action, n=note, vfy=verification, c=command, r=result, risk=real risk, next=required action, avoid=do-not-do

st: stable
phase: done
last: "Minimal PR Output Rule documented; normal PR/MR body is empty or done."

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
- no_pr_body_sections: Motivation/Description/Testing/Files/SEO/Sitemap/checklists/repeated commit details/file-by-file explanations unless exception applies
- no_chat_sections: Changed/Files/Checks/SEO/Sitemap/AGENTS/Continuation/Tests/Phase/Next/Commit/PR/logs/diff unless explicitly requested or urgent risk/failure

chg:
- f: AGENTS.md
  a: docs
  n: added strict Minimal PR Output Rule without duplicating existing silent-chat rule
- f: .ai/CONTINUATION.md
  a: docs
  n: overwritten latest useful snapshot with PR-output protocol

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
- verbose PR/MR body for normal success; use empty body or `done`
- invent translations/content; auto-split prose into vocabulary; make TR explanation text addable
- embed full song lyrics or full C1 content into source code; expose secrets; duplicate systems
- skip relevant checks or hide failures; silently continue after split phase

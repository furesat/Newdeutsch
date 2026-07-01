# AI_STATE

style: compact handoff; auditable shorthand; no client-style reports
keys: st=state, phase=current phase, last=last work, chg=changes, f=file, a=action, n=note, vfy=verification, c=command, r=result, risk=real risk, next=required action, avoid=do-not-do

st: stable
phase: done
last: "Cloud sync is profile-scoped: stable profile IDs shape Supabase rows, local profile learning settings are separated, Settings/README/docs explain device/profile MVP."

proj:
- React + Vite + TypeScript PWA; npm; routes in src/App.tsx; Tailwind + UI primitives
- A1 typed content in src/content/**; C1 runtime markdown in public/c1/*.md; songs in public/songs/**
- Dexie local source of truth; optional Supabase backup/sync; Azure TTS serverless proxy

chg:
- f: supabase/migrations/0001_device_state.sql
  a: db
  n: added device_profile_state keyed by device_id + profile_id with same temporary anon MVP policy; legacy device_state kept
- f: src/lib/sync.ts
  a: edit
  n: pushes/pulls profile rows, falls back to legacy device_state if profile table missing/empty, tracks last sync time
- f: src/lib/db.ts, src/types/progress.ts
  a: edit
  n: BackupBundle v3 + profileSettings:<profileId> for favorites/savedWords/level
- f: src/store/useStore.ts
  a: edit
  n: hydrate/switch/persist load and save profile learning settings by stable profile id
- f: src/pages/Settings.tsx
  a: edit
  n: shows active synced profile id/name and last sync time; explains each profile is separate
- f: README.md, docs/CLOUD_SYNC.md
  a: docs
  n: documented optional device/profile sync, stable profile ids, no full auth/service-role keys
- f: src/lib/sync-profile.test.ts, src/lib/sync.test.ts, src/test/vocab-store.test.ts, src/test/app.test.tsx
  a: test
  n: profile row separation, stable ids, no service-role refs, disabled sync, switch isolation/mocks
- f: AGENTS.md, .ai/MAP.md, .ai/CONTINUATION.md
  a: docs
  n: refreshed cloud sync facts/map/state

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

seo: unchanged; no public route/metadata/sitemap changes this pass
map: updated because sync entry points and DB schema changed
next:
- No open split phase. Deploy migration before relying on profile rows in production; legacy device_state fallback remains until then.

risk:
- Supabase RLS remains temporary anonymous MVP per existing no-auth model; future auth should narrow policies with auth.uid().
- Existing tests still print React Router future-flag and jsdom act warnings while passing.
- Build still prints existing >500 kB main chunk warning.

audit_first:
- AGENTS.md
- .ai/CONTINUATION.md
- .ai/MAP.md
- git log --oneline -8
- docs/CLOUD_SYNC.md
- src/lib/sync.ts
- src/lib/db.ts
- src/store/useStore.ts
- supabase/migrations/0001_device_state.sql

avoid:
- remove/simplify features or routes
- use profile display name as storage identity; mix profile data; add service-role keys; expose secrets; weaken RLS
- invent translations/content; auto-split prose into vocabulary; make TR explanation text addable
- embed full song lyrics or full C1 markdown into source code
- verbose final chat; output only `done`/`devam` unless exception applies

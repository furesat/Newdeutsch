# Continuation State — Newdeutsch / DeutschWeg A1

## Last completed phase

2026-06-27 — Applied Gemini Code Assist vocabulary consistency follow-ups: SongStudy deck cards now use `safeVocabularyId(song.level, song.id, v.de)`, the vocabulary-tab star removal uses the exact matched favorite string, and dictionary toggle ID fallback now uses `e.moduleId ?? e.moduleTitle`.

## Current stable project status

* React + Vite + TypeScript PWA remains buildable.
* Static vocabulary validation passes.
* Full Vitest suite passes.
* Typecheck/lint and production build pass.
* No public route or metadata changed in the latest phase.
* No `public/sitemap.xml`, sitemap generator, or `robots.txt` exists; no new indexable route was added.
* SongStudy save/deck vocabulary IDs are aligned on the same song source (`song.id`) while SRS `moduleId` still keeps the song namespace (`song:${song.id}`).
* SongStudy vocabulary-tab unstar actions now remove the exact favorite entry matched by normalized song word, so article/format differences are handled more robustly.
* Store dictionary toggles now use a safe fallback source for generated vocabulary IDs when a dictionary entry lacks `moduleId`.

## Next phase

Optional schema enrichment or test-warning cleanup: add reviewed static ids/levels/types directly to A1/song content items if needed, and consider reducing remaining React Router future flag / async `act(...)` warnings without changing product behavior.

## Remaining phases

1. Optional schema enrichment: add static ids/levels/types directly to A1/song content items where it can be reviewed safely.
2. Optional cleanup: reduce remaining React Router future flag and async `act(...)` warnings if it can be done safely without changing product behavior.
3. Optional UX cleanup: consider a visible cleanup UI for invalid legacy vocabulary entries.

## Important files to read first

* `AGENTS.md`
* `.ai/CONTINUATION.md`
* `src/pages/SongStudy.tsx`
* `src/store/useStore.ts`
* `src/lib/vocabulary.ts`
* `src/features/music/glossary.ts`
* `src/components/ui/TappableText.tsx`
* `src/test/songs.test.tsx`
* `src/test/vocab-store.test.ts`

## Commands verified

* `npm run validate:vocabulary`
* `npm test`
* `npm run lint`
* `npm run build`
* `git diff --check`

## Known risks

* `TappableText` and SongStudy phrase matching intentionally use already-defined glossary/dictionary data only; do not invent phrases or translations.
* A1 lesson completion skips incomplete vocab for bulk SRS generation; direct `cardFromVocabItem` still throws for missing Turkish meanings.
* Unknown non-Turkish tokens can still open the disabled/missing-meaning word menu by design; obvious Turkish-character tokens are rendered as plain text.
* Existing tests still emit React Router future flag warnings and some async `act(...)` warnings, but tests pass.
* SPA route-level metadata and sitemap generation are still minimal.

## Do-not-do notes

* Do not invent Turkish translations.
* Do not auto-split all prose into vocabulary.
* Do not make Turkish translations addable vocabulary.
* Do not embed full song lyrics or full C1 curriculum content into source code.
* Do not expose Supabase/Azure secrets.

## Exact first step for the next agent

Read `AGENTS.md`, this continuation file, latest `git log --oneline -8`, then inspect `src/pages/SongStudy.tsx`, `src/store/useStore.ts`, and relevant tests before planning optional static id/type enrichment or further test-warning cleanup.

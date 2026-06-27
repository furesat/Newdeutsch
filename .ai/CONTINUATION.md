# Continuation State — Newdeutsch / DeutschWeg A1

## Last completed phase

2026-06-27 — Added a jsdom `window.scrollTo` mock in `src/test/setup.ts` so route-render tests no longer emit the jsdom not-implemented scroll warning.

## Current stable project status

* React + Vite + TypeScript PWA remains buildable.
* Static vocabulary validation passes.
* Full Vitest suite passes.
* Typecheck/lint and production build pass.
* No public route or metadata changed in the latest phase.
* No sitemap/robots files exist; no new indexable route was added.
* Test setup now mocks `window.scrollTo` for jsdom; remaining test noise is limited to React Router future flag warnings and async `act(...)` warnings.
* A1 lesson vocabulary saves now use central safe vocabulary IDs; lesson completion skips incomplete vocab before creating SRS cards.
* SongStudy saves/deck cards now use central safe vocabulary IDs and preserve display German when adding lyric words.
* SongStudy lyric lines now match existing multi-word song glossary/vocab entries as a single tappable phrase without inventing translations.
* Song glossary phrase matching helpers live in `src/features/music/glossary.ts`, not in the page component.

## Next phase

Optional schema enrichment or test-warning cleanup: add reviewed static ids/levels/types directly to A1/song content items if needed, and consider reducing remaining React Router future flag / async `act(...)` warnings without changing product behavior.

## Remaining phases

1. Optional schema enrichment: add static ids/levels/types directly to A1/song content items where it can be reviewed safely.
2. Optional cleanup: reduce remaining React Router future flag and async `act(...)` warnings if it can be done safely without changing product behavior.
3. Optional UX cleanup: consider a visible cleanup UI for invalid legacy vocabulary entries.

## Important files to read first

* `AGENTS.md`
* `.ai/CONTINUATION.md`
* `src/components/ui/TappableText.tsx`
* `src/components/WordActionMenu.tsx`
* `src/features/lesson/blocks.tsx`
* `src/pages/SongStudy.tsx`
* `src/content/course.ts`
* `src/content/c1-vocabulary.ts`
* `src/test/c1.test.tsx`
* `src/test/vocabulary-audit.test.ts`
* `src/lib/cards.test.ts`
* `src/features/music/glossary.ts`
* `src/test/setup.ts`

## Commands verified

* `npm run validate:vocabulary`
* `npm test`
* `npm run lint`
* `npm run build`
* `git diff --check`

## Known risks

* `TappableText` now matches existing multi-word dictionary phrases, but it intentionally does not invent phrases or split prose into new vocabulary.
* SongStudy now matches existing multi-word song glossary/vocab entries through `src/features/music/glossary.ts`, but only from already-defined `getSongGlossary(song)` data.
* A1 lesson completion now skips incomplete vocab for bulk SRS generation; direct `cardFromVocabItem` still throws for missing Turkish meanings.
* Unknown non-Turkish tokens can still open the disabled/missing-meaning word menu by design; obvious Turkish-character tokens are rendered as plain text.
* Existing tests still emit React Router future flag warnings and some async `act(...)` warnings, but tests pass. jsdom `window.scrollTo` is mocked in `src/test/setup.ts`.
* SPA route-level metadata and sitemap generation are still minimal.

## Do-not-do notes

* Do not invent Turkish translations.
* Do not auto-split all prose into vocabulary.
* Do not make Turkish translations addable vocabulary.
* Do not embed full song lyrics or full C1 curriculum content into source code.
* Do not expose Supabase/Azure secrets.

## Exact first step for the next agent

Read `AGENTS.md`, this continuation file, latest `git log --oneline -8`, then inspect `src/types/content.ts`, `src/content/modules/**`, `src/content/songs.ts`, and `src/test/vocabulary-audit.test.ts` before planning optional static id/type enrichment or further test-warning cleanup.

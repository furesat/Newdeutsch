# Continuation State — Newdeutsch / DeutschWeg A1

## Last completed phase

2026-06-27 — Corrected vocabulary coverage phase 1 after review feedback. Long education-document sentences are no longer treated as dictionary/tappable vocabulary phrases by default. Added `src/lib/lessonVocabulary.ts` as a shared helper for short learnable-pair filtering and current-lesson vocabulary collection. Added a desktop lesson vocabulary panel that shows only valid structured lesson words/short phrases with Turkish meanings.

## Current stable project status

* React + Vite + TypeScript PWA remains buildable.
* `npm run validate:vocabulary`, full Vitest suite, lint/typecheck, production build, and `git diff --check` pass.
* Existing test warnings remain: React Router future flag warnings and async `act(...)` warnings in route render tests.
* No public/indexable route or metadata changed.
* No `public/sitemap.xml`, sitemap generator, or `robots.txt` exists; no sitemap change was needed.
* `TappableText` still resolves known vocabulary/glossary hits only, but multi-word dictionary phrases are now limited by `isShortLearnablePair` so full lesson sentences do not become single addable vocabulary cards.
* Lesson pages now have a desktop “Ders kelimeleri” panel populated from explicit vocab blocks and short paired grammar-table entries only.

## Next phase

Continue reviewed vocabulary extraction for C1 markdown prose in `public/c1/modules.md` and `public/c1/reference.md`, comparing against `src/content/c1-vocabulary.ts` and adding only manually reviewed important words/phrases with natural Turkish meanings.

## Remaining phases

1. C1 markdown prose extraction: add reviewed structured vocabulary items for important terms in `public/c1/modules.md` and `public/c1/reference.md` that are still only prose.
2. A1 grammar/pitfall extraction: identify important German words inside Turkish explanatory markdown and add them to appropriate structured lesson vocabulary without making Turkish explanation text interactive.
3. Speaking phrase coverage: add Turkish translations or a structured model for A1 `SpeakingBlock.modelPhrases` before making them addable.
4. Song lyric coverage: review lyric-only important words against existing `song.vocab`/`glossary` and add only human-reviewed entries.
5. Optional UX: consider a mobile lesson vocabulary drawer if the desktop side panel is useful.

## Important files to read first

* `AGENTS.md`
* `.ai/CONTINUATION.md`
* `VOCABULARY_COVERAGE_REPORT.md`
* `src/lib/lessonVocabulary.ts`
* `src/content/course.ts`
* `src/components/ui/TappableText.tsx`
* `src/pages/LessonPage.tsx`
* `src/test/vocabulary-audit.test.ts`
* `src/content/c1-vocabulary.ts`
* `public/c1/modules.md`
* `public/c1/reference.md`

## Commands verified

* `npm run validate:vocabulary`
* `npm test`
* `npm run lint`
* `npm run build`
* `git diff --check`

## Known risks

* Do not auto-split arbitrary prose into vocabulary; this risks invented translations and false positives.
* Long full sentences should stay out of addable vocabulary unless deliberately reviewed as fixed phrases.
* C1 markdown prose still needs manual review beyond the existing structured C1 vocabulary list.
* A1 grammar explanations/pitfalls can mix Turkish explanations with German examples; only German terms with reviewed Turkish meanings should become interactive.
* Speaking model phrases currently lack explicit Turkish translations in the data model.
* Build still reports the existing large chunk warning for the main bundle.

## Do-not-do notes

* Do not invent Turkish translations.
* Do not save raw clicked text.
* Do not make Turkish translations or explanations tappable/addable.
* Do not embed full song lyrics or full C1 curriculum content into source code.
* Do not expose Supabase/Azure secrets.

## Exact first step for the next agent

Read `AGENTS.md`, this continuation file, latest `git log --oneline -8`, and `VOCABULARY_COVERAGE_REPORT.md`; then inspect `public/c1/modules.md`, `public/c1/reference.md`, and `src/content/c1-vocabulary.ts` to plan the next reviewed C1 prose extraction phase.

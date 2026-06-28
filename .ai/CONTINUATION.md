# AI Continuation State

## Last Completed Phase

2026-06-28 (f) — A1 speaking prompt/model count alignment. Addressed reviewer feedback from the A1 speaking translation PR. Updated the reviewed numeric speaking prompts so their `modelPhrases` align with prompt counts: m03 family intro covers 5 people via 4 phrases (parents count as two), m07 home description has 4 sentences, m07 furniture has 5 items, m08 neighbourhood has 5 places, m09 hobbies has 4 hobbies, m10 goals has 4 sentences including `denn`, and m11 body parts has 6 article-bearing items. Added a regression assertion in `src/test/speaking-block.test.tsx` for these counts. Lint, targeted speaking-block test, vocabulary validation, build, and `git diff --check` pass; build still reports the existing large chunk warning.

2026-06-28 (e) — Listening (Hören): dictation UX upgrade + audio gap-fill. The `dictation` type/renderer existed but was unused. Added a shared `AudioPrompt` (auto-play once + 🔊 listen + 🐢 slow 0.6×) in `ExerciseItem.tsx`, made dictation reveal Turkish after submit, added optional `FillBlank.audioText` to enable listening-cloze via the existing fill engine, and authored one dictation + one listening-cloze per A1 module m01–m13 from each module's own first two dialogue lines (no invented content; m14 is the exam-sim module, left as-is). Tests in `src/test/hoeren.test.tsx`; lint/test(104)/vocab/build pass. To add more: set `audioText` on a `fill` item, or add a `dictation` item to an exercise block.

2026-06-28 (d) — Free pronunciation scoring in lesson speaking blocks. New `src/lib/pronunciation.ts` (`levenshtein`, `similarity`, `scorePronunciation`) gives a 0–100 word-coverage score with Levenshtein-tolerant matching and per-word matched/missed detail off the Web Speech API transcript. `SpeakingBlockView` now has a per-phrase 🎤 button, % badge, per-word colour feedback and a retry hint; unsupported browsers (iOS Safari/Firefox) show a note and keep 🔊 playback. Music `pronScore` delegates to the shared engine. Tests in `src/test/pronunciation.test.ts`; lint/test(100)/vocab/build pass. User chose the FREE on-device path (no Azure phoneme assessment). NEXT FOCUS the user selected: Listening (Hören) exercises — expand dictation + gap-listening using existing Azure/Web TTS. That is the next phase to do on `devam`.

2026-06-28 (c) — A1 speaking model-phrase Turkish coverage. Added Turkish translations to every A1 `SpeakingBlock.modelPhrases` entry (all 42 arrays across `src/content/modules/m01..m14.ts`) using the existing inline `"Deutsch = Türkçe"` convention (same separator `C1Markdown`/`ExampleCell` already use). `SpeakingBlockView` (`src/features/lesson/blocks.tsx`) now splits on ` = ` and renders the German line (with TTS) plus a muted Turkish line; phrases without ` = ` still render plainly (backward compatible). These are full model sentences shown for reading/speaking practice — they are intentionally NOT added to the addable vocabulary pipeline. Test `src/test/speaking-block.test.tsx` verifies the DE/TR split renders and that no A1 speaking phrase is missing a Turkish translation. Lint/test(93)/vocab/build pass. This clears the remaining human-review vocabulary item; user explicitly authorized translating these simple A1 sentences.

2026-06-28 (b) — Cross-platform PWA install/update UX. Added `src/lib/pwa.ts`, `src/components/PwaPrompts.tsx` (SW registration via `virtual:pwa-register/react`, offline-ready toast, update prompt, Android/desktop install CTA, iOS Safari add-to-home instructions), `src/vite-env.d.ts`, mounted in `Layout`. `registerType` → `prompt`; manifest gained `id`/`dir`. Fixed iOS status-bar overlap (`black-translucent` → `default`). Verified in real Chromium (SW registrations = 1, offline toast shown) plus lint/test(91)/vocab/build. NOTE on the planned vocabulary phase: C1 reference (`reference.md`) section-5 vocab is already covered by `src/content/c1-vocabulary.ts` and is now addable through the new `/c1/reference` page, so explicit C1 table extraction is effectively done. The remaining A1 speaking-phrase coverage still requires human-reviewed Turkish translations and must NOT be auto-generated.

2026-06-28 (a) — Surfaced the previously orphaned C1 reference document. `public/c1/reference.md` was documented as runtime content but no code fetched or displayed it. Added `src/content/c1reference.ts` (loader/parser mirroring `c1.ts`), the `/c1/reference` page (`src/pages/C1Reference.tsx`) with search + collapsible `## BÖLÜM` sections rendered via `C1Markdown`, an entry link on the C1 curriculum page, the lazy route in `src/App.tsx`, and `src/test/c1reference.test.tsx`. The A1/C1 markdown content itself was reviewed and found structurally complete (no content was invented or changed). Lint, full test suite (88), vocabulary validation, and build all pass.

2026-06-27 — Added the common AI working protocol to the existing project handoff documentation. The root `AGENTS.md` was consolidated with verified repo-specific details instead of duplicating the long prompt verbatim, and this continuation file was refreshed for the next agent.

## Current Project Status

* React + Vite + TypeScript PWA.
* Package manager is npm with `package-lock.json`.
* Routing is an SPA in `src/App.tsx` using `react-router-dom`.
* Base SEO metadata is in `index.html`; PWA manifest metadata is configured in `vite.config.ts`.
* No route-level metadata manager, static sitemap, sitemap generator, or `robots.txt` exists.
* No public/indexable route was added in the latest phase.
* Latest phase changed A1 speaking lesson content, a targeted speaking-block regression test, and handoff docs.
* Lint/typecheck, targeted speaking-block test, vocabulary validation, build, and whitespace checks passed after the count-alignment update.

## Next Phase

No phase in progress — awaiting user direction. Recently completed: C1 reference page, cross-platform PWA, A1 speaking translations, free pronunciation scoring, and listening (Hören) dictation/audio gap-fill. Candidate next focuses discussed with the user: (a) extend Hören to C1 + more A1 coverage / a dedicated listening practice screen; (b) adaptive SRS + progress analytics; (c) writing feedback; (d) optional paid Azure phoneme assessment for iOS pronunciation. Lower-priority backlog below.

## Remaining Phases

1. C1 markdown prose extraction: add reviewed structured vocabulary items for important terms in `public/c1/modules.md` and `public/c1/reference.md` that are still only prose.
2. A1 grammar/pitfall extraction: identify important German words inside Turkish explanatory markdown and add them to appropriate structured lesson vocabulary without making Turkish explanation text interactive.
3. ✅ DONE (2026-06-28c) — Speaking phrase coverage: A1 `SpeakingBlock.modelPhrases` now carry inline `"Deutsch = Türkçe"` translations rendered by `SpeakingBlockView`. Kept display-only (not added to the addable pipeline) per the long-sentence rule.
4. Song lyric coverage: review lyric-only important words against existing `song.vocab`/`glossary` and add only human-reviewed entries.
5. Optional UX: consider a mobile lesson vocabulary drawer if the desktop side panel is useful.
6. Optional SEO/ops: if the app is intended for public indexing, design a sitemap/robots and route-level metadata strategy.

## Important Files

Read these first for the next vocabulary/content phase:

* `AGENTS.md`
* `.ai/CONTINUATION.md`
* `VOCABULARY_COVERAGE_REPORT.md`
* `src/lib/lessonVocabulary.ts`
* `src/content/course.ts`
* `src/content/c1-vocabulary.ts`
* `src/components/ui/TappableText.tsx`
* `src/pages/LessonPage.tsx`
* `src/test/vocabulary-audit.test.ts`
* `public/c1/modules.md`
* `public/c1/reference.md`

Read these for SEO/sitemap/deployment context:

* `index.html`
* `vite.config.ts`
* `src/App.tsx`
* `vercel.json`
* `netlify.toml`
* `.env.example`

## Commands Verified

* `npm run validate:vocabulary`
* `npm test`
* `npm run lint`
* `npm run build`
* `git diff --check`

## Known Risks

* Do not auto-split arbitrary prose into vocabulary; this risks invented translations and false positives.
* Long full sentences should stay out of addable vocabulary unless deliberately reviewed as fixed phrases.
* C1 markdown prose still needs manual review beyond the existing structured C1 vocabulary list.
* A1 grammar explanations/pitfalls can mix Turkish explanations with German examples; only German terms with reviewed Turkish meanings should become interactive.
* Speaking model phrases now carry inline `"Deutsch = Türkçe"` translations (rendered by `SpeakingBlockView`); they are display-only and intentionally excluded from the addable vocabulary pipeline.
* No sitemap/robots setup exists; this is technical debt if public indexing is desired.
* Route-level SPA SEO metadata is minimal.
* Existing test output may include React Router future flag warnings and jsdom async `act(...)` warnings.
* Build may report an existing large chunk warning for the main bundle.

## Do Not Do

* Do not invent Turkish translations.
* Do not save raw clicked text as vocabulary.
* Do not make Turkish translations or explanations tappable/addable.
* Do not auto-split prose into vocabulary without human review.
* Do not embed full song lyrics or full C1 curriculum content into source code.
* Do not expose Supabase or Azure secrets.
* Do not create duplicate systems when existing architecture can be extended.
* Do not skip SEO/sitemap checks in final reports.
* Do not silently continue to another phase after a task split; wait for `devam`.

## Required First Step For Next Agent

The next agent must first read:

1. `AGENTS.md`
2. `.ai/CONTINUATION.md`
3. latest `git log --oneline -8`
4. relevant source/content files for the requested phase

Only after reading these should the next agent plan or modify code.

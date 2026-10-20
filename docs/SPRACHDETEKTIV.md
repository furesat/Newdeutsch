# Sprachdetektiv

Original, self-contained DeutschDa detective game. Delivered on `codex/sprachdetektiv`; merge only on the owner's request.

## Entry and extraction

`/spiele` → catalog card → `/spiele/sprachdetektiv` → existing `GamePlay` lazy loader. All game code/content/styles/tests are in `src/features/games/sprachdetektiv/`. To port it, copy that directory and preserve its existing app imports: i18n, profile store, SpeakButton/tts, GameShell, shared sound engine and saveBest. Register its catalog record and lazy import. `pageMeta.ts` provides localized metadata inside the existing dynamic route. No new dependency, API, migration or external artwork is required.

## Play loop

Six original fictional cases: two A1, two A2, two B1. Each contains three witness/document clues, one deduction and one sentence-building task. The current clue is readable and optionally spoken through existing TTS. Meaning support is optional. Incorrect answers are explained and remain recoverable; incorrect options cannot be repeatedly clicked. The evidence notebook accumulates completed clues. The final sentence must be built from uniquely identified word tiles; duplicate, missing and incorrectly ordered tiles cannot pass.

Language targets: location/direction, Dativ, negation, separable verbs, time expressions, causal/conditional clauses and modal passive. B1 cases also practise distinguishing evidence from unsupported certainty. Learning content is German; instructions, support, feedback and grammar explanations are DE/TR/EN. CEFR labels describe the intended difficulty, not a certified assessment.

## Replay and progress

- All six cases are freely selectable; level filter and a Vienna-calendar daily focus offer entry points without locking content.
- Each run starts at 100. Each wrong answer deducts 10, with a minimum of zero; no timer or time penalty.
- Three stars at 90+, two at 60+, otherwise one completion star. This is a game score, not a language proficiency percentage.
- Replaying improves the stored best result instead of farming cumulative points. The hub best is the sum of the six best results (maximum 600).
- Recall mode hides the German sentence until the learner attempts recall. Lower-scoring completed cases appear first; “practise again” requeues the sentence. This is voluntary retrieval practice, not the app's scheduled SRS.
- Best results are device-local, profile-scoped and versioned at `deutschweg:sprachdetektiv:v1:<profileId>`. Unknown/corrupt records are discarded. Profile changes remount/reset the current session. No cloud/backup integration; unfinished sessions restart if the page is reloaded. Storage failures show a notice and allow session play. No global XP or SRS records are modified.

## UI and access

Midnight/amber investigation board, original lightweight SVG clue illustrations, paper evidence cards, optional synthesized audio respecting the existing game mute control. Native semantic buttons, visible keyboard focus, heading focus after transitions, live feedback, responsive layouts and reduced-motion support. Existing account/guest gates are inherited. Optional TTS availability/voice quality follows the app's existing implementation; no microphone, fake pronunciation score or new AI service.

## SEO

The game reuses `/spiele/:id`. Its localized title/description are selected by `getPageMeta`; it remains `noindex`. Existing robots and sitemap were checked; no sitemap entry is appropriate for an internal account game.

## Validation

- `npm run lint`: pass.
- `npm run build`: pass; game has its own lazy JS/CSS chunks. Existing large-chunk warning remains.
- Focused regression command: `npm test -- src/features/games/sprachdetektiv src/test/games-gluecksrad.test.tsx src/test/games-sound.test.ts src/test/page-meta.test.ts src/test/smoke.test.tsx`: 81 tests pass.
- New game tests: 14, including all six full five-stage flows, wrong-answer/word-order recovery, saved results, profile remount, DE/EN support and unavailable storage.
- Chromium real-component harness: first case completed, score survived reload; no page errors; no horizontal overflow at 390px TR and 320px DE/EN. Desktop board also checked at 1440px. TTS service quality and real iOS hardware audio were not asserted by the harness.
- Full unrelated asset-dependent suite was not run: the local source snapshot excludes binary course assets.

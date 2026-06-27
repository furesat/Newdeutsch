# Vocabulary Audit Report

Date: 2026-06-27

## Scope scanned in this pass

This first audit pass validates the app's structured, addable vocabulary pipeline:

* A1 lesson vocabulary blocks flattened through `getDictionary()`.
* Extra high-frequency vocabulary from `src/content/vocab.ts`.
* Song vocabulary exposed through `getSongDictionaryItems()`.
* Explicit C1 markdown/reference vocabulary tables extracted into `src/content/c1-vocabulary.ts`.
* Grammar examples, dialogue lines, reading texts with `textTr`, flashcards, matching/translation/dialogue/dictation exercises, and module tests that already have German↔Turkish pairs.
* Example sentence translation fields attached to dictionary vocabulary items.
* Runtime vocabulary validation and legacy saved-word normalization.
* Dictionary bulk/single add flows that create saved words and SRS cards.
* C1 markdown tappable rendering was checked so Turkish translation cells are not addable vocabulary buttons.

This pass still does **not** invent translations by splitting every German paragraph into individual words. It safely exposes existing German↔Turkish educational pairs as addable phrase vocabulary, then leaves true per-word C1/markdown expansion for later phases.

## Summary

| Metric | Count |
| --- | ---: |
| Total structured dictionary/addable vocabulary items scanned | 1427 |
| Valid complete items | 1427 |
| Missing Turkish translation | 0 |
| Missing CEFR level after normalization | 0 |
| Missing stable id after deterministic id generation | 0 |
| Duplicate generated stable ids | 0 |
| Missing example Turkish translation where example German exists | 0 |
| Existing paired education-document expressions added in prior pass | 419 |
| Explicit C1 markdown/reference vocabulary items added in this pass | 317 |
| C1 Turkish table cells made non-addable in this pass | validated by test |
| Suspicious entries found by current validator | 0 |

## Incomplete items

| File | ID | German | Current Turkish | Level | Problem | Suggested Fix |
| --- | --- | --- | --- | --- | --- | --- |
| _None found in structured dictionary vocabulary_ | — | — | — | — | — | — |

## Fixes made from bot review

| File | Problem | Fix |
| --- | --- | --- |
| `src/lib/vocabulary.ts` | Legacy saved words without `level` normalized to `undefined`, causing valid legacy words to be rejected. | Default legacy saved-word level to `A1` during normalization. |
| `src/store/useStore.ts` | Migration pruned legacy/desynced favorites whenever saved words existed. | Preserve favorites while still filtering invalid saved words. |
| `src/pages/Dictionary.tsx` | Single dictionary save could create an SRS card for an item without Turkish translation and throw. | Guard single-save flow before saving or creating cards. |
| `src/pages/Dictionary.tsx` | Bulk dictionary add could throw if any item lacked Turkish translation. | Filter bulk card creation to complete vocabulary items only. |
| `src/lib/vocabulary.ts` | German/Turkish equality check lowercased German with Turkish locale. | Use locale-neutral `toLowerCase()` comparison. |

## Validation added

`npm run validate:vocabulary` now runs `src/test/vocabulary-audit.test.ts`, which fails if structured dictionary/addable education vocabulary contains invalid required fields, duplicate generated stable ids, missing Turkish meanings, or missing Turkish translations for example sentences.

## Remaining audit phases

The requested full-project vocabulary audit remains broad. The completed phases now prevent data loss, validate static vocabulary, add all existing paired A1 education-document German↔Turkish expressions, and add explicit C1 markdown/reference vocabulary tables to the addable dictionary path.

Recommended next phases:

1. Audit lesson block and song-study tappable wrappers against the expanded dictionary.
2. Review C1 markdown prose for additional intended vocabulary that is not already in explicit tables; add only reviewed German→Turkish entries.
3. Add true per-word vocabulary expansion for education texts with reviewed Turkish meanings and optional explanations, rather than automatically splitting prose into unreviewed dictionary words.
4. Gradually enrich static `VocabItem` content with first-class `id`, `level`, and `type` fields if the content schema is expanded.

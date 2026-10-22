# Teacher review: `codex/goethe-b1-20-visual-exams` (read-only)

Reviewed 2026-10-21, branch head `f87309c` (one commit on top of `e34abaf`). Nothing was pushed to the branch; this file only records what a first teacher-reviewer found before the branch is merged. Package 26 of the education audit (docs/DEUTSCHDA_EDUCATION_AUDIT_2026-10-20.md).

## What was checked

- Test 1 read completely (all 30 reading and 30 listening items against their texts and clips).
- All 20 tests checked with scripts: answer-key position per item, verbatim copies of statements and correct options in the text or clip, how often texts and situations repeat across tests.

## Result

**Keys:** every key in test 1 is correct. Only one item position has the same key in all 20 tests: reading item 28, which is always b, with identical options. Option order otherwise varies.

**The main problem is not the keys but item quality and repetition.** As they stand, the 20 tests measure "find the same sentence" more than B1 reading and listening comprehension. After one or two tests a learner can answer large parts from memory.

| Finding | Evidence (all 20 tests) | Why it matters |
| --- | --- | --- |
| Listening part 4 ("Wer sagt was?") statements are word-for-word quotes from the clip | 160 / 160 | Matching a heard sentence is not comprehension; the real exam paraphrases |
| Reading part 1 "Richtig" statements copied verbatim from the blog | 64 / 191 | The blog also contains a list of the facts ("Unsere Redaktion hat … notiert"); the task becomes a search for the sentence |
| Reading part 2 / reading part 4 correct option or opinion = the case's `pro`/`con` sentence verbatim | 60 correct options; the same sentence repeated in several opinions | Same issue; distractors are often implausible ("Das Angebot soll private Geschäfte ersetzen") |
| Reading part 3: the "0 / no ad fits" situation is the same in every test ("kostenlose tierärztliche Behandlung …") | 20 / 20 | After one test learners know "0 = vet"; the hardest decision of the part disappears |
| Reading part 3 situations repeat | 25 distinct situations for 140 items; one appears in all 20 tests | Practice variants, not 20 independent tests |
| Reading part 5 (Hausordnung) and listening part 2 (guided tour) are the same text in every test | only city, topic, weekday, room number and price change | Answers to items 27–30 and 11–15 are memorised after the first test |
| Listening part 1: three of the five clip slots are identical in all tests (apart from topic and city) | slots 2, 3, 5 have one variant each | Same as above |

## Recommendation before merging

1. Keep the engine (clocks, plays, drafts, modular scoring, UI); the review found no problem there.
2. Rewrite statements and correct options as paraphrases (different words, same meaning), never as copies of the source sentence.
3. Give each test its own Hausordnung, tour, part-1 clips and its own no-match situation; or reduce the claim to what exists ("20 practice variants on 20 topics", not "20 tests").
4. Make distractors plausible: each should match a detail of the text but contradict the question.
5. Add guard tests for points 2–3 (e.g. no correct option or Richtig statement appears verbatim in its source; no reading part 5 / listening part 2 text repeats across tests).
6. A human German teacher should read at least two complete tests after the rewrite.

Until then the branch should not be merged as "20 B1 mock exams". The landing count (49 = 6 A1 + 23 A2 + 20 B1) would also overstate what learners get.

## Follow-up (2026-10-22)

The owner asked for the rewrite. The engine was ported unchanged; the generated content was replaced by hand-written tests (two per PR, starting with tests 1–2) under the rules above, guarded by src/test/goethe-b1-content.test.ts. See docs/GOETHE_B1.md. The Codex branch was not changed.

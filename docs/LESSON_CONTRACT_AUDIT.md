# Lesson contract spot check (audit §3.6)

Source: `docs/DEUTSCHDA_EDUCATION_AUDIT_2026-10-20.md` §3.6 (12-point lesson contract) and §10.3 item 1 (sample of A1/A2/B1 lessons and C1 chapters).
Date: 2026-10-26. Reviewer: AI, before a human German teacher. Counts come from a script over `TYPED_COURSES` and `public/c1/modules.md`; nothing was rewritten in this pass.

## Sample

| Lesson | Min | Blocks (in order) | Vocab | Speakers | Reading words / questions | Exercise items |
|---|---:|---|---:|---:|---|---:|
| A1 m01-l1 Selamlaşma | 9 | vocab ×3, grammar, dialogue ×2, reading, exercise, speaking, flashcards, culture, task, Pekiştirme | 28 | 4 | 24 / 3 | 19 (no `speak`) |
| A1 m07-l2 Mobilya | 8 | vocab ×2, grammar, dialogue, reading, exercise, speaking, flashcards, culture, task, Pekiştirme | 33 | 2 | 30 / 2 | 16 |
| A1 m14-l1 Karma tekrar | 12 | vocab, reading, exercise, flashcards, task, Pekiştirme | 17 | 0 | 29 / 3 | 28 |
| A2 a2-m01-l1 Perfekt | 10 | vocab, grammar, dialogue, reading, exercise, speaking, task, Pekiştirme | 10 | 2 | 49 / 2 | 17 |
| A2 a2-m06-l2 dass | 11 | vocab, grammar, dialogue, reading, exercise, speaking, culture, task, Pekiştirme | 9 | 2 | 52 / 2 | 17 |
| A2 a2-m12-l3 Davet | 10 | vocab, grammar, dialogue, reading, exercise, speaking, task, Pekiştirme | 10 | 2 | 56 / 2 | 17 |
| B1 b1-m02-l2 Anschreiben | 14 | vocab, grammar, dialogue, reading, exercise, speaking, culture, task, Pekiştirme | 9 | 2 | 88 / 2 | 17 |
| B1 b1-m07-l1 Konjunktiv II Verg. | 14 | vocab, grammar, dialogue, reading, exercise, speaking, task, Pekiştirme | 9 | 2 | 105 / 2 | 17 |
| B1 b1-m13-l2 Tekrar + Hören | 16 | vocab, grammar, dialogue, reading, exercise, speaking, task, Pekiştirme | 8 | 2 | 87 / 2 | 18 |
| C1 chapters 1, 7, 14 | — | per lesson: reading choice, listening choice, writing, speaking, transfer; per chapter 3 final tasks | — | — | — | — |

Course averages: A1 19.8 vocab entries and 8.4 min per lesson; A2 10.0 / 10.5; B1 9.6 / 14.2; English A1 11.7 / 10.1. About 30 % of A1–B1 exercise items carry an explanation or hint (A1 220/712, A2 230/670, B1 202/679).

## The 12 points

✓ = met in every sampled lesson · ◐ = partly · ✗ = missing.

| # | Contract point | A1–B1 | C1 | What exists / what is missing |
|---|---|:-:|:-:|---|
| 1 | Real communication goal | ✓ | ✓ | `canDo` per lesson, objective ids in `src/lib/objectives.ts` |
| 2 | Prerequisites | ◐ | ◐ | objectives link only to the previous lesson; the lesson does not say which words/structures it assumes |
| 3 | Comprehensible input | ◐ | ✓ | dialogue + reading in every lesson except review m14-l1; A2/B1 dialogues always have 2 speakers, all audio is TTS (§3.2 risk) |
| 4 | Comprehension before the answer | ◐ | ✓ | `ReadingQuestions` asks first, then reveals; only 2–3 questions per text, all detail questions (no gist, intent or opinion item) |
| 5 | Focused explanation | ✓ | ✓ | one grammar block per lesson; review lessons rely on earlier ones |
| 6 | Supported practice | ✓ | ✓ | exercise block with hints on demand, warm-up |
| 7 | Own production | ◐ | ✓ | `WritingTask` and `SpeakOwn` collect the learner's text/recording; scoring is self-check only (AI feedback optional, labelled estimate) |
| 8 | Error correction with reason | ◐ | ◐ | spot items + Hata Defteri; ~70 % of items give only right/wrong without a reason |
| 9 | Transfer to an unseen task | ◐ | ✓ | A1–B1: every sampled `task` prompt already sets a new, personal context (own room, a neighbours' invitation, an Anschreiben for an imagined advert, an e-mail to a friend moving to your city), but it is self-checked in the same lesson; the only objectively checked transfer is the Hata Defteri item after a fixed mistake. C1: transfer activity per lesson |
| 10 | Delayed check | ✓ | ◐ | SRS, warm-up from earlier lessons, Hata Defteri spacing; C1 has no warm-up |
| 11 | Evidence vs. self-report | ✓ | ◐ | A1–B1: `LearningEvidence` keeps first try, help and self-report apart. C1: original writing, revisions and self-checks are separate, but choice retries replace earlier results (`saveC1Activity`) and help history is not saved |
| 12 | Accessible alternative | ◐ | ◐ | typed fallback for `speak`, written fallback for speaking; manual screen-reader / keyboard pass not run (docs/ACCESSIBILITY.md) |

## Findings to decide with a teacher

1. **Load in early A1 lessons.** m01-l1 lists 28 vocabulary entries plus 19 exercise items in an estimated 9 minutes, m07-l2 33 entries in 8 minutes. The audit (§3.1) suggests 3–7 core expressions actively, the rest receptive. Changing this moves card ids across modules, so it waits for a teacher decision (already on the TEACHER_REVIEW list).
2. **estMinutes look low.** A lesson with 12–13 blocks and 16–19 items will rarely take 8–9 minutes. Measure with real learners before changing the numbers.
3. **Transfer is self-checked in A1–B1 (point 9).** The existing `task` prompts already ask for new-context production — do not add duplicate tasks. What is missing is an objectively checked transfer: e.g. one short item in the next lesson's warm-up or the module test that uses the same can-do in a different situation. Needs teacher-written items.
4. **Reading questions are detail-only (point 4).** Add one gist or intent question per text (A2/B1 first). Content work, can be done lesson by lesson with the existing `questions` field.
5. **Feedback reasons (point 8).** 70 % of items lack an explanation. Highest value: translate and fill items in module tests, where wrong answers are most frequent.
6. **Input variety (point 3).** Every A2/B1 dialogue has two speakers; roadmap item 24 (reading/listening variety) covers this.
7. **m01-l1 has no `speak` item** in its Pekiştirme block, unlike m07-l2 and all A2/B1 samples. Small content gap.
8. **C1 first tries are overwritten (point 11).** A wrong choice followed by a correct retry keeps only the retry. Storing the first answer next to the latest one would make C1 comprehension evidence comparable with A1–B1.

None of these is a key error; the earlier key and accepted-answer passes (TEACHER_REVIEW.md) stay valid.

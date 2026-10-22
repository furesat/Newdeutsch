# Goethe B1 practice exams

Original adult B1 practice exams at `/exam?mode=goethe-b1`. Fictional people, places and texts; not official papers, no Goethe endorsement, no certification.

## Origin

The engine (clocks, drafts, scoring, UI) comes from Codex's branch `codex/goethe-b1-20-visual-exams` (PR #192). Its 20 tests were generated from one template; the teacher review (docs/GOETHE_B1_BRANCH_REVIEW.md) found copied answers and repeated texts. The content is therefore rewritten by hand from Codex's topics and blog ideas (all 20 tests). The Codex branch itself is not changed.

## Content rules (guarded by src/test/goethe-b1-content.test.ts)

- Correct options, "Richtig" statements and "Wer sagt was?" statements are paraphrases: none shares six consecutive words with its text or script.
- Ad situations do not copy their ad.
- Every reading text, listening script, ad, no-match situation, writing task, planning task and presentation topic is used in one test only.
- Keys use every position; each test has Ja and Nein opinions; each speaker in Hören Teil 4 has at least two statements; the no-match situation moves between tests.
- In Hören Teil 4 no speaker agrees with another ("Da stimme ich zu", "Das stimmt") on a point that is an item: otherwise the statement fits two people.
- Distractors take a real detail from the text and contradict the question (checked by reading, not by test).
- Layout follows the official B1 model paper (private branch docs/goethe-sources: b1_modellsatz_erwachsene.pdf, B1_Uebungssatz_Erwachsene.pdf): official instruction wording, a situation sentence where the paper has one (Lesen 3–5, Hören 2–4), a worked example 0 (Lesen 1–4, Hören 4), blog title line + date, press texts with a source line and a first "In diesem Text geht es …" item, ads with a contact line and named people in the situations, letters signed "Name, Alter, Ort". Official texts and questions are never copied.
- Vocabulary: questions and options are checked offline against the Goethe A1/A2/B1 word lists (same private branch; the lists are not committed to main). Words outside the lists stay only in texts where the context explains them; names, places and transparent compounds are fine.

## Audio and transcripts

- Hören Teil 3 and 4 scripts are written as `Name: …` turns. `src/lib/dialogueTurns.ts` splits them; `src/features/goethe/audio.ts` reads each speaker with an own Azure voice (gender from `speakerGender`, else from their lines), labels are not spoken, the next turns are prefetched. Single-speaker clips keep one voice. Guarded by src/test/goethe-dialogue-voices.test.ts (every B1 speaker has a known gender).
- Revealed transcripts show one turn per line; model letters keep salutation and closing on their own lines.

## Content files

- `src/content/goetheB1Build.ts`: types and `buildB1(spec)`; ids `b1-<n>-l<k>` / `b1-<n>-h<k>`, answer = index of the option as written.
- `src/content/goetheB1TestNN.ts`: one hand-written test each.
- `src/content/goetheB1.ts`: the list of tests.
- Photo: `public/images/goethe-b1/scenarios.webp` (4×5 atlas from the Codex branch). Test 1 uses cell 0 (home office), test 2 cell 1 (cycling). Later tests use the cell that matches their topic or no photo.

## Format (structure from the official model only)

| Module | Format | Timer | Practice scoring |
| --- | --- | --- | --- |
| Reading | 5 parts, 6/6/7/7/4 items: blog R/F, two articles a/b/c, 7 situations to 10 ads with one "0", 7 opinions Ja/Nein, rules a/b/c | 65 min | 30 items scaled to 100; 18 correct = 60 |
| Listening | 4 parts, 10/5/7/8 items: 5 short clips (R/F + a/b/c), guide, conversation R/F, 3-speaker attribution | 40 min | 30 items scaled to 100 |
| Writing | Informal email, forum opinion, formal email; about 80/80/40 words | 60 min | Self-rated; labelled estimate |
| Speaking | Joint planning, topic presentation, feedback and questions | 15 min preparation + exam window | Self-rated; labelled estimate |

Each module needs 60/100 on its own. Self-ratings are not examiner decisions. Audio is synthetic speech with one voice per clip (dialogues are not voiced per speaker yet).

References: https://www.goethe.de/pro/relaunch/prf/materialien/B1/b1_modellsatz_erwachsene.pdf, https://www.goethe.de/de/spr/prf/pes.html

## Still for a human teacher

- Read both tests in full (level, naturalness, Austrian vs. German usage) before more tests are added on the same pattern.
- Listening dialogues and discussions are read by one voice.

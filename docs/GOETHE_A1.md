# Goethe A1 preparation

Entry: **Exams → Goethe-Zertifikat A1**, or `/exam?mode=goethe-a1`.
This is an original independent adult **Start Deutsch 1** practice test. It uses the exam's task structure, not its copyrighted questions, recordings or branding.

## Format references

- [Official adult model, February 2024](https://www.goethe.de/pro/relaunch/prf/materialien/A1_sd1/sd_1_modellsatz.pdf)
- [Official administration rules, January 2025, German/English](https://www.goethe.de/resources/files/pdf347/dfb-2025_01-start-deutsch-1_englisch.pdf)
- [Official practice hub](https://www.goethe.de/ins/de/de/prf/prf/gzsd1/ueb.html)

| Section   | Time             | Original tasks                                                                            | Raw maximum |
| --------- | ---------------- | ----------------------------------------------------------------------------------------- | ----------- |
| Hören     | about 20 minutes | 6 a/b/c dialogues (twice), 4 true/false announcements (once), 5 a/b/c messages (twice)    | 15          |
| Lesen     | about 25 minutes | 5 statements on two messages, 5 paired adverts, 5 statements on notices                   | 15          |
| Schreiben | about 20 minutes | 5 form fields, a letter of about 30 words covering 3 points                               | 15          |
| Sprechen  | about 15 minutes | introduce/spell/give a number, ask/answer on 2 topics, make/respond to 2 picture requests | 15          |

Written time is 65 minutes without a pause, with the first 20 assigned to listening. Reading and writing share the remaining 45. The oral part starts separately, without a preparation timer. The real oral examination involves up to four candidates and two examiners; this app uses a solo partner simulation.

## Behavior

- Timed mode: a fixed 20-minute listening track, unscored examples, reading pauses, automatic 2/1/2 repetitions, no manual extra replay. Audio starts after a ten-second question-reading window. Each slot has a deadline; slow/failed audio cannot extend it. Reloading or returning after leaving the page marks interrupted listening; consumed play counts persist. Keep the tab open.
- Synthetic German audio uses the existing `/api/tts` proxy with device German speech fallback. No new backend endpoint, service key, dependency or speech upload. The audio check must be completed and acknowledged before starting timed listening. A failed track does not earn a consumed play until playback starts.
- Practice mode: no timer or automatic expiry, unrestricted replay. All four sections are available immediately; Hören/Lesen have direct 15-question selectors, Sprechen has five direct card buttons, and both writing tasks are open together. Answers remain editable when moving between sections; no written submission is needed before speaking. A single confirmed finish opens self-assessment. Legacy oral-ready/oral practice drafts reopen in this free-navigation mode. Solution keys and scored transcripts stay hidden until finishing/results; unscored example solutions are available.
- The answer sheet shows answered/blank tasks and supports revising answers before written submission. A confirmation explains that submission locks them. Wall-clock deadlines survive reloads/background tabs; expired input events cannot change answers.
- Twenty-five pairs of generated adverts (test 1 and tests 3–6) are displayed as two readable cards, stacked on phones, with full German text alternatives and a native zoom dialog. Test 2 uses its existing text adverts. Emails, public notices, the form and speaking cards use legible native document layouts; additional request cards reuse line icons/clear object SVGs. No glossary/translation controls appear in the exam.
- Optional recordings reuse `useTimedRecording`. Playback remains available through self-assessment in the open session. Recordings are not persisted or sent to a server; unmount/profile change/restart releases microphone and object URLs.
- Drafts and ten recent estimates live inside existing profile `Progress.goetheA1`; existing JSON/cloud backup settings therefore apply to text answers. Existing profile reset/deletion handles the same progress namespace. Old drafts are validated before restoration; delayed callbacks cannot write to another profile. Estimates are kept separate from curriculum quiz scores and do not award module-test badges or quiz XP.

## Assessment

Hearing, reading and five form fields are automatic. Letter content uses 0/1.5/3 per point plus 0/0.5/1 for form. The letter raw score is rounded to whole points. Speaking uses full/half/zero for the introduction round (including spelling/number) and each combined question/answer or request/response round: 3/1.5/0. Parts total 3/6/6.

Writing and speaking replace examiner assessment with an explicitly labelled **self-assessed estimate**. Empty letters and unperformed oral rounds earn zero even if rated full. All nine criteria must be assessed before calculating a result. The four raw scores are multiplied by 1.66 and the final sum is rounded; at least 60/100 plus participation in every section is needed for an estimated pass. Results show each section, form solutions, listening transcripts, explanations and example writing/speaking answers.

## Assets and maintenance

Final assets: `public/images/goethe-a1/lesen-{06-kurse,07-arbeit,08-wohnung,09-fahrt,10-musik}.webp` (about 500 KB total) plus 20 pairs `test-0{3,4,5,6}-*.webp` (about 1.6 MB together). Only reading Teil 2 requires new raster assets. Generated with the built-in imagegen tool, inspected for text/number accuracy, then format-converted to WebP at quality 88 without resizing or rewriting the images. No human likeness was needed.

`docs/goethe-a1-image-prompts.json` records the exact prompt template and advertisement text. Question data and accessibility alternatives are in `src/content/goetheA1.ts`. UI chrome has complete TR/DE/EN copy in the isolated feature dictionary, following existing `useLang()` without editing the shared dictionaries. Exam tasks remain German.

No new route was added: `/exam` already has route metadata and is in the sitemap. The query selects a lazy-loaded feature. Robots/sitemap were checked; no personal/noindex routes were added.

## Mock tests and mistakes notebook

- Six original mock tests (`src/content/goetheTests.ts` → `GOETHE_TESTS`). Test 1 = `TEST_01` in `goetheA1.ts`; tests 2–6 = `goetheA1Test0{2,3,4,5,6}.ts`. Four additional models follow the adult Start Deutsch 1 structure: 6/4/5 hearing, 5/5/5 reading, five form fields, a three-point letter, and 1/2/2 oral rounds. New model question ids use c/d/e/f prefixes and never collide. A new test is a new `GoetheTest` file added to `GOETHE_TESTS`.
- Attempts and history store `testId`; older drafts without it load as test 1.
- Reading Teil 2 adverts without an image file are shown as two HTML advert cards (`imageText`, blocks split by a blank line).
- On finishing, wrongly answered Hören/Lesen questions are saved to the Hata Defteri (`/mistakes`) as multiple-choice items. Listening items keep the audio script for replay; reading items keep the text.

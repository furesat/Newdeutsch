# Original visual Goethe-format B1 practice

20 new adult B1 practice exams at `/exam?mode=goethe-b1`. Independent original fictional scenarios, not official papers, Goethe endorsement, certification or psychometrically equated tests. A1 and A2 keep their own engines and existing draft formats.

## Format references

Only structural information and scoring criteria were used. Official questions, texts, photographs, example responses and audio were not copied.

- https://www.goethe.de/pro/relaunch/prf/materialien/B1/b1_modellsatz_erwachsene.pdf
- https://bfu.goethe.de/b1_mod/lesen.php
- https://bfu.goethe.de/b1_mod/hoeren.php
- https://bfu.goethe.de/b1_mod/schreiben.php
- https://bfu.goethe.de/b1_mod/sprechen.php
- https://www.goethe.de/de/spr/prf/pes.html

| Module | Format | Timer | Practice scoring |
| --- | --- | --- | --- |
| Reading | 5 parts, 6/6/7/7/4 items: blog R/F, two articles a/b/c, 7 situations to 10 ads with one 0/no match, 7 opinions yes/no, instructions a/b/c | 65 min | 30 items scaled and rounded to 100; 18 correct = 60 |
| Listening | 4 parts, 10/5/7/8 items: 5 short clips with 2 questions each, guide, conversation R/F, 3-speaker attribution | 40 min | 30 items scaled and rounded to 100 |
| Writing | Informal email, opinion contribution, formal email; about 80/80/40 words | 60 min | Self-rated fulfilment/coherence/vocabulary/structures; task maxima 40/40/20; empty response or zero fulfilment contributes 0 |
| Speaking | Joint planning, A/B topic choice with 5 presentation cards, partner feedback and questions | 15 min preparation + approximately 15 min paired-exam window | Coarse self-assessment estimate: planning 28, presentation 40, feedback/questions 16, pronunciation 16 |

Each module requires 60/100 separately. Scores do not compensate across modules; no misleading overall B1 pass. Subjective scores remain unassessed until every relevant rating is chosen. These self-ratings are not official examiner decisions.

## Content and visuals

`src/content/goetheB1Cases.ts` contains 20 distinct authored cases. `src/content/goetheB1.ts` constructs recurring exam task patterns from those cases: 1,200 objective question IDs, 60 writing tasks, 20 planning tasks, 40 presentation topic choices, partner examples and follow-up prompts. The advert corpus is intentionally reused in different ten-ad combinations; these are practice variants. There are 160 distinct listening scripts (8 per test), including topic-specific information and speaker attribution. The reading/argumentation cases cover work, transport, neighbour help, learning, environment, culture, food, volunteering and other everyday contexts.

Printed blog/article/email/advert documents reuse `A2Document` with its narrowed document-only prop contract. Text stays selectable, legible and accessible. Photos are supporting illustrations, not information required to solve a question. One 4-column × 5-row atlas supplies 20 appropriate photographs. `B1Photo` shows the matching cell using CSS; the source image is never cropped or edited. A text alternative remains available if loading fails.

`public/images/goethe-b1/scenarios.webp`: 1254×1254, 366330 bytes. Converted from the generated PNG without visual edits. The existing PWA image exclusion/runtime cache applies; the atlas is not precached. No new application dependencies.

### Built-in image prompt

`image_gen.imagegen`, transparent background false. Square documentary photo atlas, exact 4 columns and 5 rows, 20 equal landscape cells of 5:4 ratio, no gutters/borders/labels/readable text/logos/brands/flags/watermarks. Row order:

1. Home-office adult, city cycling commuter, neighbours sharing a drill, German study on a train.
2. Toaster repair café, riverbank litter volunteers, vegetables in a reusable container, computer help across generations.
3. Balcony vegetable garden, museum visitors, apartment moving boxes, vegetarian kitchen tasting.
4. First aid on a mannequin, textbook exchange, library project planning, reading to children.
5. Neighbourhood choir, shift planning on a blank board, dog walking at a shelter, hikers consulting a map.

Natural European settings, candid 35mm documentary look, realistic anatomy/materials, distinct light/settings, subjects centred in each cell. Every cell visually checked against its case; mobile and desktop captures inspected.

## Runtime and persistence

- `src/lib/goetheB1.ts`: independent module clocks, absolute deadlines, preparation phase, answer locks, shared clip playback counters, draft/history validation and separate scores.
- `src/features/goethe/GoetheB1.tsx`: untimed practice or timed module, last practice tab and draft resume, topic choice, preparation notes, local recordings, estimated rubric, result history, wrong answered items to the existing mistakes notebook.
- `Progress.goetheB1` and `saveGoetheB1(profileId, ...)`: existing profile progress/IndexedDB persistence and generic backup/sync structure. Stale profile writes rejected. No database or auth schema change.
- One short listening clip owns both questions and one shared 2-play counter. B1 consumes a play once playback actually starts; a pre-playback failure displays a translated retry message without consuming allowance. Practice is unlimited. Transcript/model reveal is hidden during timed answering; available after submission. Submission is irreversible inside the attempt. Content is locked, subjective self-rating remains possible afterward.
- Speaking recordings reuse `useTimedRecording`, with 3/3/2-minute limits, mic cleanup, URL revocation and no upload. Blobs exist only in the open component, never in progress, backup or cloud. A partner sample supports solo rehearsal; this does not reproduce an actual live paired exam.
- Audio reuses the existing TTS/device fallback via extracted `PlayButton`. It is synthetic speech, not studio recordings. The listening timer does not claim to reproduce the official recording's pause-by-pause pacing. Live Azure/production audio provider operation was not tested here.
- Guest access remains limited to A1 mock 1. Existing auth/guest/RLS behaviour retained.
- All new interface copy is TR/DE/EN; exam content remains German. Exact landing count: 49 = 6 A1 + 23 A2 + 20 B1. `/exam` metadata and landing text cover A1/A2/B1; existing canonical, sitemap and robots stay applicable. No new indexable path.

## Verification

Content/format/IDs, matching uniqueness, scoring boundaries, subjective zero/unassessed cases, clocks/preparation/expired reload, shared play allowance, malformed drafts, history cap, profile guards, submission locks, image fallback, new test and draft resume, A1/A2 regression, profile sync and page metadata tests passed. Production build passed with the existing large-chunk warning.

Chromium UI check, 390×844 and 1280×900: test 20 photograph loaded; written draft and last tab survived reload through actual IndexedDB; timed reading disabled other modules; submitted answers locked; history survived reload; English UI and desktop page rendered without page errors. Screenshots inspected after the existing card entrance animation. No production API credentials used, and microphone hardware/cloud audio were not end-to-end verified.

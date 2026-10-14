# Original visual A2 exams 4–23

20 new adult practice exams extend the existing three exams. Original German text only. Independent Goethe-format training, not official Goethe papers or certification. Format references: https://www.goethe.de/pro/relaunch/prf/materialien/A2/A2_Modellsatz_Erwachsene.pdf and https://bfu.goethe.de/a2_mod_2MX5/hoeren.php . No official questions, images or recordings copied.

- Registry: `src/content/goetheA2.ts`; bank: `src/content/goetheA2Expansion.ts`.
- Each test: 20 reading questions in four parts; 20 listening questions in four parts; two writing tasks (20–30 / 30–40 words); three speaking tasks.
- Reading: original newspaper stories, floor directories, emails, six ads with exactly one no-match situation.
- Listening: ten short scripts, one nine-picture matching conversation, one topic-specific interview. 240 distinct scripts in the new bank. Existing TTS/device fallback provides audio, not studio recordings. Existing exam play limits and unlimited practice apply.
- Printed document layouts use selectable German text for spelling accuracy, access and responsive reading. The shared nine-photo activity board is AI-generated, providing actual answer stimuli in listening part 2. Labels a–i match image cells.
- Asset `public/images/goethe-a2/activities.webp`: 1254×1254, 277056 bytes, converted from generated PNG without cropping. Not precached. Board intentionally reused; dialogue assignments vary.
- The typed case bank constructs recurring task patterns from different original stories and scenarios. Practice variants are not psychometrically equated or Goethe-validated exams. Writing/speaking scores remain self-assessed estimates.
- Existing profile drafts/history/timing/recording/optional AI/guest restrictions reused. The A2 phase brought the count to 29 (6 A1 + 23 A2); the B1 follow-up brings it to 49.

## B1 follow-up complete

The requested 20 original B1 practice exams and independent modular engine are documented in `docs/GOETHE_B1.md`. The current landing count is 49 (6 A1 + 23 A2 + 20 B1). A1/A2 draft compatibility is retained. Never merge a new PR until explicitly requested.

## Image generation

Built-in `image_gen.imagegen`, transparent background false. Prompt: one square precise 3×3 board of nine equal documentary photographs, edge-to-edge, no gutters/borders/text. Row order: two adults cycling on a riverside path; three adults cooking vegetables in a home kitchen; one adult swimming in an indoor pool; two mountain hikers with backpacks; an adult reading in a library; an adult playing acoustic guitar; two adults planting flowers; adults viewing paintings in a museum; adults partner dancing in a studio. Activities unmistakable and distinct, natural realistic European settings, accurate hands/bodies, authentic soft light, no advertising, readable text, brands, logos, flags or watermarks. Output visually inspected against all nine descriptions.

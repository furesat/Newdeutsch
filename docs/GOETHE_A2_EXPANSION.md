# Original visual A2 exams 4–23

20 new adult practice exams extend the existing three exams. Original German text only. Independent Goethe-format training, not official Goethe papers or certification. Format references: https://www.goethe.de/pro/relaunch/prf/materialien/A2/A2_Modellsatz_Erwachsene.pdf and https://bfu.goethe.de/a2_mod_2MX5/hoeren.php . No official questions, images or recordings copied.

- Registry: `src/content/goetheA2.ts`; bank: `src/content/goetheA2Expansion.ts`.
- Each test: 20 reading questions in four parts; 20 listening questions in four parts; two writing tasks (20–30 / 30–40 words); three speaking tasks.
- Reading: original newspaper stories, floor directories, emails, six ads with exactly one no-match situation.
- Listening: ten short scripts, one nine-picture matching conversation, one topic-specific interview. 240 distinct scripts in the new bank. Existing TTS/device fallback provides audio, not studio recordings. Existing exam play limits and unlimited practice apply.
- Printed document layouts use selectable German text for spelling accuracy, access and responsive reading. The shared nine-photo activity board is AI-generated, providing actual answer stimuli in listening part 2. Labels a–i match image cells.
- Asset `public/images/goethe-a2/activities.webp`: 1254×1254, 277056 bytes, converted from generated PNG without cropping. Not precached. Board intentionally reused; dialogue assignments vary.
- The typed case bank constructs recurring task patterns from different original stories and scenarios. Practice variants are not psychometrically equated or Goethe-validated exams. Writing/speaking scores remain self-assessed estimates.
- Existing profile drafts/history/timing/recording/optional AI/guest restrictions reused. Landing exact exam count becomes 29 (6 A1 + 23 A2).

## Remaining requested phase: B1, 20 exams

B1 has a course but no Goethe exam engine. Implement B1 modular structure rather than relabelling A2. Inspect official adult format, `Exam.tsx`, profile progress/backup/guest access. Add original reading/listening/writing/speaking banks, module timing/scoring, TR/DE/EN UI, visual documents, and content/persistence/accessibility/browser checks. Preserve A1/A2 drafts. Never merge until explicitly requested. AGENTS.md's task-splitting rule requires a stable completed phase before continuing.

## Image generation

Built-in `image_gen.imagegen`, transparent background false. Prompt: one square precise 3×3 board of nine equal documentary photographs, edge-to-edge, no gutters/borders/text. Row order: two adults cycling on a riverside path; three adults cooking vegetables in a home kitchen; one adult swimming in an indoor pool; two mountain hikers with backpacks; an adult reading in a library; an adult playing acoustic guitar; two adults planting flowers; adults viewing paintings in a museum; adults partner dancing in a studio. Activities unmistakable and distinct, natural realistic European settings, accurate hands/bodies, authentic soft light, no advertising, readable text, brands, logos, flags or watermarks. Output visually inspected against all nine descriptions.

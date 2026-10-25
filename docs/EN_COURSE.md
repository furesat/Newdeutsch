# English-medium course (Deutsch da! for English speakers)

Not a translation of the Turkish course: lessons are written for English speakers (cognates, false friends,
der/die/das and cases English lacks, verb endings English lost, verb-second word order).

## Architecture
- `Course.lang` ('tr' default | 'en'); in EN courses the `tr` fields carry the **English** meaning.
- `src/content/en/` → `COURSE_EN_A1` (id a1-en, modules `en-mNN`), in `TYPED_COURSES`, **not** in `getDictionary()` (Turkish dictionary).
- Course language = profile-scoped `settings.courseLang` ('tr' | 'en', default tr), independent of the UI language;
  chosen in Onboarding (step 1) and Settings → Kurs dili (`src/features/course/CourseLangPicker.tsx`).
- `courseForLevel(level, lang)` falls back to the Turkish course where no EN course exists (`hasCourseInLang`);
  `contentLangOf(moduleId)` decides title/text language on module pages. Progress stays per lesson id, so each course keeps its own.
- Guests: first 3 lessons of each course language. Module images reuse the Turkish module scenes (`en-` stripped).
- Smart practice prompts follow `course.lang`. Practice blocks: title `Practice: …`, always last in the lesson.

## Phases
1. ✅ Infrastructure + en-m00 (sounds, cognates, false friends, numbers, du/Sie) + en-m01 (greetings, heißen/sein, aus/in, verb second).
2. Meaning-language labels that still say "Turkish" (review card, vocabulary meaning, ex.toTr, settings/onboarding hints); en-m02.
3. en-m03 … en-m14, one or two modules per phase; then A2/B1.

Human teacher review of the new German/English texts: to verify.

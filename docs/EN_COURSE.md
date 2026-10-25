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
2. ✅ Meaning-language labels: saved words carry `meaningLang: 'en'` (lesson vocab + word popups), Review card front and Wortschatz flashcard say "English"; Settings/Onboarding hints mention the course language; en-m02 (letter names, phone/e-mail, haben + einen, am + date, years, questions without "do", forms/addresses). Voice-gender guards cover the EN course.
3. ✅ en-m03 Family and People (mein/meine, sein/ihr/Ihr, adjectives after sein, nicht vs. kein, plurals without -s), en-m04 Daily Routine and Time (halb drei = 2:30, 24-hour clock, separable verbs like phrasal verbs, time first → verb second, am + day, frequency).
4. ✅ en-m05 Food and Restaurant (einen Kaffee = accusative like he → him, Ich hätte gern, paying/Stimmt so, verb + gern / lieber / am liebsten, mögen), en-m06 Shopping (decimal comma 2,50 €, zwei Kilo Äpfel, die Hose singular, it = er/sie/es → ihn, zu = too, können + infinitive at the end, opening hours).
5. ✅ en-m07 Home and Living (es gibt + accusative, Wo? in/auf/unter/neben + dem/der, liegen/stehen/hängen, Erdgeschoss = British ground floor, flat adverts), en-m08 Town, Directions and Transport (zum/zur, nach Hause, Gehen Sie …, mit dem Bus / mit der U-Bahn, abfahren/ankommen/umsteigen).
6. ✅ en-m09 Free Time and Hobbies (spielen vs. machen, lesen/treffen vowel change, ins Kino, wollen ≠ will, Lust haben, modals + the "muss nicht" ≠ must not trap, dürfen), en-m10 Work and Study (no article before jobs, -in forms, bei + employer, studieren vs. lernen, bestehen, war/hatte, future with present + time word, vor = ago).
7. ✅ en-m11 Body, Health and the Doctor (tut/tun weh, Kopfschmerzen plural, krank ≠ schlecht, seit + present, Sie imperative, Rezept = prescription/recipe, Apotheke ≠ Drogerie, sollte), en-m12 Weather, Seasons and Clothes (es regnet, Celsius/Grad, im Sommer/Mai vs. am/um, Jänner, tragen vs. anziehen, wenn → verb last, bei Regen).
8. ✅ en-m13 Travel and Appointments (Perfekt with haben = "I did", ge-…-t / -en participles, no ge- for be-/ver-/-ieren; sein for movement, an-ge-kommen, war/hatte; Termin vereinbaren / absagen / verschieben, am ersten Mai, Passt es Ihnen …?), en-m14 Review and Exam Practice (five-rule A1 checklist, mixed practice, four exam parts with official-page pointers, model message, ÖIF note, exam-style mini test, 14-item final). English A1 complete. Owner 2026-10-25: after English A1 is complete, continue with the open gaps of the Turkish course (B1 practice b1-m10–b1-m13 first); English A2/B1 later. Open: Yolda Almanca (/unterwegs) still lists only the Turkish course (an English meaning voice would need an en-GB voice in api/tts — server change, to decide).
- Known limit: saved words dedupe by German key, so saving the same word from both courses keeps the latest meaning.

Human teacher review of the new German/English texts: to verify.

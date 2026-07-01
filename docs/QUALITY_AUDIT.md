# Quality Audit

- A1 module count must follow `COURSE.modules.length`; current course is Temeller + 14 thematic modules = 15 modules.
- Addable vocabulary must be structured German + Turkish pairs only; missing Turkish meanings stay out of saved vocabulary and SRS.
- C1 content stays runtime-loaded from `public/c1/modules.md` and `public/c1/reference.md`; reviewed tables are mirrored through structured vocabulary, while long prose/examples are not auto-addable.
- Music lyrics stay runtime-loaded from `public/songs/lyrics.txt`; glossary/vocab pairs are the only addable music vocabulary source.
- Cloud sync is optional device/profile-state backup without full login; stable profile IDs scope learning data; do not add service-role keys or weaken RLS.

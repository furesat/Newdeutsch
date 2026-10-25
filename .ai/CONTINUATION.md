st: stable
phase: split
last: "English-medium course phase 1: course language setting (Onboarding + Settings, profile-scoped) + COURSE_EN_A1 en-m00–en-m01 written for English speakers"
chg:
- f: src/content/en/{index,m00,m01}.ts, src/content/course.ts, src/types/{content,progress}.ts, src/lib/{db,guestAccess,moduleAccess,scenes,smartPractice}.ts
  a: add
  n: Course.lang, courseLang, courseForLevel(level, lang)
- f: src/features/course/CourseLangPicker.tsx, src/pages/{Onboarding,Settings,Curriculum,ModuleDetail,Dashboard}.tsx, src/i18n/*, src/test/{en-course,practice-kinds,auth}.test.ts*, docs/EN_COURSE.md
  a: add
  n: picker + course-aware screens + guards
vfy:
- c: "npm run lint / npm test / npm run validate:vocabulary / npm run build"
  r: pass
pr: "Greptile reviews every PR (owner added it 2026-10-25) — read its threads before merging and fix valid findings; one PR at a time on main; owner 2026-10-25: no Codex review and no PR watching/check-ins (token cost) — run lint/test/vocab/build locally, merge when CI is green"
next:
- "On devam: English course phase 2 (docs/EN_COURSE.md): meaning-language labels that still say Turkish (review.front, voc.trMeaning, ex.toTr, settings.languageHint, onb.welcomeBody) + en-m02; then en-m03…"
- "Also open: B1 practice phase 4 — b1-m10–b1-m13 Pekiştirme blocks (last B1 step) (append at lesson end, blockgen pattern; add ids to the B1 it.each in practice-kinds.test.tsx); docs/A1_A2_PRACTICE_PLAN.md item 10"
- "Teacher-review key pass is complete (A1/A2/B1/C1 lessons + tests, Goethe A1/A2/B1). Remaining items need a human German teacher (TEACHER_REVIEW.md: estMinutes, exam-word blocks, gold-standard lessons, reading/listening variety)"
- "Owner: Supabase 0003/0004/0005 applied live on 2026-10-22 (backup schema backup.*_20261022; docs/SUPABASE_HARDENING.md); still open: drop the 6 old device_* policies in the SQL editor, enable leaked password protection, decide LAB_ACCESS_CODE (unset = open mode), song licences or VITE_SONGS_AUDIO=off, face consents, lawyer review of /datenschutz, make CI required on main; later delete legacy device rows"
- "Codex branch codex/goethe-b1-20-visual-exams (#192) stays untouched; its content is fully superseded — owner may close #192"
- "Wortsuche WIP stays on claude/games-wortsuche — do not touch game branches"
- "PAUSED by owner: IT-Techniker Akademie Modul 7"
avoid:
- "New lesson blocks go at the END of a lesson (blockKey = lessonId#step; inserting earlier shifts saved writing drafts)"
- "Never copy official Goethe texts or questions — layout only"
- "Never stack PRs; never merge in parallel"
- "No live Supabase / Vercel production / user data / API changes without approval"
- "Never compare MC answers by display position; never delete quizScores history"
- "Self-report, AI, hints, games, Hata Defteri re-checks never count as mastery (isValidForMastery)"
- "Learner texts and recordings stay on the device (outputs local + backup only; recordings page-only)"

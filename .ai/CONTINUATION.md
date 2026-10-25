st: stable
phase: done
last: "English-medium course phase 8: en-m13 Travel and Appointments + en-m14 Review and Exam Practice — English A1 complete"
chg:
- f: src/content/en/{index,m13,m14}.ts
  a: add
  n: "Perfekt haben/sein, appointments + ordinal dates; A1 checklist, exam parts (official-page pointers), mini test, final"
- f: docs/EN_COURSE.md, AGENTS.md, .ai/CONTINUATION.md
  a: docs
  n: "phase 8 done"
vfy:
- c: "npm run lint / npm test / npm run validate:vocabulary / npm run build"
  r: pass
  n: "162 files, 1187 tests"
route: "No route change; /grammar remains in the existing sitemap; robots/metadata unchanged in this follow-up"
pr: "Greptile reviews every PR (owner added it 2026-10-25) — read its threads before merging and fix valid findings; one PR at a time on main; owner 2026-10-25: no Codex review and no PR watching/check-ins (token cost) — run lint/test/vocab/build locally, merge when CI is green"
next:
- "On devam: B1 practice phase 4 (b1-m10–b1-m13 Pekiştirme blocks), then (owner 2026-10-25) develop the Grammar Bank merged in #289 (docs/GRAMMAR_BANK.md): owner now hands it to Claude — extend, add detail, grow topic by topic"
- "B1 practice phase 4 details: append at lesson end, blockgen pattern; add ids to the B1 it.each in practice-kinds.test.tsx; docs/A1_A2_PRACTICE_PLAN.md item 10"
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

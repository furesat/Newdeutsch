st: stable
phase: split
last: "A1/A2 practice phase 3: lesson warm-up (3 items from completed earlier lessons); topic 3 (A1 m03, A2 a2-m03)"
chg:
- f: src/lib/warmup.ts, src/features/lesson/Warmup.tsx, src/pages/LessonPage.tsx
  a: add
  n: optional warm-up card on step 1
- f: src/content/modules/m03.ts, src/content/a2/m03.ts, src/test/practice-kinds.test.tsx
  a: add
  n: Pekiştirme block per lesson
vfy:
- c: "npm run lint / npm test / npm run validate:vocabulary / npm run build"
  r: pass
pr: "one PR at a time on main; owner 2026-10-25: no Codex review and no PR watching/check-ins (token cost) — run lint/test/vocab/build locally, merge when CI is green"
next:
- "On devam: A1/A2 practice phase 4 — topic 4 (A1 m04, A2 a2-m04) same block pattern; then one topic per step up to A1 m14 / A2 a2-m13; smart practice article sort rounds; docs/A1_A2_PRACTICE_PLAN.md"
- "Teacher-review key pass is complete (A1/A2/B1/C1 lessons + tests, Goethe A1/A2/B1). Remaining items need a human German teacher (TEACHER_REVIEW.md: estMinutes, exam-word blocks, gold-standard lessons, reading/listening variety)"
- "Owner: Supabase 0003/0004/0005 applied live on 2026-10-22 (backup schema backup.*_20261022; docs/SUPABASE_HARDENING.md); still open: drop the 6 old device_* policies in the SQL editor, enable leaked password protection, decide LAB_ACCESS_CODE (unset = open mode), song licences or VITE_SONGS_AUDIO=off, face consents, lawyer review of /datenschutz, make CI required on main; later delete legacy device rows"
- "Codex branch codex/goethe-b1-20-visual-exams (#192) stays untouched; its content is fully superseded — owner may close #192"
- "Wortsuche WIP stays on claude/games-wortsuche — do not touch game branches"
- "PAUSED by owner: IT-Techniker Akademie Modul 7"
avoid:
- "Never copy official Goethe texts or questions — layout only"
- "Never stack PRs; never merge in parallel"
- "No live Supabase / Vercel production / user data / API changes without approval"
- "Never compare MC answers by display position; never delete quizScores history"
- "Self-report, AI, hints, games, Hata Defteri re-checks never count as mastery (isValidForMastery)"
- "Learner texts and recordings stay on the device (outputs local + backup only; recordings page-only)"

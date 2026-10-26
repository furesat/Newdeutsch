st: stable
phase: done
last: "Gülben dialogue cast: female partners in all 39 scenes, 27 blocks corrected, consistent pronouns and relationship context"
chg:
- f: src/content/{modules,a2,b1}/*.ts
  a: fix
  n: "Foreign female partners; husband/couple context changed to friends/flatmates"
- f: src/content/speakerGenders.ts, src/test/dialogue-cast.test.ts, AGENTS.md
  a: fix
  n: "Female TTS for Clara/Laura/Mitarbeiterin; full-bank cast regression"
vfy:
- c: "npm test -- src/test/dialogue-cast.test.ts src/test/speaker-gender.test.ts"
  r: pass
- c: "npm test (163 files / 1202 tests), npm run lint, npm run validate:vocabulary, npm run build, git diff --check"
  r: pass
route: "No route or metadata change; existing sitemap/robots inspected"
pr: "Greptile reviews every PR (owner added it 2026-10-25) — read its threads before merging and fix valid findings; one PR at a time on main; owner 2026-10-25: no Codex review and no PR watching/check-ins (token cost) — run lint/test/vocab/build locally, merge when CI is green"
next:
- "On devam: ask the owner what next — English A2 course (docs/EN_COURSE.md), teacher-review items (docs/TEACHER_REVIEW.md), or more Grammar Bank topics (docs/GRAMMAR_BANK.md item 5)"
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

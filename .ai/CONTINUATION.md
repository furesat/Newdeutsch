st: stable
phase: done
last: "#264 merged (sync account-only); C1 chapter 2 (Satzbau) rewritten as an active course (15 + 3 activities, own texts)"
chg:
- f: public/c1/modules.md
  a: add
  n: chapter 2 lessons 2.1–2.3 + final test as c1-activity blocks (ids c1-2-*); tables/dialogues/controlled exercises/cards/AT notes kept
- f: src/test/c1-activities.test.tsx, src/test/c1-test-keys.test.ts, docs/C1_ACTIVE_COURSE.md
  a: edit
  n: contract test for chapters 1–2; old module 2 key checks removed with the classic test
vfy:
- c: "npm run lint / npm test / npm run validate:vocabulary / npm run build"
  r: pass
- c: "live Azure multi-voice playback on the site"
  r: skip — to verify
- c: "human German teacher reads B1 tests"
  r: skip — to verify
pr: "one PR at a time on main; merge when CI + Codex review are clean (owner rule 2026-10-20). #209–#264 merged"
next:
- "C1 active rewrite: next chapter 3 (Argumentation), one chapter per PR (docs/C1_ACTIVE_COURSE.md)"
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

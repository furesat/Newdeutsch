st: stable
phase: split
last: "#240 merged (m05 alts incl. dialogue blank, AGENTS entry); m06 alts: sehr teuer, test = lesson alts, hätte gern, Darf ich, Das passt, spoken prices"
chg:
- f: src/content/modules/m06.ts
  a: fix
  n: alts for natural correct answers in m06 lessons and test
- f: src/test/m06-accepted-answers.test.ts, docs/TEACHER_REVIEW.md
  a: add
  n: guard test (written first, failed 4/5 before the fix); teacher log row m06
vfy:
- c: "npm run lint / npm test (792) / npm run validate:vocabulary / npm run build"
  r: pass (src/test/app.test.tsx landing test failed once in the first full run under load, passed alone and on the full rerun; known flake, not touched here)
pr: "one PR at a time on main; merge when CI + Codex review are clean (owner rule 2026-10-20). #209–#234 merged"
next:
- "Next teacher-review PR: m07 (same checks, include dialogue blanks: keys, natural alts, load)"
- "Owner: apply 0004 + 0005 SQL after review, live Supabase audit, decide LAB_ACCESS_CODE, song licences or VITE_SONGS_AUDIO=off, face consents, lawyer review of /datenschutz, make CI required on main"
- "Package 16 gold-standard lessons + 24 reading/listening variety: need a German teacher review"
- "Package 26: read-only review of codex/goethe-b1-20-visual-exams (do not push there)"
- "Optional: game evidence for Glücksrad/Sprachdetektiv; AI feedback for lesson writing (A1/B1 contexts)"
- "Wortsuche WIP stays on claude/games-wortsuche — do not touch game branches"
- "PAUSED by owner: IT-Techniker Akademie Modul 7"
avoid:
- "Never stack PRs; never merge in parallel"
- "No live Supabase / Vercel production / user data / API changes without approval"
- "Never compare MC answers by display position; never delete quizScores history"
- "Self-report, AI, hints, games, Hata Defteri re-checks never count as mastery (isValidForMastery)"
- "Learner texts and recordings stay on the device (outputs local + backup only; recordings page-only)"

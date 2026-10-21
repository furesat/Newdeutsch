st: stable
phase: split
last: "#250 merged (m00); A2 package: a2-m01–a2-m13 accept natural correct answers (second connector, main clause first, taught words, Sie/ihr), all grammatical combinations"
chg:
- f: src/content/a2/m01–m13.ts
  a: fix
  n: alts for natural correct answers in A2 lessons and test
- f: src/test/a2-accepted-answers.test.ts, docs/TEACHER_REVIEW.md
  a: add
  n: guard test (written first, failed 3/4 before the fix); teacher log row A2
vfy:
- c: "npm run lint / npm test (846) / npm run validate:vocabulary / npm run build"
  r: pass (src/test/app.test.tsx landing test failed once in the first full run, passed alone and on the full rerun; known load flake, not touched)
pr: "one PR at a time on main; merge when CI + Codex review are clean (owner rule 2026-10-20). #209–#250 merged"
next:
- "Next teacher-review PR: B1 b1-m01–b1-m13 package (branch claude/edu-43-b1-alts ready), then C1 module tests / Goethe exam keys (same checks, include dialogue blanks: keys, natural alts, load)"
- "Owner: apply 0004 + 0005 SQL after review, live Supabase audit, decide LAB_ACCESS_CODE, song licences or VITE_SONGS_AUDIO=off, face consents, lawyer review of /datenschutz, make CI required on main"
- "Package 16 gold-standard lessons + 24 reading/listening variety: need a German teacher review"
- "Package 26: read-only review of codex/goethe-b1-20-visual-exams (do not push there)"
- "Optional: game evidence for Glücksrad/Sprachdetektiv; AI feedback for lesson writing (A1/B1 contexts)"
- "Wortsuche WIP stays on claude/games-wortsuche — do not touch game branches"
- "PAUSED by owner: IT-Techniker Akademie Modul 7"
avoid:
- "Only add grammatical combinations (passen needs a subject: Freitag or es — Codex #248)"
- "When adding alts on two axes (word choice × word order), add every combination: alts match whole strings (Codex #247)"
- "Never stack PRs; never merge in parallel"
- "No live Supabase / Vercel production / user data / API changes without approval"
- "Never compare MC answers by display position; never delete quizScores history"
- "Self-report, AI, hints, games, Hata Defteri re-checks never count as mastery (isValidForMastery)"
- "Learner texts and recordings stay on the device (outputs local + backup only; recordings page-only)"

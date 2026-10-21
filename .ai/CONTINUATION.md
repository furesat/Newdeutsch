st: stable
phase: split
last: "#247 merged (m12 alts + Schirm main-clause-first from Codex); m13 alts: einen Kaffee, time-first order, viel fotografiert, gereist, daheim, Termin ausmachen/verlegen, Friday-time combinations"
chg:
- f: src/content/modules/m13.ts
  a: fix
  n: alts for natural correct answers in m13 lessons and test
- f: src/test/m13-accepted-answers.test.ts, docs/TEACHER_REVIEW.md
  a: add
  n: guard test (written first, failed 2/3 before the fix); teacher log row m13
vfy:
- c: "npm run lint / npm test (837) / npm run validate:vocabulary / npm run build"
  r: pass
pr: "one PR at a time on main; merge when CI + Codex review are clean (owner rule 2026-10-20). #209–#234 merged"
next:
- "Next teacher-review PR: m14 (then A2 modules) (same checks, include dialogue blanks: keys, natural alts, load)"
- "Owner: apply 0004 + 0005 SQL after review, live Supabase audit, decide LAB_ACCESS_CODE, song licences or VITE_SONGS_AUDIO=off, face consents, lawyer review of /datenschutz, make CI required on main"
- "Package 16 gold-standard lessons + 24 reading/listening variety: need a German teacher review"
- "Package 26: read-only review of codex/goethe-b1-20-visual-exams (do not push there)"
- "Optional: game evidence for Glücksrad/Sprachdetektiv; AI feedback for lesson writing (A1/B1 contexts)"
- "Wortsuche WIP stays on claude/games-wortsuche — do not touch game branches"
- "PAUSED by owner: IT-Techniker Akademie Modul 7"
avoid:
- "When adding alts on two axes (word choice × word order), add every combination: alts match whole strings (Codex #247)"
- "Never stack PRs; never merge in parallel"
- "No live Supabase / Vercel production / user data / API changes without approval"
- "Never compare MC answers by display position; never delete quizScores history"
- "Self-report, AI, hints, games, Hata Defteri re-checks never count as mastery (isValidForMastery)"
- "Learner texts and recordings stay on the device (outputs local + backup only; recordings page-only)"

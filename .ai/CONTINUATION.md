st: stable
phase: split
last: "#253 merged (Goethe keys); fill-in package: A1 m10 selbständig + m13 reserviert, nine A2 blanks accept an equally correct word (gebucht, aufmacht, möchte, Karten/Tickets, könnten, muss/soll, Stockwerk)"
chg:
- f: src/content/modules/{m10,m13}.ts, src/content/a2/{m03,m08,m09,m10,m11,m12,m13}.ts
  a: fix
  n: fill-in alts for equally correct words; wrong forms stay wrong
- f: src/test/{a1,a2}-fill-keys.test.ts, docs/TEACHER_REVIEW.md
  a: add
  n: guard tests (written first); teacher log rows A1 + A2/B1 MC/RF/fill keys
vfy:
- c: "npm run lint / npm test / npm run validate:vocabulary / npm run build"
  r: pass
pr: "one PR at a time on main; merge when CI + Codex review are clean (owner rule 2026-10-20). #209–#253 merged"
next:
- "Queued branch: claude/edu-46-c1-test-keys (C1 test + lesson keys); merge main into it before opening. After that: A1 reading/listening variety needs a human teacher"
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

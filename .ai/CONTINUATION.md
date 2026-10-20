st: stable
phase: split
last: "Education roadmap packages 01–11 done as stacked PRs #209–#219 (none merged): MC shuffle, vocab level, evidence layer, skill status UI, writing/reading/speaking own output, pronunciation + exam honesty, B2/C1 notes, objective graph"
chg:
- f: docs/EDUCATION_ROADMAP.md
  a: docs
  n: whole audit split into 26 packages with status; update the row with each PR
- f: src/lib/{evidence,objectives,outputs,mcShuffle}.ts
  a: add
  n: learning backbone; see .ai/MAP.md "learning"
vfy:
- c: "npm run lint / npm test / npm run validate:vocabulary / npm run build"
  r: pass
pr: "stacked chain #209 ← #210 ← … ← #219; owner must approve merges (merge in order, starting with #209)"
next:
- "Package 12 (P1-03): optional adaptive placement check — separate item bank (src/content/placement.ts), per-skill estimate, skippable, 'unsure' onboarding offers it"
- "Package 13 (P1-05): explainable next-activity recommendation (uses evidence + objectives + journey), reason text + snooze"
- "Packages 14–26 per docs/EDUCATION_ROADMAP.md (owner-only: 17 AI quota SQL, 18 live Supabase audit, 19 privacy text legal review, 20 song rights)"
- "Wortsuche WIP stays on claude/games-wortsuche — do not touch game branches during the education work unless owner asks"
- "Owner: add https://www.deutschda.org/app to Supabase Auth redirect URLs; run supabase/migrations/0003_academy.sql"
- "PAUSED by owner: IT-Techniker Akademie Modul 7"
avoid:
- "Never merge any PR to main without explicit owner approval"
- "No live Supabase / Vercel production / user data / API changes without approval"
- "Never compare MC answers by display position; never delete quizScores history"
- "Self-report, AI, hints, games, Hata Defteri re-checks never count as mastery (isValidForMastery)"
- "Learner texts and recordings stay on the device (outputs local + backup only; recordings page-only)"

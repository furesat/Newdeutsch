st: stable
phase: split
last: "Grammar Bank phase 1: practice sets (checks[]), more examples, related topics, course-module links; A1 topics enriched"
chg:
- f: src/content/grammarBank/{types,index,a1,extrasA1}.ts, src/pages/Grammar.tsx
  a: add
  n: "extras keyed by topic id merged in index.ts; A1 course reference blocks unchanged"
- f: src/i18n/{tr,de,en}.ts, src/test/grammar-bank.test.tsx, docs/GRAMMAR_BANK.md
  a: add
  n: "gram.question/next/finish/score/restart/moreExamples/related/inCourse"
vfy:
- c: "npm run lint / npm test / npm run validate:vocabulary / npm run build"
  r: pass
route: "No route change; /grammar remains in the existing sitemap; robots/metadata unchanged in this follow-up"
pr: "Greptile reviews every PR (owner added it 2026-10-25) — read its threads before merging and fix valid findings; one PR at a time on main; owner 2026-10-25: no Codex review and no PR watching/check-ins (token cost) — run lint/test/vocab/build locally, merge when CI is green"
next:
- "On devam: Grammar Bank phase 2 (docs/GRAMMAR_BANK.md): src/content/grammarBank/extrasA2.ts for the 14 A2 topics (3 checks, 2 examples, related, a2-mNN modules), merge in index.ts, extend the A1 completeness test to A2; then B1, B2+C1, missing topics"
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

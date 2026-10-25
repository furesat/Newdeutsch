st: stable
phase: split
last: "Grammar Bank phase 2: all 70 topics have 4-question practice sets, more examples, related topics and course links where taught"
chg:
- f: src/content/grammarBank/{extrasA2,extrasB1,extrasB2C1,index}.ts
  a: add
  n: "A2–C1 enrichment"
- f: src/test/grammar-bank.test.tsx, docs/GRAMMAR_BANK.md, AGENTS.md
  a: docs
  n: "completeness test per level; phase list"
vfy:
- c: "npm run lint / npm test / npm run validate:vocabulary / npm run build"
  r: pass
route: "No route change; /grammar remains in the existing sitemap; robots/metadata unchanged in this follow-up"
pr: "Greptile reviews every PR (owner added it 2026-10-25) — read its threads before merging and fix valid findings; one PR at a time on main; owner 2026-10-25: no Codex review and no PR watching/check-ins (token cost) — run lint/test/vocab/build locally, merge when CI is green"
next:
- "On devam: Grammar Bank phase 3 (docs/GRAMMAR_BANK.md): missing topics in the full row format (A1 numbers/clock + letters, A2 da-/wo-words, lassen, modal particles basics, B1 Partizip adjectives already covered at B2 → check overlap first) + tables (Präsens strong verbs, prepositions by case); each new topic needs checks + extras + related"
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

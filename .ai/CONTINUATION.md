st: stable
phase: split
last: "Education P0-01: MC options shown in a seeded shuffled order (answer mapping by original index), session seed in lesson resume, separate post-shuffle quiz scores; PR open, NOT merged"
chg:
- f: src/lib/mcShuffle.ts
  a: add
  n: mcSeed (FNV-1a), mulberry32 Fisher–Yates shuffleMc(n, correctIndex, seed) → {order, correctIndex}; invalid key → identity
- f: src/features/exercise/{ExerciseItem,ExercisePlayer}.tsx
  a: fix
  n: MCItem renders order[], selection/evaluation by original index; role=group labelled by prompt; ExerciseItemView shuffleSeed prop (none → random per mount: exam, Hata Defteri); player session seed saved in ExerciseResumeState.seed, per-question seed = mcSeed(seed, pos)
- f: src/types/progress.ts, src/store/useStore.ts, src/pages/{ModuleDetail,Exam}.tsx, src/i18n/{tr,de,en}.ts
  a: edit
  n: Progress.assessedQuizScores (best since shuffle); quizScores/XP/unlocks untouched; old-only score labelled mod.legacyScore
- f: src/test/mc-shuffle.test.tsx
  a: test
  n: 18 tests (pure shuffle, bank audit A1/A2/B1, 100 shuffles per MC, UI eval/keyboard/group label, resume, Hata Defteri original item, legacy score)
vfy:
- c: "npm run lint / npm test (683) / npm run validate:vocabulary / npm run build"
  r: pass
- c: "Chromium preview 390 tr / 1440 de / 390 en /module/b1-m01?test=1 (order varies per attempt, keyboard select, no overflow/errors)"
  r: pass
- c: "real iPhone / Android, VoiceOver/TalkBack"
  r: skip — to verify by owner
pr: "P0-01 PR (branch claude/p0-01-mc-shuffle) — owner approval required before merge"
next:
- "WAIT for owner approval of P0-01 before starting P0-02 (audit docs/DEUTSCHDA_EDUCATION_AUDIT_2026-10-20.md §8)"
- "Separate content PR (audit P0-01 note): rebalance/ review MC distractors in A2/B1 banks with a German expert; changing items changes Hata Defteri content hashes"
- "Wortsuche WIP stays on claude/games-wortsuche — do not touch game branches during the education work unless owner asks"
- "Owner: add https://www.deutschda.org/app to Supabase Auth redirect URLs; run supabase/migrations/0003_academy.sql"
- "PAUSED by owner: IT-Techniker Akademie Modul 7"
avoid:
- "Never merge any PR to main without explicit owner approval"
- "No live Supabase / Vercel production / user data / API changes without approval"
- "Never compare MC answers by display position; never delete quizScores history"
- "Goethe A1/A2 mock exams keep fixed a/b/c order (exam format; answer positions already varied)"

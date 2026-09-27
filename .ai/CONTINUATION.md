# AI_STATE

st: stable; branch review pending; production unchanged
phase: 13 complete
base: 14904ab2b6d2bcc153740c927fb4f1f528b6d4e0 (main, PR #52)
last: Calm real-life speaking for an advanced learner; see docs/SPEAKING_LAB_REVIEW_2026-09-27.md.

chg:
- 8 authored scenarios shared by Explain and Live, 12 reusable function chunks, TR/DE/EN copy; total Explain 16, Live 14
- calm rehearsal: optional second round, no visible countdown or speed grade, optional measurement details; existing timed drills preserved
- voluntary transfer mission: transactional profile-scoped learner-model state; no deadlines; JSON backup included, Supabase sync unchanged
- explicit AI confidence required before corrections; consequential feedback, no accent/psychological judgments
- microphone late-permission cancellation, unmount release, shared stop promise; actual elapsed time without mic

vfy:
- npm test: pass (230 tests, 46 files)
- npm run lint: pass
- npm run validate:vocabulary: pass; final full suite includes vocabulary audit
- npm run build: pass (existing large-chunk warning)
- browser: loopback preview blocked (ERR_BLOCKED_BY_CLIENT); real device/live services not verified

next:
- review PR; merge only with explicit user authorization
- real iPhone: calm early finish/repeat, microphone permission/navigation, profile switching and transfer persistence
- real Gemini/Azure: new Live scenarios, feedback/replay, iOS AudioWorklet; confirm de-CH voice names
- prior open items: Lobby Noise reverb/quiet guest, adaptive thresholds after usage data

risk:
- Gemini model names/quota require live verification; Live token endpoint v1alpha
- quota counters are per-instance memory; provider budget settings remain important
- calm mode is a practice choice, not treatment or validated CEFR assessment

seo: unchanged; personal /sprechen remains outside sitemap
map: updated
storage: existing Dexie v5; lab:<profileId>.transfer optional; no new SRS/DB/TTS architecture
avoid:
- merge without explicit user authorization; publish with Sites (existing host is Vercel)
- expose provider keys; send recordings to cloud/backup; auto-add AI corrections to SRS
- replace hotel du/ihr; mix profile progress; add mobile navigation tab
- chain verification with commit using shell separators

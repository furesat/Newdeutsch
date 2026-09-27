# MAP
practice: src/content/speaking/{realLife,realLifeChunks,practiceCopy}.ts -> Explain (calm/timed), LiveConversation; TransferMission -> db.saveLabTransfer -> lab:<profileId>.transfer (local JSON backup, not cloud sync)
entry:    src/main.tsx -> src/App.tsx; index.html; vite.config.ts
routes:   src/App.tsx -> src/pages/; React Router SPA routes; FRAGILE — route changes affect navigation/SEO/sitemap assumptions
auth:     api/_lab.ts (LAB_ACCESS_CODE HMAC cookie for /api/tts + /api/lab-feedback); src/lib/supabase.ts; src/lib/sync.ts; src/pages/Settings.tsx; no full user/password auth in verified flow; FRAGILE — anonymous device/profile sync only
db:       src/lib/db.ts (Dexie v5: cards, kv, attempts, recordings); src/types/lab.ts; src/types/progress.ts; supabase/migrations/0001_device_state.sql; FRAGILE — Dexie progress/profileSettings namespaces, SRS profile ids, Supabase device_profile_state contract
logic:    src/lib/vad.ts (local mic VAD, latency); src/lib/labPlanner.ts + src/lib/labModel.ts (session engine, learner model kv lab:<profileId> incl. adaptive mix/errorStats/diagnostic) + src/lib/labDiagnostic.ts (3-part diagnostic plans); src/lib/noise.ts + noiseAudio.ts (SNR/staircase, Web Audio mix over /api/tts); src/lib/fluency.ts + recorder.ts (local fluency metrics, MediaRecorder); src/lib/liveClient.ts + liveAudio.ts (Gemini Live WSS, PCM); src/lib/speakerPool.ts (Azure voice pool for ear training); src/lib/cards.ts; src/lib/speaking.ts (speak cards moduleId 'speak', id s:<chunkId>); src/lib/srs.ts; src/lib/vocabulary.ts; src/lib/lessonVocabulary.ts; src/store/useStore.ts; FRAGILE — SRS/progress/vocabulary validity/business rules
ios:      capacitor.config.ts (remote server.url → live Vercel site, App-Bound Domains); ios/App (Xcode project, Info.plist perms); src/lib/pwa.ts isNativeApp/hasNativePlugin; src/lib/nativeSpeech.ts (Apple speech → tts.listenOnce); src/lib/nativeStatusBar.ts (theme.ts → status bar style); src/lib/nativeReminders.ts (local notifications, Settings Bildirimler, Layout visibility hook); ios/App/App/AppDelegate.swift (AVAudioSession); docs/IOS_APP.md
config:   package.json; tsconfig*.json; vite.config.ts; tailwind.config.ts; postcss.config.js; vercel.json; netlify.toml
api:      api/tts.ts; api/lab-auth.ts + api/lab-feedback.ts + api/lab-replay.ts + api/lab-live-token.ts + api/_lab.ts (access cookie, Gemini feedback/replay, Live ephemeral token, quota); FRAGILE — Azure Speech secrets server-side only, client uses /api/tts fallback path
content:  src/content/; src/content/speaking/ (reception + function chunks, SPEAKING_CHUNKS, dialect list); src/content/modules/; public/c1/; public/songs/; FRAGILE — typed A1 data, runtime C1 markdown, lyrics/translations stay in public runtime assets
ui:       src/components/; src/features/speaking/ (Speaking Lab: Reflex, Interrupt, Explain, Shadow, LobbyNoise, WorkReplay, LiveConversation, Diagnostic, AiFeedback, LabPrivacyCard, SpeakerEar, AiAccessCard, drills, SessionPlayer, useTimedRecording); src/components/ui/; src/features/lesson/; src/features/exercise/; src/features/music/
pages:    src/pages/; lazy-loaded route pages from src/App.tsx; /sprechen -> src/pages/Speaking.tsx (Sprechtrainer, noindex/personal)
state:    src/store/useStore.ts; src/lib/db.ts; FRAGILE — hydration, active profile, global settings + profile learning settings/progress persistence
tests:    src/test/; src/lib/*.test.ts; vitest/jsdom setup in src/test/setup.ts
assets:   public/; public/images/; public/songs/; PWA icons and static markdown/audio
seo:      index.html; vite.config.ts PWA manifest; public/sitemap.xml; public/robots.txt; no dynamic sitemap generator
ai:       AGENTS.md; .ai/CONTINUATION.md; .ai/MAP.md


# AI_STATE

style: compact handoff; auditable shorthand; no client-style reports
keys: st=state, phase=current phase, last=last work, chg=changes, f=file, a=action, n=note, vfy=verification, c=command, r=result, risk=real risk, next=required action, avoid=do-not-do

st: stable
phase: split
last: "Hitap düzeltmesi: otelde misafire de du/ihr (Sie yok). 63 kalıp du/ihr ile yeniden yazıldı; ChunkRegister singular|plural|neutral; eski kartlar refreshChunkCard ile yerinde güncellenir (SRS durumu korunur). Önceki: faz 5a (VAD + Reflex + attempts)."

chg:
- f: src/content/speaking/reception.ts, src/content/speaking/types.ts, src/lib/speaking.ts, src/pages/Speaking.tsx
  a: fix
  n: du/ihr hitap, register singular|plural|neutral, REGISTER_LABELS du/ihr, refreshChunkCard + ChunkSession stale kart güncellemesi
- f: src/test/speaking-content.test.ts, src/lib/speaking.test.ts
  a: test
  n: Sie/Ihnen/Ihre yasak; register ↔ zamir uyumu; kart yenileme
- f: src/lib/db.ts, src/types/lab.ts
  a: db
  n: v4 yalnızca `attempts` ekler ('id, profileId, startedAt, [profileId+startedAt]'); addAttempt, getAttemptsSince; deleteProfileData + resetAll kapsar; export/import henüz attempts içermez
- f: src/lib/vad.ts
  a: add
  n: frameRms/rmsToDb/calibrateThreshold(medyan+9.5 dB, min -50)/detectOnset/OnsetTracker/MicLevelMeter(getUserMedia+AnalyserNode 20 ms, kayıt yok)/micSupported
- f: src/lib/speaking.ts
  a: edit
  n: REFLEX_* sabitleri, pickReflexRound, latencyTrend (7g vs önceki 7g medyan, timeout hariç), formatSeconds (tr-TR)
- f: src/features/speaking/Reflex.tsx
  a: add
  n: setup→calibrate(600 ms)→prompt(t0, cevap gizli, 3 sn bar, 8 sn timeout)→speaking(1,5 sn sessizlik ya da Bitirdim)→review(model+focus+TTS, puan→SRS kartı s:<chunkId>)→done özeti; mikrofon yoksa "Başladım" dokunuşu (latencySource 'tap')
- f: src/pages/Speaking.tsx
  a: edit
  n: Reflex modu (menüde ilk), LatencyCard
- f: src/lib/vad.test.ts, src/lib/speaking.test.ts, src/test/speaking-page.test.tsx
  a: test
  n: VAD matematiği/izleyici, trend, Reflex dokunma akışı + attempt kaydı
- f: AGENTS.md, .ai/MAP.md, docs/SPEAKING_LAB_SPEC.md
  a: docs
  n: db v4, rota açıklaması, faz durumu

vfy:
- c: npm run validate:vocabulary
  r: pass
- c: npm test
  r: pass
- c: npm run lint
  r: pass
- c: npm run build
  r: pass
- c: Chromium --use-file-for-fake-audio-capture (sentetik WAV) Reflex
  r: pass (onset algılandı 1,4 sn; sessizlikte review)
- c: git diff --check
  r: pass

seo: değişmedi; /sprechen kişisel → sitemap dışı
map: updated (db v4, vad, features/speaking)
next:
- "devam" → faz 5b (SPEAKING_LAB_SPEC §15): /sprechen ana ekranı 5/15/30/Frei + oturum motoru v1 (LAB_WEIGHTS, deterministik testler, yalnızca yerel egzersizler: reflex/chunk/blitz/ear) + LearnerModel temel (kv `lab:<profileId>`) + işlev taksonomisi (ChunkFunction 15 değer) ve ≥60 yeni elle yazılmış kalıp (DE/TR/EN, focus) + reflex-function/reflex-interrupt; exportData'ya attempts eklemeyi değerlendir
- faz 6–10: SPEAKING_LAB_SPEC §15
- açık (to verify): SPEAKING_LAB_SPEC §16; gerçek telefon (iOS/Android) mikrofon eşiği testi

risk:
- Enerji VAD gürültülü odada erken tetiklenebilir; kalibrasyon her durumda 600 ms ortam ölçer. Gerçek cihazda doğrulanmadı
- Speak kartları genel /review havuzunda da görünür (bilinçli)

audit_first:
- AGENTS.md, .ai/CONTINUATION.md, docs/SPEAKING_LAB_SPEC.md
- src/features/speaking/Reflex.tsx, src/lib/vad.ts, src/lib/speaking.ts, src/pages/Speaking.tsx, src/lib/db.ts, src/content/speaking/*

avoid:
- kalıplarda/AI personalarında Sie kullanma (otel kültürü: herkese du/ihr)
- mikrofon sesini kaydetme/buluta gönderme (faz 7'ye kadar kayıt yok)
- yeni SRS/TTS/DB sistemi; kalıpları sözlüğe kelime olarak ekleme; kalıpları düz yazıdan otomatik üretme
- Gemini anahtarını istemciye koyma; mobil alt menüye 8. sekme
- verbose final chat

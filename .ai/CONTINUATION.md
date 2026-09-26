# AI_STATE

style: compact handoff; auditable shorthand; no client-style reports
keys: st=state, phase=current phase, last=last work, chg=changes, f=file, a=action, n=note, vfy=verification, c=command, r=result, risk=real risk, next=required action, avoid=do-not-do

st: stable
phase: split
last: "Speaking Lab faz 6: Lobby Noise — Azure /api/tts konuşma tamponu + babble/pembe gürültü Web Audio'da kontrollü SNR ile karışır; 2-down/1-up merdiven (+12 dB başlangıç, 4→2 dB adım, -6..+15) eşik ölçer; ilk cevap merdiveni ilerletir, yanlışta 2. dinleme, sonra transcript + onarım kalıbı; oturum motoruna 'noise' bloğu."

chg:
- f: src/lib/noise.ts
  a: add
  n: rms, noiseGainForSnr/snrOf, Staircase (newStaircase/stepStaircase/staircaseThreshold son 6 dönüm), thresholdToScore, pinkNoise (Kellet), mixBabble
- f: src/lib/noiseAudio.ts
  a: add
  n: LobbyAudio (resume, loadSpeech fetch /api/tts→decodeAudioData, prepareNoise 4 ses babble + %30 pembe; hata → pembe), play (konuşma RMS 0.08'e normalize, 0.8 sn gürültü önde, 0.6 sn sonda, DynamicsCompressor), LOBBY_VOICES (to verify)
- f: src/content/speaking/guestLines.ts, src/content/speaking/index.ts
  a: add
  n: 16 misafir cümlesi (du/ihr), TR doğru anlam + 2 çeldirici + EN
- f: src/features/speaking/LobbyNoise.tsx
  a: add
  n: setup→loading→listening→answer(→Tekrar dinle→Metni göster)→reveal→done(eşik); attempt noise-sentence {snrDb, correct}; Azure yoksa unavailable + Devam
- f: src/features/speaking/SessionPlayer.tsx, src/pages/Speaking.tsx, src/lib/labPlanner.ts, src/types/lab.ts
  a: edit
  n: noise bloğu (8 cümle, 150 sn, max 1, sürpriz kovasında), özet eşiği, menü kartı + tek başına mod profili günceller; applyBlockResult noise → noise-listening + listening
- f: src/lib/noise.test.ts, src/test/lobby-noise.test.tsx
  a: test
  n: SNR matematiği, merdiven adım/sınır/yakınsama, akış (doğru/yanlış/2. dinleme/eşik), içerik bütünlüğü

vfy:
- c: npm run validate:vocabulary
  r: pass
- c: npm test
  r: pass
- c: npm run lint
  r: pass
- c: npm run build
  r: pass
- c: Chromium /sprechen Lobby Noise (/api/tts WAV ile taklit)
  r: pass (5 TTS isteği, karışım çalındı, cevap ekranı)
- c: git diff --check
  r: pass

seo: değişmedi; /sprechen kişisel → sitemap dışı
map: updated (noise libs, LobbyNoise)
next:
- "devam" → küçük adım: reflex-interrupt (TTS misafir cümlesi ortasında durur → turn recovery latency, VAD) + Austrian Ear konuşmacı çeşitliliği (aynı cümle de-AT/de-DE/de-CH sesleriyle, LOBBY_VOICES/Azure)
- sonra faz 7: Explain It + Repeat Better (120/90/60 kayıt, yerel pause/phonation metrikleri, Dexie recordings tablosu 30 gün/200 MB temizlik) + Shadow & Rebuild
- faz 8: Gemini altyapısı (api/lab-token, lab-analyze, lab-transcribe VERBATIM, LAB_ACCESS_CODE + günlük kota; /api/tts'ye de erişim kodu)
- açık (to verify): Azure ses adları (de-AT-JonasNeural, de-DE-ConradNeural), gerçek telefonda VAD eşiği ve Lobby Noise ses seviyesi; SPEAKING_LAB_SPEC §16

risk:
- /api/tts herkese açık; Lobby Noise tur başına ~12 TTS isteği üretir (4 babble + 8 cümle) → Azure maliyeti; faz 8'de erişim kodu şart
- Yankı (reverb) ve "sessiz misafir" seviyeleri henüz yok (spec §5.2 sonraki adım)
- Enerji VAD gerçek cihazda doğrulanmadı

audit_first:
- AGENTS.md, .ai/CONTINUATION.md, docs/SPEAKING_LAB_SPEC.md
- src/features/speaking/*, src/lib/noise.ts, src/lib/noiseAudio.ts, src/lib/labPlanner.ts, src/lib/labModel.ts, src/pages/Speaking.tsx

avoid:
- kalıplarda/cümlelerde/AI personalarında Sie kullanma (otel: herkese du/ihr)
- Lobby Noise'ta Web Speech kullanma (SNR ölçülemez)
- mikrofon sesini kaydetme/buluta gönderme (faz 7'ye kadar kayıt yok)
- yeni SRS/TTS/DB sistemi; kalıpları sözlüğe kelime olarak ekleme; içeriği düz yazıdan otomatik üretme
- Gemini anahtarını istemciye koyma; mobil alt menüye 8. sekme
- verbose final chat

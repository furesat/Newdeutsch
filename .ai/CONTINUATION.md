# AI_STATE

style: compact handoff; auditable shorthand; no client-style reports
keys: st=state, phase=current phase, last=last work, chg=changes, f=file, a=action, n=note, vfy=verification, c=command, r=result, risk=real risk, next=required action, avoid=do-not-do

st: stable
phase: split
last: "Speaking Lab faz 7a: Explain It + Repeat Better — 8 olay görevi, 120/90/60 sn kayıtlı anlatım, VAD'den yerel akıcılık metrikleri, öz kapsam kontrolü, kendini dinleme, 3 tur karşılaştırma tablosu; Dexie v5 recordings (yalnızca cihaz, 30 gün/200 MB temizlik); oturum motorunda explain bloğu (30 dk'da her zaman)."

chg:
- f: src/lib/fluency.ts
  a: add
  n: fluencyFromFrames (ilk–son sesli çerçeve arası; ≥250 ms boşluk = duraksama; kısa boşluk akışa dahil) → spanMs, speechMs, phonationRatio, pauses, pausesPerMin, meanRunMs, longestPauseMs; explainScore = 0,5·kapsam + 0,5·konuşma oranı
- f: src/lib/recorder.ts, src/lib/vad.ts
  a: add
  n: Recording (MediaRecorder, 32 kbps, webm/opus ya da iOS mp4), pickMimeType; MicLevelMeter.getStream()
- f: src/lib/db.ts, src/types/lab.ts
  a: db
  n: v5 recordings tablosu; addRecording (+prune), pruneRecordings; import kayıtları silmez; export'ta yok; LabMetricId genişledi; exerciseType explain-repeat
- f: src/content/speaking/explainTasks.ts
  a: add
  n: 8 görev (misafir/şef/meslektaş/arkadaş), içerik noktaları TR, frameIds → SPEAKING_CHUNKS
- f: src/features/speaking/Explain.tsx
  a: add
  n: pick→ready(noktalar; çerçeveler sadece tur 1)→calibrate→recording(geri sayım, sesli/sessiz göstergesi)→result(metrikler, audio, kapsam checkbox)→summary(tablo)→onDone
- f: src/lib/labPlanner.ts, src/features/speaking/SessionPlayer.tsx, src/pages/Speaking.tsx
  a: edit
  n: BlockKind explain (420 sn, max 1, 30 dk'da zorunlu) → complex-explanation; menü kartı; tek başına modlar (explain/noise) profili saveAndBack ile günceller
- f: src/lib/fluency.test.ts, src/lib/labPlanner.test.ts, src/test/explain.test.tsx
  a: test
  n: metrik hesabı, 30 dk explain, 3 tur akışı + çerçeve görünürlüğü + onDone, içerik/frameId bütünlüğü

vfy:
- c: npm run validate:vocabulary
  r: pass
- c: npm test
  r: pass
- c: npm run lint
  r: pass
- c: npm run build
  r: pass
- c: Chromium sahte mikrofon Explain It
  r: pass (metrikler: oran %55, en uzun sessizlik 5,0 sn = test WAV; recordings=1; audio oynatıcı)
- c: git diff --check
  r: pass

seo: değişmedi; /sprechen kişisel → sitemap dışı
map: updated (db v5, fluency/recorder, Explain)
next:
- "devam" → faz 7b Shadow & Rebuild (SPEAKING_LAB_SPEC §5.4): 20 sn model (Azure sesleri, farklı konuşmacı) → dinle → shadow (eşzamanlı, kayıt) → ses kapanır → aynı fikri 30 sn'de kendi cümlenle kur (kayıt + metrik); içerik: kısa model paragraflar du/ihr elle yazılır; Azure yoksa Web Speech ile shadow olur ama konuşmacı çeşitliliği yok
- sonra faz 8: Gemini altyapısı (api/lab-token ephemeral kısıtlı, api/lab-analyze JSON şema, api/lab-transcribe VERBATIM + kelime zaman damgası; LAB_ACCESS_CODE + günlük kota; /api/tts de erişim koduyla); SPEAKING_LAB_SPEC §6 geri bildirim protokolü (prompt → recast → tekrar)
- açık: Austrian Ear konuşmacı çeşitliliği; Lobby Noise reverb/sessiz misafir; Azure ses adları, gerçek cihazda VAD ve kayıt (iOS mp4) — to verify

risk:
- Explain kapsamı öz değerlendirme; AI analizi faz 8'de gelecek
- iOS Safari'de MediaRecorder/mp4 ve eşzamanlı ölçüm gerçek cihazda doğrulanmadı
- /api/tts herkese açık (Lobby Noise maliyeti) → faz 8 erişim kodu

audit_first:
- AGENTS.md, .ai/CONTINUATION.md, docs/SPEAKING_LAB_SPEC.md
- src/features/speaking/*, src/lib/fluency.ts, src/lib/recorder.ts, src/lib/vad.ts, src/lib/db.ts, src/lib/labPlanner.ts, src/pages/Speaking.tsx

avoid:
- kayıtları buluta/yedeğe koyma; Gemini'ye yalnızca faz 8'de, kullanıcı bilgilendirilerek gönder
- kalıplarda/cümlelerde/AI personalarında Sie kullanma (otel: herkese du/ihr)
- Lobby Noise'ta Web Speech kullanma (SNR ölçülemez)
- yeni SRS/TTS/DB sistemi; kalıpları sözlüğe kelime olarak ekleme; içeriği düz yazıdan otomatik üretme
- Gemini anahtarını istemciye koyma; mobil alt menüye 8. sekme
- verbose final chat

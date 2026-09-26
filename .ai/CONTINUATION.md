# AI_STATE

style: compact handoff; auditable shorthand; no client-style reports
keys: st=state, phase=current phase, last=last work, chg=changes, f=file, a=action, n=note, vfy=verification, c=command, r=result, risk=real risk, next=required action, avoid=do-not-do

st: stable
phase: split
last: "Speaking Lab faz 7b: Shadow & Rebuild — 6 model metin (du/ihr, ~20 sn): dinle (metin gizli) → shadow (metin açık, eşzamanlı) → 30 sn kendi cümlenle yeniden kur (metin/ses kapalı, ana fikirler) + metrik/kayıt/öz kapsam; ortak useTimedRecording hook (Explain de kullanıyor). Faz 7 tamam."

chg:
- f: src/features/speaking/useTimedRecording.ts
  a: add
  n: ensureMic (tek izin) → 600 ms kalibrasyon → Recording + VAD çerçeveleri → süre dolunca onAutoStop / stop() → {startedAt, durationMs, metrics, blob}; release
- f: src/features/speaking/Shadow.tsx, src/content/speaking/shadowTexts.ts
  a: add
  n: listen→listening→shadow→shadowing→rebuild→result→done; TTS onEnd yoksa kelime×450ms+2,5 sn yedek; attempt shadow-rebuild; BlockResult shadow → lexical-access
- f: src/features/speaking/Explain.tsx
  a: refactor
  n: kayıt/ölçüm mantığı useTimedRecording'e taşındı (davranış aynı, testler geçti)
- f: src/lib/labPlanner.ts, src/features/speaking/SessionPlayer.tsx, src/pages/Speaking.tsx, src/types/lab.ts
  a: edit
  n: BlockKind shadow (2 metin, 200 sn, max 1, sürpriz kovası); menü kartı + saveAndBack
- f: src/test/shadow.test.tsx
  a: test
  n: adım/metin görünürlüğü, 30 sn otomatik bitiş, puan; içerik (35–60 kelime, Sie yok)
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
- c: Chromium sahte mikrofon Shadow & Rebuild
  r: pass (TTS yedek zamanlayıcıyla ilerledi, rebuild kaydı + sonuç)
- c: git diff --check
  r: pass

seo: değişmedi; /sprechen kişisel → sitemap dışı
map: updated (db v5, fluency/recorder, Explain)
next:
- "devam" → faz 8 Gemini altyapısı (SPEAKING_LAB_SPEC §8, §6, §14): api/lab-analyze.ts (metin modeli, JSON şema doğrulama) + api/lab-transcribe.ts (VERBATIM + kelime zaman damgası; model adı env) + erişim koruması LAB_ACCESS_CODE (istemci başlığı, sunucu sabit-zaman karşılaştırma) + günlük kota; /api/tts'ye de aynı koruma (geriye uyum: kod env'de yoksa açık kalır, ayarlanınca zorunlu); istemci: Ayarlar'da erişim kodu alanı, Explain/Shadow sonucunda "AI geri bildirim al" (prompt → recast → tekrar). Model adları/fiyatlar resmî dokümandan to verify; kullanıcı Vercel env'e GEMINI_API_KEY + LAB_ACCESS_CODE ekleyecek
- faz 9: Gespräch Live (ephemeral token, kısıtlı) + Work Replay; faz 10: Diagnostic + adaptif karışım
- açık: Austrian Ear konuşmacı çeşitliliği; Lobby Noise reverb/sessiz misafir; gerçek cihazda VAD/kayıt (iOS) — to verify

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

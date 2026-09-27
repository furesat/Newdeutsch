# AI_STATE

style: compact handoff; auditable shorthand; no client-style reports
keys: st=state, phase=current phase, last=last work, chg=changes, f=file, a=action, n=note, vfy=verification, c=command, r=result, risk=real risk, next=required action, avoid=do-not-do

st: stable
phase: done
last: "Speaking Lab faz 12: Konuşmacı kulağı — aynı misafir cümlesi 3 Azure sesinden (ilki de-AT), değişken hız/seviye; yanlışta 2. ses; metin + 3 ses karşılaştırma. Oturumdaki ear bloğu bunu kullanır (TTS yoksa Salzburg listesine düşer) ve artık austrian-variation puanı üretir. Faz 11 ara commit'indeki Vercel build hatası (labModel.test tip hatası) sonraki commit'te düzelmişti; production 268c8fc READY."

chg:
- f: src/lib/speakerPool.ts, src/features/speaking/SpeakerEar.tsx
  a: add
  n: SPEAKER_POOL, pickSpeakers/pickRate/pickVolume, fetchSpeech; drill + fallback prop
- f: src/lib/labPlanner.ts, src/features/speaking/SessionPlayer.tsx, src/pages/Speaking.tsx, src/types/lab.ts
  a: edit
  n: ear puanı; oturum bloğu; ana ekran "Konuşmacı kulağı"; attempt tipi speaker-ear
- f: src/lib/speakerPool.test.ts, src/test/speaker-ear.test.tsx
  a: test
  n: havuz kuralları, akış, servis yok → boş durum/yedek

vfy:
- c: npm run validate:vocabulary
  r: pass
- c: npm test
  r: pass (221)
- c: npm run lint
  r: pass
- c: npm run build
  r: pass
- c: gerçek Azure sesleriyle tarayıcı
  r: skip (sandbox'tan /api/tts yok)

env: GEMINI_API_KEY, GEMINI_MODEL, GEMINI_LIVE_MODEL, LAB_ACCESS_CODE, LAB_DAILY_AI_CALLS, LAB_DAILY_LIVE_SESSIONS (ops.)
seo: değişmedi; /sprechen kişisel → sitemap dışı
map: updated (labDiagnostic, Diagnostic)
next:
- kullanıcı: Vercel env değerlerini gir → redeploy → /sprechen'de erişim kodu; Google AI Studio bütçe sınırı
- gerçek cihazda doğrula: VAD eşikleri, kayıt, Gemini feedback/replay/Live (iOS AudioWorklet)
- açık: de-CH ses adlarını Azure'da doğrula; Lobby Noise reverb/sessiz misafir; adaptMix eşiklerini kullanım verisiyle ayarla

risk:
- Gemini model adları/kota canlıda doğrulanmadı; Live token uç noktası v1alpha
- Kota örnek başına bellek içi; sağlayıcı panelinde bütçe sınırı şart

audit_first:
- AGENTS.md, .ai/CONTINUATION.md, docs/SPEAKING_LAB_SPEC.md (sondaki uygulama notları)
- src/lib/labModel.ts, labPlanner.ts, labDiagnostic.ts, src/features/speaking/*, api/*

avoid:
- doğrulama komutlarını `;` ile commit'e zincirleme (lint hatası commit'i durdurmadı → Vercel ERROR); önce ayrı çalıştır, geçince commit et
- Gemini anahtarını istemciye/tokena koyma; kısıtsız token üretme
- AI önerisini kullanıcı onayı olmadan karta çevirme; konuşma sırasında düzeltme
- AI personalarında/kalıplarda Sie kullanma (otel: herkese du/ihr)
- kayıtları buluta/yedeğe koyma; Lobby Noise'ta Web Speech kullanma
- yeni SRS/TTS/DB sistemi; mobil alt menüye 8. sekme
- verbose final chat
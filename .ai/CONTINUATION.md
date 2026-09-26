# AI_STATE

style: compact handoff; auditable shorthand; no client-style reports
keys: st=state, phase=current phase, last=last work, chg=changes, f=file, a=action, n=note, vfy=verification, c=command, r=result, risk=real risk, next=required action, avoid=do-not-do

st: stable
phase: split
last: "Speaking Lab faz 9b: Gespräch Live — çerez korumalı /api/lab-live-token (tek kullanımlık, kilitli kurulumlu ephemeral token) + tarayıcıdan doğrudan Gemini Live WSS (16 kHz PCM mikrofon, 24 kHz çalma, söz kesmede susma) + 6 du/ihr senaryo + oturum sonunda döküm üzerinden AI geri bildirimi. Faz 9 tamam (9a Work Replay dahil, henüz main'e alınmadı)."

pr: "#48 merged (faz 1–8); faz 9a+9b bu dalda, PR açılmadı"

chg:
- f: api/lab-live-token.ts
  a: auth
  n: POST {scenarioId}; 401/503(GEMINI_LIVE_MODEL yok)/400/429 (LAB_DAILY_LIVE_SESSIONS, varsayılan 4); v1alpha/auth_tokens gövdesi SDK'dan doğrulandı; yanıt {token, model, maxMinutes: 5}
- f: src/lib/liveClient.ts, src/lib/liveAudio.ts
  a: add
  n: LiveConversation (start/stop/isSpeaking), satır içi AudioWorklet (+ScriptProcessor yedeği), ~100 ms paket; downsample/floatToPcm16/pcm16ToFloat/base64; parseServerMessage
- f: src/content/speaking/liveScenarios.ts
  a: add
  n: 6 senaryo (misafir 4, şef 1, meslektaş 1), persona + gizli komplikasyon + seviye; buildLiveInstruction (du/ihr, düzeltme yok, bir kez yanlış anla, seviye ≥3 söz kes, fiyat uydurma)
- f: src/features/speaking/LiveConversation.tsx, src/pages/Speaking.tsx
  a: add
  n: pick→connecting→live (5 dk sayaç, metni göster/gizle, Bitir)→done (döküm + AiFeedback transcript); ana ekranda Gespräch Live kartı (ilk sırada)
- f: api/lab-feedback.ts, src/lib/labFeedback.ts, src/lib/labAi.ts, src/features/speaking/AiFeedback.tsx, api/lab-auth.ts
  a: edit
  n: döküm modu (ses yerine transcript), kind 'live'; requestTranscriptFeedback, requestLiveToken; AccessStatus.liveConfigured
- f: src/lib/liveAudio.test.ts, src/test/lab-api.test.ts, src/test/live-conversation.test.tsx
  a: test
  n: PCM/base64/yeniden örnekleme, mesaj ayrıştırma, token gövdesi (uses 1, kilitli kurulum, anahtar sızmıyor), kota, döküm geri bildirimi, UI akışı

vfy:
- c: npm run validate:vocabulary
  r: pass
- c: npm test
  r: pass
- c: npm run lint
  r: pass
- c: npm run build
  r: pass
- c: Chromium + Playwright routeWebSocket (sahte Gemini Live) + sahte mikrofon
  r: pass (doğru WSS URL, setup {model}, 38 ses paketi audio/pcm;rate=16000, gelen ses çalındı, döküm özete geldi)
- c: gerçek Gemini Live
  r: skip (anahtar yok)

env: GEMINI_API_KEY, GEMINI_MODEL, GEMINI_LIVE_MODEL (yeni), LAB_ACCESS_CODE, LAB_DAILY_AI_CALLS, LAB_DAILY_LIVE_SESSIONS (ops.)
seo: değişmedi; /sprechen kişisel → sitemap dışı
map: updated (api/lab-live-token, liveClient, LiveConversation)
next:
- kullanıcı: Vercel env'e GEMINI_LIVE_MODEL (Google AI Studio'daki canlı ses modeli adı) ekle → redeploy; faz 9 için PR istenirse aç + birleştir
- "devam" → faz 10: Speaking Diagnostic (3 akşam × ~8 dk; SPEAKING_LAB_SPEC §10: parça1 Reflex+telefon+beklenmedik soru, parça2 Lobby Noise merdiveni+Ear, parça3 Explain 120/60 + görüş + şikâyet) → 8 beceri profili; adaptif karışım (LAB_WEIGHTS son 5 oturum başarısına göre ±5, %5–%60); errorStats (AI hata etiketleri → LearnerModel, zayıf etikete göre kalıp seçimi)
- açık: replay store dışa aktarımda yok; Austrian Ear konuşmacı çeşitliliği; Lobby Noise reverb/sessiz misafir; gerçek cihazda VAD/kayıt/Live (iOS AudioWorklet) doğrulaması

risk:
- Gemini Live model adı/kota/gecikme canlıda doğrulanmadı; token uç noktası "experimental" (v1alpha) — Google değiştirebilir
- Canlı konuşma sesi Google'a gider (UI'da belirtiliyor); cihazda kayıt tutulmaz
- Kota örnek başına bellek içi; sağlayıcı panelinde bütçe sınırı şart

audit_first:
- AGENTS.md, .ai/CONTINUATION.md, docs/SPEAKING_LAB_SPEC.md (sondaki faz 8/9b notları)
- api/*, src/lib/liveClient.ts, src/lib/liveAudio.ts, src/lib/labAi.ts, src/features/speaking/*

avoid:
- Gemini anahtarını istemciye/tokena koyma; kısıtsız (bidiGenerateContentSetup'sız) token üretme
- AI önerisini kullanıcı onayı olmadan karta çevirme; konuşma sırasında düzeltme
- AI personalarında/kalıplarda Sie kullanma (otel: herkese du/ihr)
- kayıtları buluta/yedeğe koyma; Lobby Noise'ta Web Speech kullanma
- yeni SRS/TTS/DB sistemi; mobil alt menüye 8. sekme
- verbose final chat

# AI_STATE

style: compact handoff; auditable shorthand; no client-style reports
keys: st=state, phase=current phase, last=last work, chg=changes, f=file, a=action, n=note, vfy=verification, c=command, r=result, risk=real risk, next=required action, avoid=do-not-do

st: stable
phase: split
last: "Speaking Lab faz 8: Gemini geri bildirimi (/api/lab-feedback: ses + görev → verbatim döküm + tek ana hata JSON, sunucu+istemci doğrulama) + erişim koruması (LAB_ACCESS_CODE → /api/lab-auth HMAC HttpOnly çerez; /api/tts de korunur, önbellek private) + istemci: erişim kodu kartı, Explain/Shadow sonrası prompt→recast→doğal ifade→düzeltme SRS kartı."

chg:
- f: api/_lab.ts
  a: add
  n: accessToken (HMAC-SHA256), safeEqual (timingSafeEqual), parseCookies, isAuthorized, accessCookie (Path=/api; HttpOnly; Secure; SameSite=Strict; 180 gün), takeQuota (bellek içi günlük), dailyLimit (LAB_DAILY_AI_CALLS, varsayılan 60)
- f: api/lab-auth.ts
  a: add
  n: GET {configured, aiConfigured, authorized}; POST {code} (yanlış → 400 ms gecikme + 401); DELETE çerez temizler
- f: api/lab-feedback.ts
  a: add
  n: POST {audioBase64 ≤4 MB, mimeType audio/*, task}; 401/503/400/413/429; Gemini REST generateContent (x-goog-api-key başlığı, inline_data, responseMimeType JSON, temp 0.2); validateFeedback; GEMINI_MODEL env zorunlu
- f: api/tts.ts
  a: auth
  n: LAB_ACCESS_CODE ayarlıysa çerezsiz 401 + Cache-Control private; ayarlı değilse eski davranış
- f: src/lib/labFeedback.ts, src/lib/labAi.ts, src/lib/speaking.ts
  a: add
  n: ERROR_TAGS (15) + TR etiketleri, FeedbackTask/LabFeedback, validateFeedback, buildFeedbackPrompt (verbatim, tek ana hata, du/ihr asla Sie, Avusturya varyantı hata değil, emin değilse null, otel bilgisi uydurma); istemci getAccessStatus/submitAccessCode/signOutAccess/requestFeedback + hata metinleri; fixCard (moduleId speak-fix)
- f: src/features/speaking/AiFeedback.tsx, src/features/speaking/AiAccessCard.tsx, src/features/speaking/Explain.tsx, src/features/speaking/Shadow.tsx, src/pages/Speaking.tsx, src/features/speaking/LobbyNoise.tsx
  a: add
  n: sunucu ayarlı değilse gizli; AI kapsam önerisi checkbox'ları doldurur; RoundResult.blob
- f: src/lib/labFeedback.test.ts, src/test/lab-api.test.ts, src/test/ai-feedback.test.tsx
  a: test
  n: doğrulayıcı/prompt, auth çerezi (kod çerezde yok), 401/503/400/429, anahtar yalnız başlıkta, tts koruması, UI akışı + düzeltme kartı

vfy:
- c: npm run validate:vocabulary
  r: pass
- c: npm test
  r: pass
- c: npm run lint
  r: pass
- c: npm run build
  r: pass
- c: git diff --check
  r: pass
- c: canlı Gemini çağrısı
  r: skip (anahtar yok; kullanıcı Vercel env ekleyecek)

env: GEMINI_API_KEY, GEMINI_MODEL (güncel ad Google dokümanından, to verify), LAB_ACCESS_CODE, LAB_DAILY_AI_CALLS (ops.) — yalnız Vercel sunucu ortamı
auth: LAB_ACCESS_CODE ayarlanınca Azure TTS de yalnız yetkili cihazlarda çalışır; cihazda Speaking Lab ana ekranındaki kartla kod bir kez girilir
seo: değişmedi; /sprechen kişisel → sitemap dışı; /api/* index dışı
map: updated (api, auth)
next:
- kullanıcı: Vercel → Project Settings → Environment Variables: GEMINI_API_KEY, GEMINI_MODEL, LAB_ACCESS_CODE ekle → redeploy → telefonda /sprechen'de kodu gir; Google AI Studio'da bütçe/limit ayarla
- "devam" → faz 9: Gespräch Live (Gemini Live, sunucuda kısıtlı ephemeral token /api/lab-live-token, çerez korumalı; persona du/ihr; oturum 5 dk / gün 20 dk) + Work Replay ("Bugün takıldım": 60 sn anlatım → /api/lab-feedback benzeri uç nokta → 3–4 kalıp önerisi → kullanıcı onayı → speak-replay kartları)
- faz 10: Diagnostic (3×8 dk) + adaptif karışım + hata istatistikleri LearnerModel'e (errorStats)
- açık: Austrian Ear konuşmacı çeşitliliği; Lobby Noise reverb/sessiz misafir; gerçek cihazda VAD/kayıt (iOS) — to verify

risk:
- Kota örnek başına bellek içi; kesin maliyet sınırı sağlayıcı panellerinde ayarlanmalı
- Gemini REST istek biçimi/model adı canlıda doğrulanmadı (to verify); hata → 502 ve UI hata metni
- Explain/Shadow kaydı Gemini'ye yalnız "AI geri bildirim al" ile gönderilir (UI'da belirtilir)

audit_first:
- AGENTS.md, .ai/CONTINUATION.md, docs/SPEAKING_LAB_SPEC.md (sonundaki faz 8 notları)
- api/*, src/lib/labFeedback.ts, src/lib/labAi.ts, src/features/speaking/*

avoid:
- Gemini/Azure anahtarını istemciye koyma; erişim kodunu localStorage'a yazma (yalnız HttpOnly çerez)
- /api/tts'yi LAB_ACCESS_CODE varken public önbellekle döndürme
- AI personalarında/kalıplarda Sie kullanma (otel: herkese du/ihr)
- kayıtları buluta/yedeğe koyma; Lobby Noise'ta Web Speech kullanma
- yeni SRS/TTS/DB sistemi; içeriği düz yazıdan otomatik üretme; mobil alt menüye 8. sekme
- verbose final chat

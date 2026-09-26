# AI_STATE

style: compact handoff; auditable shorthand; no client-style reports
keys: st=state, phase=current phase, last=last work, chg=changes, f=file, a=action, n=note, vfy=verification, c=command, r=result, risk=real risk, next=required action, avoid=do-not-do

st: stable
phase: split
last: "Speaking Lab faz 9a: 'Bugün takıldım' (Work Replay) — yazı ve/veya 60 sn ses → /api/lab-replay (Gemini) → özet + 3–4 du/ihr kalıp + mini rol oyunu; kullanıcı düzenler/eler/onaylar → speak-replay kartları (yarın vadeli) + kv replay:<profileId>; kalıp tekrarı artık speak-fix ve speak-replay kartlarını da TR anlamıyla çalıştırıyor."

pr: "#48 (faz 1–8) merged → main 417665a; dal main'den yeniden başlatıldı"

chg:
- f: api/lab-replay.ts
  a: add
  n: POST {text ≤2000 | audioBase64 ≤4 MB + mimeType}; 401/503/400/413/429; callGeminiJson; validateReplay
- f: api/_lab.ts, api/lab-feedback.ts
  a: refactor
  n: callGeminiJson (x-goog-api-key başlığı, JSON yanıt), safeJson, MAX_AUDIO_B64, AUDIO_TYPES ortak
- f: src/lib/labReplay.ts
  a: add
  n: ReplayChunk/ReplayRoleplay/ReplaySuggestion, validateReplay (Sie/Ihnen/Ihre içeren öneri atılır, en fazla 4 kalıp), buildReplayPrompt
- f: src/lib/labAi.ts
  a: edit
  n: postJson ortak hata eşlemesi; requestReplay; requestFeedback postJson'a taşındı
- f: src/lib/speaking.ts, src/lib/db.ts
  a: edit
  n: replayCard (rp:<slug>, speak-replay, dueAt +12 sa), PRACTICE_MODULES; loadReplayStore/saveReplayStore (meta + son 20 rol oyunu); deleteProfileData replay: siler
- f: src/features/speaking/WorkReplay.tsx, src/features/speaking/drills.tsx, src/pages/Speaking.tsx
  a: add
  n: erişim/AI yoksa açıklamalı boş durum; düzenlenebilir öneriler; kayıtlı rol oyunları (önce sesli cevap, sonra örnek); ana ekranda "Bugün takıldım" kısayolu
- f: src/lib/labReplay.test.ts, src/test/lab-api.test.ts, src/test/work-replay.test.tsx, src/test/speaking-page.test.tsx
  a: test
  n: doğrulayıcı/prompt/kart, replay uç noktası, onay akışı (yalnız işaretliler kart olur), kalıp tekrarında replay kartı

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
  r: skip (anahtar yok)

env: GEMINI_API_KEY, GEMINI_MODEL, LAB_ACCESS_CODE, LAB_DAILY_AI_CALLS (ops.) — Vercel sunucu ortamı (kullanıcı ekleyecek)
seo: değişmedi; /sprechen kişisel → sitemap dışı
map: updated (api/lab-replay, WorkReplay)
next:
- "devam" → faz 9b Gespräch Live: Gemini Live API (WebSocket) için sunucuda kısıtlı ephemeral token (/api/lab-live-token, çerez korumalı, model/sistem talimatı/ses ayarı token içinde kilitli, tek kullanım, kısa ömür), istemci mikrofon → PCM 16 kHz akış, ses çıkışı çalma, persona du/ihr (misafir/şef/meslektaş), söz kesme, oturum 5 dk / gün 20 dk (env), konuşma sırasında düzeltme yok → sonda /api/lab-feedback benzeri özet. Live API mesaj biçimi/model adı/ephemeral token uç noktası resmî dokümandan to verify (bu ortamdan ai.google.dev erişilemiyor) → gerekirse kullanıcıdan doküman bağlantısı iste
- faz 10: Diagnostic (3×8 dk) + adaptif karışım + errorStats (AI hata etiketleri LearnerModel'e)
- açık: replay store dışa aktarımda yok; Austrian Ear konuşmacı çeşitliliği; Lobby Noise reverb/sessiz misafir; gerçek cihazda VAD/kayıt (iOS)

risk:
- Gemini istek/yanıt biçimi canlıda doğrulanmadı; hata → UI hata metni
- Kota örnek başına bellek içi; sağlayıcı panelinde bütçe sınırı şart

audit_first:
- AGENTS.md, .ai/CONTINUATION.md, docs/SPEAKING_LAB_SPEC.md
- api/*, src/lib/labAi.ts, src/lib/labReplay.ts, src/lib/labFeedback.ts, src/features/speaking/*

avoid:
- AI önerisini kullanıcı onayı olmadan karta/kalıba çevirme
- Gemini/Azure anahtarını istemciye koyma; erişim kodunu localStorage'a yazma
- AI personalarında/kalıplarda Sie kullanma (otel: herkese du/ihr)
- kayıtları buluta/yedeğe koyma; Lobby Noise'ta Web Speech kullanma
- yeni SRS/TTS/DB sistemi; mobil alt menüye 8. sekme
- verbose final chat

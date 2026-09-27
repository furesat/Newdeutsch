# AI_STATE

style: compact handoff; auditable shorthand; no client-style reports
keys: st=state, phase=current phase, last=last work, chg=changes, f=file, a=action, n=note, vfy=verification, c=command, r=result, risk=real risk, next=required action, avoid=do-not-do

st: stable
phase: done
last: "Speaking Lab faz 11: Gizlilik kartı (AI anahtarı cihazda kapat, kayıt özeti + tümünü sil), AI geri bildiriminde 'Bu düzeltme yanlış' (errorStats geri alınır, yeni eklenen düzeltme kartı silinir), Work Replay deposu yedeğe eklendi."

chg:
- f: src/features/speaking/LabPrivacyCard.tsx, src/lib/labAi.ts, src/pages/Speaking.tsx, AiAccessCard.tsx, WorkReplay.tsx, LiveConversation.tsx
  a: add
  n: isAiDisabled/setAiDisabled, AccessStatus.disabled, AI_DISABLED_TEXT; kart ana ekranın sonunda
- f: src/features/speaking/AiFeedback.tsx, src/lib/labModel.ts, src/lib/db.ts
  a: edit
  n: forgetErrors, hasCard/deleteCard, getRecordingStats/deleteAllRecordings, normalizeReplayStore + replayByProfile
- f: src/test/lab-privacy.test.tsx, src/test/ai-feedback.test.tsx, src/lib/labModel.test.ts, src/test/speaking-page.test.tsx
  a: test
  n: anahtar/erişim maskesi, iki adımlı silme, "bu yanlış" akışı, forgetErrors

vfy:
- c: npm run validate:vocabulary
  r: pass
- c: npm test
  r: pass (215)
- c: npm run lint
  r: pass
- c: npm run build
  r: pass
- c: replay export/import gerçek IndexedDB
  r: skip (fake-indexeddb yok; tip kontrolü geçti)

env: GEMINI_API_KEY, GEMINI_MODEL, GEMINI_LIVE_MODEL, LAB_ACCESS_CODE, LAB_DAILY_AI_CALLS, LAB_DAILY_LIVE_SESSIONS (ops.)
seo: değişmedi; /sprechen kişisel → sitemap dışı
map: updated (labDiagnostic, Diagnostic)
next:
- kullanıcı: Vercel env değerlerini gir → redeploy → /sprechen'de erişim kodu; Google AI Studio bütçe sınırı
- gerçek cihazda doğrula: VAD eşikleri, kayıt, Gemini feedback/replay/Live (iOS AudioWorklet)
- açık (sıradaki faz 12 adayı): Austrian Ear konuşmacı havuzu (aynı cümle 3 ses, §5.5; Azure ses listesi to verify); konuşmacı çeşitliliği; Lobby Noise reverb/sessiz misafir; adaptMix eşiklerini kullanım verisiyle ayarla

risk:
- Gemini model adları/kota canlıda doğrulanmadı; Live token uç noktası v1alpha
- Kota örnek başına bellek içi; sağlayıcı panelinde bütçe sınırı şart

audit_first:
- AGENTS.md, .ai/CONTINUATION.md, docs/SPEAKING_LAB_SPEC.md (sondaki uygulama notları)
- src/lib/labModel.ts, labPlanner.ts, labDiagnostic.ts, src/features/speaking/*, api/*

avoid:
- Gemini anahtarını istemciye/tokena koyma; kısıtsız token üretme
- AI önerisini kullanıcı onayı olmadan karta çevirme; konuşma sırasında düzeltme
- AI personalarında/kalıplarda Sie kullanma (otel: herkese du/ihr)
- kayıtları buluta/yedeğe koyma; Lobby Noise'ta Web Speech kullanma
- yeni SRS/TTS/DB sistemi; mobil alt menüye 8. sekme
- verbose final chat
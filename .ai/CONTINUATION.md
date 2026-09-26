# AI_STATE

style: compact handoff; auditable shorthand; no client-style reports
keys: st=state, phase=current phase, last=last work, chg=changes, f=file, a=action, n=note, vfy=verification, c=command, r=result, risk=real risk, next=required action, avoid=do-not-do

st: stable
phase: done
last: "Speaking Lab faz 10: 3 parçalı Speaking Diagnostic (~8 dk/parça) → 8 beceri profili; adaptif oturum karışımı (kova başarısına göre ±%5, %5–%60); AI hata etiketleri → errorStats → sık hataya uyan yeni kalıplar öne. Faz 9a+9b+10 PR ile main'e alınıyor."

chg:
- f: src/lib/labModel.ts
  a: edit
  n: mix, mixHistory, errorStats, diagnostic; recordBucketScore/adaptMix/recordErrors/topErrorTags/markDiagnosticPart; normalize geriye uyumlu
- f: src/lib/labPlanner.ts, src/features/speaking/SessionPlayer.tsx
  a: edit
  n: blok kovası, model.mix'ten seçim, blockScore; oturum sonunda adaptMix; onComplete/title
- f: src/lib/speaking.ts, src/features/speaking/drills.tsx, src/features/speaking/AiFeedback.tsx
  a: edit
  n: pickNewChunks priorityTags + chunkMatchesTags; confident hata etiketleri modele yazılır
- f: src/lib/labDiagnostic.ts, src/features/speaking/Diagnostic.tsx, src/pages/Speaking.tsx
  a: add
  n: DIAGNOSTIC_PARTS, DiagnosticSession, DiagnosticCard, FocusCard (8 beceri + sık hatalar)
- f: src/lib/labModel.test.ts, src/test/diagnostic.test.tsx, src/lib/labPlanner.test.ts, src/lib/speaking.test.ts, src/test/ai-feedback.test.tsx
  a: test
  n: karışım/sınırlar, hata sayımı, normalize, kova planı, ölçüm akışı

vfy:
- c: npm run validate:vocabulary
  r: pass
- c: npm test
  r: pass (210)
- c: npm run lint
  r: pass
- c: npm run build
  r: pass

env: GEMINI_API_KEY, GEMINI_MODEL, GEMINI_LIVE_MODEL, LAB_ACCESS_CODE, LAB_DAILY_AI_CALLS, LAB_DAILY_LIVE_SESSIONS (ops.)
seo: değişmedi; /sprechen kişisel → sitemap dışı
map: updated (labDiagnostic, Diagnostic)
next:
- kullanıcı: Vercel env değerlerini gir → redeploy → /sprechen'de erişim kodu; Google AI Studio bütçe sınırı
- gerçek cihazda doğrula: VAD eşikleri, kayıt, Gemini feedback/replay/Live (iOS AudioWorklet)
- açık: replay store dışa aktarımda yok; Austrian Ear konuşmacı çeşitliliği; Lobby Noise reverb/sessiz misafir; adaptMix eşiklerini kullanım verisiyle ayarla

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
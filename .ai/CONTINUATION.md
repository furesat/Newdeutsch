# AI_STATE

style: compact handoff; auditable shorthand; no client-style reports
keys: st=state, phase=current phase, last=last work, chg=changes, f=file, a=action, n=note, vfy=verification, c=command, r=result, risk=real risk, next=required action, avoid=do-not-do

st: stable
phase: done
last: "C1 müfredat sayfasına (/c1) Speaking Lab giriş kartı eklendi (C1 Referans kartının altında). Faz 9a+9b+10 PR #49 ile main'de."
pr: "#49 merged; bu değişiklik main'den yeniden başlatılan dalda"

chg:
- f: src/pages/C1Curriculum.tsx
  a: edit
  n: /sprechen bağlantı kartı (Dashboard kartıyla aynı stil)
- f: src/test/c1.test.tsx
  a: test
  n: kartın /sprechen'e bağlandığını doğrular

vfy:
- c: npm test
  r: pass (210)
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
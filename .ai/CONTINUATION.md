# AI_STATE

style: compact handoff; auditable shorthand; no client-style reports
keys: st=state, phase=current phase, last=last work, chg=changes, f=file, a=action, n=note, vfy=verification, c=command, r=result, risk=real risk, next=required action, avoid=do-not-do

st: stable
phase: split
last: "Speaking Lab faz 4: tam ürün spesifikasyonu docs/SPEAKING_LAB_SPEC.md yazıldı (ekranlar, oturum motoru, egzersiz aileleri, metrik tanımları, geri bildirim protokolü, Gemini mimarisi, veri modeli, Diagnostic, fazlar 5–10 + kabul kriterleri). Sie teyit edildi. Kod değişmedi."

chg:
- f: src/lib/speaking.ts
  a: add
  n: cardFromChunk (id s:<chunkId>, front=situation, back=de), pickNewChunks (vadesi gelen <8 ise tamamla), blitzPool/pickBlitzRound ("…" çerçeveler hariç)
- f: src/lib/db.ts
  a: edit
  n: getCardsForModule(moduleId) aktif profil kapsamlı
- f: src/pages/Speaking.tsx
  a: add
  n: menü + ChunkSession (SRS puanlama, SayCheck listenOnce+scorePronunciation, focus notu) + BlitzSession (geri sayım, cevapta TTS, bilemediklerin SRS'e) + DialectList
- f: src/App.tsx, src/pages/Dashboard.tsx
  a: edit
  n: lazy /sprechen route; Dashboard Sprechtrainer kartı (alt menüye eklenmedi: mobil 7 sekme dolu)
- f: src/lib/speaking.test.ts, src/test/speaking-page.test.tsx, src/test/smoke.test.tsx
  a: test
  n: yardımcılar, sayfa akışları, rota koruması
- f: AGENTS.md, .ai/MAP.md, docs/SPEAKING_COACH_PLAN.md
  a: docs
  n: rota/yapı/faz durumu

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

seo: /sprechen kişisel ilerleme → sitemap dışı; public metadata değişmedi
map: updated
next:
- "devam" → faz 5 (SPEAKING_LAB_SPEC.md §15): Lab ana ekranı 5/15/30/Frei, yerel VAD + kalibrasyon, Reflex, Dexie v4 attempts, LearnerModel, oturum motoru v1, işlev taksonomisi + ≥60 kalıp. Büyük → kendi içinde 5a (VAD+Reflex+attempts) / 5b (motor+ana ekran+kalıplar) bölünebilir
- açık (to verify): SPEAKING_LAB_SPEC.md §16

risk:
- Speak kartları genel /review havuzunda da görünür (ön yüz TR durum, arka yüz DE) — bilinçli; ayırmak gerekirse Review'da moduleId 'speak' filtrelenebilir
- Web Speech tanıma iOS Safari'de sınırlı; SayCheck desteklenmiyorsa gizlenir

audit_first:
- AGENTS.md, .ai/CONTINUATION.md, docs/SPEAKING_LAB_SPEC.md, docs/SPEAKING_COACH_PLAN.md
- src/pages/Speaking.tsx, src/lib/speaking.ts, src/content/speaking/*, src/lib/tts.ts, src/lib/azureSpeech.ts

avoid:
- kalıpları sözlüğe/kelime haznesine "kelime" olarak ekleme; ayrı kart türü (moduleId 'speak') kullan
- yeni SRS/TTS/DB sistemi kurma; kayıtları buluta gönderme; Gemini anahtarını istemciye koyma
- mobil alt menüye 8. sekme ekleme (sığmıyor)
- verbose final chat

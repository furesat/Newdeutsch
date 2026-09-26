# AI_STATE

style: compact handoff; auditable shorthand; no client-style reports
keys: st=state, phase=current phase, last=last work, chg=changes, f=file, a=action, n=note, vfy=verification, c=command, r=result, risk=real risk, next=required action, avoid=do-not-do

st: stable
phase: split
last: "Sprechtrainer faz 3: /sprechen sayfası (kalıp SRS + mikrofon kontrolü, 5 sn Blitz, Salzburg kulağı) + Dashboard girişi; mevcut SRS/Dexie cards üzerinde moduleId 'speak'."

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
- "devam" → faz 4: Gürültüde dinleme (Hören im Lärm) — Web Audio ile üretilen gürültü (pembe/kalabalık benzeri) + TTS misafir cümlesi, kademeli SNR/ses kısma; görev: anlamını seç/sesli tekrar; takılınca repair kalıbı öner. Not: Azure TTS audio element'i ile Web Speech farklı; gürültü ayrı AudioContext kaynağı olarak eşzamanlı çalınabilir
- faz 5–8: docs/SPEAKING_COACH_PLAN.md §8
- açık: Sie/du teyidi; Gemini anahtarı/model/fiyat to verify

risk:
- Speak kartları genel /review havuzunda da görünür (ön yüz TR durum, arka yüz DE) — bilinçli; ayırmak gerekirse Review'da moduleId 'speak' filtrelenebilir
- Web Speech tanıma iOS Safari'de sınırlı; SayCheck desteklenmiyorsa gizlenir

audit_first:
- AGENTS.md, .ai/CONTINUATION.md, docs/SPEAKING_COACH_PLAN.md
- src/pages/Speaking.tsx, src/lib/speaking.ts, src/content/speaking/*, src/lib/tts.ts, src/lib/azureSpeech.ts

avoid:
- kalıpları sözlüğe/kelime haznesine "kelime" olarak ekleme; ayrı kart türü (moduleId 'speak') kullan
- yeni SRS/TTS/DB sistemi kurma; kayıtları buluta gönderme; Gemini anahtarını istemciye koyma
- mobil alt menüye 8. sekme ekleme (sığmıyor)
- verbose final chat

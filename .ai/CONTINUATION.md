# AI_STATE

style: compact handoff; auditable shorthand; no client-style reports
keys: st=state, phase=current phase, last=last work, chg=changes, f=file, a=action, n=note, vfy=verification, c=command, r=result, risk=real risk, next=required action, avoid=do-not-do

st: stable
phase: split
last: "Sprechtrainer faz 2: kullanıcı cevapları (gürültüde sessiz konuşma, karmaşık anlatım, küçük hatalar, Salzburg lehçesi, kayıt OK, Gemini) plana işlendi; tipli kalıp bankası + lehçe anlama listesi + testler eklendi. UI/rota yok."

chg:
- f: src/content/speaking/types.ts, reception.ts, dialect.ts, index.ts
  a: add
  n: 63 resepsiyon kalıbı (DE/TR/EN, register formal|informal|neutral, category, focus doğruluk notu) + 25 Avusturya/Salzburg anlama öğesi (receptive only)
- f: src/test/speaking-content.test.ts
  a: test
  n: zorunlu alanlar, benzersiz id/DE, kategori kapsaması (repair/explain ≥5), formal kalıpta du yok
- f: docs/SPEAKING_COACH_PLAN.md
  a: docs
  n: kullanıcı cevapları, gürültüde dinleme + doğruluk araştırması, Gemini, fazlar 3–8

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

seo: unchanged; planned /sprechen* routes personal → noindex, not sitemap
map: unchanged (content dir added, no route/entry change)
next:
- "devam" → faz 3: /sprechen sayfası (lazy route in src/App.tsx) + sesli üretim SRS (kart id `s:<chunkId>`, mevcut srs.ts/cards.ts/Dexie cards, profil-kapsamlı) + Blitz (TR ipucu → 5 sn) + lehçe anlama kartları; MAP.md + nav güncelle
- faz 4–8: docs/SPEAKING_COACH_PLAN.md §8
- açık: Sie/du teyidi; Gemini anahtarı/model/fiyat to verify

audit_first:
- AGENTS.md, .ai/CONTINUATION.md, docs/SPEAKING_COACH_PLAN.md
- src/content/speaking/*, src/lib/srs.ts, src/lib/cards.ts, src/lib/tts.ts, src/lib/pronunciation.ts, src/store/useStore.ts, src/pages/Review.tsx

avoid:
- kalıpları sözlüğe/kelime haznesine "kelime" olarak ekleme (uzun cümle); ayrı kart türü kullan
- yeni SRS/TTS/DB sistemi kurma; kayıtları buluta gönderme; Gemini anahtarını istemciye koyma
- kalıp içeriğini düz yazıdan otomatik üretme
- verbose final chat

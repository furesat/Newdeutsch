# AI_STATE

style: compact handoff; auditable shorthand; no client-style reports
keys: st=state, phase=current phase, last=last work, chg=changes, f=file, a=action, n=note, vfy=verification, c=command, r=result, risk=real risk, next=required action, avoid=do-not-do

st: stable
phase: split
last: "Speaking Lab faz 5b: 15 konuşma işlevi × 4 = 60 elle yazılmış kalıp (du/ihr, DE/TR/EN, focus) + Reflex işlev turu (reflex-function) + tüm banka SPEAKING_CHUNKS ile kalıp tekrarı/Blitz'e bağlandı."

chg:
- f: src/content/speaking/types.ts
  a: edit
  n: ChunkFunction (15 İngilizce enum) + SpeakingChunk.fn?
- f: src/content/speaking/functions.ts
  a: add
  n: FUNCTION_LABELS (de/tr) + FUNCTION_CHUNKS (id fn-<fn>-NN, mevcut category değerleri)
- f: src/content/speaking/index.ts
  a: edit
  n: SPEAKING_CHUNKS = RECEPTION_CHUNKS + FUNCTION_CHUNKS
- f: src/features/speaking/Reflex.tsx
  a: edit
  n: ReflexVariant situation|function; kurulumda iki başlat düğmesi; işlev turunda büyük DE işlev adı + TR + durum; attempt exerciseType reflex-function
- f: src/pages/Speaking.tsx, src/lib/speaking.ts, src/types/lab.ts
  a: edit
  n: kalıp tekrarı/Blitz tüm bankayı kullanır; latencyTrend tüm reflex-* türleri; LabExerciseType genişledi
- f: src/test/speaking-content.test.ts, src/test/speaking-page.test.tsx
  a: test
  n: 15 işlev ≥4 kalıp, id/işlev uyumu, tüm bankada benzersizlik + du/ihr (du-emir kipi dahil), işlev turu akışı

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

seo: değişmedi; /sprechen kişisel → sitemap dışı
map: updated (content/speaking)
next:
- "devam" → faz 5c (SPEAKING_LAB_SPEC §2.1, §3, §9): /sprechen ana ekranı 5/15/30/Frei + oturum motoru v1 (src/lib/labPlanner.ts: LAB_WEIGHTS, bütçe, kovalar %50/%25/%15/%10, deterministik random; yalnızca yerel egzersizler reflex-situation/reflex-function/chunk-srs/chunk-blitz/ear) + oturum oynatıcı (sırayla mevcut bileşenleri çalıştır, özet) + LearnerModel temel (kv `lab:<profileId>`, EWMA skill güncelleme) + exportData'ya attempts
- sonra reflex-interrupt (TTS söz kesme + turn recovery) → faz 6 Lobby Noise
- açık (to verify): SPEAKING_LAB_SPEC §16; gerçek telefonda mikrofon eşiği

risk:
- Enerji VAD gerçek cihazda doğrulanmadı
- Speak kartları genel /review havuzunda da görünür (bilinçli); yeni banka ile havuz 123 kalıba çıktı ama günlük doz 8 ile sınırlı

audit_first:
- AGENTS.md, .ai/CONTINUATION.md, docs/SPEAKING_LAB_SPEC.md
- src/pages/Speaking.tsx, src/features/speaking/Reflex.tsx, src/lib/speaking.ts, src/content/speaking/*, src/lib/db.ts

avoid:
- kalıplarda/AI personalarında Sie kullanma (otel: herkese du/ihr)
- mikrofon sesini kaydetme/buluta gönderme (faz 7'ye kadar kayıt yok)
- yeni SRS/TTS/DB sistemi; kalıpları sözlüğe kelime olarak ekleme; kalıpları düz yazıdan otomatik üretme
- Gemini anahtarını istemciye koyma; mobil alt menüye 8. sekme
- verbose final chat

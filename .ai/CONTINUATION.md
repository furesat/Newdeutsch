# AI_STATE

style: compact handoff; auditable shorthand; no client-style reports
keys: st=state, phase=current phase, last=last work, chg=changes, f=file, a=action, n=note, vfy=verification, c=command, r=result, risk=real risk, next=required action, avoid=do-not-do

st: stable
phase: split
last: "Speaking Lab faz 5c: /sprechen ana ekranı 5/15/30/Frei + oturum motoru v1 (labPlanner) + oturum oynatıcı + kişisel beceri profili (labModel, kv lab:<profileId>) + yedeklemeye attempts/lab eklendi. Faz 5 tamam."

chg:
- f: src/lib/labPlanner.ts
  a: add
  n: planSession(minutes, model, {dueCount}, random): ısınma (5 dk/kalıp yoksa Blitz, yoksa chunk-srs), LAB_WEIGHTS kovaları, BLOCK_SPECS (count/estSeconds/skill/maxPerSession), üst üste ≤2; applyBlockResult → beceri gözlemi
- f: src/lib/labModel.ts
  a: add
  n: SkillId (8), SKILL_LABELS TR, default 50/0, normalize (sınır doğrulama), observeSkill EWMA α .3/.1, latencyToScore (3000→0, 800→100), RATING_SCORES
- f: src/features/speaking/drills.tsx
  a: add
  n: ChunkSession/BlitzSession/DialectList/SayCheck/SubHeader Speaking.tsx'ten taşındı; limit + onDone(BlockResult)
- f: src/features/speaking/Reflex.tsx
  a: edit
  n: variant/count/onDone props (oturumda sabit tur türü)
- f: src/features/speaking/SessionPlayer.tsx
  a: add
  n: blok giriş kartı → blok → profil güncelle (loadLabModel/saveLabModel) → özet
- f: src/pages/Speaking.tsx, src/pages/Dashboard.tsx
  a: edit
  n: başlık Speaking Lab; süre düğmeleri; hazır kart = vadesi gelen + bugünkü yeni; FocusCard (ölçülmüş beceriler + odak); Dashboard kart metni
- f: src/lib/db.ts
  a: db
  n: loadLabModel/saveLabModel; BackupBundle.attempts/labByProfile (opsiyonel, eski yedeklerle uyumlu); deleteProfileData lab: siler
- f: src/lib/labPlanner.test.ts, src/test/speaking-page.test.tsx
  a: test
  n: bütçe/ısınma/zayıf beceri/sınırlar, EWMA, normalize, 5 dk oturum uçtan uca

vfy:
- c: npm run validate:vocabulary
  r: pass
- c: npm test
  r: pass
- c: npm run lint
  r: pass
- c: npm run build
  r: pass
- c: Chromium smoke /sprechen (ana ekran + 15 dk plan)
  r: pass
- c: git diff --check
  r: pass

seo: değişmedi; /sprechen kişisel → sitemap dışı
map: updated (labPlanner/labModel, features/speaking)
next:
- "devam" → reflex-interrupt (TTS misafir cümlesi ortasında kesilir → turn recovery latency) küçük adım; ardından faz 6 Lobby Noise (SPEAKING_LAB_SPEC §5.2: Azure /api/tts buffer + Web Audio gürültü, SNR saf fonksiyon, 2-down/1-up merdiven, "Was hast du verstanden?" → 2. dinleme → transcript; Azure yoksa boş durum)
- sonra faz 7 (Explain/Repeat Better/Shadow + kayıt), faz 8 (Gemini altyapısı + erişim kodu + kota)
- açık (to verify): SPEAKING_LAB_SPEC §16; gerçek telefonda mikrofon eşiği

risk:
- Enerji VAD gerçek cihazda doğrulanmadı
- Supabase legacy fallback yolu (device_state) tüm bundle'ı yazar → attempts de gider; profil tablosu yolu bunları içermez (lab modeli buluta senkron değil)
- 15 dk planı ~11 kısa blok üretir; kullanıcı geri bildirimine göre blok boyları ayarlanabilir

audit_first:
- AGENTS.md, .ai/CONTINUATION.md, docs/SPEAKING_LAB_SPEC.md
- src/pages/Speaking.tsx, src/features/speaking/*, src/lib/labPlanner.ts, src/lib/labModel.ts, src/lib/speaking.ts, src/lib/db.ts

avoid:
- kalıplarda/AI personalarında Sie kullanma (otel: herkese du/ihr)
- mikrofon sesini kaydetme/buluta gönderme (faz 7'ye kadar kayıt yok)
- yeni SRS/TTS/DB sistemi; kalıpları sözlüğe kelime olarak ekleme; kalıpları düz yazıdan otomatik üretme
- Gemini anahtarını istemciye koyma; mobil alt menüye 8. sekme
- verbose final chat

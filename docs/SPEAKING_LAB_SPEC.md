# Deutsch da! Speaking Lab — Ürün Spesifikasyonu (B2 → C1)

sürüm: 1.0 · 2026-09-26 · durum: faz 5–12 tamam (… + Work Replay + Gespräch Live + Diagnostic/adaptif karışım/errorStats + gizlilik/§14 "bu yanlış"); sıradaki: gerçek cihaz/API doğrulaması, Austrian Ear çeşitliliği
girdi: `docs/SPEAKING_COACH_PLAN.md` (v1 araştırma + v2 vizyon), kullanıcının ChatGPT araştırma belgesi
okuyucu: kodu yazacak ajan. Belirsiz olan her şey `to verify` olarak işaretlidir; uydurma.

---

## 0. Ürün tek cümlede

Speaking Lab, Furkan'ın **zaten bildiği Almancaya gerçek zamanlı erişimini hızlandırır**:
durum → Almanca yapı → kelime → cümle → ses yolunu otomatikleştirir. Öğretmez; hızlandırır.

### İlkeler (her ekran/özellik bunlarla test edilir)

1. **Önce üretim:** her egzersiz sesli üretim ya da gerçek dinleme içerir. Sadece okuma/quiz yok.
2. **Önce akış, sonra doğruluk:** konuşma sırasında düzeltme yok; geri bildirim görev bittikten sonra.
3. **Kelime değil konuşma yolu:** SRS birimi "Haus = ev" değil, işlev → kalıp ("Zeit gewinnen" → „Einen kleinen Moment bitte, ich kläre das sofort.").
4. **Tekrar = otomatiklik:** aynı görev kısalan süreyle yeniden yapılır.
5. **Ölçüm yerelde, zekâ bulutta, maliyet kontrollü:** metrik ve SRS cihazda; Gemini yalnızca değer kattığı yerde.
6. **Gerçek dünya müfredattır:** resepsiyon, misafir, müdür, meslektaş, teknik sorun, Avusturya; C1 soyut konular bunun üstüne.
7. **Suçluluk yok:** 5 dakika da tam gündür. Seri kırılırsa ceza değil "kaldığın yerden".

### Kapsam dışı (şimdilik)

- Genel A1 kursu değişmez; Speaking Lab ayrı bölüm.
- Yazma/okuma sınav hazırlığı yok.
- Çok kullanıcılı ürünleşme, ödeme, hesap sistemi yok (bkz. §14 erişim koruması).
- CEFR sertifika iddiası yok: profil puanları kişisel ölçümdür, resmî seviye değildir.

---

## 1. Kullanıcı modeli (Furkan)

- ~6 yıl Almanya, ~1,5 yıl Kıbrıs, şimdi Avusturya (Salzburg bölgesi), aile/çocuk oteli resepsiyonu.
- Anlama iyi; yoğun/gürültülü anda **sessiz konuşan** misafiri kaçırıyor.
- Zayıf: karmaşık konuyu anlatma, spontan cümleye başlama gecikmesi, kelime bağlama; küçük hatalar misafirin gözüne batıyor.
- Otelde herkese **du / ihr** (misafir dahil; tek kişi du, aile/grup ihr). Sie kullanılmaz; kalıplar ve AI personaları buna göre.
- Kullanım: akşam evde, telefon, 5–30 dk; sesli konuşma ve kayıt sorun değil.
- AI: Google Gemini.

---

## 2. Bilgi mimarisi ve ekranlar

Kök rota mevcut `/sprechen` kalır (rota kırılmasın); başlık **Speaking Lab** olur. Tüm `/sprechen*` rotaları
kişisel ilerleme → sitemap dışı. Mobil alt menü değişmez (7 sekme dolu); giriş Dashboard kartı + masaüstü kenar menü.

| Rota | Ekran | Faz |
|---|---|---|
| `/sprechen` | Lab ana ekranı: süre seçimi **5 / 15 / 30 / Frei**, günün odağı, son metrikler | 5 (iskelet), 10 (tam) |
| `/sprechen/session` | Oturum oynatıcı: seçilen egzersizleri sırayla çalıştırır, arada kısa geçiş kartı | 5 |
| `/sprechen/reflex` | Reflex (tek başına) | 5 |
| `/sprechen/chunks` | Chunk Engine SRS (mevcut kalıp tekrarı + Blitz) | var → 5'te taşınır |
| `/sprechen/noise` | Lobby Noise | 6 |
| `/sprechen/explain` | Explain It + Repeat Better | 7 |
| `/sprechen/shadow` | Shadow & Rebuild | 7 |
| `/sprechen/ear` | Austrian Ear (mevcut Salzburg kulağı genişler) | 6 |
| `/sprechen/live` | Gespräch Live | 9 |
| `/sprechen/replay` | Work Replay ("Bugün takıldım") | 9 |
| `/sprechen/diagnostic` | Speaking Diagnostic (3 parça) | 10 |
| `/sprechen/profile` | Beceri profili + metrik trendleri | 10 |

### 2.1 Ana ekran (telefon, tek el)

```
Speaking Lab
[ 5 dk ] [ 15 dk ] [ 30 dk ] [ Frei ]      ← tek dokunuşla oturum başlar
Bugünün odağı: "Uzun yan cümlede fiil sonda" · "Gürültü +4 dB"
Tepki süresi (7 gün): 2,4 sn → 1,9 sn  ▼
[ Bugün takıldım 🎙️ ]                      ← Work Replay kısayolu
Modüller: Reflex · Chunks · Noise · Explain · Shadow · Ear · Live
```

- İlk açılışta Diagnostic tamamlanmadıysa ana buton "Başlangıç ölçümü (8 dk) — 1/3".
- Boş durum, yükleniyor, mikrofon izni reddedildi, çevrimdışı, AI yapılandırılmamış durumlarının her biri
  için açık mesaj ve alternatif (ör. AI yoksa yerel egzersizler çalışır).

### 2.2 Oturum oynatıcı

- Üstte ilerleme (egzersiz x / y) ve kalan süre; her egzersiz tam ekran; sonunda özet:
  "Bugün: tepki 1,8 sn · en önemli hata · yarın için 3 kalıp".
- Oturum yarıda bırakılırsa tamamlanan egzersizler kaydedilir.

---

## 3. Oturum motoru (günlük çalışma algoritması)

### 3.1 Bütçe

| Seçim | Hedef süre | Egzersiz sayısı (yaklaşık) |
|---|---|---|
| 5 dk | 300 sn | 3–4 kısa blok |
| 15 dk | 900 sn | 6–8 blok |
| 30 dk | 1800 sn | 10–14 blok (en az 1 uzun görev: Explain/Live) |
| Frei | sınırsız | kullanıcı modül seçer; motor yalnızca öneri |

Her egzersiz tipinin `estSeconds` değeri vardır; motor bütçeyi aşmadan seçer.

### 3.2 Karışım (başlangıç ağırlıkları, adaptif)

| Kova | Pay | Kaynak |
|---|---|---|
| Zayıf alan | %50 | en düşük beceri puanları + en sık hata etiketleri |
| Retrieval (eski) | %25 | vadesi gelmiş SRS kartları (chunk, error-fix) |
| Yeni yapı | %15 | henüz görülmemiş kalıp/senaryo |
| Sürpriz | %10 | rastgele senaryo, beklenmedik soru, farklı konuşmacı |

Adaptasyon: bir kovanın son 5 oturumdaki başarı oranı > %85 ise payı 5 puan azalır, zayıf alana eklenir;
< %50 ise yeni yapı payı 5 puan azalır (bunaltmama). Paylar %5–%60 aralığında sıkıştırılır.

### 3.3 Seçim sözde kodu

```
plan(budgetSec, model, now):
  candidates = allExerciseInstances()                 # tip × içerik × zorluk
  for c in candidates:
    c.value = w_skill * (1 - skillScore[c.skill])     # zayıflık
            + w_due   * dueUrgency(c, now)            # SRS gecikmesi
            + w_err   * errorTagHits(c, model.topErrors)
            + w_new   * isNew(c)
            - w_rep   * seenToday(c)                  # aynı gün tekrar cezası (Repeat Better hariç)
  buckets = split(candidates, [weak, retrieval, new, surprise])
  pick in bucket-share order by value/estSeconds until budget filled
  enforce: ilk blok kısa ve kolay (ısınma); 30 dk'da ≥1 uzun görev;
           aynı modül üst üste en fazla 2; AI gerektiren blok yalnızca AI hazırsa
  return ordered list
```

Tüm ağırlıklar tek yapılandırma nesnesinde (`LAB_WEIGHTS`) ve birim testli (deterministik `random` enjekte edilir).

---

## 4. Egzersiz aileleri

"100+ egzersiz" ayrı kod yolu değildir: **tip × içerik × zorluk × konuşmacı** kombinasyonudur.
11 tip × ~12 senaryo alanı × 3–5 zorluk seviyesi → yüzlerce örnek. Her tip tek bir React bileşeni + saf mantık modülü.

| Tip id | Aile | Akış | Ölçer | AI? |
|---|---|---|---|---|
| `reflex-situation` | Reflex | durum (TR/DE) → 3 sn içinde başla → konuş → model kalıp → puanla | latency, onset | hayır |
| `reflex-function` | Reflex | işlev ("Zeit gewinnen") → kalıp üret | chunk retrieval speed | hayır |
| `reflex-interrupt` | Reflex | TTS misafir sözünü keser → devam et | turn recovery | hayır |
| `chunk-srs` | Chunk | mevcut kalıp tekrarı (sesli) | recall | hayır |
| `chunk-blitz` | Chunk | TR → 5 sn → DE | recall hızı | hayır |
| `noise-sentence` | Noise | gürültülü cümle → "Was hast du verstanden?" → 2. dinleme → transcript | SNR eşiği | hayır |
| `noise-request` | Noise | gürültülü misafir isteği → doğru eylemi seç / cevap ver | anlama | hayır |
| `ear-variety` | Ear | farklı konuşmacı/aksan aynı cümle | varyasyon anlama | hayır |
| `shadow-rebuild` | Shadow | 20 sn dinle → shadow → sesi kapat → kendi cümlenle kur | prosodi, rebuild | ops. |
| `explain-repeat` | Explain | olayı anlat 120 → 90 → 60 sn | speech rate, pauses, MLR | analiz için evet |
| `live-conversation` | Live | Gemini ile rol oyunu | tümü | evet |
| `replay-to-drill` | Replay | günün olayı → kalıp + mini rol oyunu | — | evet |

Zorluk boyutları: başlama penceresi (3,0 → 1,5 sn), SNR (+12 → −3 dB), konuşmacı hızı (0,9 → 1,2),
anlatım süresi (120 → 60 sn), konu soyutluğu (somut resepsiyon → C1 soyut).

---

## 5. Modül ayrıntıları

### 5.1 Reflex (faz 5 — en önemli modül)

1. Ekranda durum (varsayılan TR, ileri seviyede DE), cevap **gösterilmez**. İsteğe bağlı TTS ile okunur.
2. İstem biter (TTS `onEnd` ya da metin gösterim anı) → `t0`.
3. Mikrofon açık; yerel VAD ilk konuşma başlangıcını bulur → `tOnset`. `latency = tOnset − t0`.
4. Pencere (varsayılan 3,0 sn) içinde başlarsa yeşil; aşarsa "Konuşmaya başla — mükemmel olmak zorunda değil".
5. Kullanıcı konuşur (maks. 20 sn, sessizlik 1,5 sn → bitti).
6. Model kalıp(lar) + işlev gösterilir; kullanıcı **modeli bir kez sesli tekrar eder** (retrieval → düzeltilmiş üretim).
7. Öz-puan: Tekrar / Zor / İyi / Kolay → SRS; latency ayrıca metrik deposuna.

İşlev taksonomisi (kalıp bankası genişletmesi, `ChunkFunction`, İngilizce enum):
`gain-time`, `explain-problem`, `hedge-uncertainty`, `self-correct`, `apologize`, `offer-solution`,
`decline-politely`, `confirm-understanding`, `ask-repeat`, `summarize`, `contrast`, `give-reason`,
`escalate`, `small-talk`, `handover`. Her işlevde ≥4 kalıp; hepsi elle yazılır, DE/TR/EN, `focus` notlu.

### 5.2 Lobby Noise (faz 6)

**Sinyal zinciri (Web Audio):**

```
speechBuffer (Azure /api/tts MP3 → decodeAudioData)
   → gainSpeech ─┐
noiseBuffer ─────→ gainNoise ─→ mixer → [ConvolverNode reverb, ops.] → [quiet-guest gain] → destination
```

- **SNR hesabı:** `rms(speech)` ve `rms(noise)` tampon üzerinden hesaplanır;
  `gainNoise = rms(speech) / (rms(noise) · 10^(SNR/20))`. Birim testli saf fonksiyon.
- **Gürültü kaynakları (lisans temiz):** (a) pembe/kahverengi gürültü (programatik), (b) **babble**:
  4–8 farklı Azure sesinden ilgisiz cümlelerin kaydırılarak karıştırılması, önceden üretilip
  `public/lab/noise/` altında kısa döngüler olarak tutulur (boyut ≤ 300 kB/dosya), (c) gerçek ortam
  kayıtları yalnızca lisansı doğrulanmış kaynaktan (to verify).
- **Seviyeler:** clean → +12 → +8 → +4 → 0 → −3 dB; ardından çocuk sesi babble, çok konuşmacı,
  sessiz misafir (konuşma −10 dB, gürültü sabit), yankı.
- **Adaptif merdiven:** 2-down/1-up (iki doğru → 2 dB zor, bir yanlış → 2 dB kolay); ~%71 doğruluk
  noktasına yakınsar. 8 dönüşten sonra son 6 dönüm noktasının ortalaması = **gürültü eşiği (dB)**.
- **Akış:** dinle → "Was hast du verstanden?" (sesli ya da kısa seçim) → 2. dinleme → transcript açılır
  (kaçırılan kelimeler vurgulu) → bir onarım kalıbı öner ("Es ist gerade etwas laut hier …").
- Web Speech (`speechSynthesis`) bu modülde **kullanılamaz** (Web Audio'ya yönlendirilemez). Azure yoksa
  modül "ses servisi gerekli" boş durumu gösterir.

### 5.3 Explain It + Repeat Better (faz 7)

- Görev kartı: olay (ör. "Oda 902'de su kesildi; teknik ekip yarın geliyor; misafir iade istiyor") + hedef dinleyici (misafir/müdür) + 3 önerilen çerçeve kalıbı (sadece ilk turda görünür).
- Tur 1: 120 sn kayıt → yerel metrikler → (AI hazırsa) en önemli 1 eksik + 1 daha doğal ifade.
- Tur 2: 90 sn, çerçeveler gizli. Tur 3: 60 sn.
- Özet: tur başına konuşma hızı, cümle içi duraksama sayısı, MLR, kapsanan içerik noktaları (AI) — üç turun karşılaştırması grafikte.
- Ezber değil: model metin **gösterilmez**; yalnızca eksik noktalar.

### 5.4 Shadow & Rebuild (faz 7)

20 sn model (Azure, farklı konuşmacılar) → 1× dinle → 1× shadow (kayıt, eşzamanlı) → ses kapanır →
aynı fikri kendi Almancanla 30 sn içinde yeniden kur. Blok başına en fazla 3 döngü; oturumda en fazla 1 blok.

### 5.5 Austrian Ear (faz 6)

- Katmanlar: `de-DE` standart, `de-AT` standart, bölgesel sözcük (mevcut `DIALECT_ITEMS`), gerçek lehçe kaydı (lisanslı kaynak bulunana kadar yok).
- Konuşmacı havuzu (yüksek değişkenlikli eğitim): Azure'daki de-AT/de-DE/de-CH nöral sesler, hız 0,9–1,2,
  ses seviyesi değişken. Kesin ses listesi Azure dokümanından to verify.
- Görev: aynı cümle 3 farklı konuşmacıdan → anlamını seç / tekrar et.

### 5.6 Gespräch Live (faz 9)

- Senaryo şeması: `{ id, role: 'guest'|'manager'|'colleague', persona, goal, hiddenComplication, register: 'singular'|'plural', level: 1..5, maxMinutes }`.
- Persona davranışı: doğal hız, ara sıra söz keser (level ≥3), bir kez yanlış anlar, bir kez sessiz konuşur.
- **Konuşma sırasında düzeltme yok.** Tutor yalnızca rolünde kalır.
- Oturum sonu: §6 geri bildirim protokolü.
- Varsayılan üst sınır: oturum 5 dk, gün 20 dk (env ile ayarlanabilir, §8).

### 5.7 Work Replay (faz 9)

1. "Bugün takıldım" → 60 sn TR/DE karışık anlatım (ya da yazı).
2. AI çıktısı (JSON şema): olay özeti, 3–4 hedef kalıp (DE/TR/EN, işlev, `focus`), 1 mini senaryo.
3. Kullanıcı kalıpları **onaylar/düzenler** (AGENTS kuralı: içerik gözden geçirilmeden eklenmez).
4. Onaylananlar `replay` kaynaklı chunk kartı olur; senaryo yarının oturumuna `surprise` yerine girer.

---

## 6. Geri bildirim protokolü (AI tutor davranış kuralları)

Sıra, her konuşma görevinden **sonra**:

1. **Tek en önemli hata** (anlamı ya da profesyonel izlenimi en çok bozan). En fazla 1 ana + 2 ikincil.
2. **Prompt önce:** hatalı kısım alıntılanır, doğru biçim gösterilmez: "Kannst du den letzten Teil noch einmal formulieren?" + TR ipucu ("fiil nereye gider?").
3. Kullanıcı yeniden söyler (kayıt). Doğruysa onay; değilse **recast**: doğru biçim gösterilir + seslendirilir.
4. **Daha doğal ifade:** 1 alternatif (resepsiyon tonu, Avusturya uygun).
5. **Tekrar söyle:** kullanıcı doğal ifadeyi bir kez sesli söyler → hata etiketi + düzeltilmiş cümle `error-fix` SRS kartı olur.

Kurallar:
- Açıklama dili Türkçe, örnekler Almanca. Kısa: ekran başına ≤ 3 cümle.
- Ton: sakin, meslektaş gibi; övgü abartısız, somut.
- Dolgu sözcükleri (äh, also) hata sayılmaz; yalnızca metrik.
- Avusturya varyantlarını (Jänner, heuer, Grüß Gott) hata sayma.
- Emin değilse düzeltme yapmaz ("olası" diye işaretler).
- Otel kuralları/fiyatları hakkında bilgi uydurmaz.

**Hata etiketleri** (İngilizce enum, `ErrorTag`): `verb-final-subclause`, `verb-second`, `separable-verb`,
`case-dative`, `case-accusative`, `preposition-case`, `article-gender`, `adjective-ending`, `plural`,
`tense-perfect-aux`, `konjunktiv-politeness`, `register-sie-du`, `word-choice`, `collocation`,
`missing-connector`, `pronunciation-intelligibility`. Şiddet: `critical` (anlam/profesyonellik), `minor`.

---

## 7. Metrikler (tanımlar ve hesap)

| Metrik | Tanım | Kaynak | Faz |
|---|---|---|---|
| Response latency | istem sonu `t0` → VAD ilk konuşma başlangıcı (ms) | yerel VAD | 5 |
| Chunk retrieval speed | Reflex-function görevlerinde latency medyanı | yerel | 5 |
| Turn recovery | TTS söz kesme bitişi → kullanıcının yeniden konuşma başlangıcı | yerel | 5 |
| Phonation ratio | konuşulan süre / toplam süre | yerel VAD | 7 |
| Pause count/min | ≥ 250 ms sessiz duraksama sayısı / dk | yerel VAD | 7 |
| Mean run length (MLR) | iki ≥250 ms duraksama arası ortalama kelime | transcript + zaman damgası | 8 |
| Mid-clause pause | cümle içi (virgül/bağlaç/nokta sınırı dışı) ≥250 ms duraksama / 100 kelime | transcript + kelime zaman damgası | 8 |
| Speech rate | kelime / dk (fonasyon süresine göre) | transcript + VAD | 8 |
| Repair rate | tekrar + yeniden başlama + öz-düzeltme / 100 kelime (VERBATIM transcript) | transcript | 8 |
| Grammar-critical errors | `critical` hata / 100 kelime | AI analiz | 8 |
| Noise threshold | §5.2 merdiven eşiği (dB, düşük = iyi) | yerel | 6 |
| Complex explanation | rubrik 0–4 × 4 (yapı, kapsam, bağlaç, anlaşılırlık) | AI analiz | 8 |

**Yerel VAD:** `AnalyserNode` 20 ms çerçeve, RMS enerji; eşik = ilk 300 ms ortam gürültüsü × 3 (min −50 dBFS);
konuşma başlangıcı = eşik üstü ≥ 3 ardışık çerçeve (60 ms). Parametreler sabit dosyada, birim testli
(sentetik sinyalle). Telefon mikrofon gecikmesi cihaza göre değişir → ilk kullanımda 5 sn kalibrasyon
(kullanıcı "ja" der; sistem gecikme ofsetini ölçmez ama eşiği ayarlar).

Tüm ham ölçümler `Attempt` kaydında saklanır; türetilmiş puanlar her oturum sonunda yeniden hesaplanır.

---

## 8. Gemini mimarisi

```
Telefon (PWA)                          Vercel /api                         Google
───────────────                        ─────────────                       ──────
Reflex/Noise/Shadow/SRS  ── yerel, AI yok
Live  ── POST /api/lab-token ────────► ephemeral token (kısıtlı) ──► Live API (WebSocket, doğrudan)
Explain/Replay ─ POST /api/lab-analyze ► metin modeli, JSON şema çıktı
Kayıt ── POST /api/lab-transcribe ───► toplu VERBATIM + word timestamps
```

- `api/lab-token.ts`: tek kullanımlık, kısa ömürlü (≤ 2 dk başlatma, ≤ oturum sınırı) token; model, sistem
  talimatı, ses yapılandırması **token içinde kilitli** (istemci değiştiremez). Ephemeral token kısıtlaması
  güvenlik için şart.
- `api/lab-analyze.ts`: girdi transcript + görev; çıktı JSON (`errors[]`, `naturalAlternative`, `coveredPoints[]`,
  `rubric`); sunucu şemayı doğrular, geçersizse 502.
- `api/lab-transcribe.ts`: VERBATIM mod, kelime zaman damgası. **SMART kullanılmaz.** Vercel istek gövdesi sınırı
  (to verify, ~4,5 MB) → istemci kaydı 16 kHz mono Opus/WebM'e sıkıştırır, 120 sn ≈ < 1 MB.
- Model adları, fiyatlar, Live'da kelime zaman damgası olup olmadığı: **resmî dokümandan to verify**
  (bu ortamdan ai.google.dev engelli). Model adı env'de: `GEMINI_LIVE_MODEL`, `GEMINI_TEXT_MODEL`, `GEMINI_TRANSCRIBE_MODEL`.
- Env yer tutucuları: `GEMINI_API_KEY="your-key"`, `LAB_ACCESS_CODE="choose-a-passphrase"`,
  `LAB_DAILY_LIVE_MINUTES="20"`, `LAB_DAILY_ANALYZE_CALLS="60"`.
- Hata durumunda uygulama çalışmaya devam eder; AI blokları oturumdan çıkarılır.

---

## 9. Veri modeli (TypeScript, profil kapsamlı)

```ts
type SkillId =
  | 'listening' | 'noise-listening' | 'lexical-access' | 'spontaneous-fluency'
  | 'grammar-control' | 'professional-interaction' | 'complex-explanation' | 'austrian-variation';

interface SkillState { score: number; confidence: number; updatedAt: number }   // 0–100, 0–1

interface Attempt {
  id: string; profileId: string; exerciseType: string; contentId: string;
  startedAt: number; durationMs: number;
  metrics: Partial<Record<MetricId, number>>;      // latencyMs, snrDb, pausePerMin, mlr, ...
  selfRating?: 'again' | 'hard' | 'good' | 'easy';
  errorTags?: { tag: ErrorTag; severity: 'critical' | 'minor'; excerpt: string }[];
  transcript?: string;                              // VERBATIM, isteğe bağlı
  recordingId?: string;
}

interface LearnerModel {                           // "Personal Language Model"
  skills: Record<SkillId, SkillState>;
  errorStats: Record<ErrorTag, { count: number; lastAt: number; ewma: number }>;
  chunkStats: Record<string, { medianLatencyMs: number; n: number }>;
  noise: { thresholdDb: number | null; lastLevels: number[] };
  mix: { weak: number; retrieval: number; new: number; surprise: number };
  diagnostic: { partsDone: 0 | 1 | 2 | 3; completedAt?: number };
  streak: { lastDay: string; days: number };
}
```

Depolama:
- `kv` → `lab:<profileId>` = `LearnerModel` (mevcut kv deseni, sync ile yedeklenir).
- Dexie **v4** yeni tablolar: `attempts` (`id, profileId, startedAt, [profileId+startedAt]`),
  `recordings` (`id, profileId, createdAt`; blob). Kayıtlar **buluta gönderilmez**, 30 gün sonra ya da
  toplam > 200 MB olunca en eskiden silinir. v3 → v4 yalnızca tablo ekler (veri taşıma yok); `deleteProfileData`
  ve `exportData` yeni tabloları kapsar (kayıt blob'ları export dışı).
- SRS kartları mevcut `cards` tablosunda: `moduleId` = `speak` (chunk), `speak-fix` (error-fix), `speak-replay`.
- Beceri puanı güncelleme: `score ← score + α·(obs − score)`, `α = 0.3` (yeni) → `0.1` (confidence ≥ 0.7).
  Gözlem 0–100'e normalize: latency 3000 ms → 0, 800 ms → 100 (doğrusal, sıkıştırılmış); diğerleri §7 tanımlarına göre tabloda.

---

## 10. Speaking Diagnostic (faz 10)

Üç akşam × ~8 dk (tek seferde 25 dk yok):

| Parça | Görevler | Ölçülen beceriler |
|---|---|---|
| 1 | 10 Reflex durumu · 1 telefon konuşması (TTS misafir) · 1 beklenmedik soru | lexical-access, spontaneous-fluency, professional-interaction |
| 2 | Noise merdiveni (clean → −3 dB) · 5 Austrian Ear · sessiz misafir | listening, noise-listening, austrian-variation |
| 3 | Olay anlatımı 120 sn + aynı olay 60 sn · bir fikri savunma 60 sn · misafir şikâyeti | complex-explanation, grammar-control, fluency farkı (tekrar etkisi) |

Çıktı: 8 beceri 0–100 + her biri için "bir sonraki hedef". Tek CEFR etiketi yok. AI yoksa parça 3'ün AI
bağımlı puanları "ölçülmedi" gösterilir. Diagnostic her 6 haftada bir kısa sürümle tekrarlanabilir.

---

## 11. Motivasyon tasarımı

- Başlangıç engeli sıfır: ana ekranda tek dokunuşla 5 dk.
- Uygulama niyeti: onboarding'de "Ne zaman? (ör. yemekten sonra, kanepede)" → ana ekranda gösterilir.
- İlerleme = kişinin kendi metrikleri (tepki süresi trendi, gürültü eşiği), puan/XP ikincil.
- Seçim özgürlüğü (Frei) + gerçek iş senaryoları (özerklik, anlam).
- Keyif: sürpriz kovası, farklı konuşmacılar, kısa bloklar; aynı modül üst üste en fazla 2.
- Kaçırılan gün: mesaj yok, ceza yok; dönüşte "hoş geldin, 5 dk ile başlayalım".

---

## 12. İçerik gereksinimleri

- Kalıp bankası: 63 → hedef ≥ 200 (15 işlev × ≥ 4 + senaryo alanları). Elle yazılır, test: DE/TR/EN dolu,
  benzersiz, formal kalıpta du yok, `…` çerçeveleri Blitz dışı.
- Senaryolar: resepsiyon (check-in/out, fatura itirazı, oda sorunu, gürültü şikâyeti, çocuk kulübü, alerji,
  kayıp eşya, geç varış, overbooking, müdüre eskalasyon), meslektaş/müdür, günlük yaşam, C1 soyut (teknoloji, ekonomi, doğa, gelecek).
- Tüm saat/fiyat/tesis bilgileri "dil örneği"dir; gerçek otel bilgisi uydurulmaz.
- Mevcut C1 içeriği (`public/c1/*.md`) destek kaynağıdır; Redemittel kalıpları gözden geçirilerek chunk'a taşınabilir, otomatik bölme yok.

---

## 13. Gizlilik

- Ses kayıtları cihazda; AI'ya yalnızca ilgili görevde gönderilir; her AI görevinde küçük "Gemini'ye gönderilir" etiketi.
- Ayarlar'da: "AI özelliklerini kapat", "tüm kayıtları sil".
- Loglarda transcript/ses yok.

---

## 14. Riskler ve kararlar

| Risk | Karar |
|---|---|
| **Uygulamada kimlik doğrulama yok** → `/api/lab-*` herkese açık olursa Gemini faturası kötüye kullanılabilir | faz 8'de `LAB_ACCESS_CODE`: cihazda bir kez girilir, istekte başlıkla gönderilir, sunucu karşılaştırır; ek olarak günlük kota. (Mevcut `/api/tts` da korumasız — aynı mekanizma ona da uygulanmalı.) |
| iOS Safari'de `SpeechRecognition` sınırlı | Speaking Lab tanımaya bağımlı değil: latency yerel VAD, transcript sunucu. |
| iOS'ta mikrofon + ses çalma aynı anda (shadow) | `getUserMedia` ile `echoCancellation: true`; test cihazında doğrulanmalı (to verify). |
| Web Speech ile gürültü karıştırılamaz | Noise yalnızca Azure tamponlarıyla. |
| Büyük bundle | Speaking Lab alt rotaları lazy; ses dosyaları runtime yüklenir. |
| AI yanlış düzeltme | §6 "emin değilse düzeltme" kuralı + kullanıcı "bu yanlış" bildirimi → hata istatistiğinden düşülür. |

---

## 15. Uygulama fazları ve kabul kriterleri

| Faz | Kapsam | Kabul kriteri |
|---|---|---|
| 5 | Lab iskeleti (`/sprechen` ana ekran 5/15/30/Frei), yerel VAD + kalibrasyon, Reflex (situation/function/interrupt), `attempts` tablosu (Dexie v4), LearnerModel temel, oturum motoru v1 (yalnızca yerel egzersizler), mevcut chunk/Blitz/Ear taşınır, işlev taksonomisi + ≥ 60 yeni kalıp | VAD birim testleri (sentetik sinyal) · motor deterministik testleri · 5 dk oturum uçtan uca telefonda çalışır · latency kaydedilir ve ana ekranda trend görünür |
| 6 | Lobby Noise (SNR matematiği, babble üretimi, merdiven) + Austrian Ear konuşmacı havuzu | SNR fonksiyonu testli · merdiven yakınsama testi · Azure yoksa düzgün boş durum |
| 7 | Explain It + Repeat Better + Shadow & Rebuild, kayıt deposu, yerel pause/phonation metrikleri | 3 tur karşılaştırma ekranı · kayıt temizleme testi |
| 8 | Gemini altyapısı: `lab-token`, `lab-analyze`, `lab-transcribe`, erişim kodu + kota, §6 protokolü, error-fix kartları, transcript tabanlı metrikler | anahtar istemcide yok (test) · kota aşımında 429 · şema doğrulama testi |
| 9 | Gespräch Live + Work Replay | 5 dk canlı konuşma + sonra geri bildirim · Replay kalıpları onaysız eklenmez |
| 10 | Diagnostic (3 parça) + beceri profili ekranı + adaptif karışım | profil 8 beceri gösterir · karışım adaptasyon testi |

Her fazda: `npm run validate:vocabulary`, `npm test`, `npm run lint`, `npm run build` geçer; AGENTS.md, `.ai/CONTINUATION.md`, `.ai/MAP.md` güncellenir.

---

## 16. Açık noktalar (to verify)

- Gemini güncel Live/metin/transkripsiyon model adları ve fiyatları (resmî fiyat sayfası).
- Live API'de kelime düzeyinde zaman damgası var mı (üçüncü taraf kaynaklar: yok).
- Vercel serverless istek gövdesi sınırı ve Live oturum süre sınırları.
- Azure'daki güncel de-AT/de-DE/de-CH ses listesi.
- "Deutsch in Österreich" korpusu ses parçalarının uygulamada kullanım lisansı.
- iOS'ta eşzamanlı çalma + kayıt davranışı (gerçek cihaz testi).

---

## Uygulama notları (faz 8)

- §8'deki ayrı `lab-analyze` + `lab-transcribe` yerine tek çağrı: `/api/lab-feedback` (ses + görev → VERBATIM döküm + geri bildirim JSON). Maliyet ve gecikme için.
- Kelime zaman damgası henüz yok; duraksama metrikleri yerel VAD'den. Gerekirse transkripsiyon modeli ayrı uç noktayla eklenir (to verify).
- Erişim: `LAB_ACCESS_CODE` → `/api/lab-auth` HMAC HttpOnly çerez (`Path=/api`, `SameSite=Strict`); `<audio>` başlık gönderemediği için çerez `/api/tts`'yi de korur. Kod ayarlı değilse `/api/tts` eski davranışta açık, `/api/lab-feedback` kapalı.
- Kota: örnek başına bellek içi (en iyi çaba). Kesin bütçe sınırı Google AI Studio ve Azure tarafında ayarlanmalı.

## Uygulama notları (faz 9b — Gespräch Live)

- Token: `POST https://generativelanguage.googleapis.com/v1alpha/auth_tokens` (başlık `x-goog-api-key`), gövde `{uses: 1, expireTime, newSessionExpireTime, bidiGenerateContentSetup: {model, generationConfig, systemInstruction, inputAudioTranscription, outputAudioTranscription}}` → yanıt `name: "auth_tokens/…"`. Biçim `@google/genai` SDK `tokens.create` eşlemesinden doğrulandı.
- İstemci: `wss://generativelanguage.googleapis.com/ws/google.ai.generativelanguage.v1alpha.GenerativeService.BidiGenerateContentConstrained?access_token=<name>`; ilk mesaj `{setup: {model}}` (diğer alanlar token'da kilitli); ses `realtimeInput.audio {mimeType: "audio/pcm;rate=16000", data}`; çıkış `serverContent.modelTurn.parts[].inlineData` (24 kHz PCM16), `interrupted`, `inputTranscription`/`outputTranscription`.
- Model adı `GEMINI_LIVE_MODEL` env'den (canlı modeller metin modellerinden farklı; to verify).

## Uygulama notları (faz 10 — Diagnostic, adaptif karışım, errorStats)

- Ölçüm 3 parça (`src/lib/labDiagnostic.ts`): 1) Reflex durum 6 + işlev 4 + söz kesme 2; 2) Lobby Noise 10 + Salzburg kulağı 5; 3) Explain It 120/90/60. Her parça SessionPlayer ile çalışır, sonuçlar normal beceri modeline işlenir; `diagnostic.partsDone` 3 olunca profil kartı 8 beceriyi gösterir. 6 hafta sonra tekrar önerilir.
- Adaptif karışım: her blok kovasıyla (weak/retrieval/new/surprise) işaretlenir; blok puanı gözlemlerin ortalaması; son 5 puan ortalaması >85 olan kova −5 puan (zayıfa), genel ortalama <50 ise yeni −5 / zayıf +5; paylar %5–%60, toplam 1.
- errorStats: yalnız `confident` AI geri bildirimlerinin etiketleri sayılır; en sık 3 etiket `TAG_FOCUS_PATTERNS` ile eşleşen yeni kalıpları öne alır. Eşik değerleri sezgisel (to verify: kullanımla ayarlanmalı).

## Uygulama notları (faz 11 — gizlilik, "bu yanlış")

- §13: ana ekranda Gizlilik kartı. "AI özellikleri" anahtarı cihaz tercihi (`localStorage deutschweg:lab-ai-off`); kapalıyken `getAccessStatus` AI/Live'ı yapılandırılmamış gösterir, AiFeedback gizlenir, Live/Work Replay açıklamalı boş durum gösterir; erişim çerezi (TTS) etkilenmez. Kayıt sayısı/boyutu + iki adımlı "tüm kayıtları sil" (aktif profil).
- §14: AiFeedback'te "Bu düzeltme yanlış" → modele yazılan etiketler `forgetErrors` ile geri alınır; bu geri bildirimle **yeni** eklenen düzeltme kartı silinir (önceden var olan kart korunur).
- Work Replay deposu yedek dışa/içe aktarımına eklendi (`replayByProfile`).

## Uygulama notları (faz 12 — Konuşmacı kulağı)

- `src/lib/speakerPool.ts`: 6 Azure sesi (de-AT Ingrid/Jonas, de-DE Katja/Conrad, de-CH Leni/Jan — de-CH adları to verify). Madde başına 3 farklı ses, ilki her zaman de-AT; hız 0,9–1,2, seviye 0,55–1 (sessiz misafir).
- Akış (`SpeakerEar.tsx`): 1. ses → anlam seç (+ "Anlamadım") → yanlışsa 2. sesten → metin + üç sesi karşılaştır, sesli tekrar. Puan = ilk dinlemede doğru oranı → `austrian-variation`.
- Oturumdaki `ear` bloğu artık bu alıştırmayı kullanır; `/api/tts` yoksa yerel Salzburg listesine (DialectList) düşer. Web Speech kullanılmaz (ses seçilemez).
- Gerçek lehçe kayıtları hâlâ yok (lisanslı kaynak to verify).


## Uygulama notları — faz 13 (2026-09-27)

Sakin prova: görünür geri sayım veya hız notu olmadan iki dakikaya kadar konuşma; ilk turdan sonra bitirme veya isteğe bağlı tekrar. Mevcut süreli çalışmalar korunur. Sekiz yeni gerçek hayat senaryosu Explain ve Live'da ortak kullanılır (toplam 16/14); 12 yeni işlevsel kalıp ve TR/DE/EN içerik eklendi. İsteğe bağlı gerçek konuşma hedefi profilin mevcut yerel learner modelinde tutulur; son tarih/ceza yoktur. Mikrofon yaşam döngüsü yarışları ve belirsiz AI düzeltmelerinin karta dönüşmesi düzeltildi. Bu akış klinik değerlendirme veya CEFR sınavı değildir.

Doğrulama: 230 test, lint, vocabulary ve production build geçti. Gerçek iPhone ve canlı Gemini/Azure kontrolü bekliyor; production merge yapılmadı. Ayrıntılar: `docs/SPEAKING_LAB_REVIEW_2026-09-27.md`.

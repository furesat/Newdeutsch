# Sprechtrainer — Kişisel B2→C1 Konuşma Akıcılığı Planı

durum: faz 3 tamam (`/sprechen`: kalıp tekrarı, Blitz, Salzburg kulağı) · sonraki: faz 4

## 1. Öğrenci profili (kullanıcının kendi anlatımından)

- ~6 yıl Almanya, ~1,5 yıl Kıbrıs (Almanca pratiği azaldı), şimdi Avusturya.
- Üniversiteyi bıraktı; ~6 aydır Avusturya'da **çocuk/aile otelinde resepsiyonda** çalışıyor.
- **Anlama iyi** (ara sıra boşluklar). **Konuşma zayıf halka:** kelimeleri bağlayamıyor,
  cümleye geç başlıyor, "kafa fazla düşünüyor".
- **Kullanıcı cevapları (faz 2):** (a) karmaşık konuları anlatmakta zorlanıyor;
  (b) yoğun/gürültülü anlarda **sessiz konuşan** misafiri anlamıyor (yüksek sesi anlıyor);
  (c) Salzburg lehçesi/Avusturya biçimleri çok, çoğunu biliyor; (d) anlaşabiliyor ama
  **küçük hatalar misafirin gözüne batıyor**; (e) akşam sesli kayıt sorun değil;
  (f) AI geri bildirim: **Google Gemini** (daha ucuz). Sie/du: varsayılan misafire Sie,
  meslektaş/çocuğa du (teyit edildi: misafire her zaman Sie).
- Hedef: B2 → C1 konuşma. Kullanım: **akşam evde, telefonda, 15–30 dk**, istediği yerden
  hem alıştırma hem araştırma (sözlük/referans).

## 2. Teşhis — sorun bilgi değil, otomatiklik

| Gözlem | Araştırma karşılığı | Sonuç |
|---|---|---|
| Anlıyor ama üretemiyor | Anlama ile üretim ayrı beceriler; üretim ayrıca pratik ister (Swain, *Output Hypothesis*, 1985/1995) | Dinlemek/okumak tek başına yetmez; her oturum **sesli üretim** içermeli |
| "Düşünüyorum, sonra konuşuyorum" | Levelt'in konuşma üretim modeli (1989): kavramlaştırma → **formülasyon** (kelime erişimi + dil bilgisi kodlama) → artikülasyon. L2'de formülasyon otomatik değil, dikkat tüketir (Kormos, 2006; Segalowitz, 2010) | Hedef: formülasyon yükünü azaltmak |
| Kural biliyor, akışta uygulayamıyor | Beceri edinimi kuramı: bildirimsel bilgi → prosedürel → otomatik; yalnızca **aynı işin tekrarlı, anlamlı pratiği** ile (Anderson ACT-R; DeKeyser, 2007) | Az konu, çok tekrar |
| Kelimeleri "bağlayamıyor" | Akıcı konuşucular hazır **kalıp/chunk** kullanır; kalıplar tek birim olarak geri çağrılır (Pawley & Syder, 1983; Wray, 2002; Boers ve ark., 2006) | Kelime değil **kalıp** öğret: "Darf ich kurz …", "Da muss ich kurz nachschauen, …" |
| İş yerinde hata korkusu | Yabancı dil kaygısı işleyen belleği tüketir (Horwitz ve ark., 1986; MacIntyre & Gardner, 1994); aşırı "monitor" kullanımı akıcılığı düşürür (Krashen) | Güvenli ortamda, düşük riskli, zaman baskılı prova; hatayı cezalandırma |
| Uzun ara sonrası unutma | Aralıklı tekrar ve **geri çağırma pratiği** kalıcılığı artırır (Ebbinghaus; Cepeda ve ark., 2006; Roediger & Karpicke, 2006) | Mevcut SRS'i kalıplar için kullan, ama tanıma değil **sesli üretim** kartı |

| Gürültüde sessiz konuşmayı kaçırıyor | L2 dinleyiciler gürültüden anadil konuşucularına göre çok daha fazla etkilenir (Lecumberri, Cooke & Cutler, 2010); algısal öğrenme gürültülü eğitimle gelişir | **Gürültüde dinleme** drilli: TTS + arka plan gürültüsü, kademeli zorluk, düşük ses |
| Küçük hatalar göze batıyor | Dikkat sınırlı: akıcılık–doğruluk–karmaşıklık yarışır (Skehan, 1998); düzeltici geri bildirim etkilidir (Lyster & Ranta, 1997; Li, 2010) | Her kalıpta `focus` doğruluk notu; AI ile kişisel **hata günlüğü** → SRS |

Kısaca: bilgin (B2+) var; eksik olan **erişim hızı**. Uygulama yeni kural öğretmekten çok,
bildiğini **hızlı ve otomatik** hale getirmeli.

## 3. Kanıta dayalı teknikler (uygulamaya dönüşecek)

1. **4/3/2 tekniği** (Maurice, 1983; Nation, 1989; de Jong & Perfetti, 2011): aynı konuyu
   4 dk → 3 dk → 2 dk anlat. Tekrar + zaman baskısı = konuşma hızı ↑, duraksama ↓.
   Telefon sürümü: 90 sn → 60 sn → 45 sn.
2. **Görev tekrarı** (Bygate, 2001): aynı resepsiyon senaryosunu farklı günlerde tekrar;
   ikinci seferde dikkat içerikten biçime kayar.
3. **Görev öncesi planlama** (Ellis, 2005; Yuan & Ellis, 2003): 20–30 sn kısa plan
   (anahtar kalıplar göster) → sonra planlamasız tekrar.
4. **Chunk/kalıp bankası + sesli SRS**: Türkçe durum/istek gör → Almanca kalıbı **sesli**
   söyle → dinle/karşılaştır → kendini puanla (Tekrar/Zor/İyi/Kolay).
5. **Shadowing / gölgeleme** (Kadota, 2019; Hamada, 2016): modeli 0,5 sn geriden eşzamanlı
   tekrar → ritim, bağlama, prozodi. Mevcut TTS (Azure/Web Speech) ile.
6. **Hızlı çeviri/dönüşüm drilli** ("Blitz"): Türkçe ipucu → 3–5 sn içinde Almanca cümle.
   Süre sınırı monitörü kapatmaya zorlar (Segalowitz, 2010: işlem hızı pratiği).
7. **Kendini kayıt + karşılaştırma**: mikrofonla kayıt, modeli dinle, farkı işaretle
   (öz-izleme, farkına varma — Schmidt, *Noticing*, 1990).
8. **Yeterlilik ≠ mükemmellik — iletişim stratejileri**: takılınca kurtaran kalıplar
   ("Wie sagt man das …", "Also, ich meine …", "Moment, lassen Sie mich kurz …")
   (Dörnyei, 1995: strateji eğitimi).

## 4. Motivasyon ve alışkanlık tasarımı (psikoloji)

- **Öz-belirleme kuramı** (Deci & Ryan): *yetkinlik* (görünür ilerleme: saniye başı kelime,
  duraksama sayısı düşüşü), *özerklik* (senaryo seçimi), *bağlılık* (gerçek iş hayatı
  senaryoları — "bu yarın resepsiyonda işime yarar").
- **Uygulama niyeti** (Gollwitzer, 1999): "Akşam yemekten sonra kanepeye oturunca
  Sprechtrainer'ı açarım." Onboarding'de saat/durum seçtir; hatırlatıcı metni bu cümle.
- **Minimum başarılı gün**: 5 dk'lık "mini oturum" seçeneği (streak kırılmasın; yorgun
  akşamlar için). Tam oturum 15–20 dk.
- **Suçlama yok**: kaçırılan gün için "kaldığın yerden devam" (streak ceza değil, geri dönüş).
- **Bilişsel yük** (Sweller): mobilde tek ekranda tek görev; büyük butonlar, tek elle kullanım.
- **İlerleme = ustalık, puan değil**: gerçek ölçü kişinin kendi kayıtlarının karşılaştırması.

## 4b. Kullanıcı cevaplarından gelen ek modüller

- **Gürültüde dinleme (Hören im Lärm):** Web Audio ile üretilen kalabalık/pembe gürültü
  üstüne TTS misafir cümlesi; sinyal/gürültü oranı kademeli düşer, ses seviyesi kısılır.
  Görev: duyduğunu sesli tekrar et / ne istediğini seç. Takılınca `repair` kalıbını kullan.
- **Onarım kalıpları (repair):** "Es ist gerade etwas laut hier, könnten Sie das bitte
  wiederholen?" — anlamamak hata değil, profesyonel çözüm. Kaygıyı düşürür.
- **Anlatım çerçeveleri (explain):** "Das funktioniert so: Zuerst … danach …",
  "Das hängt davon ab, ob …" + 4/3/2 ile karmaşık konu anlatımı.
- **Doğruluk odağı:** her kalıpta `focus` (Dativ/Akkusativ, fiil sonda, ayrılabilir fiil,
  Konjunktiv II kibarlık). Gemini geri bildirimi tekrar eden hataları kişisel listeye yazar.
- **Salzburg/Avusturya anlama listesi:** `DIALECT_ITEMS` — yalnızca anlama; öğrencinin
  söylemesi beklenmez.
- **Gemini:** sunucu tarafı fonksiyon (`api/coach.ts`, env `GEMINI_API_KEY` yer tutucu);
  istemci anahtar görmez; ses değil yalnızca konuşma dökümü gönderilir. Fiyat/model: to verify.

## 5. Önerilen akşam oturumu (15–20 dk, telefon)

| Adım | Süre | İçerik |
|---|---|---|
| 1. Isınma — Kalıp SRS | 4–5 dk | Vadesi gelen 8–12 kalıp, sesli üretim kartları |
| 2. Senaryo provası | 5–6 dk | 1 resepsiyon senaryosu: plan (30 sn) → rol oyunu (misafir TTS ile konuşur, sen cevaplarsın) |
| 3. Blitz | 2–3 dk | 10 hızlı Türkçe→Almanca cümle, 5 sn sınır |
| 4. 4/3/2 anlatım | 3–4 dk | Bir konu (ör. "Otelin çocuk kulübünü anlat") 90/60/45 sn, kayıt |
| 5. Kapanış | 1 dk | Bugün zorlanılan 3 kalıp → SRS'e; yarının niyeti |

Mini oturum (5 dk): sadece 1 + 3.

## 6. İçerik alanları (öncelik sırası: iş → günlük → C1)

1. **Resepsiyon çekirdeği:** Check-in/-out, rezervasyon, oda sorunları, şikâyet yönetimi,
   telefon, bilgi verme (Kinderclub, Wellness, Essenszeiten), ödeme, geç check-out,
   özür + çözüm önerme, nazik ret ("Leider ist das nicht möglich, aber …").
2. **Aile/çocuk oteli özel:** çocuk programı, bebek karyolası, alerji, yaş sınırları,
   ebeveynle konuşma, küçük çocuğa basit dil.
3. **Avusturya varyantı:** Grüß Gott, Servus, Jänner, Paradeiser, Topfen, "heuer" vb.
   (mevcut `public/c1/` Avusturya notlarıyla bağlanır).
4. **Meslektaş/amir:** vardiya devri, sorun bildirme, izin isteme, small talk.
5. **C1 köprüsü:** mevcut C1 modüllerinin *Redemittel* kalıpları → konuşma kartına.

İçerik kuralı (AGENTS.md): Almanca kalıplar + Türkçe anlam **elle yazılır ve gözden
geçirilir**; düz yazıdan otomatik kelime çıkarılmaz; her kalıpta `de`, `tr`, `register`
(formell/informell), `situation` alanları zorunlu.

## 7. Mevcut uygulamayla entegrasyon (yeni sistem kurma, genişlet)

| İhtiyaç | Yeniden kullanılacak | Not |
|---|---|---|
| Kalıp tekrarı | `src/lib/srs.ts`, `src/lib/cards.ts`, Dexie `cards` | Yeni kart türü: `speakChunk`; profil-kapsamlı |
| Ses | `src/lib/tts.ts` (Azure `/api/tts` + Web Speech) | Misafir sesi, shadowing modeli |
| Telaffuz/eşleşme | `src/lib/pronunciation.ts` | Rol oyununda "anahtar kalıbı söyledi mi" kontrolü |
| Kayıt | Tarayıcı `MediaRecorder` | Yerel (IndexedDB), buluta gönderilmez |
| İlerleme/streak | `src/lib/gamification.ts`, `progress:<profileId>` | Yeni metrikler: oturum sayısı, blitz süresi |
| UI | `Card`, `Button`, `PageHeader`, `SpeakButton`, `TappableText` | Yeni görsel stil yok |
| Seviye | `CourseLevel` (`A1`/`C1`) | Sprechtrainer seviye bağımsız ayrı rota |

Rota: `/sprechen` (tek sayfa, modlar sayfa içi durum; noindex — kişisel ilerleme). Sitemap'e eklenmez.

## 8. Fazlar

| Faz | Kapsam | Çıktı |
|---|---|---|
| **1 (bu)** | Araştırma + tasarım | Bu belge |
| **2 (tamam)** | `src/content/speaking/`: 63 resepsiyon kalıbı (DE/TR/EN, register, focus) + 25 Salzburg/Avusturya anlama öğesi + `src/test/speaking-content.test.ts` | Tipli içerik |
| **3 (tamam)** | `/sprechen` (`src/pages/Speaking.tsx`): kalıp SRS (mikrofon kontrolü, focus notu), 5 sn Blitz (bilemediklerin SRS'e), Salzburg kulağı; Dashboard kartı | İlk mini oturum |
| 4 | Gürültüde dinleme drilli (Web Audio gürültü + TTS, kademeli) | Dinleme sorunu |
| 5 | Senaryo rol oyunu (TTS misafir, plan → yanıt, anahtar kalıp kontrolü) — 8 senaryo | Adım 2 |
| 6 | 4/3/2 kayıtlı anlatım + anlatım çerçeveleri + basit metrikler | Karmaşık anlatım |
| 7 | Gemini geri bildirimi (`api/coach.ts`, döküm → düzeltme + hata günlüğü → SRS) | Doğruluk |
| 8 | Oturum akışı + alışkanlık (niyet, mini oturum, ilerleme), Dashboard kartı | Tam akşam rutini |

## 9. Açık noktalar (to verify)

- ~~Sie/du~~ → teyit edildi: misafire her zaman Sie.
- Gemini API anahtarı ve güncel model/fiyat — kullanıcı Vercel env'e ekleyecek.
- Kalıplardaki saat/fiyat/tesis bilgileri yalnızca dil örneği; kendi otelinle değiştirilebilir.

## Kaynaklar

- Levelt, W. J. M. (1989). *Speaking: From Intention to Articulation*. MIT Press.
- Kormos, J. (2006). *Speech Production and Second Language Acquisition*. Erlbaum.
- Segalowitz, N. (2010). *Cognitive Bases of Second Language Fluency*. Routledge.
- DeKeyser, R. (2007). Skill acquisition theory. In VanPatten & Williams (Eds.), *Theories in SLA*.
- Swain, M. (1995). Three functions of output in second language learning.
- Pawley, A., & Syder, F. H. (1983). Two puzzles for linguistic theory: nativelike selection and nativelike fluency.
- Wray, A. (2002). *Formulaic Language and the Lexicon*. CUP.
- Boers, F., et al. (2006). Formulaic sequences and perceived oral proficiency. *Language Teaching Research*.
- Nation, P. (1989). Improving speaking fluency. *System*, 17(3).
- de Jong, N., & Perfetti, C. (2011). Fluency training in the ESL classroom (4/3/2). *Language Learning*.
- Bygate, M. (2001). Effects of task repetition on the structure and control of oral language.
- Ellis, R. (Ed.) (2005). *Planning and Task Performance in a Second Language*. Benjamins.
- Kadota, S. (2019). *Shadowing as a Practice in Second Language Acquisition*. Routledge.
- Schmidt, R. (1990). The role of consciousness in second language learning.
- Dörnyei, Z. (1995). On the teachability of communication strategies. *TESOL Quarterly*.
- Horwitz, E. K., Horwitz, M. B., & Cope, J. (1986). Foreign language classroom anxiety.
- Roediger, H. L., & Karpicke, J. D. (2006). Test-enhanced learning.
- Cepeda, N. J., et al. (2006). Distributed practice in verbal recall tasks.
- Deci, E. L., & Ryan, R. M. (2000). Self-determination theory.
- Gollwitzer, P. M. (1999). Implementation intentions.
- Sweller, J. (1988). Cognitive load during problem solving.
- Lecumberri, M. L. G., Cooke, M., & Cutler, A. (2010). Non-native speech perception in adverse conditions: A review. *Speech Communication*, 52.
- Skehan, P. (1998). *A Cognitive Approach to Language Learning*. OUP.
- Lyster, R., & Ranta, L. (1997). Corrective feedback and learner uptake. *SSLA*, 19.
- Li, S. (2010). The effectiveness of corrective feedback in SLA: A meta-analysis. *Language Learning*, 60.

---

# v2 — Speaking Lab yönü (kullanıcı onaylı vizyon, 2026-09-26)

Ürün ilkesi: uygulama Almanca **öğretmez**, bilinen Almancayı **hızlandırır**.
Döngü: Dinle → cevapla → zorlan → düzelt → tekrar söyle → günler sonra yeniden çağır → işte kullan.
Mevcut Sprechtrainer (faz 2–3) = **Chunk Engine** çekirdeği; atılmaz.

## Modüller

| # | Modül | Hedef | Mevcut durum |
|---|---|---|---|
| 1 | Reflex | 1,5–3 sn içinde konuşmaya başlama (cevap gösterilmez) | yok |
| 2 | Gespräch Live | AI ile spontan konuşma, söz kesme, yanlış anlama | yok (Gemini) |
| 3 | Lobby Noise | kontrollü SNR merdiveni ile gürültüde dinleme | yok |
| 4 | Explain It | karmaşık olayı müdür/misafire anlatma | `explain` kalıpları var |
| 5 | Repeat Better | aynı anlatım 120 → 90 → 60 sn | yok |
| 6 | Chunk Engine | işlev tabanlı konuşma blokları + SRS | **var** (`/sprechen`) |
| 7 | Austrian Ear | Standarddeutsch AT/DE + bölgesel + konuşmacı çeşitliliği | 25 öğe var |
| 8 | Shadow & Rebuild | 20 sn dinle → shadow → sesi kapat → kendi cümlenle kur | yok |
| 9 | Work Replay | "bugün takıldım" → kalıplar + mini rol oyunu + yarının kuyruğu | yok (Gemini) |

## Teknik gerçeklik kontrolü (kod yazmadan önce bilinmesi gerekenler)

- **Tepki süresi (response latency) yerelde ölçülür:** mikrofon + Web Audio enerji tabanlı VAD ile
  "istem bitti → ses başladı" farkı. AI gerektirmez, ücretsiz, çevrimdışı, ms hassasiyetinde.
- **Live API kelime zaman damgası vermez** (üçüncü taraf kaynaklara göre yalnızca ifade düzeyinde; resmi doküman
  to verify). Cümle içi duraksama / run length için: yerel kayıt → **toplu (batch) VERBATIM transkripsiyon +
  word timestamps** → yerel metrik hesabı. SMART mod kullanılmaz (dolgu sözcükleri = ölçüm verisi).
- **Gürültü eğitimi Web Speech ile yapılamaz:** tarayıcı `speechSynthesis` sesi Web Audio'ya yönlendirilemez,
  SNR ölçülemez. Lobby Noise için ses **tampon (buffer)** olarak gelmeli → mevcut Azure `/api/tts` ya da
  önceden üretilmiş dosyalar. Kalabalık uğultusu (babble) lisans sorunu olmadan birden çok TTS sesinin
  karıştırılmasıyla üretilebilir; gerçek ortam kayıtları için lisans to verify.
- **Salzburg konuşmacısı TTS ile üretilemez:** Azure'da de-AT/de-DE/de-CH sesleri var (çeşitlilik için
  kullanılır), lehçe için gerçek kayıt gerekir. "Deutsch in Österreich" korpusu: lisans to verify.
- **Gemini güvenliği:** API anahtarı yalnızca Vercel env'de (`GEMINI_API_KEY` yer tutucu). Tarayıcı Live
  bağlantısı sunucunun ürettiği **kısıtlı, kısa ömürlü ephemeral token** ile (model/config kilitli, tek kullanım).
- **Maliyet:** Live yalnızca canlı konuşmada; analiz ucuz metin modeliyle; SRS + metrikler yerelde.
  Güncel model adı/fiyat: resmi fiyat sayfasından to verify (bu ortamdan ai.google.dev erişilemedi).
- **Veri:** ses kayıtları yerelde (IndexedDB) kalır; Gemini'ye yalnızca ilgili görevde ses/metin gider
  (kullanıcı bilgilendirilir). Kişisel dil profili (Furkan modeli) Dexie'de profil kapsamlı.

## Önerilen yeni faz sırası (ucuz + yerel önce, AI sonra)

| Faz | Kapsam |
|---|---|
| **4 (tamam)** | **Ürün spesifikasyonu** (`docs/SPEAKING_LAB_SPEC.md`): ekranlar, günlük seçim algoritması (%50 zayıf / %25 eski / %15 yeni / %10 sürpriz, adaptif), profil veri modeli, Diagnostic, puanlama, AI tutor davranış kuralları (akış sırasında düzeltme yok; sonra en önemli hata → önce kendin düzelt [prompt] → gerekirse doğru biçim [recast] → tekrar söyle), Gemini mimarisi |
| 5 | Reflex + yerel VAD latency + metrik deposu; kalıpları işlev yollarına genişlet (Zeit gewinnen, Problem erklären, Unsicherheit, Korrektur) |
| 6 | Lobby Noise (Azure buffer + babble, SNR +12/+8/+4/0, "Was hast du verstanden?" → 2. dinleme → transcript) |
| 7 | Repeat Better + Explain It (kayıt, 120/90/60, yerel pause metrikleri) + Shadow & Rebuild |
| 8 | Gemini altyapısı: `api/` token + analiz fonksiyonu, batch VERBATIM transkripsiyon, geri bildirim |
| 9 | Gespräch Live + Work Replay |
| 10 | Speaking Diagnostic (3 akşama bölünmüş ~8 dk parçalar) + beceri profili + ana ekran 5/15/30/Frei |

Not: v1'deki faz 4–8 bu tabloyla değiştirildi.

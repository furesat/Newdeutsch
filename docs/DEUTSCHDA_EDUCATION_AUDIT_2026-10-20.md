# DEUTSCHDA — KAPSAMLI EĞİTİM, ÖĞRENME SİSTEMİ VE YAYINA HAZIRLIK DENETİMİ

> **Sürüm:** 1.0 — 20 Ekim 2026  
> **Proje:** [furesat/Newdeutsch](https://github.com/furesat/Newdeutsch) / [deutschda.org](https://www.deutschda.org/)  
> **İncelenen ana dal:** `main`, commit [`3dba68f215c5765ed31683abb855e96ed48e705e`](https://github.com/furesat/Newdeutsch/commit/3dba68f215c5765ed31683abb855e96ed48e705e), 20 Ekim 2026 13:29 UTC  
> **Dağıtım:** Vercel `newdeutsch`, üretim dağıtımı aynı commit için `READY`  
> **Kapsam:** Öğrenme bilimi, A1/A2/B1/C1 öğretim içerikleri, ölçme-değerlendirme, kişiselleştirme, oyunlar, ses/AI, erişilebilirlik, yazılım güvenilirliği, veri koruma, yayın ve pilot deney.  
> **Durum:** **Denetim ve tasarım belgesi; hiçbir kod, veritabanı veya dağıtım değiştirilmedi.**  
> **Hedef okuyucu:** Kurucu/ürün sahibi, Almanca eğitim uzmanı, Claude/Codex geliştirme ajanı, QA ve veri koruma sorumlusu.

---

## 0. Yönetici kararı

**DeutschDa ciddi bir ürün temeline sahiptir; fakat henüz bir öğrenciyi bağımsız biçimde A1'den C1'e taşıdığı doğrulanmış tam bir Almanca eğitim sistemi değildir.** Mevcut tasarımın en güçlü tarafı geniş modül içeriği, çok sayıda egzersiz, Türkçe destek, konuşma laboratuvarı ve tekrar altyapısıdır. En zayıf tarafı, **dersin izlenmesiyle gerçek öğrenmenin birbirine karıştırılması; ölçümlerin geçerliliği; öğrenme verilerinin birbirine bağlı olmaması; doğrulanmamış canlı altyapı/erişim koşullarıdır.**

**Önerilen ürün konumu:** Güvenlik, içerik hakları ve temel fonksiyonlar doğrulandıktan sonra *kontrollü A1/A2 öğretim pilotu*; ardından öğretmen denetimli ve ölçülebilir açık beta. **“A1–C1 tam eğitim”, “resmî Goethe sınavı”, “sertifikalı seviye belirleme” veya “garantili dil öğrenme” iddiaları şu aşamada kullanılmamalı.**

**Dört katmanın özeti:**

1. **Pedagoji ve içerik:** 121 ders, A1/A2/B1 kapsamı zengin, fakat anlatım–alıştırma–gerçek üretim–gecikmeli transfer zinciri eksik. A2 ve B1 çoktan seçmeli cevap konumları ciddi biçimde dengesiz.
2. **Uyarlanabilir öğretim:** Hedef profili, SRS, Hata Defteri, akıllı kelime pratiği ve Speaking Lab mevcut. Birbirleriyle tutarlı ve açıklanabilir bir öğretmen karar mekanizmasına dönüşmemiş.
3. **Teknik/yayın:** Üretim build'i READY; fakat uçtan uca canlı test, kalıcı AI kotaları, tüm cihazlarda mikrofon/ses güvenilirliği, erişilebilirlik, veri gizliliği ve telif izinleri doğrulanmalı.
4. **Bütünleşik çözüm:** Yeni bir uygulama yazmak yerine mevcut dersleri ve bileşenleri koruyup veri etiketleme, gerçek performans kanıtı, adaptif ders yürütücüsü, kalıcı tekrar, ses/AI hata toleransı ve ölçülebilir pilot eklenmeli.

### 0.1 Karar düzeyleri

| Düzey | Karar | Açıklama |
|---|---|---|
| P0 — Bloklayıcı | Kamuya büyüme öncesinde çöz | Güvenlik, haklar, cevap ipucu, veri kaybı olasılığı ve yanıltıcı yeterlilik ölçümü |
| P1 — Öğretim çekirdeği | Pilot öncesi veya pilotun başında tamamla | Gerçek görev toplama, seviye tanılama, CEFR eşleme, beceri kanıtları |
| P2 — Ürün kalitesi | Pilot bulgularıyla geliştir | Çok bağlamlı içerik, adaptif motor, erişilebilirlik, ses çeşitliliği |
| P3 — Genişleme | Öğrenme etkisi gösterildikten sonra | B2, tam B1/C1 sınav bankası, meslek paketleri, gelişmiş oyun entegrasyonu |

### 0.2 Kanıt sınıfları

- **D — Doğrulanmış kod bulgusu:** İncelenen commit'teki açık kaynak kod veya dosya envanteri ile desteklenir. Kodun *canlıda çalıştığını* değil, yazıldığını gösterir.
- **R — Read-only hizmet kaydı:** GitHub/Vercel gibi bağlı hizmetten görülmüş durum; kullanılabilirliği veya öğrenci deneyimini tek başına kanıtlamaz.
- **Ö — Öğretim değerlendirmesi:** Dil eğitimi araştırması + somut ürün davranışı üzerinden uzmanlık mantığıyla çıkarılan öneri. Kalite puanı verilmiş bağımsız akademik akreditasyon değildir.
- **K — Kontrol gerekiyor:** Canlı ortam/gerçek cihaz/yetkili eğitmen/uzman testi olmadan sonuca bağlanamaz.
- **T — Tasarım önerisi:** Henüz uygulanmamıştır; metrik ve pilotla doğrulanmalıdır.

**Metodolojik sınır:** GitHub bağlayıcısından dosyalar ve Vercel'den read-only proje/deploy kayıtları incelendi. Repository bu çalışma ortamına klonlanamadı (ağ çözümleme erişimi bulunmadı). `npm test`, `npm run build`, `tsc`, tarayıcı e2e, gerçek mikrofon/Azure/Gemini çağrısı veya yük testi burada **çalıştırılmadı**. DeutschDa'ya ait canlı Supabase projesi bağlı erişimde görünmedi; yalnızca başka isimli bir proje listelendi. Bu nedenle aktif RLS politikaları, üretim ortamı değişkenleri ve veri erişimi **doğrulanmadı**. Sınırlı repo örneklemesi bütün Almanca cümlelerin dilbilgisel olarak doğruluğunu sertifikalandırmaz.

---

## 1. Doğrulanmış ürün envanteri ve mimari

### 1.1 Ders sayıları ve türleri (D)

| Seviye | Modül | Ders | Okuma bloğu | Konuşma bloğu | Modül sonu test |
|---|---:|---:|---:|---:|---:|
| A1 + m00 temeller | 15 | 43 | 40 | 40 | 15 |
| A2 | 13 | 39 | 39 | 39 | 13 |
| B1 | 13 | 39 | 39 | 39 | 13 |
| **Toplam A1–B1** | **41** | **121** | **118** | **118** | **41** |

Tüm 41 modülün sınav tanımlarında `passScore: 60` kullanılıyor. A1/A2/B1 derslerinde gramer, kelime, diyalog, okuma, konuşma, alıştırma ve görev bileşenleri var. **Blok sayısı, öğrencinin söz konusu bloğu tamamladığını veya anladığını göstermez.**

- A1: [`src/content/foundations.ts`](https://github.com/furesat/Newdeutsch/blob/3dba68f/src/content/foundations.ts), [`src/content/modules`](https://github.com/furesat/Newdeutsch/tree/3dba68f/src/content/modules).
- A2: [`src/content/a2`](https://github.com/furesat/Newdeutsch/tree/3dba68f/src/content/a2).
- B1: [`src/content/b1`](https://github.com/furesat/Newdeutsch/tree/3dba68f/src/content/b1).
- C1: [`public/c1/modules.md`](https://github.com/furesat/Newdeutsch/blob/3dba68f/public/c1/modules.md) ve [`public/c1/reference.md`](https://github.com/furesat/Newdeutsch/blob/3dba68f/public/c1/reference.md); 14 modül, birinci modülde aktif üretim görevleri ileri seviyeye taşınmış, diğer modüllerdeki işleniş eşit olgunlukta değil.
- **B2:** Ayrı tam kurs mevcut değil. [`courseLevelFor`](https://github.com/furesat/Newdeutsch/blob/3dba68f/src/lib/journey.ts#L185) B2 seçen kişiyi C1 kursuna yönlendiriyor.

### 1.2 Değerlendirme envanteri (D)

| Sınav | Mevcut kod | Dikkat |
|---|---|---|
| A1 Goethe tarzı özgün denemeler | 6 | Bazı üretim becerileri öz değerlendirmeyle puanlanır; resmî sınav değildir |
| A2 Goethe tarzı özgün denemeler | 23 | Dinleme/okuma otomatik; yazma ve konuşma puanları öz değerlendirme girdisiyle toplamlanır |
| B1 tam Goethe motoru | `main` üzerinde doğrulanmadı | Vercel'de `codex/goethe-b1-20-visual-exams` adlı dalın READY **önizlemesi** var; `main` için özellik sayılmamalı |
| Ders sonu/Modül sonu test | 41 modül | Ortak %60 eşik yeterlilikten ziyade mevcut soru bankası başarısını gösterir |

A2 puan hesaplamasının kanıtı: [`src/lib/goetheA2.ts`](https://github.com/furesat/Newdeutsch/blob/3dba68f/src/lib/goetheA2.ts#L105-L149). A1: [`src/lib/goetheA1.ts`](https://github.com/furesat/Newdeutsch/blob/3dba68f/src/lib/goetheA1.ts).

### 1.3 Teknik taban (D/R)

- React 18 + TypeScript + Vite + Tailwind, istemci tarafı rota mimarisi (`react-router-dom`), Vercel statik uygulama + `/api/*` fonksiyonları.
- Dexie/IndexedDB yerel profil, kart, konuşma denemesi ve ses meta verileri; Supabase Auth ve hesap bazlı senkronizasyon için kod var.
- PWA/Workbox önbellekleme; Capacitor iOS kabuğu, cihaz konuşma tanıma eklentisi.
- Azure TTS ve telaffuz proxy'leri; Gemini açıklama/geri bildirim ve canlı görüşme API yolları.
- Ders içi egzersiz; bağımsız SRS; akıllı kelime pratiği; Hata Defteri; Speaking Lab; çoklu oyunlar.
- 1.013 dosyalı repo envanteri; **102 adet `*.test.ts[x]`** dosyası; **zorunlu `.github/workflows/` dosyası yok** (bağımsız hosted CI kontrolleri ayrıca incelenmeli).
- Envanterde 399 görsel dosyası yaklaşık 132,5 MB; bunların bir bölümü `docs/` altındaki kaynak dosyalar, tarayıcıya otomatik yüklendikleri anlamına gelmez. Sekiz MP3 yaklaşık 44,8 MB.
- Vercel `newdeutsch` için üretim dağıtımı `READY`, SHA `3dba68f`; latest deployment listesinde farklı bir çalışma dalına ait hazır önizleme de bulunuyor. `READY`, cihaz güvenilirliği veya pedagojik geçerlilik testi değildir.

---

## 2. Araştırmaya dayalı eğitim ilkeleri

### 2.1 CEFR, “bitti” değil “yapabiliyor” çerçevesi (Ö)

Avrupa Konseyi CEFR Companion Volume 2020; anlama, üretim, etkileşim, aracılık/mediation ve sosyodilbilimsel yeterliliği **can-do** tanımlarıyla ifade eder. DeutschDa müfredatını yalnızca konu listesiyle değil, her beceri için gözlenebilir çıktı ile bağlamak gerekir: “doktor randevusu alabiliyor”, “görüşünü gerekçelendiriyor”, “sesli talimattan bir görevi yerine getiriyor”. Her CEFR seviyesi alan bazında ayrı ölçülebilmeli. Kaynak: https://www.coe.int/en/web/common-european-framework-reference-languages/cefr-descriptors ; https://www.coe.int/en/web/common-european-framework-reference-languages/cefr-companion-volume-and-its-language-versions

### 2.2 Dört dengeli öğretim akışı (Ö)

Paul Nation'ın *Four Strands* yaklaşımı tasarım kontrol listesi olarak kullanılabilir: **anlam odaklı girdi** (okuma/dinleme), **anlam odaklı çıktı** (konuşma/yazma), **dil odaklı öğrenme** (kelime/gramer/telaffuz) ve **akıcılık geliştirme**. Bunlar her dokuz dakikalık ders için mekanik dört eşit parça zorunluluğu değildir; müfredat/hafta düzeyinde dengelenir. Sessiz bir okuma, iletişim kurarak dinleme, uzun bir konuşma, gerçek mektup yazma birbirinin yerine geçmez.

### 2.3 Hatırlama + aralık + geri bildirim (Ö)

Yeniden okuma tek başına kalıcı hatırlama değildir. Önce bağımsız geri çağırma, ardından hataya duyarlı geri bildirim, farklı günlerde tekrar ve yeni bağlamda transfer hedeflenmeli. 2025 tarihli sistematik meta-analiz, geri bildirimin hatırlama çalışmalarındaki etkisinin kritik bir moderatör olduğunu ve “hatırlama her koşulda daha iyidir” genellemesinin doğru olmadığını bildirir. Kaynak: https://doi.org/10.1007/s10648-025-10076-6

### 2.4 Görev tekrarı = aynı cümleyi ezberlemek değil (Ö)

Ders sonu yeni ama benzer iletişim görevi, düzeltme sonrası tekrar üretim ve günler sonra bağlam değiştirerek yeniden çalışma önerilir. Görev tekrarı konusunda 2025 meta-analizleri sözlü ve yazılı performans üzerinde özellikle doğruluk ve karmaşıklık açısından fayda bildirmektedir. Kaynaklar: https://doi.org/10.1016/j.system.2025.103868 ; https://doi.org/10.1016/j.jslw.2025.101255

### 2.5 Evrensel erişim, sabit öğrenme “tipi” değil (Ö)

Öğrenciyi “görsel/işitsel/kinestetik” tipine kilitlemek yerine bilgi düzeyi, hata türü, hedef, ihtiyaç, fiziksel/teknik imkân, çalışma süresi ve tercihler değerlendirilir. UDL 3.0 öğrencinin farklı yöntemlerle katılımına, kendini ifade etmesine ve destekten bağımsızlığa geçişine odaklanır. Kaynak: https://udlguidelines.cast.org/ . Mikrofonu olmayan öğrenci aynı gün alternatif çalışabilir; fakat *konuşma becerisi doğrulandı* etiketi alamaz.

### 2.6 Öğrenciye saygı ve motivasyon (T)

İlerlemeyi açıklayan, tercihe izin veren, güçlüğü makul artıran, hatayı cezalandırmayan pedagojik tasarım hedeflenir. XP ve oyun başarıları destekleyici gösterge olmalı; dil yeterliliği veya kişinin değeri ile eşitlenmemeli. “Bağımlılık yapıcı” manipülatif alışkanlık mekanizmaları yerine *isteyerek geri dönülen, anlamlı ve sürdürülebilir* pratik tasarlanmalı. Öğrenciye ara verme, oyun sesini kapatma ve bildirimleri tamamen kapatma imkânı tanınmalı.

---
## 3. Müfredatın eğiticiliği: seviye bazlı denetim

### 3.1 A1 — temel iletişim ve bilişsel yük (D/Ö)

**Güçlü yön:** A1'de alfabe/temellerden başlayıp selamlaşma, günlük hayat, alışveriş, aile, konaklama ve temel gramer üzerinden gerçek hayata yakın konular ilerliyor. Özellikle Avusturya'da yaşayan Türkçe konuşan kullanıcı için bağlam uygundur. Telaffuz dinletimi ve pratik bloklar bir arada.

**Örnek ölçüm:** `m01-l1` selamlaşma dersinde üç kelime/ifade listesinde **9+12+10=31 giriş**, tasarlanmış ders süresi **9 dakika**, ayrıca farklı alıştırmalar var. Bu sayı 31 tamamen bilinmeyen sözcük anlamına gelmez; birçoğu kalıp ifadedir. Buna rağmen *yeni başlayan* bir öğrenci için hepsini aynı oturumda aktif ve kalıcı öğrenme hedefi gerçekçi olmayabilir.

**Pedagojik riskler:**
1. Tanıma, ezberden hatırlama ve üretimin aynı başarı sayılması.
2. Çevirilerin ekranda bulunması nedeniyle yardımsız anlama kanıtının karışması.
3. Herkes için sabit ders temposu; A0 ile tekrar amaçlı A1 öğrencisinin aynı yüke maruz kalması.
4. Telaffuz örnek cümle taklidinin özgün konuşma gibi değerlendirilme riski.
5. Başlangıçta kelimelerin der/die/das, çoğul, kullanım kalıbı ve temel fonetik farklarının tutarlı işlenmesinin garanti edilmemesi.
6. Kısa cevapların art arda sorulması nedeniyle gerçek konuşma akışına geçişin zayıf kalması.

**A1 çözümü:** Tek ana iletişim hedefiyle *mikro-görev* oluştur: önce bir durum/diyalog; 3–7 çekirdek ifade (sabit 3 kelime dogması değil); öğrenciye anlama sorusu; örnek destekli cümle; kendi bilgileriyle konuşma/yazma; kısa, bağımsız rol oyunu; ertesi gün başka kişi/bağlamla kontrol. Kalan kelimeler tanışıklık/receptive olarak gösterilebilir; daha sonra active production'a taşınır. A1 sonunda “adını söyleyebiliyor, yön sorabiliyor, kısa ihtiyaç belirtebiliyor” gibi gözlenebilir görev dizisi.

**A1 alt kalite ölçütleri:**
- Basit yönerge açıkça anlaşılır; öğrenci cevap vermeden model cevap gösterilmez.
- Gerçek ses veya TTS ile anahtar kalıplar en az iki farklı söyleyişle duyulur.
- Yanlışlıkta kısa sebep gösterilir, öğrenci kendi düzeltmesini yapar.
- Aynı amaç yeni bir kişi ve durumda tekrar edilir.
- Dersin “işlendi” kaydıyla “beceri kazanıldı” ayrı saklanır.
- Öğrenci telaffuz değerlendirmesinden kaçınsa bile öğrenmeye devam edebilir, fakat konuşma kanıtı eksik işaretlenir.

### 3.2 A2 — işlevsel günlük iletişim (D/Ö)

**Güçlü yön:** Geçmişi anlatma, iş/daily life, haberleşme, görsel/işitsel görevler, çalışma hayatı gibi konular. 13 modül ve 39 ders; her ders aynı ana blokları barındırıyor. Örnek gerçek görev: [`a2-m01`](https://github.com/furesat/Newdeutsch/blob/3dba68f/src/content/a2/m01.ts) “Dünü beş cümleyle yaz; ayrılabilen fiiller + zuerst/dann/danach kullan.” Bu yönerge pedagojik açıdan yerinde.

**Örnek ölçüm:** A2'nin 39 okuma metninin statik içerik örneklemesinde ortalama yaklaşık **53 kelime**, metin başına **iki açık cevap**. Kısa metinler yararlı; ancak randevu/e-posta/sesli mesaj/kullanım talimatı gibi çeşitli belgeler ve ana fikri çıkarma, görüş, ayrıntı, niyet gibi farklı okuma görevleri daha çok gerekli.

**Pedagojik riskler:**
- Yukarıdaki görevler yalnız metin olarak sunulduğu ve `TaskBlockView` öğrencinin yanıtını toplamadığı için “okunup geçilebilir”.
- Konuşma bloğunda çoğu zaman örnek cümle telaffuzu var; özgün iletişim çıktısı zorunlu değil.
- Soru cevaplarında öğrencinin gördüğü ipuçları ve ilk deneme ayrışmıyor.
- TTS ile dinleme, doğal duraksama/konuşmacı/arka plan sesine hazırlığı sınırlı bırakabilir.
- **A2 çoktan seçmeli seçenek sırası:** Bu commit'teki 179 MC tanımının 179'unda `correctIndex: 0`. `ExerciseItem.tsx` MC seçeneklerini tanım sırasıyla gösteriyor. Bunun sonucu öğrencinin hep ilk şıkkı seçerek puan kazanabilmesi. **P0 içerik/ölçüm güvenilirliği kusuru.**

**A2 çözümü:** Her modülde birbirine bağlı *gerçek hayat görev dizileri* (örn. randevu al, değiştir, iptal et; duyuruyu anla, bir formu doldur, kısa cevap yaz); öğrencinin yanıtını kaydet; ipucuna bağımlılığı azalt; gerçekçi çok konuşmacılı dinleme; aynı iletişim amacını sonraki derste yeni bağlamda yeniden doğrula.

### 3.3 B1 — bağımsız iletişim, gerekçe ve transfer (D/Ö)

**Güçlü yön:** 13 modül, 39 ders; iş ilanları, başvuru mektupları, anı anlatma, zaman kipleri, Konjunktiv/politeness ve iş görüşmesi gibi ileri günlük kullanım. [`b1-m02`](https://github.com/furesat/Newdeutsch/blob/3dba68f/src/content/b1/m02.ts) öğrenciden 8–10 cümlelik *Anschreiben* ve 1–2 dakikalık mülakat canlandırması istiyor. Öğretim hedefleri doğru yönde.

**Örnek ölçüm:** 39 okuma metninin yaklaşık ortalaması **93 kelime** (aralık örneklemde 67–117), blok başına iki açık soru. Bu metinler temel B1 alıştırması olarak yararlı; fakat tek başlarına farklı uzunluk ve türlerde B1 okuma yeterliliğini doğrulamaz.

**Pedagojik riskler:**
- Gerekçelendirme, görüş değiştirme, çözüm üretme, bağımsız paragraf oluşturma ve takip sorusu cevaplama yeterince *ölçülmüyor*.
- Yazma görevlerinin gövdesi gerçek öğrenci cevabı/ölçüm döngüsüne bağlanmıyor.
- B1 bağımsız sınav motoru `main` üzerinde doğrulanmadı; bir geliştirme dalı üretime eşit değildir.
- **B1 çoktan seçmeli seçenek sırası:** 226 MC tanımının **225'i `correctIndex:0`**. Aynı P0 puan geçerliliği kusuru.
- Kısa, hatırlanan metinlerle yüksek puan alınabilir; yeni metin üzerinde çıkarım ve iletişim becerisi ayrı test edilmeli.

**B1 çözümü:** Her modül sonunda iki tür görev olsun: (i) daha önce görülen yapı ile doğru uygulama, (ii) görülmemiş özgün iletişim sahnesinde anlamlı performans. Yazma için içerik/bağdaşıklık/anlaşılırlık/dil doğruluğu; konuşma için amaç-karşılama, etkileşim, akıcılık, telaffuzun anlaşılabilirliği, sözdizimi. AI önerileri öğretmen kalibre edilmiş rubrikle sınırlı tutulmalı.

### 3.4 B2 — açık boşluk, yanlış yönlendirme riski (D)

B2 seviyesi için bağımsız kurs yok. `courseLevelFor` B2/C1 öğrenciyi C1'e alıyor. Ürün hedef sayfasında B2 görünse bile bu *B2'nin eğitildiği* anlamına gelmez. **B2/C1 giriş seçiminde açık bilgilendirme ve beceri boşluğunu tanılama şart.** Öncelik, eldeki A1–B1/C1'i güvenilir hâle getirmek; sonra B2 köprü kursu tasarlamak.

B2 tasarım başlıkları: soyut konular ve argümantasyon, farklı üsluplar, dolaylı anlatım, ileri yan cümleler, bağlaç ve metin düzeni, uzun sesli anlatı, sunum, karşılaştırmalı metin değerlendirme, resmî/profesyonel yazışma. B2'ye yalnızca daha fazla kelime eklemek yeterli değildir.

### 3.5 C1 — ilerlemiş içerik, tutarsız aktif üretim (D/Ö)

**Güçlü yön:** Geniş `public/c1/modules.md` içeriği; ilk bölümde gerçek öğrenci çıktısı, model cevap, düzeltme, revizyon ve rubrik öz değerlendirmesi mekanizması var. `src/features/c1/Activities.tsx` üretim alanı, AI geri bildirim olanağı ve ikinci metin düzenlemesini sunuyor. Bu, A1–B1'de çoğunlukla yalnız *gösterilen* görevlerden daha gelişmiş.

**Sınır:** Diğer bölümlerin aynı faaliyet yoğunluğunda olduğuna dair kanıt yok. `src/pages/C1LessonPage.tsx` içerikten ayrıştırılan etkinlikler tamamlanınca ilerliyor, ancak *objective comprehension* ile öz değerlendirme temelli üretim sonuçları farklı güvende. [`src/content/c1activities.ts`](https://github.com/furesat/Newdeutsch/blob/3dba68f/src/content/c1activities.ts) açıkça üretimin öz değerlendirme olduğunu belirtiyor. Öz değerlendirmenin kutucuk işaretlenmesi C1 yeterliliğinin bağımsız doğrulaması değildir.

**C1 çözümü:** Birinci bölümdeki üretim–geri bildirim–revizyon döngüsü diğer 13 bölüme taşınacak, fakat mekanik kopyalanmayacak. Her bölümün işlevi, eleştirel metin/sözlü sunum/tartışma/mediation/üslup farkları ile eşleştirilecek. Kaynak metin analizi, örtük anlam, anlamı özetleme, argüman bağlama, görüşe itiraz, yanlış anlamayı düzeltme ve çok taraflı iletişim görevleri; gerçek özgün cevaplarla ölçülecek. Uzman örnekleme/rubrik kalibrasyonu zorunlu.

### 3.6 Seviyeler arası öğretim standardı (T)

Her dersin içeriği aynı sayıda blok taşımak zorunda değil; ancak şu **öğretim kontratı** asgari standart olmalı:

1. **Gerçek iletişim amacı:** Kullanıcı neyi yapmayı öğrenecek?
2. **Önkoşul:** Hangi kelime/gramer/iletişim becerileri biliniyor?
3. **Anlaşılır girdiler:** Örnek mesaj, diyalog, metin, resim, ses.
4. **Anlama görevi:** Doğru yanıtı görmeden bağımsız cevap.
5. **Odak açıklaması:** Öğrencinin ihtiyacı kadar ve hedefli; gereksiz gramer yığını yok.
6. **Destekli pratik:** Gerekince örnek, geri bildirim, ipucu.
7. **Özgün üretim:** Kişisel yeni cümle, metin veya karşılıklı konuşma.
8. **Hata-düzeltme:** Söz konusu hataya uygun kısa açıklama, kendi kendine düzeltme şansı.
9. **Transfer:** Daha önce görülmemiş aynı tür gerçek hayat görevi.
10. **Gecikmeli doğrulama:** Birkaç gün sonra tekrar; hatırlama durumuna göre çalışma planı değişir.
11. **Kayıt/güven:** Hangi veri kanıtlı, hangisi öz değerlendirme? Öğrenci ve sistem bilir.
12. **Kapsayıcı alternatif:** Ekran okuyucu/klavye/sessiz ortam/yavaş ağ için destek.

### 3.7 İçerik kalite rubriği (T; 0–4)

| Boyut | 0 | 2 | 4 |
|---|---|---|---|
| CEFR hizası | Uygun hedef yok | Genel konu uygun | Belirli can-do ve doğrulama görevi mevcut |
| Dil doğruluğu | Bariz hata | Genel olarak doğru, inceleme gerekiyor | Ana dili/uzman incelemesi ve varyant kontrolü geçti |
| İletişim doğallığı | Yapay, bağlamsız | Olası durum | Gerçekçi ihtiyaç, rol, amaç ve sonuç var |
| Girdi çeşitliliği | Tek biçim | Birkaç örnek | Farklı konuşmacı/metin türü/üslup |
| Bilişsel yük | Çok yoğun | Kısmen dereceli | Önkoşul, parçalara ayırma, destek kademesi |
| Üretim | Yok | Kopyalama | Yeni bağlamda özgün dil üretimi |
| Geri bildirim | Yalnız doğru/yanlış | Kısa açıklama | Hata nedeniyle uyumlu ipucu, revizyon |
| Gecikmeli transfer | Yok | Aynı soru tekrar | Yeni bağlamda bağımsız doğrulama |
| Erişilebilirlik | Görev erişilemez | Kısmi | WAI/WCAG kuralları ve alternatif giriş |
| Kanıt/telemetri | Kanıt yok | Tamamlanma puanı | İlk deneme, ipucu, hata, düzeltme, transfer kayıtları |

**Önerilen kabul:** Pilot ders için tek başına toplam ortalama eşik yerine **dil doğruluğu, amaç, bağımsız üretim ve erişilebilirlikte en az 3/4**; diğer boyutlarda en az 2/4. Bu eşikler araştırmayla kanıtlanmış evrensel puanlar değil, ürün kabul eşiği önerisidir. Kalibrasyonu gerçek öğretmenlerle yap.

---

## 4. Ölçme-değerlendirme denetimi: sahte başarıyı engelle

### 4.1 Doğru cevap konumu (P0, D)

| Seviye | MC tanımı | İlk seçenek doğru | İlk şıktaki başarı oranı |
|---|---:|---:|---:|
| A1 | 92 | 45 | ~%49 |
| A2 | 179 | 179 | **%100** |
| B1 | 226 | 225 | **~%99,6** |

Bu ölçüm `src/content/modules/`, `src/content/a2/`, `src/content/b1/` içindeki `kind:'mc'` ve `correctIndex` alanlarının statik taramasıdır. [`src/features/exercise/ExerciseItem.tsx`](https://github.com/furesat/Newdeutsch/blob/3dba68f/src/features/exercise/ExerciseItem.tsx#L189-L231) seçenekleri `item.options.map(...)` ile mevcut sırada render eder. `shuffle` içe aktarılır ama MC bileşeninde kullanılmaz (eşleştirme ve sıralama türlerinde kullanılır). Dersin egzersizleri ve modül testleri `ExercisePlayer` üzerinden geçer; test sayfası [`ModuleDetail.tsx`](https://github.com/furesat/Newdeutsch/blob/3dba68f/src/pages/ModuleDetail.tsx#L80-L100) de aynı bileşeni kullanır.

**Etkisi:** Öğrenci her MC'de ilk şıkkı seçerek A2/B1'de yanıltıcı başarı kazanabilir; %60 geçme eşiği gerçek öğrenmeyi göstermez.

**Düzeltme tasarımı:**
1. MC render'ında *soru instance'ına özgü, kararlı* seçenek permütasyonu oluştur; doğru yanıtı yeni indeks ile eşle; cevap geri bildirimi ve tekrar soru için aynı permütasyonu koru.
2. Tekrar/oturum devamında cevap anahtarı ve yeniden sıralama tutarlı kalmalı; kullanıcı cevabı eski indekse göre kontrol edilmemeli.
3. Soru içerik bankasında doğru cevap konum dağılımını denetleyen otomatik test ekle; sadece ekranda karıştırmakla kalite testi bitmez.
4. Çeldiricilerin anlamlı, yaklaşık aynı uzunlukta ve tek doğru olacak biçimde Almanca uzmanı tarafından denetlenmesi.
5. Quiz sonuçlarının güvenilirliğini bu düzelme öncesi ve sonrası ayrı göster; mevcut XP ve ilerleme silinmesin, ancak önceki puanlar *mastery evidence* kabul edilmesin.
6. Kaydedilmiş cevap/yeniden başlatma/yanlış açıklama/a11y arayüzü için testler.

### 4.2 Öğrenme kanıtlarının hiyerarşisi (T)

| Kanıt | Örnek | Önerilen güven |
|---|---|---|
| Maruz kalma | Öğrenci kelimeyi gördü/dinledi | Öğrenmeye kanıt değil |
| Tanıma | 3 seçenek arasından anlama ulaşma | Düşük/orta |
| İpuçlu hatırlama | İpucu sonrası doğru | Orta altı |
| Yardımsız hatırlama | Türkçeden Almanca üretme | Orta |
| Bağlamlı üretim | Cümlede uygun artikel/gramerle kullanma | Daha yüksek |
| Yeni duruma transfer | Yeni olayda bağımsız iletişim kurma | Yüksek |
| Gecikmeli performans | Günler sonra yeni soruda hatırlama | Kalıcılık için güçlü |
| Eğitmen rubrik ölçümü | Konuşma/yazmanın standardize, kör çift kontrolü | Yeterlilik için güçlü, yine görev çeşitliliği gerekir |

Bu güven kategorileri algoritmanın üretim tasarımıdır; evrensel bilimsel ağırlıklandırma değildir. Kalibrasyon gerektirir.

### 4.3 `completed` ve `mastered` ayrı olmalı (P0/P1)

Mevcut ders tamamlanması `LessonPage.finish()` içinde adımlar bitince `completeLesson()` çağrısından doğuyor. Okuma ve konuşma blokları `onContinue` ile geçilebiliyor. `TaskBlockView` yalnız talimatı gösteriyor. **Önerilen ayrı alanlar:**

- `contentSeen` (görüldü), `contentCompleted` (etkinlik tamamlandı)
- `attemptsFirstTry` (ilk yardım öncesi cevap)
- `skillEvidence` (görev türü ve güven etiketleriyle kanıt)
- `skillEstimate` (kararsızlık ve zamanla yenilenme)
- `masteryStatus` (`not_assessed`, `learning`, `provisional`, `demonstrated`, `needs_review`)
- `lastIndependentEvidenceAt` ve `nextCheckAt`

**Geçme kuralı taslağı:** Bir dersin işlenmesi için içerik akışı tamamlanabilir; belirli beceride “kanıtlı” başarı için en az bir bağımsız üretim/anlama ve daha sonra farklı bağlamda bir doğrulama gerekir. Her CEFR becerisi için tek %60 kullanma. Testler arasında farklı beceri ağırlıkları, görev zorlukları ve öğretmen rubriği uygula.

### 4.4 Resmî sınav benzerliği ve doğru iletişim (P1)

Goethe resmî materyallerine göre A1 ve B1 sınavları dinleme, okuma, yazma ve konuşmayı kapsar; B1'de dört modül ayrı sertifikalandırılabilir. Kendi denemelerimiz *Goethe'ye hazırlık için özgün simülasyon* şeklinde açıkça tanıtılmalı; resmî Goethe-Institut ürünü veya eşdeğer ölçme sistemi iddiası kullanılmamalı. Dinleme sesleri, süre, soru sayısı, materyal çeşitliliği ve konuşma partneri koşulları mümkün olduğunca gerçekçi tasarlanmalı; biçimsel benzerlik gerçek sınavla eşdeğer zorluk demek değildir.

Kaynaklar: https://www.goethe.de/en/spr/prf.html ; https://www.goethe.de/en/m/spr/prf/ueb/pa1.html ; https://www.goethe.de/ins/mm/en/m/spr/prf/gzb1/inf.html

**A2 öz puanlama riski:** `writingRatings`, `speakingRatings` kullanıcı girdileri ve `gradeA2()` sonuçlarını etkiliyor. Puan sunumunda **“öz değerlendirmeye dayalı tahmini çalışma puanı”** ile **“objektif okuma/dinleme skoru”** ayrı gösterilmeli; otomatik AI puanı da ayrıca doğrulanmadıkça resmî eşdeğer iddiası taşımamalı.

---
## 5. Gerçek kişiselleştirme: Öğrenci modeli ve öğretmen motoru

### 5.1 Bugünkü parçalar (D)

- `JourneySetup`: Almanya/Avusturya/İsviçre, öğrenme amacı, öz bildirilen mevcut seviye veya “emin değilim”, hedef sınav, tarih, meslek/uzmanlık, çalışma bağlamları, günlük hedef.
- `journey.ts`: Sınav yaklaşıyorsa `exam:55%`, `core:25%`, `work:10%`, `life:10%` gibi *kural temelli* zaman ağırlıkları; bu ağırlıklar `DeinWeg` görünümünde dakikalara çevrilir. Bunların ders motorunun bütün kararlarını kontrol ettiğine dair kanıt yok.
- `smartPractice.ts`: Kelimenin görülme sayısı, hata oranı, son görülme zamanı; yaklaşık 10 hedef kelimelik pratik ve %30 önceki modül karışımı. Yalnız kelime pratiği için adaptif.
- `srs.ts`: SM-2 benzeri `again/hard/good/easy` tekrar planı; `Review.tsx` kart çevirip öğrenci kendi yanıtını derecelendiriyor. Öğrencinin *gerçekte* doğru hatırlayıp hatırlamadığı sistemce her zaman doğrulanmıyor.
- `mistakes.ts`: Yanlış → ertesi gün; doğru → 3 gün; iki ardışık doğru → çözülmüş. Aynı item tekrarlanıyor; yeni bağlam transfer kanıtı yok.
- `labModel.ts`: Listening, noise-listening, lexical-access, spontaneous-fluency, grammar-control, professional-interaction, complex-explanation, Austrian variation gibi beceriler; 0–100 skor ve `confidence`. `confidence` her gözlemde yaklaşık +0.1 artıyor; bu istatistiksel olarak kalibre edilmiş güven aralığı değildir.
- `labPlanner.ts`: Speaking Lab çalışma karması, zayıf alanlara ~%50 odak; blok sonuçları tepki süresi, self-rating ve AI kaynaklı olabilen skorlarla yenileniyor.
- `games/wordBank.ts`: Oyunlar aynı sözlük içinden seviye filtreleyerek sözcük alıyor. Oyunlarda `localStorage` en iyi puan kaydı var; oyun başarıları sistematik dil yeterlilik verisine eşdeğer değil.

### 5.2 Öncelikli keşif: başlangıç “profil” değil, kontrollü tanılama (P1)

**Mevcut durum:** Kişi “emin değilim” seçerse bu kaydediliyor ama `JourneySetup.finish()` içinde `currentLevel = 'A1'`; ardından `Onboarding.start()` bu seviyenin kursunu açıyor. Genel dil seviye testi doğrulanmadı; Speaking Lab tanısı genel kurs yerleştirmesi değildir.

**Önerilen başlangıç:**
1. İsteğe bağlı kısa yerleştirme, asla zorunlu uzun test ve kullanıcı engeli olmasın.
2. “Bilmiyorum” için kolaydan başlayan, zorlaştıkça uyarlanan okuma/gramer/kelime ve dinleme testleri.
3. Kısa yazma ve konuşma örneği imkan varsa; yoksa `unassessed` statüsü.
4. Her beceri için geçici tahmin `levelEstimate`, `confidenceLabel: insufficient/low/medium/high`, `observedAt`.
5. Çok farklı beceri düzeylerinde kişiye *tek seviyeyi* zorla uygulama; örn. `reading:B1, listening:A2, speaking:A1`.
6. Yerleştirme soruları ders ve sınav soru bankalarından ayrı saklanmalı; sızıntı/ezber azaltılmalı.
7. İlgili seviyede erişilebilir ders bulunmuyorsa dürüst “bu seviye henüz tam içerik değil” bilgilendirmesi.
8. Öğrenci yerleştirmeyi atlayabilir; daha sonra profil üzerinden yeniden yapabilir.
9. Uzmanlarla hedef seviye ve yanıt örüntüleri kalibre edilir; otomatik CEFR seviyesi iddiası koşullu kalır.

**Kabul senaryosu:** “Almancamdan emin değilim” diyen öğrenciye körlemesine A1 sertifikası/puanı atanmaz; şüpheli beceriler açıkça gösterilir. Mikrofon izni reddi genel öğrenmeyi kilitlemez.

### 5.3 Ortak `LearningEvidence` olay sözleşmesi (P1/T)

**İlk tasarım hedefi:** Mevcut `Progress`, Dexie kartları, Speaking Lab ve oyun kayıtları bozulmadan öğrenci performansının **kanıt** katmanına dönüştürülmesi. Bu katmanda kullanıcıya ait hassas ham sesleri veya özel sohbetleri varsayılan olarak merkezi sunucuya taşımayalım.

Örnek TypeScript sözleşmesi (öneri, henüz mevcut API değildir):

```ts
type EvidenceSource =
  | 'lesson' | 'module-test' | 'placement' | 'exam-practice'
  | 'srs' | 'smart-practice' | 'mistake-review'
  | 'speaking-lab' | 'game' | 'writing';

type SkillFamily =
  | 'listening' | 'reading' | 'spoken-interaction'
  | 'spoken-production' | 'writing' | 'mediation'
  | 'vocabulary-recognition' | 'vocabulary-recall'
  | 'grammar-in-context' | 'pronunciation-intelligibility';

type Assistance = 'none' | 'hint' | 'model-shown' | 'repeated-audio';
type Evaluation = 'objective' | 'self-report' | 'ai-suggested' | 'teacher-reviewed';

interface LearningEvidence {
  id: string;                       // stable unique event id
  profileId: string;                // active profile isolation
  occurredAt: number;
  source: EvidenceSource;
  activityId: string;               // versioned item/content id
  contentVersion: string;
  objectiveIds: string[];           // stable curriculum skill IDs
  skill: SkillFamily;
  cefrTarget: 'pre-A1'|'A1'|'A2'|'B1'|'B2'|'C1';
  contextTags: string[];            // doctor, hotel, application...
  firstAttempt: boolean;
  assistance: Assistance[];
  evaluation: Evaluation;
  correct?: boolean;                // objective items only
  rubric?: Record<string, number>; // bounded, calibrated dimensions
  completionStatus: 'attempted'|'finished'|'abandoned';
  transferable?: boolean;           // novel item/context
  durationMs?: number;
  validForMastery: boolean;         // rules decide; never inferred from XP
}
```

**Veri ilkeleri:** (a) ham ses/video/transkript ve eğitim özetini ayrı tut; (b) tarih ve içerik sürümünü sakla; (c) geri alınan hatalı AI düzeltmesinden oluşmuş kanıt iptal edilsin; (d) yanlış seviyelenmiş A2/B1 kelime kayıtları geriye dönük dönüştürülürken kullanıcı verisi kaybolmasın; (e) ders id'si değişince eski ilerleme çöpe gitmesin; (f) performans zamanla eskiyebilir.

### 5.4 Öğrenci beceri durumları (P1/T)

Önerilen kayıt şeması:

```ts
interface SkillMastery {
  objectiveId: string;
  profileId: string;
  status: 'unseen'|'exposed'|'practising'|'provisional'|'demonstrated'|'review-due';
  independentSuccesses: number;
  assistedSuccesses: number;
  novelContextSuccesses: number;
  delayedSuccesses: number;
  failedIndependentAttempts: number;
  lastEvidenceAt?: number;
  nextReviewAt?: number;
  evidenceIds: string[];
  measurementQuality: 'insufficient'|'low'|'medium'|'high';
}
```

**Dikkat:** “%85 mastered” gibi bir tahmin öğretim kararına yardımcı olabilir ama öğrencinin gerçek yeteneği hakkında yüksek kesinlik ima etmemeli. Kalibrasyon öncesi `provisional` daha doğru. Dışarıdan gelen AI tahminleri sınırlı güvenle işlenmeli. Aynı MC sorusunu üç kere yapmak üç bağımsız beceri kanıtı sayılmamalı.

### 5.5 İlk adaptif öğretmen kural seti (P1/T)

| Gözlem | Karar | Geri kontrol |
|---|---|---|
| Doğru ama ipucu/model yardımıyla | Basamaklı destek azalt | Yeni soruda yardımsız yanıt |
| İki bağımsız hatada aynı gramer | 90–180 sn farklı açıklama ve karşıt örnek | Yeni bağlamda aynı yapı |
| Tanıma iyi, hatırlama kötü | Çoktan seçmeli azalt, serbest geri çağırma artır | 1–3 gün sonraki hatırlama |
| Okuma iyi, dinleme kötü | Önce aynı bağlam ses + kısa bölümler + farklı konuşmacı | Yalnız sesten yeni bilgi çıkarma |
| Kelime doğru ama artikel hatalı | Artikel/çoğul + isim cümlesi görevleri | Karışık tekil/çoğul bağlam |
| Çok yavaş ama doğru | Önce güvenli tekrar, sonra kontrollü hız | Yardımsız süreli görev |
| Serbest konuşmada sık kesilme | Chunk, takip sorusu, gecikmeli dönüş | Önceki model cümle olmadan diyalog |
| Sürekli tam puan, bağımsız yeni test başarılı | Kolay etkinliği seyrekleştir; yeni hedefe geç | Gecikmeli bakım testi |
| AI emin değil | İnsan/onay veya yalnız açıklama; puana dahil etme | Gerçek gözlem talebi |
| Sınav tarihi yaklaştı | Sınav rotasını artır ama temel zayıf becerileri tamamen bırakma | Haftalık farklı görev seti |
| Mikrofon kullanılamıyor | Alternatif yazılı/sessiz çalışma | Konuşma `unassessed` kalır |

**Karar güvenliği:** Her sistem kararı gösterilebilir bir gerekçeye dayanmalı: “Bu konu son iki bağımsız denemede zor geldi.” Öğrenci öneriyi erteleyebilir; bir sınav anında zorla tekrar dayatılmaz. Alıştırma seçimi testte sorunun yanlış şıkkından çıkarım yaparak yanlış gramer teşhisi koymamalı: her soru başlangıçtan itibaren `objectiveIds` ile etiketlenmeli.

### 5.6 Pratik ve SRS birleşimi (P1/P2)

Bir kelime için farklı “öğrendim” boyutlarını tut: tanıma, anlamını üretme, artikeli, çoğulu, cümlede kullanma, konuşmada anlaşılır kullanma. Aynı kartın sürekli gösterilmesi uzun süreli üretime otomatik dönüşmez.

- SRS `again/hard/good/easy` kullanılır; isteğe bağlı bağımsız yazılı/konuşmalı kontrol eklenir.
- SmartPractice'ın `seen/wrong` istatistikleri korunur; yeni sürümde `firstTry`, `helpUsed`, `contextNovel`, `lastSeen`, `retention` ayrılır.
- Oyun hatası SRS'de “kesin öğrendim” sinyaline dönüşmez; öğrenci ertesi gün bağımsız hatırlamayla kontrol edilir.
- Düzeltme sonrası *aynı* soruya tekrarı öğretim etkinliği, *yeni* bağlamda başarı mastery kanıtı sayılır.
- Kelime ve ifade örneklerinin düzeyi doğru atanmalı. Şu an [`src/lib/lessonVocabulary.ts`](https://github.com/furesat/Newdeutsch/blob/3dba68f/src/lib/lessonVocabulary.ts) `moduleLevel()` her modüle `'A1'` dönüyor; [`src/lib/cards.ts`](https://github.com/furesat/Newdeutsch/blob/3dba68f/src/lib/cards.ts) de doğrudan `'A1'` kullanıyor. Öğrencinin seviyesine yanlış yazılan kart/kelime için geriye uyumlu taşıma tasarlanmalı.

### 5.7 Oyunların eğitim motoruna bağlanması (P1/P2)

**Var:** Çarkıfelek/Glücksrad, Galgenmännchen, Sprachdetektiv ve diğer oyun katalogları; kelime havuzu, eğlenceli efektler, seviyeler, skorlar. `games/wordBank.ts` kelimeleri yapılandırılmış sözlükten alır, olumlu tasarım kararı.

**Eksik:** Oyun puanı dışındaki öğrenme performansının ortak `SkillMastery` verisine sistematik bağlanması. Oyun türüne özel yetkinlik sınırı olmadan puan = öğrenme yanılsaması oluşabilir.

**Önerilen oyun→öğrenme sözleşmesi:**

| Oyun olayı | Kaydedilecek bilgi | Öğretim karşılığı |
|---|---|---|
| Kelime açıldı | Görüldü; yardım/deneme sayısı | Yeterlilik kanıtı yok |
| Almanca kelime anlamı seçildi | Bağımsız tanıma, ilk deneme | Tanıma sinyali |
| Artikel doğru seçildi | Kelime+artikel öz hedefi | İpuçsuzsa orta düzey kanıt |
| Kelime anlamı kendiliğinden yazıldı | Yardımsız hatırlama | Güçlü sinyal, sonra doğrula |
| Kelime yeni cümlede doğru kullanıldı | Üretim, bağlam etiketi | Daha güçlü kanıt |
| Üç gün sonra farklı oyunda yeniden kullanıldı | Gecikmeli transfer | Kalıcılık sinyali |
| Oyunda puan/reel/challenge kazanıldı | Eğlence/katılım metriği | Mastery'ye doğrudan katkı yok |

**Oyun deneyimi standardı:** İlk 15–30 saniyede yönergesiz anlaşılabilir örnek, açık hedef; bölüm başına sınırlı yeni içerik + önceki içerikten tekrar; başarısızlıkta açıklama ve sonraki turlarda yeniden karşılaşma; isimlerde artikel/çoğul, fiillerde kullanım; kontrol edilebilir ses ve hareketsiz mod; tek tuşla çıkış, ilerlemeyi koruma. Aynı görseller/sesler öğrenciyi aşırı uyarmamalı, dikkatini öğretim hedefinden uzaklaştırmamalı. Rekabetli sıralama varsa dışlayıcı sosyal baskıya dönüşmemeli.

### 5.8 Konuşma laboratuvarını kurs motoruna bağlama (P1/P2)

`labModel.ts` ve `labPlanner.ts` öğretim stratejisi bakımından projenin güçlü parçası. Ancak bunlar A1–B1 ölçüm puanlarına doğrudan geçerlilik vermemeli. Özellikle milisaniye tepkisi “Almanca akıcılığı”nın tamamı değildir; cihaz gecikmesi, ses tanıma, çevre ve engellilik etkisi olabilir.

**Entegrasyon:** Ders hedefleri ↔ laboratuvar `SkillId` köprüsü; çalışma sırasında kullanılan senaryo kimliği; öğrenci cevap örneğinden elde edilen *rubrik*; AI'nin güven sinyali ve öğrenci itirazı; transfer görevleri. `grammer-control` benzeri hatalar içerik hedefiyle eşlenmeli; uzun ses parçalarından anonimleştirilmiş, amaç odaklı özet üret; ham ses kayıtlarını varsayılan olarak kalıcı buluta gönderme.

---

## 6. Örnek öğrenci yolculukları: sistem nasıl farklı davranmalı?

### 6.1 Öğrenci A: A0, aile birleşimi, Türkiye (T)

- İlk beyan: Almanca bilmiyor, günlük 10 dakika, A1 sınavı 4 ay sonra.
- Uygulama: birkaç dakikalık temel yönerge/harf sayısı kontrolü; zorlanırsa A0 açıklamaları.
- 1. hafta: tanışma, kişisel bilgi, randevu, temel rica, 3–7 aktif iletişim kalıbı/ders; anlamlı geri bildirim.
- Ders sonu: “Kendini tanıt”; metni kopyalaması yerine yaş/şehir/meslek kendi bilgileriyle kurar.
- Gelecek gün: farklı karakterle aynı ihtiyacını belirtir; dün gördüğü ifadeleri yardımsız çağırır.
- Başarı: kendini yeni görevde tanıtır, temel sözlü soruya yanıt verir; sınav başlığı ayrı.

### 6.2 Öğrenci B: B1 okur, A2 dinler, otelde çalışıyor (T)

- Profil: İş alanı `hotel/rezeption`; telefon, misafir konuşması, acil durum, meslektaşla el değiştirme.
- Tanılama: okuma B1 düzeyi tahmini, dinleme A2, spontan konuşma A2; bunlar “kesin CEFR sertifikası” değildir.
- Günlük 20 dk: 4 dk eski kelime, 5 dk telefon sesleri, 5 dk resepsiyon sorunu çözme, 4 dk spontan diyalog, 2 dk oyun.
- Hata: Almanca telefonu anlayamıyor → yazılı metinle destek, segmentli dinleme, farklı konuşmacı; sonra metinsiz arama.
- Ölçüm: daha önce görülmemiş rezervasyon değişikliği aramasında doğru bilgi çıkarma ve uygun yanıt.
- İlerleme: yalnız B1 kitaptan sayfa atlama değil, özel dinleme boşluğunu kapatma.

### 6.3 Öğrenci C: B1 Goethe sınavı yaklaşan yetişkin (T)

- Sınava 28 gün var; `exam` etkinlikleri plan ağırlığı artar ama yapı hataları unutulmaz.
- İlk deneme: dört beceride baz çizgisi; yazma/konuşma öz puanları ayrı.
- İhtiyaç: yazılı forum gönderisi ve sözlü görüş gerekçelendirme sorunlu.
- Sistem: yazı taslağı, gerekçeleri yapılandırma, kendini düzeltme, yeni görevde transfer; gerçek süre ve sınav formatında prova.
- Haftalık: farklı test formunda karşılaştırılabilir, öğretmen kalibre puan; aynı soruyu ezberleme ölçüm sayılmaz.

### 6.4 Öğrenci D: C1 metin okuyabilen ama akıcı konuşamayan (T)

- Tek “C1 seviyesi” etiketi yerine ayrık profil.
- 30 dk: kısa karmaşık düşünce ifade etme, karşı argüman, canlı takip sorusu, bir dakikalık özet, telaffuzun anlaşılırlığı, isteğe bağlı transkript.
- Öğretmen: tekrar tekrar gramer boşluğu doldurtmak yerine spontane cevap üretimini planlar.
- Ölçüm: farklı konuda bağımsız tartışma, akıcılık ve iletişime uygunluk; algoritmik hız skorunu yardımcı sinyal sayar.

### 6.5 Öğrenci E: mikrofon kullanamayan / erişilebilirlik ihtiyacı olan (T)

- İzin reddedildiğinde hata gösteren çıkmaz değil; yazılı alternatif, ses transkriptini erişilebilir sunma, ekran okuyucu akışı.
- Aynı iletişim amacı için alternatif uygulama, fakat konuşma modülü otomatik tamamlanmaz.
- Bütün animasyonlar ve süreli oyunlar azaltılmış hareket, ses kapatma, klavye alternatifleri ve dinlenme seçeneğiyle erişilebilir.

---
## 7. Teknik ve yayın güvenilirliği — üçüncü katmanın ayrıntıları

### 7.1 Yayın zinciri ve test kapıları (D/R)

- Üretim `main` commit'i `3dba68f` için Vercel `READY`. Bu yalnızca dağıtım statüsüdür; tam fonksiyonların testten geçtiği kanıtı değildir.
- `package.json` komutları: `npm run build` (TypeScript+Vite), `npm test` (Vitest), `npm run lint` (TypeScript build), `npm run validate:vocabulary`.
- 102 test dosyası vardır. **Hiçbir `.github/workflows/` dosyası tespit edilmedi.** Başka platform CI veya Vercel Checks ayarları ayrıca doğrulanmalı; “otomatik test hiç yok” denmemeli.
- Her dal için preview oluşabildiğinden, *READY preview* = *production main* değildir. Goethe B1 20 sınav dalının statüsü ayrıca önemlidir.
- `vercel.json` istemci rotalarını `/index.html`ye yönlendirir; SPA rota fallback'i var.

**Çözüm:** Korunan ana dal + PR için zorunlu test + Vercel preview üzerinde e2e + üretime yayın öncesi gözden geçirme. Kullanıcı açıkça izin vermedikçe hiçbir dal `main`e merge edilmemeli. PR tek odaklı olmalı; pedagojik revizyon ile veri migration'ı aynı büyük PR'da karışmasın.

### 7.2 Ses oynatımı, telaffuz ve cihaz farkları (D/K)

**Olumlu:** [`src/lib/tts.ts`](https://github.com/furesat/Newdeutsch/blob/3dba68f/src/lib/tts.ts) Azure TTS'ye öncelik verip tarayıcı Web Speech'e düşer. [`src/components/ui/PronunciationPractice.tsx`](https://github.com/furesat/Newdeutsch/blob/3dba68f/src/components/ui/PronunciationPractice.tsx) Azure tabanlı analiz ve yerel kelime benzerliği fallback'i destekler. Native iOS konuşma tanıma ve izin yapılandırması vardır.

**Önemli sınır:** [`src/lib/pronunciation.ts`](https://github.com/furesat/Newdeutsch/blob/3dba68f/src/lib/pronunciation.ts) fallback 0–100 değerini hedef ve tanınan kelimelerin Levenshtein/kelime örtüşmesi ile hesaplar; fonem analizi değildir. Azure puanı ile aynı tür objektif telaffuz ölçümü olarak sunulmamalı.

**Risk ve testler:**
- Mikrofon izni reddi; ilk izin, ikinci izin, tarayıcı ayarı değişimi, başka uygulamanın mikrofonu tutması.
- iOS Safari/WebView, Android Chrome, masaüstü Safari/Chrome/Firefox, Bluetooth kulaklık/haricî mikrofon.
- Az sessizlik, gürültü, düşük ses, yanlış hedef, kesik kayıt, boş transkript ve yabancı dil modelinin yanlış tanıması.
- Azure 401/403/429/5xx, Gemini 429/5xx, yavaş bağlantı, Vercel fonksiyon timeout.
- Türkçe arayüzle Almanca ses karmaşası; yavaş hızın telaffuzu bozması; seçilmiş Avusturya/Almanya varyantının tutarlılığı.
- Cümleyi tekrar dinleyip ezberlemekten bağımsız konuşmaya transferin ayrı gösterilmesi.
- Beklenmedik ağ hatasından sonra metin/cevap kaybı olmaması; AI isteği tekrarlanabilir olmalı (çift kayıt olmadan).

**Önerilen sonuç arayüzü:** “Azure telaffuz analizi: ...”, “Konuşma tanımanın duyduğu kelimelere göre yaklaşık puan: ...”, “Puan verilemedi, ancak dersi tamamlayabilirsin” seçenekleri. Uygulama mikrofon izniyle sınav sonucu garanti etmemeli. Kaynaklar: `src/lib/azurePronunciation.ts`, `api/pronunciation.ts`.

### 7.3 AI erişimi ve kota kontrolü (P0/P1, D/K)

[`api/_lab.ts`](https://github.com/furesat/Newdeutsch/blob/3dba68f/api/_lab.ts) içinde:

- `LAB_ACCESS_CODE` tanımlı değilse `isAuthorized` **true** döndürüyor; bu, sunucu düzeyinde açık erişim modudur. **Canlı env okunmadığı için üretimin kesin açık olduğu söylenemez.**
- `takeQuota()` global bellekte `Map` kullanıyor. Dosyanın kendi yorumunda da belirtildiği gibi Vercel'in birbirinden bağımsız serverless örneklerinde paylaşılmaz. Dolayısıyla *kesin harcama kontrolü değildir*.
- `api/lab-feedback.ts` ve `api/lab-live-token.ts` bu kontrolleri kullanıyor; Gemini API çağrıları maliyet doğurabilir.
- Azure proxy'leri sunucu tarafı kimlik bilgisi kullanır; `api/tts.ts` erişim kodu yoksa eski açık davranışı kullanır.

**Risk:** Herkese açık bir uygulamada tek paylaşılan erişim kodu güvenilir kullanıcı bazlı kimlik veya kota değildir. Unconfigured ise erişim/suistimal; configured ise yeni öğrencilerde AI özellikleri kullanılamama riski oluşur. Süresiz ve kişiselleşmemiş AI bütçe koruması çok kullanıcılı ürün için yeterli değil.

**Çözüm:**
1. Kullanıcı başına (ve misafirde anonim token/IP ile dikkatli, gizliliğe saygılı) paylaşımlı, kalıcı rate limit; Vercel instance belleği değil.
2. Modül ve eylem bazlı kota (ör. ses sentezi, değerlendirme, canlı oturum); deneme kullanıcıları için açık politika.
3. Sunucu tarafı modele ve erişime dar yetki, kısa ömürlü token, maliyet günlük/aylık sert bütçe alarmı ve limit.
4. Model cevaplarının şemayla doğrulanması mevcut; buna ek olarak düşük güven, başarısız API ve yanlış AI önerisi senaryoları.
5. Kişinin sesinin üçüncü taraf hizmete gönderileceği an açık, sade bilgilendirme; sesli AI isteği kullanıcı eylemiyle tetiklenmeli.
6. Sunucu loglarında kişisel ses/transkript/hassas veriler görünmemeli. TTS `GET ?text=` yolunun dinamik kullanıcı metinleri için URL log riskini özel olarak incele.
7. Kullanıcı raporu/engelleme maliyet kaynağını kesebilmeli; yerel ders akışı AI olmadan devam etmeli.

**Kabul testi:** Bir kullanıcı kota dolduğunda başka kullanıcının hakkını tüketmeden 429/uygun açıklama almalı; farklı Vercel instance'larında sayaç tutarlı olmalı; erişim kodu veya API anahtarı istemciye/loglara sızmamalı.

### 7.4 Çevrimdışı/PWA/uygulama sürümü (P1/P2, D/K)

[`vite.config.ts`](https://github.com/furesat/Newdeutsch/blob/3dba68f/vite.config.ts) PWA `registerType:'prompt'` ve Workbox precache içeriyor; `/images` için CacheFirst, şarkı meta için StaleWhileRevalidate tanımlı. [`src/lib/chunkRecovery.ts`](https://github.com/furesat/Newdeutsch/blob/3dba68f/src/lib/chunkRecovery.ts) eski lazy chunk kaybolunca service worker/cache temizleyip tek sefer yenilemeyi hedefliyor.

**Kontrol edilmesi gerekenler:**
- İlk çevrimdışı açılış (önceden kurulu/ilk yüklenme ayrımı) ve ziyaret edilen dersin offline erişimi.
- Dinleme sesi cache yoksa çevrimdışında erişilemez; bunun kullanıcıya dürüst gösterilmesi.
- İşlenmiş cevabın uçak modundayken Dexie'ye yazılması; tekrar internete girince doğru profille senkronizasyon.
- Cihaz değiştirme, hesap birleştirme, Safari depolama temizleme, uygulama silip yeniden kurma, depolama dolması.
- Service worker güncelleme sırasında uzun sınav yazısının/konuşma kaydının kaybolmaması.
- Çoklu sekmeler ve `last-write-wins` nedeniyle eski cihaz verisinin yeni cihazı ezme ihtimali.
- B2→C1 yönlendirmesinden geri dönüş ve içeriği olmayan görevlerde düşme davranışı.

**Kabul:** Öğrenci bağlantısı kesildiğinde yazdığı metin ve çalışma geçmişi kaybolmaz; cihazlar arası eşitleme başarılı/başarısız biçimde gösterilir; çakışma politikası testlenir; çevrimdışı olmayan kaynaklar açıkça etiketlenir.

### 7.5 Veri sınırları ve Supabase erişimi (P0, D/K)

**Olumlu:** [`supabase/migrations/0002_user_profile_state.sql`](https://github.com/furesat/Newdeutsch/blob/3dba68f/supabase/migrations/0002_user_profile_state.sql) `user_id = auth.uid()` koşullu sahiplik ve `anon` erişimini reddetme politikaları içerir.

**Risk:** [`0001_device_state.sql`](https://github.com/furesat/Newdeutsch/blob/3dba68f/supabase/migrations/0001_device_state.sql) içindeki `device_state` ve `device_profile_state` tablolarında `anon, authenticated` için `using(true)` ve `with check(true)` politikaları tanımlı. Dosyanın yorumunda bu geçici ve mahrem olmayan durum açıkça kabul ediliyor. [`src/lib/sync.ts`](https://github.com/furesat/Newdeutsch/blob/3dba68f/src/lib/sync.ts) belirli koşullarda hesap tablosundan cihaz tablosuna geri düşebiliyor.

**İnceleme kararı:** Kaynak kodda **yüksek riskli bir potansiyel erişim yolu** mevcut. İlgili tabloların canlı veritabanında olup olmadığı, grant/RLS, API exposure, geçmiş veriler ve gerçekten erişilebilirlik testleri görülmeden “kesin aktif ihlal” denemez. Canlı Supabase projesi bu erişim kapsamında görünmediğinden denetim *açık*.

**Kontrol planı:**
1. Yetkili proje kimliğini bul, doğru ortam/URL üzerinden tablo-migration eşlemesi yap; başka projeye dokunma.
2. `pg_policies`, `information_schema.role_table_grants`, tabloların `relrowsecurity` ve `public` Data API exposure durumunu **read-only** sorgula.
3. Anon ve kullanıcı A/B için kapsam dışı kayıt erişimi/insert/update negatif senaryolarını *kontrollü test projesinde* çalıştır.
4. Eski cihaz tabloları gerekmiyorsa doğru migration ve kullanıcı verisi taşıma planından sonra erişimi kaldır; rastgele device ID'yi erişim yetkisi sanma.
5. Hesap tablosu eksikken anonim fallback'i herkese açık üretimde sessizce kullanma; güvenli hata ve yerel kayıt davranışını açık göster.
6. Veri taşıma sonrası kullanıcının geçmişi korunur, diğer profil kayıtları asla karışmaz.
7. SQL migration/ortam değişkenleri için gizlilik denetimi, kullanıcı verisini rapora taşımadan yapılmalı.

**Önemli:** Bu belgenin yazımı veritabanı yetkilendirmesi veya gerçek user records üzerinde hiçbir değişiklik gerçekleştirmedi.

### 7.6 Veri koruma, rıza ve kullanıcı hakları (P0/P1, D/K)

**Mevcut olumlu davranışlar:** `Impressum.tsx` vardır; `Settings.tsx` veri dışa/içe aktarmayı destekler; `LabPrivacyCard.tsx` AI özelliğini kapatma ve yerel ses kayıtlarını silme sunar; `VoiceStation.tsx` iş arkadaşlarının ses kaydı için açık rıza checkbox'ı ve yerel kayıt/silme kurgusu içerir.

**Açık denetim:** Dosya ağacında bağımsız bir gizlilik bildirimi/`Datenschutzerklärung` sayfası tespit edilmedi. Bununla birlikte haricî sitelerde hukuki metin/başka bir bildirim bulunmadığı kesin değildir. Kullanıcı hesapları, öğrenme profili, hata kayıtları, ses/transkript ve AI servisleri işlediği için bilgi verme, hukuki dayanak, saklama süresi, veri işleyici ve hak taleplerinin yolu uzmanla doğrulanmalıdır.

**Gerekli ilkeler:** GDPR Madde 5 (amaç sınırı, veri minimizasyonu, saklama), Madde 6 (hukuki dayanak), Madde 12–15 (şeffaflık/erişim), Madde 17 (silme), Madde 25 (tasarımla ve varsayılan olarak koruma), ilgili aktarımlar ve tedarikçi sözleşmeleri. Kaynak: https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32016R0679

- Açık gizlilik politikası: kim, ne için, hangi süre, hangi hizmet sağlayıcı, hangi ülkede işler? İletişim/silme yöntemi?
- Kullanıcı hesabı silinirse Supabase Auth, profil yedekleri, devre dışı eski cihaz tabloları ve yerel veri için açık sonuç.
- Yedek dışa aktarma sadece öğrenme verisini değil varsa kaydedilen gerekli AI özetlerini de kapsamalı; ham ses için özel tercih/silme.
- Profil ve performans hakkında otomatik öğretim kararları anlaşılır, itiraz/yeniden ölçüm imkânlı olmalı.
- Sadece gerekli veriler toplanmalı; eğitim analitiği/ürün telemetrisi gizliliğe uygun ve kullanıcıya açıklanmış olmalı.
- Küçüklerin kullanımı hedeflenirse ayrıca çocuklara uygun rıza ve yaş tasarımı için hukuk/ürün değerlendirmesi.
- Kullanıcının ve üçüncü kişilerin gerçek seslerini toplama/yükleme için ayrı bilgilendirme; gerçek iş arkadaşının sesinde onam kayıt ve geri çekme süreci.
- Hukuki kontrol uzman sorumluluğundadır; bu doküman hukuki uygunluk sertifikası değildir.

### 7.7 Müzik, görsel ve sınav materyali hakları (P0, D/K)

Repoda `public/songs/` altında sekiz MP3 toplam yaklaşık 44,8 MB var. Bunların eser/yapımcı/hak sahibi/çevrimiçi kullanım izinleri **koddan doğrulanmadı**. Avusturya AKM açıkça, bir müziği satın almanın internette başkalarına sunma izni vermediğini; küçük kesitlerin dahi lisans gerektirebileceğini bildiriyor: https://www.akm.at/kontakt/musiknutzende/online-nutzung/ .

**Acil kontrol:** Her şarkı için eser sahipliği, master kaydı, beste/söz, çoğaltma, kamuya sunma, uyarlama, remix, eşzamanlama, ülke ve kullanıcı başına kullanım hakkı. Hak belgesi yoksa kamuya sunumu ve oynatımı yayından kaldırma kararı yetkili ürün sahibi tarafından alınmalı; yerine özgün/lisansı belgeli ses getirilmeli. Öğrenciye telifli sözleri izinsiz yeniden yayınlama/uzun gösterimden kaçınılmalı. **Ses üreten sentez motoruyla müzik üretildiği takdirde ses/kütüphane/örnek lisansları ayrı kontrol edilmeli.**

Görseller için de varlık manifestosu: dosya, üretim/kaynak, üretici, kullanım lisansı, üçüncü kişi/yüz/onam, alt metin, çekim ortamı, marka/logolar; `docs` altındaki kaynakların yanlışlıkla dağıtılmaması. Goethe sınav benzeri görevler özgün yazılmalı; resmî logo, telifli sınav formu, soru/sesin izinsiz birebir kopyalanması engellenmeli.

### 7.8 Erişilebilirlik ve kapsayıcılık (P1/P2, D/K)

Bazı butonlarda `aria-label`, bazı kartlarda klavye desteği ve Çarkıfelek'te `prefers-reduced-motion` kontrolü var. Ancak bu tek başına WCAG 2.2 AA uygunluğu anlamına gelmez. W3C standartları: https://www.w3.org/WAI/WCAG22/quickref/ ; yeni 2.2 gereklilikleri: https://www.w3.org/WAI/standards-guidelines/wcag/new-in-22/

**Test matrisi:**
- Tam klavye erişimi: ilk dersten sonuç sayfasına, tüm oyunlarda ve çark/kart etkileşimlerinde.
- Ekran okuyucu (VoiceOver iOS/macOS, TalkBack Android, NVDA Windows): odak sırası, canlı doğru/yanlış geri bildirimi, süre ve modallar.
- Metin büyütme %200/%400, küçük ekran, yatay dar görünüm, `prefers-reduced-motion`, yüksek kontrast, renk körlüğü.
- 24x24 CSS px hedef ve uygun aralık (WCAG 2.2 2.5.8, istisnalarla); mobilde pratikte çoğu kritik kontrol için daha büyük hedef önerilir.
- Dinleme için uygun erişilebilir metin alternatifi, fakat sınav modunda ipucu/hile yaratmayacak biçimde görev ayrımı.
- Sadece renk veya sesle hata/başarı bildirmeme; ses kapatma ve müzik bağımsız kontrol.
- Zorunlu zamanlayıcılar için uygun pedagojik/yasal istisnalar; pratik modunda süreyi esnetme.
- Animasyonlu büyük çark, parlama, ses efektleri ve otomatik konuşma için kullanıcı kontrolü.
- Mikrofonsuz/gürültülü/mahremiyet hassas ortamlar için çalışma yolu.
- C1 uzun metinlerde anlamlı başlık hiyerarşisi ve içerik parçalaması; Türkçe/Almanca `lang` işaretlerinin ekran okuyucuya doğru verilmesi.

**Kabul:** axe veya benzeri otomatik tarama + manuel klavye ve ekran okuyucu testleri. Otomatik aracın temiz sonucu tek başına WCAG uygunluğu sayılmaz.

### 7.9 Performans, bağlantı ve kaynak yükü (P2, D/K)

Envanterde 399 görsel toplam 132,5 MB, sekiz MP3 toplam 44,8 MB var; bunlar **repository boyutları**, açılış ağ aktarımı değildir. `vite.config.ts` `/images` CacheFirst, lazy içerik ve code split mantığına sahip. Gerçek LCP/INP/CLS, ağ/bellek/CPU kullanımı veya mobil bundle büyüklüğü ölçülmedi.

**Ölçüm:** 3G/4G sınırlı bağlantı, 1–2 GB RAM Android, iPhone Safari, Mac/Windows; ilk ziyaret, sıcak cache, offline, uzun oyun oturumu, mikrofon kayıt+ses oynatma, C1 büyük markdown yükleme. Hedef: kullanıcıya anlamlı önce ilk ekran, sonra ağır öğeler; güncellemeler çalışma sırasında veri kaybettirmez; her yeni oyun kendi modülünü yükler. Gerçekçi performans bütçesi pilot cihaz ölçümüyle belirlensin; ölçülmemiş kesin milisaniye iddiası raporda yok.

### 7.10 Yayın kapsamı, SEO ve erişim (P2, D/K)

Daha önceki kontrolde `robots.txt`, sitemap, canonical ve bazı public sayfa meta etiketleri bulundu. Buna rağmen SPA dinamik içerik motoru arama motorlarında farklı şekilde görünebilir. Google JavaScript'i çalıştırır ama render ve crawling farklı süreçlerdir: https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics .

**Öneri:** Eğitim temelinde hata kapatılmadan kitlesel reklam/SEO genişlemesi yapma. A1 mini test/kelime oyunu gibi ücretsiz *demo* varsa gerçekten açık ve telifleri temiz olsun. Search Console URL Inspection ve doğrudan HTTP doğrulaması yapılmadan indekse alındı/alınmadı iddiası kurma. Kullanıcı kazanma ve öğrenme kalitesi deneylerini birbirinden ayrı takip et.

---
## 8. Uygulanabilir iş kayıtları: Claude için ayrıntılı backlog

> **Kural:** Her iş tek, küçük ve gözden geçirilebilir PR. İlk önce test, sonra düzeltme, sonra güncellenmiş dokümantasyon. `main` birleştirmesi **yalnız ürün sahibinin açık emriyle**. `AGENTS.md`, `.ai/CONTINUATION.md` ve mevcut test disiplinine uyulacak. Aşağıdaki `P0` başlığı hem öğrenme geçerliliğini hem kamusal yayına engel olan riskleri kapsar. Üretimde aktif güvenlik açığı *iddiası* ilgili canlı doğrulama tamamlanmadan yazılmayacak.

### P0-01 — MC seçenek karıştırma ve puan bütünlüğü

- **Kanıt:** A2 179/179, B1 225/226 ilk şık. `ExerciseItem.tsx`, `ModuleDetail.tsx`, ilgili modül içeriği.
- **Çözüm:** MC seçenek permütasyonu/indeks eşlemesi. Tutarlı session seed; geri bildirim doğru; yeniden yüklemeden sonra aynı soru state'i; doğru indeksler geliştirici içerik doğrulamasına dâhil.
- **Negatif:** Oyun puanı/kelime eşleştirme sırası, `match` ve `order` egzersizleri bozulmaz.
- **Kabul:** Her MC için N kez karıştırmada doğru cevaba her seferinde doğru değerlendirme; ilk seçenek sürekli avantajlı değil; ekran okuyucu label'ları doğru; eski test sonucu/XP silinmez; yeni mastery kanıtında önceki bozuk MC skorları geçersiz/kalitesiz işaretlenir.
- **Testler:** Saf `shuffleOptions` deterministik/seed testi; 100 tekrar property test; lesson A2/B1 exam UI testi; resume.
- **Tahmini iş sınırı:** Değerlendirici ve tek egzersiz bileşeni; içerik bankası kalitesi ayrı PR.

### P0-02 — Canlı Supabase RLS ve güvenli senkronizasyon

- **Kanıt:** `0001_device_state.sql` geniş `anon/authenticated` politika; `0002_user_profile_state.sql` sahiplik esaslı; `sync.ts` fallback.
- **Önce yalnız audit:** Doğru DeutschDa proje kimliği/ortamı, canlı policy/grant/Data API, eski tablo varlığı, Auth status, storage ve migration gerçek durumu.
- **Çözüm:** Hesaplı kullanıcıda `user_profile_state` yoksa güvenli yerel moda dön; açık eski tabloya hassas kullanıcı verisi yazma; mevcut verileri kayıpsız taşı; gerekirse güvenli eski veri import mekanizmasını sınırlı, kimlikli ve zamanlı yap; hiçbir kullanıcı birbirinin kaydını göremez.
- **Kabul:** Anon A/B/kullanıcı A/B erişim matrisi, yazma/okuma/yedek/geri dönüş ve yanlış kullanıcı negatif testleri; kullanıcı verisi migration ile kaybolmaz. Canlı mutation yalnız yetkili onayla ve test/dry-run sonrası.

### P0-03 — AI erişimi, maliyet sınırları, servis kullanılabilirliği

- **Kanıt:** `api/_lab.ts` kod yoksa açık mod; `takeQuota` bellek haritası; `api/lab-feedback.ts` ve `api/lab-live-token.ts` kota bağımlısı.
- **Çözüm:** Kalıcı, paylaşılan rate limit; kimlikli kullanıcı/misafir ayrımı; en az izinli çağrı, aylık bütçe guard; sağlayıcı kesildiğinde açıklanabilir fallback.
- **Kabul:** Çoklu instance'ta toplam limit aşılmıyor; kötüye kullanım testleri; 401/429/502 anlaşılır; AI yokken ders devam ediyor; örnek kullanıcı sesi/log ve API anahtarı sızmıyor; toplu yük altında fatura koruması.

### P0-04 — Müzik ve içerik lisans matrisi

- **Kanıt:** `public/songs/*.mp3` sekiz kayıt; kullanım hakkı dosyada teyit edilmedi.
- **Çözüm:** Eser/kayıt/ülke/süre/lisans/söz/performans/üçüncü taraf hakları listesi; riskli materyal için yayına alınmama; lisanslı özgün müzik ve kurallara uygun sınav özgünlüğü.
- **Kabul:** Kamuya sunulan her ses/görsel/metin için belgelenmiş kullanım hakkı; yoksa kaldırılmış/erişilemez. Telif nedeniyle öğrencinin zaten kaydettiği ilerleme kaybolmaz.

### P0-05 — Ders tamamlandı ≠ beceri kazanıldı

- **Kanıt:** `LessonPage.finish()` adımlar bitince tamamlıyor; `TaskBlockView` yalnız yazıyı gösteriyor, `ReadingBlockView` `<details>` altında cevabı açıyor.
- **Çözüm:** İşlendi/denendi/bağımsız performans/öğrenildi statülerini ayır; gerçek üretim yoksa mastery vermeme; geçmiş kayıtlarla geriye uyumluluk.
- **Kabul:** Görevi görüp “Devam”a basmak öğrenme olarak sayılmaz. Eski derslerde “tamamlandı” rozeti korunabilir ama bir beceride kanıt yoksa “henüz ölçülmedi” görünür.

### P1-01 — Öğrenme hedefleri (CEFR objective graph)

- **Kanıt:** Müfredatta `canDo` metinleri var ama merkezi, sürümlenmiş beceri ölçüm grafiği yok.
- **Çözüm:** `objectiveId`, `cefrTarget`, `prerequisites`, `domain`, `modality`, `rubric`, `exampleTaskIds`, `revision` tanımları; her ders/soru/oyun olayı bu hedeflere bağlansın.
- **Kabul:** Her aktif dersin en az bir iyi tanımlı beceri hedefi; her değerlendirici item en az bir hedef; hiç kullanılmayan/hedefi olmayan içerik otomatik raporlanır; CEFR dili uygunsuz vaat etmez.

### P1-02 — Gerçek öğrenci çıktı toplama

- **Kanıt:** 121 `task` bloğu, `TaskBlockView` sadece instruction metni; A2/B1 örnekleri geniş üretim yönergeleri.
- **Çözüm:** Yazma input/cevap kaydetme/geri dönüş/revizyon; konuşma kayıt/izin/hata, çevrimdışı sınırlı çalışma; AI yokken rubrikli öz değerlendirme ama mastery değil.
- **Kabul:** Yanıtı girilmeden “çalışıldı” olarak geçilebilir; fakat “bağımsız üretim kazanıldı” atanmaz. Ders akışı kaç kez açılıp kapanırsa kapansın metin korunur; profil izolasyonu; veri dışa aktarımı.

### P1-03 — Tanılama ve başlangıç düzeyi

- **Kanıt:** `JourneySetup` “emin değilim” → `currentLevel:A1`; Speaking Lab ayrı bir tanı.
- **Çözüm:** Kısa adaptif seviye kontrolü, ayrı beceri tahmini ve belirsizlik, yanlış/eksik profile düzeltme, mikrofon isteğe bağlı, alternatif sessiz görev.
- **Kabul:** Öğrenci `A0`, `A2`, `B1`, belirsiz, mikrofon yok test akışlarından doğru deneyim alır; yetersiz kanıtla resmî seviye iddiası yok; B2 seçilince doğru uyarı.

### P1-04 — Ortak performans olayları ve migration

- **Kanıt:** `Progress`, SRS, SmartPractice, Hata Defteri, Lab ve oyunların ayrı kayıtları.
- **Çözüm:** `LearningEvidence`, `SkillMastery` sözleşmeleri; standart kaynak/uygulama/yardım türü; aktif kullanıcıya özel Dexie; sürümleme; gerektiği kadar buluta özet senkron.
- **Kabul:** Aynı öğrenme hedefinde ders, oyun, tekrar verileri birleşiyor; oyun başarısı mastery vermiyor; hatalı AI değerlendirmesi geri alınabiliyor; geçmiş kullanıcı verileri korunur; eski A2/B1 kelimeleri doğru seviyeleniyor.

### P1-05 — Adaptif ders/tekrar seçimi (explainable)

- **Kanıt:** Journey yüzde planı ve Lab karma modeli ayrı, SmartPractice yalnız kelimeye özel.
- **Çözüm:** Becerinin belirsizliği, sınav tarihi, kullanıcı amacı, son çalışma ve yanlış örüntüsüyle deterministik ve açıklanabilir `nextActivity` önerisi. Öğrenci kontrol/erteleme düğmesi.
- **Kabul:** Aynı profil+veri+seed aynı karar; öneri değişince sebep görünür; 8–12 örnek eğitim senaryosunda pedagoji uzmanınca onaylı; hiçbir kullanıcının ses izni reddi halinde ders kilitlenmiyor.

### P1-06 — İlk 3 örnek dersin altın standarda yükseltilmesi

- **Kanıt:** A1 `m01-l1` 31 ifade/9 dakika; mevcut ders akışında output/transfer zayıf.
- **Çözüm:** A1 tanışma, A2 geçmiş zaman, B1 iş görüşmesi için *model dersler*. Önce bunları gerçekten öğreten mini kursa dönüştür, diğer 118 dersi otomatik tek hamlede değiştirme.
- **Kabul:** Her model derste hedef, önkoşul, örnek, bağımsız anlama, özgün üretim, geri bildirim, transfer, gecikmeli tekrar, erişilebilirlik ve test bulunur; öğretmen rubriğinde üst kalite eşiğini geçer.

### P1-07 — Goethe sınavları ve score truthfulness

- **Kanıt:** A1/A2 denemeler var; A2 yazma/konuşma kullanıcı rating'ine dayanıyor; B1 sınav dalı `main` değil.
- **Çözüm:** Ölçüm türünü açık göster; dört beceriye ayrı sonuç; sınav formatına göre zaman/ses/gerçekçi metin; Goethe logosu/sertifika ima etme; B1 ayrı dalı kod ve içerik incelemesi sonrası ayrı PR süreçlerine dahil et.
- **Kabul:** Kullanıcı hangi bölüm puanının öz değerlendirme olduğunu görür; gerçeğe yakın ama özgün sınav; tüm sınav mock'ları sertifika veya resmî puan iddiası olmadan raporlar.

### P1-08 — Veri hakları ve gizlilik politikası

- **Kanıt:** `Impressum`, AI kapatma, yerel sesleri silme, veriyi dışa aktarma mevcut; kapsamlı gizlilik bildirimi dosyası tespit edilmedi.
- **Çözüm:** Hukuk kontrolünde Datenschutzerklärung, AI/veri işleyici akışlarının şeffaflığı, silme/dışa aktarma, saklama süresi, gerçek seslerin ayrı rızası, gerektiğinde yaş politikası.
- **Kabul:** Kamuya kayıt almadan önce kullanıcı neyin nerede işlendiğini biliyor; veri silme talebinin sonucu doğrulanıyor; anonim/hesaplı kullanıcı akışları ayrışıyor.

### P2-01 — Okuma ve dinleme içeriği çeşitliliği

- **Kanıt:** A2/B1 çok sayıda kısa okuma, çoğu blokta iki açık soru. Ses önemli ölçüde TTS.
- **Çözüm:** Aşamalı uzunluk/konuşmacı/üslup/belge türü/çıkarım; öğrencinin başkasından alınmış gerçek duyuruya değil telifi temiz özgün gerçekçi senaryoya dayanması.
- **Kabul:** Modül bazlı minimum konu/iletişim türü kapsaması; uzman doğruluğu; aynı soru tekrarından farklı transfer görevi.

### P2-02 — SRS ve hata nedeni tekrarları

- **Kanıt:** `mistakes.ts` aynı soru/kısa aralıklı tekrar; `srs.ts` öz rating.
- **Çözüm:** Öğrencinin hata türünden yeni görev örnekleri; kavram ilişkileri; yardım derecesi ve gecikmeli bağımsız test.
- **Kabul:** İki kez aynı cevabı ezberlemek tek başına `demonstrated` statüsü vermez; farklı item kimlikleriyle transfer.

### P2-03 — Oyunların eğitim kanıtı paylaşımı

- **Kanıt:** Ortak `gameWords()` sözlüğü var, skorlama temelde yerel.
- **Çözüm:** Eğitim olayları, zayıf kelime seçimi, ipucu / yanlış / doğru / artikel ayrımı, mikro oyun bitişinde 1–2 bağlamsal transfer sorusu.
- **Kabul:** Bir oyun tekrar ile öğretim hedefi arasında doğrulanmış olay akışı; oyun başarısızlığı ceza/streak baskısına dönüşmez; tüm oyunlar sessiz ve klavye yolunda açılır.

### P2-04 — Erişilebilirlik ve cihaz matrisi

- **Çözüm:** WCAG2.2 AA tarama + manuel VoiceOver, TalkBack, NVDA, hareket azaltma, klavye; mikrofon/çevrimdışı/bağlantı kesintisi.
- **Kabul:** Tüm ana akışlarda bloklayıcı erişilebilirlik sorunu yok; istisnalar belgeli.

### P2-05 — Telemetri ve öğrenme ölçütleri

- **Çözüm:** Mahremiyet odaklı, kimliği ifşa etmeyen olaylar: onboarding tamamlanma, ilk ders, ilk bağımsız üretim, ipucu, çoklu gün öğrenme kanıtı, ses hata oranı, AI failure, yaşanan veri kaybı, rızalı geri bildirim.
- **Kabul:** Ürün metriği ve gerçek öğrenme metriği ayrı; veri toplama asgari, bilgilendirme açık, öğrenci verileri raporlarda anonim/özet.

### P3-01 — B2 kursu ve C1 derinleştirme

- **Önkoşul:** A1/A2/B1 öğretim çekirdeği ve değerlendirme modeli pilotta işe yarıyor.
- **Çözüm:** B2 prerequisite/can-do graph; C1 2–14. modüller etkin görev/geri bildirim; nitelik ve çeşitlilik uzman incelemesi.
- **Kabul:** Sadece dosya oluşturulması değil; gerçek üretim, ölçüm, transfer, test ve erişilebilirlik.

### P3-02 — Tam B1 sınav dallarının değerlendirilmesi

- **Kanıt:** Vercel önizlemesi `codex/goethe-b1-20-visual-exams` commit `f87309c...` READY; `main` farklı.
- **Çözüm:** Dal diff/PR/asset telifi, puanlama, test/cihaz ve dört modül incelemesi; eksikleri tespit et, gerekiyorsa ayrıştırıp tek PR ile entegrasyon öner.
- **Kabul:** Yalnız kullanıcı onayıyla merge; resmî sınavla eşdeğer denmez; özgün içerik ve geçerli skor etiketi.

---

## 9. Bağımlılık sırası ve uygulanma stratejisi

**Yanlış strateji:** Aynı anda bütün A1–C1 derslerini yeniden yazmak + bütün oyunları değiştirmek + veritabanını taşımak + yeni AI motoru kurmak. Böyle bir yaklaşım mevcut çalışan altyapıyı kırabilir; etkiyi ölçmeyi imkânsızlaştırır.

**Doğru sıralama:**

| Evre | Çıktı | Önkoşul | Çıkış kapısı |
|---|---|---|---|
| 0 — Araştırma dondurma | Bu rapor, referans commit, dosya/kanıt haritası | Yok | Ürün sahibi kapsamı görür |
| 1 — Güvenli temel | P0-01..05 | Audit ve yedek | Kaynak doğru, kritik riskler çözülmüş/testlenmiş |
| 2 — Pedagojik model | P1-01..05 tasarım/ayrı PR'lar | Kanıt sözleşmesi | Deterministik testler ve geriye uyum |
| 3 — Üç altın ders | P1-06 + A1/A2/B1 örneği | Kaydetme, geri bildirim | Öğretmen ve küçük kullanıcı grubu içeriği doğrular |
| 4 — Pilot | 20 civarı, farklı profil | Gizlilik ve stabilite | Başlangıç-son-g gecikmeli beceri ölçümü |
| 5 — Ölçekleme | Diğer modüller, oyun entegrasyonu, B2/C1 | Pilot verisi | Kalite rubrikleri ve regresyon testleri |
| 6 — Açık beta büyüme | SEO, demo oyunlar, paylaşım, izleme | Hazır ürün ve telif | Öğrenme/retention ve hata eşikleri korunur |

Bu tablo takvim taahhüdü içermez: her evre belirli kalite kanıtına bağlı. Gerekirse ek güvenlik veya öğretmen kalibrasyonu evresi ekle; hız için geçme kapısı atlama.

### 9.1 PR ve veri migration kuralları

- Tek feature, tek odak. Uygulamanın gerçek prod yayınını değiştirmek için ayrıca kullanıcı açık onayı şart.
- Her PR açıklaması: neden, mevcut kanıt, davranış değişikliği, veri/ses/erişilebilirlik etkisi, test çıktısı, rollback, ekran görüntüleri veya video, bilinen sınırlamalar.
- `main`e doğrudan commit/merge yapma. Claude başka geliştiricinin çalışma dalını silmesin/rebase etmesin/üzerine yazmasın.
- İçerik değişikliklerinde `contentVersion`; eski test sonuçlarının güvenilirliği ve kişisel notların id'leri korunur.
- Veritabanı değişiklikleri için dry-run migration, gerçek proje doğrulaması, yedek, geri dönüş; yalnız açık onayla canlı mutation.
- AI anahtarı, Supabase service key, öğrenci e-postası, gerçek konuşma kaydı veya özel transkript GitHub PR'ına yazılmaz.
- Ürün sahibi izin vermeden otomatik e-posta, sosyal paylaşım veya kullanıcıya mesaj gönderme.
- Tasarım mevcut sade Apple-glass estetiğiyle tutarlı; eğitim işlevini gizleyen aşırı görsel efekt kullanılmaz.

---
## 10. Test planı: geliştiricinin ve eğitmenin uygulayacağı doğrulamalar

### 10.1 Otomatik kod/kural testleri

**İçerik statik denetimi:**
- A1–C1 ders kimlikleri benzersiz, stable, doğru seviye; geçmiş id'lere uyum.
- Her `Lesson` en az bir iletişim amacı ve hedef beceri etiketine sahip; `TaskBlock` gerçekten kaydedilebilen çıktı yoluna bağlı.
- Her MC `correctIndex` geçerli; cevap konumu dağılımı ölçülüyor; birbirinin aynısı çeldirici, iki doğru seçenek, uygunsuz dil/boş anlam uyarısı.
- Yanıt seçenekleri permütasyonu tüm seed'lerde doğru anahtara denk; retry/reset/resume durumlarında değişmez.
- SRS'nin yanlış/doğru/gün değişimi, gün ışığından yararlanma saati/DST, saat dilimi ve cihaz saat ileri/geri senaryoları.
- A2/B1 vocab seviyeleri `getLessonVocabularyItems`, `cardFromVocabItem`, `cardsFromLesson`, saveWord, dictionary, review, import/export boyunca korunur; yanlış eski kartlar migrasyonla güvenle onarılır.
- C1 faaliyeti eksik/bozuk JSON, `minWords`, boş üretim, örnek cevabı kopyalayarak geçme, self-assessment rubrik; bunlar bağımsız mastery üretmez.
- `LearningEvidence` sürümleme/de-dupe; aynı etkinlik iki kez kaydedildiğinde çifte puan olmaz.
- Kurs A0/A1/A2/B1/B2/C1 başlangıç rotaları, `levelUnsure`, işe/sınava göre öneri, meslek içeriği hazır olmayan durumlar.
- Öğrenci A'nın verisi B'ye geçmiyor; hesap, misafir, cihaz değişimi testleri.

**API ve güvenlik:**
- Yetkisiz API isteği ve 401; AI config eksik 503; kota aşımı 429; yanlış body 400; uzun ses 413; upstream hata 502; request timeout.
- Token/şifre/secret client build, response ve loglarda bulunmamalı; serverless instance'lar arasında kota tutarlı.
- Kullanıcı A başka kullanıcının profilini okuyamaz/yazamaz; `device_state` eski tablo erişimi güvenli.
- AI geribildirimi schema doğrulaması, `confident=false`, yanlış etiketi geri alma; yanlış puan statüsü.

**Servis dayanıklılığı:**
- Cloud sync başarısızken local kayıt sürer; iki cihazda çakışmada sessiz veri kaybı yok.
- Offline çalışma, tekrar online, stale service worker, chunk error, tab yenileme ve oturum sona ermesi.
- Ekran kapatma ve kayıt sırasında ses cihazı değişimi; kayıt izni reddi ve geri alma.

### 10.2 Gerçek cihaz ve kullanıcı e2e matrisi

| Senaryo | Cihaz/ortam | Kabul |
|---|---|---|
| İlk kayıt ve onboarding | iPhone Safari, Android Chrome, masaüstü | Her kullanıcı ilk dersi uygun rotada başlatır; profil soruları kaybolmaz |
| Mikrofon izni / reddi | iOS Safari, PWA, Android, Windows | Ret çalışmayı engellemez; puanın türü açıktır |
| Azure ses yok | Mobil hücresel/yavaş ağ | Yerel TTS uygun; ses olmayan görevin sınırı açık |
| Gemini kapalı/limit dolu | Tüm web | Ders ve kaydedilen yazı durur gibi görünmez; AI içermeyen alternatif |
| 3. dersin sonunda misafir | Guest | Ne kadar açık içerik olduğu açık; ilerleme korunarak hesap açılır |
| Çalışma sırasında sayfa yenileme | Safari/Chrome | Form, lesson resume ve cevaplar kaybolmaz |
| Kullanıcı başka telefonda giriş | iPhone↔Android | Doğru sahiplik, veri senkronu, açıklanabilir çatışma |
| 1 saatlik sınav + arka plan | Mobil | Timer politikası doğru, ses ve cevap kayıtları korunur |
| 30 dakika sesli pratik | Mobil/kulaklık | Mikrofon kaynak sızıntısı yok, sesler birbirine binmez |
| Düşük internet + offline | 3G/flight mode | Offline hazır öğeler çalışır, olmayanlar açıkça anlatılır |
| Oyun klavye kontrolü | NVDA/VoiceOver, sadece klavye | Oyun hedefi anlaşılır, cevaplanabilir, çıkılabilir |
| Büyük font/dark mode | iOS Dynamic Type, zoom | Metin kesilmez; odak ve buton görünür |
| Yeniden deneme MC | Her tarayıcı | Doğru indeks hep geçerli; seçenekler karışır, soru ezberi sınırı |
| SRS 1/3/7/14. gün | Zaman ilerleme simulasyonu | Due kart zamanı doğru, profil izolasyonu |
| Gerçek AI geri bildirim | Kısıtlı pilot/rızalı veri | Rubrik kalibre; yanlış öneri reddi tutarlı |

### 10.3 Öğretmen kontrol protokolü

Almanca anadili/DaF uzmanı ve CEFR sınav deneyimi olan en az iki gözden geçirici için örnek çalışma seti önerisi:

1. A1 üç ders, A2 üç ders, B1 üç ders, C1 en az üç farklı bölüm; orta/son modül temsili içersin.
2. Her derste: hedef düzey, Almanca doğruluğu, Türkçe karşılığın anlamsal doğruluğu, Artikel/çoğul/çekim, doğallık, DACH varyantı, yönergenin anlaşılır olması, soru adaleti ve çeldirici kalitesi.
3. İki öğretmenin kör değerlendirmelerini karşılaştır; uyumsuz rubrikleri tartışıp referans örnek oluştur.
4. Düzeltmeleri sözcük/egzersiz seviyesinde id'li ve sürümlü tut; özel kullanıcı geçmişini değiştirmeden yeni içerik versiyonu sun.
5. Uydurma “Goethe resmî” veya “Avusturya hukuk bilgisi kesin” gibi hatalı iddiaları içerikten temizle.
6. C1 metinlerinde akademik/hukuk/meslek olguları için kaynak doğrulaması; öğretim örneği ile hukuki tavsiyeyi ayır.

### 10.4 Pilot deney tasarımı: gerçek öğrenmeyi gösterme

**Amaç:** Kullanıcıların “ders bitirdiğini” değil, *önceden görmedikleri* Almanca görevlerde daha iyi performans sergilediğini görmek. Pilot “DeutschDa bilimsel olarak kanıtlandı” değildir; ürün yönü için erken kanıt üretir.

**Pilot önerisi:** Yaklaşık 20 gönüllü yetişkin, A0/A1, A2, B1 ve daha üst düzeylerden temsil; gerçek öğrenme hedefleri farklı olsun. İki hafta uygulama + 7 gün gecikmeli transfer testi (mümkünse daha uzun süreli tekrar). Bu büyüklük **güçlü nedensel etkinlik iddiası için yetersizdir**; sorun keşfi ve süreç doğrulaması için uygundur. Daha sonra randomize karşılaştırma veya eşleştirilmiş kontrol gerekebilir.

**Protokol:**
1. Onam/mahremiyet ve başlangıç koşulları; deneyimler, hedefler, kullanabildiği cihazlar.
2. Bağımsız *A formu* baz çizgisi: ayrı dinleme/okuma/yazma/konuşma, görülmemiş içerik. Tüm becerileri test edemeyenlerin eksik ölçümü açıkça tutulur.
3. 14 gün uygulama: ders/egzersiz, yardım kullanımı, AI arızası, veri kaybı, uygulama kullanım süresi ve isteğe bağlı günlük kısa geri bildirim.
4. *B formu* post test: aynı beceri, farklı metin/karakter/kelime; A ile benzer zorluk. Bazı katılımcılarda A/B sırası dengelenerek form farkı azaltılır.
5. +7 gün transfer/kalıcılık: uygulamada daha önce görülmemiş görev seti. “Sadece ezberleme” etkisi ayrıştırılır.
6. Yazma/konuşma kayıtlarını rızalı ve kimliksiz biçimde iki öğretmen kör rubrikle puanlar; farklılıkları kalibre eder.
7. Sonuçlar önceden tanımlanmış analiz planıyla raporlanır; dışlanan/kaybolan katılımcılar gizlenmez.
8. Yaş, ana dil, eğitim durumu, çalışma düzeni ve seviye grupları küçük örneklemde kesin çıkarım değil, sorun keşfi için kullanılır.

**Başarı ölçütleri (ürün hedefi; kanıtlanmış eşikler değil):**

| Metri̇k | Neden? | Pilot raporu |
|---|---|---|
| Bağımsız görev başarı farkı | Gerçek dil yeterliliği | Beceri ve düzeye göre başlangıç/post, belirsizlik aralığı |
| 7 gün gecikmeli transfer | Kalıcı kullanım | Görülmemiş görevde başarı farkı |
| İki değerlendirici tutarlılığı | Ölçüm güvenilirliği | Rubrik bazında anlaşma/oran ve görüş ayrılıkları |
| İpuçsuz ilk yanıt | Soru ezberinden ayırma | Yardımlı/yardımsız başarı |
| Bağımsız üretim tamamlama | “Görev okundu” değil “yapıldı” | Üretilen yazma/konuşma görevleri |
| Öğrenme başına süre | Öğretim verimi | Performans farkı / etkili çalışma süresi (nedensel iddia değil) |
| 1. ve 7. gün geri dönüş | Kullanılabilirlik ve motivasyon | Oturum sayısı + nitel görüşme |
| Mikrofon/AI hata oranı | Erişim bariyeri | Cihaz bazında, sunucu bazında başarısızlık |
| Veri kaybı/yanlış profil olayı | Öğrenci güvenliği | Her olay ayrı ciddi vaka |
| Anlaşılabilirlik/memnuniyet | Öğretim deneyimi | Nitel örnek, ölçek ve serbest yorum |

**Yayın kapısı önerisi:** Pilotun sonunda tekrarlanan P0 güvenlik/yanıltıcı puan/veri kaybı yok; temel A1/A2 öğrenme senaryoları öğretmen onayı almış; gerçek kullanımda belirgin *olumsuz sonuç veya sistematik öğrenmeme* sinyali çözülmüş. Sadece kullanıcıların uygulamayı beğenmesi yeterli değildir.

### 10.5 Araştırma etiği ve yanlış çıkarım önleme

- Öğrencilerden açık izin ve sadece gereken öğrenme ölçümü alınır; reddeden dersleri kullanabilir.
- AI, öğretmen yerine kesin geçme notu vermemeli; geri bildirim yanlış ise itiraz edilebilir.
- Seviye tahmini ve iyileşme kesinlik oranları küçük örneklemde abartılmaz.
- Aynı testin tekrar kullanımı öğrenme kazanımı sanılmasın; paralel yeni formlar.
- Çalışma katılımı ödüllendirilse bile başarıya baskı kurulmaz; hedef kullanıcı faydası.
- Ortam/dil/yaş gruplarının farklılığı, düşük örneklem nedeniyle genellenemez.

---

## 11. Claude'a verilecek iş talimatı — kopyalanabilir ana prompt

Aşağıdaki metin **raporun içindedir**; kullanıcı ayrı konuşmaya yapıştırabilir. **Tek seferde bütün işlerin kodlanması için değil, seçilecek ilk sınırlı iş paketinin uygulanması için yazılmıştır.**

```text
Görev: furesat/Newdeutsch (DeutschDa) için bağımsız pedagojik ve teknik kalite uygulaması.

ÖNCE OKU:
- Repodaki AGENTS.md ve .ai/CONTINUATION.md dosyalarını oku.
- Mevcut ana dal commit'ini doğrula.
- DeutschDa_Tam_Egitim_ve_Urun_Denetimi_2026-10-20.md raporunu önce tamamen incele.
- Bu rapordaki D/R/Ö/K/T kanıt ayrımlarını koru; doğrulanmamış iddiayı gerçekmiş gibi sunma.

Ürün hedefi:
- Öğrenciye güzel ekran değil gerçek dil öğrenimi sunmak.
- A1/A2/B1/C1 CEFR hedefleri ile bağımsız iletişim, yardım kullanımı, doğru tekrar,
  kendi üretimi, hata-düzeltme ve gecikmeli transferi bağlamak.
- Halihazırdaki altyapıyı korumak; sıfırdan uygulama yazmamak.

ÇALIŞMA KURALLARI:
1. Main dalında hiçbir doğrudan değişiklik veya MERGE YAPMA. Yeni dal ve PR oluştur.
2. Benden açıkça yetki gelmedikçe main, veri tabanı, Vercel production, e-posta veya kullanıcı verisi üzerinde mutasyon yapma.
3. Her seferinde SADECE benim belirttiğim bir iş paketi: örn. P0-01; kapsamı genişletme.
4. Her PR öncesi etkilenecek kullanıcı geçmişi, SRS, kişisel profil ve testlerin korunması planını yaz.
5. Anlatımın TR, eğitim örneklerinin Almancası CEFR'ye uygun, gerekiyorsa doğrulanmış kaynaklı olsun.
6. Önce başarısızlık için regresyon testi; sonra en küçük kapsamlı düzeltme.
7. npm run build, npm test, npm run validate:vocabulary ve ilgili UI/e2e testlerini çalıştır.
   Çalıştıramadıysan dürüstçe nedenini belirt; geçti diye iddia etme.
8. Kod/öğrenim verilerinde kalıcı ID ve geriye uyumluluğu koru.
9. AI sonuçları, öz değerlendirme, ipuçlu yanıt, oyun puanı ve bağımsız üretim aynı mastery puanı olamaz.
10. Öğrenci izin vermese veya AI çalışmasa dahi temel ders bozulmamalı.
11. Gerektiğinde lisans/veri gizliliği belirsizliğini teknik tamamlanma engeli olarak raporla.
12. Mevcut tasarımı gereksiz bozma, mobil/masaüstü/erişilebilirlik etkisini incele.

TESLİM ŞABLONU:
- İncelenen commit, etkilenen dosyalar, sorunun kanıtı.
- Öncesi/sonrası öğrenci davranışı.
- Yapılan kod değişikliği, migration varsa ayrıntı.
- Test sonuçları (komut, başarılı/başarısız sayı, manuel eksikler).
- Veri kaybı / güvenlik / gizlilik / lisans etkisi.
- Öğrenme amacı ve etkisi; ölçülen vs henüz ölçülemeyen şeyler.
- PR linki; main'e MERGE EDİLMEDİ bilgisi.
- Sonraki bağımlı iş için kısa açıklama.

ÖNCE ÖNERİLEN PAKET: P0-01 — A2/B1 çoktan seçmeli doğru şık konumları ve ölçme güvenilirliği.
İlk görev sadece bu paket olsun. Başka eğitim modülünü topluca yeniden yazma.
```

### 11.1 Claude için sıradaki ayrı prompt örnekleri

**Prompt 2 — Yalnız veri modeli:**

```text
Rapordaki P1-01 ve P1-04 için SADECE tasarım + test destekli en küçük uygulama dalını hazırla:
LearningObjective / LearningEvidence / SkillMastery veri sözleşmeleri;
A1/A2/B1 mevcut ilerlemeyi bozmadan migration ve özellik kapalı feature flag.
AI/Oyun/Exam motorlarını bu PR'da topluca değiştirme. Örnek iki lesson/test ile
ilk veri akışını ve negatif profil izolasyon testlerini doğrula. Main'e merge etme.
```

**Prompt 3 — Yalnız altın ders:**

```text
Rapordaki P1-06 için tek A1 dersi seç: m01-l1. İçeriği silmeden
daha az aktif kelime yükü, serbest üretim, hataya duyarlı geri bildirim,
aynı iletişim amacının yeni bağlamda kontrolü ve gecikmeli tekrarı ekle.
Pedagojik açıklama, öğretmen gözden geçirme listesi, ilk deneme/ipucu
kanıtı ve mobil erişilebilirlik testleriyle ayrı PR aç. Main'e merge etme.
```

**Prompt 4 — Yalnız oyun entegrasyonu:**

```text
Rapordaki P2-03 için yalnız bir oyunu pilot seç (örn. Galgenmännchen).
Bir oyunun harf tahmini, artikel bilgisi ve serbest hatırlama başarılarını ayır.
Oyun puanını doğrudan mastery'ye çevirmeden LearningEvidence sözleşmesine
bağla; mevcut ses, tasarım ve skor kayıtları bozulmasın. Ayrı dal ve PR,
regresyon testi ve erişilebilir alternatiflerle teslim et. Main'e merge etme.
```

---
## 12. Açık kalan belirsizlikler ve gereken kanıtlar

Aşağıdaki maddeler **çözülmüş sorun veya doğrulanmış güvenlik açığı olarak sunulmamalı**. Yayın kararından önce gerçek test gerektirir:

| ID | Açık soru | Kontrol yöntemi | Risk |
|---|---|---|---|
| U-01 | DeutschDa'nın canlı Supabase proje kimliği nedir? | Yetkili proje bağlantısı ve site build config eşlemesi (sır göstermeden) | Çok yüksek |
| U-02 | Eski anonim cihaz tabloları üretimde açık mı? | Read-only SQL `pg_policies`, grants, Data API + kontrollü negatif test | Çok yüksek |
| U-03 | `LAB_ACCESS_CODE` ve AI sağlayıcı bütçeleri prod ortamında nasıl ayarlı? | Gizli değeri göstermeden var/yok/limit/status denetimi | Yüksek |
| U-04 | Gözlenen Vercel READY deploy kullanıcılarca erişilebilir mi? | Gerçek tarayıcı, anon ağ, farklı ülke/cihaz, HTTP yönlendirme | Yüksek |
| U-05 | Gerçek ders/sınav/lab akışları iOS/Android'de kesintisiz mi? | E2E ve cihaz QA | Yüksek |
| U-06 | Ana dalda 102 test dosyasının güncel tamamı geçiyor mu? | `npm ci`, `npm run build`, `npm test` çıktısı | Yüksek |
| U-07 | 20 B1 görselli sınav dalının kodu doğruluğu/uyumu nedir? | Branch/PR diff, test, içerik uzmanı ve lisans kontrolü | Yüksek |
| U-08 | Sitedeki gerçek kullanıcı/ses kaydı akışında bildirim ve rıza yeterli mi? | Hukuk/ürün/gerçek kullanıcı testi | Çok yüksek |
| U-09 | `public/songs/*.mp3` çevrimiçi yayın hakları belgeli mi? | Lisans sözleşmeleri ve AKM/austro mechana gereksinim kontrolü | Çok yüksek |
| U-10 | Google/Search Console gerçekten indexliyor mu? | URL Inspection, crawl ve HTML render testi | Orta |
| U-11 | Kullanıcı hesabı silme bütün yedekleri temizliyor mu? | Kullanıcı veri haritası, silme/erişim senaryosu | Yüksek |
| U-12 | Şarkı/oyun efektleri erişilebilirlik ve kullanıcı dikkatini nasıl etkiliyor? | Ekran okuyucu, kullanım testi, öğrenme performansı | Orta |
| U-13 | AI feedback gerçek Almanca öğretmen düzeltmeleriyle uyumlu mu? | Anonim referans örnekleri, iki uzman, belirsizlik/hata analizi | Yüksek |
| U-14 | Yeni görevlerin sonuçları kullanıcıların kalıcı öğrenmesine dönüşüyor mu? | Bağımsız pre/post ve 7+ gün gecikmeli transfer | Çok yüksek |
| U-15 | Sürüm güncelleme ve cihaz geçişi veri kaybı yaratıyor mu? | E2E ve migration simülasyonu | Çok yüksek |
| U-16 | Hangi ses sağlayıcı/model aktif? Fiyat/rate/per-user limit? | Servis konfigürasyon durumu ve sağlıklı API yanıtı | Yüksek |
| U-17 | Üretilen görseller/müzikler için telif, yüz rızası ve kaynak kanıtı var mı? | Varlık manifestosu ve hukuki inceleme | Yüksek |
| U-18 | Sınavların gerçek Goethe biçimine ve zorluk dağılımına yakınlığı ne? | Resmî kamuya açık örnekler + sertifikalı değerlendirici kontrolü | Yüksek |

**Önemli:** Kodda bir şeyin bulunmaması *başka altyapı platformunda olmadığını* kesinleştirmez. Kodda bir şeyin bulunması da özelliğin kullanıcı cihazında düzgün çalıştığını kanıtlamaz.

---

## 13. Yayın kapısı: Go / No-Go kontrol listesi

### 13.1 Kontrollü pilot için asgari koşullar

- [ ] P0-01 MC doğru cevap sorunu düzelmiş, regresyon testleri geçmiş.
- [ ] A1/A2 örnek derslerde bağımsız anlama/üretim gerçek şekilde kaydedilebiliyor.
- [ ] “Beceri kazanıldı” ile “içerik görüntülendi” ayrıldı; sahte %100 açıklaması yok.
- [ ] Öğretim görevlerinin en az pilot kapsamındaki örnekleri bir Almanca uzmanı tarafından incelendi.
- [ ] AI erişim/ücret/kota planı ve fallback çalışıyor; canlı ortam değişkenleri güvenli.
- [ ] Doğru canlı Supabase projesinin RLS/grant politikaları doğrulandı.
- [ ] Hesap, kayıt, veri silme ve AI gizlilik açıklaması kullanıcıya gösteriliyor.
- [ ] Telifli olabilecek müzik/ses/görseller için izinler var veya kamusal kullanım kapsamdan çıkarıldı.
- [ ] iOS/Android/masaüstünde ders, kayıt, senkron, sınav ve kritik erişilebilirlik akışları çalışıyor.
- [ ] Gerçek kullanıcı pilotu için başlangıç ve sonuç görevleri **farklı formlar** halinde hazır.
- [ ] Öğrencinin çalışmasını kaybettirecek bilinen P0 açık sorun yok.

### 13.2 Açık beta için ilave koşullar

- [ ] Pilot birinci ve ikinci hafta kullanımında ciddi veri kaybı/gizlilik riski bulunmadı.
- [ ] Öğretmen tarafından değerlendirilen gerçek dil görevlerinde olumlu ve açıklanabilir öğrenme sinyali veya belirlenmiş eksiklerin düzeltmesi var.
- [ ] Öğretim içeriklerinde kelime seviyesi/CEFR ve hedef eşleme testleri kapsamlı.
- [ ] Hata örüntüsüne karşı eğitim planı değişiyor; doğrulanmamış AI etiketlerine otomatik yüksek güven verilmiyor.
- [ ] B1/C1/B2 kapsamı ve deneme sınavlarının özgünlüğü açıkça doğru anlatılıyor.
- [ ] Mobil a11y testler ve zorunlu CI/test kapıları aktif.
- [ ] Kullanıcı ürünü bıraktığında/export/silmede ne olduğundan haberdar.
- [ ] Metrikler öğrenme sonucu ile yalnız katılım/gamification'ı ayrı izliyor.

### 13.3 Tam Almanca öğrenme platformu iddiası için ek koşullar

- [ ] CEFR'nin her hedeflenen seviyesi için gerçekten sunulabilir, eşlenmiş modüller var (B2 boşluğu kapatılmış).
- [ ] Uzmanların onayladığı birçok metin/konuşma türü ve bağımsız transfer görevleri.
- [ ] Dört CEFR iletişim etkinliğinde ve aracılıkta uygun seviye karşılaştırmaları.
- [ ] AI/otomatik puanların insan öğretmen değerlendirmesiyle güvenilirlik kalibrasyonu.
- [ ] Uzun süreli farklı öğrenci gruplarında kalıcılık verisi ve gerçek etkinlik.
- [ ] Ürün vaadi nicel olarak destekleniyor; “kullanınca mutlaka öğrenir” garantisi yok.

---

## 14. Nihai pedagojik mimari ve ürün kararı

### 14.1 Tasarım ilkesi

**Öğrencinin Almanca öğrenmesi, uygulamanın kendi kendisini ödüllendirmesinden daha önemli.** Ekran animasyonu, müzik, puan, rozet, ders sayısı, kullanıcı kayıt sayısı, tamamlanma grafiği birer yardımcı araçtır; hiçbirisi tek başına dil becerisi değildir.

**Öğretmen döngüsü:**

```text
Hedef ve koşullar → başlangıç beceri kanıtı → uygun iletişim görevi
       ↑                                            ↓
yeni plan/tekrar ← gecikmeli ve yeni bağlam testi ← hata türüne uygun düzeltme
```

İlk gün ürün öğrenciyi anlamaya çalışır. Ders sırasında yalnız doğru-yanlış değil, *ilk deneme, yardım, ifade etme, neden zorlanma* kaydedilir. Aynı hedefi farklı bağlamda gösterince güven artar. Öğrenci zorlanırsa başka öğretim yolu sunulur; yanlış yaptığı için cezalandırılmaz.

### 14.2 Hangi uygulama ne kadar hazır?

| Alan | Ön karar | En kritik koşul |
|---|---|---|
| A1 günlük öğrenme | Kontrollü pilot adayı | Yük/gerçek üretim/mastery ayrımı |
| A2 günlük öğrenme | Kontrollü pilot adayı | MC bias + gerçek yazma/konuşma görevleri |
| B1 günlük öğrenme | Zengin içerikli geliştirme | MC bias, B1 transfer ve sınav geçerliliği |
| B2 | Tam kurstan uzak | Temel köprü ve bütün seviye içeriği |
| C1 | İçerik var, aktif öğretim kısmen | 2–14 derinleştirme, değerlendirici kalibrasyonu |
| Oyunlar | Öğrenmeye yardımcı, ürün değeri | Kanıt katmanı ve transfer |
| Speaking Lab | İleri düzey mühendislik temeli | AI/cihaz ölçümü ve ders motoruyla bağlantı |
| Genel gerçek öğrenme kanıtı | Henüz doğrulanmadı | Bağımsız pilot, öğretmen puanlama, gecikmeli ölçüm |
| Teknik yayın | Deploy READY | Cihaz e2e + izinler + data/kota/lisans |

### 14.3 Nihai öncelik, sırf daha çok içerik değil

**Bir sonraki doğru iş** tüm C1'i yeniden üretmek veya B2'ye binlerce yeni soru eklemek değil. Önce ölçme hatasını kapat, veriyi güvene al, A1/A2/B1'den üç *altın standart* ders yap, gerçek öğrencide öğrenmeyi ölç. Bu çekirdeğin işe yaradığı görüldükten sonra aynı içerik standardını diğer modüllere uygula. Böylece var olan emek korunur ve geliştirilen sistemin neden öğretici olduğu açıklanabilir.

**Bağımsız hüküm:** Bu yazılım **tamamen yeniden yazılmamalı**. *Öğrencinin neyi nasıl öğrendiğini, hangi kanıta göre bir sonraki dersin seçileceğini ve sonuçların gerçekten kalıcı olup olmadığını ölçen ortak eğitim omurgası* eklenmeli. İlk büyüme hedefi “daha çok ziyaret” değil, “bir öğrencinin gerçek bir Almanca görevinde eskisinden daha iyi olması” olmalı.

---

## 15. Kaynaklar ve sabit kanıt bağlantıları

### 15.1 Akademik ve resmî eğitim referansları

1. **Council of Europe — CEFR Descriptors (2020 güncellemesi):** https://www.coe.int/en/web/common-european-framework-reference-languages/cefr-descriptors
2. **Council of Europe — CEFR Companion Volume ve diller:** https://www.coe.int/en/web/common-european-framework-reference-languages/cefr-companion-volume-and-its-language-versions
3. **Council of Europe — Mediation ve sosyal eylem:** https://www.coe.int/en/web/common-european-framework-reference-languages/mediation
4. **Paul Nation, *The Four Strands* (2007):** https://doi.org/10.2167/illt039.0
5. **Paul Nation, *Revisiting the Four Strands* (7 Ağustos 2026):** https://doi.org/10.58304/ijts.260715
6. **Dunlosky ve arkadaşları, *Improving Students' Learning With Effective Learning Techniques* (2013):** https://doi.org/10.1177/1529100612453266
7. **Gonçalves ve arkadaşları, *Retrieval Practice Versus Elaborative Encoding* meta-analizi (2025):** https://doi.org/10.1007/s10648-025-10076-6
8. **İkinci dil sözlü görev tekrarı meta-analizi (2025):** https://doi.org/10.1016/j.system.2025.103868
9. **İkinci dil yazılı görev tekrarı meta-analizi (2025):** https://doi.org/10.1016/j.jslw.2025.101255
10. **Pashler ve arkadaşları, öğrenme stilleri/kanıt (2008/2009):** https://doi.org/10.1111/j.1539-6053.2009.01038.x
11. **CAST UDL 3.0 (2024):** https://udlguidelines.cast.org/
12. **Goethe-Institut sınav çerçevesi:** https://www.goethe.de/en/spr/prf.html
13. **Goethe A1 özgün resmî çalışma örnekleri:** https://www.goethe.de/en/m/spr/prf/ueb/pa1.html
14. **Goethe B1 modülleri ve format açıklaması:** https://www.goethe.de/ins/mm/en/m/spr/prf/gzb1/inf.html

### 15.2 Teknik ve hukuk kaynakları

15. **W3C — WCAG 2.2 Quick Reference:** https://www.w3.org/WAI/WCAG22/quickref/
16. **W3C — WCAG 2.2 değişiklikleri:** https://www.w3.org/WAI/standards-guidelines/wcag/new-in-22/
17. **GDPR resmî metni (EU 2016/679):** https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32016R0679
18. **AKM/austro mechana, internet müzik kullanım hakları:** https://www.akm.at/kontakt/musiknutzende/online-nutzung/
19. **Google JavaScript SEO:** https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics
20. **GitHub `main` commit kanıtı:** https://github.com/furesat/Newdeutsch/commit/3dba68f215c5765ed31683abb855e96ed48e705e

### 15.3 Repodaki kritik kaynak dosyaları

| Kanıt | Kaynak |
|---|---|
| Ders tabanı A1 | [`src/content/foundations.ts`](https://github.com/furesat/Newdeutsch/blob/3dba68f/src/content/foundations.ts) ve [`src/content/modules`](https://github.com/furesat/Newdeutsch/tree/3dba68f/src/content/modules) |
| A2 içeriği | [`src/content/a2`](https://github.com/furesat/Newdeutsch/tree/3dba68f/src/content/a2) |
| B1 içeriği | [`src/content/b1`](https://github.com/furesat/Newdeutsch/tree/3dba68f/src/content/b1) |
| C1 içerik | [`public/c1/modules.md`](https://github.com/furesat/Newdeutsch/blob/3dba68f/public/c1/modules.md) |
| MC doğrulama/render | [`src/features/exercise/ExerciseItem.tsx`](https://github.com/furesat/Newdeutsch/blob/3dba68f/src/features/exercise/ExerciseItem.tsx) |
| Ders bitişi | [`src/pages/LessonPage.tsx`](https://github.com/furesat/Newdeutsch/blob/3dba68f/src/pages/LessonPage.tsx) |
| Okuma/konuşma/görev blokları | [`src/features/lesson/blocks.tsx`](https://github.com/furesat/Newdeutsch/blob/3dba68f/src/features/lesson/blocks.tsx) |
| Modül testi | [`src/pages/ModuleDetail.tsx`](https://github.com/furesat/Newdeutsch/blob/3dba68f/src/pages/ModuleDetail.tsx) |
| Seviye/yolculuk | [`src/features/journey/JourneySetup.tsx`](https://github.com/furesat/Newdeutsch/blob/3dba68f/src/features/journey/JourneySetup.tsx), [`src/lib/journey.ts`](https://github.com/furesat/Newdeutsch/blob/3dba68f/src/lib/journey.ts) |
| Kelime seviyesi hatası | [`src/lib/lessonVocabulary.ts`](https://github.com/furesat/Newdeutsch/blob/3dba68f/src/lib/lessonVocabulary.ts), [`src/lib/cards.ts`](https://github.com/furesat/Newdeutsch/blob/3dba68f/src/lib/cards.ts) |
| SRS/SmartPractice | [`src/lib/srs.ts`](https://github.com/furesat/Newdeutsch/blob/3dba68f/src/lib/srs.ts), [`src/lib/smartPractice.ts`](https://github.com/furesat/Newdeutsch/blob/3dba68f/src/lib/smartPractice.ts) |
| Hata Defteri | [`src/lib/mistakes.ts`](https://github.com/furesat/Newdeutsch/blob/3dba68f/src/lib/mistakes.ts) |
| Speaking model/planner | [`src/lib/labModel.ts`](https://github.com/furesat/Newdeutsch/blob/3dba68f/src/lib/labModel.ts), [`src/lib/labPlanner.ts`](https://github.com/furesat/Newdeutsch/blob/3dba68f/src/lib/labPlanner.ts) |
| C1 üretim | [`src/features/c1/Activities.tsx`](https://github.com/furesat/Newdeutsch/blob/3dba68f/src/features/c1/Activities.tsx), [`src/content/c1activities.ts`](https://github.com/furesat/Newdeutsch/blob/3dba68f/src/content/c1activities.ts) |
| A1/A2 deneme puanı | [`src/lib/goetheA1.ts`](https://github.com/furesat/Newdeutsch/blob/3dba68f/src/lib/goetheA1.ts), [`src/lib/goetheA2.ts`](https://github.com/furesat/Newdeutsch/blob/3dba68f/src/lib/goetheA2.ts) |
| Oyun kelime bankası | [`src/features/games/wordBank.ts`](https://github.com/furesat/Newdeutsch/blob/3dba68f/src/features/games/wordBank.ts) |
| Ses ve telaffuz | [`src/lib/tts.ts`](https://github.com/furesat/Newdeutsch/blob/3dba68f/src/lib/tts.ts), [`src/lib/pronunciation.ts`](https://github.com/furesat/Newdeutsch/blob/3dba68f/src/lib/pronunciation.ts) |
| AI erişim/kota | [`api/_lab.ts`](https://github.com/furesat/Newdeutsch/blob/3dba68f/api/_lab.ts), [`api/lab-feedback.ts`](https://github.com/furesat/Newdeutsch/blob/3dba68f/api/lab-feedback.ts) |
| PWA | [`vite.config.ts`](https://github.com/furesat/Newdeutsch/blob/3dba68f/vite.config.ts), [`src/lib/chunkRecovery.ts`](https://github.com/furesat/Newdeutsch/blob/3dba68f/src/lib/chunkRecovery.ts) |
| Kullanıcı verisi | [`src/lib/db.ts`](https://github.com/furesat/Newdeutsch/blob/3dba68f/src/lib/db.ts), [`src/lib/sync.ts`](https://github.com/furesat/Newdeutsch/blob/3dba68f/src/lib/sync.ts) |
| RLS iyi/kötü ayrımı | [`supabase/migrations/0001_device_state.sql`](https://github.com/furesat/Newdeutsch/blob/3dba68f/supabase/migrations/0001_device_state.sql), [`0002_user_profile_state.sql`](https://github.com/furesat/Newdeutsch/blob/3dba68f/supabase/migrations/0002_user_profile_state.sql) |
| Yasal görünüm/AI kontrol | [`src/pages/Impressum.tsx`](https://github.com/furesat/Newdeutsch/blob/3dba68f/src/pages/Impressum.tsx), [`src/features/speaking/LabPrivacyCard.tsx`](https://github.com/furesat/Newdeutsch/blob/3dba68f/src/features/speaking/LabPrivacyCard.tsx) |

---

## 16. Raporun kullanımı ve bir sonraki değişiklikte yeniden denetim

- Bu belge **sabit commit snapshot'ı** üzerindendir. Claude yeni commit üretirse mevcut bulgu artık geçerli olmayabilir; yeni SHA ve test kanıtı eklenmeli.
- Her PR, ilgili `P0/P1/P2/P3` iş kimliğinin durumunu `Açık / PR / Testte / Gözden geçirildi / Merge onayı bekliyor / Birleştirildi` olarak belgelemeli. Kullanıcı onayı olmadan “Birleştirildi” yapılmamalı.
- Eski veri kaynaklarının güvenilir olmadığı tespit edilen durumlarda öğrencinin geçmiş tamamlanma bilgisi silinmez; *kanıt statüsü* yeniden ölçülür.
- Bir test manuel yapılmadıysa buna “PASS” yazılmaz; `NOT RUN`, `BLOCKED` veya `NEEDS EXPERT REVIEW` yazılır.
- Öğrenme etkisini doğrulamak için öğretmen/öğrenci pilotu şart; salt kod ve akademik alıntı tek başına yeterli değildir.

**Son karar:** DeutschDa, teknik ve içerik bakımından ciddi bir ilerleme gösteriyor. Sıradaki büyüme kararını en fazla oyun, en fazla sayfa veya en fazla kelime sayısı değil; **öğrencinin yardımsız doğru Almanca kullanma becerisi ve zaman içindeki gerçek gelişimi** vermeli. Bu rapor o amaca ulaşmak için denetlenebilir bir yol haritasıdır.

*Belge sonu — 20 Ekim 2026.*

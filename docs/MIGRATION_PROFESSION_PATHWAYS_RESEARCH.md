# Newdeutsch — Türkiye → DACH Göç, Sınav, Yaşam ve Meslek Odaklı Öğrenme Sistemi

**Belge türü:** ürün araştırması + içerik mimarisi + teknik proje planı  
**Tarih:** 2026-10-06  
**Repo:** `furesat/Newdeutsch`  
**İncelenen taban:** `main` (çalışma başlangıcında güncel hat yaklaşık `701dc4e24ad854d64eaeb8e2788e409a4a052ad7`)  
**Hedef:** Türkiye'den Almanya, Avusturya ve İsviçre'ye taşınan veya taşınmayı planlayan Türkçe konuşan yetişkinler için sınav + gerçek hayat + meslek Almancasını aynı kişisel öğrenme yolunda birleştirmek.

> Not: Kullanıcı konuşmasında bir yerde “Avustralya” geçti. Konuşmanın bağlamı Almanya, Avusturya ve İsviçre olduğu için burada bunun “Avusturya” anlamında yazıldığı kabul edilmiştir. Avustralya ayrı bir İngilizce göç/meslek ürünü olarak ayrıca araştırılmalıdır.

---

# 1. Ürün tezi

Newdeutsch'un hedefi “bir Almanca kursu” veya “bir Goethe deneme uygulaması” olmamalı.

Önerilen ürün tanımı:

> **Türkiye'den Almanca konuşulan bir ülkeye gidecek kişinin sınava hazırlanmasını, ülkeye uyum sağlamasını ve kendi mesleğinde çalışabilecek Almancayı kazanmasını tek kişisel sistemde birleştiren platform.**

Kullanıcının planı dört raydan oluşmalı:

1. **Core Deutsch** — seviyeye uygun genel Almanca.
2. **Exam** — Goethe, ÖSD, ÖIF, telc, DTZ ve gerektiğinde İsviçre'de kabul edilen dil kanıtları.
3. **Life** — hedef ülkedeki gerçek günlük yaşam.
4. **Work** — kullanıcının mesleği, uzmanlığı ve çalışma ortamı.

Bunların üzerinde çalışan beşinci katman:

5. **AI Simulation** — sınav görevlisi, hasta, misafir, müşteri, yönetici, meslektaş, ev sahibi, memur gibi rollerle gerçek konuşma provası.

Ürün cümlesi:

> **Deutsch für die Prüfung. Deutsch fürs Leben. Deutsch für deinen Beruf.**

---

# 2. Araştırmanın en önemli sonucu

Almanya, Avusturya ve İsviçre için “Türkiye'den gelenlerin tam olarak en çok çalıştığı 10 meslek” şeklinde üç ülkeyi aynı yöntemle karşılaştıran güncel, tek bir resmi veri seti yok.

Resmi veriler farklı şeyleri ölçüyor:

- vatandaşlığa göre göç hareketi,
- eğitim ülkesine göre meslek tanıma başvurusu,
- tanınan mesleki yeterlilikler,
- açık meslek listeleri,
- çalışma izinleri,
- ekonomik sektör,
- göç amacı,
- oturum kategorisi.

Bu nedenle aşağıdaki “ilk 10” bir **istatistiksel gerçeklik iddiası değil**, bir **ürün önceliklendirme sıralaması**dır.

Öncelik modeli:

- Türkiye kaynaklı göç / tanıma sinyali: %25
- DACH işgücü talebi: %25
- işte Almanca iletişim yoğunluğu: %20
- dil / tanıma / resmi süreç bariyeri: %15
- Newdeutsch içinde kaliteli içerik üretilebilirliği: %15

---

# 3. İlk 10 meslek hattı

| Öncelik | Meslek hattı | Önerilen MVP skoru | Gerekçe |
|---|---|---:|---|
| 1 | Pflege / Krankenpflege / Altenpflege | 96 | Almanya tanımada Pflege en güçlü mesleklerden, Avusturya 2026 ulusal Mangelberuf, iletişim yoğunluğu çok yüksek |
| 2 | Hotel / Rezeption / Tourismus | 91 | Avusturya Salzburg/Tirol'de resmi bölgesel açık meslek sinyali, Newdeutsch'ta hazır Speaking Lab/resepsiyon altyapısı |
| 3 | IT / Software / IT Support | 90 | Avusturya 2026'da OÖ/Salzburg/Tirol/Vorarlberg veri işleme teknisyenleri açık meslek, DACH'ta nitelikli göçe uygun |
| 4 | Arzt / Medizin | 89 | Almanya tanıma başvurularında doktorluk en büyük mesleklerden, mesleki dil bariyeri çok yüksek |
| 5 | Gastronomie / Küche / Service | 87 | Avusturya turizm ve gastronomi talebi, düşük seviyede bile hızlı gerçek hayat faydası |
| 6 | Elektro / Mechatronik / Maschinenbau / Technik | 86 | Avusturya 2026 ulusal/bölgesel listelerde güçlü teknik talep |
| 7 | Bau / Handwerk | 81 | Avusturya bölgesel açık meslekleri, iş güvenliği ve talimat dili kritik |
| 8 | Produktion / Industrie | 78 | DACH üretim ekonomisinde yaygın, vardiya/kalite/arıza dili genel Almancadan farklı |
| 9 | Pädagogik / Kinderbetreuung / Sozialbereich | 76 | Avusturya açık mesleklerinde sosyal/eğitim rolleri, ebeveyn ve ekip iletişimi yoğun |
| 10 | Logistik / Lager / Transport | 74 | büyük operasyonel alan, A1-B1 seviyesinde hızlı fayda, üretimle ortak içerik havuzu |

## İlk pilot önerisi

İlk etapta **10 mesleği aynı anda üretme**.

Pilot:

1. Hotel / Rezeption
2. Pflege
3. IT / Support

Sebep:

- Hotel: mevcut kod ve gerçek senaryo altyapısı var.
- Pflege: piyasa ve iletişim ihtiyacı çok güçlü.
- IT: uzman göçü, daha az klinik/hukuki risk, Almanya/Avusturya/İsviçre arasında taşınabilir.

Doktorluk #4 olarak hemen arkasından gelir, ancak uzman review gerektirir.

---

# 4. Ülke araştırması

## 4.1 Almanya

### Türkiye kaynaklı göç hacmi

Destatis'in 2020-2025 vatandaşlık tablosuna göre Türk vatandaşlarında:

**2025**
- Almanya'ya giriş: 66.381
- Almanya'dan çıkış: 44.882
- net göç: +21.499

**2024**
- giriş: 78.854
- çıkış: 42.520
- net: +36.334

Bu rakamlar Türkiye odaklı bir Almanca/göç ürününün önemli bir gerçek kullanıcı havuzuna sahip olduğunu gösteriyor.

### Mesleki tanıma

Destatis'e göre 2024 yılında Almanya'da yaklaşık **79.100** yabancı mesleki yeterlilik olumlu tanındı. Türkiye'de edinilen yeterlilikler yaklaşık **9.200 olumlu tanıma** ile eğitim ülkeleri arasında ilk sıradaydı.

2025 “Anerkennung in Deutschland” değerlendirmesinde:

- Türkiye'de edinilmiş yeterlilikler için yaklaşık **6.600 tanıma başvurusu** ile Türkiye yine ilk eğitim ülkesi.
- tüm eğitim ülkeleri birlikte değerlendirildiğinde yaklaşık **21.500 Pflegefachperson** başvurusu,
- yaklaşık **12.900 Arzt/Ärztin** başvurusu var.

**Önemli:** 21.500 ve 12.900 sayıları yalnız Türkiye vatandaşları değildir. Üründe veya pazarlamada böyle sunulmamalı.

### Dil ve göç yolu

Almanya için tek bir “göç = A1” kuralı yanlıştır.

Güncel resmi “Make it in Germany” bilgileri örneğin:

- bazı nitelikli çalışan oturumlarına aile birleşiminde eş için girişte Almanca kanıtı aranmayabileceğini,
- yabancı meslek tanıma vizesinde tipik olarak A2 seviyesinin gündeme gelebildiğini,
- Ausbildung arama vizesinde B1 şartının bulunabildiğini

gösteriyor.

### Ürün sonucu

Almanya onboarding'i şu dört şeyi birlikte bilmeden sınav tavsiye etmemeli:

**amaç + oturum yolu + meslek + hedef tarih.**

---

## 4.2 Avusturya

### Türkiye kaynaklı göç

Statistik Austria'nın 2026 yayımlanan Migration & Integration yıllığındaki 2025 verisi:

- Türkiye vatandaşlarının Avusturya'ya gelişi: **4.571**
- Avusturya'dan ayrılışı: **4.130**
- net göç: **+441**

2024 yılında Türkiye kaynaklı geliş daha yüksekti. Yani yıllık sayı değişebilir; ürünün hukuki ve pazar verileri “canlı gerçek” kabul edilip yıllık yeniden doğrulanmalı.

### Entegrasyon

ÖIF'in güncel Integrationsvereinbarung sisteminde:

**Modul 1**
- A2 Almanca
- demokratik düzen ve temel hukuk/toplum değerleri
- ilgili bazı üçüncü ülke oturumlarında genel olarak 24 ay içinde yerine getirme yükümlülüğü
- Rot-Weiß-Rot-Karte sahiplerinde Modul 1 kanunen yerine getirilmiş sayılabilir

**Modul 2**
- B1 Almanca
- daha derin hukuk/toplum bilgisi
- Daueraufenthalt-EU için önemli ön koşul
- vatandaşlık süreçlerinde dil kanıtı açısından rol oynayabilir

### 2026 resmi Mangelberufe

Avusturya 2026 ulusal listesinde örneğin:

- diplomalı sağlık/hemşirelik,
- elektrik ve enerji teknisyenliği,
- çeşitli teknik mühendislik alanları

yer alıyor.

Bölgesel listede:

- **IT / Datenverarbeitung:** Oberösterreich, Salzburg, Tirol, Vorarlberg
- **Hotel/Gaststättenfachleute:** Salzburg, Tirol
- **Tourismus:** Tirol, Vorarlberg
- **Kellner:** Vorarlberg
- Bau, sosyal çalışma, teknik alanlar vb. farklı eyaletlerde

bulunuyor.

### Ürün sonucu

Avusturya için mutlaka ayrı bir:

**Österreich Path**

oluşturulmalı.

İçinde:

- Goethe/ÖSD sınav hazırlığı,
- ÖIF A2/B1,
- Werte- und Orientierungswissen,
- Austrian Ear,
- de-AT kelime varyantları,
- Meldezettel / ÖGK / AMS / Magistrat gibi hayat içerikleri

birlikte çalışmalı.

---

## 4.3 İsviçre

### Türkiye topluluğu

SEM 2024 yıllık göç raporunda Türkiye vatandaşları, İsviçre'deki sürekli yabancı nüfusun yaklaşık **%3'ünü** oluşturuyor.

### Üçüncü ülke farkı

Türkiye, İsviçre açısından EU/EFTA dışı “Drittstaat”tır.

SEM'e göre Türkiye gibi üçüncü ülke vatandaşlarında çalışma erişimi daha seçicidir:

- işveren çalışma izni başvurusunu yapar,
- İsviçre/EU-EFTA pazarında uygun aday bulunamadığının gösterilmesi gerekebilir,
- izinler sınırlıdır,
- odak özellikle yüksek nitelikli çalışanlardır,
- üniversite eğitimi ve mesleki deneyim önemli rol oynar.

### Dil

SEM, aile birleşimi, oturum, yerleşim ve vatandaşlık gibi süreçlerde dil kanıtının duruma göre gerekebildiğini; sözlü ve yazılı seviyelerin farklı olabildiğini ve tanınan sertifika listesinin güncellendiğini açıkça belirtiyor.

### Ürün sonucu

İsviçre path'inde:

- kullanıcıya otomatik “Goethe X al” denmemeli,
- kanton ve göç amacı ayrı tutulmalı,
- resmi sertifika kabulü güncel kaynaktan doğrulanmalı,
- iş path'i özellikle IT, ileri teknik roller, sağlık uzmanlığı, akademi ve yüksek nitelikli profillere ağırlık vermeli.

İsviçre Almancası başlangıçta üretim dili olarak öğretilmek zorunda değil.

Doğru hedef:

> **Standarddeutsch konuş, Schweizerdeutsch'u gittikçe daha iyi anla.**

---

# 5. Pazar ve rakip sonucu

Rakip uygulamalar artık yalnız soru bankası değil.

PassDeutsch, GoDeutsch, Prufio ve benzerlerinde şu özelliklerin bir kısmı veya çoğu mevcut:

- A1/A2/B1 veya daha ileri seviyeler,
- Goethe / telc / ÖSD / DTZ / TestDaF,
- çok sayıda mock test,
- AI speaking,
- AI writing,
- SRS,
- placement,
- exam-date planlama,
- bazı gerçek hayat senaryoları.

Bu nedenle Newdeutsch'un farkı:

- “AI var”
- “200 test var”
- “konuşma yaptırıyor”

olamaz.

## Savunulabilir fark

**Türkçe bilişsel hata modeli + göç amacı + ülke + meslek + sınav + gerçek hayat + kişisel plan.**

Rakip sınav uygulamasında doğal son nokta:

**sınav günü.**

Newdeutsch'ta:

**sınav → taşınma → ilk hafta → ilk iş → profesyonel gelişim.**

Bu retention açısından çok daha güçlü bir ürün döngüsü oluşturabilir.

---

# 6. Main repo incelemesi

İncelenen ana dosya ve sistemler:

- `AGENTS.md`
- `.ai/CONTINUATION.md`
- `src/pages/Onboarding.tsx`
- `src/pages/Curriculum.tsx`
- `src/pages/Exam.tsx`
- `src/content/exam.ts`
- `src/content/goetheTests.ts`
- `src/types/progress.ts`
- `src/content/speaking/functions.ts`
- `docs/SPEAKING_LAB_SPEC.md`
- güncel commit hattı

## 6.1 Var olan güçlü temel

Repo zaten şunlara sahip:

### Core A1
- modüller ve dersler
- kelime/gramer
- SRS
- Hata Defteri
- Artikel-Trainer
- Yolda Almanca
- adaptif Smart Practice
- günlük plan
- TTS
- çoklu profil

### Exam
- `/exam`
- klasik A1
- Goethe A1 simulation
- özgün mock testler
- Hören / Lesen / Schreiben / Sprechen
- sınav ve çalışma modu mantığı için güçlü temel

### Speaking
Speaking Lab içinde:

- Reflex
- Chunk Engine
- Lobby Noise
- Explain It
- Shadow & Rebuild
- Austrian Ear
- Gemini Live
- Work Replay
- Diagnostic
- adaptif session planning
- hata etiketleri
- konuşma/akıcılık metrikleri

bulunuyor.

### Meslek için hazır yapı

`src/content/speaking/functions.ts` içinde zaten profesyonel iletişim işlevleri var:

- Zeit gewinnen
- Problem erklären
- Unsicherheit ausdrücken
- Sich korrigieren
- Sich entschuldigen
- Lösung anbieten
- höflich ablehnen
- Verständnis sichern
- nachfragen
- zusammenfassen
- begründen
- eskalieren
- Small Talk
- Übergabe

Bu çok değerlidir.

**Yeni Work sistemi sıfırdan ayrı bir motor olmamalı. Speaking Lab'in genelleştirilmiş içerik katmanı olmalı.**

---

# 7. Main'deki en büyük açıklar

## 7.1 Onboarding

Bugünkü onboarding temelde:

- karşılama
- A1 / C1 seviye seçimi
- günlük 10 / 20 / 30 dk

topluyor.

Eksik:

- ülke
- göç amacı
- hedef sınav
- sınav tarihi
- taşınma tarihi
- meslek
- uzmanlık
- çalışma ortamı
- hayat aşaması
- gerçek placement

## 7.2 A2/B1 boşluğu

`CourseLevel` bugün yalnız:

`'A1' | 'C1'`

Ayrıca Curriculum de A1/C1 arasında geçiyor.

Yeni ürün açısından en önemli ticari hat:

**A1 → A2 → B1**

Bu nedenle A2/B1 sonradan eklenen yan içerik değil, veri modelinin birinci sınıf seviyeleri olmalı.

## 7.3 Meslek içeriği

Speaking Lab çok güçlü fakat resepsiyon/otel senaryosu ağırlıklı.

Doğru çözüm:

> otel senaryolarını genelleştirme. Senaryo motorunu genelleştir, meslek paketlerini veri olarak çoğalt.

## 7.4 Ülke katmanı

de-AT / de-DE TTS ve Austrian Ear var ama ülke:

- plan,
- Life,
- kurum kelimeleri,
- sınav/entegrasyon,
- meslek bağlamı

üzerinde merkezi profil değişkeni değil.

---

# 8. Yeni kullanıcı modeli

Kullanıcı yalnız “A1 öğrencisi” değildir.

Aynı A1 seviyesindeki kişiler:

- eşinin yanına Almanya'ya gidebilir,
- Salzburg'da resepsiyonda çalışacak olabilir,
- Almanya'da Pflege denklik sürecine hazırlanabilir,
- İsviçre'de IT uzmanı olarak iş teklifi almış olabilir.

Bu insanların ihtiyaçları aynı değildir.

## Önerilen ana boyutlar

### destinationCountry
- DE
- AT
- CH
- UNDECIDED

### primaryGoal
- exam-only
- family
- skilled-work
- recognition
- study
- vocational-training
- integration-residence
- daily-life

### journeyStage
- exploring
- pre-exam
- post-exam-pre-arrival
- newly-arrived
- job-search
- employed
- recognition-in-progress
- long-term-integration

### currentLevel
- A0
- A1
- A2
- B1
- B2
- C1

### professionTrack
- hotel
- nursing
- it
- medicine
- gastronomy
- technical
- construction
- production
- education
- logistics
- student
- none
- other

---

# 9. Onboarding v2

Onboarding bürokratik bir form gibi olmamalı.

## Aşama 1 — Ülke

**Nereye gidiyorsun?**

- Almanya
- Avusturya
- İsviçre
- Henüz karar vermedim

Etkiler:

- Life içeriği
- TTS/accent önerisi
- resmi sınav/entegrasyon seçenekleri
- kelime varyantları
- AI persona

## Aşama 2 — Amaç

**Neden Almanca öğreniyorsun?**

- sınav
- aile birleşimi
- iş
- meslek tanıma
- üniversite
- Ausbildung
- günlük hayat
- oturum/entegrasyon

Bir primary goal, isteğe bağlı secondary goals.

## Aşama 3 — Mevcut seviye

- sıfır
- A1
- A2
- B1
- B2
- C1
- emin değilim

“Emin değilim” → kısa placement.

## Aşama 4 — Hedef

- Goethe A1
- Goethe A2
- Goethe B1
- ÖSD
- ÖIF A2
- ÖIF B1
- telc
- DTZ
- İsviçre dil kanıtı
- sınav istemiyorum
- emin değilim

Sistem öneri yapabilir, kullanıcı onaylamalı.

## Aşama 5 — Tarih

- sınav
- taşınma
- işe başlama

Tarih yoksa “henüz belli değil”.

## Aşama 6 — Meslek

Değer gösterildikten sonra sor:

> “İş Almancanı da kişiselleştirelim mi?”

İlk 10 meslek + öğrenci + diğer.

## Aşama 7 — Uzmanlık

Örneğin Hotel:

- Rezeption
- Reservierung
- Restaurant
- Housekeeping
- Spa
- Supervisor

IT:

- Helpdesk
- Software
- Sysadmin
- Network
- Data
- Product/Project
- Security

Pflege:

- Krankenhaus
- Altenpflege
- Pflegeheim
- ambulant
- OP
- Notaufnahme

## Aşama 8 — İşte Almancayı nerede kullanacaksın?

Çoklu seçim:

- yüz yüze
- telefon
- ekip
- yönetici
- e-posta
- rapor/belge
- teknik talimat
- acil durum
- toplantı/sunum

## Son ekran

# Dein Weg

Türkiye → Avusturya → Hotelrezeption  
Şimdi: A2  
Hedef: B1  
Sınav: Goethe B1  
İşe başlangıç: 4 ay

**Bu hafta**
- 3 Core
- 2 Exam
- 2 Work
- 1 Life

Bu ekran kişiselleştirme vaadini görünür kılar.

---

# 10. Kişisel öğrenme planı

Her gün dört raydan görev karışımı.

## Core
- grammar
- high-frequency vocabulary
- listening
- reading
- writing
- speaking

## Exam
- format
- bölüm practice
- süre
- mini mock
- full mock
- writing
- speaking
- weakness drill

## Life
- housing
- authority
- bank
- health
- insurance
- transport
- phone
- shopping
- emergency
- work bureaucracy

## Work
- vocabulary
- chunks
- listening
- phone
- customer/patient/guest
- colleague
- manager
- documentation
- handover
- problem solving

## Örnek ağırlıklar

### Sınava <30 gün
- Exam %55
- Core %25
- Work %10
- Life %10

### 2-4 ay, iş için geliyor
- Core %35
- Exam %25
- Work %25
- Life %15

### Sınav geçti, taşınmaya <30 gün
- Core %20
- Exam %10
- Work %35
- Life %35

### Yeni geldi ve işe başladı
- Core %15
- Exam %5
- Work %40
- Life %40

Plan deterministik motorla oluşmalı. AI plan mantığının tek otoritesi olmamalı.

---

# 11. Meslek paketi standardı

Her profession pack aynı şemayı kullanmalı.

## Katmanlar

0. Survival / ilk gün
1. Normal day
2. İnsan iletişimi
3. Problem / complaint / error
4. Phone + documentation + handover
5. Professional nuance

## MVP kalite barı

Bir meslek “yayında” sayılmadan:

- 120-180 çekirdek kelime
- 80-120 yüksek frekans chunk
- 30 kısa situation
- 15 AI roleplay
- 10 listening varyantı
- 5 yazma/belge görevi
- 3 first-day simulation
- 3 problem/crisis simulation
- A1/A2/B1 katmanı
- Türkçe açıklama
- doğal Almanca review
- TTS QA
- güvenlik review

olmalı.

Olgun paket:

- 250-400+ kelime
- 50+ senaryo
- ülke varyantları
- mesleğe özgü readiness

---

# 12. İlk 10 profession pack kapsamı

## 12.1 Pflege

### Çekirdek
- Körper
- Schmerzen
- Temperatur
- Blutdruck
- essen/trinken
- schlafen
- Mobilität
- Hilfe
- Medikamente hakkında iletişim
- Position
- Hygiene

### B1
- semptomu netleştirme
- ağrı süresi/yeri
- işlem açıklama
- handover
- gözlem bildirme
- doktor çağırma
- aciliyet
- hasta/yakın iletişimi

### AI
- yaşlı hasta anlamıyor
- hasta belirsiz anlatıyor
- yakını sinirli
- vardiya devrinde bilgi eksik
- acil durum escalation

### Sınır
Dil eğitimi. Teşhis, doz ve tedavi önerisi yok.

---

## 12.2 Hotel / Rezeption

### Çekirdek
- Check-in/out
- Reservierung
- Stornierung
- Rechnung
- Zahlung
- Zimmerwechsel
- Frühstück
- Halbpension
- Parkplatz
- Wellness
- Beschwerde
- technische Störung
- lost & found
- local info
- phone/email
- Übergabe

### AI
- oda hazır değil
- rezervasyon bulunamıyor
- fatura itirazı
- oda değişikliği
- gürültü
- kart çalışmıyor
- telefon rezervasyonu
- manager handover

### Teknik avantaj
Mevcut Speaking Lab bu pack'in gerçek prototipi.

---

## 12.3 IT / Software / Support

### A1-A2
- Gerät
- Benutzer
- Passwort
- Anmeldung
- Bildschirm
- Verbindung
- Fehler
- Neustart
- Datei
- Software
- Update

### B1-B2
- ticket
- reproduce
- incident
- root cause
- status update
- deadline
- deployment
- access
- escalation
- user training
- standup
- code review

### AI
- teknik olmayan kullanıcıya açıkla
- outage manager özeti
- kullanıcı bilgi vermiyor
- log iste
- ticket handover

---

## 12.4 Arzt / Medizin

### Kapsam
- Anamnese
- Beschwerden
- Beginn/Dauer
- Schmerz
- Allergien
- Medikamente
- Vorerkrankungen
- Untersuchung yönergeleri
- next steps
- Überweisung
- Entlassung
- handover

### Ana fark
Kelime listesi değil, **belirsiz hasta anlatımını profesyonel sorularla netleştirme**.

### Sınır
Tıbbi karar üretimi yok. Gerçek hasta verisi gönderilmemeli.

---

## 12.5 Gastronomie

- reservation
- order
- menu
- allergy/intolerance language
- kitchen communication
- stock
- preparation
- service timing
- complaint
- payment
- hygiene
- shift

Roleplay:
- alerji sorusu
- yanlış sipariş
- mutfak gecikmesi
- kart çalışmıyor
- şef hızlı talimat veriyor

---

## 12.6 Elektro / Mechatronik / Technik

- Werkzeug
- Bauteil
- Anlage
- Strom
- Spannung
- Maschine
- Sensor
- Fehler
- Wartung
- Messung
- Sicherheit
- Freigabe
- work order
- handover

Roleplay:
- arıza anlat
- güvenlik talimatını teyit et
- ölçüm bildir
- parça iste
- downtime açıkla

---

## 12.7 Bau / Handwerk

- Baustelle
- Werkzeug
- ölçü
- malzeme
- plan
- Termin
- Sicherheit
- PSA
- Mangel
- Nacharbeit
- Übergabe

Listening özellikle güvenlik ve hızlı talimat üzerinde yoğunlaşmalı.

---

## 12.8 Produktion / Industrie

- Maschine
- Linie
- Stückzahl
- Ausschuss
- Qualität
- Störung
- Stillstand
- Schicht
- Auftrag
- Lager
- Kontrolle
- Arbeitssicherheit

Roleplay:
- makine durdu
- kalite hatası
- vardiya devri
- gecikme
- instruction confirmation

---

## 12.9 Pädagogik / Kinderbetreuung / Sozialbereich

- günlük rutin
- çocuk iletişimi
- ebeveyn
- yemek/uyku
- davranış
- randevu
- olay raporu
- ekip
- tarafsız gözlem dili

Roleplay:
- ebeveyn günün nasıl geçtiğini soruyor
- küçük kaza
- zor davranış
- ekip handover
- hassas konu

---

## 12.10 Logistik / Lager / Transport

- Ware
- Bestellung
- Lieferung
- Lagerplatz
- Barcode
- kommissionieren
- verpacken
- beschädigt
- fehlen
- laden/entladen
- Route
- Schicht
- Sicherheit

Roleplay:
- ürün eksik
- yanlış palet
- hasarlı teslimat
- adres sorunu
- handover

---

# 13. Life sistemi

Life “günlük Almanca kelimeleri” değil, **gerçek görevler** olmalı.

İlk 90 gün:

1. arrival/address
2. housing
3. registration
4. bank
5. phone/internet
6. health
7. insurance
8. transport
9. shopping/services
10. work contract/payroll vocabulary
11. official letter
12. school/Kindergarten
13. emergency
14. neighbour/social life

Her Life unit:

1. 8-15 kelime
2. 5 chunk
3. reading
4. listening
5. guided speaking
6. AI roleplay
7. form/screen
8. can-do

---

# 14. Country overlay

Aynı içeriğin üç kopyası yapılmamalı.

**common base + country overlay**

## Germany
- Bürgeramt / Meldebehörde
- Krankenkasse
- Ausländerbehörde
- Agentur für Arbeit
- Jobcenter
- DB
- Anerkennung

## Austria
- Meldezettel
- Magistrat / Bezirkshauptmannschaft
- ÖGK
- AMS
- ÖIF
- Rot-Weiß-Rot
- de-AT
- Austrian Ear

## Switzerland
- Gemeinde / Einwohnerkontrolle
- Kanton
- Krankenkasse
- Migrationsamt
- Bewilligung
- SBB
- Swiss listening awareness

---

# 15. Exam sistemi

Mevcut Goethe A1 sistemi korunmalı ve ortak motora çıkarılmalı.

## ExamProvider
- goethe
- oesd
- oeif
- telc
- dtz
- swiss-recognized
- none

## ExamLevel
- A1
- A2
- B1

## ExamMode
- learn
- practice
- simulation

## Resmi Goethe süreleri

### A1
- Hören ~20 dk
- Lesen 25 dk
- Schreiben 20 dk
- Sprechen 15 dk

### A2
- Lesen ~30 dk
- Hören ~30 dk
- Schreiben ~30 dk
- Sprechen 15 dk

### B1
- Lesen 65 dk
- Hören ~40 dk
- Schreiben 60 dk
- Sprechen ~15 dk
- dört modül ayrı veya birlikte alınabilir

## Practice

- pause
- replay
- hint
- Türkçe strateji
- answer feedback

## Simulation

- gerçekçi süre
- gerçekçi sıra
- replay sınırı
- hint yok
- anlık feedback yok
- sonuç sonunda

## Copyright

- resmi Goethe soruları kopyalanmaz
- resmi audio yeniden dağıtılmaz
- Goethe endorsement ima edilmez
- aynı beceri ve görev ailesini ölçen özgün içerik üretilir

---

# 16. Türk Hata Motoru

Bu ürünün ana farklarından biri olmalı.

Amaç:

**“Yanlış yaptın” değil, “Türkçe düşünme biçiminden dolayı neden böyle yaptın?”**

## Etiketler

- article-gender
- accusative
- dative
- preposition-case
- verb-second
- verb-final
- separable-verb
- perfect-haben-sein
- adjective-ending
- plural
- modal-order
- literal-translation-tr
- nach-hause-vs-zu-hause
- machen-overuse
- register-du-sie
- connector-missing
- pronunciation-intelligibility
- listening-number-time
- collocation

## Örnek

Yanlış:

`Ich gehe zu Hause.`

Sıradan feedback:

> Doğrusu: Ich gehe nach Hause.

Newdeutsch:

> Türkçedeki “eve” yön anlamını tek ekle veriyor. Almancada bulunma “zu Hause”, yön “nach Hause”. Şimdi “İşten eve gidiyorum” cümlesini kur.

Sonra tekrar üretim.

Hata aynı anda:

- Hata Defteri
- Smart Practice
- Speaking
- Work
- Exam

tarafından kullanılmalı.

---

# 17. AI Simulation

AI genel chatbot olmamalı.

Her session'da rol ve görev olmalı.

## Roller

- Prüfer
- Gast
- Patient
- Kollege
- Manager
- Kunde
- Vermieter
- Behörde
- Elternteil
- IT user
- Dispatcher

## Scenario metadata

- role
- goal
- hiddenComplication
- country
- profession
- level
- register
- speed
- accent
- interruption probability
- misunderstanding probability
- maxDuration
- targetSkills

## Difficulty

### 1
- yavaş
- açık
- tek istek

### 3
- doğal hız
- ek soru
- eksik bilgi

### 5
- hızlı
- interrupt
- misunderstanding
- problem
- professional explanation

## Feedback protokolü

Oturumdan sonra maksimum:

- 1 kritik hata
- 2 ikincil
- 1 doğal alternatif
- 1 tekrar görevi

Konuşma sırasında sürekli correction yapılmamalı.

---

# 18. Dashboard

Ana ekran artık yalnız kurs ilerlemesi değil, **kişinin yolunu** göstermeli.

Örnek:

## Dein Weg

🇹🇷 → 🇦🇹 Salzburg  
Hotelrezeption  
B1 hedefi  
Sınava 68 gün

### Bugün
- 8 dk Core
- 8 dk Goethe
- 6 dk Rezeption
- 4 dk Life

### Neden bunlar?
- Schreiben son iki denemede düşük
- telefon cümleleri dün zor geldi
- taşınma tarihi yaklaşıyor
- 12 SRS kartı due

Kişiselleştirme açıklanabilir olmalı.

---

# 19. Veri modeli

Journey bilgisi global Settings içine gelişigüzel doldurulmamalı. **Profile scoped** olmalı.

~~~ts
type DestinationCountry = 'DE' | 'AT' | 'CH' | 'UNDECIDED';

type MigrationGoal =
  | 'exam-only'
  | 'family'
  | 'skilled-work'
  | 'recognition'
  | 'study'
  | 'vocational-training'
  | 'integration-residence'
  | 'daily-life';

type JourneyStage =
  | 'exploring'
  | 'pre-exam'
  | 'post-exam-pre-arrival'
  | 'newly-arrived'
  | 'job-search'
  | 'employed'
  | 'recognition-in-progress'
  | 'long-term-integration';

interface JourneyProfile {
  profileId: string;
  destinationCountry: DestinationCountry;
  destinationRegion?: string;
  primaryGoal: MigrationGoal;
  secondaryGoals: MigrationGoal[];
  currentLevel: 'A0' | 'A1' | 'A2' | 'B1' | 'B2' | 'C1';
  targetLevel?: 'A1' | 'A2' | 'B1' | 'B2' | 'C1';
  examProvider?: string;
  examId?: string;
  examDate?: string;
  arrivalDate?: string;
  workStartDate?: string;
  professionTrack?: string;
  specialization?: string;
  workContexts: string[];
  journeyStage: JourneyStage;
  dailyGoalMinutes: number;
  createdAt: number;
  updatedAt: number;
}
~~~

## Gizlilik

Toplamaya gerek olmayan:

- pasaport no
- vize dosya no
- gerçek hasta verisi
- işveren sırrı
- gereksiz tam adres
- resmi belge kopyası

Newdeutsch göç dosyası tutmaz, **öğrenme bağlamı** tutar.

---

# 20. İçerik tagging

~~~ts
interface LearningContextTags {
  level: string[];
  skills: string[];
  countries: ('DE' | 'AT' | 'CH')[];
  journeyGoals: string[];
  professions: string[];
  specializations?: string[];
  scenarios: string[];
  examProviders?: string[];
  register?: ('du' | 'ihr' | 'sie' | 'neutral')[];
  lexicalDomains: string[];
  safetyClass?: 'normal' | 'medical-language' | 'legal-info';
  sourceVersion?: string;
  reviewedAt?: string;
}
~~~

Böylece içerik:

**B1 + Austria + Hotel + Phone + Complaint**

gibi seçilebilir.

---

# 21. Önerilen kod mimarisi

Mevcut yapıya minimum zarar:

- `src/types/journey.ts`
- `src/content/journey/goals.ts`
- `src/content/journey/exams.ts`
- `src/content/life/common.ts`
- `src/content/life/de.ts`
- `src/content/life/at.ts`
- `src/content/life/ch.ts`
- `src/content/professions/index.ts`
- `src/content/professions/hotel.ts`
- `src/content/professions/nursing.ts`
- `src/content/professions/it.ts`
- `src/content/professions/medicine.ts`
- `src/content/professions/gastronomy.ts`
- `src/content/professions/technical.ts`
- `src/content/professions/construction.ts`
- `src/content/professions/production.ts`
- `src/content/professions/education.ts`
- `src/content/professions/logistics.ts`
- `src/lib/journeyPlanner.ts`
- `src/lib/contentSelector.ts`
- `src/lib/readiness.ts`

Sonraki route adayları:

- `/path`
- `/life`
- `/work`
- `/work/:profession`
- `/exam/:provider/:level`

**Bunlar mevcut route değildir, mimari öneridir.**

---

# 22. Mevcut sistemlerin yeniden kullanımı

## Smart Practice
Profession ve country tags aday havuzuna eklenir.

## Hata Defteri
Exam + Life + Work aynı hata sistemine akar.

## Speaking Lab
Generic profession roleplay motoru olur.

## Work Replay
Yeni vizyonun en güçlü mevcut özelliği.

Gerçek örnek:

> “Bugün misafir Rechnungskorrektur dedi, cevap veremedim.”

Sistem:

1. durumu sınıflandırır
2. 3-4 chunk çıkarır
3. kullanıcıya doğrulatır
4. mini roleplay
5. ertesi gün tekrar

## Austrian Ear
AT path'e bağlanır.

Sonra:
- German real-world ear
- Swiss listening layer

eklenir.

---

# 23. Hukuki/resmi bilgi motoru

Göç bilgisi normal ders metni gibi kalıcı hard-code edilmemeli.

Öneri:

~~~ts
interface LegalFact {
  country: 'DE' | 'AT' | 'CH';
  topic: string;
  condition: string;
  summary: string;
  officialSourceUrl: string;
  verifiedAt: string;
  reviewAfter: string;
  disclaimer: string;
}
~~~

Uygulamada:

> Son doğrulama: 2026-10-06

gibi gösterilebilir.

Bu, “aile birleşiminde her zaman A1” gibi yanlış genellemeleri önler.

---

# 24. İçerik üretim workflow'u

Her profession:

1. resmi meslek/tanım araştırması
2. gerçek iş ilanları
3. bir vardiyadaki görev inventory
4. communication inventory
5. lexicon
6. chunk bank
7. scenarios
8. level mapping
9. domain review
10. native-language review
11. audio/TTS QA
12. pilot analytics

AI ilk taslağı hızlandırabilir.

**Nihai sağlık, hukuk, güvenlik ve profesyonel içerik yalnız AI çıktısı olarak publish edilmemeli.**

---

# 25. Readiness

## Exam Readiness

Tek mock puanı değil:

- son 3 mock
- bölüm istikrarı
- time management
- writing rubric
- speaking rubric
- error recurrence

Örnek:

**Goethe B1 Readiness 72/100**
- Hören 84
- Lesen 76
- Schreiben 58
- Sprechen 69

“En yüksek getirili çalışma: Schreiben.”

## Work Readiness

Resmi yeterlilik değildir.

Örnek Hotel:
- greeting 90
- reservation 82
- complaint 61
- phone 54
- handover 70

Kullanıcının kendi ilerlemesini ölçer.

---

# 26. Analytics

## North Star

**Weekly Successful Personalized Tasks**

Kullanıcı haftada kişisel hedefine bağlı anlamlı görevleri tamamlıyor mu?

## Onboarding
- completion
- country
- goal
- profession
- placement

## Learning
- D1/D7/D30
- weekly active
- SRS return
- error recurrence
- speaking turns
- roleplay completion

## Exam
- full mock completion
- score trend
- module readiness
- plan adherence

## Work
- profession completion
- roleplay
- latency
- repeated errors
- “işte kullandım” self-report

## Stratejik metric

> **Sınavı geçen kullanıcı 30 gün sonra hâlâ Newdeutsch kullanıyor mu?**

Bu ürünün exam-prep'ten gerçek yaşam/work platformuna dönüşüp dönüşmediğini gösterir.

---

# 27. Fazlandırılmış geliştirme planı

## Faz 0 — Research/spec
Bu belge.

## Faz 1 — Journey Foundation
Tahmini 1-2 hafta mühendislik + QA.

- JourneyProfile
- profile-scoped storage
- migration/backfill
- onboarding v2
- country
- goal
- current/target
- dates
- profession
- Dein Weg
- deterministic planner
- tests

**Bu fazda 10 mesleğin içeriği yazılmamalı.**

## Faz 2 — A1/A2/B1 omurgası + Exam Engine
Tahmini 3-6 hafta, içerik ağırlıklı.

- CourseLevel genişlet
- A2
- B1
- exam engine
- provider metadata
- readiness
- Goethe A2/B1 özgün mock
- AI writing/speaking rubric

Kabul kriteri:

**A1'den B1'e kesintisiz yol.**

## Faz 3 — Life MVP
Tahmini 2-3 hafta.

- housing
- authorities
- bank
- health
- transport
- phone
- insurance
- shopping
- emergency
- work basics

DE/AT/CH overlay.

## Faz 4 — 3 profession pilot
Tahmini 3-5 hafta içerik + QA.

- Hotel
- Pflege
- IT

## Faz 5 — Medizin
Tahmini 2-3 hafta + alan uzmanı review.

## Faz 6 — Kalan 6 profession
- Gastronomie
- Technik
- Bau
- Produktion
- Pädagogik
- Logistik

Tahmini 6-10 hafta.

## Faz 7 — Ülkeye özel sınav/entegrasyon
- ÖIF
- ÖSD
- telc
- DTZ
- Swiss certificate/fide routing

## Gerçekçi toplam

Yüksek kaliteyle:

**4-6 aylık ürün programı.**

Aynı anda her şeyi üretmek yerine dikey pilotları doğrulamak daha doğru.

---

# 28. İlk public beta önerisi

## Ülkeler
- DE
- AT
- CH

## Amaç
- exam
- work
- family
- study/Ausbildung
- daily life

## Seviye
- A1
- A2
- B1

## Exam
- Goethe A1/A2/B1

## Profession
- Hotel
- Pflege
- IT

## Life
- 10 ortak konu
- country overlay

## AI
- exam speaking
- work roleplay
- life roleplay
- Turkish error explanations

Bu beta bütün ürün tezini test eder.

---

# 29. İlk geliştirme PR sırası

## PR 1
Journey types + storage + migration.

## PR 2
Onboarding v2.

## PR 3
Dein Weg dashboard + journey planner.

## PR 4
Common content tagging + selector.

## PR 5
Life common + Austria pilot.

## PR 6
Mevcut Hotel Speaking Lab → ProfessionPack adapter.

## PR 7
Pflege pilot.

## PR 8
IT pilot.

## PR 9+
A2/B1 + Exam Engine küçük bağımsız PR'lar.

Bu sıra mevcut çalışan sistemi kırmadan ilerler.

---

# 30. Yapılmaması gerekenler

1. 30 meslek seçeneği açıp içini boş bırakma.
2. AI'ya yüzlerce meslek cümlesi yazdırıp doğrudan publish etme.
3. uygulamayı göç hukuku danışmanı gibi gösterme.
4. resmi Goethe sorularını kopyalama.
5. İsviçre'yi “Almanya + farklı aksan” gibi ele alma.
6. A1 kullanıcıya yüzlerce ileri meslek terimi yükleme.
7. “mesleki Almanca”yı yalnız vocabulary listesi sanma.
8. AI exam score'u resmi sonuç gibi gösterme.
9. hassas göç/hasta/işveren verisi toplama.
10. mevcut Smart Practice / Speaking Lab / Hata Defteri sistemlerini yeniden yazma.

---

# 31. Ana stratejik kararlar

1. **A1-A2-B1 ana ürün hattı olmalı.**
2. **Onboarding seviye değil hayat hedefi toplamalı.**
3. **Meslek ayrı kurs değil, günlük plana enjekte edilen ray olmalı.**
4. **İlk 3 dikey Hotel + Pflege + IT.**
5. **Medicine hemen sonra, uzman doğrulamasıyla.**
6. **Avusturya'da ÖIF ve Austrian Life birinci sınıf özellik.**
7. **İsviçre'de üçüncü ülke çalışma gerçeği doğru anlatılmalı.**
8. **Sınav sonrası kullanıcı Life + Work'e otomatik geçmeli.**
9. **Türk hata motoru bütün uygulamanın ortak zekâ katmanı olmalı.**
10. **Meslek seçimi senaryo motorunu beslemeli, ayrı uygulama yaratmamalı.**

---

# 32. Kaynak güncelleme politikası

## 3 ayda bir
- dil/oturum şartları
- kabul edilen sertifikalar
- sınav formatları
- resmi kurum süreçleri

## yılda bir
- Türkiye → hedef ülke göç hacmi
- Mangelberufe
- Anerkennung istatistikleri
- profession priority score

## format değişikliğinde
- sınav süreleri
- bölüm yapıları
- scoring
- replay kuralları

---

# 33. Resmi araştırma kaynakları

## Almanya

**Destatis — Wanderungen nach Staatsangehörigkeit 2020-2025**  
https://www.destatis.de/DE/Themen/Gesellschaft-Umwelt/Bevoelkerung/Wanderungen/Tabellen/wanderungen-nach-staatsangehoerigkeiten-jahr-03.html

**Destatis — Anerkennung ausländischer Berufsabschlüsse 2024**  
https://www.destatis.de/DE/Presse/Pressemitteilungen/2025/08/PD25_321_212.html

**Anerkennung in Deutschland — Anerkennungsstatistik 2025**  
https://www.anerkennung-in-deutschland.de/html/de/pro/news-auswertung-anerkennungsstatistik-2025.php

**Make it in Germany — Deutschkenntnisse**  
https://www.make-it-in-germany.com/de/leben-in-deutschland/deutsch-lernen/deutschkenntnisse

**Make it in Germany — Ehegattennachzug**  
https://www.make-it-in-germany.com/de/visum-aufenthalt/familiennachzug/ehegattennachzug-zu-nicht-eu-buerger

**Make it in Germany — Anerkennung ausländischer Qualifikationen**  
https://www.make-it-in-germany.com/en/visa-residence/types/recognition

**Make it in Germany — Berufsausbildung**  
https://www.make-it-in-germany.com/de/visum-aufenthalt/arten/berufsausbildung

## Avusturya

**Statistik Austria — Migration & Integration 2026, Datenjahr 2025**  
https://www.statistik.at/fileadmin/publications/Migration_Integration-2026.pdf

**Migration.gv.at — Bundesweite Mangelberufe 2026**  
https://www.migration.gv.at/de/formen-der-zuwanderung/dauerhafte-zuwanderung/bundesweite-mangelberufe/

**Migration.gv.at — Regionale Mangelberufe 2026**  
https://www.migration.gv.at/de/formen-der-zuwanderung/dauerhafte-zuwanderung/regionale-mangelberufe/

**ÖIF — Integrationsvereinbarung**  
https://www.integrationsfonds.at/angebote/integrationsmassnahmen/integrationsvereinbarung/

## İsviçre

**SEM — Arbeit für Drittstaatsangehörige**  
https://www.sem.admin.ch/sem/de/home/overview-arbeit.html

**SEM — Grundlagen Arbeitsmarktzulassung**  
https://www.sem.admin.ch/sem/de/home/themen/arbeit/nicht-eu_efta-angehoerige/grundlagen_zur_arbeitsmarktzulassung.html

**SEM — Sprachanforderungen**  
https://www.sem.admin.ch/sem/de/home/integration-einbuergerung/mein-beitrag/zugewandert/sprache.html

**SEM — Jahresstatistik Zuwanderung 2024**  
https://www.sem.admin.ch/dam/sem/de/data/publiservice/statistik/auslaenderstatistik/monitor/2024/statistik-zuwanderung-2024-jahr.pdf

## Goethe

**Goethe-Zertifikat A1**  
https://www.goethe.de/ins/de/de/prf/prf/gzsd1.html

**Goethe-Zertifikat A2**  
https://www.goethe.de/ins/de/de/prf/prf/gzsd2.html

**Goethe-Zertifikat B1**  
https://www.goethe.de/ins/tr/de/spr/prf/gzb1.cfm

---

# 34. Sonuç

Newdeutsch'un en güçlü versiyonu:

**“Türkler için Almanca öğrenme uygulaması” değil.**

Daha doğru tanım:

> **Türkiye'den Almanca konuşulan bir ülkeye giden kişinin sınav öncesinden ilk iş gününe ve kalıcı yaşama kadar dil yolculuğunu yöneten kişisel sistem.**

Bugünkü repo bu vizyon için beklenenden daha hazır.

Eksik ana parçalar:

- Journey Profile
- A2/B1
- profession packs
- Life packs
- country overlays
- ortak Exam Engine
- Türk hata motorunun tüm modüllere yayılması

Mevcut güçlü parçalar:

- A1
- Goethe A1
- Smart Practice
- Hata Defteri
- Speaking Lab
- Work Replay
- Austrian Ear
- AI/TTS altyapısı

Bu nedenle doğru strateji sıfırdan rebuild değil:

> **mevcut motorları hedef ülke + amaç + meslek + hayat aşaması etrafında yeniden orkestre etmek.**

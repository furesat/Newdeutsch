# Yaşayan Viyana + tek beyin + Sprachmelodie — faz planı

Sahibin üç fikri (2026-11-02). Sıra bilerek **2 → 1 → 3**: tek beyin, şehrin motoru; o olmadan şehir yalnız güzel bir menü olur.

## 2. Tek beyin — birleşik öğrenci modeli

Bugün öğrenme verisi ayrı kv kayıtlarında: SRS kartları, `practice:`, `articles:`, `mistakes:`, `evidence:`, `lab:`, `journey:`.
Kayıtlar yerinde kalır (göç yok, yedek/bulut biçimi değişmez); beyin onları okuyup tek bir bilgi haritası kurar.

1. **Tamam** — `src/lib/brain/`: `buildBrain` (saf, salt okuma) her kelime (`w:<artikelsiz küçük harf>`), ders (`l:<lessonId>`)
   ve Sprechen becerisi (`s:<skill>`) için güç / güven / unutulma riski / hata / son görülme / kaynaklar; `loadBrain` aktif profilin
   kayıtlarını okur. `planSession` "N dakikam var" planı: bekleyen hatalar → unutulmak üzere kelimeler → en zayıf ders → en zayıf
   konuşma becerisi (süresi saklı) → yeni ders; kalan süre kelime tekrarına. Deterministik; her blok mevcut bir sayfaya gider.
2. **Tamam** — ana sayfa (klasik + Cam) "Bugün kaç dakikan var?" kartı (`src/features/home/SessionPlanCard.tsx`): 5/12/20/30 dk,
   varsayılan Dein Weg günlük hedefine en yakın süre; plan blokları gerekçeli bağlantılar (`plan.*` TR/DE/EN); açılan blok bugün
   "Yapıldı" (yalnız bu sekme, sessionStorage). Artan süre önce kelime tekrarına (her 3 dk için 8 riskli kelime daha varsa), sonra konuşmaya.
3. **Tamam** — yazma tarafı: öğrenme kaydı yazan her yol (`db.ts` içindeki SRS kartı, akıllı pratik, Artikel-Trainer, Hata Defteri,
   öğrenme kanıtı = dersler + oyunlar + sınav provası, Sprechen denemesi / beceri modeli) kaydı yerinde güncelledikten sonra
   `src/lib/brain/events.ts` `reportLearning` ile tek olay bildirir (bellek içi, cihazdan çıkmaz); ana sayfa planı kısa aralıklı
   olayları tek yeniden kuruluma indirir. Kelime düğümleri ders içeriğindeki kimliklere bağlı (`refs`, `v:<moduleId>:<slug>`,
   `wordForRef`); oyun cevapları (Wortschatz kimlikle, Galgenmännchen/Glücksrad kelimeyle) kelime düğümüne `game` sinyali olarak
   girer, ders kayıtlarından hafif sayılır. Sınav provası hataları dersle eşleşmedikçe yalnız Hata Defteri'nde kalır.
4. **Tamam** — bağlam: Dein Weg'de "Yaklaşan randevular" (`src/features/journey/Appointments.tsx`; doktor, resmî daire, iş görüşmesi,
   ev görme, banka, yolculuk; yalnız tür + tarih, en çok 5, `journey:<profileId>` içinde `appointments` — cihaz + yerel yedek; hesap bulut kaydından çıkarılır, buluttan gelen kayıt cihazdakileri korur;
   not/kişi/hasta/işveren bilgisi tutulmaz). `src/lib/brain/scenes.ts` `pickScene`: 7 gün içindeki en yakın randevu → etkin kursta
   eşleşen ders (bitmiş olsa da prova); randevu yoksa iş bağlamı (telefon / e-posta / toplantı) → henüz bitmemiş ders. Plan bu
   "sahne" bloğunu hatalardan hemen sonra koyar (4 dk, konuşma süresi saklı kalır, aynı ders iki kez gelmez). Ders eşleşmeleri elle
   seçildi; her kursta her tür için tam bir ders (guard testi).

## 1. Yaşayan Viyana — ders = yer

Prototip: Wortschatz oyunundaki "Wien bei Nacht" haritası (modül → Bezirk, kelime → pencere).

1. **Tamam** — Müfredat'ta "Liste / Mahalle" (`src/features/district/District.tsx`, tembel yüklenir; seçim cihazda
   `deutschweg:curriculum-view`, varsayılan liste). Statik 2.5D SVG gece sokağı, bağımlılık yok: her A1/A2/B1 (ve İngilizce A1)
   modülü bir bina (`src/lib/brain/district.ts` `buildingKind`, Almanca tabela: Sprachschule, Kaffeehaus, Magistrat, Bäckerei, Beisl,
   Supermarkt, Zinshaus, Bahnhof, Ordination, Trafik …; marka adı yok). 12 pencere `moduleLight` gücüyle yanar (tamamlanan dersler +
   beyindeki kelime/ders gücü; yalnız okumak en çok %60, biten modül en az %85 + kırmızı-beyaz-kırmızı bayrak); kilitli bina soluk.
   Her bina türü kendi mimarisiyle çizilir (`src/features/district/buildings.tsx`: cephe çizimi affine matrisle izometrik yüze yapıştırılır; beşik/kırma/mansard çatı, saat kulesi, bakır kubbe, baca dumanı, tente, vitrin, sütunlar, Kino ışıklı tabelası, kırmızı haç, Trafik tabelası, park çeşmesi); çatının üstünde o yerin Viyana simgesi süzülen 3D madalyon olarak (`emblems.tsx`: Melange fincanı, Viyana arması, Wiener Schnitzel, Brezel, Trafik gazetesi, stetoskop …; marka logosu ve Kızılhaç amblemi yok, azaltılmış harekette durur); her bina modül sayfasına bağlantı (etiket: tabela, başlık, ders sayısı, ışık yüzdesi; klavye odak halkası). Liste görünümü aynen kalır.
2. **Tamam** — gün saati / mevsim (`src/lib/brain/sky.ts`, Viyana saati Europe/Vienna; aylık yaklaşık gün doğumu/batımı):
   gece yıldız + ay, şafak/akşam alçak güneş, gündüz güneş + bulut ve açık zemin; mevsime göre sokak ağaçları (kış çıplak + kar
   yağışı, ilkbahar çiçek, yaz yeşil, sonbahar turuncu); Advent (1–24 Aralık) ışık zincirleri, Silvester akşamı ve 1 Ocak havai
   fişek; başlıkta "Viyana'da şimdi: …" (TR/DE/EN). `src/features/district/SkyScene.tsx`. Canlı hava servisi yok (anahtar/ücret: ayrı karar).
3. **Tamam (ilk adım)** — sahne içi ders: Mahalle görünümü seçiliyse modül sayfasının başında ve dersin ilk adımında o binanın
   sahnesi (`src/features/district/LessonScene.tsx` + `SceneSlot.tsx`, tembel yüklenir): bina rozetiyle, şu anki Viyana gökyüzü,
   mevsim ağaçları, "Ordination · Viyana · gece · kış" başlığı. Liste görünümünde değişiklik yok; ders içeriği aynen kalır.
   **Tamam (ikinci adım)** — diyalog binanın içinde: Mahalle görünümünde her diyalog bloğu, modülün binasının iç mekânında
   oynar (`src/features/district/DialogueInterior.tsx` + `InteriorSlot.tsx`, tembel): bina türüne göre iç mekân (Kaffeehaus
   tezgâhı ve Thonet sandalyeleri, Ordination Anmeldung'u, Amt Schalter'ları, Bahnhof peronu, Trafik rafı, sınıf tahtası, park …),
   pencerede şu anki Viyana gökyüzü; konuşanlar sahnede (cinsiyet konuşan adından/satırlardan, rol aksesuarı: Kellner önlüğü,
   Ärztin beyaz önlüğü, Schaffner şapkası), dokunulan/odaklanan satırın konuşanı konuşma balonuyla öne çıkar. Süs; metin, ses ve
   telaffuz alıştırması aynen altta. Sonraki adım: diğer bloklar (okuma, konuşma) için de sahne.
4. NPC'ler: mevcut Gespräch Live (Gemini Live) + Avusturya Azure sesleri; sistem talimatına beyinden seviye + son hatalar girer;
   otel lobisinde du/ihr kuralı. Maliyet/kota: mevcut `LAB_DAILY_LIVE_SESSIONS` sınırı geçerli.
5. (İsteğe bağlı) react-three-fiber ile 3D — yalnız 2.5D sürüm telefonlarda akıcıysa ve paket boyutu kabul edilirse.

## 3. Sprachmelodie — ses görselleştirme

`api/pronunciation.ts` zaten fonem düzeyinde puan (`Granularity: 'Phoneme'`) döndürüyor.

1. Fonem fonem renklendirilmiş cümle (mevcut puanlardan), zayıf fonemlere dokununca örnek.
2. Ton eğrisi: kayıt ve model sesin (TTS) perde eğrisi cihazda hesaplanır (Web Audio, otokorelasyon) ve üst üste çizilir; ses
   sunucuya ancak mevcut değerlendirme çağrısıyla gider.
3. "ü", "ö", "ch", "r" için ağız şekli animasyonları (SVG).

## Bonus — Alltag kamera modu

Telefon kamerası → nesne → Almancası artikel rengiyle → tek dokunuşla SRS. Görüntü tanıma için bir model gerekir (Gemini görsel;
görüntü cihazdan çıkar → gizlilik metni + açık rıza; iOS kabuğunda kamera izni). Ayrı karar, şimdilik plan dışı.

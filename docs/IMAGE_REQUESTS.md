# Görsel Üretim Listesi — Eğitim Görselleri

> Bu dosya ChatGPT (görsel üretim) için yazıldı. Her tablo satırı **bir görsel**dir. Önce “Ortak kurallar”ı oku, sonra satırları sırayla üret. Bitmiş görselleri tablodaki **dosya adıyla** kaydet ve klasör yapısını koruyarak tek bir ZIP olarak teslim et. Uygulamaya bağlama işini Claude yapacak; bu dosya yalnızca üretim talimatıdır.

**Çalışma şekli:** Her mesajda en fazla 10 satır üret (ör. “1. bölüm, 1–10”). Her görseli tablodaki dosya adıyla ver. Bir satırdaki nesne belirsizse tahmin etme, sor.

## Durum (25.12.2026)

Bölüm 1 (128 kelime kartı) tamam. Kapaklar üretiliyor (Singra üzerinden Codex `$imagegen`, ChatGPT aboneliği); listeye A2/B1 modülleri ile A2, B1 ve personel (Eder) dersleri de eklendi. Hazır olanlar: `src/content/covers.json`. Kapağı olmayan ders kendi modülünün görselini gösterir.

- **İstemler:** `node scripts/education-image-prompts.mjs` yalnız eksik olanları `docs/image-prompts/education.json` içine yazar.
- **Dosyalar:** `public/images/{vocab,lessons,c1-lessons,modules}/`; küçük kareler `python3 scripts/education-image-thumbs.py` ile `thumb/` altına; aynı betik `covers.json` listesini yazar.
- **Bağlama:** `lessonImage`, `c1LessonImage`, `moduleThumb`, `moduleHero` (`src/lib/scenes.ts`), kelimeler `src/content/vocabImages.ts`. `word-images.test.ts` her dersin ve modülün gerçek bir görseli olduğunu denetler.
- Görseller yapay zekâ üretimidir; gerçek oteli, çalışanı ya da misafiri göstermez.

## Neden bu görseller?

Uygulamada modül görselleri zaten var (`public/images/learning-generated/`, `public/images/generated-2026-10/c1/`, `portraits/`, `scenes/`). Eksik olanlar şunlar:

1. **A1 resimli kelime kartları** — somut isimlerin anlamı resimle akılda kalır; tekrar kartlarında ve Artikel antrenöründe kullanılacak. *(öncelik 1)*
2. **A1 ders kapakları** — 43 dersin hiçbirinde kendi görseli yok. *(öncelik 2)*
3. **C1 ders kapakları** — 42 C1 dersinde yalnız modül görseli var. *(öncelik 3)*

## Ortak kurallar (her görsel için geçerli)

Her prompt’un başına bu stil metnini ekle (mevcut görsel paketiyle aynı görünüm için):

```text
Photorealistic premium editorial photograph for Newdeutsch, a German learning app for Turkish speakers living in Austria. Harmonious subdued dusk palette: charcoal navy, muted lavender, soft peach window light and restrained dusty pink accents. Real physical spaces and textures, calm and believable, no dramatic neon, no oversaturation. Main subject centred in the middle 60% so a square crop keeps the meaning. No text, no letters, no numbers, no logos, no watermark, no UI, no collage, no split screen. Natural anatomy, adult people only unless the subject is explicitly a child, modest clothing, no alcohol. Fictional educational illustration; do not depict real identifiable people.
```

- **Yazı yok:** Görselde okunabilir harf, rakam, tabela yazısı, marka olmasın (öğrenci yanlış kelime öğrenmesin).
- **Anlam birebir:** Kelime kartında görsel yalnız o kelimeyi göstermeli; başka nesne dikkat dağıtmasın.
- **Avusturya bağlamı:** Şehir/sokak sahneleri Avusturya’ya benzesin (Viyana/Graz/Salzburg tarzı binalar, kırmızı-beyaz tramvay) ama gerçek bir mekânın birebir kopyası olmasın.
- **Format:** PNG veya WebP, aşağıdaki boyutta. Claude sonradan küçültüp WebP’ye çevirecek; sıkıştırma gerekmez.
- **Teslim:** Dosya adları tablodaki gibi, küçük harf, Türkçe karakter yok.

## 1) A1 resimli kelime kartları — 128 görsel

- **Boyut:** 1024 × 1024 (kare)
- **Klasör:** `vocab/` (Codex dalında `public/images/vocab/<slug>.png`; Claude 480 px WebP'ye çevirir, orijinal PNG `docs/image-originals/vocab/` altına taşınır — sitede yayınlanmaz)
- **Kompozisyon:** Tek nesne/kişi, sade ve hafif bulanık arka plan, nesne ortada ve büyük. İnsan gerekiyorsa yetişkin, yüz doğal.
- **Prompt:** `<ortak stil> + Single clear subject for a vocabulary flashcard: <Ne gösterilecek>. Plain softly blurred background.`

| # | Dosya | Almanca | Türkçe | Ne gösterilecek (prompt) |
|---|---|---|---|---|
| 1 | `vocab/unterschrift.png` | die Unterschrift | imza | a hand signing a document with a pen (squiggle, no letters) |
| 2 | `vocab/mutter.png` | die Mutter | anne | a mother (adult woman) smiling |
| 3 | `vocab/vater.png` | der Vater | baba | a father (adult man) smiling |
| 4 | `vocab/eltern.png` | die Eltern | ebeveynler | a mother and father standing together, adults |
| 5 | `vocab/kind.png` | das Kind | çocuk | one child playing |
| 6 | `vocab/schwester.png` | die Schwester | kız kardeş | a sister, young woman |
| 7 | `vocab/bruder.png` | der Bruder | erkek kardeş | a brother, young man |
| 8 | `vocab/oma.png` | die Oma | anneanne/babaanne | a grandmother |
| 9 | `vocab/opa.png` | der Opa | dede | a grandfather |
| 10 | `vocab/tochter.png` | die Tochter | kız evlat | a daughter (girl) with her parent |
| 11 | `vocab/sohn.png` | der Sohn | oğul | a son (boy) with his parent |
| 12 | `vocab/tante.png` | die Tante | teyze/hala | an aunt, adult woman |
| 13 | `vocab/onkel.png` | der Onkel | dayı/amca | an uncle, adult man |
| 14 | `vocab/geschwister.png` | die Geschwister | kardeşler (zaten çoğul) | a brother and a sister, young adults |
| 15 | `vocab/einzelkind.png` | das Einzelkind | tek çocuk | one single child alone, no siblings |
| 16 | `vocab/uhr.png` | die Uhr | saat | an analogue wall clock |
| 17 | `vocab/kaffee.png` | der Kaffee | kahve | a cup of coffee |
| 18 | `vocab/wasser.png` | das Wasser | su | a glass of water |
| 19 | `vocab/tee.png` | der Tee | çay | a cup of tea with a tea bag |
| 20 | `vocab/milch.png` | die Milch | süt | a glass of milk |
| 21 | `vocab/brot.png` | das Brot | ekmek | a loaf of bread |
| 22 | `vocab/kaese.png` | der Käse | peynir | a piece of cheese |
| 23 | `vocab/ei.png` | das Ei | yumurta | one single egg |
| 24 | `vocab/suppe.png` | die Suppe | çorba | a bowl of soup |
| 25 | `vocab/salat.png` | der Salat | salata | a bowl of green salad |
| 26 | `vocab/fleisch.png` | das Fleisch | et | raw meat on a cutting board |
| 27 | `vocab/fisch.png` | der Fisch | balık | a whole fish on a plate |
| 28 | `vocab/apfel.png` | der Apfel | elma | a red apple |
| 29 | `vocab/speisekarte.png` | die Speisekarte | menü | a closed restaurant menu folder, no readable text |
| 30 | `vocab/rechnung.png` | die Rechnung | hesap | a restaurant bill on a small tray, no readable text |
| 31 | `vocab/trinkgeld.png` | das Trinkgeld | bahşiş | coins left as a tip on a café table |
| 32 | `vocab/fruehstueck.png` | das Frühstück | kahvaltı | a breakfast plate with bread roll, egg and coffee |
| 33 | `vocab/mittagessen.png` | das Mittagessen | öğle yemeği | a lunch plate at midday on a table |
| 34 | `vocab/abendessen.png` | das Abendessen | akşam yemeği | a dinner table set in the evening with candlelight |
| 35 | `vocab/supermarkt.png` | der Supermarkt | süpermarket | a supermarket interior |
| 36 | `vocab/geschaeft.png` | das Geschäft | dükkân | a small shop front |
| 37 | `vocab/eier.png` | die Eier | yumurtalar | several eggs in a carton |
| 38 | `vocab/flasche.png` | die Flasche | şişe | one glass bottle |
| 39 | `vocab/packung.png` | die Packung | paket | one cardboard package |
| 40 | `vocab/kasse.png` | die Kasse | kasa | a supermarket checkout |
| 41 | `vocab/jacke.png` | die Jacke | ceket | a jacket |
| 42 | `vocab/hose.png` | die Hose | pantolon | a pair of trousers |
| 43 | `vocab/t-shirt.png` | das T-Shirt | tişört | a plain t-shirt |
| 44 | `vocab/kleid.png` | das Kleid | elbise | a dress |
| 45 | `vocab/pullover.png` | der Pullover | kazak | a knitted sweater |
| 46 | `vocab/schuhe.png` | die Schuhe | ayakkabılar | a pair of shoes |
| 47 | `vocab/wohnung.png` | die Wohnung | daire | an apartment interior |
| 48 | `vocab/haus.png` | das Haus | ev | a detached house |
| 49 | `vocab/zimmer.png` | das Zimmer | oda | an empty room |
| 50 | `vocab/kueche.png` | die Küche | mutfak | a kitchen |
| 51 | `vocab/schlafzimmer.png` | das Schlafzimmer | yatak odası | a bedroom |
| 52 | `vocab/wohnzimmer.png` | das Wohnzimmer | oturma odası | a living room |
| 53 | `vocab/balkon.png` | der Balkon | balkon | a balcony with plants |
| 54 | `vocab/garten.png` | der Garten | bahçe | a small garden |
| 55 | `vocab/tisch.png` | der Tisch | masa | a wooden table |
| 56 | `vocab/stuhl.png` | der Stuhl | sandalye | a chair |
| 57 | `vocab/bett.png` | das Bett | yatak | a bed |
| 58 | `vocab/sofa.png` | das Sofa | kanepe | a sofa |
| 59 | `vocab/schrank.png` | der Schrank | dolap | a wardrobe cupboard |
| 60 | `vocab/regal.png` | das Regal | raf | a bookshelf |
| 61 | `vocab/lampe.png` | die Lampe | lamba | a lamp |
| 62 | `vocab/fernseher.png` | der Fernseher | televizyon | a television with black screen |
| 63 | `vocab/kuehlschrank.png` | der Kühlschrank | buzdolabı | a fridge |
| 64 | `vocab/bank.png` | die Bank | banka | a bank building entrance (financial bank, NOT a bench) |
| 65 | `vocab/post.png` | die Post | postane | a post office counter with parcels (no logos) |
| 66 | `vocab/apotheke.png` | die Apotheke | eczane | a pharmacy with a red A pharmacy symbol shape only |
| 67 | `vocab/krankenhaus.png` | das Krankenhaus | hastane | a hospital building |
| 68 | `vocab/restaurant.png` | das Restaurant | restoran | a restaurant dining room |
| 69 | `vocab/kino.png` | das Kino | sinema | a cinema auditorium with red seats |
| 70 | `vocab/museum.png` | das Museum | müze | a museum hall with paintings |
| 71 | `vocab/park.png` | der Park | park | a city park |
| 72 | `vocab/bahnhof.png` | der Bahnhof | tren garı | a railway station platform |
| 73 | `vocab/bus.png` | der Bus | otobüs | a city bus |
| 74 | `vocab/u-bahn.png` | die U-Bahn | metro | a metro train in an underground station |
| 75 | `vocab/strassenbahn.png` | die Straßenbahn | tramvay | an Austrian red-white tram |
| 76 | `vocab/zug.png` | der Zug | tren | a passenger train |
| 77 | `vocab/auto.png` | das Auto | araba | a car |
| 78 | `vocab/fahrrad.png` | das Fahrrad | bisiklet | a bicycle |
| 79 | `vocab/haltestelle.png` | die Haltestelle | durak | a bus/tram stop shelter with a stop sign symbol, no text |
| 80 | `vocab/ecke.png` | die Ecke | köşe | a street corner of a building |
| 81 | `vocab/kreuzung.png` | die Kreuzung | kavşak | a road intersection seen from above |
| 82 | `vocab/ampel.png` | die Ampel | trafik ışığı | a pedestrian traffic light |
| 83 | `vocab/buero.png` | das Büro | ofis | an office desk |
| 84 | `vocab/vorlesung.png` | die Vorlesung | ders (anlatım) | a lecture in a lecture hall |
| 85 | `vocab/seminar.png` | das Seminar | seminer | a small seminar room with students around a table |
| 86 | `vocab/pruefung.png` | die Prüfung | sınav | an exam paper on a desk with pencil, no readable text |
| 87 | `vocab/bibliothek.png` | die Bibliothek | kütüphane | library bookshelves |
| 88 | `vocab/bewerbung.png` | die Bewerbung | başvuru | an application folder with a CV photo slot, no readable text |
| 89 | `vocab/zeugnis.png` | das Zeugnis | diploma/karne | a certificate document with seal, no readable text |
| 90 | `vocab/sprachkurs.png` | der Sprachkurs | dil kursu | a small language class with a teacher |
| 91 | `vocab/kopf.png` | der Kopf | baş | a person's head in profile |
| 92 | `vocab/auge.png` | das Auge | göz | a close-up of an eye |
| 93 | `vocab/ohr.png` | das Ohr | kulak | a close-up of an ear |
| 94 | `vocab/nase.png` | die Nase | burun | a close-up of a nose |
| 95 | `vocab/mund.png` | der Mund | ağız | a close-up of a smiling mouth |
| 96 | `vocab/arm.png` | der Arm | kol | a person's arm |
| 97 | `vocab/hand.png` | die Hand | el | an open hand |
| 98 | `vocab/bein.png` | das Bein | bacak | a person's leg |
| 99 | `vocab/fuss.png` | der Fuß | ayak | a bare foot |
| 100 | `vocab/bauch.png` | der Bauch | karın | a person holding their belly |
| 101 | `vocab/ruecken.png` | der Rücken | sırt | a person's back seen from behind |
| 102 | `vocab/hals.png` | der Hals | boğaz/boyun | a person touching their throat |
| 103 | `vocab/fieber.png` | das Fieber | ateş | a thermometer showing high temperature, person with flushed face |
| 104 | `vocab/husten.png` | der Husten | öksürük | a person coughing into elbow |
| 105 | `vocab/tablette.png` | die Tablette | hap | a few white tablets in a blister pack |
| 106 | `vocab/praxis.png` | die Praxis | muayenehane | a doctor practice waiting room |
| 107 | `vocab/termin.png` | der Termin | randevu | an appointment marked in a diary, no readable text |
| 108 | `vocab/rezept.png` | das Rezept | reçete | a doctor prescription slip, no readable text |
| 109 | `vocab/medikament.png` | das Medikament | ilaç | a medicine box and bottle, no readable text |
| 110 | `vocab/sonne.png` | die Sonne | güneş | the sun in a clear sky |
| 111 | `vocab/regen.png` | der Regen | yağmur | rain falling on a street |
| 112 | `vocab/schnee.png` | der Schnee | kar | snow covering a landscape |
| 113 | `vocab/wind.png` | der Wind | rüzgâr | trees bending in the wind |
| 114 | `vocab/wolke.png` | die Wolke | bulut | a single white cloud |
| 115 | `vocab/fruehling.png` | der Frühling | ilkbahar | spring blossom trees |
| 116 | `vocab/sommer.png` | der Sommer | yaz | a summer lake with sunshine |
| 117 | `vocab/herbst.png` | der Herbst | sonbahar | autumn leaves |
| 118 | `vocab/winter.png` | der Winter | kış | a winter landscape with snow |
| 119 | `vocab/mantel.png` | der Mantel | palto | a winter coat |
| 120 | `vocab/muetze.png` | die Mütze | bere | a knitted beanie |
| 121 | `vocab/schal.png` | der Schal | atkı | a scarf |
| 122 | `vocab/handschuhe.png` | die Handschuhe | eldivenler | a pair of gloves |
| 123 | `vocab/regenschirm.png` | der Regenschirm | şemsiye | an umbrella |
| 124 | `vocab/stiefel.png` | die Stiefel | bot/çizme | a pair of boots |
| 125 | `vocab/urlaub.png` | der Urlaub | tatil | a relaxed holiday by a lake |
| 126 | `vocab/hotel.png` | das Hotel | otel | a hotel reception |
| 127 | `vocab/koffer.png` | der Koffer | bavul | a suitcase |
| 128 | `vocab/foto.png` | das Foto | fotoğraf | a printed photograph on a table |

## 2) A1 ders kapakları — 43 görsel

- **Boyut:** 1536 × 1024 (yatay 3:2)
- **Klasör:** `lessons/`
- **Prompt:** `<ortak stil> + Landscape 3:2 lesson cover. <Sahne>.`

| # | Dosya | Ders | Sahne (prompt) |
|---|---|---|---|
| 1 | `lessons/m00-l1.png` | Alfabe ve Telaffuz | a wooden desk with alphabet flashcards showing only abstract shapes (no readable letters), a small hand mirror and headphones, someone practising pronunciation |
| 2 | `lessons/m00-l2.png` | Sayılar ve Hayatta Kalma Cümleleri | a traveller at a small Austrian train station kiosk holding coins and a phrase notebook, friendly first contact |
| 3 | `lessons/m01-l1.png` | Selamlaşma ve Vedalaşma | two adults greeting each other with a handshake in front of a café in an Austrian old town square, morning light |
| 4 | `lessons/m01-l2.png` | Kendini Tanıtma | a small group of adult learners in a bright language classroom, one person introducing herself, others listening |
| 5 | `lessons/m01-l3.png` | Nereli Olduğun ve Diller | a world map pinned on a cork board with a few coloured threads and travel postcards without text |
| 6 | `lessons/m02-l1.png` | Sayılar Derinlemesine | a market stall with price tags turned away, coins and a small notebook with tally marks, counting |
| 7 | `lessons/m02-l2.png` | Yaş ve Meslek | three adults of different professions (nurse, cook, office worker) standing side by side, friendly portrait |
| 8 | `lessons/m02-l3.png` | İletişim Bilgileri ve Form | a person filling in a blank paper registration form at a municipal office counter, pen in hand, no readable text |
| 9 | `lessons/m03-l1.png` | Aile Üyeleri ve İyelik | a three-generation family on a living room sofa looking at a photo album together |
| 10 | `lessons/m03-l2.png` | Kardeşler, Çoğul, Var/Yok | siblings of different ages playing a board game at a kitchen table |
| 11 | `lessons/m03-l3.png` | İnsanları Tanıtma ve Betimleme | a person showing a framed family photo to a friend and describing the people in it |
| 12 | `lessons/m04-l1.png` | Saat | a classic round wall clock in an Austrian railway station hall, travellers passing |
| 13 | `lessons/m04-l2.png` | Günlük ve Ayrılabilen Fiiller | morning routine: a person getting up, opening curtains, coffee on the bedside table |
| 14 | `lessons/m04-l3.png` | Gün Bölümleri ve Sıklık | a city street seen at dusk with warm windows, showing evening part of the day |
| 15 | `lessons/m05-l1.png` | Yiyecek-İçecek ve Akkusativ | a breakfast table with bread rolls, cheese, eggs, coffee, tea, milk and an apple |
| 16 | `lessons/m05-l2.png` | Restoranda Sipariş ve Hesap | a waiter taking an order at a Viennese-style café table, menu card without readable text |
| 17 | `lessons/m05-l3.png` | Beğeni ve Öğünler | friends sharing lunch at a wooden table in a sunny courtyard restaurant |
| 18 | `lessons/m06-l1.png` | Market ve Fiyat | a supermarket aisle with fruit and vegetables, a shopping basket in the foreground |
| 19 | `lessons/m06-l2.png` | Miktar ve Ödeme | a checkout counter with bottles, a package and a few items, a card payment terminal without screen text |
| 20 | `lessons/m06-l3.png` | Giysi ve Mağaza | a clothing shop with jackets, trousers and sweaters on rails, a person holding a sweater up |
| 21 | `lessons/m07-l1.png` | Oda ve Ev Türleri | exterior of a typical Austrian apartment building with balconies and a small garden |
| 22 | `lessons/m07-l2.png` | Mobilya ve Eşyanın Yeri | a cosy living room with sofa, table, chairs, shelf, lamp and a television, clearly arranged |
| 23 | `lessons/m07-l3.png` | Ev Arama ve Kira | a person viewing an empty bright apartment with a landlord, keys in hand |
| 24 | `lessons/m08-l1.png` | Şehirdeki Yerler | an Austrian town centre with pharmacy, bank, post office and café facades, shop signs without readable text |
| 25 | `lessons/m08-l2.png` | Ulaşım ve Bilet | a red-white tram stopping at a tram stop, passengers boarding, ticket machine nearby |
| 26 | `lessons/m08-l3.png` | Yön Tarifi ve Emir Kipi | a crossroads with traffic lights and a person pointing the way to a tourist |
| 27 | `lessons/m09-l1.png` | Hobiler ve "gern" | adults enjoying hobbies in a park: one reading, one playing guitar, one cycling past |
| 28 | `lessons/m09-l2.png` | Sıklık ve "wie oft" | a wall calendar with sport and hobby symbols (icons only, no text) and running shoes beneath |
| 29 | `lessons/m09-l3.png` | Davet ve Öneri | two friends on a phone call arranging to meet, one standing outside a cinema entrance |
| 30 | `lessons/m10-l1.png` | İş ve Ofis | a modern open-plan office with a short team meeting at a table, laptops closed or with blank screens |
| 31 | `lessons/m10-l2.png` | Üniversite ve Öğrenim | a university lecture hall with students taking notes, lecturer at the front |
| 32 | `lessons/m10-l3.png` | Hedef Anlatma ve Başvuru | a person preparing an application folder with certificates at a desk, no readable text |
| 33 | `lessons/m11-l1.png` | Vücut Bölümleri | a person stretching with arms raised in a bright room, full body visible (head, arms, hands, legs, feet) |
| 34 | `lessons/m11-l2.png` | Ağrı ve Hastalık | a person with a cold on a sofa under a blanket, tea, tissues and a thermometer on the table |
| 35 | `lessons/m11-l3.png` | Doktor ve Randevu | a doctor talking with a patient in a calm medical practice, stethoscope visible |
| 36 | `lessons/m12-l1.png` | Hava Durumu | an alpine village under changing weather: sun breaking through clouds after rain |
| 37 | `lessons/m12-l2.png` | Mevsimler ve Aylar | a hillside path lined with trees in autumn colours, seasons theme |
| 38 | `lessons/m12-l3.png` | Giyim ve Hava | a coat rack by a front door with a coat, scarf, beanie, gloves, umbrella and boots |
| 39 | `lessons/m13-l1.png` | Seyahat ve Perfekt (haben) | a traveller with a suitcase taking a photo of a lake and mountains in Salzkammergut-style scenery |
| 40 | `lessons/m13-l2.png` | Perfekt (sein) ve Hareket | a train arriving at an alpine station, passengers getting off with luggage |
| 41 | `lessons/m13-l3.png` | Randevu, Gün ve Tarih | a paper diary with appointment slots marked by coloured stickers, a pen and a coffee cup, no readable text |
| 42 | `lessons/m14-l1.png` | Dilbilgisi ve Kelime Karma Tekrar | a desk with flashcards, a notebook and highlighters laid out for revision, warm lamp light |
| 43 | `lessons/m14-l2.png` | Sınava Hazırlık | an exam room with single desks, a clock on the wall and a calm candidate getting ready |

## 3) C1 ders kapakları — 42 görsel

- **Boyut:** 1536 × 1024 (yatay 3:2)
- **Klasör:** `c1-lessons/`
- **Not:** C1 konuları soyut; insanlı sahne ya da sembolik nesne kullan, yine **yazı yok**.
- **Prompt:** `<ortak stil> + Landscape 3:2 advanced (C1) lesson cover, academic and professional mood. <Sahne>.`

| # | Dosya | Ders | Sahne (prompt) |
|---|---|---|---|
| 1 | `c1-lessons/c1-1-1.png` | 1.1 — C1 Ne Demektir? Basitten Nüanslıya Geçiş | a staircase of three stacked notebooks from simple to elegant, symbolising moving from simple to nuanced language |
| 2 | `c1-lessons/c1-1-2.png` | 1.2 — Resmî, Akademik ve Samimi Kayıtlar | three envelopes on a desk: a formal letter, an academic paper and a casual postcard, no readable text |
| 3 | `c1-lessons/c1-1-3.png` | 1.3 — Nüans, Ölçülülük ve Akademik Tavır | a balance scale on a scholar desk with two small weights, symbolising measured, nuanced expression |
| 4 | `c1-lessons/c1-2-1.png` | 2.1 — Nebensatz Kontrolü: weil, obwohl, während, indem | interlocking wooden puzzle pieces forming one sentence-like chain on a desk, symbolising connected clauses |
| 5 | `c1-lessons/c1-2-2.png` | 2.2 — Relative Cümleler ve Prepositional Relative | a hand-drawn mind map of connected circles on paper, threads linking ideas, no readable text |
| 6 | `c1-lessons/c1-2-3.png` | 2.3 — Satzklammer ve Bilgi Akışı | a long wooden bridge with railings over a calm river, symbolising a sentence frame carrying information |
| 7 | `c1-lessons/c1-3-1.png` | 3.1 — Tez Cümlesi ve Argüman Zinciri | a speaker standing at a lectern presenting a clear point to a small audience |
| 8 | `c1-lessons/c1-3-2.png` | 3.2 — Karşı Argüman ve Çürütme | two students in a respectful debate across a seminar table, one raising a counter-point gesture |
| 9 | `c1-lessons/c1-3-3.png` | 3.3 — Sonuç, Sentez ve Tavsiye | a person summarising notes into a single tidy page, many scattered notes on one side |
| 10 | `c1-lessons/c1-4-1.png` | 4.1 — Skimming, Scanning ve Ana Fikir | a person quickly scanning a newspaper with a highlighter, sunlight on the pages, no readable text |
| 11 | `c1-lessons/c1-4-2.png` | 4.2 — Yazar Tavrı ve Değerlendirme Dili | an open book next to reading glasses and a red pencil, critical reading mood |
| 12 | `c1-lessons/c1-4-3.png` | 4.3 — Metin Haritası Çıkarma | a reader drawing boxes and arrows (a text map) on paper next to an article, no readable text |
| 13 | `c1-lessons/c1-5-1.png` | 5.1 — Akademik Ders Dinleme | a lecture in a historic Austrian university hall, students listening with headphones and notebooks |
| 14 | `c1-lessons/c1-5-2.png` | 5.2 — Tartışma ve Görüş Ayrılığı Dinleme | a radio studio with two guests disagreeing calmly around microphones |
| 15 | `c1-lessons/c1-5-3.png` | 5.3 — Not Alma ve Cevap Üretme | close-up of hands taking structured notes while a podcast plays on a phone with blank screen |
| 16 | `c1-lessons/c1-6-1.png` | 6.1 — Stellungnahme Yazma | a laptop with a blank document and a cup of tea, someone writing a statement thoughtfully |
| 17 | `c1-lessons/c1-6-2.png` | 6.2 — Erörterung: Pro-Contra ve Tartma | a whiteboard split into two blank columns with plus and minus symbols only |
| 18 | `c1-lessons/c1-6-3.png` | 6.3 — Leserbrief ve Resmi Şikâyet | a person sealing an envelope to send a formal complaint letter at a post office counter |
| 19 | `c1-lessons/c1-7-1.png` | 7.1 — Kısa Sunum Yapısı | a young professional giving a short presentation with a blank slide on a screen |
| 20 | `c1-lessons/c1-7-2.png` | 7.2 — Tartışmada Karşı Çıkma | a panel discussion with four people, one politely objecting with an open hand gesture |
| 21 | `c1-lessons/c1-7-3.png` | 7.3 — Spontane Cevap ve Zaman Kazanma | a speaker pausing thoughtfully with a hand on chin during a live Q&A |
| 22 | `c1-lessons/c1-8-1.png` | 8.1 — Yapı Kurucu Redemittel | building blocks being stacked into an arch on a desk, symbolising structural phrases |
| 23 | `c1-lessons/c1-8-2.png` | 8.2 — Sebep, Sonuç, Amaç ve Koşul | a row of dominoes falling, cause and effect, on a wooden table |
| 24 | `c1-lessons/c1-8-3.png` | 8.3 — Zıtlık, Sınırlama ve Vurgu | a fork in a forest path with one sunlit branch, contrast and emphasis |
| 25 | `c1-lessons/c1-9-1.png` | 9.1 — Konjunktiv II: Nazik Talep ve Varsayım | a person politely asking a librarian for help at a quiet library desk |
| 26 | `c1-lessons/c1-9-2.png` | 9.2 — Konjunktiv I: Dolaylı Anlatım | a journalist reading a quotation from a notebook into a microphone, reported speech |
| 27 | `c1-lessons/c1-9-3.png` | 9.3 — Medyada ve Akademik Yazıda Aktarım | a stack of newspapers and academic journals with quotation marks symbol on a bookmark |
| 28 | `c1-lessons/c1-10-1.png` | 10.1 — Nominalstil: Fiilden İsme | abstract: verbs turning into nouns symbolised by flowing liquid solidifying into crystal blocks on a desk |
| 29 | `c1-lessons/c1-10-2.png` | 10.2 — Passiv: Süreç ve Sonuç | a factory-like process line of paper sheets being stamped, focus on the process not the person |
| 30 | `c1-lessons/c1-10-3.png` | 10.3 — Partizipialkonstruktionen | a long chain of linked paper clips forming a compact structure, compressed sentence idea |
| 31 | `c1-lessons/c1-11-1.png` | 11.1 — Üniversite E-postası | a student writing a polite email to a professor on a laptop with blank screen, university corridor behind |
| 32 | `c1-lessons/c1-11-2.png` | 11.2 — Danışmanlık Görüşmesi ve Sprechstunde | a student in a professor's office hour, sitting across a desk with papers, Sprechstunde atmosphere |
| 33 | `c1-lessons/c1-11-3.png` | 11.3 — Bürokratik Dil ve Belgeler | a pile of official forms, a rubber stamp and an Austrian-style office counter, no readable text |
| 34 | `c1-lessons/c1-12-1.png` | 12.1 — Algoritmalar ve Sosyal Medya | a smartphone with an abstract colourful feed of shapes (no text, no logos), a person scrolling |
| 35 | `c1-lessons/c1-12-2.png` | 12.2 — Profesyonel İçerik Stratejisi Dili | a content creator planning posts with sticky notes on a wall, blank notes |
| 36 | `c1-lessons/c1-12-3.png` | 12.3 — Yapay Zeka, Veri ve Etik | a server room corridor with soft blue light and a person reflecting, data ethics mood |
| 37 | `c1-lessons/c1-13-1.png` | 13.1 — Göç, Uyum ve Kimlik | a diverse neighbourhood street festival in Vienna with people of different backgrounds |
| 38 | `c1-lessons/c1-13-2.png` | 13.2 — İklim, Tüketim ve Sorumluluk | reusable shopping bags, a bicycle and a farmers market, climate and consumption |
| 39 | `c1-lessons/c1-13-3.png` | 13.3 — Etik ve Politik Nötrlük | an empty parliament-style chamber with neutral light, political neutrality |
| 40 | `c1-lessons/c1-14-1.png` | 14.1 — Okuma ve Dinleme Simülasyonu | an exam candidate with headphones in a quiet test centre, focused |
| 41 | `c1-lessons/c1-14-2.png` | 14.2 — Yazma ve Konuşma Simülasyonu | an oral exam: candidate speaking to two examiners at a table |
| 42 | `c1-lessons/c1-14-3.png` | 14.3 — 30 Günlük C1 Drill Sistemi | a 30-day wall calendar with ticked boxes (ticks only, no text) and running shoes, daily drill |

## Teslimden önce kontrol listesi

- [ ] Hiçbir görselde okunabilir yazı, rakam veya logo yok.
- [ ] Kelime kartında görsel tek anlamlı (ör. *die Bank* = banka, bank/oturak değil).
- [ ] Dosya adları tablolarla birebir aynı, klasörler `vocab/`, `lessons/`, `c1-lessons/`.
- [ ] Gerçek, tanınabilir kişi yok; çocuk yalnız kelime gerektiriyorsa (*das Kind, die Tochter, der Sohn, das Einzelkind*).

Toplam: **213 görsel**. Hepsi bir anda gerekmez; öncelik sırasına göre parça parça üretilebilir.

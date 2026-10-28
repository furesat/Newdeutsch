# Oyun kuralları (Klasik Mod)

Kaynak kod: `src/features/estate-wars/engine/` (`board.ts`, `cards.ts`, `rules.ts`, `engine.ts`). Bu belge kodla aynıdır;
kural değişirse önce motor ve testler, sonra bu belge.

## Ekonomi

| Ayar | Değer |
|---|---|
| Başlangıç parası | ₺1.500 |
| Başlangıç’tan geçiş / üstüne gelme | +₺200 (bir hareket için bir kez) |
| Hapis cezası | ₺50 |
| Banka stoku | 32 ev, 12 otel; nakit sınırsız |
| Ücretsiz park | Para ödülü yok |
| Oyuncular arası borç / kira muafiyeti sözü | Yok (klasik) |

Ayarlar oyun oluşturulurken kopyalanır; oyun başladıktan sonra değiştirilemez (`settings` motorda salt okunur).
Hızlı oyun / ev kuralları ileride ayrı `mode` olarak eklenebilir; varsayılan klasik moda gizli kural eklenmez.

## Tahta (40 kare)

22 arsa (8 renk grubu: 2,3,3,3,3,3,3,2), 4 gar, 2 şirket, 3 Şans, 3 Topluluk, 2 vergi, 4 köşe.

| # | Kare | Tür | Grup | Fiyat | Kira (0/1/2/3/4/otel) | Ev |
|---|---|---|---|---|---|---|
| 0 | Başlangıç | go |  |  |  |  |
| 1 | Kars Çarşısı | street | Doğu | 60 | 2 / 10 / 30 / 90 / 160 / 250 | 50 |
| 2 | Topluluk | community |  |  |  |  |
| 3 | Erzurum Kapısı | street | Doğu | 60 | 4 / 20 / 60 / 180 / 320 / 450 | 50 |
| 4 | Gelir Vergisi | tax |  | vergi 200 |  |  |
| 5 | Haydarpaşa Garı | rail | Garlar | 200 |  |  |
| 6 | Trabzon Meydanı | street | Karadeniz | 100 | 6 / 30 / 90 / 270 / 400 / 550 | 50 |
| 7 | Şans | chance |  |  |  |  |
| 8 | Rize Çay Bahçesi | street | Karadeniz | 100 | 6 / 30 / 90 / 270 / 400 / 550 | 50 |
| 9 | Ordu Boztepe | street | Karadeniz | 120 | 8 / 40 / 100 / 300 / 450 / 600 | 50 |
| 10 | Hapishane · Ziyaret | jail |  |  |  |  |
| 11 | Linz Limanı | street | Alpler | 140 | 10 / 50 / 150 / 450 / 625 / 750 | 100 |
| 12 | Enerji A.Ş. | utility | Şirketler | 150 |  |  |
| 13 | Graz Saat Kulesi | street | Alpler | 140 | 10 / 50 / 150 / 450 / 625 / 750 | 100 |
| 14 | Innsbruck Teleferiği | street | Alpler | 160 | 12 / 60 / 180 / 500 / 700 / 900 | 100 |
| 15 | Wien Hauptbahnhof | rail | Garlar | 200 |  |  |
| 16 | Eskişehir Odunpazarı | street | Anadolu | 180 | 14 / 70 / 200 / 550 / 750 / 950 | 100 |
| 17 | Topluluk | community |  |  |  |  |
| 18 | Bursa Koza Han | street | Anadolu | 180 | 14 / 70 / 200 / 550 / 750 / 950 | 100 |
| 19 | Konya Alaaddin | street | Anadolu | 200 | 16 / 80 / 220 / 600 / 800 / 1000 | 100 |
| 20 | Ücretsiz Park | parking |  |  |  |  |
| 21 | Ankara Kızılay | street | Başkent | 220 | 18 / 90 / 250 / 700 / 875 / 1050 | 150 |
| 22 | Şans | chance |  |  |  |  |
| 23 | Ankara Çankaya | street | Başkent | 220 | 18 / 90 / 250 / 700 / 875 / 1050 | 150 |
| 24 | Antalya Kaleiçi | street | Başkent | 240 | 20 / 100 / 300 / 750 / 925 / 1100 | 150 |
| 25 | Sirkeci Garı | rail | Garlar | 200 |  |  |
| 26 | Salzburg Merkezi | street | Salzburg | 260 | 22 / 110 / 330 / 800 / 975 / 1150 | 150 |
| 27 | Getreidegasse | street | Salzburg | 260 | 22 / 110 / 330 / 800 / 975 / 1150 | 150 |
| 28 | Su Şebekesi | utility | Şirketler | 150 |  |  |
| 29 | Hallstatt Göl Kıyısı | street | Salzburg | 280 | 24 / 120 / 360 / 850 / 1025 / 1200 | 150 |
| 30 | Hapse Gir | gotojail |  |  |  |  |
| 31 | İzmir Kordon | street | Ege | 300 | 26 / 130 / 390 / 900 / 1100 / 1275 | 200 |
| 32 | Alsancak | street | Ege | 300 | 26 / 130 / 390 / 900 / 1100 / 1275 | 200 |
| 33 | Topluluk | community |  |  |  |  |
| 34 | Çeşme Marina | street | Ege | 320 | 28 / 150 / 450 / 1000 / 1200 / 1400 | 200 |
| 35 | Salzburg Hbf | rail | Garlar | 200 |  |  |
| 36 | Şans | chance |  |  |  |  |
| 37 | Viyana Merkezi | street | Prestij | 350 | 35 / 175 / 500 / 1100 / 1300 / 1500 | 200 |
| 38 | Lüks Vergisi | tax |  | vergi 100 |  |  |
| 39 | Boğaziçi Yalısı | street | Prestij | 400 | 50 / 200 / 600 / 1400 / 1700 / 2000 | 200 |

İpotek değeri = fiyat / 2. İpoteği kaldırma = ipotek değeri + %10 (yukarı yuvarlanır). Otel bedeli = ev bedeli.

## Sıra ve zar

- İki zar sunucuda üretilir (CSPRNG, ret örneklemesi). İstemcinin gönderdiği zar/para alanları yok sayılır.
- Çift: hareket + kare işlemi biter, sonra tekrar zar atılmalıdır (tur bitirilemez).
- Üst üste üçüncü çift: hareket etmeden hapse.
- Oyun başında iki oyuncu zar atar, yüksek olan başlar (beraberlikte tekrar).

## Kare işlemleri

- **Sahipsiz mülk**: Satın al (para yeterliyse) ya da açık artırma. Para yetmiyorsa önce ipotek edilebilir.
- **Açık artırma**: İki oyuncu da katılır (reddeden dahil). Her teklif en yüksekten büyük ve nakitten küçük/eşit olmalı.
  En yüksek teklif sahibi çekilemez. Diğer herkes çekilince en yüksek teklif kazanır; kimse teklif vermezse mülk bankada kalır.
  Süre: sunucu saati 15 sn ile başlar, her teklif kalan süreyi en az 10 sn'ye çıkarır. Süre dolunca çekilmeyen herkes
  çekilmiş sayılır (bağlantısı kopan da). Süresi olmayan eski kayıtlar süresiz devam eder.
- **Başkasının mülkü**: kira (aşağıda). İpotekliyse kira yok. Hapisteki sahip de kira alır.
- **Vergi**: Gelir Vergisi ₺200, Lüks Vergisi ₺100.
- **Hapse Gir**: doğrudan hapis, Başlangıç parası yok. Hapis köşesine normal gelmek yalnızca ziyarettir.

## Kira

- Arsa: boş arsa temel kira; sahibi grubun tamamına sahipse boş arsada **2×** (gruptaki başka bir arsa ipotekli olsa da,
  üzerine gelinen arsa ipoteksizse). Evli/otelli arsada tablo değeri.
- Gar: sahip olunan gar sayısına göre ₺25 / 50 / 100 / 200. “En yakın gar” kartıyla 2×.
- Şirket: zar toplamı × 4 (bir şirket) / × 10 (iki şirket). “En yakın şirket” kartıyla yeni zar × 10.

## İnşaat

- Yalnız grubun tamamı sende ve gruptaki hiçbir arsa ipotekli değilse.
- Dengeli inşaat: yalnızca gruptaki en az binalı arsaya ev eklenir (fark en fazla 1). En fazla 4 ev; 4 ev her arsadayken otel.
- Otel kurulunca 4 ev bankaya döner. Bankada ev/otel yoksa inşaat yok.
- **Bina kıtlığı açık artırması**: bankada kalan ev (otel) sayısı, rakiplerden o binayı kurabilecek ve parası yeten oyuncu sayısından
  fazla değilse bina açık artırmaya çıkar (asgari teklif = ev bedeli). Rakip teklif verirken kendi arsasını seçer.
- Satış: yarı fiyat; dengeli satış (en çok binalı arsadan). Oteli 4 eve çevirmek için bankada 4 ev gerekir; yoksa
  “Gruptaki tüm binaları sat” ile grup tamamen boşaltılabilir.
- İnşaat, mülkü olan oyuncu tarafından zar beklenirken ya da zar sonrası (kendi turunda veya rakibin turunda) yapılabilir.

## İpotek

- Grupta bina varsa ipotek yok. İpotek: +fiyat/2. Kaldırma: fiyat/2 + %10.
- İpotekli mülk takasla geçerse alan taraf **hemen %10 faiz** öder ve karar verir: şimdi anaparayı ödeyip kaldır ya da
  ipotekli tut (sonra kaldırırsa yeniden %10 eklenir). Karar verilmeden kendi zarını atamaz / turunu bitiremez.

## Takas

- Para + birden çok mülk + hapisten çıkış kartı, iki yönlü. Kabul / ret / karşı teklif / geri çekme.
- Karşı teklif aynı teklifin yeni revizyonudur; eski revizyonun kabulü reddedilir.
- Kabulde her şey güncel duruma göre yeniden doğrulanır (mülk el değiştirdiyse, gruba bina yapıldıysa, para yetmiyorsa geçersiz).
- Grubunda bina olan arsa devredilemez. Kabul; açık artırma veya satın alma kararı sürerken yapılamaz (borç çözümünde yapılabilir).

## Hapis

Girme: Hapse Gir karesi, kart, üç çift. Çıkma: zar atmadan önce ₺50 ya da kart; veya çift atma denemesi (3 tura kadar).
Çiftle çıkan zar kadar ilerler, ek zar hakkı yoktur. Üçüncü başarısız denemede ₺50 zorunlu ödenir ve zar kadar ilerlenir
(para yetmezse önce borç çözümü). Hapisteyken kira toplanır, inşaat/ipotek/takas yapılır.

## Borç ve iflas

- Ödeme nakdi aşarsa oyun durur ve **borç çözümü** açılır: bina sat, ipotek et, takas yap → **Öde**.
- **İflas** yalnızca tüm varlıklar (nakit + bina satışı yarı fiyat + ipotek değerleri) borcu karşılamıyorsa mümkündür.
- Oyuncuya iflas: binalar bankaya yarı fiyattan satılır, nakit + mülkler (ipotek durumuyla) + kartlar alacaklıya geçer.
- Bankaya iflas (ve **Pes et**): mülkler ipoteksiz/binasız bankaya döner, kartlar destelerine döner.
- İki kişilik oyunda iflas eden kaybeder, oyun biter; sonuç ekranı servet, nakit, mülk, otel, kira ve takas sayılarını gösterir.

## Kartlar (16 Şans + 16 Topluluk)

Desteler oyun başında sunucuda karıştırılır; sıra istemciye gönderilmez. Çekilen kart destenin altına gider; hapisten çıkış kartı
oyuncuda kalır, kullanılınca kendi destesinin altına döner. Kart hareketleri yeni kare olaylarını zincirleme tetikleyebilir
(ör. 3 geri → Topluluk).

| # | Deste | Başlık | Etki |
|---|---|---|---|
| c01 | Şans | Erken Kalkan | → kare 0 |
| c02 | Şans | Güney Rüzgârı | → kare 24 |
| c03 | Şans | Tuna Gezisi | → kare 11 |
| c04 | Şans | Fatura Günü | en yakın şirket (zar ×10) |
| c05 | Şans | Son Tren | en yakın gar (2× kira) |
| c06 | Şans | Aktarma | en yakın gar (2× kira) |
| c07 | Şans | Temettü | +50 |
| c08 | Şans | Torpil | hapisten çıkış kartı |
| c09 | Şans | Unutulan Anahtar | 3 geri |
| c10 | Şans | Yakalandın | hapse git |
| c11 | Şans | Genel Bakım | 25/ev, 100/otel |
| c12 | Şans | Radar | -15 |
| c13 | Şans | Kalkış Peronu | → kare 5 |
| c14 | Şans | Boğaz Manzarası | → kare 39 |
| c15 | Şans | Yönetim Kurulu | her oyuncuya 50 |
| c16 | Şans | Kredi Vadesi | +150 |
| k01 | Topluluk | Yeni Sayfa | → kare 0 |
| k02 | Topluluk | Banka Hatası | +200 |
| k03 | Topluluk | Diş Hekimi | -50 |
| k04 | Topluluk | Hisse Satışı | +50 |
| k05 | Topluluk | Avukat Dostu | hapisten çıkış kartı |
| k06 | Topluluk | Yanlış Adres | hapse git |
| k07 | Topluluk | Tatil Birikimi | +100 |
| k08 | Topluluk | Vergi İadesi | +20 |
| k09 | Topluluk | Doğum Günü | her oyuncudan 10 |
| k10 | Topluluk | Sigorta | +100 |
| k11 | Topluluk | Hastane | -100 |
| k12 | Topluluk | Kurs Ücreti | -50 |
| k13 | Topluluk | Danışmanlık | +25 |
| k14 | Topluluk | Sokak Onarımı | 40/ev, 115/otel |
| k15 | Topluluk | Pasta Yarışması | +10 |
| k16 | Topluluk | Miras | +100 |

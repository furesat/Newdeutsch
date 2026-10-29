# Estate Wars

Özel, iki kişilik, gerçek zamanlı emlak ticareti masa oyunu. Deutsch da! ile aynı repoda ve aynı
Vercel/Supabase projesinde barınır ama **bağımsızdır**: ders, kelime, XP, profil, giriş (Auth), menü,
sitemap ve marka ile hiçbir bağlantısı yoktur.

- Adres: `https://www.deutschda.org/private/estate-wars` (oda: `/private/estate-wars/room/<oda>`)
- Klasik emlak oyunu mekanikleri, özgün şehir adları/kartlar/görseller (marka, logo, kart metni kopyası yok).
- Sunucu otoriter: zar, para, mülk, kira, kart hepsi sunucuda hesaplanır; telefonlar yalnızca niyet gönderir.

| Belge | İçerik |
|---|---|
| [GAME_RULES.md](GAME_RULES.md) | Tahta, ekonomi, tüm kurallar, kartlar, kira hesapları |
| [ARCHITECTURE.md](ARCHITECTURE.md) | Klasörler, motor, durum makinesi, istemci akışı |
| [DATABASE.md](DATABASE.md) | Tablolar, fonksiyonlar, CAS ve idempotency |
| [REALTIME.md](REALTIME.md) | İki telefon senkronu, yeniden bağlanma |
| [SECURITY.md](SECURITY.md) | Yetkilendirme, davet, hile önleme |
| [DEPLOYMENT.md](DEPLOYMENT.md) | Kurulum adımları (Supabase + Vercel) |
| [TEST_REPORT.md](TEST_REPORT.md) | Çalıştırılan testler ve sonuçları |
| [KNOWN_ISSUES.md](KNOWN_ISSUES.md) | Bilinen sınırlar ve sonraki adımlar |

## İki telefonla başlamak (Furkan + Gülben)

1. Furkan Chrome’da `/private/estate-wars` açar, adını yazar, piyon seçer → **Masayı kur**.
2. Lobide **Bağlantıyı paylaş** → bağlantıyı WhatsApp vb. ile Gülben’e gönderir (bağlantı tek kullanımlık).
3. Gülben bağlantıyı açar, adını yazar, piyon seçer → **Masaya otur**.
4. İkisi de **Hazırım** der, biri **Oyunu başlat**’a basar; ilk sırayı zar belirler.
5. Sayfa kapanırsa/telefon kilitlenirse aynı telefonda `/private/estate-wars` → **Devam eden oyunlar**.

## Yerel deneme

```bash
npm run build
node scripts/estate-local-server.mjs 4180     # bellek içi sunucu: http://localhost:4180/private/estate-wars
node scripts/estate-e2e.mjs http://localhost:4180   # iki tarayıcılı uçtan uca maç
```

## Yazı tipleri ve Türkçe harfler

Başlıklar Lilita One, ara başlıklar Fredoka, metin Nunito (Google Fonts). Lilita One ve Fredoka'da **Ğ ğ İ Ş ş** yok;
bu harfler başka bir yazı tipinden çizilip sırıtıyordu. `public/estate-wars/fonts/` içindeki küçük ek yazı tipleri
(`EW Display TR`, `EW Fredoka TR` 500/600/700, her biri ~1,5 KB) yalnızca bu beş harfi, her yazı tipinin kendi
harf ve işaretlerinden (S + çengel, G + kısa işaret, I + nokta) üretilmiş olarak taşır. CSS'te özgün ailenin hemen
ardından gelir (`'Lilita One', 'EW Display TR', …`); tarayıcı yalnızca eksik harfleri oradan alır ve dosya ancak sayfada
bu harfler varken iner (`unicode-range`). Lilita One'da kısa işaret (breve) olmadığından Ğ/ğ için Fredoka Bold'un
işareti büyütülerek kullanıldı. Lisans: SIL OFL 1.1 (`fonts/OFL.txt`); “Lilita” ayrılmış ad olduğu için değiştirilmiş
sürümün adı “EW Display TR”. Yeniden üretmek için (`pip install fonttools brotli`):

    python3 scripts/estate-fonts/build_tr_fonts.py LilitaOne-Regular.ttf "Fredoka[wdth,wght].ttf" public/estate-wars/fonts

Kaynak dosyalar: github.com/google/fonts → `ofl/lilitaone`, `ofl/fredoka`. Koruma: `tests/turkish-fonts.test.ts`.

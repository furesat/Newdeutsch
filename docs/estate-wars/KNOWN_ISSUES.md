# Bilinen sınırlar ve sonraki adımlar

- **Canlı kurulum**: migration ve `ESTATE_SERVER_SECRET` henüz üretimde değil (DEPLOYMENT.md). O zamana kadar canlı sitede `503`.
- **Cihaz değişimi**: koltuk anahtarı cihazda saklanır; başka bir telefon/tarayıcıdan aynı koltuğa dönmek için kurtarma kodu yok.
  (Sonraki adım: koltuk için isteğe bağlı “cihaz bağla” kodu.)
- **Açık artırma süresi**: sunucu saatli (15 sn, teklifte ≥ 10 sn). Kapanış yalnızca bir oyuncunun yoklamasında işlenir (sürekli çalışan işçi yok); masada kimse açık değilse artırma, biri yeniden bağlanana kadar açık kalır. Bağlantısı kopan oyuncu süre dolunca çekilmiş sayılır.
- **Bina kıtlığı açık artırması**: iki kişilik masaya göre basitleştirildi (son ev/otel ve rakip de kurabiliyorsa).
- **3–4 oyuncu**: veri modeli ve motor koltuk sayısından bağımsız; arayüz ve “herkese öde” zinciri iki kişiye göre ayarlı.
- **Realtime kanalı** herkese açık konu (bkz. SECURITY.md); yalnızca yenileme pingi taşır.
- **Dil**: oyun yalnız Türkçe (Deutsch da!'nın TR/DE/EN arayüz sözlüğünden bilerek ayrı; oyun kendi kopyasını taşır).
- **Gerçek cihaz testi** yapılmadı (yalnızca Chromium cihaz öykünmesi).

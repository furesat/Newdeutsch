# Güvenlik

- **Sunucu otoriter**: zar (CSPRNG), deste karıştırma, kira, para, sahiplik yalnız sunucuda. İstemcinin gönderdiği ekstra
  alanlar (ör. `dice`, `cash`) yok sayılır; eylem türü beyaz listede, gövde ≤ 8 KB.
- **Kimlik**: masayı kurana/katılana 32 baytlık rastgele oturum anahtarı verilir; sunucu yalnızca SHA-256 özetini saklar.
  Anahtar cihazın `localStorage`'ında (`estate-wars:sessions:v1`) durur. İsim ya da URL kimlik değildir.
- **Davet**: 32 baytlık rastgele, yalnızca özeti saklanır, **tek kullanımlık** (koltuk dolunca silinir). Bağlantıyı sonradan
  ele geçiren kişi koltuk alamaz. Ev sahibi yeni bağlantı oluşturabilir (eski geçersizleşir).
- **Oda erişimi**: her istek oda kimliği + oturum anahtarı ister; başka odanın anahtarıyla erişim 403.
- **Veritabanı**: tablolar API rollerine kapalı; fonksiyonlar sunucu sırrı (`ESTATE_SERVER_SECRET`, yalnız Vercel) olmadan çalışmaz.
  Servis rolü anahtarı kullanılmaz; tarayıcıya giden tek anahtar herkese açık publishable anahtardır.
- **Deste gizliliği**: istemci görünümünde destelerin yalnızca kart sayısı vardır.
- **Hız sınırı**: oda kurma/katılma IP başına dakikada 20 (örnek başına, en iyi çaba).
- **İndeksleme**: `estate-wars.html` `noindex, nofollow`; `/private/*` için `X-Robots-Tag`; sitemap'te yok; Deutsch da! menüsünde bağlantı yok.
  Gizli URL tek başına güvenlik değildir — erişim yukarıdaki anahtarlarla korunur.
- **Kişisel veri**: yalnızca oyuncu adı (≤ 18 karakter, kontrol karakterleri temizlenir). Sohbet/tepki kalıcı saklanmaz.
  Odalar 60 gün işlem görmezse silinir.
- **Bilinen sınır**: Realtime kanalı herkese açık bir konudur; konu adını bilen biri sahte “yeni sürüm” pingi veya tepki
  yayınlayabilir. Etkisi yalnızca fazladan yenileme / sahte emoji; oyun durumu değişmez.

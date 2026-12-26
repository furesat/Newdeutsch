# Otel işi videoları: iş emri

Bu klasörde 12 video senaryosu var: 3 konu, her biri 4 dilde.

| Konu | tr | en | es | de |
|---|---|---|---|---|
| Check-in ve check-out | eder-m05-l1 | en-eder-m05-l1 | es-eder-m05-l1 | de-eder-m05-l1 |
| Misafir şikâyeti | eder-m05-l2 | en-eder-m05-l2 | es-eder-m05-l2 | de-eder-m05-l2 |
| Oda temizliği | eder-m06-l1 | en-eder-m06-l1 | es-eder-m06-l1 | de-eder-m06-l1 |

Almanca cümleler, çeviriler, sahne sırası ve süre hazır ve denetlendi. **Eksik olan yalnız `TODO:` ile başlayan alanlar:** açıklama (`say`) ve çizim (`draw`). Araç: `singra_lesson_video` (Nous bağlantısı). `draft` kullanma, bu dersleri okuyamaz.

## Değiştirme
- Almanca metin, çeviri, sahne sırası, ders adı: olduğu gibi kalır. Hata görürsen düzeltme, sonunda raporda yaz.
- Gerçek otel, misafir, çalışan adı; saat, fiyat, iç kural ekleme.
- Repodaki kodu değiştirme. Pull request'i birleştirme.

## 1. `say` nasıl yazılır
`TODO:` satırı Türkçe bir yönergedir; videoya girmez. Yerine senaryonun `lang` dilinde doğal konuşma yaz. Dilleri birbirinden kelime kelime çevirme, her dilde o dilin konuşanına anlat.
- Uzunluk: kapak 2-3 cümle, `rule` 3-4 cümle, `mistake` 2-3 cümle, `quiz` 1 cümle, `recap` 1-2 cümle. Hiçbiri 400 karakteri geçmesin.
- Cümle başına bir fikir. Bir sebep ya da akılda kalan bir resim ver. Ekrandaki listeyi okuma.
- `tr`, `en`, `es`: içindeki Almanca kelime yıldız arasında: `Asıl fiil *haben* sona gider.` `de`: yıldız kullanma, çok kısa ve kolay A1-A2 cümleler yaz.
- Hitap: tr sen, en you, es tú, de du.
- Emoji, ok işareti ve uzun tire yok.

Örnek (tr, `mistake`): "*haben* burada yardımcı değil, asıl iş. Almancada asıl iş hep sona bırakılır. Türkçede de fiil sondadır, yani içinden geçen sıra zaten doğru."

## 2. `draw` nasıl yazılır
Her konunun çizimlerini **bir kez** yap, dört dilde aynısını kullan (sıra numarası aynı sahnede). 5 ile 12 çizgi, 100 x 100 alan, önce büyük şekil sonra ayrıntı. İnsan, yüz ve harf yok. Kurallar `action: guide` cevabında. `TODO` satırındaki tarif ne çizileceğini söyler. İki örnek:

Kabarık yastık:
`[{"d":"M 14 34 Q 50 22 86 34 Q 94 52 86 72 Q 50 84 14 72 Q 6 52 14 34 Z","fill":"white","w":4},{"d":"M 14 34 Q 24 42 26 52","color":"grey"},{"d":"M 86 34 Q 76 42 74 52","color":"grey"},{"d":"M 34 58 Q 50 64 66 58","color":"grey"}]`

Kimlik kartı:
`[{"d":"M 8 24 L 92 24 L 92 78 L 8 78 Z","fill":"sky","w":4},{"d":"M 16 34 L 40 34 L 40 66 L 16 66 Z","fill":"white"},{"d":"C 28 46 6","fill":"grey"},{"d":"M 18 64 Q 28 52 38 64","color":"grey"},{"d":"M 50 38 L 82 38","color":"blue"},{"d":"M 50 50 L 78 50"},{"d":"M 50 62 L 70 62"}]`

## 3. Sıra
1. `action: guide` oku. `action: list` ile bak: bu 12 dersten biri zaten `ready` ya da üretimdeyse onu yeniden yapma.
2. Önce tek video: `eder-m05-l1`. Dosyayı oku, `TODO` alanlarını doldur, içinde `TODO` kalmadığını kontrol et, `action: make` ile `script` olarak gönder. Verilen `id`'yi not al.
3. `status` ile `ready` olmasını bekle (yaklaşık 1 dakika), sonra `picture` ile bütün sahnelere bak.
4. Kontrol: çizim ilk bakışta anlaşılıyor mu, yazılar taşıyor mu, `TODO` görünüyor mu, süre 180 ile 360 saniye arasında mı? Hatalı sahneyi `change` ile düzelt, yeniden `make`. Aynı sahneyi en çok 3 kez dene, olmazsa hazır bir çizim adı kullan.
5. **Dur:** ilk videonun `picture` görüntüsünü ve yazdığın `say` metinlerini kullanıcıya göster, onayını bekle.
6. Onaydan sonra kalan 11 video. Kuyruk en çok 12 alır. Bir hizmet hatası ya da sınır mesajı gelirse dur ve kullanıcıya yaz; sürekli yeniden deneme.
7. Her videoya `picture` ile bakmadan göndermek yok. Hepsi hazır olunca `send` ile tek tek gönder; hepsi aynı pull request'te toplanır.
8. Birleştirme. Yalnız raporla.

## 4. Rapor
Kısa ve Türkçe: 12 satırlık tablo (ders, süre, durum), pull request bağlantısı, şüphe duyduğun cümleler, yapamadıkların.

# Estate Wars — dil desteği (TR / DE)

Oyun, öğrenme uygulamasının `src/i18n` sözlüğünden **ayrı** kendi metinlerini taşır: `src/features/estate-wars/i18n/`.

- `tr.ts` kaynak dildir; `de.ts` `Record<keyof typeof tr, string>` tipindedir — eksik ya da fazla anahtar `tsc`'yi kırar.
  `tests/i18n.test.tsx` ayrıca her Almanca metnin aynı `{yer tutucularını}` taşıdığını denetler.
- Seçim cihazda: `estate-wars:lang` (`tr` | `de`). İlk ziyarette uygulamanın dili izlenir (`deutschweg:ui-lang = de` → Almanca, aksi Türkçe).
  Anahtar: ana ekran, davet ve lobi üstünde, oyunda Ayarlar'da. `<html lang>` seçimi izler.
- React içinde `useT()` / `useLang()`; React dışında (şeritler, API hataları) `t()` o anki dili kullanır.
- Hazır sohbet cümleleri sunucuya beyaz listedeki **Türkçe** metinle gider; her oyuncu kendi dilinde görür (`phraseText`).
- Bot adları dile göre önerilir (ör. „Rechner Rudi“); oyuncu adı olarak kaydedildikten sonra değişmez.
- Para birimi ve basamak ayracı (₺1.500) iki dilde aynı.

## Fazlar

1. **Tamam** — altyapı, dil anahtarı ve tüm arayüz metinleri (ana ekran, davet, lobi, koltuklar, oyuncu rayı, eylem paneli,
   açık artırma, borç, hapis, tapu, mülkler, ticaret, ayarlar, oyun sonu, şeritler, hata ve erişilebilirlik metinleri).
2. **Sırada** — tahta ve kartlar: köşe/kare etiketleri (BAŞLA, HAPİS, Şans, Topluluk, Vergi…), deste etiketleri, grup adları,
   32 kartın başlık/metni (`engine/cards.ts`, `themes.ts` — yer adları aynı kalır). Almanca etiketler daha uzun: `scripts/estate-responsive.mjs`
   ile 9 genişlikte sığma denetlenmeli.
3. **Sırada** — oyun geçmişi ve kural metinleri: motor bugün günlüğü ve borç/kural gerekçelerini Türkçe metin olarak kaydediyor
   (iki oyuncu farklı dil seçebilir). Günlüğe yapılandırılmış anahtar + parametre eklenmeli, eski kayıtlar metin olarak gösterilmeli;
   `animations/banners.ts` metin eşleştirmesi yerine bu anahtarlara geçmeli. Sunucu hata mesajları için kod → metin eşlemesi.
4. İsteğe bağlı — İngilizce (`en.ts`, aynı tip).

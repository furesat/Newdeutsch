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
2. **Tamam** — tahta ve kartlar (`i18n/board.ts`): köşe/deste etiketleri, kare adları ve kısaltmaları, grup adları, 32 kartın başlık/metni
   (`cardTitle.*` / `cardText.*`, hedef kare `{tile}` ile seçili haritanın adıyla). Motor, kayıtlı oyun ve günlük Türkçe adları korur; dizin/fiyat/kural değişmez.
   Yalnız yer adları aynı kalır; genel sözcükler çevrilir (Kars Çarşısı → Kars-Basar, Graz Saat Kulesi → Grazer Uhrturm, Viyana → Wien).
   Köşe sözcükleri en uzun sözcüğe göre küçülür; `scripts/estate-responsive.mjs` 9 genişlik × 4 haritayı Almanca da denetler (köşe + deste taşması dahil).
3. **Tamam** — oyun geçmişi, kural ve sunucu metinleri (`engine/messages.ts`): motor her günlük satırına `msg` (anahtar + parametre)
   ekler, `text` aynı Türkçe metin olarak kalır (eski istemciler, kayıtlar). Borç/iflas nedeni `why`, kural kontrolleri `Check.msg`,
   kural hataları `RuleError.msg`, sunucu yanıtları `{ error, msg }`. İstemci `i18n/messages.ts` ile okuyanın dilinde gösterir
   (`{name:loc}` / `{to:dat}` yalnız Türkçe hâl ekleri); anahtarı olmayan eski satırlar eskisi gibi Türkçe kalır. Şeritler (`banners.ts`)
   anahtara bakar, eski satırlarda Türkçe metne. Almanca: `i18n/deMessages.ts` (anahtarlara göre tipli).
4. İsteğe bağlı — İngilizce (`en.ts`, aynı tip).

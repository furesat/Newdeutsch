# Test raporu (2026-10-26)

| Komut | Sonuç |
|---|---|
| `npx vitest run src/features/estate-wars` | 74 / 74 geçti (motor 18, ekonomi 40, servis 12, kabuk 4) |
| `npm test` (tüm repo) | 169 dosya / 1288 test geçti |
| `npm run lint` (`tsc -b`) | geçti |
| `npm run validate:vocabulary` | geçti |
| `npm run build` | geçti (ana paket uyarısı önceden de vardı; oyun ayrı parçada ~95 KB) |
| `node scripts/estate-e2e.mjs` (iki Chromium, iPhone 13) | 19 / 19 kontrol geçti |
| SQL (`0006_estate_wars.sql`) PGlite üzerinde | geçti |

## Kapsanan senaryolar

Motor/ekonomi: tahta dağılımı ve kira tabloları; 32 kart; lobi (3. oyuncu ve aynı piyon reddi), hazır olmadan başlamama,
açılış zarı beraberliği; zarın 1–6 aralığı; normal hareket; Başlangıç'tan tek ödeme; çift → ek zar, tur bitirme engeli;
üçüncü çift → hapis; Hapse Gir karesi; hapis cezası, kart, çiftle çıkış (ek zar yok), üçüncü başarısız deneme, hapisteyken kira;
satın alma, yetersiz bakiye; açık artırma (iki taraf, teklif yok, nakit üstü teklif, en yüksek çekilemez, eski teklif yeniden doğrulama);
kira (temel, grup 2×, evli, otelli, ipotekli, gar 25–200 ve 2× kart, şirket ×4/×10 ve kart ×10), kira istatistiği;
dengeli inşaat, otel dönüşümü, dengeli satış, oteli eve çevirmek için 4 ev şartı, grup tasfiyesi, ev stoku bitince,
son ev açık artırması, ipotekli grupta inşaat engeli; ipotek / kaldırma (%10), binalı grupta ipotek engeli, ipotekli mülk devri (%10 + karar);
takas (para+mülk, karşı teklif ve eski revizyon reddi, geçersiz teklifler, sonradan değişen mülk, hapis kartı);
vergi, para kartları, Başlangıç'tan geçen hareket kartı, zincirleme geri git → Topluluk, hapis kartları, en yakın gar/şirket,
onarım, her oyuncudan al / her oyuncuya öde; borç → ipotekle ödeme, gereksiz iflasın reddi, oyuncuya ve bankaya iflas,
pes etme, oyun sonu ve kazanan, servet hesapları; görünümde deste sırasının gizlenmesi.

Servis: kimlik/özet/zar dağılımı; oda kurma ve katılma, tek kullanımlık davet; snapshot'ta token olmaması; yetkisiz ve başka oda erişimi;
davet yenileme yetkisi; istemciden gelen zar/para alanlarının yok sayılması; tekrarlanan komutun bir kez uygulanması;
eski sürümlü komutun güncel durumda yeniden doğrulanması, gelecekteki sürümün reddi; kural ihlalinde 422 ve durum değişmemesi;
eşzamanlı komutların sırayla uygulanması; tepki doğrulama; Supabase RPC çağrı biçimi.

Uçtan uca (iki ayrı tarayıcı bağlamı, kuyruklanmış zarlar): oda kurma → davet → katılma → kullanılmış davet reddi →
hazır/başlat → satın alma (iki ekranda aynı bakiye) → açık artırma → takas → üç ev → çift + ikinci zar → ağ kopması +
sayfa yenileme → rakip çevrim dışıyken hamle ve geri gelince yakalama → ipotek → pes etme → kazanan iki ekranda →
sonuç ekranı yenilemeden sonra da açık. Sayfa hatası yok.

Görsel kontrol (Chromium ekran görüntüleri): 390×844, 375×667, yatay iPhone (750×342), 1440×900; menü, lobi, tahta,
kart açılışı, satın alma, açık artırma, takas, tapu, sonuç ekranı.

## Test edilmeyenler

- Canlı Supabase (migration + sır üretim projesine uygulanmadı; onay bekliyor), canlı Realtime yayını.
- Gerçek iPhone/Android cihaz (Safari, ses kilidi, ana ekran).

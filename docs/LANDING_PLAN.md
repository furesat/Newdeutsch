# Deutsch da! — Tanıtım (landing) sayfası planı

## Amaç
`https://www.deutschda.org/` ilk kez gelen ziyaretçiye ve arama motorlarına uygulamayı TR/DE/EN anlatır,
tek bir net eyleme yönlendirir: **Başla** (hesap / misafir girişi ya da başlangıç ayarları).
Uygulamayı zaten kullanan kişi `/` adresinde eskisi gibi kendi ana sayfasını görür.

## Nerede görünür
| Durum | `/` | `/welcome` |
|---|---|---|
| Oturum yok (Supabase açık) | Landing | Landing |
| Başlangıç ayarları yapılmamış ilk ziyaret | Landing | Landing |
| Ayarları yapılmış kullanıcı | Uygulama ana sayfası | Landing |
| iOS uygulama kabuğu | Uygulama (landing atlanır) | Landing |

- Landing, uygulama düzeninin (yan menü, alt sekmeler) dışında tam sayfa açılır.
- "Başla" → `/onboarding`; oturum gerekiyorsa giriş ekranı kendiliğinden açılır.
- "Zaten hesabım var" → giriş ekranı (oturum varsa uygulama).

## Bölümler (tek H1, sıralı H2)
1. **Üst çubuk:** işaret + "Deutsch da!" yazı logosu, dil seçici (Türkçe · Deutsch · English), "Giriş".
2. **Hero:** H1 + alt metin + "Başla" / "Nasıl çalışır?" + büyük görsel.
3. **Kimin için:** Avusturya, Almanya ya da İsviçre'de yaşayan / yaşayacak Türkçe konuşanlar: iş, sınav, günlük hayat.
4. **Neler var (6 kart):** A1–A2–C1 dersleri · Konuşma laboratuvarı · Sınav provası (Goethe A1/A2 biçiminde özgün denemeler) · Şarkılarla Almanca · Akıllı tekrar, Hata Defteri, Artikel antrenörü · Yolda Almanca (eller serbest dinleme).
5. **Nasıl çalışır (3 adım):** hedefini seç → günlük planın → konuş, tekrar et, ilerle.
6. **Gizlilik:** ilerleme önce cihazında; bulut yedeği isteğe bağlı; ses kayıtları cihazda; misafir modu.
7. **SSS (5 soru):** seviyeler · hesap gerekli mi · telefonda çalışır mı · sınavlar resmî mi · hangi dilde açıklama.
8. **Son çağrı + alt bilgi:** Başla, sayfa bağlantıları (Müfredat, Sözlük, Sınav, Müzik), bağımsızlık notu.

## Dürüstlük kuralları
- Fiyat, kullanıcı sayısı, başarı oranı, resmî onay yazılmaz (bilinmiyor → yazılmaz). "Ücretsiz" de yazılmaz (fiyatlandırma kararı yok).
- "Goethe-Institut ile bağlantılı değildir; denemeler biçim olarak örnek alınmış özgün materyaldir."
- Yalnızca uygulamada gerçekten olan özellikler anlatılır.

## SEO
- Dil başına ayrı başlık + açıklama (pageMeta), tek H1, OG/Twitter (mevcut).
- Canonical: `https://www.deutschda.org/`; hreflang `?lang=tr|de|en` + `x-default` (index.html'de statik, sayfada dinamik).
- JSON-LD: `WebSite` + `FAQPage` (yalnızca sayfada görünen SSS).
- Sitemap: kök adres + dil alternatifleri. `/welcome` canonical'ı köke gider (yinelenen içerik yok).

## Görseller
Şimdilik mevcut sahne görselleri kullanılır; tek dosyada (`src/features/landing/images.ts`) toplanır.
İstenen yeni görseller: `docs/LANDING_IMAGES.md`. Görseller gelince yalnızca o dosya değişir.

## Teknik
- `src/pages/Landing.tsx` (lazy), metinler `src/features/landing/copy.ts` (tr/de/en, aynı anahtarlar, testle korunur).
- Mevcut Tailwind tokenları, `Button`, `Card`, `SceneImage`, `BrandMark`/`BrandWordmark`; yeni bağımlılık yok.
- Erişilebilirlik: semantik bölümler, `<details>` SSS (klavye ile açılır), görsellerde anlamlı alt metin, odak halkaları, mobil öncelikli.

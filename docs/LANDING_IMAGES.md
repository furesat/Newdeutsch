# Deutsch da! — Landing için istenen görseller

**Durum (2026-10-11): v2 seti (1–7) hazır ve bağlı.** Orijinaller `docs/image-originals/landing/` (PNG), sitede `public/images/landing/` (hero/how 1400×933, cta 1600×1067, kartlar 720×720 WebP; og.jpg 1200×630). Yeni bir görsel = orijinali docs'a koy, WebP üret, yalnızca `src/features/landing/images.ts` güncelle.

## Genel stil (hepsi için)
- **Her görsel farklı mevsim, saat ve renk dünyasında** (v1'deki gibi hepsi pembe-lavanta gün batımı olmasın — tekrar eder ve yapay zekâ ürünü olduğu belli olur). Marka rengi fotoğraflara zorlanmaz; sayfa rengini kendisi taşır.
- Gerçekçi, belgesel tarzı fotoğraf (35 mm film görünümü, doğal ışık, küçük kusurlar, sıradan insanlar ve mekânlar); illüstrasyon ya da reklam pozu değil.
- Görselde **yazı, logo, marka, okunabilir tabela yok** (metni sayfa kendisi yazar; üç dilde değişir).
- İnsan varsa: doğal, samimi, kameraya poz vermeyen; yüzler merkeze yakın (dar kırpmada kesilmesin).
  Kişisel referans fotoğrafları `public/` içine konmaz.
- Teslim: PNG orijinal (ChatGPT 1536×1024 / 1024×1024 yeterli) `docs/image-originals/landing/` içine; ben WebP’ye çevirip kırparım. Hazır promptlar (v2): `docs/LANDING_IMAGE_PROMPTS.md`.

## Liste

| # | Dosya adı (önerilen) | Nerede | Oran / en az boyut | İçerik |
|---|---|---|---|---|
| 1 | `hero.webp` | En üst, başlığın yanında (mobilde altında) | 5:4 · 2000×1600 | Avusturya'da göl kenarı bir kasaba, akşam ışığı. Önde, sırtı ya da yarım profili dönük genç bir kişi telefonuna bakıp gülümsüyor (kulaklık takılı olabilir). Sakin, umutlu, "burada başlıyorum" hissi. |
| 2 | `how.webp` | "Nasıl çalışır?" bölümünün yanında | 4:3 · 1800×1350 | Taş basamaklı bir patika dağa doğru kıvrılıyor (A1'den C1'e yolculuk mecazı). Basamaklarda yazı olmasın. Gün batımı. |
| 3 | `cta.webp` | En alttaki "Bugün ilk dersini yap" bandı | 21:9 · 2400×1030 | Tren peronu ya da tren camından Alp manzarası, sabah ışığı; solda sakin/karanlık alan (üstüne beyaz yazı gelecek). |
| 4 | `og.png` | Paylaşım önizlemesi (WhatsApp, Facebook, X) | 1200×630 (tam bu boyut) | Hero ile aynı sahnenin geniş hâli; sağ tarafta boş, sade alan. Yazıyı ben üstüne eklerim (TR) — ya da yazısız bırakın. |
| 5 | `feature-speak.webp` (isteğe bağlı) | Özellik kartları (ileride) | 1:1 · 1200×1200 | Kafede/otel resepsiyonunda biriyle konuşan kişi, eli hafif hareketli; sıcak iç mekân ışığı. |
| 6 | `feature-exam.webp` (isteğe bağlı) | Özellik kartları (ileride) | 1:1 · 1200×1200 | Masada defter, kalem, kulaklık ve tablet; pencereden dağ manzarası. Kağıtlarda okunur yazı olmasın. |
| 7 | `feature-music.webp` (isteğe bağlı) | Özellik kartları (ileride) | 1:1 · 1200×1200 | Göl kenarında bankta kulaklıkla müzik dinleyen kişi, gün batımı. |

Öncelik: **1, 2, 3, 4** (sayfa bunlarla tamamlanır). 5–7 sonradan kartlara küçük görsel eklemek için.

## Alt metinler (benim tarafımdan, üç dilde eklenecek)
Görseller gelince her biri için TR/DE/EN alt metni `copy.ts` içinde yazılır; dekoratif olanlar boş alt ile kalır.

## Uygulama ekranları (screens/)
`public/images/landing/screens/<home|lesson|speak|exam>-<tr|de|en>.webp` (540×1170) gerçek uygulamadan çekilir, örnek profil "Lena"
(gerçek kişi adı yok). Arayüz değişince yeniden çek: `npm run build && npx vite preview --port 4173` → `node scripts/landing-screens.mjs 4173`.
Sayı bandı (`src/features/landing/stats.ts`) alt sınırdır; `src/test/landing.test.tsx` gerçek içerikten az olmadığını denetler.

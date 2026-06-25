# DeutschWeg A1 🇦🇹

> Avusturya'ya giden yolda **sıfırdan A1'e** götüren, Türkçe anlatımlı, mobil öncelikli ve çevrimdışı çalışabilen bir Almanca öğrenme uygulaması.

Hedef kullanıcı: ana dili Türkçe, Avusturya'da yerleşmek ve üniversite okumak isteyen biri. Arayüz Türkçe, öğretilen dil Almanca (her örnekte Türkçe çeviri + okunuş). Tüm içerik `A1 Almanca Egitim Paketi.md` dosyasından (single source of truth) türetilmiştir.

## ✨ Özellikler

- **15 modül** (Temeller + 14 tematik modül), her biri alt derslerle: kelime, dil bilgisi, diyalog, alıştırma, 🇦🇹 Avusturya notu, hatırlatma kartları ve mini görev.
- **Bloklu ders oynatıcı** — kelime/dil bilgisi/diyalog/okuma/kültür/kart/görev blokları, satır satır TTS telaffuz, artikel renk kodu (der/die/das).
- **8 alıştırma tipi**: boşluk doldurma, çoktan seçmeli, eşleştirme, çeviri, sıralama, diyalog tamamlama, doğru/yanlış, dikte — anında geri bildirim, yazım toleransı (umlaut/ß, büyük-küçük harf), yanlışları tekrar sorma.
- **SRS (aralıklı tekrar)** — SM-2 türevi algoritma; tamamlanan derslerin kelimeleri otomatik kart havuzuna eklenir.
- **Sınav provası** — ÖSD/Goethe A1 formatında 4 bölüm: Hören (TTS), Lesen, Schreiben (öz-değerlendirme), Sprechen (mikrofon destekliyse).
- **Gamification** — XP, günlük seri (🔥), seviyeler, rozetler, kutlama animasyonları + konfeti.
- **Müfredat haritası** — dikey "yolculuk" patikası, modül kilit/aç sistemi (modül testini geçince sonraki açılır).
- **Sözlük & Dil Bilgisi Referansı** — aranabilir kelime bankası (favoriler) ve A1 dil bilgisi referansı.
- **Telaffuz** — Web Speech API ile her Almanca metin dinlenebilir; `de-AT` (Avusturya) sesi tercih edilir.
- **PWA** — yüklenebilir, çevrimdışı çalışır; tüm ilerleme IndexedDB'de (Dexie) saklanır.
- **Karanlık mod, responsive, erişilebilir** (klavye, aria, `prefers-reduced-motion`), JSON yedekle/geri yükle.

## 🧱 Teknoloji

Vite · React · TypeScript (strict) · Tailwind CSS · Framer Motion · Zustand · Dexie (IndexedDB) · React Router · Web Speech API · vite-plugin-pwa · Vitest.

## 🚀 Kurulum & Çalıştırma

```bash
npm install
npm run dev        # geliştirme sunucusu
npm run build      # üretim derlemesi (tsc + vite, dist/)
npm run preview    # derlemeyi yerelde sun
npm test           # birim testler (Vitest)
```

## 📁 Proje Yapısı

```
src/
  content/        # md → tipli TS içerik (foundations, grammar, vocab, exam, modules/m01..m14, course)
  features/
    lesson/       # ders blok bileşenleri
    exercise/     # alıştırma motoru (8 tip + player)
  components/     # UI primitives, layout, ikon registry, hata sınırı, kutlama
  pages/          # ekranlar (Dashboard, Curriculum, Lesson, Review, Exam, ...)
  lib/            # srs, answer (cevap toleransı), tts, db (Dexie), cards, gamification, utils
  store/          # Zustand global state (ilerleme + ayarlar)
  types/          # content & progress tipleri
```

## 📝 İçerik Nasıl Güncellenir?

İçerik tamamen `src/content/` altındaki tipli TS dosyalarındadır. Bir modülü düzenlemek için `src/content/modules/mXX.ts` dosyasını aç; `Module` tipine (bkz. `src/types/content.ts`) uygun şekilde kelime/dil bilgisi/diyalog/alıştırma/test ekle. Yeni modül eklersen `src/content/course.ts` içindeki `COURSE.modules` dizisine dahil et. Kaynak müfredat: `A1 Almanca Egitim Paketi.md`.

## 🌐 Deploy

**Vercel (önerilen):** Repo `vercel.json` ile gelir — framework `vite`, build `npm run build`, çıktı `dist`, ve SPA için rewrite kuralı (statik dosyalar/`assets` hariç tüm yollar `index.html`'e gider). Vercel'e bağla ve dağıt; başka yapılandırma gerekmez.

**Netlify (alternatif):** Repo ayrıca `netlify.toml` içerir (aynı build + SPA redirect).

---

**Viel Erfolg! Du schaffst das.** 🇦🇹

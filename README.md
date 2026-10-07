# Deutsch da! A1 🇦🇹

> Avusturya'ya giden yolda **sıfırdan A1'e** götüren, Türkçe anlatımlı, mobil öncelikli ve çevrimdışı çalışabilen bir Almanca öğrenme uygulaması.

Hedef kullanıcı: ana dili Türkçe, Avusturya'da yerleşmek ve üniversite okumak isteyen biri. Arayüz Türkçe, öğretilen dil Almanca (her örnekte Türkçe çeviri + okunuş). Tüm içerik `A1 Almanca Egitim Paketi.md` dosyasından (single source of truth) türetilmiştir.

## ✨ Özellikler

- **15 modül** (Temeller + 14 tematik modül; uygulamadaki `COURSE.modules` sayısıyla uyumlu), her biri alt derslerle: kelime, dil bilgisi, diyalog, alıştırma, 🇦🇹 Avusturya notu, hatırlatma kartları ve mini görev.
- **Bloklu ders oynatıcı** — kelime/dil bilgisi/diyalog/okuma/kültür/kart/görev blokları, satır satır TTS telaffuz, artikel renk kodu (der/die/das).
- **8 alıştırma tipi**: boşluk doldurma, çoktan seçmeli, eşleştirme, çeviri, sıralama, diyalog tamamlama, doğru/yanlış, dikte — anında geri bildirim, yazım toleransı (umlaut/ß, büyük-küçük harf), yanlışları tekrar sorma.
- **SRS (aralıklı tekrar)** — SM-2 türevi algoritma; tamamlanan derslerin kelimeleri otomatik kart havuzuna eklenir.
- **Sınav provası** — ÖSD/Goethe A1 formatında 4 bölüm: Hören (TTS), Lesen, Schreiben (öz-değerlendirme), Sprechen (mikrofon destekliyse).
- **Gamification** — XP, günlük seri (🔥), seviyeler, rozetler, kutlama animasyonları + konfeti.
- **Müfredat haritası** — dikey "yolculuk" patikası, modül kilit/aç sistemi (modül testini geçince sonraki açılır).
- **🎵 Müzik ile Almanca** — şarkı sözleriyle öğrenme ekranı (alt menüde ayrı sekme):
  - **Karaoke sözler** — tam sözler `public/songs/lyrics.txt`'ten okunur (bölüm başlıklarıyla), **kelimeye dokununca anlamı** çıkar, **🎤 mikrofonla söyle → telaffuz puanı** alırsın, satır başına telaffuz (TTS).
  - **Gerçek karaoke senkronu** — *Senkronize et* moduyla şarkı çalarken her satıra dokunarak zaman damgalarını kaydedersin; sonrasında otomatik takip gerçek zamanı kullanır (kayıt yoksa tahmini kaydırma).
  - **Oynatıcı** — **çalma hızı** (0.5×–1.25×), **satır tekrarı** (bir dizeyi döngüye al), satır numarasına dokununca oradan dinleme.
  - **Kelimeler** — şarkıya özel kelime hazinesi; tek dokunuşla **SRS tekrar destesine ekleme** + favori.
  - **Alıştırma** — sözlerden üretilen **boşluk doldurma**, **kelime eşleştirme** ve **çeviri**; tamamlayınca **"şarkı bitirme" rozeti** + XP.
- **🎓 C1 Almanca (İleri seviye)** — Müfredat ekranındaki **A1 / C1 seviye seçici** ile erişilir. 14 modüllük C1 müfredatı (`public/c1/modules.md` dosyasından çalışma zamanında okunur): her modül Lektion'lara bölünür (C1 kelime/Redemittel tabloları, dil bilgisi-strateji, diyalog, okuma, alıştırma) + modül testi. Almanca örneklerde 🔊 telaffuz, ders tamamlama (+XP), önceki/sonraki gezinme. İçeriği güncellemek için yalnızca `public/c1/modules.md` düzenlenir.
- **Sözlük & Dil Bilgisi Referansı** — aranabilir kelime bankası (favoriler) ve A1 dil bilgisi referansı.
- **Telaffuz** — Azure Speech ile gerçek ses tabanlı Pronunciation Assessment: genel telaffuz, doğruluk, akıcılık, tamamlama, kelime ve fonem puanları. Azure yoksa eski cihaz/Web Speech kelime-eşleşme motoruna düşer. TTS tarafında `de-AT` sesi tercih edilir; değerlendirme Azure'un Almanca modelinde `de-DE` ile yapılır.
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

### 🎵 Yeni şarkı eklemek

Sözlerin **tam metni kaynak koda gömülmez**; tek bir `public/songs/lyrics.txt` dosyasından çalışma zamanında okunur (bkz. `src/features/music/lyrics.ts`).

1. mp3 dosyasını `public/songs/` altına koy (temiz, küçük harf-tireli bir ad ver; ör. `mein-lied.mp3`).
2. Tam sözleri `public/songs/lyrics.txt` içine `[Songtext zu „Mein Lied"]` başlığıyla ekle. `[Refrain]`, `[Strophe 1]` gibi bölüm başlıkları korunur; Genius dışa aktarımındaki artıklar (öneriler, "Embed", bilet satırları) otomatik ayıklanır.
3. `src/content/songs.ts` içindeki `SONGS` dizisine bir kayıt ekle: `audio: '/songs/mein-lied.mp3'`, `lyricsTitle` (yukarıdaki başlıkla **eşleşmeli**), `glossary` (dokununca çeviri için kelime→anlam — alıştırmalar da bundan üretilir), `vocab`, `grammar`. Şarkı otomatik olarak Müzik sekmesinde listelenir; boşluk/eşleştirme/çeviri alıştırmaları ve karaoke kendiliğinden çalışır.
4. **Gerçek karaoke zaman damgaları:** uygulama içinde şarkıyı aç → *Senkronize et* → çalarken her satıra dokunarak zamanları kaydet (cihazda saklanır). Kayıt yoksa süreye göre **tahmini** kaydırma kullanılır.

## ☁️ Bulut Senkronizasyonu (Supabase — opsiyonel, şimdilik girişsiz)

Uygulama tamamen çevrimdışı çalışır (IndexedDB/Dexie). Supabase yapılandırılırsa, ilerleme + ayarlar + SRS kartları **opsiyonel olarak buluta yedeklenir** ve cihaz açılışında geri yüklenir. Bu MVP yedekleme akışı tam hesap sistemi yerine cihaz + profil bazlıdır; kalıcı hesap/giriş deneyiminin yerini tutmaz. **Şimdilik kullanıcı adı/şifre (auth) yoktur:** her cihaz, `localStorage`’da saklanan rastgele bir **device id** ile tanınır; her yerel profil ise değişmeyen **profile id** ile ayrı bulut satırına yazılır. Profil adı yalnızca görüntü etiketidir; ad değişse bile kayıt kimliği değişmez.

Profil kapsamı:
- Her profilin ilerlemesi, rozetleri, quiz sonuçları, kayıtlı kelimeleri, favorileri, aktif seviyesi ve SRS kartları ayrı saklanır.
- Örn. “Gülben” profilindeki kelime/SRS/progress kaydı “Furkan” profiline yazılmaz.
- Son-yazan-kazanır mantığı profil başına uygulanır.

Kurulum:
1. Supabase SQL editöründe `supabase/migrations/0001_device_state.sql` dosyasını çalıştır (legacy `device_state` + profil kapsamlı `device_profile_state` tabloları ve RLS).
2. Ortam değişkenlerini ayarla. Vite `VITE_SUPABASE_URL` / `VITE_SUPABASE_ANON_KEY` bekler; ancak build (`vite.config.ts`) **mevcut Vercel değişkenlerini de kabul eder**: `SUPABASE_URL` / `NEXT_PUBLIC_SUPABASE_URL` ve `SUPABASE_ANON_KEY` / `NEXT_PUBLIC_SUPABASE_ANON_KEY` / `*_PUBLISHABLE_KEY`. Yani Vercel’de zaten ekli olanlar yeniden adlandırma gerektirmeden çalışır.
3. Yeniden deploy et. **Ayarlar → Bulut Yedekleme** bölümünde aktif profil, durum ve son eşitleme görünür.

> ⚠️ Güvenlik notu: Auth olmadığı için RLS politikaları anonim erişime izin verir; veriler anon anahtarı bilen biri için teknik olarak erişilebilirdir (device id rastgele UUID). Bu **geçici**dir — giriş eklendiğinde politikalar `auth.uid()` ile daraltılmalıdır. Client kodunda service-role key kullanılmaz.

Kısa işletim notu: `docs/CLOUD_SYNC.md`.

## 🌐 Deploy

**Vercel (önerilen):** Repo `vercel.json` ile gelir — framework `vite`, build `npm run build`, çıktı `dist`, ve SPA için rewrite kuralı (statik dosyalar/`assets` hariç tüm yollar `index.html`'e gider). Vercel'e bağla ve dağıt; başka yapılandırma gerekmez.

**Netlify (alternatif):** Repo ayrıca `netlify.toml` içerir (aynı build + SPA redirect).

---

**Viel Erfolg! Du schaffst das.** 🇦🇹


<!-- vercel-redeploy-trigger -->


## C1 aktif eğitim

Kapitel 1: üç ayrıntılı ders, 15 aktif alıştırma ve üç kapanış görevi. Okuma/dinleme soruları, serbest cevap, canlı konuşma ve geliştirilmiş ikinci cevap içerir. [Kapsam, çalışma düzeni ve sonraki Kapitel planı](docs/C1_ACTIVE_COURSE.md).

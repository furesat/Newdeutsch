# AGENTS.md — Newdeutsch Proje Kılavuzu

## Proje Özeti
Newdeutsch / DeutschWeg A1, Türkçe açıklamalı Almanca öğrenme uygulamasıdır. React + Vite + TypeScript ile geliştirilmiş PWA yapısında çalışır. İçerik modülleri, kelime çalışmaları, sınav, müzikle öğrenme, SRS tekrarları ve yerel/senkron ilerleme özellikleri içerir.

## Teknoloji ve Komutlar
- Paket yöneticisi: `npm` (`package-lock.json` mevcut).
- Geliştirme: `npm run dev`
- Tip kontrolü / lint eşdeğeri: `npm run lint`
- Test: `npm test`
- Üretim derlemesi: `npm run build`

## Önemli Dizinler
- `src/content/`: Kurs, modül, kelime, gramer ve şarkı meta içerikleri.
- `src/content/modules/`: A1 modülleri (`m00`–`m14`).
- `src/content/modules/c1/`: C1 modülleri (`c1m01`–`c1m14`) — otomatik üretilir, elle düzenleme.
- `src/pages/`: Uygulama sayfaları; müzik çalışma ekranı `SongStudy.tsx` içindedir.
- `src/features/music/`: Şarkı sözleri, satır çevirileri, ses oynatıcı, senkron ve alıştırma yardımcıları.
- `public/songs/`: MP3 dosyaları, `lyrics.txt` tam söz dosyası ve `translate` satır satır Türkçe çeviri dosyası.
- `scripts/`: İçerik üreticileri (örn. `gen-c1-content.mjs`).
- `src/test/`: Vitest testleri.

## Seviye / Kurs Sistemi (A1 + C1)
- Birden çok seviye `src/content/course.ts` içindeki `COURSES` kayıt defterinde tutulur (`A1`, `C1`).
- Aktif seviye `Settings.level` alanından gelir; `course.ts` içindeki `setActiveLevel`/`getActiveCourse`
  store tarafından `hydrate` ve `setSettings` sırasında ayarlanır (db.ts'teki `activeProfileId` kalıbına benzer).
- Seviye değişimi **Ayarlar → Seviye** bölümündeki anahtardan yapılır.
- Sayfalar `getActiveCourse()` / `getDictionary()` kullanır ve `settings.level`'i bağımlılık olarak izler.
- İlerleme (`Progress`) tek profilde paylaşılır; modül/ders kimlikleri seviyeye göre benzersizdir
  (A1: `m01-l1`, C1: `c1m01-l1`) böylece çakışmaz. Her seviyenin ilk modülü `ensureStarterUnlocks` ile açık tutulur.
- C1 sınav provası `src/content/exam.ts` içinde `EXAM_C1`; `getExam(level)` ile seçilir.

## C1 İçerik Üretimi
- C1 modülleri `C1_Almanca_Modul_Derinlestirilmis.md` kaynağından üretilir.
- Yeniden üretmek için: `node scripts/gen-c1-content.mjs "C1_Almanca_Modul_Derinlestirilmis.md" "src/content/modules/c1"`
- Üretici; Redemittel tablosu → vocab, strateji+sık hatalar → grammar, okuma metni → reading,
  KARTLAR ve alıştırmalar → flashcards, Avusturya notu → culture, mini görev → task bloklarına eşler;
  modül testini (otomatik notlu çoktan seçmeli) modül kelimelerinden kurar.
- İçeriği elle değil, üreticiyi güncelleyerek değiştir.

## Bulut Öncelikli (Cloud-First) Senkron
- Artık offline-first değil **cloud-first**: bulut (Supabase) birincil kaynaktır, Dexie yerel önbellektir.
- `reconcileOnStartup` başlangıçta bulutu otoriter kabul eder; yalnızca buluta gönderilmemiş yerel
  düzenlemeler (`localUpdatedAt > lastPushedAt`) ve daha yeniyse korunur (last-write-wins).
- Çevrimdışıyken yerel önbellekle çalışır; `hydrate` yavaş ağ için kısa bir zaman aşımıyla yarışır.

## Müzik Özelliği Notları
- Tam şarkı sözleri kaynak koda gömülmez; `public/songs/lyrics.txt` dosyasından çalışma zamanında okunur.
- Satır çevirileri `public/songs/translate` içinde slug anahtarlarına göre tutulur.
- `parseLyricTranslations` hem tırnaklı (`'tage-wie-diese'`) hem tırnaksız (`wunder`) slug anahtarlarını okuyabilmelidir.
- Yeni şarkı eklerken:
  1. MP3 dosyasını `public/songs/` altına ekle.
  2. Sözleri `lyrics.txt` içine `[Songtext zu „Başlık“]` başlığıyla ekle.
  3. `src/content/songs.ts` içindeki `SONGS` dizisine meta veriyi ekle.
  4. `public/songs/translate` içine şarkı slug’ı için satır sayısı söz satırlarıyla eşleşen Türkçe çeviri dizisini ekle.
  5. `src/test/songs.test.tsx` bütünlüğüyle çeviri/söz sayısını kontrol et.

## Kod Stili
- TypeScript ve React fonksiyonel bileşenleri kullanılır.
- Import etrafına try/catch koyma.
- Var olan Tailwind utility ve UI primitive kalıplarını koru.
- İçerik metinlerinde Türkçe kullanıcı deneyimini önceliklendir.

## SEO ve Sitemap
- Bu proje SPA/PWA olarak yapılandırılmıştır; şu anda repo içinde statik `sitemap.xml` yoktur.
- Yeni herkese açık, indekslenebilir route/sayfa eklendiğinde `public/sitemap.xml` oluşturmayı veya güncellemeyi değerlendir.
- Sayfa başlığı, açıklama ve erişilebilir link metinleri SEO açısından anlaşılır olmalıdır.

## Sonraki Yapay Zeka İçin Kontrol Listesi
- Değişiklikten önce `git status --short` ile mevcut çalışma ağacını incele.
- AGENTS.md kapsam talimatlarını tekrar oku.
- Müzik çevirilerinde satır sayısı uyumsuzluğu varsa önce parser ve `public/songs/translate` dosyasını kontrol et.
- Her görev sonunda AGENTS.md dosyasını güncel proje kılavuzu olarak gözden geçir.
- Her görev sonunda sitemap gereksinimini kontrol et; yeni public sayfa yoksa bunu finalde belirt.

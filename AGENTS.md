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
- `src/pages/`: Uygulama sayfaları; müzik çalışma ekranı `SongStudy.tsx` içindedir.
- `src/features/music/`: Şarkı sözleri, satır çevirileri, ses oynatıcı, senkron ve alıştırma yardımcıları.
- `public/songs/`: MP3 dosyaları, `lyrics.txt` tam söz dosyası ve `translate` satır satır Türkçe çeviri dosyası.
- `src/test/`: Vitest testleri.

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

## C1 Modül İçeriği
- Tam C1 müfredatı `public/c1/modules.md` (modül bankası) ve `public/c1/reference.md` (gramer referansı) dosyalarındadır; kaynak koda gömülmez.
- `src/content/c1.ts` bu markdown'ı çalışma zamanında okuyup ayrıştırır: `# 🎓 MODÜL N — Başlık`, `## 📗 Lektion N.M — Başlık`, `## 📝 MODÜL N TESTİ`. EK/şablon (`# 🧩 ...`) bölümleri modül sayılmaz.
- Render: `src/components/ui/C1Markdown.tsx` (tablolar, alıntı/diyalog, listeler; Almanca örneklerde TTS).
- Sayfalar: `C1Curriculum`, `C1ModulePage`, `C1LessonPage`, `C1TestPage`. Giriş: Müfredat ekranındaki A1/C1 seviye seçici + Ana Sayfa kartı.
- Yeni C1 içeriği: yalnızca `public/c1/modules.md` düzenlenir; uygulama otomatik yansıtır.

## Ses / TTS (Azure Speech)
- Telaffuz önce **Azure Speech** (doğal nöral ses) dener, olmazsa **Web Speech API**'ye düşer (`src/lib/tts.ts`).
- Gizli anahtarlar istemciye sızmaz: `api/tts.ts` Vercel serverless fonksiyonu Azure'u sunucuda çağırıp MP3 döner. İstemci yalnızca `/api/tts?text=...&voice=...` ister (`src/lib/azureSpeech.ts`).
- Gerekli Vercel ortam değişkenleri (VITE_ öneki YOK — sunucu tarafı): `MIC1` ve/veya `MIC2` (Azure anahtarları), `REGION` (ör. westeurope), `ENDPUNKT` (opsiyonel).
- `/api/*` route'ları SPA rewrite'tan muaf tutuldu (`vercel.json`). Yalnızca Vercel'de çalışır; Netlify/yerel geliştirmede otomatik olarak Web Speech'e düşer.
- Ayarlar → "Doğal ses (Azure)" toggle (`settings.useAzureVoice`) ile kapatılabilir.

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

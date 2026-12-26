# Ders videoları

Çizgi anlatımlı, insansız, 3 ile 6 dakika arası videolar. Bir ders için en fazla bir video; dersin ilk adımının üstünde görünür. Videosu olmayan ders eskisi gibi kapak görseliyle açılır.

## Nerede ne var
- `src/content/videos.json`: liste. `"m01-l1": { "title", "seconds", "version", "chapters" }`; bölümler oynatıcının altında düğme olur
- `public/videos/lessons/<dersId>.mp4`, `.vtt` (altyazı), `.webp` (kapak)
- `src/content/videoTopics.ts`: hangi ders ve banka konusu aynı videoyu paylaşır
- `src/lib/lessonVideo.ts`, `src/features/lesson/LessonVideo.tsx`: gösterim
- `src/test/lesson-video.test.tsx`: listedeki her videonun dersi ve üç dosyası var mı

## Yeni video nasıl gelir
Singra'nın `singra_lesson_video` aracıyla. Araca bağlı bir yapay zekâ önce `guide` okur, `draft` ile dersin içeriğinden hazır senaryoyu alır, açıklamaları ve eksik çizimleri `change` ile ekler, `make` ile üretir, `picture` ile bakar, `send` ile buraya gönderir. Dosyaları elle kopyalamak gerekmez; pull request açılır, birleştirmeyi proje sahibi yapar.

## Zor konular dört dilde
`src/content/videoTopics.ts` sekiz zor konuyu derslere bağlar. Her konu dört videodur: Türkçe (genel kurs), İngilizce (en-kursu), İspanyolca (es-eder) ve kolay Almanca (de-eder). Türkçe ve İngilizce otel dersleri genel kursun videosunu gösterir, Dil Bilgisi Bankası konusu da Türkçe olanı. Yeni dosya gerekmez.

Verimli yol: tek sahne planı yazılır; Almanca cümleler, tablolar ve çizimler dört dilde aynıdır. Dile göre yalnız `say`, `tr`, başlıklar ve o dilin tipik hatası değişir (Türkçe: masada/masaya; İngilizce: he/him, call up; İspanyolca: estoy en / voy a). Ok işareti (→) kullanma: videonun yazı tipinde yok, kutu çıkar. Kendi çizimin her dilde yeniden gönderilir; hazır çizim adları yeter. Kuyruk en çok 12 video alır.

## Otel işi videoları
`HOTEL_VIDEOS` (`src/content/videoTopics.ts`): check-in, şikâyet, oda temizliği, dört dilde. Hepsi hazır (2026-12-26). Senaryolar: `docs/hotel-videos/README.md`. Ayrılabilen fiiller videosu bu yüzden 2026-12-26'da `eder-m05-l2`'den `eder-m08-l1`'e taşındı; Singra'da duran iki eski kaydı (`es-/de-eder-m05-l2`) yeniden gönderme, şikâyet videosunun yerine geçer.

## Kurallar
- Kelime, cümle ve çeviri dersin kendisinden alınır (`src/content/modules`, `a2`, `b1`).
- Ses, uygulamanın kendi sesidir (`/api/tts`). Anlatım sesleri: tr Harper, en Emily, es Marta (`…:MAI-Voice-2.1`, Azure önizleme), de Katja; öğretilen Almancayı öbür Almanca sesler söyler. Bir açıklamayı tek ses okur, uzun metin cümle sınırından bölünür. macOS sesleri kullanılmaz: lisansları yalnız kişisel kullanım içindir.
- Gerçek kişi, misafir, otel bilgisi yok.
- Videolar önceden indirilmez (PWA); yalnız oynatılınca iner.
- Videolu dersler Müfredat ve /eder sayfasındaki "Ders videoları" rafında ve ders satırlarındaki "Videolu" işaretinde görünür (`src/features/lesson/VideoShelf.tsx`). Anlatım kurs dilini izler: İspanyolca/Almanca seçiliyken İngilizce ders, konunun o dildeki videosunu gösterir (`videoInLang`).
- Video açılmazsa oynatıcı sırayla dener: tam oynatıcı (F), altyazısız ve kapaksız oynatıcı (B), tamamı indirilmiş film (L). Hiçbiri olmazsa kodları yazar ve filmi ayrı sayfada açtırır. `S1`: sayfayı service worker yönetiyor.

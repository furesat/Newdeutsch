# Ders videoları

Çizgi anlatımlı, insansız, 3 ile 6 dakika arası videolar. Bir ders için en fazla bir video; dersin ilk adımının üstünde görünür. Videosu olmayan ders eskisi gibi kapak görseliyle açılır.

## Nerede ne var
- `src/content/videos.json`: liste. `"m01-l1": { "title", "seconds", "version", "chapters" }`; bölümler oynatıcının altında düğme olur
- `public/videos/lessons/<dersId>.mp4`, `.vtt` (altyazı), `.webp` (kapak)
- `src/lib/lessonVideo.ts`, `src/features/lesson/LessonVideo.tsx`: gösterim
- `src/test/lesson-video.test.tsx`: listedeki her videonun dersi ve üç dosyası var mı

## Yeni video nasıl gelir
Singra'nın `singra_lesson_video` aracıyla. Araca bağlı bir yapay zekâ önce `guide` okur, `draft` ile dersin içeriğinden hazır senaryoyu alır, açıklamaları ve eksik çizimleri `change` ile ekler, `make` ile üretir, `picture` ile bakar, `send` ile buraya gönderir. Dosyaları elle kopyalamak gerekmez; pull request açılır, birleştirmeyi proje sahibi yapar.

## Kurallar
- Kelime, cümle ve çeviri dersin kendisinden alınır (`src/content/modules`, `a2`, `b1`).
- Ses, uygulamanın kendi sesidir (`/api/tts`). macOS sesleri kullanılmaz: lisansları yalnız kişisel kullanım içindir.
- Gerçek kişi, misafir, otel bilgisi yok.
- Videolar önceden indirilmez (PWA); yalnız oynatılınca iner.

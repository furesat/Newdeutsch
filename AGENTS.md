# AGENTS.md

## Project Identity

* Project name: Newdeutsch / DeutschWeg.
* Business purpose: Türkçe açıklamalı Almanca öğrenme uygulaması.
* Target users: Türkçe konuşan ve A1’den C1’e kadar Almanca öğrenmek isteyen mobil/masaüstü kullanıcıları.
* Main value proposition: Ders, kelime haznesi, SRS tekrar, müzikle öğrenme, sınav, rozet ve profil özelliklerini PWA olarak tek yerde sunmak.

## Current Technical Stack

* Framework: React + Vite PWA.
* Language: TypeScript.
* Styling system: Tailwind CSS + `src/index.css` tema değişkenleri.
* Package manager: `npm` (`package-lock.json` mevcut).
* Database/backend: Dexie/IndexedDB offline-first; Supabase senkron yardımcıları; Vercel serverless `api/tts.ts`.
* Auth system: Tam auth akışı yok; çoklu yerel profil ve opsiyonel Supabase cihaz durumu senkronu var.
* CMS/content source: `src/content/` TypeScript içerikleri, `public/c1/*.md`, `public/songs/*`.
* Deployment platform: Vercel hedefli (`vercel.json`), Netlify config de mevcut (`netlify.toml`).
* Important third-party services: Azure Speech serverless TTS, Supabase sync, Vite PWA service worker.

## Project Structure

* `src/App.tsx`: SPA route tanımları ve global layout/theme/hydration.
* `src/components/`: Ortak UI, layout, profil, kelime menüsü ve başarı kutlamaları.
* `src/components/ui/`: UI primitive’leri, markdown render, TTS butonu ve ikon registry.
* `src/features/lesson/`: A1 ders blok render bileşenleri.
* `src/features/music/`: Şarkı sözleri, senkron, ses oynatıcı ve müzik alıştırmaları.
* `src/content/`: Kurs, modül, kelime, gramer, sınav ve şarkı metadata içerikleri.
* `src/pages/`: Uygulama sayfaları; `LessonPage.tsx`, `C1LessonPage.tsx`, `SongStudy.tsx`, `Vocabulary.tsx`, `Profile.tsx` kritik ekranlardır.
* `src/store/useStore.ts`: Zustand uygulama durumu, ilerleme, ayarlar, rozetler, kelime haznesi ve profiller.
* `src/lib/`: Dexie DB, SRS, sync, TTS, gamification ve yardımcılar.
* `public/c1/`: C1 modül bankası ve gramer referansı markdown kaynakları.
* `public/songs/`: MP3, lyrics ve satır satır Türkçe çeviriler.
* `supabase/migrations/`: Supabase cihaz durumu migration dosyaları.
* `src/test/`: Vitest testleri.

## Core Routes / Pages

* `/`: Dashboard / ana sayfa.
* `/onboarding`: İlk kullanım akışı.
* `/curriculum`: A1/C1 seviye seçici ve müfredat girişi.
* `/module/:id`: A1 modül detayı.
* `/lesson/:id`: A1 ders çalışma ekranı.
* `/c1`: C1 müfredatı.
* `/c1/module/:moduleId`: C1 modül detayı.
* `/c1/lesson/:lessonId`: C1 ders çalışma ekranı.
* `/c1/test/:moduleId`: C1 modül testi.
* `/music` ve `/music/:id`: Şarkı kütüphanesi ve şarkı çalışma ekranı.
* `/vocabulary`: Kişisel kelime haznesi ve kart çalışması.
* `/review`: SRS tekrar ekranı.
* `/exam`: A1 sınav provası.
* `/dictionary`: Sözlük.
* `/grammar`: Gramer referansları.
* `/profile`: Profil, istatistik, rozetler ve Can-Do.
* `/settings`: Tema, TTS ve çalışma ayarları.

## SEO System

* SPA/PWA yapısı nedeniyle metadata ağırlıklı olarak `index.html` içinde global tanımlıdır.
* Route bazlı dinamik metadata sistemi şu an yoktur; yeni public/indexlenebilir sayfalar eklenirse route metadata altyapısı ayrıca planlanmalıdır.
* Canonical URL kuralı henüz kodlanmadı; SEO iyileştirmelerinde tek canonical alan adı belirlenmelidir.
* Open Graph/Twitter ve structured data global düzeyde sınırlıdır; yeni landing/public sayfalarda ayrıca ele alınmalıdır.
* Uygulama içi eğitim ekranları kullanıcı etkileşimli SPA ekranlarıdır; içerik public index hedefi yapılacaksa SSR/static export veya sitemap+metadata planı gerekir.
* User-facing tüm metinler Türkçe kalmalıdır.

## Sitemap Rules

* Repo içinde şu an statik `public/sitemap.xml` ve `public/robots.txt` yoktur.
* Yeni public, indekslenebilir route/sayfa eklenirse `public/sitemap.xml` oluşturmayı veya otomatik sitemap üretimini eklemeyi değerlendir.
* Sadece uygulama içi durum/çalışma ekranı ekleniyorsa sitemap gerekmediğini final raporunda belirt.
* `robots.txt` eklenirse sitemap referansı doğru production URL’sini göstermelidir.

## Build, Test, and Dev Commands

* Install: `npm install`
* Dev: `npm run dev`
* Build: `npm run build`
* Lint/typecheck: `npm run lint`
* Test: `npm test`
* Watch tests: `npm run test:watch`
* Preview: `npm run preview`

## Environment Variables

* Vercel serverless TTS için server-side değişkenler: `MIC1`, `MIC2`, `REGION`, opsiyonel `ENDPUNKT`.
* `VITE_` önekli Azure anahtarı kullanılmamalı; gizli anahtarlar istemciye sızdırılmamalıdır.
* Supabase bağlantı değişkenleri varsa güvenli placeholder ile dokümante edilmeli, gerçek secret commit edilmemelidir.

## Data / Database Notes

* Dexie offline-first yerel ilerleme, ayarlar, SRS kartları ve profil namespace mantığı için kullanılır.
* `SavedWord` zengin kelime kaydıdır: Almanca, Türkçe, artikel, çoğul, kaynak, seviye, durum, kelime türü ve örnek cümle bilgilerini destekler.
* SRS kartları `src/lib/srs.ts` ve `src/lib/db.ts` üzerinden yönetilir.
* Supabase migration `supabase/migrations/0001_device_state.sql` cihaz durumu senkron tablosunu tanımlar.
* C1 içerik kaynak koda gömülmez; `public/c1/modules.md` ve `public/c1/reference.md` runtime okunur.
* Şarkı sözleri kaynak koda gömülmez; `public/songs/lyrics.txt` ve `public/songs/translate` runtime okunur.

## Design System / UI Rules

* Tailwind utility sınıfları ve `card`, `btn-*`, `chip`, `input` component sınıfları korunmalıdır.
* Mobil deneyim önceliklidir; desktop iyileştirmeleri `lg`/`xl` breakpointleriyle mobil tek kolon ve bottom nav akışını bozmamalıdır.
* Desktop’ta mevcut `Layout` sol sidebar ve sağ panel mantığını kullanır; yeni geniş ekran panelleri bu yapıya uyumlu olmalıdır.
* Dark theme uyumu korunmalı; renkler CSS variable/Tailwind tokenlarıyla yapılmalıdır.
* Kelime etkileşimlerinde `.vocab-word` yalnızca özel kelime span’larına uygulanır; tüm ders metninde text selection kapatılmamalıdır.
* Vocabulary popover desktop’ta context position, mobilde bottom-sheet davranışı gösterebilir.
* Erişilebilirlik: Klavye odağı, ESC ile kapatma, anlamlı `aria-label`, semantik başlıklar ve yeterli kontrast gözetilmelidir.

## Coding Conventions

* React fonksiyonel bileşenler ve TypeScript tipleri kullanılır.
* Import etrafına try/catch koyma.
* Var olan store, route, content ve UI primitive yapısını tekrar kullan; paralel/duplicate sistem kurma.
* Yeni özellikler küçük, yeniden kullanılabilir bileşenlerle eklenmelidir.
* User-facing label, açıklama, buton, motivasyon ve ders metinleri Türkçe kalmalıdır.
* Teknik component/hook isimleri İngilizce olabilir.
* Güvenlik: Secret loglama veya istemciye secret açma yasaktır.

## Business Logic

* A1 ders kelimeleri ve sözlük favorileri `settings.savedWords` ile zengin kelime haznesine taşınır; `favorites` geriye dönük uyumluluk için korunur.
* Kelime ekleme duplicate üretmemeli; aynı kelime tekrar eklenirse eksik metadata güncellenmelidir.
* Kelime ekleme yalnızca özel `.vocab-word` elementinde context menu/click ile çalışmalıdır; tüm paragraf seçimini engellememelidir.
* Rozetler `src/lib/gamification.ts` içinde merkezi tanımlanır; aynı rozet tekrar unlock edilmemelidir.
* `Celebration` queue birden fazla rozeti sırayla göstermelidir.
* C1 parser formatı: `# 🎓 MODÜL N — Başlık`, `## 📗 Lektion N.M — Başlık`, `## 📝 MODÜL N TESTİ`; ek/şablon bölümleri modül sayılmaz.
* Yeni şarkı eklerken MP3, lyrics başlığı, `SONGS` metadata ve `translate` satır eşleşmesi birlikte güncellenmelidir.

## Known Issues / Technical Debt

* Route bazlı SEO metadata, canonical, sitemap ve robots sistemi henüz tam kurulmadı.
* Not alma, metin highlight/underline, ders içi mini quiz ve gelişmiş SRS durum güncelleme özellikleri sonraki fazlarda tamamlanmalı.
* A2/B1/B2 içerikleri için tam ders içi vocabulary annotation kapsamı henüz içerik bankasına bağlı değil.
* C1 markdown içindeki önemli kelimeleri otomatik işaretleme için güvenli parser/annotation katmanı gerekir.
* Testlerde bazı mevcut React Router future flag ve `act(...)` uyarıları var; testler geçiyor ancak temizlik yapılabilir.

## Recent Changes

* 2026-06-27 — Faz 1 vocabulary/rozet temeli: özel `.vocab-word` etkileşim sınıfı, `VocabWord` bileşeni, A1 vocab kartlarında sadece kelime span’ına context/tap davranışı, zengin `SavedWord` metadata, kelime ekleme ile rozet kontrolü, 40+ rozet tanımı ve kelime haznesinde durum filtresi eklendi.
  * Files changed: `src/components/VocabWord.tsx`, `src/components/WordActionMenu.tsx`, `src/components/ui/Icon.tsx`, `src/features/lesson/blocks.tsx`, `src/index.css`, `src/lib/gamification.ts`, `src/pages/Vocabulary.tsx`, `src/store/useStore.ts`, `src/types/progress.ts`, `AGENTS.md`.
  * SEO changes: Yeni public route eklenmedi; user-facing metinler Türkçe tutuldu.
  * Sitemap status: `public/sitemap.xml` ve `public/robots.txt` hâlâ yok; bu fazda yeni indekslenebilir sayfa eklenmediği için sitemap değiştirilmedi.
  * Tests/build run: `npm run lint`, `npm test`, `npm run build` başarılı.
  * Remaining next steps: Desktop lesson layout panelleri, ders notları, highlight/underline, C1/A2-B2 annotation, şarkı kelimeleri ve mini quiz fazları.

# AI_STATE

style: compact handoff; auditable shorthand; no client-style reports
keys: st=state, phase=current phase, last=last work, chg=changes, f=file, a=action, n=note, vfy=verification, c=command, r=result, risk=real risk, next=required action, avoid=do-not-do

st: stable
phase: split
last: "PR #57 (Cam mobil web) merged. W2: Cam masaüstü web'de de açık (cam yan menü/sağ panel, ortalı halkalı ana sayfa); Ayarlar → \"Cam tasarımı\" anahtarı ile klasik görünüme dönüş (cihaz tercihi)."
chg:
- f: src/index.css, src/components/Layout.tsx
  a: add
  n: .glass bileşeni (web: düz kart), html.native.dark cam katmanı; NativeTabBar
- f: src/features/native/NativeHome.tsx, src/components/ui/ActivityRings.tsx, src/pages/Dashboard.tsx
  a: add
  n: Dashboard isNativeApp() dalı
- f: src/lib/dailyActivity.ts (+test), src/types/progress.ts, src/store/useStore.ts, src/pages/Review.tsx
  a: add
  n: progress.today {date, reviews, lessons}; recordReview
- f: src/pages/More.tsx, src/App.tsx, src/test/native-home.test.tsx
  a: add
- f: src/features/native/NativeLabHero.tsx, src/pages/Speaking.tsx
  a: add
  n: faz 2; modules dizisi web+native ortak
- f: src/index.css, src/pages/Review.tsx, src/pages/Curriculum.tsx
  a: edit
  n: faz 3; review-card/review-face/review-rate-*, curriculum-row kancaları (web'de etkisiz)
- f: src/index.css, WordActionMenu, ProfileEditor, NativeHome, NativeLabHero, Layout
  a: edit
  n: faz 4; .sheet, .cta-pill, .tab-active, html.native:not(.dark) açık Cam
- f: src/features/native/CompactTitleBar.tsx, Layout (PageHeader, motion wrapper), NativeHome, index.css
  a: add
  n: faz 5; .page-title, .compact-title
- f: src/lib/camUI.ts (+test), src/main.tsx, src/index.css, Layout, Dashboard, Speaking
  a: add
  n: W1; html.native→html.cam (görünüm), useCamUI
- f: src/lib/camUI.ts, Settings, Layout (.side-panel), NativeHome, CompactTitleBar, Speaking, index.css
  a: edit
  n: W2; masaüstü Cam + klasik anahtarı

vfy:
- c: npm test
  r: pass (251)
- c: npm run lint
  r: pass
- c: npm run validate:vocabulary
  r: pass
- c: npm run build
  r: pass
- c: Chromium 390x844 sahte Capacitor koyu (/, /more, /sprechen)
  r: pass (sayfa hatası yok)
- c: Xcode/cihaz
  r: skip (Mac gerekir)

route: /more eklendi (app-internal, noindex, sitemap dışı)
seo: değişmedi (web görünümü aynı)
map: updated
pr: #54–#57 merged; W2 branch'te (PR yok)
next:
- W2 için PR aç + merge (kullanıcı onayıyla; masaüstü web görünümü değişir)
- W3 (isteğe bağlı): kalan klasik parçalar (sağ panel iç kartları, ders içi bloklar, sınav) cam cilası
- kullanıcı: docs/IOS_APP.md "Yapılacaklar listesi" (Mac/Xcode/iPhone)
- app kalan (cihaz/ücretli hesap): widget + Siri, Paylaş uzantısı, Explain It transkripti
risk:
- backdrop-filter çok kartta iOS'ta kaydırma performansı → cihazda kontrol
- Swift değişiklikleri burada derlenmedi

avoid:
- uygulamaya özel davranışları (eklenti, titreşim, callout) html.native/isNativeApp dışına taşıma; görünüm html.cam
- eklentileri statik import etme; hasNativePlugin ile kapıla
- webDir gömülü moda geçip /api ve SameSite=Strict cookie'yi bozma
- doğrulama komutlarını `;` ile commit'e zincirleme
- Gemini anahtarını istemciye koyma; Speaking Lab'da Sie kullanma; kayıtları buluta koyma

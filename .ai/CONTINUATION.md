# AI_STATE

style: compact handoff; auditable shorthand; no client-style reports
keys: st=state, phase=current phase, last=last work, chg=changes, f=file, a=action, n=note, vfy=verification, c=command, r=result, risk=real risk, next=required action, avoid=do-not-do

st: stable
phase: split
last: "Cam faz 3–4 (branch, main'de değil): Tekrar/Müfredat cam; alttan sayfalar, cam yapışkan başlıklar, açık tema Cam varyantı. PR #54 (faz 1–2) merged. Tüm Cam fazları kodlandı; kalan iş cihaz testi."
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
pr: #54 merged (1d407de); faz 3 aynı branch'te, yeni PR gerekecek
next:
- faz 3–4 için PR aç + merge (kullanıcı onayıyla)
- kullanıcı: docs/IOS_APP.md "Yapılacaklar listesi" (Mac/Xcode/iPhone) → geri bildirime göre düzelt
- sonra (cihaz testinden sonra): büyük başlık kaydırınca küçülme, sayfa geçiş animasyonu, widget/Siri (ücretli hesap), Explain It transkripti
risk:
- backdrop-filter çok kartta iOS'ta kaydırma performansı → cihazda kontrol
- Swift değişiklikleri burada derlenmedi

avoid:
- Cam görünümünü html.native / isNativeApp() dışına taşıma (kullanıcı: yalnız uygulama)
- eklentileri statik import etme; hasNativePlugin ile kapıla
- webDir gömülü moda geçip /api ve SameSite=Strict cookie'yi bozma
- doğrulama komutlarını `;` ile commit'e zincirleme
- Gemini anahtarını istemciye koyma; Speaking Lab'da Sie kullanma; kayıtları buluta koyma

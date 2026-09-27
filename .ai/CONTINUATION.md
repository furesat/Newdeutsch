# AI_STATE

style: compact handoff; auditable shorthand; no client-style reports
keys: st=state, phase=current phase, last=last work, chg=changes, f=file, a=action, n=note, vfy=verification, c=command, r=result, risk=real risk, next=required action, avoid=do-not-do

st: stable
phase: split
last: "iOS Cam faz 2: Sprechen yerel ana ekranı (büyük cam mikrofon + süre çipleri + modül ızgarası). PR #54 açık (kullanıcı açtı; başlık güncellendi). Faz 1: cam tema, halkalar, 5 sekme, /more."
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
pr: #54 açık (claude/iphone-app-conversion-kjr5d9 → main), Vercel preview/GitGuardian yeşil
next:
- faz 3: Tekrar ekranı (C-Review): cam kart, renkli puan düğmeleri; Öğren/Müfredat listeleri
- faz 4: kalan sayfalar (ders, şarkı, ayarlar, sheet modallar), açık tema cam varyantı (şu an native açık temada eski görünüm)
- kullanıcı: docs/IOS_APP.md "Yapılacaklar listesi"

risk:
- backdrop-filter çok kartta iOS'ta kaydırma performansı → cihazda kontrol
- Swift değişiklikleri burada derlenmedi

avoid:
- Cam görünümünü html.native / isNativeApp() dışına taşıma (kullanıcı: yalnız uygulama)
- eklentileri statik import etme; hasNativePlugin ile kapıla
- webDir gömülü moda geçip /api ve SameSite=Strict cookie'yi bozma
- doğrulama komutlarını `;` ile commit'e zincirleme
- Gemini anahtarını istemciye koyma; Speaking Lab'da Sie kullanma; kayıtları buluta koyma

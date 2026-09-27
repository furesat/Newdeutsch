# AI_STATE

style: compact handoff; auditable shorthand; no client-style reports
keys: st=state, phase=current phase, last=last work, chg=changes, f=file, a=action, n=note, vfy=verification, c=command, r=result, risk=real risk, next=required action, avoid=do-not-do

st: stable
phase: split
last: "iOS yeniden tasarım faz 1 (kullanıcı seçimi: 'Cam' + Fitness halkaları; tasarım https://claude.ai/artifact/T8pEu9jz4CD1BhzBenrCU8 satır 3). Yalnız uygulamada (html.native.dark): cam tema, 5 sekmeli yüzen çubuk, NativeHome halkalar, /more. Web aynı."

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
pr: branch claude/iphone-app-conversion-kjr5d9 main'e merge değil; PR yok
next:
- faz 2: Sprechen (/sprechen) Cam uyarlaması — ortada büyük mikrofon düğmesi + süre çipleri + modül kutuları (tasarım C-Sprechen); pembe bg-primary düğmeler/solid kartlar html.native.dark'ta cam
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

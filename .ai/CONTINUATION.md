# AI_STATE

style: compact handoff; auditable shorthand; no client-style reports
keys: st=state, phase=current phase, last=last work, chg=changes, f=file, a=action, n=note, vfy=verification, c=command, r=result, risk=real risk, next=required action, avoid=do-not-do

st: stable
phase: split
last: "iOS premium faz A: html.native katmanı (SF Pro, basma efekti, callout yok), haptics (sekme/doğru-yanlış/SRS/başarı), AppViewController (kenardan geri, koyu arka plan), marka splash, native'de offline toast yok. Web görünümü değişmedi. Kullanıcı henüz Mac/iPhone adımlarını yapmadı (docs/IOS_APP.md yapılacaklar listesi)."

chg:
- f: src/main.tsx, src/index.css
  a: add
  n: html.native CSS katmanı
- f: src/lib/haptics.ts (+test), Layout, Celebration, ExerciseItem, Review
  a: add
  n: haptic(kind) lazy, hasNativePlugin('Haptics')
- f: ios/App/App/SceneDelegate.swift, capacitor.config.ts, Splash.imageset, CapApp-SPM/Package.swift
  a: cfg
  n: AppViewController.capacitorDidLoad; backgroundColor; splash 2732 koyu + logo
- f: src/components/PwaPrompts.tsx
  a: edit
- önceki iOS fazları: kabuk, arka plan sesi+bildirim, Apple Speech, bildirim dokunuşu+Media Session, safe-area, status bar (AGENTS.md Recent Changes)

vfy:
- c: npm test
  r: pass (247)
- c: npm run lint
  r: pass
- c: npm run build
  r: pass
- c: npx cap sync ios
  r: pass (4 eklenti, SPM uyarısı yok)
- c: Chromium 390x844 + sahte Capacitor
  r: pass (html.native, sayfa hatası yok)
- c: Xcode derleme/cihaz
  r: skip (Mac gerekir; Swift değişiklikleri derlenmedi)

seo: değişmedi (web aynı)
map: updated
pr: branch claude/iphone-app-conversion-kjr5d9 main'e merge değil; PR yok
next:
- kullanıcı: docs/IOS_APP.md "Yapılacaklar listesi" (sorunca oradan özetle)
- faz B (premium görünüm, yalnız html.native): kaydırınca küçülen büyük başlık (PageHeader), sayfa geçiş animasyonu (framer-motion zaten var), alttan sheet modallar, iskelet yükleyiciler; sekme çubuğu 7→5 kullanıcı kararı bekliyor ("no 8th tab" kuralı korunur)
- faz C: Widget (vadesi gelen kart / günün kalıbı) + App Shortcuts/Siri ("5 dk Sprechen") — Swift hedefleri, App Groups, ücretli hesap; burada derlenemez
- ertelendi: Explain It transkripti (mikrofon çakışması riski), Paylaş uzantısı

risk:
- Swift (AppViewController, AppDelegate) burada derlenmedi
- html.native: user-select none düğme/bağlantılarda; kelime seçimi davranışı cihazda kontrol

avoid:
- native görünüm değişikliklerini html.native / isNativeApp() dışına taşıma (web aynı kalmalı)
- eklentileri statik import etme; hasNativePlugin ile kapıla
- webDir gömülü moda geçip /api göreli çağrıları/SameSite=Strict cookie'yi bozma
- doğrulama komutlarını `;` ile commit'e zincirleme
- Gemini anahtarını istemciye koyma; Speaking Lab'da Sie kullanma; kayıtları buluta koyma

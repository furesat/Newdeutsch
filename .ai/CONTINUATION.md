# AI_STATE

style: compact handoff; auditable shorthand; no client-style reports
keys: st=state, phase=current phase, last=last work, chg=changes, f=file, a=action, n=note, vfy=verification, c=command, r=result, risk=real risk, next=required action, avoid=do-not-do

st: stable
phase: split
last: "iOS faz 2: arka plan sesi (AVAudioSession .playback + UIBackgroundModes audio) + yerel günlük SRS hatırlatması (@capacitor/local-notifications, lazy, yalnız isNativeApp()). Web davranışı aynı; Ayarlar → Bildirimler yalnız uygulamada."

chg:
- f: ios/App/App/AppDelegate.swift, ios/App/App/Info.plist, ios/App/CapApp-SPM/Package.swift
  a: cfg
  n: ses oturumu, arka plan ses modu, SPM eklenti bağımlılığı (cap sync üretti)
- f: src/lib/nativeReminders.ts (+test), src/pages/Settings.tsx, src/components/Layout.tsx
  a: add
  n: 3 günlük bildirim (ids 9001–9003), gövde countDue(at); visibility hidden'da yeniden planla; izin reddi → kapalı + mesaj
- f: docs/IOS_APP.md, AGENTS.md, .ai/MAP.md
  a: docs

vfy:
- c: npm test
  r: pass (235)
- c: npm run lint
  r: pass
- c: npm run build
  r: pass (eklenti ayrı lazy chunk; ana bundle +~2 KB)
- c: npx cap sync ios
  r: pass
- c: Xcode derleme/cihaz
  r: skip (Mac gerekir)

seo: değişmedi
map: updated
pr: branch claude/iphone-app-conversion-kjr5d9 henüz main'e merge değil; web kısmı (Bildirimler) canlıda görünmesi için merge + deploy gerekir
next:
- kullanıcı (Mac): git pull → npm install → npm run ios:sync → Xcode ▶ Run; doğrula: bildirim izni/zamanlama, kilit ekranında müzik, sessiz tuşunda ses, mikrofon + Gespräch Live
- faz 3: Apple Speech cihaz üstü tanıma (de-DE/de-AT) → src/lib/pronunciation.ts için native yedek (eklenti seç/doğrula; SFSpeechRecognizer, NSSpeechRecognitionUsageDescription zaten var)
- faz 4: Paylaş uzantısı → WorkReplay (App Groups; ücretli hesap gerekebilir)
- açık: bildirime dokununca /review'a git (localNotificationActionPerformed); Media Session kilit ekranı kontrolleri

risk:
- Swift/plist değişiklikleri burada derlenmedi (Linux)
- WKWebView'da mikrofon izninin tekrar sorulması, SW/offline cihazda doğrulanmadı

avoid:
- native özellik her zaman isNativeApp() arkasında; eklentileri statik import etme (web bundle)
- webDir gömülü moda geçip /api göreli çağrıları/SameSite=Strict cookie'yi bozma
- doğrulama komutlarını `;` ile commit'e zincirleme; önce ayrı çalıştır
- Gemini anahtarını istemciye koyma; Speaking Lab'da Sie kullanma; kayıtları buluta koyma

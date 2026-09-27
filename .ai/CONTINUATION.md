# AI_STATE

style: compact handoff; auditable shorthand; no client-style reports
keys: st=state, phase=current phase, last=last work, chg=changes, f=file, a=action, n=note, vfy=verification, c=command, r=result, risk=real risk, next=required action, avoid=do-not-do

st: stable
phase: split
last: "iOS faz 3: Apple konuşma tanıma (@capgo/capacitor-speech-recognition, SPM, lazy) tts.listenOnce/recognitionSupported içinde yalnız iOS kabuğunda; hasNativePlugin() kapısı (eski derleme → web davranışı)."

chg:
- f: src/lib/nativeSpeech.ts (+test), src/lib/tts.ts
  a: add
  n: partialResults + 1,5 sn sessizlik / 10 sn üst sınır; stop fn duyulanı teslim eder (web rec.stop gibi); izin reddi → onError
- f: src/lib/pwa.ts, src/lib/nativeReminders.ts, src/pages/Settings.tsx
  a: edit
  n: hasNativePlugin; Bildirimler bölümü yalnız LocalNotifications eklentisi varsa
- f: ios/App/CapApp-SPM/Package.swift, package.json
  a: cfg
  n: cap sync ile 2 eklenti (local-notifications, capgo speech-recognition)
- f: docs/IOS_APP.md, AGENTS.md, .ai/MAP.md
  a: docs

vfy:
- c: npm test
  r: pass (240)
- c: npm run lint
  r: pass
- c: npm run validate:vocabulary
  r: pass
- c: npm run build
  r: pass (eklentiler ayrı lazy chunk)
- c: Xcode derleme/cihaz
  r: skip (Mac gerekir)

seo: değişmedi
map: updated
pr: branch claude/iphone-app-conversion-kjr5d9 main'e merge değil (PR yok); web kısmı canlıya merge + deploy ile gider
next:
- kullanıcı (Mac): git pull → npm install → npm run ios:sync → Xcode ▶ Run; doğrula: konuşma tanıma izni + ders telaffuz puanı (de-AT), eklenti sonrası ses çıkışının hoparlörde kalması (plugin playAndRecord ayarlıyor), bildirimler, kilit ekranı müzik
- faz 4: Paylaş uzantısı → WorkReplay (App Groups; ücretli hesap gerekebilir) — ya da önce: bildirime dokununca /review, Media Session kilit ekranı kontrolleri, Explain It uzun kayıt transkripti
risk:
- Swift/SPM derlemesi burada doğrulanmadı; capgo eklentisi MPL-2.0 lisans
- Eklenti AVAudioSession'ı playAndRecord'a çeviriyor; tanıma sonrası oynatma yolu/ses seviyesi cihazda doğrulanmalı

avoid:
- native özellik her zaman isNativeApp()/hasNativePlugin() arkasında; eklentileri statik import etme (web bundle)
- webDir gömülü moda geçip /api göreli çağrıları/SameSite=Strict cookie'yi bozma
- doğrulama komutlarını `;` ile commit'e zincirleme; önce ayrı çalıştır
- Gemini anahtarını istemciye koyma; Speaking Lab'da Sie kullanma; kayıtları buluta koyma

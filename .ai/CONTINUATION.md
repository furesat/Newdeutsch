# AI_STATE

style: compact handoff; auditable shorthand; no client-style reports
keys: st=state, phase=current phase, last=last work, chg=changes, f=file, a=action, n=note, vfy=verification, c=command, r=result, risk=real risk, next=required action, avoid=do-not-do

st: stable
phase: split
last: "iOS faz 1: Capacitor 8 kabuk (uzak URL → canlı Vercel sitesi). Web sürümü değişmedi; native kabukta kurulum uyarıları gizli."

chg:
- f: capacitor.config.ts, ios/, package.json (ios:sync, ios:open)
  a: add
  n: appId com.deutschweg.app (kullanıcı değiştirebilir); CAP_SERVER_URL override; App-Bound Domains; Info.plist mikrofon/konuşma izinleri, dikey; ikon favicon'dan 1024
- f: src/lib/pwa.ts, src/test/pwa.test.tsx
  a: edit
  n: isNativeApp() (window.Capacitor köprüsü); isStandalone native'de true
- f: docs/IOS_APP.md
  a: docs
  n: Mac/Xcode ücretsiz Apple ID kurulum, sınırlar, sonraki fazlar

vfy:
- c: npm test
  r: pass (231)
- c: npm run lint
  r: pass
- c: npm run build
  r: pass
- c: npx cap sync ios
  r: pass (Linux; Xcode derlemesi skip — Mac gerekir)

seo: değişmedi (web rotaları aynı)
map: updated (ios satırı)
next:
- kullanıcı (Mac): docs/IOS_APP.md adımları → cihazda doğrula: mikrofon izni, AudioWorklet/Gemini Live, MediaRecorder, SW/offline
- faz 2: arka plan sesi (AVAudioSession playback + UIBackgroundModes audio) + yerel bildirim (SRS hatırlatma) — native plugin, yalnız isNativeApp() iken
- faz 3: Apple Speech cihaz üstü tanıma (de-DE/de-AT) → pronunciation.ts yedeği
- faz 4: Paylaş uzantısı → WorkReplay (App Groups; ücretli hesap gerekebilir)

risk:
- WKWebView'da mikrofon izninin tekrar sorulması ve SW davranışı cihazda doğrulanmadı
- @capacitor/cli node>=22 ister; Vercel Node 20 ise yalnız uyarı (install başarısız olmaz)

avoid:
- web davranışını native için değiştirme; native özellik her zaman isNativeApp() arkasında, web yolu çalışır kalmalı
- webDir'i gömülü moda çevirip /api göreli çağrılarını/SameSite=Strict cookie'yi bozma
- doğrulama komutlarını `;` ile commit'e zincirleme; önce ayrı çalıştır
- Gemini anahtarını istemciye koyma; Speaking Lab'da Sie kullanma; kayıtları buluta koyma

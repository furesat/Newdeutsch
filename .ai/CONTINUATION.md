# AI_STATE

style: compact handoff; auditable shorthand; no client-style reports
keys: st=state, phase=current phase, last=last work, chg=changes, f=file, a=action, n=note, vfy=verification, c=command, r=result, risk=real risk, next=required action, avoid=do-not-do

st: stable
phase: split
last: "iOS faz 5: safe-area (çentik/durum çubuğu) — body padding-top, sticky başlıklar ve üst şerit env(safe-area-inset-top); tarayıcıda 0. Kullanıcı yapılacaklar listesi docs/IOS_APP.md başında. Kullanıcı evde Mac'ten dönüş yapacak."
chg:
- f: src/index.css, src/components/Layout.tsx, src/pages/{SongStudy,C1LessonPage,Vocabulary,LessonPage,Dictionary}.tsx
  a: fix
  n: safe-area-inset-top; yeni sticky başlık eklenirse aynı top değerini kullan
- f: docs/IOS_APP.md
  a: docs
  n: "Yapılacaklar listesi (kullanıcı)" — kullanıcı sorunca buradan özetle
- f: src/lib/nativeStatusBar.ts (+test), src/lib/theme.ts, ios/App/CapApp-SPM/Package.swift
  a: add
  n: durum çubuğu yazı rengi = çözümlenmiş tema (applyAppearance)
- önceki fazlar: 1 kabuk, 2 arka plan sesi + bildirim, 3 Apple Speech, 4 bildirim dokunuşu + Media Session
vfy:
- c: npm test
  r: pass (245)
- c: npm run lint
  r: pass
- c: npm run build
  r: pass
- c: Xcode derleme/cihaz, safe-area görsel kontrol
  r: skip (Mac/iPhone gerekir)
seo: değişmedi
map: updated
pr: branch claude/iphone-app-conversion-kjr5d9 main'e merge değil (PR yok); web kısmı canlıya merge + deploy ile gider
next:
- kullanıcı: docs/IOS_APP.md "Yapılacaklar listesi" (PR+merge → Mac/Xcode → cihaz testleri); sonuçlarına göre düzelt
- ertelendi: Explain It transkripti — Apple Speech eklentisi mikrofonu AVAudioEngine ile ayrı açıyor, WebKit getUserMedia/MediaRecorder ile eşzamanlı çalışması cihazda doğrulanmadan yapma; Gemini geri bildirimi zaten transkript veriyor
- ertelendi: Paylaş uzantısı (Swift share extension + App Groups) — ancak cihaz testleri başarılıysa
- doğrulandı (kaynak): Capacitor WKWebView mikrofon isteğini otomatik .grant eder; sistem izni bir kez
risk:
- Swift/SPM derlemesi burada doğrulanmadı; capgo eklentisi MPL-2.0 lisans
- Eklenti AVAudioSession'ı playAndRecord'a çeviriyor; tanıma sonrası oynatma yolu/ses seviyesi cihazda doğrulanmalı

avoid:
- native özellik her zaman isNativeApp()/hasNativePlugin() arkasında; eklentileri statik import etme (web bundle)
- webDir gömülü moda geçip /api göreli çağrıları/SameSite=Strict cookie'yi bozma
- doğrulama komutlarını `;` ile commit'e zincirleme; önce ayrı çalıştır
- Gemini anahtarını istemciye koyma; Speaking Lab'da Sie kullanma; kayıtları buluta koyma

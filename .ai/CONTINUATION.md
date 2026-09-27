# AI_STATE

style: compact handoff; auditable shorthand; no client-style reports
keys: st=state, phase=current phase, last=last work, chg=changes, f=file, a=action, n=note, vfy=verification, c=command, r=result, risk=real risk, next=required action, avoid=do-not-do

st: stable
phase: split
last: "iOS faz 4: hatırlatmaya dokununca /review (onReminderTap, yalnız kendi id'leri) + şarkı oynatıcıda Media Session (kilit ekranı/Denetim Merkezi/kulaklık; web'de de). Yeni native eklenti yok → Xcode yeniden derleme gerekmez; merge + deploy yeter."
chg:
- f: src/lib/nativeReminders.ts (+test), src/components/Layout.tsx
  a: edit
  n: localNotificationActionPerformed → navigate(route); route yalnız "/" ile başlarsa
- f: src/features/music/useAudioPlayer.ts (+test), src/pages/SongStudy.tsx
  a: edit
  n: useAudioPlayer(meta?) → mediaSession metadata + play/pause/seek; unmount temizler
- f: docs/IOS_APP.md, AGENTS.md
  a: docs
- önceki fazlar: 1 kabuk, 2 arka plan sesi + bildirim, 3 Apple Speech (bkz. AGENTS.md Recent Changes)
vfy:
- c: npm test
  r: pass (243)
- c: npm run lint
  r: pass
- c: npm run build
  r: pass
- c: Xcode derleme/cihaz
  r: skip (Mac gerekir)
seo: değişmedi
map: updated
pr: branch claude/iphone-app-conversion-kjr5d9 main'e merge değil (PR yok); web kısmı canlıya merge + deploy ile gider
next:
- kullanıcı (Mac): git pull → npm install → npm run ios:sync → Xcode ▶ Run; doğrula: konuşma tanıma izni + ders telaffuz puanı (de-AT), eklenti sonrası ses çıkışının hoparlörde kalması (plugin playAndRecord ayarlıyor), bildirimler, kilit ekranı müzik
- faz 5 (seçenek): Explain It uzun kayıt transkripti (Apple Speech, continuous) · Paylaş uzantısı → WorkReplay (Swift share extension + App Groups; ücretli hesap gerekebilir; burada derlenemez → riskli)
- soğuk açılışta bildirim dokunuşunun (retain) cihazda /review'a gittiğini doğrula
risk:
- Swift/SPM derlemesi burada doğrulanmadı; capgo eklentisi MPL-2.0 lisans
- Eklenti AVAudioSession'ı playAndRecord'a çeviriyor; tanıma sonrası oynatma yolu/ses seviyesi cihazda doğrulanmalı

avoid:
- native özellik her zaman isNativeApp()/hasNativePlugin() arkasında; eklentileri statik import etme (web bundle)
- webDir gömülü moda geçip /api göreli çağrıları/SameSite=Strict cookie'yi bozma
- doğrulama komutlarını `;` ile commit'e zincirleme; önce ayrı çalıştır
- Gemini anahtarını istemciye koyma; Speaking Lab'da Sie kullanma; kayıtları buluta koyma

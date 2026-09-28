st: stable
phase: split
last: "Music: persistent app-wide player + mini player + Şimdi Çalıyor"
chg:
- f: src/features/native/NativeHome.tsx
  a: edit
  n: mockup home layout
- f: src/components/ui/SceneImage.tsx, src/lib/scenes.ts, public/images/scenes/
  a: add
  n: scene slots with fallback; webp photos
- f: src/index.css, src/components/Layout.tsx, vite.config.ts
  a: edit
  n: dusk gradients, tab-mic, runtime image cache
vfy:
- c: "npm test"
  r: pass
- c: "npm run lint"
  r: pass
- c: "npm run build"
  r: pass
next: ["music: queue/shuffle, liked songs, listening stats (new local store — decide); device test lock screen with persistent player", "Explain It RoundBars not yet visually verified (needs mic flow)", "user: Xcode re-run for new app icon/splash", "lesson list thumbnails in ModuleDetail; C1 thumbnails need reviewed topic mapping", "V3: Sprechen orb, vocab card photos, success/medal screen, onboarding splash photo (familie-lesen / markt-gasse)", "device test per docs/IOS_APP.md"]
avoid: ["do not use public/images/learning-generated/03-lernen-motivation.avif (lone woman; user request)", "no precaching of photos (size)", "keep classic look untouched (html.cam only)", "never Sie in Speaking Lab content"]

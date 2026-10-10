# Landing görselleri — ChatGPT için hazır promptlar

Liste ve yerleşim: `docs/LANDING_IMAGES.md`. Bu dosya yalnız üretim talimatıdır.

## ChatGPT'ye verilecek görev (kopyala-yapıştır)

> Repo: `furesat/Newdeutsch`. Aşağıdaki 7 fotoğrafı yerleşik görsel üretimle oluştur (yatay olanlar 1536×1024, kare olanlar 1024×1024, PNG).
> Her birini **`docs/image-originals/landing/<dosya-adı>.png`** yoluna koy (public/ klasörüne KOYMA, kod dosyalarına DOKUNMA).
> Yeni bir dal aç: `codex/landing-images`, tek commit: "Landing photos (originals)". `main`'e karşı PR aç, PR açıklaması: `done`.
> Her görselde: **yazı, harf, logo, marka, okunabilir tabela, bayrak yok**; gerçek/tanınmış kişi yok, kişisel referans fotoğrafı kullanma; alkol yok.
> Her promptun başına "Ortak stil", sonuna "Negatif" bloğunu ekle.

## Ortak stil (her promptun başına)

A true-to-life, ultra-premium professional photograph captured on a Leica M11-P full-frame rangefinder camera, with authentic Leica color science, refined micro-contrast, natural tonal transitions, smooth highlight roll-off, deep yet clean shadows and realistic dynamic range. Restrained professional grading. Colour mood of the brand: warm Alpine dusk light with soft pink-peach (#F28DAA) and lavender-blue (#C9A4F7 → #7C9CF2) tones in the sky and reflections, deep night-blue (#15151F) shadows. Calm, hopeful, documentary — not posed, not stock-photo. Austrian Alpine setting (lakes, mountains, small towns), contemporary everyday clothing.

## Negatif (her promptun sonuna)

Avoid: any text, letters, numbers, logos, brand names, readable signs, flags, watermarks; CGI, 3D render, plastic skin, waxy faces, overprocessed HDR, oversharpening, exaggerated bokeh, fake lens flare, distorted hands, unrealistic anatomy, oversaturated colours, stock-photo look, smartphone look, alcohol.

## Promptlar

### 1. `hero.png` — 1536×1024 (sayfa 5:4 kırpar; kişi ortanın biraz sağında kalsın)
Lens: Leica Summilux-M 35mm f/1.4 ASPH FLE. Exposure: 1/250 sec, f/2, ISO 200.
A small Austrian lakeside town at golden-to-blue dusk, calm lake with soft pink and lavender reflections, mountains behind. In the foreground, slightly right of centre, a young adult seen from behind / three-quarter back profile sits on a wooden jetty, wearing small earphones, looking at a phone and smiling softly (face only partly visible). Gentle background separation, the town lights just starting. Feeling: "I am starting here." Leave calm, darker space on the left third for a headline.

### 2. `how.png` — 1536×1024 (sayfa 4:3 kırpar)
Lens: Leica Elmarit-M 28mm f/2.8 ASPH. Exposure: 1/320 sec, f/5.6, ISO 64.
A stone-stepped mountain path winding upward through alpine meadow towards a peak at sunset — a metaphor for a journey step by step. Steps clearly visible in the foreground, path disappearing towards the glowing summit. No people or one tiny distant hiker. Plain natural stone, no markings, no signposts with text.

### 3. `cta.png` — 1536×1024 (sayfa 21:9 şerit kırpar; ana konu sağ yarıda, dikey ortada)
Lens: Leica APO-Summicron-M 35mm f/2 ASPH. Exposure: 1/500 sec, f/4, ISO 200.
View from inside a regional train window onto an Alpine valley in soft morning light: lake, mountains, light mist, warm peach sky. The left half is a calm, darker, low-detail area (train interior shadow / window frame) so white text can sit on it. No passengers' faces, no screens, no signs.

### 4. `og.png` — 1536×1024 (1200×630 paylaşım görseline kırpılır)
Lens: Leica Summilux-M 35mm f/1.4 ASPH FLE. Exposure: 1/250 sec, f/2.8, ISO 200.
A wide version of the hero scene: Austrian lakeside town at dusk, lake reflections in pink and lavender, the young person with earphones small on the left third seen from behind. The right half is open, simple sky and water with no detail so a title can be placed there later. Horizon in the lower third.

### 5. `feature-speak.png` — 1024×1024 (isteğe bağlı)
Lens: Leica Summilux-M 35mm f/1.4 ASPH FLE. Exposure: 1/125 sec, f/2.8, ISO 400.
Warm hotel reception or small café counter in the evening, practical lamp glow. A friendly staff member (three-quarter profile) talking with a guest, one hand mid-gesture, natural candid moment. Background softly blurred, no readable menus or signs, no logos on uniforms.

### 6. `feature-exam.png` — 1024×1024 (isteğe bağlı)
Lens: Leica APO-Summicron-M 50mm f/2 ASPH. Exposure: 1/200 sec, f/4, ISO 125.
A wooden desk by a window with a mountain view at dusk: open notebook with handwriting too small and blurred to read, a pen, over-ear headphones and a tablet with a dark blank screen, a cup of tea. Calm focused study mood, soft window light mixed with a warm desk lamp.

### 7. `feature-music.png` — 1024×1024 (isteğe bağlı)
Lens: Leica Noctilux-M 50mm f/0.95 ASPH. Exposure: 1/250 sec, f/1.4, ISO 200.
A person seen from behind sitting on a lakeside bench at sunset, wearing headphones, head slightly tilted to the music, lake and mountains glowing pink and lavender, creamy background bokeh. Peaceful, no visible face.

## Sonra (Claude tarafı)
PR birleşince: PNG'ler `docs/image-originals/landing/` içinde kalır; WebP'ye çevrilip `public/images/landing/` altına
(hero 5:4, how 4:3, cta 21:9, og 1200×630) konur, `src/features/landing/images.ts` ve TR/DE/EN alt metinleri güncellenir,
`index.html` içinde og:image / twitter:image ayarlanır.

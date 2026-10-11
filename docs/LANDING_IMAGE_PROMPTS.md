# Landing görselleri v2 — ChatGPT için promptlar

**Neden v2?** İlk sette yedi görselin hepsi aynı pembe-lavanta gün batımında çıktı: aynı renkler, aynı "parlak" ışık,
aynı kusursuz kompozisyon. Bu hem tekrar ediyor hem de yapay zekâ ürünü olduğu belli oluyor. v2'de **her görselin kendi
mevsimi, saati, havası ve renk dünyası var**. Marka rengi fotoğraflara zorlanmıyor; sayfa rengini zaten kendisi taşıyor.
Liste ve yerleşim: `docs/LANDING_IMAGES.md`.

## ChatGPT'ye verilecek görev (kopyala-yapıştır)

> Repo: `furesat/Newdeutsch`. `docs/LANDING_IMAGE_PROMPTS.md` dosyasındaki 7 fotoğrafı yerleşik görsel üretimle **yeniden** oluştur:
> hero, how, cta ve og 1536×1024; feature-speak, feature-exam ve feature-music 1024×1024; hepsi PNG.
> Her promptun başına "Ortak stil", sonuna "Negatif" bloğunu ekle. Yedi görseli yan yana koyduğunda **renkleri ve ışıkları birbirinden
> belirgin şekilde farklı** olmalı; ikisi aynı saat ya da aynı renk paletinde çıkarsa o görseli yeniden üret.
> Dosyaları aynı adlarla **`docs/image-originals/landing/`** içine koy, eskilerin üzerine yaz. public/ klasörüne ve kod dosyalarına dokunma.
> Yeni dal: **`codex/landing-images-v2`**. Tek commit: "Landing photos v2 (originals)". `main`'e karşı PR aç, açıklama: `done`.
> Yazı, harf, logo, marka, okunur tabela, bayrak yok; gerçek ya da tanınmış kişi yok, kişisel referans fotoğrafı kullanma; alkol yok.

## Ortak stil (her promptun başına)

A candid documentary photograph, as if taken by a good photographer who happened to be there — not a staged advertisement.
Shot on 35 mm film (Kodak Portra 400 look): fine natural grain, slightly imperfect focus outside the subject, true-to-life colours,
gentle contrast, realistic exposure. Ordinary everyday people of different ages and backgrounds, natural posture, real clothing with
wrinkles, real places with a little clutter and wear. Composition slightly off-centre and natural, not symmetrical. Set in Austria
(everyday streets, buildings, nature), but not a postcard. Light and colour exactly as described in the scene — do not add a sunset,
golden glow or pink sky unless the scene asks for it.

## Negatif (her promptun sonuna)

Avoid: any text, letters, numbers, logos, brand names, readable signs or screens, flags, watermarks; sunset or golden-hour glow unless
requested; pink, purple or teal-orange colour grading; glowing haze, light rays, lens flare, bokeh balls; HDR, oversaturation,
oversharpening; plastic or waxy skin, perfect teeth, model poses, people looking into the camera; symmetrical "epic" landscapes;
CGI or 3D render look; distorted hands; stock-photo look; alcohol.

## Promptlar (her biri farklı mevsim / saat / renk)

### 1. `hero.png` — 1536×1024 · sonbahar, yağmurlu öğleden sonra · sıcak kahve + ıslak gri taş
Lens 35 mm, 1/250 s, f/2.8, ISO 400. A narrow old-town lane in a small Austrian town on a rainy late-autumn afternoon. Wet cobblestones
reflect the warm light spilling from a small café window. A young woman (early thirties) in a mustard-yellow raincoat stands under the
café awning, slightly right of centre, half turned away, earbuds in, reading something on her phone with a small smile. Fallen leaves,
a bicycle leaning against the wall, a few passers-by with umbrellas blurred in the background. Colours: muted greys, browns, warm
yellow window light. The left third is calmer and darker (wall, shadow) so a headline can sit there.

### 2. `how.png` — 1536×1024 · ekim sabahı sis · soğuk gri-yeşil + altın sarısı karaçamlar
Lens 28 mm, 1/320 s, f/5.6, ISO 200. A narrow hiking path with rough stone steps climbing through an autumn larch forest in thick
morning fog. The larches are golden-yellow, the fog is cool grey, the grass is wet and dark green. The path disappears upward into the
fog. One hiker with a backpack, small, seen from behind, a few steps ahead. No sunrise, no rays — flat, soft, foggy light.

### 3. `cta.png` — 1536×1024 · kış, açık öğle · beyaz kar + derin mavi gökyüzü
Lens 35 mm, 1/500 s, f/4, ISO 100. View through the window of a regional train on a bright, cold winter midday: snowy valley, dark
pine trees, a frozen river and a small village with snow on the roofs under a clear deep-blue sky. Inside the train on the left: a
seat back, the window frame and a passenger's hand holding a paper coffee cup, in soft shadow. The left half stays darker and simple
so white text can sit on it; the landscape fills the right half.

### 4. `og.png` — 1536×1024 · bahar sabahı · taze yeşil + açık mavi
Lens 50 mm, 1/500 s, f/5.6, ISO 100. Early spring morning by a wide river: a cycle path along the bank, fresh light-green trees, a
few fruit trees in white blossom, a clear pale-blue sky. A man in his forties rides a city bicycle on the left third, seen from the
side, wearing a backpack. The right half is open and quiet (sky, water, distant bank) so a title can be added later. Clean, fresh,
cool daylight.

### 5. `feature-speak.png` — 1024×1024 · hafta içi sabah · fırın tezgâhı, karışık ışık
Lens 35 mm, 1/125 s, f/2.8, ISO 800. A busy neighbourhood bakery on a weekday morning. A middle-aged customer with a scarf points at
bread rolls behind the glass counter and talks to the baker, an older woman in an apron who laughs while she reaches for a paper bag.
Shelves of real bread, a slightly messy counter, a queue of two people blurred behind. Mixed light: cool daylight from the door, warm
light above the counter. No readable labels or price signs.

### 6. `feature-exam.png` — 1024×1024 · gece, mutfak masası · tek lambanın sarı ışığı
Lens 50 mm, 1/60 s, f/2, ISO 1600. Late at night at a small kitchen table: an open notebook with handwritten notes (too small to read),
a pencil, an eraser, a few index cards with a rubber band, a mug of tea, phone face down, over-ear headphones. One warm desk lamp,
the rest of the kitchen dark. A sleeping cat at the edge of the table. Tired but focused, real, slightly messy — no window view.

### 7. `feature-music.png` — 1024×1024 · yaz öğleden sonrası, park · güçlü güneş + yeşil çimen
Lens 35 mm, 1/1000 s, f/5.6, ISO 100. A hot summer afternoon in a city park: a young man lies on the grass on a thin blanket, eyes
closed, big headphones on, one hand tapping on his chest to the music. Strong high sun, crisp short shadows, saturated but natural
green grass, a water bottle and a book next to him, other people far away in the background. Bright, airy, everyday.

## Kontrol listesi (ChatGPT ve benim için)
- Yedi görsel yan yana: yağmurlu sonbahar · sisli orman · karlı kış · bahar sabahı · fırın · gece masa · yaz parkı → hiçbiri gün batımı değil.
- Kimse kameraya bakmıyor; yüzler doğal, poz yok.
- Okunur yazı yok (tabela, ekran, etiket, defter).

## Sonra (Claude tarafı)
PR birleşince PNG'ler `docs/image-originals/landing/` içinde kalır; WebP'ye yeniden çevrilip `public/images/landing/` altına aynı
adlarla yazılır (hero/how 1400 px, cta 1600 px, kartlar 720 px, og.jpg 1200×630). Hero alt metni (TR/DE/EN) yeni sahneye göre güncellenir.

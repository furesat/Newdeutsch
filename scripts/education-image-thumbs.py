#!/usr/bin/env python3
"""Ders/modül kapaklarının küçük kareleri: public/images/<klasör>/<ad>.webp -> <klasör>/thumb/<ad>.webp (256 px). Pillow gerekir."""
from pathlib import Path
from PIL import Image, ImageOps

for folder in ('lessons', 'c1-lessons', 'modules'):
    root = Path('public/images') / folder
    (root / 'thumb').mkdir(exist_ok=True)
    for src in root.glob('*.webp'):
        dst = root / 'thumb' / src.name
        if not dst.exists() or dst.stat().st_mtime < src.stat().st_mtime:
            ImageOps.fit(Image.open(src).convert('RGB'), (256, 256), Image.LANCZOS).save(dst, quality=78)

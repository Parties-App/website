"""Makes the smaller and the AVIF versions of the pictures of the page. Needs Pillow 11.3 or later.

    python film/pictures.py public/media

The WebP without a number in its name is the picture itself, at its full width: replace that one, then run this.
"""
import sys
from pathlib import Path

from PIL import Image

# The widths of each picture; the last is the full one, for which only the AVIF is made.
WIDTHS = {
    "parties-poster": [1000, 1600],
    "stream": [800, 1600],
    "room": [728, 1456],
    "chat": [1272],
    "iphone-room": [400, 640],
    "iphone-chat": [400, 640],
}

media = Path(sys.argv[1])
for name, widths in WIDTHS.items():
    full = Image.open(media / f"{name}.webp")
    if full.mode == "RGBA" and full.getextrema()[3] == (255, 255):
        full = full.convert("RGB")
    if full.width != widths[-1]:
        sys.exit(f"{name}.webp is {full.width} wide, not {widths[-1]}")
    for width in widths:
        picture = full.resize((width, round(full.height * width / full.width)), Image.LANCZOS)
        # Full colour resolution keeps the small coloured text of the window sharp.
        picture.save(media / f"{name}-{width}.avif", quality=62, subsampling="4:4:4", speed=2)
        if width != full.width:
            picture.save(media / f"{name}-{width}.webp", quality=84, method=6)

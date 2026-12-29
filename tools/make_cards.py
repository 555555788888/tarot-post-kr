# -*- coding: utf-8 -*-
"""타로 우체국 (@tarot.post.kr) 78장 풀덱 에셋 생성기
- downloads/fortune-sample/tarot_cards/src_*.png (메이저 22장)
- downloads/fortune-sample/tarot_cards/minor_{wands,cups,swords,pentacles}/*.png (마이너 56장)
  → assets/cards/{major_00..21, wands_01..14, cups_01..14, swords_01..14, pentacles_01..14}.webp
  (520×780 WebP q72, 832×1248 원본에서 LANCZOS 축소 — 카드 도안 그대로 2:3)
필요: Pillow (webp 지원)
"""
import os
from PIL import Image

HERE = os.path.dirname(os.path.abspath(__file__))
SITE = os.path.dirname(HERE)
WS = os.path.dirname(os.path.dirname(SITE))
SRC = os.path.join(WS, "downloads", "fortune-sample", "tarot_cards")
OUT = os.path.join(SITE, "assets", "cards")

W, H, Q = 520, 780, 72

MAJOR = [
    "fool", "magician", "priestess", "empress", "emperor", "hierophant",
    "lovers", "chariot", "strength", "hermit", "wheel", "justice",
    "hangedman", "death", "temperance", "devil", "tower", "star",
    "moon", "sun", "judgement", "world",
]

SUITS = ["wands", "cups", "swords", "pentacles"]

RANK_SUFFIX = ["", "", "", "", "", "", "", "", "", "", "_page", "_knight", "_queen", "_king"]


def save_webp(src_path, out_name):
    im = Image.open(src_path).convert("RGB").resize((W, H), Image.LANCZOS)
    p = os.path.join(OUT, out_name)
    im.save(p, "WEBP", quality=Q, method=6)
    return os.path.getsize(p)


def main():
    os.makedirs(OUT, exist_ok=True)
    total = 0
    count = 0
    for i, name in enumerate(MAJOR):
        src = os.path.join(SRC, "src_%s.png" % name)
        total += save_webp(src, "major_%02d.webp" % i)
        count += 1
    for suit in SUITS:
        for n in range(1, 15):
            if n == 1:
                fname = "%s_01_ace.png" % suit
            elif n <= 10:
                fname = "%s_%02d.png" % (suit, n)
            else:
                fname = "%s_%02d_%s.png" % (suit, n, RANK_SUFFIX[n - 1][1:])
            src = os.path.join(SRC, "minor_" + suit, fname)
            total += save_webp(src, "%s_%02d.webp" % (suit, n))
            count += 1
    print("wrote %d cards → %s (%.1f MB total, avg %.0f KB)" % (
        count, OUT, total / 1024 / 1024, total / 1024 / count))


if __name__ == "__main__":
    main()

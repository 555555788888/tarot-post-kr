# -*- coding: utf-8 -*-
"""타로 우체국 (@tarot.post.kr) 사이트 에셋 생성기
- assets/og-image.png (1200×630)  : OG/Twitter 카드
- assets/apple-touch-icon.png (180×180)
- assets/tarot/{lovers,star,hermit}.jpg : 영상에 쓴 타로 카드 일러스트 축소본
- assets/favicon.svg
필요: Pillow, numpy / 입력: downloads/fortune-sample/tarot_cards/src_*.png, zodiac_sample/fonts/*
"""
import os
import math
import numpy as np
from PIL import Image, ImageDraw, ImageFont, ImageFilter

HERE = os.path.dirname(os.path.abspath(__file__))
SITE = os.path.dirname(HERE)
WS = os.path.dirname(os.path.dirname(SITE))
SRC_TAROT = os.path.join(WS, "downloads", "fortune-sample", "tarot_cards")
FONTS = os.path.join(WS, "downloads", "fortune-sample", "zodiac_sample", "fonts")
OUT = os.path.join(SITE, "assets")

F_JUA = os.path.join(FONTS, "Jua-Regular.ttf")
F_XB = os.path.join(FONTS, "NanumSquareRoundEB.ttf")
F_B = os.path.join(FONTS, "NanumSquareRoundB.ttf")
F_R = os.path.join(FONTS, "NanumSquareRoundR.ttf")

GREEN = (24, 55, 44)
GREEN_DEEP = (15, 40, 32)
GREEN_MID = (47, 98, 79)
INK_SOFT = (74, 96, 84)
BURG = (122, 36, 51)
GOLD = (181, 148, 91)
GOLD_DARK = (142, 110, 58)
GOLD_LIGHT = (228, 198, 141)
GOLD_PALE = (247, 230, 190)


def font(path, size):
    return ImageFont.truetype(path, size)


def rounded_mask(w, h, r, ss=2):
    m = Image.new("L", (w * ss, h * ss), 0)
    ImageDraw.Draw(m).rounded_rectangle([0, 0, w * ss - 1, h * ss - 1], radius=r * ss, fill=255)
    return m.resize((w, h), Image.LANCZOS)


def grad_round_rect(w, h, r, c_top, c_bot):
    ys = np.linspace(0, 1, h, dtype=np.float32)[:, None, None]
    ct = np.array(c_top, dtype=np.float32)[None, None, :]
    cb = np.array(c_bot, dtype=np.float32)[None, None, :]
    arr = np.repeat(ct * (1 - ys) + cb * ys, w, axis=1)
    img = Image.fromarray(np.clip(arr, 0, 255).astype(np.uint8), "RGB").convert("RGBA")
    img.putalpha(rounded_mask(w, h, r))
    return img


def paper_bg(w, h):
    yy, xx = np.mgrid[0:h, 0:w].astype(np.float32)
    u = xx / (w - 1)
    v = yy / (h - 1)
    c_center = np.array([252, 247, 238], dtype=np.float32)
    c_edge = np.array([237, 226, 206], dtype=np.float32)
    r = np.sqrt((u - 0.45) ** 2 + ((v - 0.42) * 0.9) ** 2) / 0.82
    t = np.clip(r, 0, 1) ** 1.5
    img = c_center[None, None, :] * (1 - t[..., None]) + c_edge[None, None, :] * t[..., None]
    rng = np.random.default_rng(1218)
    n = rng.normal(0, 1, (h // 2, w // 2)).astype(np.float32)
    n = np.array(Image.fromarray(((n * 0.5 + 0.5).clip(0, 1) * 255).astype(np.uint8)).resize((w, h), Image.BICUBIC), dtype=np.float32) / 255.0 - 0.5
    img += n[..., None] * 6.0
    img += rng.normal(0, 1, (h, w, 1)).astype(np.float32) * 1.4
    return Image.fromarray(np.clip(img, 0, 255).astype(np.uint8), "RGB")


def draw_diamond(d, cx, cy, r, col):
    d.polygon([(cx, cy - r), (cx + r, cy), (cx, cy + r), (cx - r, cy)], fill=col)


def draw_wax_seal(img, cx, cy, r, seed=77, emblem="moon"):
    """버건디 실링왁스 — 살짝 울퉁불퉁한 원 + 안쪽 링 + 달/별 엠블럼."""
    rng = np.random.default_rng(seed)
    n = 72
    pts = []
    for i in range(n):
        a = 2 * math.pi * i / n
        wobble = 1.0 + 0.035 * math.sin(a * 5 + seed) + rng.normal(0, 0.006)
        pts.append((cx + math.cos(a) * r * wobble, cy + math.sin(a) * r * wobble))

    ss = 3
    size = int(r * 2 + 20)
    lay = Image.new("RGBA", (size * ss, size * ss), (0, 0, 0, 0))
    d = ImageDraw.Draw(lay)
    c = size * ss / 2
    rr = r * ss
    # drop shadow
    sh = Image.new("RGBA", (size * ss, size * ss), (0, 0, 0, 0))
    ImageDraw.Draw(sh).ellipse([c - rr - 2 * ss, c - rr + 4 * ss, c + rr + 2 * ss, c + rr + 6 * ss], fill=(40, 12, 18, 120))
    sh = sh.filter(ImageFilter.GaussianBlur(4 * ss))
    lay.alpha_composite(sh)

    # base body (radial-ish: top-left highlight via layered ellipses)
    d = ImageDraw.Draw(lay)
    poly = [((px - cx) * ss + c, (py - cy) * ss + c) for px, py in pts]
    d.polygon(poly, fill=(122, 36, 51, 255))
    for k, col in [(0.86, (140, 48, 64, 255)), (0.66, (156, 58, 75, 150)), (0.42, (178, 76, 93, 120))]:
        ox = -rr * 0.10
        oy = -rr * 0.12
        d.ellipse([c + ox - rr * k, c + oy - rr * k, c + ox + rr * k, c + oy + rr * k], fill=col)
    # inner ring
    for k, wd in [(0.80, 1.6), (0.74, 1.0)]:
        d.ellipse([c - rr * k, c - rr * k, c + rr * k, c + rr * k], outline=(247, 230, 190, 150), width=int(wd * ss))
    # emblem: crescent + star
    if emblem == "moon":
        e = Image.new("RGBA", (size * ss, size * ss), (0, 0, 0, 0))
        ed = ImageDraw.Draw(e)
        R = rr * 0.50
        ed.ellipse([c - R, c - R, c + R, c + R], fill=(247, 230, 190, 240))
        off = rr * 0.24
        ed.ellipse([c - R + off, c - R - off * 0.35, c + R + off, c + R - off * 0.35], fill=(0, 0, 0, 0))
        # punch out using mask
        mask = Image.new("L", (size * ss, size * ss), 255)
        md = ImageDraw.Draw(mask)
        md.ellipse([c - R + off, c - R - off * 0.35, c + R + off, c + R - off * 0.35], fill=0)
        e.putalpha(Image.composite(e.split()[3], Image.new("L", e.size, 0), mask))
        lay.alpha_composite(e)
        # small 4-point star
        sx, sy, sr = c + rr * 0.36, c - rr * 0.28, rr * 0.17
        d = ImageDraw.Draw(lay)
        star = []
        for i in range(8):
            a = math.pi / 4 * i - math.pi / 2
            rad = sr if i % 2 == 0 else sr * 0.34
            star.append((sx + math.cos(a) * rad, sy + math.sin(a) * rad))
        d.polygon(star, fill=(247, 230, 190, 240))
    lay = lay.resize((size, size), Image.LANCZOS)
    img.alpha_composite(lay, (int(cx - size / 2), int(cy - size / 2)))


def draw_envelope(img, x0, y0, x1, y1, radius=26, seal=True, rotate=0.0, seed=77):
    w, h = x1 - x0, y1 - y0
    pad = 50
    base = Image.new("RGBA", (w + pad * 2, h + pad * 2), (0, 0, 0, 0))
    bx, by = pad, pad
    # shadow
    sh = Image.new("RGBA", base.size, (0, 0, 0, 0))
    ImageDraw.Draw(sh).rounded_rectangle([bx + 4, by + 14, bx + w - 4, by + h + 14], radius=radius, fill=(30, 45, 36, 110))
    sh = sh.filter(ImageFilter.GaussianBlur(12))
    base.alpha_composite(sh)
    # body
    body = grad_round_rect(w, h, radius, (52, 104, 84), (15, 40, 32))
    base.alpha_composite(body, (bx, by))
    d = ImageDraw.Draw(base, "RGBA")
    d.rounded_rectangle([bx + 1, by + 1, bx + w - 2, by + h - 2], radius=radius - 1, outline=GOLD_LIGHT + (255,), width=3)
    ax, ay = bx + w / 2.0, by + h * 0.60
    d.line([(bx + 26, by + 14), (ax, ay)], fill=(160, 196, 176, 130), width=3)
    d.line([(bx + w - 26, by + 14), (ax, ay)], fill=(160, 196, 176, 130), width=3)
    d.line([(bx + 26, by + h - 14), (ax, ay)], fill=(236, 208, 148, 135), width=3)
    d.line([(bx + w - 26, by + h - 14), (ax, ay)], fill=(236, 208, 148, 135), width=3)
    if seal:
        draw_wax_seal(base, ax, ay, int(min(w, h) * 0.185), seed=seed, emblem="moon")
    if rotate:
        base = base.rotate(rotate, expand=True, resample=Image.BICUBIC)
    img.alpha_composite(base, (int(x0 - pad), int(y0 - pad)))


def make_tarot_art():
    out_dir = os.path.join(OUT, "tarot")
    os.makedirs(out_dir, exist_ok=True)
    for name, src in [("lovers", "src_lovers.png"), ("star", "src_star.png"), ("hermit", "src_hermit.png")]:
        im = Image.open(os.path.join(SRC_TAROT, src)).convert("RGB").resize((480, 720), Image.LANCZOS)
        p = os.path.join(out_dir, name + ".jpg")
        im.save(p, "JPEG", quality=86, optimize=True, progressive=True)
        print("wrote", p, os.path.getsize(p) // 1024, "KB")


def make_og():
    W, H = 1200, 630
    img = paper_bg(W, H).convert("RGBA")
    d = ImageDraw.Draw(img, "RGBA")
    d.rounded_rectangle([22, 22, W - 22, H - 22], radius=28, outline=GREEN + (255,), width=3)
    d.rounded_rectangle([34, 34, W - 34, H - 34], radius=20, outline=(181, 148, 91, 180), width=1)

    # left column text
    # chip
    chip_txt = "타로 우체국 · @tarot.post.kr"
    f_chip = font(F_XB, 25)
    tw = d.textlength(chip_txt, font=f_chip)
    cx0, cy0, cw, ch = 78, 68, tw + 56, 50
    d.rounded_rectangle([cx0, cy0, cx0 + cw, cy0 + ch], radius=25, fill=GREEN + (255,), outline=GOLD + (255,), width=2)
    d.text((cx0 + cw / 2, cy0 + ch / 2 + 1), chip_txt, font=f_chip, fill=GOLD_PALE + (255,), anchor="mm")

    # title
    d.text((76, 150), "오늘, 당신에게", font=font(F_JUA, 52), fill=INK_SOFT + (255,), anchor="la")
    d.text((74, 212), "도착한 편지", font=font(F_JUA, 108), fill=GREEN + (255,), anchor="la")
    d.text((74, 332), "한 장", font=font(F_JUA, 108), fill=GREEN + (255,), anchor="la")
    # small burgundy accent line + sub copy
    d.line([(80, 466), (130, 466)], fill=BURG + (255,), width=5)
    d.text((146, 466), "편지 한 장 뽑기 · 띠별 운세 · 고민 사연 우체통", font=font(F_B, 27), fill=BURG + (255,), anchor="lm")
    d.text((80, 520), "실링왁스 봉투에서 오늘의 타로 편지를 열어 보세요.", font=font(F_B, 25), fill=INK_SOFT + (255,), anchor="la")
    d.text((80, 566), "@tarot.post.kr", font=font(F_XB, 24), fill=GOLD_DARK + (255,), anchor="la")

    # right column: tarot card (star) tilted behind + envelope in front
    card = Image.open(os.path.join(SRC_TAROT, "src_star.png")).convert("RGB").resize((236, 354), Image.LANCZOS).convert("RGBA")
    # card cream frame
    frame = Image.new("RGBA", (260, 400), (0, 0, 0, 0))
    fd = ImageDraw.Draw(frame)
    fd.rounded_rectangle([0, 0, 259, 399], radius=18, fill=(253, 248, 236, 255), outline=GOLD + (255,), width=3)
    frame.alpha_composite(card, (12, 12))
    fd.text((130, 379), "XVII · 별", font=font(F_JUA, 22), fill=GREEN + (255,), anchor="mm")
    sh = Image.new("RGBA", frame.size, (0, 0, 0, 0))
    ImageDraw.Draw(sh).rounded_rectangle([6, 8, 253, 396], radius=18, fill=(40, 30, 12, 90))
    sh = sh.filter(ImageFilter.GaussianBlur(9))
    card_spr = Image.new("RGBA", (300, 440), (0, 0, 0, 0))
    card_spr.alpha_composite(sh, (20, 22))
    card_spr.alpha_composite(frame, (20, 20))
    card_spr = card_spr.rotate(-7, resample=Image.BICUBIC, expand=False)
    img.alpha_composite(card_spr, (790, 34))

    draw_envelope(img, 742, 322, 1122, 590, radius=24, seal=True, rotate=4.0, seed=1218)

    out = img.convert("RGB")
    p = os.path.join(OUT, "og-image.png")
    out.save(p, "PNG", optimize=True)
    print("wrote", p, out.size, os.path.getsize(p) // 1024, "KB")
    return out


def make_icons():
    # apple-touch-icon 180×180
    S = 180
    img = Image.new("RGBA", (S, S), (0, 0, 0, 0))
    bg = grad_round_rect(S, S, 0, (36, 80, 64), (15, 40, 32))
    img.alpha_composite(bg)
    d = ImageDraw.Draw(img, "RGBA")
    d.rounded_rectangle([24, 48, 156, 140], radius=20, outline=GOLD_LIGHT + (255,), width=4)
    body = grad_round_rect(128, 88, 18, (52, 104, 84), (20, 52, 41))
    img.alpha_composite(body, (26, 50))
    d.rounded_rectangle([27, 51, 153, 137], radius=17, outline=GOLD_LIGHT + (255,), width=2)
    d.line([(38, 58), (90, 100)], fill=(160, 196, 176, 140), width=3)
    d.line([(142, 58), (90, 100)], fill=(160, 196, 176, 140), width=3)
    d.line([(38, 130), (90, 100)], fill=(236, 208, 148, 145), width=3)
    d.line([(142, 130), (90, 100)], fill=(236, 208, 148, 145), width=3)
    draw_wax_seal(img, 90, 102, 25, seed=1218, emblem="moon")
    out = img.convert("RGB")
    p = os.path.join(OUT, "apple-touch-icon.png")
    out.save(p, "PNG", optimize=True)
    print("wrote", p, out.size, os.path.getsize(p) // 1024, "KB")


FAVICON_SVG = """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#2F624F"/>
      <stop offset="1" stop-color="#0F2820"/>
    </linearGradient>
  </defs>
  <rect width="64" height="64" rx="15" fill="#18372C"/>
  <rect x="8" y="15" width="48" height="35" rx="7" fill="url(#g)" stroke="#E4C68D" stroke-width="2.4"/>
  <path d="M13 20L32 36L51 20" fill="none" stroke="#E4C68D" stroke-opacity=".7" stroke-width="2.2" stroke-linejoin="round"/>
  <path d="M13 46L32 36L51 46" fill="none" stroke="#E4C68D" stroke-opacity=".5" stroke-width="1.8" stroke-linejoin="round"/>
  <circle cx="32" cy="37" r="8.5" fill="#7A2433" stroke="#E4C68D" stroke-width="1.6"/>
  <path d="M36 32.5A5.6 5.6 0 1 0 36 41.5A4.3 4.3 0 1 1 36 32.5Z" fill="#F7E6BE"/>
</svg>
"""


def make_favicon_svg():
    p = os.path.join(OUT, "favicon.svg")
    with open(p, "w", encoding="utf-8") as f:
        f.write(FAVICON_SVG)
    print("wrote", p)


if __name__ == "__main__":
    os.makedirs(OUT, exist_ok=True)
    make_tarot_art()
    make_og()
    make_icons()
    make_favicon_svg()

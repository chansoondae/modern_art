#!/usr/bin/env python3
"""
공유 미리보기(OG) 카드 만들기 — 1200×630 (카카오톡 · 페이스북 · X 권장 비율 1.91:1)

  public/og/home.jpg        홈(전시 소개)
  public/og/works/14.jpg    작품별 카드: 왼쪽 작품 이미지, 오른쪽 번호 · 제목(국문/영문) · 작가 · 전시명

실행:  python3 scripts/make_og.py
필요:  Pillow (pip install pillow), macOS 기본 글꼴 Apple SD Gothic Neo
작품 이미지(public/works/)나 작품 정보(app/data/works.ts)를 바꾸면 다시 실행하세요.
"""
import json
import os
import re
import sys
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "public" / "og"
W, H = 1200, 630
# 네이버 등은 1.91:1 카드를 약 1.67:1로 가운데만 잘라 보여 줌(양옆 약 75px씩 잘림).
# 글자·작품은 좌우 SAFE(100px) 안쪽에만 둠. 배경·그림은 가장자리까지 채움
SAFE = 100
PAPER = (251, 250, 247)
INK = (20, 20, 20)
INK2 = (70, 68, 64)
MUTE = (122, 118, 110)
BEIGE = (243, 238, 228)

FONT = os.environ.get("OG_FONT", "/System/Library/Fonts/AppleSDGothicNeo.ttc")
SERIF_BI = "/System/Library/Fonts/Supplemental/Georgia Bold Italic.ttf"
SERIF_I = "/System/Library/Fonts/Supplemental/Georgia Italic.ttf"


def font(size, weight="regular"):
    idx = {"regular": 0, "medium": 2, "semibold": 4, "bold": 6}[weight]
    return ImageFont.truetype(FONT, size, index=idx)


def serif(size, bold=True):
    path = SERIF_BI if bold else SERIF_I
    return ImageFont.truetype(path, size) if Path(path).exists() else font(size, "bold")


def hexrgb(h):
    h = h.lstrip("#")
    return tuple(int(h[i : i + 2], 16) for i in (0, 2, 4))


def load_data():
    works_src = (ROOT / "app/data/works.ts").read_text(encoding="utf-8")
    works = json.loads(works_src[works_src.index("= [") + 2 : works_src.rindex("]") + 1])
    content = (ROOT / "app/data/content.ts").read_text(encoding="utf-8")
    sections = {}
    for m in re.finditer(r'id: "(\w+)", path: "\w+", mark: "(\w+)", color: "(#[0-9a-f]{6})"', content):
        sections[m.group(1)] = {"mark": m.group(2), "color": hexrgb(m.group(3))}
    labels = {}
    for m in re.finditer(r'id: "(\w+)"[\s\S]*?ko: \{ label: "([^"]+)", title: "([^"]+)"[\s\S]*?en: \{ label: "([^"]+)", title: "([^"]+)"', content):
        labels[m.group(1)] = (m.group(2), m.group(3), m.group(4), m.group(5))
    hl = set(int(x) for x in re.search(r"HIGHLIGHTS = new Set\(\[([^\]]+)\]", content).group(1).split(","))
    return works, sections, labels, hl


def work_image(no):
    d = ROOT / "public" / "works"
    for name in sorted(os.listdir(d)) if d.exists() else []:
        m = re.match(r"^(\d{1,3})(?!\d)", name)
        if m and int(m.group(1)) == no and re.search(r"\.(jpe?g|png|webp)$", name, re.I):
            return Image.open(d / name).convert("RGB")
    return None


def wrap(draw, text, fnt, max_w, max_lines):
    """한글은 글자 단위, 영문은 단어 단위로 줄바꿈. 넘치면 말줄임."""
    # 띄어쓰기 단위로 줄바꿈하고, 한 단어가 한 줄보다 길 때만 글자 단위로 쪼갬
    tokens = []
    for tok in re.findall(r"\S+\s*", text):
        if draw.textlength(tok.rstrip(), font=fnt) > max_w:
            tokens.extend(list(tok))
        else:
            tokens.append(tok)
    lines, cur = [], ""
    for tok in tokens:
        trial = cur + tok
        if draw.textlength(trial.rstrip(), font=fnt) <= max_w or not cur:
            cur = trial
        else:
            lines.append(cur.rstrip())
            cur = tok.lstrip()
    if cur:
        lines.append(cur.rstrip())
    if len(lines) > max_lines:
        lines = lines[:max_lines]
        last = lines[-1]
        while draw.textlength(last + "…", font=fnt) > max_w and last:
            last = last[:-1]
        lines[-1] = last.rstrip(" .,;:·—-") + "…"
    return lines


def fit_title(draw, text, max_w, sizes, max_lines=2, weight="bold"):
    for size in sizes:
        f = font(size, weight)
        lines = wrap(draw, text, f, max_w, 99)
        if len(lines) <= max_lines:
            return f, lines
    f = font(sizes[-1], weight)
    return f, wrap(draw, text, f, max_w, max_lines)


def footer(draw, x, y, color, max_w):
    draw.rectangle([x, y, x + 60, y + 5], fill=color)
    ko = font(26, "bold")
    draw.text((x, y + 18), "모던 아트의 탄생", font=ko, fill=INK)
    en = "Modern Art in Times of Change"
    ex = x + draw.textlength("모던 아트의 탄생 ", font=ko)
    for size in (20, 19, 18, 17, 16):
        ef = serif(size, False)
        if ex + draw.textlength(en, font=ef) <= x + max_w:
            break
    draw.text((ex, y + 22 + (20 - size) // 2), en, font=ef, fill=INK2)
    draw.text((x, y + 56), "국립중앙박물관 특별전시실 1 · 2026.11.27 – 2027.4.18", font=font(19, "medium"), fill=MUTE)


def make_work(w, sections, labels, hl):
    sec = sections[w["sec"]]
    color = sec["color"]
    img = Image.new("RGB", (W, H), PAPER)
    d = ImageDraw.Draw(img)

    # 왼쪽: 작품 (검은 액자 + 연한 배경)
    box = (SAFE, 40, 560, 590)  # 460 × 550 — 왼쪽은 잘리는 영역(SAFE) 밖으로 나가지 않게
    d.rectangle(box, fill=(241, 239, 233))
    art = work_image(w["no"])
    bw, bh = box[2] - box[0] - 24, box[3] - box[1] - 24
    if art:
        art.thumbnail((bw * 2, bh * 2), Image.LANCZOS)
        r = min(bw / art.width, bh / art.height)
        art = art.resize((max(1, int(art.width * r)), max(1, int(art.height * r))), Image.LANCZOS)
        ax = box[0] + (box[2] - box[0] - art.width) // 2
        ay = box[1] + (box[3] - box[1] - art.height) // 2
        img.paste(art, (ax, ay))
    else:
        d.rectangle(box, fill=color)
        d.text((box[0] + 30, box[3] - 220), f"{w['no']:02d}", font=font(200, "bold"), fill=(255, 255, 255))
    d.rectangle(box, outline=INK, width=6)

    # 오른쪽: 텍스트
    x = 600
    maxw = W - x - SAFE
    label_ko, title_ko, label_en, title_en = labels[w["sec"]]
    d.rounded_rectangle([x, 52, x + 40, 84], radius=4, fill=color)
    mark = sec["mark"]
    mf = font(17, "bold")
    d.text((x + 20 - d.textlength(mark, font=mf) / 2, 58), mark, font=mf, fill=(255, 255, 255))
    d.text((x + 52, 56), f"{label_ko} · {title_ko}", font=font(22, "medium"), fill=INK2)

    y = 108
    d.text((x, y + 34), "No.", font=serif(34), fill=color)
    d.text((x + 66, y), f"{w['no']:02d}", font=serif(86), fill=color)
    if w["no"] in hl:
        sx = x + 66 + d.textlength(f"{w['no']:02d}", font=serif(86)) + 18
        d.rounded_rectangle([sx, y + 34, sx + 120, y + 72], radius=19, fill=INK)
        d.text((sx + 16, y + 39), "★ 주요작", font=font(21, "bold"), fill=(255, 255, 255))

    # 제목 블록: 아래 전시명(footer, y=500)과 겹치지 않을 때까지 글자 크기 · 영문 줄 수를 줄임
    FOOT = 486
    ef = serif(28, True)
    af = font(28, "bold")
    lf = serif(22, False)  # 영문 작가명은 악센트(é · ü · â 등)가 있는 글꼴로
    for tsize, en_max in [(52, 2), (46, 2), (42, 2), (40, 1), (36, 1), (32, 1)]:
        tf = font(tsize, "bold")
        tlines = wrap(d, w["title"]["ko"], tf, maxw, 2)
        elines = wrap(d, w["title"]["en"], ef, maxw, en_max)
        lh = int(tf.size * 1.22)
        y_end = 222 + lh * len(tlines) + 4 + 38 * len(elines) + 18 + 18 + 40 + 28
        if y_end <= FOOT:
            break

    y = 222
    for line in tlines:
        d.text((x, y), line, font=tf, fill=INK)
        y += lh
    y += 4
    for line in elines:
        d.text((x, y), line, font=ef, fill=INK2)
        y += 38
    y += 18
    d.line([x, y, W - SAFE, y], fill=(210, 205, 195), width=2)
    y += 18
    d.text((x, y), w["artist"]["ko"], font=af, fill=INK)
    d.text((x + d.textlength(w["artist"]["ko"] + "  ", font=af), y + 4), f"{w['date']['ko']}", font=font(24), fill=MUTE)
    y += 40
    for line in wrap(d, f"{w['artist']['en']} ({w['life']})", lf, maxw, 1):
        d.text((x, y), line, font=lf, fill=MUTE)

    footer(d, x, 500, color, maxw)
    return img


def make_home(sections):
    img = Image.new("RGB", (W, H), PAPER)
    d = ImageDraw.Draw(img)
    hero = Image.open(ROOT / "public/img/hero.jpg").convert("RGB")
    # 오른쪽 절반을 그림으로 채우기
    pw, ph = 540, H
    r = max(pw / hero.width, ph / hero.height)
    hero = hero.resize((int(hero.width * r) + 1, int(hero.height * r) + 1), Image.LANCZOS)
    hero = hero.crop((0, (hero.height - ph) // 2, pw, (hero.height - ph) // 2 + ph))
    img.paste(hero, (W - pw, 0))
    x = SAFE + 10
    tw = W - pw - x - 40  # 글자 영역 폭 (그림과 40px 띄움)
    d.text((x, 60), "모던 아트의", font=font(80, "bold"), fill=INK)
    d.text((x, 156), "탄생", font=font(80, "bold"), fill=INK)
    d.text((x, 274), "MODERN ART", font=font(38, "bold"), fill=INK)
    d.text((x, 320), "in Times of Change", font=serif(38), fill=INK)
    d.line([x, 396, x + tw, 396], fill=INK, width=3)
    d.text((x, 416), "2026.11.27 – 2027.4.18", font=font(34, "semibold"), fill=INK)
    d.text((x, 464), "국립중앙박물관 특별전시실 1", font=font(25, "bold"), fill=INK)
    d.text((x, 500), "쿤스트하우스 취리히 소장품 특별전", font=font(21, "medium"), fill=INK2)
    d.text((x, 530), "모바일 도슨트", font=font(21, "medium"), fill=INK2)
    stripe = [sections[k]["color"] for k in ["prologue", "sub01", "sub02", "sub03", "sub04", "sub05", "sub06"]]
    sw = tw / len(stripe)
    for i, c in enumerate(stripe):
        d.rectangle([x + i * sw, 574, x + (i + 1) * sw, 582], fill=c)
    d.text((W - pw + 20, H - 40), "Claude Monet, The Cliff at Dieppe, 1882", font=font(18, "medium"), fill=(255, 255, 255))
    return img


def main():
    works, sections, labels, hl = load_data()
    (OUT / "works").mkdir(parents=True, exist_ok=True)
    make_home(sections).save(OUT / "home.jpg", quality=86, optimize=True, progressive=True)
    only = {int(a) for a in sys.argv[1:]}
    for w in works:
        if only and w["no"] not in only:
            continue
        make_work(w, sections, labels, hl).save(OUT / "works" / f"{w['no']}.jpg", quality=84, optimize=True, progressive=True)
    print(f"OG 카드 {len(works) if not only else len(only)}장 + 홈 1장 → {OUT}")


if __name__ == "__main__":
    main()

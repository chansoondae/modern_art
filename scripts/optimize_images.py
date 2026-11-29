#!/usr/bin/env python3
"""
작품 이미지 용량 줄이기 + 썸네일 만들기

  public/works/NN.jpg    다시 압축 (JPEG 품질 85, 프로그레시브). 5% 이상 줄어들 때만 덮어씀
  public/thumbs/NN.jpg   정사각형 썸네일 160×160 (챕터 줄 · 작품 목록용, 점당 약 10KB)

실행:  python3 scripts/optimize_images.py
필요:  Pillow (pip install pillow)
새 작품 이미지를 public/works/에 넣으면 다시 실행하세요. 이미 압축한 이미지는 건너뜁니다.
"""
import io
import re
from pathlib import Path

from PIL import Image, ImageOps

ROOT = Path(__file__).resolve().parent.parent
WORKS = ROOT / "public" / "works"
THUMBS = ROOT / "public" / "thumbs"
THUMB = 160


def save_jpeg(im: Image.Image, quality: int, icc: bytes | None) -> bytes:
    buf = io.BytesIO()
    kw = dict(format="JPEG", quality=quality, optimize=True, progressive=True, subsampling="4:2:0")
    if icc:
        kw["icc_profile"] = icc
    im.save(buf, **kw)
    return buf.getvalue()


def main() -> None:
    THUMBS.mkdir(parents=True, exist_ok=True)
    before = after = thumbs = 0
    for f in sorted(WORKS.iterdir()):
        m = re.match(r"^(\d{1,3})(?!\d)", f.name)
        if not m or f.suffix.lower() not in (".jpg", ".jpeg", ".png", ".webp"):
            continue
        no = int(m.group(1))
        src = Image.open(f)
        icc = src.info.get("icc_profile")
        im = ImageOps.exif_transpose(src).convert("RGB")

        old = f.stat().st_size
        before += old
        if f.suffix.lower() in (".jpg", ".jpeg"):
            data = save_jpeg(im, 85, icc)
            if len(data) < old * 0.95:
                f.write_bytes(data)
        after += f.stat().st_size

        t = ImageOps.fit(im, (THUMB, THUMB), Image.LANCZOS, centering=(0.5, 0.45))
        data = save_jpeg(t, 72, None)
        (THUMBS / f"{no}.jpg").write_bytes(data)
        thumbs += len(data)

    print(f"works:  {before // 1024} KB → {after // 1024} KB")
    print(f"thumbs: {thumbs // 1024} KB")


if __name__ == "__main__":
    main()

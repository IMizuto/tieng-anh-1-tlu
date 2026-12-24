"""Trích xuất 40 trang đề KET (10 đề × 4 trang) sang ảnh WebP nhẹ RAM."""

from __future__ import annotations

import argparse
from pathlib import Path

import pymupdf
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
PDF_PATH = (
    ROOT
    / "ÔN TẬP THI"
    / "1. Bài luyện tập NGHE chuẩn bị cho Mid-term test (TA1_KET 5 _ KET TRAINERS - Listening PRACTICE for Mid-term Tests).pdf"
)
OUT_DIR = ROOT / "app" / "assets" / "extracted"
SUFFIXES = ("p1a", "p1b", "p4", "p5")
EXPECTED_PAGES = 40
DPI = 150
WEBP_QUALITY = 82
WEBP_METHOD = 4


def extract_pages(force: bool = False) -> None:
    if not PDF_PATH.is_file():
        raise SystemExit(f"Không tìm thấy PDF nguồn: {PDF_PATH}")

    OUT_DIR.mkdir(parents=True, exist_ok=True)
    doc = pymupdf.open(PDF_PATH)
    written = 0
    skipped = 0
    total_bytes = 0

    try:
        if len(doc) != EXPECTED_PAGES:
            raise SystemExit(
                f"Số trang PDF không khớp: thực tế {len(doc)}, kỳ vọng {EXPECTED_PAGES}."
            )

        for test_idx in range(1, 11):
            base = (test_idx - 1) * 4
            for offset, suffix in enumerate(SUFFIXES):
                out_path = OUT_DIR / f"t{test_idx:02d}_{suffix}.webp"
                if out_path.exists() and not force:
                    skipped += 1
                    total_bytes += out_path.stat().st_size
                    continue

                page = doc[base + offset]
                pix = page.get_pixmap(dpi=DPI, alpha=False)
                img = Image.frombytes("RGB", [pix.width, pix.height], pix.samples)
                img.save(out_path, "WEBP", quality=WEBP_QUALITY, method=WEBP_METHOD)
                size = out_path.stat().st_size
                total_bytes += size
                written += 1
                del img, pix

        print(
            f"Hoàn tất: tạo mới {written}, bỏ qua {skipped}, "
            f"tổng dung lượng {total_bytes / (1024 * 1024):.2f} MB tại {OUT_DIR}"
        )
    finally:
        doc.close()


def main() -> None:
    parser = argparse.ArgumentParser(description="Trích ảnh trang đề Listening KET ra WebP")
    parser.add_argument(
        "--force",
        action="store_true",
        help="Ghi đè toàn bộ file WebP đã tồn tại",
    )
    args = parser.parse_args()
    extract_pages(force=args.force)


if __name__ == "__main__":
    main()

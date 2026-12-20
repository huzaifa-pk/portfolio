"""
Background removal script using rembg (optional Python alternative).
Requirements:
    pip install "rembg[cpu]" onnxruntime pillow

Usage:
    python scripts/remove-bg.py

Reads:  public/images/profile-original.jpg
Writes: public/images/profile.png  (transparent PNG, trimmed, max 1200px wide)
        public/images/profile.webp (optimized WebP with alpha)
"""

from pathlib import Path
import io
from PIL import Image
from rembg import new_session, remove

ROOT = Path(__file__).resolve().parent.parent
INPUT_PATH = ROOT / "public" / "images" / "profile-original.jpg"
OUTPUT_PNG = ROOT / "public" / "images" / "profile.png"
OUTPUT_WEBP = ROOT / "public" / "images" / "profile.webp"
MAX_WIDTH = 1200


def main() -> None:
    if not INPUT_PATH.exists():
        raise FileNotFoundError(f"Input image not found: {INPUT_PATH}")

    raw_bytes = INPUT_PATH.read_bytes()
    session = new_session("isnet-general-use")

    cutout_bytes = remove(
        raw_bytes,
        session=session,
        alpha_matting=True,
        alpha_matting_foreground_threshold=240,
        alpha_matting_background_threshold=10,
        alpha_matting_erode_size=8,
    )

    image = Image.open(io.BytesIO(cutout_bytes)).convert("RGBA")

    # Trim empty transparent margins around the subject
    bbox = image.getbbox()
    if bbox:
        image = image.crop(bbox)

    # Resize down to max 1200px wide while preserving aspect ratio
    if image.width > MAX_WIDTH:
        new_height = round(image.height * (MAX_WIDTH / image.width))
        image = image.resize((MAX_WIDTH, new_height), Image.Resampling.LANCZOS)

    OUTPUT_PNG.parent.mkdir(parents=True, exist_ok=True)
    image.save(OUTPUT_PNG, format="PNG", optimize=True)
    image.save(OUTPUT_WEBP, format="WEBP", quality=90, method=6)
    print(f"Saved {OUTPUT_PNG} ({image.width}x{image.height})")
    print(f"Saved {OUTPUT_WEBP} ({image.width}x{image.height})")


if __name__ == "__main__":
    main()

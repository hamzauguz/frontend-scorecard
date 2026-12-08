"""Maintainer-only: turns .github/assets/report-<lang>.pdf into a 3-page preview PNG for the README.
Needs poppler (pdftoppm) and Pillow.   python3 scripts/pdf-preview.py
"""
import glob, os, subprocess, tempfile
from PIL import Image, ImageDraw, ImageFilter

ASSETS = ".github/assets"
for pdf in sorted(glob.glob(f"{ASSETS}/report-*.pdf")):
    lang = pdf.rsplit("-", 1)[1].removesuffix(".pdf")
    with tempfile.TemporaryDirectory() as tmp:
        subprocess.run(["pdftoppm", "-r", "90", "-png", pdf, f"{tmp}/p"], check=True)
        pages = [Image.open(p).convert("RGB") for p in sorted(glob.glob(f"{tmp}/p-*.png"))]
    w, h = pages[0].size
    gap, pad = 36, 48
    canvas = Image.new("RGB", (pad * 2 + len(pages) * w + (len(pages) - 1) * gap, pad * 2 + h), "#EEF2FF")
    for i, page in enumerate(pages):
        x, y = pad + i * (w + gap), pad
        shadow = Image.new("RGBA", (w + 40, h + 40), (0, 0, 0, 0))
        ImageDraw.Draw(shadow).rectangle([20, 26, w + 20, h + 26], fill=(15, 23, 42, 60))
        shadow = shadow.filter(ImageFilter.GaussianBlur(10))
        canvas.paste(shadow, (x - 20, y - 20), shadow)
        canvas.paste(page, (x, y))
    canvas.thumbnail((1800, 1800))
    out = f"{ASSETS}/report-preview-{lang}.png"
    canvas.save(out, optimize=True)
    os.remove(pdf)
    print("✓", out, canvas.size)

from pathlib import Path
from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT / "assets" / "techipedia-icon.png"
RES = ROOT / "android" / "app" / "src" / "main" / "res"

if not SOURCE.is_file():
    raise SystemExit(f"Missing supplied Techipedia logo: {SOURCE}")
if not RES.is_dir():
    raise SystemExit(f"Android resources directory not found: {RES}")

with Image.open(SOURCE) as original:
    image = original.convert("RGBA")
    # Keep the supplied square artwork intact; the warm off-white canvas
    # makes it safe for Android's circular and squircle launcher masks.
    for density, size in {
        "mdpi": 48, "hdpi": 72, "xhdpi": 96,
        "xxhdpi": 144, "xxxhdpi": 192,
    }.items():
        folder = RES / f"mipmap-{density}"
        folder.mkdir(parents=True, exist_ok=True)
        icon = image.resize((size, size), Image.Resampling.LANCZOS)
        icon.save(folder / "ic_launcher.png", optimize=True)
        icon.save(folder / "ic_launcher_round.png", optimize=True)

    for density, size in {
        "mdpi": 108, "hdpi": 162, "xhdpi": 216,
        "xxhdpi": 324, "xxxhdpi": 432,
    }.items():
        folder = RES / f"mipmap-{density}"
        folder.mkdir(parents=True, exist_ok=True)
        foreground = image.resize((size, size), Image.Resampling.LANCZOS)
        foreground.save(folder / "ic_launcher_foreground.png", optimize=True)

anydpi = RES / "mipmap-anydpi-v26"
anydpi.mkdir(parents=True, exist_ok=True)
adaptive = '''<?xml version="1.0" encoding="utf-8"?>
<adaptive-icon xmlns:android="http://schemas.android.com/apk/res/android">
    <background android:drawable="@color/techipedia_icon_background" />
    <foreground android:drawable="@mipmap/ic_launcher_foreground" />
</adaptive-icon>
'''
(anydpi / "ic_launcher.xml").write_text(adaptive, encoding="utf-8")
(anydpi / "ic_launcher_round.xml").write_text(adaptive, encoding="utf-8")

values = RES / "values"
values.mkdir(parents=True, exist_ok=True)
color = '''<?xml version="1.0" encoding="utf-8"?>
<resources>
    <color name="techipedia_icon_background">#FEF9F8</color>
</resources>
'''
(values / "techipedia_icon_background.xml").write_text(color, encoding="utf-8")
print("Generated Techipedia Android launcher icons from the supplied T artwork.")

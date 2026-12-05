#!/usr/bin/env python3
"""Bundle index.html + css + js into one self-contained HTML file.

Why: Android Chrome often refuses to load relative CSS/JS when an HTML file is
opened from a file manager (file:// or content://). A single file with inline
styles and scripts works everywhere.
"""
import base64
import re
from pathlib import Path

root = Path(__file__).resolve().parent
html = (root / "index.html").read_text(encoding="utf-8")
css = (root / "css" / "styles.css").read_text(encoding="utf-8")
data = (root / "js" / "data.js").read_text(encoding="utf-8")
app = (root / "js" / "app.js").read_text(encoding="utf-8")

# Inline the stylesheet
html = re.sub(
    r'<link rel="stylesheet" href="css/styles\.css"\s*/?>',
    lambda _m: "<style>\n" + css + "\n</style>",
    html,
)

# Inline every local script, preserving order
def inline_script(m):
    src = m.group(1)
    code = (root / src).read_text(encoding="utf-8")
    return "<script>\n" + code + "\n</script>"

html = re.sub(r'<script src="([^"]+\.js)"></script>', inline_script, html)

# Inline speaker portrait paths as data URIs (they live inside the inlined data.js)
def inline_photo(m):
    path = root / m.group(0)
    if not path.exists():
        print("WARNING missing photo:", path)
        return m.group(0)
    b64 = base64.b64encode(path.read_bytes()).decode("ascii")
    return "data:image/jpeg;base64," + b64

html = re.sub(r'img/speakers/[a-zA-Z0-9_-]+\.jpg', inline_photo, html)

# Inline the cinematic hero artwork too
hero = root / "img" / "hero-speaker.jpg"
if hero.exists():
    hero_uri = "data:image/jpeg;base64," + base64.b64encode(hero.read_bytes()).decode("ascii")
    html = html.replace("img/hero-speaker.jpg", hero_uri)
else:
    print("WARNING missing hero artwork:", hero)

# Inline the speaker-on-stage hero photograph
art = root / "img" / "hero-stage.webp"
if art.exists():
    art_uri = "data:image/webp;base64," + base64.b64encode(art.read_bytes()).decode("ascii")
    html = html.replace("img/hero-stage.webp", art_uri)
else:
    print("WARNING missing hero photograph:", art)

# Safety: no leftover local asset references (fonts CDN is fine)
leftover = [x for x in re.findall(r'(?:src|href)="(?!https?:|#|data:)([^"]+)"', html)
            if '${' not in x]
out = root / "ICPP2026-Program.html"
out.write_text(html, encoding="utf-8")
print("Wrote", out)
if leftover:
    print("WARNING leftover local refs:", leftover)
else:
    print("No local asset references left — fully self-contained.")
print("Size:", round(out.stat().st_size / 1024, 1), "KB")

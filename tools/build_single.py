#!/usr/bin/env python3
"""Bundle the developed site into one self-contained HTML file.

Android Chrome often refuses to load relative CSS/JS/images when an HTML file
is opened via file:// or content://. This inlines everything so the single
file works from any file manager, with fonts degrading to system fonts offline.
"""
import base64
import re
from pathlib import Path

root = Path(__file__).resolve().parent.parent
if (root / "site" / "index.html").exists():
    root = root / "site"
html = (root / "index.html").read_text(encoding="utf-8")

# Inline the stylesheet (keep the version query out of the match).
html = re.sub(
    r'<link rel="stylesheet" href="css/styles\.css[^"]*">',
    lambda m: "<style>\n" + (root / "css" / "styles.css").read_text(encoding="utf-8") + "\n</style>",
    html,
)

# Inline local scripts in order.
def inline_script(m):
    src = m.group(1).split("?")[0]
    return "<script>\n" + (root / src).read_text(encoding="utf-8") + "\n</script>"

html = re.sub(r'<script src="([^"]+\.js[^"]*)"></script>', inline_script, html)

# Inline local fonts referenced from the inlined CSS as data URIs.
def inline_font(m):
    path = (root / m.group(1)).resolve()
    if not path.exists():
        print("WARNING missing font:", path)
        return m.group(0)
    b64 = base64.b64encode(path.read_bytes()).decode("ascii")
    return f"url(data:font/woff2;base64,{b64})"

html = re.sub(r"url\('\.\./(fonts/[a-zA-Z0-9_-]+\.woff2)'\)", inline_font, html)

# Inline every local image as a data URI.
def inline_img(m):
    path = root / m.group(0).split("?")[0]
    if not path.exists():
        print("WARNING missing image:", path)
        return m.group(0)
    mime = "image/webp" if path.suffix == ".webp" else "image/jpeg"
    b64 = base64.b64encode(path.read_bytes()).decode("ascii")
    return f"data:{mime};base64,{b64}"

html = re.sub(r'img/[a-zA-Z0-9_./-]+\.(?:jpg|jpeg|png|webp)(?:\?v=[0-9]+)?', inline_img, html)

out = root / "ICPP2026-Program.html"
out.write_text(html, encoding="utf-8")
print("Wrote", out, "—", round(out.stat().st_size / 1024, 1), "KB")

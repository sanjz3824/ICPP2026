#!/usr/bin/env python3
"""Render the ICPP 2026 hero key visual (plasma torus + laser beams).

Pure Pillow: no external assets, no AI service, fully original output.
Run from the site folder:  python3 tools/render-hero.py
Writes site/img/hero-plasma.png
"""
from __future__ import annotations

import math
import random
from pathlib import Path

from PIL import Image, ImageChops, ImageDraw, ImageFilter

W, H = 1800, 1200
CX, CY = 0.605 * W, 0.485 * H
A, B = 0.335 * W, 0.150 * H          # projected torus radii
TUBE = 0.105                          # half-thickness in rho units

CYAN = (0, 229, 255)
MAGENTA = (255, 43, 214)
LIME = (198, 255, 61)
WHITE = (245, 252, 255)
DARK = (4, 6, 11)

random.seed(20261206)


# ----------------------------------------------------------------- helpers
def radial_mask(size, power=2.2, cx=0.5, cy=0.5, rx=0.5, ry=0.5):
    """Soft radial falloff as an L image (255 centre -> 0 edge)."""
    w, h = size
    small = Image.new("L", (w // 8, h // 8), 0)
    d = ImageDraw.Draw(small)
    sx, sy = w // 8, h // 8
    px, py = cx * sx, cy * sy
    steps = 64
    for i in range(steps, 0, -1):
        f = i / steps
        d.ellipse(
            [px - sx * rx * f, py - sy * ry * f, px + sx * rx * f, py + sy * ry * f],
            fill=int(255 * (1 - f) ** power),
        )
    return small.resize((w, h), Image.BICUBIC)


def colorize(mask, color):
    solid = Image.new("RGB", mask.size, color)
    return Image.composite(solid, Image.new("RGB", mask.size, (0, 0, 0)), mask)


def mul(a, b):
    """ImageChops.multiply that accepts an L mask as the second image."""
    return ImageChops.multiply(a, b if b.mode == "RGB" else b.convert("RGB"))


def screen(base, layer):
    return ImageChops.screen(base, layer)


def glow(base, layer, radii=(6, 22, 60), weights=(1.0, 0.55, 0.35)):
    out = layer
    for r, wgt in zip(radii, weights):
        blur = mul(layer.filter(ImageFilter.GaussianBlur(r)),
                   Image.new("L", layer.size, int(255 * wgt)))
        out = ImageChops.add(out, blur)
    return ImageChops.screen(base, out)


# ----------------------------------------------------------------- base sky
img = Image.new("RGB", (W, H), DARK)

halo = radial_mask((W, H), 2.7, CX / W, CY / H, 0.62, 0.60)
img = screen(img, mul(colorize(halo, (0, 26, 34)), halo))

wash = radial_mask((W, H), 2.0, 0.80, 1.08, 0.72, 0.52)
img = screen(img, mul(colorize(wash, (40, 6, 34)), wash))

noise = Image.effect_noise((W // 10, H // 10), 70).resize((W, H), Image.BICUBIC)
clouds = mul(colorize(noise, (20, 38, 54)), noise)
img = screen(img, mul(clouds, Image.new("L", (W, H), 22)))

# ----------------------------------------------------------------- starfield
stars = Image.new("RGB", (W, H), (0, 0, 0))
sd = ImageDraw.Draw(stars)
for _ in range(240):
    x, y = random.uniform(0, W), random.uniform(0, H)
    r = random.choice((0, 0, 1))
    v = random.randint(40, 150)
    tint = random.choice(((v, v, v), (v // 3, v, v), (v, v // 3, v // 3)))
    sd.ellipse([x - r, y - r, x + r, y + r], fill=tint)
img = screen(img, stars.filter(ImageFilter.GaussianBlur(0.6)))

# ------------------------------------------------------------ perspective grid
grid = Image.new("RGB", (W, H), (0, 0, 0))
gd = ImageDraw.Draw(grid)
horizon = 0.735 * H
vp = (CX, horizon)
for i in range(-14, 15):
    x = CX + i * (W / 12)
    gd.line([vp, (x, H + 40)], fill=(0, 44, 54), width=1)
for j in range(1, 10):
    y = horizon + (H - horizon) * (j / 9) ** 1.9
    gd.line([(-40, y), (W + 40, y)], fill=(0, 32, 40), width=1)
grid = grid.filter(ImageFilter.GaussianBlur(0.8))
grid_fade = Image.linear_gradient("L").resize((W, H)).point(lambda p: 40 + int(p * 0.68))
img = screen(img, mul(grid, grid_fade))

# ------------------------------------------------------------ beams (behind)
beams = Image.new("RGB", (W, H), (0, 0, 0))
bd = ImageDraw.Draw(beams)
target = (CX - A * 1.00, CY - 0.01 * H)
specs = [
    ((-90, 0.285 * H), CYAN, 15),
    ((-90, 0.635 * H), MAGENTA, 12),
]
for (bx, by), col, wdt in specs:
    for k, (ww, f) in enumerate(((wdt, 0.16), (wdt * 0.55, 0.30), (wdt * 0.25, 0.55), (3, 0.9), (1, 1.0))):
        c = tuple(int(ch * f) for ch in col)
        bd.line([(bx, by), target], fill=c, width=max(1, int(ww)))
img = glow(img, beams, radii=(3, 14, 40, 90), weights=(0.60, 0.32, 0.16, 0.08))

# ------------------------------------------------------------------ torus
SW, SH = W // 4, H // 4
sx, sy = CX / 4, CY / 4
sa, sb = A / 4, B / 4

ring_i = bytearray(SW * SH)
core_i = bytearray(SW * SH)
mix_i = bytearray(SW * SH)

for y in range(SH):
    dy = (y - sy) / sb
    for x in range(SW):
        dx = (x - sx) / sa
        rho = math.hypot(dx, dy)
        d = (rho - 1.0) / TUBE
        band = math.exp(-d * d * 3.4)
        theta = math.atan2(dy, dx)
        # light from upper-left + rounded tube cross-section
        light = 0.42 + 0.58 * (0.5 + 0.5 * math.sin(theta + 0.35))
        round_ = 0.62 + 0.38 * math.cos(max(-1.0, min(1.0, d)) * math.pi / 2)
        val = band * light * round_ * 0.74
        halo_band = math.exp(-((rho - 1.0) ** 2) / 0.06) * 0.13
        idx = y * SW + x
        ring_i[idx] = int(255 * min(1.0, val + halo_band))
        core_mod = 0.26 + 0.74 * (0.5 + 0.5 * math.cos(theta - math.pi))
        core_i[idx] = int(255 * 0.32 * core_mod * math.exp(-((rho - 1.0) ** 2) / 0.00045))
        # cyan on the top/beam side, magenta on the right/bottom
        t = 0.5 + 0.5 * math.sin(theta + 0.6)
        t = min(1.0, max(0.0, t))
        mix_i[idx] = int(255 * t)

ring = Image.frombytes("L", (SW, SH), bytes(ring_i)).resize((W, H), Image.BICUBIC)
core = Image.frombytes("L", (SW, SH), bytes(core_i)).resize((W, H), Image.BICUBIC)
mix = Image.frombytes("L", (SW, SH), bytes(mix_i)).resize((W, H), Image.BICUBIC)

plasma_col = Image.composite(colorize(ring, MAGENTA), colorize(ring, CYAN), mix)
plasma = mul(plasma_col, ring)

tex = mul(clouds, Image.new("L", (W, H), 160))
plasma = ImageChops.add(plasma, mul(plasma, tex))
plasma = mul(plasma, Image.new("L", (W, H), 232))

core_col = colorize(core, WHITE)
img = glow(img, ImageChops.add(plasma, mul(core_col, Image.new("L", (W, H), 150))),
           radii=(2, 9, 30, 85), weights=(0.58, 0.30, 0.15, 0.07))

# ------------------------------------------------------------- plasma wisps
wisps = Image.new("RGB", (W, H), (0, 0, 0))
wd = ImageDraw.Draw(wisps)
for k in range(26):
    ang0 = random.uniform(0, math.tau)
    span = random.uniform(0.10, 0.42)
    rr = random.uniform(0.90, 1.10)
    col = CYAN if math.cos(ang0) < 0 else MAGENTA
    pts = []
    steps = 14
    for j in range(steps + 1):
        a = ang0 + span * (j / steps)
        jitter = random.gauss(0, 0.004)
        pts.append((CX + math.cos(a) * A * (rr + jitter),
                    CY + math.sin(a) * B * (rr + jitter)))
    wd.line(pts, fill=tuple(int(c * random.uniform(0.16, 0.46)) for c in col), width=random.choice((1, 2, 3)))
wisps = wisps.filter(ImageFilter.GaussianBlur(4))
img = screen(img, wisps.filter(ImageFilter.GaussianBlur(6)))

# --------------------------------------------------------------- prominences
prom = Image.new("RGB", (W, H), (0, 0, 0))
pd = ImageDraw.Draw(prom)
for ang, height, col in (
    (3.95, 0.050, CYAN),
    (4.55, 0.075, CYAN),
    (5.05, 0.055, CYAN),
    (5.55, 0.042, MAGENTA),
):
    x0 = CX + math.cos(ang) * A
    y0 = CY + math.sin(ang) * B
    x1 = CX + math.cos(ang + 0.16) * A
    y1 = CY + math.sin(ang + 0.16) * B
    mx = (x0 + x1) / 2
    my = min(y0, y1) - height * H
    pts = []
    for j in range(21):
        t = j / 20
        # quadratic Bezier
        px = (1 - t) ** 2 * x0 + 2 * (1 - t) * t * mx + t * t * x1
        py = (1 - t) ** 2 * y0 + 2 * (1 - t) * t * my + t * t * y1
        pts.append((px, py))
    width = random.choice((1, 2))
    pd.line(pts, fill=tuple(int(c * 0.55) for c in col), width=width + 1)
    pd.line(pts, fill=col, width=width)
img = screen(img, prom.filter(ImageFilter.GaussianBlur(1.2)).filter(ImageFilter.GaussianBlur(0.6)))
img = screen(img, prom.filter(ImageFilter.GaussianBlur(9)))

# --------------------------------------------------------------- impact flare
hx, hy = target
flare = radial_mask((W, H), 3.2, hx / W, hy / H, 0.055, 0.06)
img = screen(img, mul(colorize(flare, (215, 255, 255)), flare))

streak = Image.new("RGB", (W, H), (0, 0, 0))
st = ImageDraw.Draw(streak)
st.line([(hx - 95, hy), (hx + 95, hy)], fill=(90, 220, 235), width=1)
st.line([(hx, hy - 46), (hx, hy + 46)], fill=(120, 190, 210), width=1)
img = screen(img, streak.filter(ImageFilter.GaussianBlur(4)))

# ------------------------------------------------------- inner rim hint
rim = Image.new("RGB", (W, H), (0, 0, 0))
rd = ImageDraw.Draw(rim)
rd.ellipse([CX - A * 0.88, CY - B * 0.86, CX + A * 0.88, CY + B * 0.86],
           outline=(0, 58, 66), width=2)
img = screen(img, rim.filter(ImageFilter.GaussianBlur(2.4)))

# ------------------------------------------------------------------- sparks
sparks = Image.new("RGB", (W, H), (0, 0, 0))
sp = ImageDraw.Draw(sparks)
for _ in range(150):
    ang = random.uniform(0, math.tau)
    rad = random.gauss(1.0, 0.09)
    x = CX + math.cos(ang) * A * rad + random.gauss(0, 10)
    y = CY + math.sin(ang) * B * rad + random.gauss(0, 8)
    col = random.choice((CYAN, LIME, MAGENTA, WHITE))
    r = random.choice((0, 0, 1, 1, 2))
    sp.ellipse([x - r, y - r, x + r, y + r], fill=col)
for _ in range(55):
    x = random.uniform(0, W)
    y = random.uniform(0, H)
    r = random.choice((0, 1))
    sp.ellipse([x - r, y - r, x + r, y + r], fill=random.choice((CYAN, LIME)))
img = glow(img, sparks, radii=(2, 8, 20), weights=(0.7, 0.3, 0.14))

# ---------------------------------------------------------- vignette + grain
vig = radial_mask((W, H), 1.25, 0.56, 0.50, 0.80, 0.82)
vig = vig.point(lambda p: 255 - int((255 - p) * 0.62))
img = ImageChops.multiply(img, Image.merge("RGB", (vig, vig, vig)))

grain = Image.effect_noise((W, H), 14).convert("L")
grain = Image.merge("RGB", (grain, grain, grain))
img = Image.blend(img, ImageChops.overlay(img, grain), 0.09)

out = Path(__file__).resolve().parent.parent / "site" / "img" / "hero-plasma.png"
out.parent.mkdir(parents=True, exist_ok=True)
img.save(out, "PNG", optimize=True)
print("wrote", out, img.size)

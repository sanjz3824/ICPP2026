# ICPP 2026 — Laser Lab Redesign

Date: 2026-12-02
Status: approved (user picked approach 1)

## Intent
Polish the existing ICPP 2026 program site into a modern laser-plasma look:
sharper, high-energy, photonics-lab, still readable on a phone.

## Goals
- Neon-on-near-black palette: cyan, magenta, acid lime.
- Space Grotesk display + IBM Plex Mono; drop the Playfair serif.
- Laser beams in the hero, chromatic aberration on the title.
- Corner ticks + scanline hover on speaker cards.
- Beam-glow accents on tabs, countdown, buttons, theme dots.
- Keep all content, routes, search, countdown and responsive behaviour.

## Non-goals
- No HTML structure changes beyond the font link and theme-color.
- No new dependencies or build step.
- No change to data (names, days, speakers).

## Approaches considered
1. Laser Lab (chosen) — neon cyan/magenta/lime, beam lines, sharp geometry.
2. Fusion Core — amber/torus, warmer reactor look.
3. Spectroscopy — data-viz minimal, spectral lines.

## Design
- Tokens: `--bg #04060b`, `--cyan #00e5ff`, `--magenta #ff2bd6`,
  `--lime #c6ff3d`; surfaces shift to blue-black.
- Hero: layered beam gradient + slow sweep (disabled under reduced motion),
  title gets cyan/magenta offset shadows.
- Cards: 2 px corner ticks, photo scanline overlay on hover, cyan glow.
- Program tabs: active tab gets a cyan ring/glow.
- Theme colours: 8 tracks mapped to neon variants; social accents retuned.
- Everything else keeps its current layout and spacing.

## Constraints
- Existing class names and JS hooks stay unchanged.
- Reduced-motion and print rules keep working.
- Only `site/` is touched; `src/` (original upload) stays untouched.

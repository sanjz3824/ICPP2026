# ICPP 2026 — Laser Lab Redesign — Plan

Spec: `docs/superpowers/specs/2026-12-02-icpp-laser-lab-design.md`
Status: implemented + verified (2026-12-02)

## Task 1: Tokens + type
- [x] `:root` retuned: bg `#04060b`, cyan `#00e5ff`, magenta `#ff2bd6`,
      lime `#c6ff3d`; surfaces blue-black.
- [x] Display font → Space Grotesk, mono → IBM Plex Mono (index.html + CSS).

## Task 2: Hero
- [x] Crossed laser beams via `.hero::before` (screen blend, 16 s drift),
      perspective grid via `.hero::after` (26 s drift).
- [x] Gradient headline with cyan/magenta chromatic offsets.
- [x] Dark text halo on `.lede` / meta so copy stays readable over the beam.

## Task 3: Components
- [x] Corner ticks + scanline overlay + hover scan sweep on speaker cards.
- [x] Active tab glow, countdown beam line, glowing stats, CTA beam edges.
- [x] Eight theme colours retuned to neon values in `js/data.js`.

## Task 4: Verify
- [x] HTTP 200: index, CSS, JS, hero image.
- [x] DOM: 17 plenary cards + 17 photos, 75 invited rows, 6 tabs, 8 themes, 4 social cards.
- [x] Search: 75 → 1 (Kuley) → 75; count badge updates.
- [x] Day tabs: 6, last tab renders "Final Sessions & Closing" with 6 items.
- [x] No console errors; no horizontal overflow at 360 px or 1280 px.
- [x] `src/` untouched (no files modified today).
- [x] CSS braces balanced; reduced-motion and print rules still present.

## Task 5: Feedback fixes (2026-12-02)
- [x] Removed the scanline overlay, hover scan sweep and `scan-sweep` keyframe
      from plenary portraits; portraits stay natural colour (no grayscale).
- [x] Speaker hover is now a gentle 1.02 zoom + border glow only.
- [x] Hero photo: fixed 3:2 frame with `object-position: 100% 50%`, so the whole
      screen title and all bullets stay visible (right-aligned crop trims only
      the left audience edge).
- [x] Desktop hero: `align-items: center`, photo no longer stretched to the
      column height; card is centred against the copy.
- [x] Removed the hero scanline overlay; kept only the caption gradient.
- [x] Verified at 360 px and 1280 px: no clipping of screen text, no console
      errors, 17/17 photos, 75 invited, no horizontal overflow.

## Task 6: Remove invited-speaker search (2026-12-03)
- [x] Removed the search field and empty-state note from `index.html`.
- [x] `renderInvited()` now renders all 75 entries; removed the input listener
      and the `#invSearch` / `#invEmpty` lookups.
- [x] Removed `.inv-search` and `.inv-empty` rules; grid gap set to 20 px.
- [x] Added `?v=20261203` to the CSS/JS tags so cached copies refresh.
- [x] Verified: 0 search inputs, 75 rows, count badge 75, first "Alika Khare",
      last "Soumen Ghosh", no console errors, no horizontal overflow.

## Task 7: Plenary refresh from the 28 Nov 2026 draft (2026-12-03)
- [x] `PLENARY` extended 17 → 21 with Cameron G. R. Geddes (LBNL),
      Wim Leemans (DESY), Subir Sarkar (Oxford), Jochen Schein (UniBw München).
- [x] Portraits fetched from public institutional pages, cropped and
      normalised to 640×640 (`img/speakers/*.jpg`).
- [x] `DAYS` plenary rows synced: Schein in Thu V, Sarkar in Thu VI,
      Geddes in Fri VII, Leemans in Fri VIII (Verma moves to Fri VIII);
      closing ceremony now 16:00 – 17:00.
- [x] Subir Sarkar removed from the invited list and replaced by
      Amar Kakad (Indian Institute of Geomagnetism) so invited stays at 75.
- [x] `index.html` counts updated to 21 (meta, hero, stat, speakers blurb).
- [x] Asset query bumped to `?v=20261203b`.
- [x] Verified in the browser: 21 cards, 21/21 images loaded, 75 invited rows,
      6 tabs, Thu/Fri sessions show the new names, 0 console errors,
      no horizontal overflow at mobile or desktop width.

## Task 8: Original hero key visual (2026-12-03)
- [x] Replaced the stock stage photo with an original laser–plasma key visual:
      a glowing torus, two converging beams, magnetic-loop filaments and a
      perspective grid (`img/hero-plasma.jpg`, 1800×1200, 88 KB).
- [x] Rendered by `tools/render-hero.py` using Pillow only — no external
      images, no AI service, no licensing questions. Re-runnable and tunable.
- [x] Added an “ICPP 2026” pill on the frame and changed the caption to
      “Plasma, visualized”; alt text and intrinsic size updated (1800×1200).
- [x] Asset query bumped to `?v=20261205`.
- [x] Verified: asset loads in the 3:2 frame (484×322 desktop, 318×211 mobile),
      pill stays inside the frame, no overflow, no console errors.



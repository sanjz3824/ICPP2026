# ICPP 2026 — Scientific Program page

A responsive, single-page conference program site for the **22nd International Congress on Plasma Physics** (Hyderabad, India · 6–11 December 2026).

## Files

- `index.html` — page structure
- `css/styles.css` — responsive design, plasma theme, print styles
- `js/data.js` — program data (days, sessions, speakers, themes, social events)
- `js/app.js` — rendering, day tabs, track focus filter, countdown, hero plasma canvas
- `js/plasma-bg.js` — site-wide plasma-research background (magnetic field lines + particle trails)
- `img/hero-stage.webp` — speaker-on-stage photograph used as the hero centerpiece (inlined too)
- `img/hero-speaker.jpg` — alternate keynote artwork
- `img/speakers/*.jpg` — 16 plenary speaker portraits (inlined into the single-file build)

## Run locally

```bash
cd icpp2026-program
python3 -m http.server 8777
# open http://127.0.0.1:8777
```

It is a plain static site — no build step or dependencies.

## Open from a phone file manager (Chrome)

Android Chrome often blocks relative CSS/JS when an HTML file is opened via
`file://` or `content://`. Use **`ICPP2026-Program.html`** instead — a single
self-contained file with all CSS, JS and the 16 speaker portraits inlined as
data URIs (only the Google Fonts CSS is remote, and it degrades to system fonts
offline).

Rebuild it after editing the source:

```bash
python3 build_single.py
```

## Data source

Program timings, parallel sessions and speakers were reconstructed from the official
`ICPP2026ProgramOverview.pdf`; plenary speaker affiliations/topics and theme descriptions
come from https://icpp2026.iitd.ac.in/program (plenary and invited speaker lists
retrieved 30 November 2026; the congress page is the source of record).

The "Program PDF" button links to the official PDF on the congress website.

## Hero artwork

`img/hero-stage.webp` is the static speaker-on-stage photograph used as the hero
centerpiece. `img/hero-speaker.jpg` is kept only as an alternate keynote artwork.
Swap in an official congress photograph whenever one is available.

## Speakers

The `PLENARY` list mirrors the official plenary table (17 speakers) and `INVITED`
mirrors the official invited table (75 speakers), both in site order. Portraits are
available only for plenary speakers; invited speakers use initials chips.

Portraits were sourced from public institutional faculty pages and Wikipedia
(Google Images was used only to locate them), then embedded into the single-file
build. They are used for identification purposes only; replace `img/speakers/*.jpg`
with approved photos if the congress provides official headshots. Each entry in
`PLENARY` (`js/data.js`) has an optional fourth field — the portrait path — so
removing or changing a photo needs no code changes. Kohnosuke Sato uses the initials
fallback because no reliable public portrait could be verified. If an image fails to load,
the card automatically falls back to a gradient initials avatar.

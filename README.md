# DONECK — «ДОНЕЧЧИНА. Збережена спадщина» Landing Page

A static, no-build marketing landing page for the **DONECK** limited-edition
watch collection by the Ukrainian brand **Kleynod** — 300 numbered pieces,
two models. The page tells a Donechyna heritage story: the «Донецька область»
stele, Palma Mertsalova, and a vyshyvanka ornament traced as an animated
vector mosaic. The collection's product story commemorates the sinking of the
cruiser *Moskva*; the bezel carries aluminum associated with the Р-360
«Донецьк» missile.

Everything is hand-written HTML, CSS, and vanilla JavaScript — no frameworks,
no package manager, no build step. The page is prepared for a later WordPress
export: one design block equals one semantic, self-contained section.

## Features

- **Full-viewport hero video** — muted, looping, autoplaying background with a
  poster; autoplay is removed under `prefers-reduced-motion`.
- **Dual-codec video delivery** — every `<video>` lists an HEVC (`hvc1`)
  source first and an H.264 (`avc1.640028`) fallback second, with explicit
  `codecs=` strings, so browsers without HEVC automatically load the fallback.
- **Scroll-linked scenes** — one `requestAnimationFrame` loop writes CSS
  variables for the heritage, palm, and esthetics scenes (horizontal copy
  motion, image masks, brightness/saturation/rise/scale progress).
- **«Орнамент як дороговказ»** — the ornament logo flies from the stele arch
  onto the watch dial on a scroll-linked, reversible, transform-only segment;
  anchors are re-measured every frame, so alignment holds at every width.
- **Animated vyshyvanka mosaic** — the SVG is fetched, sanitized, and
  assembled path-by-path in a radial wave; all four instances are reversible,
  dissolving edge-first (collapsing toward the center) when their composition
  leaves the viewport and reassembling on re-entry, with a static
  `<noscript>`/fallback image whenever JavaScript is off or fails.
- **Reveal-on-scroll** — IntersectionObserver (`threshold 0.08`, bottom root
  margin `-6%`) with `--right`, `--left`, and `--soft` variants and
  per-element delays; on mobile content starts partially visible, so text can
  never fully disappear.
- **Custom video player** — full-area button, `aria-pressed` state, Ukrainian
  play/pause label swap, animated play-icon state, inline playback only.
- **«Дорога додому» details cards** — wired to a shared drag-scroller hook
  (pointer drag + keyboard arrows, `scroll-snap-align` on cards); the current
  three-card layout fits without horizontal overflow, so scrolling activates
  only when the card set grows.
- **Accessibility** — semantic markup, real `<button>`/`<a>` controls,
  `aria-label`/`aria-pressed`/`aria-hidden` behavior, visible
  `:focus-visible` styles, and a full reduced-motion mode (instant reveals,
  final scene states, no parallax, static mosaic, paused hero video).
- **Responsive** — Elementor breakpoints (desktop > 1024 px, tablet
  768–1024 px, mobile ≤ 767 px), usable down to 320 px.

Dormant modules kept in `main.js` for the WordPress theme: carousels,
accordion, optional navigation (`#navToggle` / `#mainNav`), the hero
parallax layer, and scene writers for blocks not present in the current
markup.

## Run it

Serve the folder with any static server (relative asset paths and the
mosaic's SVG fetch need HTTP — don't open `index.html` directly):

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

No install, build, lint, or test commands — nothing to run but the server.
Quick sanity checks before handing off changes: `node --check
assets/js/main.js` and `git diff --check`; the full pre-handoff checklist
lives in [AGENTS.md](AGENTS.md#required-validation).

## Structure

```
index.html                      the full page inside div.doneck-category-page
assets/css/
  styles.css                    the only stylesheet linked; @imports the rest in order
  00-reset.css                  zero-specificity reset + prefers-reduced-motion guard
  10-tokens.css                 --doneck-* design tokens, scoped to .doneck-category-page
  20-base.css                   root/body safety, wrapper, base elements
  30-layout.css                 shared containers, section titles, reveal primitives
  40-components.css             all section components (native CSS nesting, responsive overrides)
assets/js/main.js               all interactions in one dependency-free IIFE
assets/images/                  page imagery (incl. doneck-vyshyvanka.svg for the mosaic)
assets/videos/                  hero + story video (HEVC masters + H.264 fallbacks)
assets/videos.original/         untouched encoder sources (untracked)
assets/favicon/                 brand favicon
assets/docs/                    design references (currently empty)
theme/                          tracked WordPress theme files (template parts, functions.php, taxonomies)
```

CSS files are **numbered to fix cascade order** — tokens in `10-`, base in
`20-`, shared layout in `30-`, everything visual in `40-components.css`. The
shared grid tokens are a `1440px` container, `994px` primary compositions,
and a `468px` copy measure with a single `20px` page gutter.

## Video pipeline

`assets/videos/` ships four files — HEVC masters and H.264 fallbacks for the
hero and the story video — all encoded with bt709 tagging, a 30-frame GOP,
AAC audio, and `+faststart`. The ffmpeg recipes and the dual-source
`<source>` contract live in
[AGENTS.md → Reducing video size](AGENTS.md#reducing-video-size). Original
encoder sources stay untouched in `assets/videos.original/`.

## WordPress export

- One design block equals one semantic, self-contained section/template part;
  content stays in HTML so it can become Gutenberg/ACF fields.
- `index.html` and `theme/template-parts/content-donechyna.php` must stay in
  sync: every markup or copy change is mirrored in both. Everything is
  compared except `<head>` (owned by the WordPress theme) and the
  `#wp-footer-do-not-copy-me-in-wp-template` placeholder footer, which exists
  only in `index.html` and must never be copied into the WP template.
- The repo tracks `theme/functions.php`, `theme/template-parts/`, and the
  `theme/taxonomy-product_cat-*.php` files.
- Deployment must copy every new asset from `assets/images/` into the theme's
  `assets/donechyna/images/` directory.

## Language

All page content and code comments are in **Ukrainian** (`lang="uk"`).
Project documentation (`README.md`, `AGENTS.md`, `CLAUDE.md`) is in English.

## Documentation

- [AGENTS.md](AGENTS.md) — portable, mandatory agent rules: the block list,
  exact DOM/JS contract, CSS architecture, media policy, and the validation
  checklist.
- [CLAUDE.md](CLAUDE.md) — the detailed technical manual.

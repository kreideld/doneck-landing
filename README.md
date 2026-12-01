# DONECK — landing page

Лімітована серія годинників від українського бренду **Kleynod**, присвячена ураженню крейсера «Москва». У безелі — алюміній, з якого зроблено ракети «Донецьк». (English below.)

---

A static marketing landing page for a limited-edition watch by the Ukrainian brand **Kleynod**. The watch commemorates the sinking of the cruiser _Moskva_; its bezel is cast from aluminum recovered from _Doneck_ missiles. The page tells that story through a long, dark, premium single-scroll experience.

## Status

🚧 **In progress.** This is a hand-built static site (vanilla HTML/CSS/JS, **no build step**) that will later be **exported to WordPress**. The current `index.html` is a placeholder; the stylesheet architecture and the interactions in `main.js` are already in place for the full design. See `CLAUDE.md` for the section-by-section build plan and the **per-section animation spec** — including the designer's Ukrainian motion walkthrough translated into English (hero background video, scroll-driven reveals, two auto product carousels, a swipeable details carousel, video players, an accordion, and a flag that shrinks on scroll).

## Run it

Serve the folder with any static server (relative asset paths need it — don't open `index.html` directly):

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

No install, build, lint, or test commands — nothing to run but the server.

## Design source

The authoritative design is the single tall mockup:

- `assets/docs/Doneck-LandingPage-v2.jpg` (~3758×14000) — the full landing page. Build against this.

## Structure

```
index.html                      placeholder; will hold the full page inside div.doneck-category-page
assets/css/
  styles.css                    the only stylesheet linked; @imports the rest in order
  00-reset.css                  zero-specificity reset + prefers-reduced-motion guard
  10-tokens.css                 --doneck-* design tokens, scoped to .doneck-category-page
  20-base.css                   base element styling for the page wrapper
  30-layout.css                 section/component styles (build here)
  40-components.css             component styles (build here)
assets/js/main.js               interactions: header scroll, mobile menu, scroll-reveal, hero parallax
assets/docs/                    design mockup(s)
assets/images/                  page imagery
assets/favicon/                 brand favicon
assets/videos/                  video background
```

CSS files are **numbered to fix cascade order** — add tokens in `10-`, base in `20-`, everything visual in `30-layout.css`.

## Language

All content and code comments are in **Ukrainian** (`lang="uk"`). Keep new copy and comments in Ukrainian.

## Roadmap

1. Build out the landing sections from the mockup (see the section blueprint in `CLAUDE.md`).
2. Populate `assets/images/` with the real product photography.
3. Export to WordPress — section-by-section, reusing the existing semantic markup and `--doneck-*` tokens. The WP integration approach (Gutenberg blocks / ACF flexible content / Elementor / custom theme) is **not yet decided**.

## Notes for contributors and agents

- **Agents / AI coding tools:** read `AGENTS.md` for the portable rules, and `CLAUDE.md` for the full operating manual (architecture, DOM contract, accessibility/motion requirements).

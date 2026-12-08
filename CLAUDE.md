# CLAUDE.md

Deep operating manual for the DONECK landing page. The shorter portable rules
in `AGENTS.md` are mandatory and take precedence if this file ever becomes
stale. Keep both documents synchronized whenever architecture or approved
behavior changes.

## 1. Project snapshot

DONECK is a static Ukrainian marketing page for a limited-edition Kleynod
watch. It connects the Р-360 «DONECK» missile, the sinking of the cruiser
«москва», Ukrainian engineering, and the physical watch design.

The page is already implemented. It is not a starter or placeholder.

Technical profile:

- HTML5 in `index.html`;
- CSS imported through `assets/css/styles.css`;
- Vanilla JavaScript IIFE in `assets/js/main.js`;
- no build step;
- no package manager;
- no framework;
- no runtime library;
- no external JS dependency;
- static HTTP hosting;
- future target: WordPress template parts / blocks.

All new page copy and code comments are Ukrainian. The root document language
must remain `lang="uk"`.

## 2. Run and validate locally

Use an HTTP server because media and relative assets should not be tested with
`file://`:

```bash
python3 -m http.server 8000
```

Open `http://localhost:8000`.

There is nothing to compile. The minimum static checks are:

```bash
node --check assets/js/main.js
git diff --check
```

Visual and interaction changes require browser testing, not only static checks.

## 3. Authoritative design sources

Primary design:

- `assets/docs/Doneck-LandingPage-v2.jpg`

Section references:

- `assets/docs/doneck-header.jpeg`
- `assets/docs/doneck-artefact.jpeg`
- `assets/docs/doneck-point.jpeg`
- `assets/docs/doneck-operations.png`
- `assets/docs/doneck-creation.jpeg`
- `assets/docs/doneck-two-values.jpeg`
- `assets/docs/doneck-code.jpeg`
- `assets/docs/doneck-element.jpeg`
- `assets/docs/doneck-details.png`
- `assets/docs/doneck-esthetics.jpeg`
- `assets/docs/doneck-collection.jpeg`
- `assets/docs/doneck-history.png`
- `assets/docs/doneck-tech-details.png`
- `assets/docs/doneck-footer.png`

Vertical-grid references:

- `assets/docs/grid/doneck-grid-0.png`;
- `assets/docs/grid/doneck-grid-1.jpeg` through
  `assets/docs/grid/doneck-grid-5.jpeg`;
- `assets/docs/grid/doneck-grid-6.png`.

The tall mockup controls global order, scale, copy, and hierarchy. The section
files control local composition. The grid references control shared horizontal
alignment and recurring content widths. Approved corrections made after the
original mockup are also authoritative when already represented in the page:

- creation video text is HTML, not part of the poster;
- creation uses `play.png`;
- creation uses the clean `creation-poster.png`;
- mobile reveals never fully hide text;
- scroll motion is stronger and more legible than the earliest draft;
- esthetics scenes animate independently;
- horizontal overflow is clipped at the root and page wrapper;
- layout uses the shared 1440 / 994 / 468 px container system with a 20 px page
  gutter.

Treat `assets/docs/` as read-only reference material. Do not use those files as
visible production section backgrounds. Copy/crop temporary media into
`assets/images/`.

Preserve raster HiDPI assets supplied at 2× resolution. Keep their physical
pixel dimensions in HTML `width` / `height` attributes and constrain their
logical 1× display size in CSS instead of downscaling the source files.

## 4. Page structure: exactly 14 blocks

The order is fixed unless the user explicitly changes it.

| # | Block and hook | Visible content / purpose | Current motion or interaction |
| --- | --- | --- | --- |
| 1 | Header `.doneck-header`, `#hero` | DONECK branding and «Українська сила. Вражаюча точність» | Muted looping hero video, entrance reveal, fine-pointer parallax. |
| 2 | `#artefact.doneck-artefact` | «Артефакт події, що змінила хід історії» | Watch dims; copy rises and overlaps the watch. |
| 3 | `#point.doneck-point` | «DONECK. ТОЧКА ВІДЛІКУ», date, event and artifact story | Three stages: cruiser sinks, right copy enters, left copy enters. |
| 4 | `#operations.doneck-operations` | «НЕМОЖЛИВІ ОПЕРАЦІЇ — СТАЛИ БУДЕННІСТЮ» | Heading reveal followed by delayed right-side media/copy entrance. |
| 5 | `#creation.doneck-creation` | «Переглянути ідею створення» and quotation | Custom inline HTML5 video player. |
| 6 | `#two-values.doneck-two-values` | «Р-360. ОДНА НАЗВА — ДВА ЗНАЧЕННЯ» | Automatic/manual two-product carousel. |
| 7 | `#code.doneck-code` | «КОД ПРИНАЛЕЖНОСТІ» | Copy moves from the left while masking/covering the object. |
| 8 | `#element.doneck-element` | «Кожен елемент важливий» | Second custom inline HTML5 video player. |
| 9 | `#details.doneck-details` | «ЕКСКЛЮЗИВНІСТЬ В ДЕТАЛЯХ» | Horizontal scroll-snap carousel, touch, drag, keyboard arrows. |
| 10 | `#esthetics.doneck-esthetics` | «ЕСТЕТИКА СТИХІЙ», Steel & Fire, Storm Blue | Each image independently brightens, saturates, rises, and scales. |
| 11 | `#collection.doneck-collection` | «КОЛЕКЦІЯ DONECK» | Second automatic/manual product carousel. |
| 12 | `#history.doneck-history` | «ОДНА ІСТОРІЯ. ОДИН ТИРАЖ.» | Copy moves from the right while masking/covering the object. |
| 13 | `#tech-details.doneck-tech-details` | «ТЕХНІЧНІ ДЕТАЛІ» | Accessible animated accordion and watch image reveal. |
| 14 | `.doneck-footer` | «MADE IN UKRAINE» and official collaboration | Flag shrinks on scroll; copy reveals; workshop gallery auto-rotates. |

`main` contains blocks 2–13. Hero is inside the header. Block 14 is the footer.
Do not create a navigation section: the approved design has none.

## 5. Repository map

```text
.
├── index.html
├── AGENTS.md
├── CLAUDE.md
├── README.md
├── docs
│   └── feat
│       ├── vertical-grid-layout.md
│       └── vertical-grid-layout-report.md
├── site.webmanifest
└── assets
    ├── css
    │   ├── styles.css
    │   ├── 00-reset.css
    │   ├── 10-tokens.css
    │   ├── 20-base.css
    │   ├── 30-layout.css
    │   └── 40-components.css
    ├── docs
    ├── favicon
    ├── images
    └── videos
```

`styles.css` is the only stylesheet linked from HTML and imports the numbered
layers in ascending order.

### CSS layer responsibilities

#### `00-reset.css`

- low-specificity reset;
- replaced-element defaults;
- lists/forms/tables reset;
- global reduced-motion duration fallback.

Never place project components here.

#### `10-tokens.css`

All reusable project tokens are scoped to `.doneck-category-page` and prefixed
with `--doneck-`.

Current token groups:

- colors and gradients;
- typography;
- wrapper dimensions;
- section spacing;
- border/radius/focus values;
- motion durations and easing;
- page background.

Canonical layout and typography tokens:

| Token | Desktop value |
| --- | --- |
| `--doneck-container-width` | `1440px` |
| `--doneck-container-horizontal-margin` | `20px` |
| `--doneck-sub-container-width` | `994px` |
| `--doneck-text-section-width` | `468px` |
| `--doneck-fs-body` / `--doneck-lh-body` | `24px` / `28px` |
| `--doneck-category-header-fs` / `--doneck-category-header-lh` | `48px` / `52px` |
| `--doneck-category-sub-header-fs` / `--doneck-category-sub-header-lh` | `32px` / `36px` |

At `1024px`, body typography becomes `20px / 26px`, category headings become
`40px / 44px`, and subheadings become `28px / 32px`. At `767px`, the values
become `16px / 22px`, `32px / 36px`, and `22px / 26px` respectively.

Add repeated values here. Use the existing
`--doneck-motion-slow` / `--doneck-ease-out` for pronounced entrance motion.

#### `20-base.css`

Contains:

- smooth scroll only under `prefers-reduced-motion: no-preference`;
- root horizontal clipping and scroll padding;
- body/page background;
- `.doneck-category-page` scoping;
- base headings, buttons, links, focus, images, video, and selection.

The root and page wrapper must keep horizontal clipping. Scroll-driven
translations and the details carousel must not create page-level horizontal
scrolling.

#### `30-layout.css`

Contains only shared layout primitives:

- `.doneck-container`;
- `.doneck-sub-container`;
- `.doneck-text-section`;
- `.doneck-main`;
- `.doneck-section-title`;
- `.reveal`, `.reveal--right`, `.reveal--left`.

Layout semantics:

- `.doneck-container` is the wide shell and owns the only 20 px horizontal
  page gutter;
- `.doneck-sub-container` is nested inside the wide shell and caps primary
  compositions at 994 px;
- `.doneck-text-section` caps recurring copy blocks at 468 px;
- nested width primitives use `min(100%, token)` and never subtract the page
  gutter a second time;
- the details scroller is the intentional wide exception: its track can
  overflow horizontally, while its first card aligns with the 994 px grid on
  desktop.

Canonical section markup:

```html
<section class="doneck-example">
  <div class="doneck-container">
    <div class="doneck-sub-container doneck-example__inner">
      ...
    </div>
  </div>
</section>
```

Do not restore old debug borders on containers.

#### `40-components.css`

Contains every section-specific BEM block, all component states, carousel and
accordion presentation, and responsive composition. The file uses native CSS
nesting directly in the browser; no Sass, PostCSS, or build step is involved.

The responsive system follows Elementor defaults: desktop above `1024px`,
tablet from `768px` through `1024px`, and mobile at `767px` and below.

## 6. Naming and CSS rules

- Use BEM: `block`, `block__element`, `block--modifier`.
- Keep existing spellings exactly:
  - `.doneck-artefact` (not `artifact`);
  - `.doneck-esthetics`;
  - `.doneck-two-values`;
  - `.doneck-tech-details`.
- Prefix all new page blocks with `doneck-`.
- Keep state hooks unprefixed and unchanged:
  - `is-visible`;
  - `is-scrolled`;
  - `is-playing`;
  - `is-active`;
  - `is-dragging`;
  - `is-open`.
- Prefer Flexbox. Do not introduce Grid for section composition.
- Use `clamp()`, `min()`, `max()`, `calc()`, percentages, and tokens for fluid
  geometry.
- Use stable CSS features. Add `@supports` and a readable fallback for a newer
  feature that is not broadly supported.
- Native CSS nesting is the established component style. Keep it at no more
  than two levels.
- Write nested BEM selectors in full, for example
  `.doneck-card { .doneck-card__title { ... } }`. Native CSS cannot use
  Sass-style string concatenation such as `&__title`.
- Put declarations before nested rules. Use `&` for `:hover`, `::before`,
  same-element state/modifier selectors, or reversed context.
- Avoid nesting under selector lists that mix ID and class specificity because
  the nesting selector is resolved through `:is()`.
- Avoid global selectors outside the page scope unless the rule is genuinely
  root/base behavior.
- Never solve a local component issue in the reset layer.

## 7. JavaScript architecture

`assets/js/main.js` is one dependency-free IIFE. It adds `.js` to the root,
reads DOM hooks, and enhances existing markup. Marketing content must not be
generated by JavaScript.

### Shared flags and media queries

```js
const reducedMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)",
).matches;
const finePointer = window.matchMedia("(pointer: fine)").matches;
const ENABLE_FULLSCREEN_ON_CLICK = false;
```

`ENABLE_FULLSCREEN_ON_CLICK` is deliberately `false`: both story videos play
inline. Keep the requestFullscreen branch available for a later product
decision.

### Continuous scroll engine

All continuous motion is handled by one scroll listener and one
`requestAnimationFrame` update. Do not create one scroll listener per section.

Section hooks:

```text
[data-scroll-scene]
```

Item hooks:

```text
[data-scroll-item]
```

The engine computes normalized progress and writes CSS custom properties.

#### Section variables

| Block | Variables |
| --- | --- |
| Artefact | `--scroll-progress`, `--scene-brightness`, `--scene-y`, `--scene-y-small` |
| Point | `--scroll-progress`, `--scene-sink-y`, `--scene-opacity`, `--scene-x`, `--scene-x-negative` |
| Code | `--scroll-progress`, `--scene-x-negative`, `--scene-mask` |
| History | `--scroll-progress`, `--scene-x`, `--scene-mask` |
| Footer | `--scroll-progress`, `--scene-scale` |

Point is deliberately staged:

1. ship progress starts immediately and completes first;
2. right-copy progress begins after section progress `0.18`;
3. left-copy progress begins after section progress `0.48`.

Point uses three motion profiles aligned with Elementor: desktop above
`1024px`, tablet from `768px` through `1024px`, and compact mobile motion at
`767px` and below.

#### Independent item variables

Both esthetics figures use `data-scroll-item` and receive:

- `--item-progress`;
- `--scene-brightness`;
- `--scene-saturation`;
- `--scene-background-y`;
- `--scene-watch-y`;
- `--scene-background-scale`;
- `--scene-watch-scale`.

Do not return to one shared esthetics progress value: it causes the second image
to finish animating before it reaches the viewport. The watch uses the artefact
watch motion profile, while the background travels 40% of the same vertical
distance.

#### Ornament logo flight (`.doneck-ornament`)

The ornament composition carries `data-scroll-item data-ornament-flight`. The
ornament logo flies from the stele arch star onto the watch dial:

- Flight start is dynamic: every frame JS derives the item-progress value at
  which the start anchor's bottom edge crosses the viewport bottom (the same
  `(vh − top)/(vh + h·0.55)` formula as `data-scroll-item`), so the flight
  begins only when the whole logo has entered the viewport. The segment end is
  `ORNAMENT_FLIGHT_CONFIG.end` (0.65 of composition progress); `minSegment`
  guards degenerate segments on very short viewports.
- `data-ornament-anchor="start"` — invisible anchor over the baked arch star,
  positioned in `%` of `.doneck-ornament__stage` (the stage mirrors the visible
  stele content of `doneck-ornament-bg-shadow.webp` proportionally, so
  alignment holds at every width). Its box is intentionally rectangular
  (not square): it reproduces the reference star's 156×149 footprint, and the
  star↔tile-grid relationship was calibrated against
  `_SCR-20261207-csbi.png`.
- `data-ornament-anchor="end"` — anchor over the dial ornament inside the watch
  wrapper (calibrated to the dial ornament center in `doneck-ornament-watch.webp`).
- `data-ornament-logo` / `.doneck-ornament__logo` — the logo image; without JS
  its transform variables default to identity, so it rests exactly on the start
  anchor.
- JS re-measures both anchors every frame (scroll-invariant delta) and writes
  `--ornament-flight` (smoothstep-eased) plus the cached
  `--ornament-flight-dx/-dy/-scale`; CSS applies a transform-only
  translate3d+scale, so the flight is GPU-smooth and reversible.
- The eased flight is additionally clamped so the logo's bottom edge never
  crosses a safe line at `ORNAMENT_FLIGHT_CONFIG.bottomMargin` (5% of the
  viewport height) above the viewport bottom: the logo's bottom edge is an
  exact linear interpolation of the anchor bottoms, so clamping the progress
  alone pauses the logo on its path until the dial enters the safe zone, where
  it then lands. This keeps the landing visible on short/wide viewports
  (e.g. 1700×700) and is a no-op wherever the flight already stays above the
  line.
- After landing the logo dissolves: once the watch image top rises to
  `ORNAMENT_FLIGHT_CONFIG.fadeStartViewport` (50%) of the viewport height,
  opacity fades (smoothstep) from 1 to 0 and completes by
  `ORNAMENT_FLIGHT_CONFIG.fadeEnd` (0.85 of composition progress) — past that
  point the watch is clean. Because the watch is static in flow (no
  transform), the trigger progress is derived exactly each frame from the
  live watch rect and the linear progress formula — stateless, so
  scrolling back brings the logo back. JS writes `--ornament-fade` (0 =
  visible, 1 = dissolved) and CSS applies
  `opacity: calc(1 - var(--ornament-fade, 0))`.
- The dissolve start never fires before the actual landing: the start
  progress is the maximum of the 50%-vh watch trigger, the flight-segment end
  (`ORNAMENT_FLIGHT_CONFIG.end`), and the progress at which the dial anchor
  enters the 95% safe zone (all derived live from the same linear geometry),
  so even where the safe-zone clamp delays the landing (e.g. 1700×700), the
  logo never dissolves mid-flight; a 0.01 denominator floor still completes
  the dissolve by `fadeEnd` if the window collapses on very wide/short
  viewports.
- z-order inside the section stacking context: stage/фон → стартовий якорь
  (`z-index: 1` on the positioned span; the logo img inside is static, so its
  own z-index would not apply) → панель копі (`z-index: 2`) — the logo paints
  above the watch, and the panel still darkens its right half exactly like the
  reference.
- The stage subtree has `pointer-events: none` (inherited by the logo), so
  `elementFromPoint` never hits the logo — verify paint order visually, not by
  hit-testing.
- Under `prefers-reduced-motion: reduce` the logo stays on the stele
  (`--ornament-flight: 0`, `--ornament-fade: 0`, CSS forces
  `transform: none; opacity: 1`).

### Reveal observer

`.reveal` elements:

- accept optional `data-delay="N"`;
- receive `--d`;
- enter with `is-visible`;
- use IntersectionObserver threshold `0.08`;
- use root margin `0px 0px -6% 0px`;
- unobserve after the first reveal.

Directional variants:

- `.reveal--right`;
- `.reveal--left`.

On screens up to `767px`, unrevealed content remains at opacity `0.72`, not
zero. This is intentional: text must never disappear because of delayed
observation or unusual mobile scrolling.

### Hero

Required DOM:

```html
<header id="siteHeader">
  <div id="hero">
    <video class="doneck-hero__video">...</video>
    <div data-parallax="layer">...</div>
  </div>
</header>
```

Behavior:

- header receives `is-scrolled` after 8 px;
- video is muted/defaultMuted;
- normal mode calls `play()`;
- reduced motion removes autoplay and pauses the video;
- parallax runs only for a fine pointer and normal motion;
- parallax amplitude is approximately 30 px horizontal / 22 px vertical;
- pointer leave resets the transform.

The HTML video keeps `autoplay`, `muted`, `loop`, `playsinline`, and
`preload="metadata"`. The source is `assets/videos/doneck-hero.mp4` (HEVC,
`codecs="hvc1"`) with an `assets/videos/doneck-hero-h264.mp4` fallback
(`codecs="avc1.640028"`).

### Optional navigation contract

`main.js` still supports:

- `#navToggle`;
- `#mainNav`;
- `aria-expanded`;
- `is-open`;
- close on link, Escape, outside click, or resize above 1024 px.

Neither element exists in the approved page. The guard around this logic is
required. Do not add a menu merely because the code supports one.

### Video players

Each `[data-video-player]` contains:

- a `<video>`;
- one full-area `<button>`;
- `aria-pressed="false"`;
- a descriptive `aria-label`.

JS toggles:

- video play/pause;
- `.is-playing`;
- `aria-pressed`;
- the accessible label between play and pause.

Creation-specific requirements:

- poster: `assets/images/creation-poster.png`;
- play icon: `assets/images/play.png`;
- «Переглянути ідею створення» is a real
  `.doneck-video-player__label` positioned by CSS;
- do not bake that text or play icon back into the poster;
- mobile label and icon must not overlap.

Current story video source for the element video player: HEVC at
`assets/videos/doneck-predmet.mp4` (`codecs="hvc1"`) with an H.264 fallback
at `assets/videos/doneck-predmet-h264.mp4` (`codecs="avc1.640028"`).

The element poster is currently a reference-derived temporary asset and
contains baked visual UI. The HTML label remains in markup for the future clean
poster. Do not create additional baked-text assets.

### Shared carousels

Each `[data-carousel]` requires:

- two or more `[data-carousel-slide]` elements;
- one initial `.is-active` slide;
- an empty `[data-carousel-dots]` container.

`[data-carousel-prev]` and `[data-carousel-next]` are optional. The two product
carousels use both arrows. The footer workshop gallery uses
`data-carousel-mode="single"` with dots only. `data-carousel-label` supplies the
Ukrainian item name for generated dot labels. Each carousel viewport marked
with `[data-carousel-swipe]` enables horizontal swipe while preserving vertical
page scrolling.

`ENABLE_CAROUSEL_SWIPE_ON_ALL_SCREENS` controls the shared swipe range. `true`
enables swipe at every width. `false` limits it to `tabletWidth` (`1024px`) and
below.

JS:

- generates accessible dot buttons;
- wraps indexes infinitely;
- advances using the shared `5000ms` configuration;
- restarts timing after manual navigation;
- supports Left/Right keys;
- switches marked carousel slides with a horizontal swipe at the configured
  widths;
- pauses on hover and focus;
- pauses when the tab is hidden;
- stops auto-rotation for reduced motion;
- applies `aria-hidden` and `inert` to inactive single-mode slides at every
  width and to inactive compact product slides.

Desktop shows both products with a strong active/inactive emphasis. Compact
layout overlays slides and crossfades/translates them without using
`display: none`, so the transition remains visible.

The footer workshop gallery shows one bordered wide image at a time, slides
horizontally by autoplay, dots, keyboard, or swipe, and exposes only
generated dots below the viewport.

Temporary CTA routes:

- `/product/doneck-blue`;
- `/product/doneck-white`.

Do not replace them with invented IDs.

### Ornament mosaic (doneck-mosaic)

Each `figure.doneck-mosaic[data-mosaic][data-mosaic-vector]` is a decorative
`aria-hidden` ornament. JS fetches the SVG named by `data-mosaic-vector`
(`assets/images/doneck-vyshyvanka.svg`), sanitizes it (strips `<script>` and
`on*` attributes), appends it, and staggers radial assembly delays via
`getBBox()` distances and `--d`. CSS owns the fade through
`--doneck-mosaic-fade` / `--doneck-mosaic-ease` (`10-tokens.css`); the
delays come from `MOSAIC_CONFIG` in `main.js`.

Trigger contract:

- assembly is observed on the local composition container
  (`.doneck-time__facts` or the heritage `.item-3`), never on the whole
  section, so mobile assembly does not finish off-screen;
- figures whose build resolves after their container already intersected
  assemble immediately through `mosaicTriggered`;
- `is-static` shows everything at once for reduced motion, missing
  `IntersectionObserver`, or any fetch/parse failure;
- any build failure falls back to the same SVG through `<img>`
  (`injectMosaicFallbackImage`), and `<noscript>` keeps a static image.

The desktop ornament is `min(140%, 720px)` of the watch column with an
additional viewport guard so the rays never clip at `1025–1100px`; at
`1024px` and below it is `width: 100%` by design.

### Details scroller

`[data-drag-scroller]` relies on native overflow and scroll-snap first.

JS adds:

- pointer capture;
- mouse/touch pointer dragging;
- `.is-dragging`;
- ArrowLeft/ArrowRight scrolling;
- smooth keyboard motion only when reduced motion is not requested.

The cards beyond the right edge are intentional horizontal carousel content,
not page overflow.

### Technical accordion

Every `.doneck-accordion__trigger` must have:

- `aria-expanded`;
- `aria-controls`;
- a matching unique panel ID.

Opening:

1. remove `hidden`;
2. set `max-height: 0`;
3. set measured `scrollHeight` on the next animation frame.

Closing:

1. set the measured height;
2. set `max-height: 0` on the next frame;
3. restore `hidden` after the transition when still collapsed.

CSS rotates `.doneck-accordion__icon` by 45 degrees to turn `+` into `×`.

## 8. Motion specification by section

### 1. Header

- Hero video is the principal motion.
- Brand and headline reveal on load.
- Fine-pointer parallax adds depth.
- No audio.
- Reduced motion pauses the background video and removes movement.

### 2. Artefact

- Start with the watch fully lit.
- As the section progresses, dim the watch strongly.
- Move the copy upward from below so it visually overlaps the watch.
- Mobile uses a smaller amplitude but still shows clear motion.

### 3. Point

- Stage 1: cruiser translates downward and loses opacity.
- Stage 2: «Подія» copy enters from the right.
- Stage 3: «Артефакт» copy enters from the left.
- Do not run both copy entrances at the same time.
- Mobile translations are approximately 44 px and must never hide text.

### 4. Operations

- Heading uses the base upward reveal.
- Facts/media group uses `.reveal--right`.
- Facts delay is currently 240 ms.

### 5. Creation

- Player enters with reveal.
- Poster, HTML label, and play icon form the idle state.
- Play changes the accessible state and hides the overlay while playing.
- Pause UI appears when the playing overlay is hovered/focused.

### 6. Two values

- Auto-rotation interval is 5 seconds.
- Active product is brighter, saturated, raised, and slightly larger.
- Inactive product is dimmer, desaturated, lower, and smaller.
- Compact slides crossfade and translate.

### 7. Code

- Copy begins left of its final position.
- The image begins partially masked from the right.
- Scroll moves the copy into place and opens the mask.
- Compact layout preserves a smaller 34 px / 14% version instead of disabling
  the effect.

### 8. Element

- Same accessible video behavior as creation.
- Current poster is temporary.

### 9. Details

- Section title/scroller reveal.
- Horizontal gesture motion is user-controlled.
- Preserve native touch scrolling and scroll-snap.
- The section shell stays wide, but the first detail card aligns with the left
  edge of the centered 994 px sub-container on desktop.
- Use a calculated non-negative track inset; it must resolve to zero when the
  available container width is below 994 px.

### 10. Esthetics

- Fire and water figures each start at brightness 0.22, saturation 0.65,
  scale 0.94, and a downward offset.
- Each figure independently reaches brightness/saturation/scale 1 and zero
  offset as it enters.
- Compact rise is smaller than desktop.

### 11. Collection

- Same carousel engine as Two Values.
- Separate carousel instance and timer.

### 12. History

- Copy begins to the right.
- Image begins masked from the left.
- Scroll moves copy into place and opens the mask.
- Compact layout preserves a smaller 34 px / 14% version.

### 13. Technical details

- Title, accordion, and watch reveal.
- Panels animate height.
- Plus icon rotates smoothly into a cross.

### 14. Footer

- Flag starts enlarged and scales toward 1.
- Desktop starting scale can reach approximately 1.82.
- Compact starting scale is approximately 1.45.
- Copy, workshop gallery, and collaboration content use reveal.
- The workshop gallery shows one bordered image, auto-rotates with the shared
  carousel timing, and has dots without arrows.

## 9. Responsive behavior

### Above 1024 px

- Full desktop compositions.
- Strong scroll amplitudes.
- Two product slides remain visible side by side.
- Operations is a two-column composition.
- The wide shell keeps a 20 px page gutter and primary compositions center
  inside the 994 px sub-container.
- Repeated copy measures use the 468 px text primitive.
- Body/category/subcategory typography uses `24/28`, `48/52`, and `32/36`.

### 768–1024 px

- Columns reorganize where required.
- Point uses its intermediate tablet motion profile.
- Product slides remain side by side until the mobile breakpoint.
- At and below 1024 px, body/category/subcategory typography uses `20/26`,
  `40/44`, and `28/32`.
- Both wide and narrow containers fill the available width inside the single
  20 px page gutter.

### 320–767 px

- Content columns stack.
- Body/category/subcategory typography uses `16/22`, `32/36`, and `22/26`.
- Reveals start partially visible (`opacity: 0.72`).
- Point story translations are reduced.
- Code/history retain small translations and masks.
- Product carousel slides overlay and crossfade one at a time.
- Video stays landscape at aspect ratio 1.96.
- Creation label and play icon use separate mobile positioning.
- Esthetics figures use safe full-bleed width based on container margins, not
  `100vw`, to avoid scrollbar-width overflow.
- Footer columns stack and the flag centers.

The page must not horizontally scroll at 320 px. Root/page `overflow-x: clip`
is a safety boundary, not permission to place readable content off-screen.

## 10. Accessibility and no-JS baseline

Required:

- semantic headings in logical order;
- descriptive alt text for meaningful media;
- `alt=""` for decorative imagery;
- real buttons/links for controls;
- visible keyboard focus;
- keyboard-operable carousels, details, videos, and accordion;
- synchronized ARIA state;
- unique IDs;
- valid `aria-controls` targets;
- readable HTML before JavaScript runs.

Without JS:

- `.reveal` is visible;
- marketing copy remains in HTML;
- details remain natively scrollable;
- product CTAs remain links;
- video elements and posters remain present;
- accordion headings remain readable even though enhancement is absent.

## 11. Reduced-motion contract

This is non-negotiable.

When `prefers-reduced-motion: reduce`:

- global reset collapses animation/transition durations;
- all `.reveal` variants become fully visible with no transform or blur;
- every scroll scene and item is set to progress 1;
- hero parallax is not installed;
- hero autoplay is removed and video is paused;
- product carousel timers do not start;
- details keyboard scrolling uses `behavior: "auto"`;
- user-initiated story videos still work.

Do not interpret reduced motion as permission to hide content.

## 12. Assets and replacement policy

Production-visible files belong in:

- `assets/images/`;
- `assets/videos/`;
- `assets/favicon/`.

Reference files belong in:

- `assets/docs/`.

Temporary current media includes design crops such as product, detail,
operations, esthetics, history, technical, workshop, and poster images. Keep
their paths stable until final source assets are provided.

Do not:

- overwrite reference files;
- link section backgrounds directly to `assets/docs/`;
- add readable text to new raster media;
- rename temporary assets without updating every HTML/CSS reference;
- replace product slugs or facts by guessing.

Known temporary decisions:

- hero uses `doneck-hero.mp4`, the element story video uses
  `doneck-predmet.mp4`; both ship as HEVC with an H.264 fallback, originals
  kept in `assets/videos.original/`;
- final content videos are pending;
- product routes use meaningful slugs rather than final shop IDs;
- Open Graph/Twitter image metadata still points to the full mockup as a
  temporary fallback.

## 13. WordPress export rules

Design every section so it can become a template part or flexible-content row:

- one visual block = one semantic section;
- content remains in markup;
- no inline event handlers;
- no framework-only attributes;
- data hooks can be emitted by PHP unchanged;
- BEM names remain stable and collision-resistant;
- section CSS does not depend on unrelated sibling markup;
- relative media paths remain easy to replace with WordPress URLs;
- recurring values stay tokenized for later `theme.json` or block styles.

Do not prematurely introduce WordPress PHP into this static implementation
unless the user explicitly starts the export phase.

## 14. Change workflow

Before editing:

1. read `AGENTS.md`;
2. identify the matching full-page, grid, and section references;
3. inspect the current HTML, CSS component, and JS hook;
4. check the worktree and preserve unrelated changes.

While editing:

1. keep Ukrainian page copy/comments;
2. preserve DOM hooks;
3. edit the correct CSS layer;
4. keep the no-library architecture;
5. maintain no-JS and reduced-motion behavior;
6. avoid debug styles.

After editing:

1. `node --check assets/js/main.js`;
2. `git diff --check`;
3. verify relative assets;
4. verify IDs and ARIA targets;
5. serve over HTTP;
6. test the affected section and neighboring transitions;
7. perform a full scroll when shared motion/layout changed;
8. inspect console warnings/errors;
9. test keyboard behavior;
10. test mobile and desktop.

## 15. Browser QA matrix

For layout or shared motion work, test:

| Width | Purpose |
| --- | --- |
| 1440 px | Primary desktop composition and full motion amplitudes. |
| 1025 px | First desktop width above the Elementor tablet breakpoint. |
| 1024 px | Upper Elementor tablet boundary. |
| 768 px | Lower Elementor tablet boundary and iPad Mini portrait. |
| 767 px | Upper Elementor mobile boundary. |
| 390 px | Common modern mobile width. |
| 320 px | Minimum supported narrow layout. |

Full-page checks:

- correct order of all 14 blocks;
- 20 px outer gutter and 994 / 468 px alignment at desktop;
- details track starts on the 994 px grid and remains natively scrollable;
- typography and media proportions;
- no page-level horizontal scroll;
- no readable text outside the viewport;
- no reveal text stuck hidden;
- no broken images/video/posters;
- no console errors;
- hero video behavior;
- creation and element play/pause;
- both carousel timers/arrows/dots/keyboard controls;
- pause on hover/focus/hidden tab;
- details touch/drag/keyboard behavior;
- all accordion rows and icon rotation;
- CTA destinations;
- focus-visible styles;
- reduced motion;
- readable no-JS baseline.

Do not claim visual completion before this matrix has been exercised in
proportion to the change.

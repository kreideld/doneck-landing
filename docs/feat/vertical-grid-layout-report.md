# Отчёт: вертикальная сетка DONECK

## Изменённые файлы

- `index.html` — добавлены широкие, узкие и текстовые layout-обёртки без
  изменения порядка и содержания 14 блоков.
- `assets/css/10-tokens.css` — закреплены поля 20 px, размеры 1440/994/468 px,
  desktop-типографика и адаптивные значения для 900/640 px.
- `assets/css/30-layout.css` — исправлен контракт вложенных контейнеров.
- `assets/css/40-components.css` — секции сгруппированы через native CSS
  nesting, а повторяющиеся ширины заменены общими layout-примитивами.
- `docs/feat/vertical-grid-layout.md` — delivery-план и диагностические
  примеры.
- `docs/feat/vertical-grid-layout-report.md` — настоящий отчёт.

`assets/js/main.js` не изменялся.

## Реализованная геометрия

- При viewport 1440 px внешний контейнер имеет поля 20 px, а основной контент
  — ширину 994 px.
- При 1024 px основной контент занимает доступную ширину внутри полей.
- На 900 px включается tablet-композиция и типографика 20/26 px.
- На 390 и 320 px сохраняются поля 20 px, типографика 16/22 px и отсутствие
  горизонтального скролла.
- Первый элемент широкого scroller деталей выровнен по левой границе
  994-пиксельной сетки; на мобильных вычисляемый inset равен нулю.

## Проверки

- `node --check assets/js/main.js` — успешно.
- `git diff --check` — успешно.
- Prettier check для изменённых HTML/CSS/Markdown — успешно.
- Относительные `src` и `poster` — все 31 ссылки существуют.
- Duplicate IDs — отсутствуют.
- Все семь `aria-controls` указывают на существующие уникальные панели.
- В браузере подтверждены 14 верхнеуровневых блоков, 12 секций внутри `main`,
  отсутствие горизонтального overflow и отсутствие console warning/error.
- Проверены viewport 1440, 1024, 900, 390 и 320 px.
- Проверены play/pause и ARIA обоих видеоплееров, ручное переключение
  карусели, keyboard-scroll деталей, accordion и focus-visible 3 px.
- CTA сохранили временные адреса `/product/doneck-blue` и
  `/product/doneck-white`.
- Структурный no-JS fallback подтверждён: `.reveal` видим по умолчанию,
  скрывающее состояние применяется только через `.js`, весь читаемый контент
  находится в HTML.
- Reduced-motion fallback подтверждён по CSS/JS-контракту. Специальный
  браузерный режим отключения JavaScript/reduced motion не был доступен в
  текущем тестовом браузере, поэтому эти два режима не отмечаются как
  отдельный визуальный прогон.

## Сохранённые контракты

- Не изменены ID, `data-scroll-scene`, `data-scroll-item`,
  `data-video-player`, `data-carousel`, `data-drag-scroller` и
  `data-accordion`.
- Сохранены state-классы `is-visible`, `is-playing`, `is-active`,
  `is-dragging`, `is-open` и `is-scrolled`.
- Сохранены Flexbox-композиции; CSS Grid, зависимости, CDN и build step не
  добавлялись.
- Временные видео, product URL и production-медиа оставлены без изменений.

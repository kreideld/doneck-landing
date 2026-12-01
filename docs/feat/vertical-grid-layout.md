# Вертикальная сетка DONECK

## Результат

Привести все 14 блоков к общей адаптивной сетке из широкого контейнера
1440 px, основного контента 994 px и текстовой колонки 468 px. Сохранить
текущие анимации, интерактивность, порядок секций и Vanilla JavaScript.

## TODO

- [x] Закрепить общие размеры, типографику и адаптивные значения в
      `assets/css/10-tokens.css:22`.
- [x] Исправить контракт `.doneck-container`, `.doneck-sub-container` и
      `.doneck-text-section` в `assets/css/30-layout.css:1`.
- [x] Применить wide/narrow/text-контейнеры ко всем секциям в
      `index.html:79`, не меняя контент, семантику, ID, `data-*` и ARIA.
- [x] Перенести повторяющиеся ширины и поля из
      `assets/css/40-components.css:1` в общие layout-примитивы.
- [x] Сверить desktop-композиции с
      `assets/docs/grid/doneck-grid-0.png`–`doneck-grid-6.png`.
- [x] Использовать native CSS nesting глубиной не более двух уровней:
      полные BEM-имена, свойства до вложенных правил и `&` только для состояний
      и псевдоэлементов.
- [x] Не изменять production-код `assets/js/main.js:1`.
- [x] Проверить 1440, 1024, 900, 390 и 320 px, все интерактивные компоненты,
      reduced motion и страницу без JavaScript.
- [x] Создать итоговый отчёт
      `docs/feat/vertical-grid-layout-report.md`.

## Пример native CSS nesting

```css
.doneck-code {
  padding-block: var(--doneck-section-space);

  .doneck-code__composition {
    display: flex;
    width: 100%;
  }

  @media (max-width: 640px) {
    .doneck-code__composition {
      flex-direction: column;
    }
  }
}
```

## Диагностический JavaScript

Этот код используется только в DevTools и не добавляется в production:

```js
const overflow = [
  ...document.querySelectorAll(".doneck-category-page *"),
].filter(
  (element) =>
    element.getBoundingClientRect().right >
    document.documentElement.clientWidth + 1,
);

console.assert(overflow.length === 0, overflow);
```

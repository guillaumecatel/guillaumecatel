---
"@guillaumecatel/design-tokens": minor
"@guillaumecatel/svelte": minor
---

Corners follow the role of an element, and each theme sets them: `control.radius` (buttons, one-line fields), `surface.radius` (cards, dialogs, menus), and the new `element.radius` and `element.radius-sm` (rows, covers, bubbles, multi-line fields; checkboxes, tooltips), with the `rounded-control`, `rounded-surface`, `rounded-element` and `rounded-element-sm` utilities. A theme can square its buttons without squaring its avatars. In `bauhaus`, the highlighted rows of `Item`, `MediaCard` and `Table` are now square. A custom theme must define the four tokens.

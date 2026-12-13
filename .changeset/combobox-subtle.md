---
"@guillaumecatel/design-tokens": minor
"@guillaumecatel/svelte": minor
---

Quiet comboboxes, roomier options and a read-only fix.

- Combobox: `variant` (`outline`, the default, or `subtle`) on `Root` and
  `RootProvider`, as `Input`.
- `list-item.padding-y` token: options taller than the list item height (a
  thumbnail, two lines) keep a space above and below.
- `input` recipe: the read-only background only applies to a read-only input
  or a box holding one. `:read-only` matches every element that is not
  editable, so the box of `Input.Group` and `Combobox.Control` (a `<div>`) took
  it instead of its own background.

---
"@guillaumecatel/design-tokens": minor
"@guillaumecatel/svelte": minor
---

A quiet input and a header that scrolls away and comes back on scroll up.

- `color.control.subtle-bg`, `subtle-bg-hover` and `subtle-border` (a
  visible edge in high contrast only), and the `input.subtle.*` tokens, with
  their contrast pairs.
- `input` recipe, `Input.Root` and `Input.Group`: `variant` (`outline`, the
  default, or `subtle`: a tinted box without a visible border).
- `@guillaumecatel/svelte/utilities/headroom`: a header that scrolls with the
  page, then comes back as soon as it scrolls up and stays stuck to the top
  (sticky, with an offset that follows the scroll); it stays in view while
  the keyboard focus is inside or one of its popups is open.

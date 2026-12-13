---
"@guillaumecatel/design-tokens": minor
"@guillaumecatel/svelte": minor
---

Add a `Skeleton` component for content that is loading.

- `skeleton.color` and `skeleton.radius` tokens, and an `animate-pulse`
  utility in the Tailwind theme (still with reduced motion).
- `@guillaumecatel/svelte/components/skeleton`: `Root` (a status announcing its
  `label`), `Block` (`ratio`, `size`, `shape`, as `Image`; `control-*` sizes
  for an icon button) and `Text` (`lines`
  of a text `variant`, the last one `width` wide). The parts need no context,
  so they compose in an Astro page, as the fallback of a server island.

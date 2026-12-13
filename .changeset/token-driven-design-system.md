---
"@guillaumecatel/design-tokens": minor
"@guillaumecatel/svelte": minor
---

Token-driven design system.

- Design tokens: three layers (primitives, semantic, component tokens), themes,
  modes, contrasts, densities and reduced motion, applied with `data-*` attributes. Strict Tailwind theme generated
  from the tokens, `modifiers.js` export, and WCAG 2.2 AA contrast checks for
  every theme, mode and contrast at build time.
- Components: every component is styled from the tokens, with `size`, `tone`
  and `variant` props where relevant, shared style recipes, and new primitives:
  `button`, `input`, `textarea`, `badge`, `card`, `text`, `heading`, `icon`,
  `spinner`, `separator`.

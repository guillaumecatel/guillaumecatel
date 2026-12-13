---
"@guillaumecatel/svelte": minor
---

Building blocks ready for pages written without markup:

- `Text` takes the `overline` variant, `truncate` (one line, cut with an ellipsis) and `numeric` (`tabular-nums`).
- `Heading` takes the `display-lg` and `display-xl` sizes, and `size` takes one value per breakpoint: `size={{ base: 'display', md: 'display-lg' }}`.
- `Button` renders a link (`<a>`) with an `href`; a disabled link loses its `href` and gets `aria-disabled`.
- `Icon` takes `mirror` to point directional icons the other way in right-to-left text.
- `Card.Title` takes a `level` (`h3` by default), and the parts of `Card` keep their default styles when rendered without `Card.Root`, as in an Astro page.

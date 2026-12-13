---
"@guillaumecatel/svelte": minor
"@guillaumecatel/design-tokens": minor
---

`Section.Content` can `bleed` into the gutters of its `Container` and `fade`
its edges out (a mask, whatever the background), so a row that scrolls runs
to the edges of the container, still aligned with the title.

- `Container` exposes its gutter as `--container-gutter`.
- The `cards` layout of `Carousel` spans the gutters of a content that bleeds
  (`--bleed-inset`).
- New token: `section.fade-size`, the width of the faded edges of a content
  that does not bleed.

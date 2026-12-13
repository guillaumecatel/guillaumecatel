---
"@guillaumecatel/svelte": minor
---

Component fixes and additions from the design system review.

- Swap: new `effect` variant (`fade`, `scale`, `rotate`, `flip`) with enter and
  exit animations.
- Collapsible: animates to the collapsed height or width and fades the cut edge.
- Accordion: animates the width in horizontal mode and spaces the content end.
- Marquee: the content scrolls (it was static).
- NavigationMenu: styled in-place dropdown, vertical orientation and indicator.
- Toc: follows the Ark UI anatomy; the indicator is a decorative list item and
  the scrollable content is focusable (axe `list` and
  `scrollable-region-focusable` rules).
- Tour: tooltip steps stack above the backdrop, dialog steps are centered.
- Checkbox stays in place when checked; the vertical Separator is visible.

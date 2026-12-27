---
"@guillaumecatel/svelte": patch
---

The menu separator, the guides of a tree and the resize handles of the shell take
the line width of the theme (`--ds-separator-thickness`) instead of one pixel.
`check:styles` now rejects `h-px`, `w-px` and `border-px`.

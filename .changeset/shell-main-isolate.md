---
"@guillaumecatel/svelte": patch
---

Shell: `Main` and the scrolling area of `Panel` isolate their stacking. A
sticky header in the page (`z-sticky`) covered the sidebar's resize handle,
whose hover line then stopped at the bottom of the header.

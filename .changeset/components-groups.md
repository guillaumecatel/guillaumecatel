---
"@guillaumecatel/svelte": minor
---

Breaking: the package is renamed `@guillaumecatel/svelte`, and every module
moves to a folder of its group, which its import path follows.

- `components/`: every component (`@guillaumecatel/components/button` →
  `@guillaumecatel/svelte/components/button`).
- `layout/`: `shell`, `box`, `stack`, `inline`, `grid`, `container`,
  `show` (`@guillaumecatel/components/box` → `@guillaumecatel/svelte/layout/box`).
- `utilities/`: `visually-hidden`, `portal`, `locale`
  (`@guillaumecatel/components/portal` →
  `@guillaumecatel/svelte/utilities/portal`).
- The recipes stay at `@guillaumecatel/svelte/recipes`.
- `sync:exports`, `check:styles` and the `svelte-component` generator read the
  module groups; the generator writes new components to `src/components`.

---
"@guillaumecatel/svelte": patch
---

One disabled state for every control. A disabled field, checkbox, radio or slider
fades as a whole (`--ds-opacity-disabled`), as a button and a switch already did,
and its label beside it turns muted. A disabled option inside a list, a tree, a set
of tabs or a calendar keeps `fg-disabled`, so the rest of the list keeps its
contrast. The tags of a disabled `TagsInput` say so (`aria-disabled`).

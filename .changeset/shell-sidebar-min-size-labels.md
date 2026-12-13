---
"@guillaumecatel/svelte": patch
---

`Shell.Sidebar`: its width sizes its content, its border aside, so a sidebar resized to its narrowest expanded width (`minSize`, 16rem) keeps its labels instead of narrowing to icons. The resize handle reads a size back without the border, so a sidebar opened again gets the width it had.

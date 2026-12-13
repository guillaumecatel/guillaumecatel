---
"@guillaumecatel/svelte": minor
---

Layout components, to compose pages without markup nor classes: `Box` (element, surface, border, padding, container), `Stack` and `Inline` (gap, direction, alignment), `Grid` (`minItemWidth` or a column count), `Container` (page width and gutters) and `Show` (content above or below a breakpoint). Their spacing, direction, alignment and columns take one value per breakpoint (`gap={{ base: 'sm', lg: 'xl' }}`), in CSS only.

`Box grow` takes the room left in a row or a column (`Inline`, `Stack`): a search field between buttons.

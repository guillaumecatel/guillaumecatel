---
"@guillaumecatel/recipes": minor
"@guillaumecatel/svelte": minor
---

Add `@guillaumecatel/recipes`: the looks of the components, for any framework. It holds
one `tailwind-variants` recipe per module, exported under the name of the module
(`datePicker`), the shared looks, the helpers without a framework and the style check.

**Breaking**: `@guillaumecatel/svelte/recipes` is now `@guillaumecatel/recipes/shared`,
where `popover` is called `popoverSurface`. An application lists the recipes in its
Tailwind sources (`@source ".../@guillaumecatel/recipes/src"`) instead of the
components, which hold no class.

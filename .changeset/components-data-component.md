---
"@guillaumecatel/svelte": minor
---

Every part that renders an element names it after itself, as written in the
code: `data-component="MediaCard.Title"`, `data-component="Dialog.Trigger"`.
A component that wraps another passes its own name (`Inline.Root` over
`Stack.Root`). The `svelte-component` generator adds it to new parts, and a
test checks every part.

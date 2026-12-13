---
"@guillaumecatel/svelte": minor
"@guillaumecatel/tsconfigs": minor
---

`@guillaumecatel/svelte` is an internal package: it has no build step any
more and its exports point to the sources, compiled by the consuming app.
`@guillaumecatel/tsconfigs` adds the `bun`, `node` and `svelte` presets, now used
by every workspace and the root.

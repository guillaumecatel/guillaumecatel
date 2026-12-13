---
"@guillaumecatel/design-tokens": minor
"@guillaumecatel/svelte": minor
---

The default theme, `bauhaus`, is mostly monochrome, with an electric acid green accent, the same in every mode.

New `color.action.*` role, for buttons, navigation and selected rows. Each theme sets its ink per scheme in `palette.action`: neutral in `bauhaus`, raspberry in `cherry-blossom`. `color.accent.*` is kept for states (checked, in progress, picked date, focus); each theme maps it per scheme in `palette.accent`. New `color.accent.edge` (outline of the checked controls), `color.accent.track` and `color.accent.track-loaded` keep a light accent readable on white.

Breaking: the `accent` tone of `button` is renamed `action`.

---
"@guillaumecatel/design-tokens": minor
---

`letter-spacing.*` is in `em` instead of `rem`: the tracking follows the size of the text, so large titles are no longer too tight on small screens. In the Figma export, text styles hold it as a ratio (`letterSpacing`), without a variable.

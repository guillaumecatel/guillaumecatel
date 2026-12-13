---
"@guillaumecatel/design-tokens": minor
---

Each theme sets the scale of its titles: `title.size.*` and `title.weight`, read by `typography.display*` and `typography.heading.*`, and the case of its labels, `label.transform`. The text of the interface keeps the same sizes in every theme. The `dev.guillaumecatel.fluid` extension now goes on a size (`title.size.display`) instead of a typography style. The values of both themes are unchanged; a custom theme must define these tokens.

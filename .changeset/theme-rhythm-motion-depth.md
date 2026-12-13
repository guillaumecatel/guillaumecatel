---
"@guillaumecatel/design-tokens": minor
---

Each theme sets more than its colors and type:

- **Rhythm** (`rhythm.tokens.json`): the spacing scale `space.*`, and the size of the controls and the padding of the surfaces in each density, `rhythm.<density>.*`.
- **Motion** (`motion.tokens.json`): its pace, `motion.*`, and its easings.
- **Depth**: the color of its shadows, `palette.shadow.<scheme>.*`, and its focus indicator, `focus.width`, `focus.width-high` and `focus-ring.offset`.

Components keep reading `control.*`, `inset.*`, `duration.*`, `shadow.*` and `focus-ring.*`: density and reduced motion choose after the theme. `cherry-blossom` is airy, slow and softly bouncing, `mondrian` tight, nearly instant and without shadows. `bauhaus` keeps its sizes and shadows, with shorter animations.

A custom theme must define these tokens. The skeleton pulse no longer gets too fast in a theme with a fast pace.

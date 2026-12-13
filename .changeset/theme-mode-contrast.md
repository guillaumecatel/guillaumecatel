---
"@guillaumecatel/design-tokens": minor
"@guillaumecatel/svelte": minor
---

Breaking: a theme is now an identity, with its modes and their contrasts.

| Before                       | After                                     |
| ---------------------------- | ----------------------------------------- |
| `data-brand="default"`       | `data-theme="bauhaus"`                    |
| `data-brand="alt"`           | removed, see `cherry-blossom`                |
| `data-theme="light"`         | `data-mode="light"`                       |
| `data-theme="dark"`          | `data-mode="dark"`                        |
| `data-theme="high-contrast"` | `data-mode="light" data-contrast="high"` |

New theme `cherry-blossom`, which replaces `alt`: a near-white blush page, white cards with a soft shadow, a petal pink frame, near-black text, raspberry titles, icons and actions, round corners and the Geist typeface; warm near-black with pink titles and actions in dark. Each theme now owns its neutral ramp (`palette.neutral`), its tracking (`letter-spacing`) and, per scheme, its page, frame, surfaces, borders, text, titles and icons (`palette.ground`).

New tokens, which change nothing in `bauhaus`: `color.bg.frame` (sidebars) and `color.bg.bar` (bottom bar) for `Shell`, `color.fg.heading` (titles), `color.fg.icon` (discreet buttons with an icon alone, media controls) and `surface.shadow` (cards). The current page of `Nav` uses the action tone.

New: high contrast in dark mode, and a low contrast in both modes, softer but still WCAG AA. Text reaches 7:1 (AAA) in high contrast. Without `data-mode` or `data-contrast`, the page follows `prefers-color-scheme` and `prefers-contrast`, each on its own. New `low-contrast` Tailwind variant.

`modifiers.js` lists `theme`, `mode`, `contrast`, `density` and `motion`, and exports `schemes` and `resolverInput`, which turns these choices into the input of the JavaScript resolver (`theme`, `scheme`, `density`, `motion`).

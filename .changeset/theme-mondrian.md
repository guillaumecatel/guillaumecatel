---
"@guillaumecatel/design-tokens": minor
"@guillaumecatel/fonts": minor
---

New theme `mondrian`: off-white canvas, black lines, right angles, titles in Instrument Serif over Instrument Sans; blue for the actions, yellow for the current page and the states, red left to errors. In dark, the lines turn off-white, the actions yellow and the current page blue.

Each theme sets the width of its lines: `control.border-width` (buttons, fields) moves to the themes, and the new `surface.border-width` (cards, dividers, tables, frame) sets the `border`, `border-t`, `divide-y`… utilities. Both are 1px in the three themes; a custom theme must define both.

`@guillaumecatel/fonts` adds Instrument Serif, static only: `css/instrument-serif-static`.

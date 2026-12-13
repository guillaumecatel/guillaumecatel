---
"@guillaumecatel/svelte": minor
"@guillaumecatel/design-tokens": patch
---

Right-to-left: the controls and the timeline of `MediaPlayer` read from left to right in every language, arrow keys included. Titles and descriptions of `Item`, `MediaCard` and `MediaPlayer`, and a truncated `Text`, accept `dir="auto"`: a text in another direction is cut at its own end and stays aligned with its neighbours. The `rtl:` and `ltr:` variants follow the closest `dir`, so a left-to-right part of a right-to-left page is laid out properly.

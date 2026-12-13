---
"@guillaumecatel/svelte": minor
"@guillaumecatel/design-tokens": minor
---

App frame components: `Shell` (header, sidebars at the start and at the end and a main area that scroll on their own, an optional bottom `Panel` in a `Content` column, a footer that stays in view; `shell.sidebar-width`, `shell.sidebar-end-width` and `shell.panel-height` tokens) and `Nav` (a named navigation of links with an icon and a label, as a vertical list or a tab bar, `current` page; the other tabs fade to `fg-subtle`). Their parts need no context, so they compose in Astro pages too. A `resizable` sidebar or panel gets a window splitter handle (pointer and keyboard); below its minimum size it narrows to icons (`Label`, `Expanded`) or collapses to nothing (`collapsedSize={0}`). An `interactive` table row shows a pointer cursor, for rows that handle their click. `Shell.Footer expanded` fills the frame, over the header and the body (a player opened in full). The frame clears the safe areas of an installed app covering the screen (`viewport-fit=cover`): the root the status bar and the sides (a header runs its background under it), the footer the home indicator.

# Changelog

## 0.2.0

### Minor Changes

- 977aabf: **Breaking**: the looks of the components are in a package of their own,
  `@guillaumecatel/recipes`, and the components hold no class any more. To upgrade an
  application:
  1. Add `"@guillaumecatel/recipes": "workspace:*"` to its dependencies.
  2. In its stylesheet, replace the components by the recipes in the Tailwind sources.
     Without it, the components have no style:

     ```diff
     - @source "../node_modules/@guillaumecatel/svelte";
     + @source "../node_modules/@guillaumecatel/recipes/src";
     ```

  3. Import the shared looks from `@guillaumecatel/recipes/shared` instead of
     `@guillaumecatel/svelte/recipes`. `popover` is called `popoverSurface` there.
- b4ebaab: Add ten assembled fields: a label, a control and its message in one component, from
  the parts of the others. `TextField`, `TextareaField`, `SelectField`, `NumberField`,
  `CodeField`, `CheckboxField`, `CheckboxGroupField`, `SegmentField`, `SliderField` and
  `SwitchField`. `Icons.Provider` gives them their icons, once for the application.
- cc4d487: Add nine components of content and navigation: `List`, `DataList`, `FeatureList`,
  `TaskList`, `Stat`, `StepBar`, `AppBar`, `SegmentNav` and `SkipLink`.
  `Icons.Provider` takes a `back` icon, for `AppBar.Back`.

### Patch Changes

- 300a393: One disabled state for every control. A disabled field, checkbox, radio or slider
  fades as a whole (`--ds-opacity-disabled`), as a button and a switch already did,
  and its label beside it turns muted. A disabled option inside a list, a tree, a set
  of tabs or a calendar keeps `fg-disabled`, so the rest of the list keeps its
  contrast. The tags of a disabled `TagsInput` say so (`aria-disabled`).
- 300a393: `PinInput.Root` shows a filled dot (`●`) in each empty cell by default, in place of
  the ring of Ark UI (`○`) that drew a circle inside the cell; `placeholder` still
  overrides it.
- 300a393: The menu separator, the guides of a tree and the resize handles of the shell take
  the line width of the theme (`--ds-separator-thickness`) instead of one pixel.
  `check:styles` now rejects `h-px`, `w-px` and `border-px`.
- Updated dependencies [b4ebaab]
- Updated dependencies [cc4d487]
- Updated dependencies [b4ebaab]
- Updated dependencies [977aabf]
  - @guillaumecatel/recipes@0.2.0

## 0.1.1

### Patch Changes

- 922bb77: Update Ark UI to 5.25.4.
- @guillaumecatel/design-tokens@0.1.1

## 0.1.0

### Breaking Changes

- e694bf6: Breaking: the package is renamed `@guillaumecatel/svelte`, and every module
  moves to a folder of its group, which its import path follows.
  - `components/`: every component (`@guillaumecatel/components/button` →
    `@guillaumecatel/svelte/components/button`).
  - `layout/`: `shell`, `box`, `stack`, `inline`, `grid`, `container`,
    `show` (`@guillaumecatel/components/box` → `@guillaumecatel/svelte/layout/box`).
  - `utilities/`: `visually-hidden`, `portal`, `locale`
    (`@guillaumecatel/components/portal` →
    `@guillaumecatel/svelte/utilities/portal`).
  - The recipes stay at `@guillaumecatel/svelte/recipes`.
  - `sync:exports`, `check:styles` and the `svelte-component` generator read the
    module groups; the generator writes new components to `src/components`.
- e694bf6: Breaking: the packages move from the `@first-commit` scope to
  `@guillaumecatel`. Replace the scope in the dependencies and the imports. The
  fluid typography extension of the tokens is renamed
  `dev.guillaumecatel.fluid`.
- e694bf6: Breaking: a theme is now an identity, with its modes and their contrasts.

  | Before                       | After                                    |
  | ---------------------------- | ---------------------------------------- |
  | `data-brand="default"`       | `data-theme="bauhaus"`                   |
  | `data-brand="alt"`           | removed, see `cherry-blossom`            |
  | `data-theme="light"`         | `data-mode="light"`                      |
  | `data-theme="dark"`          | `data-mode="dark"`                       |
  | `data-theme="high-contrast"` | `data-mode="light" data-contrast="high"` |

  New theme `cherry-blossom`, which replaces `alt`: a near-white blush page, white cards with a soft shadow, a petal pink frame, near-black text, raspberry titles, icons and actions, round corners and the Geist typeface; warm near-black with pink titles and actions in dark. Each theme now owns its neutral ramp (`palette.neutral`), its tracking (`letter-spacing`) and, per scheme, its page, frame, surfaces, borders, text, titles and icons (`palette.ground`).

  New tokens, which change nothing in `bauhaus`: `color.bg.frame` (sidebars) and `color.bg.bar` (bottom bar) for `Shell`, `color.fg.heading` (titles), `color.fg.icon` (discreet buttons with an icon alone, media controls) and `surface.shadow` (cards). The current page of `Nav` uses the action tone.

  New: high contrast in dark mode, and a low contrast in both modes, softer but still WCAG AA. Text reaches 7:1 (AAA) in high contrast. Without `data-mode` or `data-contrast`, the page follows `prefers-color-scheme` and `prefers-contrast`, each on its own. New `low-contrast` Tailwind variant.

  `modifiers.js` lists `theme`, `mode`, `contrast`, `density` and `motion`, and exports `schemes` and `resolverInput`, which turns these choices into the input of the JavaScript resolver (`theme`, `scheme`, `density`, `motion`).
- e694bf6: The default theme, `bauhaus`, is mostly monochrome, with an electric acid green accent, the same in every mode.

  New `color.action.*` role, for buttons, navigation and selected rows. Each theme sets its ink per scheme in `palette.action`: neutral in `bauhaus`, raspberry in `cherry-blossom`. `color.accent.*` is kept for states (checked, in progress, picked date, focus); each theme maps it per scheme in `palette.accent`. New `color.accent.edge` (outline of the checked controls), `color.accent.track` and `color.accent.track-loaded` keep a light accent readable on white.

  Breaking: the `accent` tone of `button` is renamed `action`.
- e694bf6: Corners follow the role of an element, and each theme sets them: `control.radius` (buttons, one-line fields), `surface.radius` (cards, dialogs, menus), and the new `element.radius` and `element.radius-sm` (rows, covers, bubbles, multi-line fields; checkboxes, tooltips), with the `rounded-control`, `rounded-surface`, `rounded-element` and `rounded-element-sm` utilities. A theme can square its buttons without squaring its avatars. In `bauhaus`, the highlighted rows of `Item`, `MediaCard` and `Table` are now square. A custom theme must define the four tokens.

### Minor Changes

- e694bf6: Clearer hierarchy. The labels of fields (`Field`, `Select`, `Slider`…, and the `label` recipe) use `text-action-md` instead of the small uppercase `text-label-md`, like the label of a checkbox or a switch; the options of a `RadioGroup` are in a regular weight, under its label. `Section.Title` is `lg` by default, instead of `md`.
- e694bf6: Quiet comboboxes, roomier options and a read-only fix.
  - Combobox: `variant` (`outline`, the default, or `subtle`) on `Root` and
    `RootProvider`, as `Input`.
  - `list-item.padding-y` token: options taller than the list item height (a
    thumbnail, two lines) keep a space above and below.
  - `input` recipe: the read-only background only applies to a read-only input
    or a box holding one. `:read-only` matches every element that is not
    editable, so the box of `Input.Group` and `Combobox.Control` (a `<div>`) took
    it instead of its own background.
- e694bf6: Component fixes and additions from the design system review.
  - Swap: new `effect` variant (`fade`, `scale`, `rotate`, `flip`) with enter and
    exit animations.
  - Collapsible: animates to the collapsed height or width and fades the cut edge.
  - Accordion: animates the width in horizontal mode and spaces the content end.
  - Marquee: the content scrolls (it was static).
  - NavigationMenu: styled in-place dropdown, vertical orientation and indicator.
  - Toc: follows the Ark UI anatomy; the indicator is a decorative list item and
    the scrollable content is focusable (axe `list` and
    `scrollable-region-focusable` rules).
  - Tour: tooltip steps stack above the backdrop, dialog steps are centered.
  - Checkbox stays in place when checked; the vertical Separator is visible.
- e694bf6: Add `Alert` (a message in the page, in five tones), `Breadcrumb` (the path to the page) and `EmptyState` (what a list shows when it has nothing). Their parts need no context, so they also work in an Astro page.
- e694bf6: Building blocks ready for pages written without markup:
  - `Text` takes the `overline` variant, `truncate` (one line, cut with an ellipsis) and `numeric` (`tabular-nums`).
  - `Heading` takes the `display-lg` and `display-xl` sizes, and `size` takes one value per breakpoint: `size={{ base: 'display', md: 'display-lg' }}`.
  - `Button` renders a link (`<a>`) with an `href`; a disabled link loses its `href` and gets `aria-disabled`.
  - `Icon` takes `mirror` to point directional icons the other way in right-to-left text.
  - `Card.Title` takes a `level` (`h3` by default), and the parts of `Card` keep their default styles when rendered without `Card.Root`, as in an Astro page.
- e694bf6: Add two compound components to read and write messages:
  - `Comment` (`@guillaumecatel/svelte/components/comment`): threads of comments
    with nested replies. Each comment is an `article` named by its author, in
    nested lists; a `Composer` sends with Ctrl or ⌘ + Enter.
  - `Chat` (`@guillaumecatel/svelte/components/chat`): instant messaging. The
    messages sit in a `log` live region that follows new ones, grouped by
    sender (`incoming`, `outgoing`), with day separators, a typing indicator and
    a `Composer` that sends with Enter.

  Their tokens are `comment.*` and `chat.*`; `animate-typing` animates the
  dots of the typing indicator.
- e694bf6: Content components: `Link` (current page, overlay link for clickable cards and rows), `Image` (ratio, thumbnail sizes, required `alt`), `Item` (media object), `MediaCard`, `PageHeader` (a container: the visual moves next to the text when there is room), `Table` (columns shown from a breakpoint up) and `VisuallyHidden`. Their parts need no context, so they compose in Astro pages too.
- e694bf6: Every part that renders an element names it after itself, as written in the
  code: `data-component="MediaCard.Title"`, `data-component="Dialog.Trigger"`.
  A component that wraps another passes its own name (`Inline.Root` over
  `Stack.Root`). The `svelte-component` generator adds it to new parts, and a
  test checks every part.
- e694bf6: Layout components, to compose pages without markup nor classes: `Box` (element, surface, border, padding, container), `Stack` and `Inline` (gap, direction, alignment), `Grid` (`minItemWidth` or a column count), `Container` (page width and gutters) and `Show` (content above or below a breakpoint). Their spacing, direction, alignment and columns take one value per breakpoint (`gap={{ base: 'sm', lg: 'xl' }}`), in CSS only.

  `Box grow` takes the room left in a row or a column (`Inline`, `Stack`): a search field between buttons.
- e694bf6: New `locale` module: `Locale.Provider` sets the locale and the text direction (`rtl` for Arabic, Hebrew…) of the components, used by their date and number formatting, keyboard navigation and positioning.
- e694bf6: Add `MediaPlayer` (`@guillaumecatel/svelte/components/media-player`), a compound
  audio and video player: media, captions drawn from a WebVTT track, a header
  (artwork, title, description) and controls (play, skip, mute, captions,
  speed, picture in picture, full screen, seek and volume sliders, times). Its
  triggers take their icons as snippets, given their state. Variants
  `contained`, `overlay` and `minimal`, sizes `sm` to `lg`; a container that
  drops secondary controls when narrow. The playback state is bindable, the
  labels translatable, and keyboard shortcuts drive it while the focus is in
  it.

  Its tokens are `media-player.*`, over the new theme colors `color.media.*`
  (background, scrim, text and track around a video, whatever the theme).

  The title and the description follow the size of the player (`lg`: a heading).
- e694bf6: Add `Section` (`@guillaumecatel/svelte/components/section`): a header with a
  title, an optional description and actions at the end of the title, above
  the content. `Title` takes its heading level (`as`) and its look (`size`)
  apart. The parts need no context, so they also work in an Astro page.
- e694bf6: App frame components: `Shell` (header, sidebars at the start and at the end and a main area that scroll on their own, an optional bottom `Panel` in a `Content` column, a footer that stays in view; `shell.sidebar-width`, `shell.sidebar-end-width` and `shell.panel-height` tokens) and `Nav` (a named navigation of links with an icon and a label, as a vertical list or a tab bar, `current` page; the other tabs fade to `fg-subtle`). Their parts need no context, so they compose in Astro pages too. A `resizable` sidebar or panel gets a window splitter handle (pointer and keyboard); below its minimum size it narrows to icons (`Label`, `Expanded`) or collapses to nothing (`collapsedSize={0}`). An `interactive` table row shows a pointer cursor, for rows that handle their click. `Shell.Footer expanded` fills the frame, over the header and the body (a player opened in full). The frame clears the safe areas of an installed app covering the screen (`viewport-fit=cover`): the root the status bar and the sides (a header runs its background under it), the footer the home indicator.
- e694bf6: `Drawer`: a `size` on the root, `sheet` (the default, a panel at the edge of the swipe direction) or `full` (a sheet on the canvas that fills the viewport, clearing the safe areas of an installed app: a player opened in full). `Drawer.SwipeArea` is in the flow: it wraps what a swipe opens the drawer from, a strip at an edge of the screen (hidden from assistive technologies while empty) or a mini player, whose content stays exposed and whose taps go through.
- e694bf6: `Input.Group`, `Input.Control` and `Input.Addon`: an input with an icon or a
  button in its field. The group draws the box and the focus ring around the
  bare control; a click in the box focuses the input. No context, so they
  compose in Astro pages too.
- e694bf6: A quiet input and a header that scrolls away and comes back on scroll up.
  - `color.control.subtle-bg`, `subtle-bg-hover` and `subtle-border` (a
    visible edge in high contrast only), and the `input.subtle.*` tokens, with
    their contrast pairs.
  - `input` recipe, `Input.Root` and `Input.Group`: `variant` (`outline`, the
    default, or `subtle`: a tinted box without a visible border).
  - `@guillaumecatel/svelte/utilities/headroom`: a header that scrolls with the
    page, then comes back as soon as it scrolls up and stays stuck to the top
    (sticky, with an offset that follows the scroll); it stays in view while
    the keyboard focus is inside or one of its popups is open.
- e694bf6: `@guillaumecatel/svelte` is an internal package: it has no build step any
  more and its exports point to the sources, compiled by the consuming app.
  `@guillaumecatel/tsconfigs` adds the `bun`, `node` and `svelte` presets, now used
  by every workspace and the root.
- e694bf6: Item: a `MediaOverlay` part, over the thumbnail of `Media` (a play button
  over a cover), on the media scrim. A `button` with `as="button"`, rounded
  like its image (`shape`), shown when `visible`, under a keyboard focus and
  always on touch screens.
- e694bf6: Page header: from `@lg`, the visual is square and as tall as the text, its
  top on the eyebrow and its bottom on the actions.
- e694bf6: Right-to-left: the controls and the timeline of `MediaPlayer` read from left to right in every language, arrow keys included. Titles and descriptions of `Item`, `MediaCard` and `MediaPlayer`, and a truncated `Text`, accept `dir="auto"`: a text in another direction is cut at its own end and stays aligned with its neighbours. The `rtl:` and `ltr:` variants follow the closest `dir`, so a left-to-right part of a right-to-left page is laid out properly.
- e694bf6: `Section.Content` can `bleed` into the gutters of its `Container` and `fade`
  its edges out (a mask, whatever the background), so a row that scrolls runs
  to the edges of the container, still aligned with the title.
  - `Container` exposes its gutter as `--container-gutter`.
  - The `cards` layout of `Carousel` spans the gutters of a content that bleeds
    (`--bleed-inset`).
  - New token: `section.fade-size`, the width of the faded edges of a content
    that does not bleed.
- e694bf6: Add a `Skeleton` component for content that is loading.
  - `skeleton.color` and `skeleton.radius` tokens, and an `animate-pulse`
    utility in the Tailwind theme (still with reduced motion).
  - `@guillaumecatel/svelte/components/skeleton`: `Root` (a status announcing its
    `label`), `Block` (`ratio`, `size`, `shape`, as `Image`; `control-*` sizes
    for an icon button) and `Text` (`lines`
    of a text `variant`, the last one `width` wide). The parts need no context,
    so they compose in an Astro page, as the fallback of a server island.
- e694bf6: Figures use the sans family with `tabular-nums` instead of the mono family: the values of `Progress` and `Slider`, the days of `DatePicker`, the progress text of `Carousel`, the numeric cells of `Table` (`text-caption`) and `Timer` (`text-heading-xl`).
- e694bf6: `Table.Cell` and `Table.HeaderCell` get a `truncate` variant: the column shares the room the other columns leave and its content truncates, instead of widening the table past its container.
- e694bf6: Token-driven design system.
  - Design tokens: three layers (primitives, semantic, component tokens), themes,
    modes, contrasts, densities and reduced motion, applied with `data-*` attributes. Strict Tailwind theme generated
    from the tokens, `modifiers.js` export, and WCAG 2.2 AA contrast checks for
    every theme, mode and contrast at build time.
  - Components: every component is styled from the tokens, with `size`, `tone`
    and `variant` props where relevant, shared style recipes, and new primitives:
    `button`, `input`, `textarea`, `badge`, `card`, `text`, `heading`, `icon`,
    `spinner`, `separator`.
- e694bf6: New `typography.action.{sm,md,lg}` styles (sans, medium, sentence case) for the text of buttons, tabs, toggles, segments, pagination, menu items, the accordion and the text next to a checkbox, radio or switch. `typography.label.*` is now reserved for what names things (field labels, badges, group titles): uppercase in `font-family.label`, one step smaller, with open letter spacing. `typography.overline` is uppercase too. The `text-<style>` utilities apply the `text-transform` of their style, and the `Text` component gains the `action-*` variants.

### Patch Changes

- e694bf6: Declare `tailwindcss` as a peer dependency: the components are styled with Tailwind utilities compiled by the consuming app.
- e694bf6: `Heading` and the code variants of `Text` take their font family from their typography style instead of `font-display` and `font-mono`; labels, buttons and other controls using the label styles follow the label font of the brand.
- e694bf6: Document the scope of the package's line coverage with CI-generated badges.
- e694bf6: Size icons nested in tab triggers, list items (menu, select, combobox…) and the avatar fallback, like buttons and badges already do.
- e694bf6: `Input.Group`: a click on a decorative addon (a search icon) focuses the input again; a click on an interactive addon (a clear button) still leaves the focus to it.
- e694bf6: Hide the browser's clear button in search fields (`type="search"`): it is drawn
  off the tokens (blue in Chrome), and the combobox has its own clear trigger.
- e694bf6: Parse WebVTT captions with the browser's cue parser and render their text.
- e694bf6: `MediaPlayer`: replacing an audio or a video that is still loading (the next track, pressed early) no longer pauses the one that replaces it.
- e694bf6: Menu: the item indicator sizes an SVG icon to `size.icon.sm`, like the other
  item indicators.
- e694bf6: `Nav.Link`: in a sidebar narrowed to icons, a link is a circle the size of a control around its icon, centered, instead of a pill across the sidebar.
- e694bf6: `RadioGroup`: the dot of the checked item shows again. It shared its pseudo-element with the minimum target area, which stretched it over the whole control.
- e694bf6: `Section.Content fade` no longer hides what overflows the content above and below: the highlight of a carousel's cards keeps its rounded corners, and only the side edges fade.
- e694bf6: `Section.Title` renders as a `div` or a `span` too (`as`), for a title that holds its own heading.
- e694bf6: `segment-group`: the selected segment has an edge (`segment-group.indicator-border`), discreet in standard contrast and in full ink in high contrast, where its fill alone was hard to see in dark.
- e694bf6: Shell: `Main` and the scrolling area of `Panel` isolate their stacking. A
  sticky header in the page (`z-sticky`) covered the sidebar's resize handle,
  whose hover line then stopped at the bottom of the header.
- e694bf6: `Shell.Sidebar`: its width sizes its content, its border aside, so a sidebar resized to its narrowest expanded width (`minSize`, 16rem) keeps its labels instead of narrowing to icons. The resize handle reads a size back without the border, so a sidebar opened again gets the width it had.
- e694bf6: Small screens and keyboard: the tabs of `Tabs.List` scroll when they run out of room and the text of a `SegmentGroup.Item` wraps, instead of leaving a phone's screen; the skip buttons of `MediaPlayer` hide below `sm` (24rem), like the volume bar, so its controls hold on one row and no longer cover the title of a small video; the keyboard reaches the scroll area of `Shell.Panel`, so it scrolls a panel without controls in every browser.
- e694bf6: Parts that hold an icon size their SVG with the icon tokens, so any icon set
  fits: Collapsible, Popover and Menu indicators, TreeView branch and item
  indicators, Toggle and ToggleGroup items, PasswordInput indicator, Carousel
  autoplay indicator and Pagination ellipsis.
- Updated dependencies [e694bf6]
- Updated dependencies [e694bf6]
- Updated dependencies [e694bf6]
- Updated dependencies [e694bf6]
- Updated dependencies [e694bf6]
- Updated dependencies [e694bf6]
- Updated dependencies [e694bf6]
- Updated dependencies [e694bf6]
- Updated dependencies [e694bf6]
- Updated dependencies [e694bf6]
- Updated dependencies [e694bf6]
- Updated dependencies [e694bf6]
- Updated dependencies [e694bf6]
- Updated dependencies [e694bf6]
- Updated dependencies [e694bf6]
- Updated dependencies [7cf1001]
- Updated dependencies [f7a8623]
- Updated dependencies [e694bf6]
- Updated dependencies [e694bf6]
- Updated dependencies [e694bf6]
- Updated dependencies [e694bf6]
- Updated dependencies [e694bf6]
- Updated dependencies [e694bf6]
- Updated dependencies [e694bf6]
- Updated dependencies [e694bf6]
- Updated dependencies [e694bf6]
- Updated dependencies [e694bf6]
- Updated dependencies [e694bf6]
  - @guillaumecatel/design-tokens@0.1.0

## 0.0.1

### Initial release

- Initial release of `@first-commit/components`.
- Svelte 5 wrappers around 46 Ark UI components, each exposed as a subpath
  export (`@first-commit/components/<component>`):
  - Disclosure: `accordion`, `collapsible`, `tabs`, `steps`, `toc`.
  - Overlays: `dialog`, `drawer`, `floating-panel`, `hover-card`, `menu`,
    `navigation-menu`, `popover`, `toast`, `tooltip`, `tour`.
  - Forms: `checkbox`, `combobox`, `date-picker`, `editable`, `field`,
    `fieldset`, `file-upload`, `listbox`, `number-input`, `password-input`,
    `pin-input`, `radio-group`, `rating-group`, `segment-group`, `select`,
    `slider`, `switch`, `tags-input`, `toggle`, `toggle-group`.
  - Display: `avatar`, `carousel`, `image-cropper`, `marquee`, `pagination`,
    `progress`, `qr-code`, `splitter`, `swap`, `timer`, `tree-view`.
- `portal` utility.
- Full Ark UI anatomy for every component, including `Context`, `ItemContext`
  and `RootProvider` parts.
- `ref` bindable on every part rendering an element, and every Ark UI bindable
  state (`open`, `checked`, `value`, `page`…) bindable on roots.
- One `tailwind-variants` slot per part, shared through a per-component styles
  context. Slots are empty: visual styles come in a later release.
- `<Part>Props` type exports for every part.
- Re-exports of the Ark UI hook expected by each `RootProvider` (`useDialog`,
  `useSelect`…) and of the helpers some components need: `createListCollection`,
  `useListCollection`, `createTreeCollection`, `createFileTreeCollection`,
  `createToaster` and `parseDate`.
- README documenting usage and the wrapper conventions.

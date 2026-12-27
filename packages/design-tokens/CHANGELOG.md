# Changelog

## 0.2.0

### Minor Changes

- 1ba21dd: Add `duration.long`, which each theme sets (`motion.long`): for what plays once on a
  page (a count, a large entrance), never for a component.

### Patch Changes

- d29a266: Removed development dependencies nothing imports: `@terrazzo/plugin-tailwind` and
  `@terrazzo/token-tools`.

## 0.1.1

No changes in this release.

## 0.1.0

### Breaking Changes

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
- e694bf6: New theme `mondrian`: off-white canvas, black lines, right angles, titles in Instrument Serif over Instrument Sans; blue for the actions, yellow for the current page and the states, red left to errors. In dark, the lines turn off-white, the actions yellow and the current page blue.

  Each theme sets the width of its lines: `control.border-width` (buttons, fields) moves to the themes, and the new `surface.border-width` (cards, dividers, tables, frame) sets the `border`, `border-t`, `divide-y`… utilities. Both are 1px in the three themes; a custom theme must define both.

  `@guillaumecatel/fonts` adds Instrument Serif, static only: `css/instrument-serif-static`.
- e694bf6: Each theme sets more than its colors and type:
  - **Rhythm** (`rhythm.tokens.json`): the spacing scale `space.*`, and the size of the controls and the padding of the surfaces in each density, `rhythm.<density>.*`.
  - **Motion** (`motion.tokens.json`): its pace, `motion.*`, and its easings.
  - **Depth**: the color of its shadows, `palette.shadow.<scheme>.*`, and its focus indicator, `focus.width`, `focus.width-high` and `focus-ring.offset`.

  Components keep reading `control.*`, `inset.*`, `duration.*`, `shadow.*` and `focus-ring.*`: density and reduced motion choose after the theme. `cherry-blossom` is airy, slow and softly bouncing, `mondrian` tight, nearly instant and without shadows. `bauhaus` keeps its sizes and shadows, with shorter animations.

  A custom theme must define these tokens. The skeleton pulse no longer gets too fast in a theme with a fast pace.
- e694bf6: Each theme sets the scale of its titles: `title.size.*` and `title.weight`, read by `typography.display*` and `typography.heading.*`, and the case of its labels, `label.transform`. The text of the interface keeps the same sizes in every theme. The `dev.guillaumecatel.fluid` extension now goes on a size (`title.size.display`) instead of a typography style. The values of both themes are unchanged; a custom theme must define these tokens.

### Minor Changes

- e694bf6: Quiet comboboxes, roomier options and a read-only fix.
  - Combobox: `variant` (`outline`, the default, or `subtle`) on `Root` and
    `RootProvider`, as `Input`.
  - `list-item.padding-y` token: options taller than the list item height (a
    thumbnail, two lines) keep a space above and below.
  - `input` recipe: the read-only background only applies to a read-only input
    or a box holding one. `:read-only` matches every element that is not
    editable, so the box of `Input.Group` and `Combobox.Control` (a `<div>`) took
    it instead of its own background.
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
- e694bf6: App frame components: `Shell` (header, sidebars at the start and at the end and a main area that scroll on their own, an optional bottom `Panel` in a `Content` column, a footer that stays in view; `shell.sidebar-width`, `shell.sidebar-end-width` and `shell.panel-height` tokens) and `Nav` (a named navigation of links with an icon and a label, as a vertical list or a tab bar, `current` page; the other tabs fade to `fg-subtle`). Their parts need no context, so they compose in Astro pages too. A `resizable` sidebar or panel gets a window splitter handle (pointer and keyboard); below its minimum size it narrows to icons (`Label`, `Expanded`) or collapses to nothing (`collapsedSize={0}`). An `interactive` table row shows a pointer cursor, for rows that handle their click. `Shell.Footer expanded` fills the frame, over the header and the body (a player opened in full). The frame clears the safe areas of an installed app covering the screen (`viewport-fit=cover`): the root the status bar and the sides (a header runs its background under it), the footer the home indicator.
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
- e694bf6: `Section.Content` can `bleed` into the gutters of its `Container` and `fade`
  its edges out (a mask, whatever the background), so a row that scrolls runs
  to the edges of the container, still aligned with the title.
  - `Container` exposes its gutter as `--container-gutter`.
  - The `cards` layout of `Carousel` spans the gutters of a content that bleeds
    (`--bleed-inset`).
  - New token: `section.fade-size`, the width of the faded edges of a content
    that does not bleed.
- e694bf6: `segment-group`: the selected segment has an edge (`segment-group.indicator-border`), discreet in standard contrast and in full ink in high contrast, where its fill alone was hard to see in dark.
- e694bf6: Add a `Skeleton` component for content that is loading.
  - `skeleton.color` and `skeleton.radius` tokens, and an `animate-pulse`
    utility in the Tailwind theme (still with reduced motion).
  - `@guillaumecatel/svelte/components/skeleton`: `Root` (a status announcing its
    `label`), `Block` (`ratio`, `size`, `shape`, as `Image`; `control-*` sizes
    for an icon button) and `Text` (`lines`
    of a text `variant`, the last one `width` wide). The parts need no context,
    so they compose in an Astro page, as the fallback of a server island.
- e694bf6: Tailwind theme: `animate-swap-in` / `animate-swap-out` (parameterized by
  `--swap-scale`, `--swap-rotate-from` and `--swap-rotate-to`) and the marquee
  animations, all following the duration and easing tokens and disabled by the
  `reduced-motion` variant.
- 7cf1001: Add `presetsIn` to `@guillaumecatel/design-tokens/theme`: the rhythms and paces of
  the theme editor whose theme is in the project, which can have fewer themes.
- f7a8623: The engine of the theme editor of Storybook: `@guillaumecatel/design-tokens/theme` creates the files of a theme from another one and a few settings (`createTheme`), gives the CSS variables that show it without a build (`themeVariables`) and checks its contrasts with the rules of the build (`contrastFailures`). `@guillaumecatel/design-tokens/sources` holds the token files of the themes it starts from.
- e694bf6: Token-driven design system.
  - Design tokens: three layers (primitives, semantic, component tokens), themes,
    modes, contrasts, densities and reduced motion, applied with `data-*` attributes. Strict Tailwind theme generated
    from the tokens, `modifiers.js` export, and WCAG 2.2 AA contrast checks for
    every theme, mode and contrast at build time.
  - Components: every component is styled from the tokens, with `size`, `tone`
    and `variant` props where relevant, shared style recipes, and new primitives:
    `button`, `input`, `textarea`, `badge`, `card`, `text`, `heading`, `icon`,
    `spinner`, `separator`.
- e694bf6: New `@guillaumecatel/design-tokens/figma` export: the tokens as Figma variable collections (one per set and modifier, one mode per context), variables, text styles and effect styles, read by the Figma plugin.
- e694bf6: Fluid typography: `typography.display`, `display-lg` and `display-xl` grow with the viewport, from a smaller font size at `breakpoint.sm` to their own at `breakpoint.xl` (`clamp()`, declared with the `dev.guillaumecatel.fluid` extension). New `container-query.*` tokens (`xs` to `xl`) for container queries: the `@xs:`…`@xl:` Tailwind variants.
- e694bf6: The `bauhaus` theme uses one typeface, Instrument Sans, for `font-family.sans`, `font-family.display` and `font-family.label`; `font-family.mono` (Geist Mono) is for code only. The `text-<style>` Tailwind utilities now apply the font family of their typography style.
- e694bf6: `letter-spacing.*` is in `em` instead of `rem`: the tracking follows the size of the text, so large titles are no longer too tight on small screens. In the Figma export, text styles hold it as a ratio (`letterSpacing`), without a variable.
- e694bf6: Monochrome studio look for the `bauhaus` theme: the `radius` scale from `xs` to `2xl` is `0` (`full` is unchanged), and the new `font-family.label` sets the labels and overlines. The light mode sits on white, the dark mode on black, with neutral shadows and backdrops in both.

  New tokens: `typography.display-xl` and `typography.display-lg` for oversized headlines, `typography.overline` for uppercase metadata, `font-size.6xl` to `8xl`, `line-height.compressed`, `letter-spacing.compressed`, `tightest`, `tighter` and `wider`, and `space.6xl` and `7xl`. `typography.display` and the headings are tighter and use the medium weight.
- e694bf6: New `typography.action.{sm,md,lg}` styles (sans, medium, sentence case) for the text of buttons, tabs, toggles, segments, pagination, menu items, the accordion and the text next to a checkbox, radio or switch. `typography.label.*` is now reserved for what names things (field labels, badges, group titles): uppercase in `font-family.label`, one step smaller, with open letter spacing. `typography.overline` is uppercase too. The `text-<style>` utilities apply the `text-transform` of their style, and the `Text` component gains the `action-*` variants.

### Patch Changes

- e694bf6: Clearer hierarchy. The labels of fields (`Field`, `Select`, `Slider`…, and the `label` recipe) use `text-action-md` instead of the small uppercase `text-label-md`, like the label of a checkbox or a switch; the options of a `RadioGroup` are in a regular weight, under its label. `Section.Title` is `lg` by default, instead of `md`.
- e694bf6: Document the scope of the package's line coverage with CI-generated badges.
- e694bf6: Right-to-left: the controls and the timeline of `MediaPlayer` read from left to right in every language, arrow keys included. Titles and descriptions of `Item`, `MediaCard` and `MediaPlayer`, and a truncated `Text`, accept `dir="auto"`: a text in another direction is cut at its own end and stays aligned with its neighbours. The `rtl:` and `ltr:` variants follow the closest `dir`, so a left-to-right part of a right-to-left page is laid out properly.

## 0.0.0

### Initial release

- Initial DTCG token foundation for colors and layout.
- Light and dark theme token sets.
- Token resolver configuration using the DTCG Resolver format.
- CSS custom property generation with automatic color-scheme detection.
- JavaScript token resolver with generated TypeScript declarations.
- Token validation and linting through Terrazzo.
- Workspace package structure and development scripts.
- Tailwind v4 compatible CSS output.

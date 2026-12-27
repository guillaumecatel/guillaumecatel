# @guillaumecatel/svelte

Components (Storybook): ![Component line coverage](https://raw.githubusercontent.com/guillaumecatel/guillaumecatel/badges/coverage-badges/svelte-components.svg)

Scripts and utilities (Bun): ![Unit line coverage](https://raw.githubusercontent.com/guillaumecatel/guillaumecatel/badges/coverage-badges/svelte-unit.svg)

The Bun figure covers only files loaded by its unit tests.

Svelte 5 component library of the design system.

Components wrap [Ark UI](https://ark-ui.com/docs/overview/introduction) headless
primitives: Ark UI owns behavior, state and accessibility, this package adds a
consistent API and the looks of [`@guillaumecatel/recipes`](../recipes). Every style
comes from [`@guillaumecatel/design-tokens`](../design-tokens): changing a token
restyles the components, in every theme.

## Package status

This package is **internal**: it is private, not published, and has no build
step. Workspaces consume its TypeScript and Svelte sources directly (`exports`
point to `src/`), and their own bundler (Vite, SvelteKit) compiles them.

Add it to another workspace package with:

```json
{
  "dependencies": {
    "@guillaumecatel/svelte": "workspace:*"
  }
}
```

`svelte` (`^5.59.2`) is a peer dependency. The application must load the
design tokens' Tailwind theme and scan the recipes, where the classes are (add
`@guillaumecatel/recipes` to its dependencies too):

```css
@import "@guillaumecatel/design-tokens/tailwind.css";
@source "../node_modules/@guillaumecatel/recipes/src";
```

## Scripts

- `bun run typecheck` — run `svelte-check`.
- `bun run test` — unit tests of the scripts and export map check.
- `bun run test:unit` — unit tests (`scripts/lib`) only.
- `bun run sync:exports` — regenerate the `exports` map from `src/`.

Publishing it would mean adding a `svelte-package` build and pointing the
`exports` to `dist/`: the components rely on nothing else from the monorepo
than the recipes and the design tokens.

## Icons

The components ship no icons and accept any SVG: `Icon.Root` sizes its child
`<svg>` with the `size.icon.*` tokens, and buttons, badges and indicators size
nested SVGs themselves. The stories and examples use
[Lucide](https://lucide.dev/guide/packages/lucide-svelte) (`@lucide/svelte`),
imported per icon:

```svelte
<script lang="ts">
  import * as Icon from '@guillaumecatel/svelte/components/icon'
  import BellIcon from '@lucide/svelte/icons/bell'
</script>

<Icon.Root size="sm"><BellIcon /></Icon.Root>
```

## Usage

Each module is exposed as a subpath export and follows the Ark UI compound
component anatomy. Modules live in the folder of their group in `src`, and
their import path follows it: `src/components/button` is
`@guillaumecatel/svelte/components/button`, `src/layout/box`
`@guillaumecatel/svelte/layout/box`, `src/utilities/portal`
`@guillaumecatel/svelte/utilities/portal`. Its look has the same path in
[`@guillaumecatel/recipes`](../recipes).

```svelte
<script lang="ts">
  import * as Collapsible from '@guillaumecatel/svelte/components/collapsible'

  let open = $state(false)
</script>

<Collapsible.Root bind:open>
  <Collapsible.Trigger>Toggle</Collapsible.Trigger>
  <Collapsible.Content>Content</Collapsible.Content>
</Collapsible.Root>
```

Available modules:

- **Layout** (`layout/`) — `shell`, `box`, `stack`, `inline`, `grid`,
  `container`, `show`
- **Components** (`components/`), by family:
  - **Navigation** — `nav`, `breadcrumb`, `segment-nav`, `skip-link`,
    `app-bar`
  - **Content** — `link`, `image`, `item`, `media-card`, `page-header`,
    `section`, `comment`, `chat`,
    `table`, `list`, `data-list`, `feature-list`, `task-list`, `stat`,
    `alert`, `empty-state`
  - **Building blocks** — `button`, `input`, `textarea`, `badge`, `card`, `text`,
    `heading`, `icon`, `spinner`, `skeleton`, `separator`
  - **Disclosure** — `accordion`, `collapsible`, `tabs`, `steps`, `step-bar`,
    `toc`
  - **Overlays** — `dialog`, `drawer`, `floating-panel`, `hover-card`, `menu`,
    `navigation-menu`, `popover`, `toast`, `tooltip`, `tour`
  - **Forms** — `checkbox`, `combobox`, `date-picker`, `editable`, `field`,
    `fieldset`, `file-upload`, `listbox`, `number-input`, `password-input`,
    `pin-input`, `radio-group`, `rating-group`, `segment-group`, `select`,
    `slider`, `switch`, `tags-input`, `toggle`, `toggle-group`
  - **Assembled fields** — `text-field`, `textarea-field`, `select-field`,
    `number-field`, `code-field`, `checkbox-field`, `checkbox-group-field`,
    `segment-field`, `slider-field`, `switch-field`
  - **Display** — `avatar`, `carousel`, `image-cropper`, `marquee`,
    `media-player`, `pagination`, `progress`, `qr-code`, `splitter`, `swap`, `timer`,
    `tree-view`
- **Utilities** (`utilities/`) — `portal`, `locale` (`Locale.Provider`:
  locale and text direction of the components), `icons`
  (`Icons.Provider`: the icons the library draws itself), `visually-hidden`,
  `headroom` (a header that scrolls away with the page and comes back, stuck
  to the top, as it scrolls up)

Every module also exports:

- the props type of each part (`RootProps`, `TriggerProps`…);
- the Ark UI hook expected by its `RootProvider` (`useDialog`, `useSelect`…);
- the Ark UI helpers it cannot be used without: `createListCollection`
  (`select`, `combobox`, `listbox`), `useListCollection` (`combobox`),
  `createTreeCollection` (`tree-view`), `createToaster` (`toast`),
  `parseDate` (`date-picker`).

Stories and live documentation live in the `storybook` app
(`apps/storybook`).

## Variants

Roots take the variant props of their styles, shared with every part:

| Prop      | Values                                                                              | Components                                                                                                                                                                                                                                                                                                                                                               |
| --------- | ----------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `size`    | `sm`, `md`, `lg`                                                                    | buttons, every field (`input`, `select`, `combobox`, `number-input`, `password-input`, `pin-input`, `tags-input`, `date-picker`, `editable`, `field`), `checkbox`, `radio-group`, `switch`, `slider`, `rating-group`, `segment-group`, `toggle`, `toggle-group`, `tabs`, `pagination`, `progress`, `dialog`, `card`, `spinner`, `avatar` (`xs`…`xl`), `icon` (`xs`…`xl`) |
| `tone`    | `action`, `neutral`, `danger` for `button`; `accent` and the status tones elsewhere | `button`, `badge`, `progress`, `spinner`, `text`                                                                                                                                                                                                                                                                                                                         |
| `variant` | `solid`, `outline`, `subtle`, `ghost`                                               | `button`, `badge`, `card`                                                                                                                                                                                                                                                                                                                                                |

Sizes follow the density (`data-density`), tones follow the theme, the mode and the contrast.

```svelte
<Select.Root
  size="sm"
  {collection}
  >…</Select.Root
>
<Button.Root
  variant="outline"
  tone="danger"
  >Delete</Button.Root
>
```

Building blocks also take:

| Prop       | Component               | Effect                                                                 |
| ---------- | ----------------------- | ---------------------------------------------------------------------- |
| `truncate` | `text`                  | One line, cut with an ellipsis                                         |
| `numeric`  | `text`                  | Digits of equal width (`tabular-nums`), for times, counts and prices   |
| `mirror`   | `icon`                  | Mirrored in right-to-left text, for directional icons                  |
| `href`     | `button`                | Renders a link (`<a>`) that looks like a button; `disabled` removes it |
| `level`    | `heading`, `Card.Title` | Heading level, independent from the size                               |

## Layout

Pages are composed without markup nor classes from the layout components:

| Component   | Role                                                                   | Responsive props                       |
| ----------- | ---------------------------------------------------------------------- | -------------------------------------- |
| `box`       | Generic block: element, surface, border, padding, `container`, `grow`  | `padding`, `paddingX`, `paddingY`      |
| `stack`     | Column (or row) of items with a gap                                    | `direction`, `gap`, `align`, `justify` |
| `inline`    | Row of items that wraps to new lines (a `stack` with other defaults)   | same as `stack`                        |
| `grid`      | Equal columns: as many as fit (`minItemWidth`) or a fixed count        | `columns`, `gap`                       |
| `container` | Page width and gutters                                                 | —                                      |
| `show`      | Shows its content `above` or `below` a breakpoint, in CSS only         | —                                      |
| `shell`     | App frame: `Header`, `Body` (`Sidebar`, `Main` or `Content`), `Footer` | `side`, `hideBelow`, `resizable`       |

Responsive design, from the most to the least preferred:

1. **No breakpoint** — intrinsic layouts adapt by themselves: `Grid` with
   `minItemWidth`, `Inline` wrapping, fluid `display-*` typography.
2. **Container queries** — a component adapts to the room it is given, not to
   the screen: `Box container` on the parent, `@xs:`…`@xl:` variants
   (`container-query.*` tokens) inside the component's styles.
3. **Breakpoints** — what depends on the device: page structure, gutters,
   `Show`. Breakpoint props take one value per breakpoint, mobile first:

```svelte
<Stack.Root
  direction={{ base: 'column', md: 'row' }}
  gap={{ base: 'sm', lg: 'xl' }}
  >…</Stack.Root
>
```

Everything is CSS: no `matchMedia`, so server-rendered pages (Astro) never
flash.

In an installed app covering the screen (`viewport-fit=cover`), the
`shell` clears the safe areas (`env(safe-area-inset-*)`): the root the
status bar and the sides, the footer the home indicator. A header runs its
background under the status bar.

`shell` `Footer` takes `expanded`: it fills the frame, over the header and
the body (a player opened in full); give those `inert` meanwhile.

`shell` `Sidebar` takes `resizable`: a handle resizes it with the pointer
or the keyboard (arrows, Home collapses, End widens, Enter toggles). Below
`minSize` it narrows to icons (`collapsedSize`): there `Label` hides its text
visually (still read by assistive technologies) and `Expanded` hides its
content, through a container query on the sidebar. Bind `size` (rem) to keep
the width; the sidebar is interactive, so an Astro page hydrates it in an
island.

A `Sidebar` sits at the start of the body, or at its end with `side="end"`
(details, an outline), and hides below `lg` (`hideBelow` sets another
breakpoint, `false` keeps it). For a panel under the main area (a terminal,
logs), put `Main` and a `Panel` in a `Content` column: a `resizable` `Panel`
resizes from its top edge. With `collapsedSize={0}`, a sidebar or a panel
collapses to nothing and its content leaves the tab order. The
`shell.sidebar-width`, `shell.sidebar-end-width` and `shell.panel-height`
tokens set the default sizes; the size variables (`--shell-sidebar-size`,
`--shell-sidebar-end-size`, `--shell-panel-size`) can be set early, on
`<html>`, to restore stored sizes without a flash.

Tailwind only generates the classes written out in full in the sources, so a
responsive prop has one of two shapes (`lib/responsive.ts` of the recipes):

- **One CSS property** (`gap`, padding, alignment, columns): one fixed class
  per breakpoint reads a CSS variable (`md:gap-(--layout-gap-md)`, listed in
  `src/shared/layout.ts` of the recipes) that the component sets inline
  (`--layout-gap-md: var(--ds-space-lg)`): `responsiveVariable()`.
- **A bundle of properties** (`Heading` `size`, a typography style): the
  recipe lists the class of every value at every breakpoint (a `ResponsiveClasses` map): `responsive()`.

## Navigation

`nav` links the pages of an app: `Root` (a `<nav>` named by `label`), `List`,
`Item` and `Link` (an icon and a label; `current` sets
`aria-current="page"`). `layout="vertical"` is a sidebar list,
`layout="tabs"` a bottom tab bar (equal columns, icon above label); give the
same `layout` to the list and its links. With `shell`, a sidebar holds the
vertical list and, below `lg`, the footer holds the tabs in a `Show`.

- **`app-bar`** — the top of a screen: `Root`, `Back` (`href`, and a `label`
  that says where it leads), `Title` (`as`) and `Actions`. It draws no
  surface: put it in `Shell.Header` or on the page.
- **`segment-nav`** — `Root` (`label`, `links`, `current`): two or three places
  as one control. They are links; `segment-field` chooses a value.
- **`skip-link`** — `Root` (`href="#main"`): the first link of a page, shown
  with the focus only. Give the content `tabindex="-1"`.

## Content

| Component      | Parts                                                                                                                                    |
| -------------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| `link`         | `Root` (`current`, `overlay`: the whole card or row is clickable)                                                                        |
| `image`        | `Root` (`ratio`, thumbnail `size`, `shape`, `bordered`; `alt` required)                                                                  |
| `item`         | `Root`, `Media`, `MediaOverlay` (`visible`, `shape`), `Content`, `Title`, `Description`, `Actions`                                       |
| `media-card`   | `Root`, `Media`, `Action`, `Content`, `Title`, `Description`                                                                             |
| `page-header`  | `Root`, `Media`, `Content`, `Eyebrow`, `Title`, `Meta`, `Actions`                                                                        |
| `section`      | `Root`, `Header`, `Title` (`as`, `size`), `Description`, `Actions`, `Content` (`bleed`, `fade`)                                          |
| `alert`        | `Root` (`tone`; `role="alert"` or `"status"` when it appears after an action), `Indicator`, `Content`, `Title`, `Description`, `Actions` |
| `breadcrumb`   | `Root` (`aria-label` required), `List`, `Item`, `Link`, `Page`, `Separator`                                                              |
| `list`         | `Root` (`as`, `variant`: `lines` or `tiles`), `Item`                                                                                     |
| `data-list`    | `Root` (`layout`: `rows` or `columns`), `Item` (`label`; the value is its content)                                                       |
| `feature-list` | `Root` (`items`, `indicator`)                                                                                                            |
| `task-list`    | `Root`, `Item` (`label`, `description`, `done`, `doneLabel`, `icon`, `doneIcon`, `level`; the action is its content)                     |
| `stat`         | `Root`, `Label` (`as`), `Value` (`size`), `Unit`, `Change` (`tone`)                                                                      |
| `step-bar`     | `Root` (`label`, `count`, `value`)                                                                                                       |
| `empty-state`  | `Root`, `Media`, `Title` (`as`), `Description`, `Actions`                                                                                |
| `table`        | `Root`, `Caption`, `Header`, `Body`, `Row`, `HeaderCell`, `Cell` (`hideBelow`)                                                           |

`Section.Content bleed` fills the gutters of its `Container`
(`--container-gutter`) while its content stays aligned with the title: a
scroller inside spans them with `--bleed-inset`, as the `cards` carousel does,
so a row runs to the edges. `fade` masks its edges out, whatever the
background (over the gutters when it bleeds, `section.fade-size` otherwise).

`skeleton` stands for content that is loading: `Root` (a status announcing
its `label`), `Block` (`ratio`, `size`, `shape`, as `image`; `size`
`control-sm`…`control-lg` stands for an icon button) and `Text`
(`lines` of a text `variant`, the last one `width` wide). Blocks and lines
are hidden from assistive technologies and pulse, still with reduced motion.
Like the content components, its parts need no context: in Astro, a server
island's fallback composes them with the layout components.

Their parts need no context: each resolves its own slot of the recipe, so
they also compose in an `.astro` file, where each component renders on its
own. Clickable cards and rows use one overlay `Link` (in the title) instead of
nesting links; actions sit above it (`z-(--ds-z-raised)`).

## Conversations

Two compound components to read and write messages. Like the others, they
import no component: avatars, buttons and fields go into their parts.

- **`comment`** — `Thread` (a list), `Root` (an item holding an `article`
  named by its `Author`; `highlighted`, `as="div"` on its own), `Avatar`,
  `Content`, `Header`, `Author`, `Time`, `Body`, `Actions`, `Replies` (a
  nested list, tied by a line, in the `Content` of its comment), `Composer`
  (Ctrl or ⌘ + Enter sends it) and `ComposerActions`.
- **`chat`** — `Root`, `Header`, `Log` (a `log` live region that scrolls
  from the keyboard and follows new messages at its end: `follow`,
  `bind:atEnd`, `scrollToEnd()`), `Separator`, `Group` (`side`: `incoming`
  or `outgoing`), `Avatar`, `Content`, `Sender`, `Message`, `Meta`, `Time`,
  `Typing` (a status, still with reduced motion) and `Composer` (Enter sends,
  Shift + Enter breaks the line; `sendOnEnter={false}` for Ctrl or ⌘ + Enter).

## Assembled fields

A form repeats the same parts: a label, a control, a message. The `*-field`
modules assemble them in one component, from the parts of the others:

```svelte
<TextField.Root
  label="Email"
  type="email"
  helper="We will never share it."
  error={errors.email}
  bind:value={email}
/>
```

| Component              | Assembles               | Value                                   |
| ---------------------- | ----------------------- | --------------------------------------- |
| `text-field`           | `field`                 | text; takes the attributes of `<input>` |
| `textarea-field`       | `field`                 | text; those of `<textarea>`             |
| `select-field`         | `field`, `select`       | text, empty when nothing is chosen      |
| `number-field`         | `field`, `number-input` | number, `undefined` when empty          |
| `code-field`           | `field`, `pin-input`    | text, one string for all the digits     |
| `checkbox-field`       | `checkbox`              | `checked`                               |
| `checkbox-group-field` | `fieldset`, `checkbox`  | list of the values checked              |
| `segment-field`        | `segment-group`         | text; the label is read, not shown      |
| `slider-field`         | `slider`                | number, written by `format`             |
| `switch-field`         | `switch`                | `checked`; `labelHidden` for a row      |

The first five and `checkbox-group-field` take a `helper` and an `error`: the
error takes the place of the helper and makes the field invalid. For anything
else (an addon, a group of options, a range), compose the parts.

They draw a few icons (the chevron of a select, the mark of a checkbox, the
buttons of a number), which the application gives once. `AppBar.Back` takes its
arrow there too (`back`), `FeatureList` and `TaskList` their mark (`check`):

```svelte
<Icons.Provider>
  {#snippet back()}
    <ArrowLeftIcon />
  {/snippet}
  {#snippet expand()}
    <ChevronDownIcon />
  {/snippet}
  {#snippet check()}
    <CheckIcon />
  {/snippet}
  {#snippet increment()}
    <PlusIcon />
  {/snippet}
  {#snippet decrement()}
    <MinusIcon />
  {/snippet}

  <App />
</Icons.Provider>
```

Each component also takes its own icon as a snippet. In Astro, each island needs its
provider.

## Input with addons

`input` is a native `<input>` (`Input.Root`). For an icon or a button in the
field, `Input.Group` (`size`) draws the box around a bare `Input.Control` and
its `Input.Addon`s, in their order; a click in the box focuses the input.
`variant` (on `Input.Root` or `Input.Group`) is `outline` (a bordered form
field) or `subtle`: a tinted box without a visible border (the
`input.subtle.*` tokens), for a quiet field such as a header's search; it
keeps an edge in high contrast. The parts need no context, so they compose in
Astro pages too:

```svelte
<Input.Group>
  <Input.Addon><SearchIcon /></Input.Addon>
  <Input.Control
    type="search"
    aria-label="Search"
  />
</Input.Group>
```

## Headroom

`headroom` (`Headroom.Root`, `as` a `div`, `header` or `nav`) scrolls with
the page, then comes back as soon as the page scrolls up and stays stuck to
the top: it is sticky, with an offset (`top`) that follows the scroll, as much
as the page moves, from minus its height to 0. It stays in view while the
keyboard focus is inside or one of its popups is open (a trigger with
`aria-expanded="true"`), and comes back when the keyboard reaches it.
`visible` is bindable; `data-state` (`visible`, `hidden`) and `data-scrolled`
style it; `disabled` keeps it stuck to the top. It follows the scroll of its
nearest ancestor that scrolls (`Shell.Main`), or of the page. Give its content a background
(`Box surface="canvas"`). It listens to the scroll: in Astro, it belongs to an
island. A popup inside it renders in place, without a portal, if the header
persists across pages (`transition:persist`): a portal's content leaves with
the old page.

## Media player

`media-player` plays audio or video. The `Root` is a `section` named by its
`Title` (or an `aria-label`); its parts read its state:

- media: `Viewport` (a click plays or pauses, a double click goes full screen)
  holding the `Video` (its children: sources and `<track kind="captions">`)
  and the `Captions` the player draws as plain text using the browser's WebVTT
  parser; or `Audio`, which shows nothing;
- `Header`: `Artwork` (decorative by default), `Info` > `Title`,
  `Description`;
- `Controls`: `PlayTrigger`, `SeekTrigger` (`offset` in seconds, negative to
  go back), `MuteTrigger` and `CaptionsTrigger` (`aria-pressed`),
  `RateTrigger` (`rates`), `PipTrigger`, `FullscreenTrigger`, the `Seek` and
  `Volume` sliders (ARIA sliders, mirrored right to left), `Time` (`current`,
  `duration`, `remaining`) and `Spacer`.

Triggers take their icon as a snippet given their state
(`{#snippet children({ paused })}`): the player imports no icon. Those the
media cannot use do not render (captions without a track, full screen or
picture in picture for audio). `variant`: `contained` (a card), `overlay`
(controls over the video, hidden while it plays and the pointer rests, never
under a keyboard focus), `minimal` (one row, no surface); `size`: `sm`, `md`,
`lg`. The root is a container: the volume bar, the skip buttons, the
speed and picture in picture give way below `sm`.

`paused`, `currentTime`, `volume`, `muted`, `playbackRate` and `captions` are
bindable. `translations` labels the controls (English by default; `seekBackward`,
`seekForward` and `timeText` are functions). With `shortcuts` (on), the
keyboard drives it while the focus is in it: Space or K, ←/→ (`seekStep`),
J/L, ↑/↓, M, C, F, Home, End and 0–9. Its tokens are `media-player.*`, over
the theme's `color.media.*` (the colors around a video, whatever the theme).

## Styling rules

- Styles only use design tokens: semantic utilities (`bg-surface-raised`,
  `text-fg-muted`, `p-md`, `text-label-md`) and component tokens through CSS
  variables (`h-(--ds-input-height-md)`, `rounded-(--ds-popover-radius)`).
- Corners use a role (`rounded-control`, `rounded-surface`, `rounded-element`,
  `rounded-element-sm`, `rounded-full`) or a component token, never the radius
  scale (`rounded-md`).
- Classes live in the recipes (`packages/recipes`), never in a component. Shared
  looks come from `@guillaumecatel/recipes/shared`: `button`, `trigger`,
  `iconTrigger`, `input`, `textarea`, `popoverSurface`, `listContent`, `listItem`,
  `backdrop`, `label`, `helperText`, `errorText`…
- States use the Ark UI data attributes (`data-[state=checked]:`,
  `data-highlighted:`, `data-disabled:`, `data-invalid:`).
- Focus uses `focus-visible:focus-ring` (or `data-focus-visible:focus-ring`
  when Ark UI forwards focus to a hidden input).
- Small controls use `target-min` so their hit area reaches 24px.

`bun run check:styles` in `packages/recipes` enforces them: its README lists what
it checks.

## Accessibility checklist

Every story runs its play function and axe in the light and dark modes, each in
standard, high and low contrast. Before adding or changing a component, check:

- **Keyboard** — every interaction works with the keyboard; a play function
  covers the main path.
- **Name** — every interactive part has an accessible name.
- **Focus** — the focused part shows the focus ring.
- **Contrast** — text uses `text-fg*`, `text-<tone>-fg` or
  `text-<tone>-on-solid`; a new color pair is added to
  `packages/design-tokens/contrast.config.ts`.
- **States** — hover, checked and invalid use the state tokens. A disabled
  control fades as a whole and its label stays readable (`text-fg-muted`); a
  disabled option of a list takes `text-fg-disabled`.
- **Target size** — small controls use `target-min`.
- **Motion** — animations use the duration tokens (0 for reduced motion).

## Adding a component

Wrap a new Ark UI component with the `svelte-component` generator:

```sh
bun run gen  # then pick "svelte-component" and the Ark UI component
```

It lists the Ark UI components not wrapped yet, reads their anatomy from the
installed Ark UI sources, and writes the module (one wrapper per part,
`context.ts`, `index.ts`) and its recipe with a `size` variant following the
conventions below, with a Storybook story skeleton (size control, accessibility
checklist, play function) in `apps/storybook`. Then compose the anatomy in the
story, add variants and play functions, and review the generated parts: a part
rendered outside of its root must be added to `STANDALONE_PARTS`, and a helper
the module needs to `EXTRA_EXPORTS`, in `turbo/generators/svelte-component.ts`.

## Wrapper conventions

Every part follows the same contract, so new components should too:

- **Props** — extend the Ark UI props of the part (`interface Props extends
  Collapsible.TriggerProps {}`).
- **`ref`** — declared as `$bindable(null)` and forwarded with `bind:ref`.
- **`data-component`** — the element of every part is named after it, as
  written in the code (`data-component="MediaCard.Title"`), first among its
  attributes: a component that wraps another (`Inline` over `Stack`) passes its own
  name in its props, which wins. Ark UI's `data-scope` and `data-part` stay as they are. A test
  (`scripts/lib/parts.test.ts`) checks every part that renders an element.
- **Bindable state** — roots forward every Ark UI `$bindable` prop (`open`,
  `checked`, `value`, `page`…) with `bind:`.
- **Styles** — the recipe of the module (`packages/recipes`) declares one slot
  per part and the variants. The root (and the `RootProvider`) takes the variant props,
  resolves the slots with `$derived` and shares them through the styles context
  in `context.ts` (a getter, so parts follow prop changes); parts read them with
  `use<Component>Variants()` and merge the user `class` with `cx()`.
- **Roots without element** — some Ark UI roots render no element (`Dialog`,
  `Popover`, `Menu`, `Tooltip`…): they still provide the styles context, but
  take neither `class` nor `ref`.
- **Parts outside the root** — parts rendered outside of their root
  (`Checkbox.Group`, `Drawer.Indent`, `Toast.Toaster`…) cannot read the styles
  context: they resolve their own slots from the recipe.
- **Parts without root** — an Astro page renders each component on its own,
  so a part written in an `.astro` file never sees its root's context. Parts
  whose styles do not depend on the root's variants fall back to the default
  styles (`hasContext`): `Card.Header`, `Card.Title`… work in Astro. Parts
  that need their root's state (every Ark UI component) belong to a Svelte
  island.
- **Children** — parts that render a void element or their own content
  (`HiddenInput`, `MonthSelect`…) take no children. Parts whose children take
  parameters, or that render default content without children (`ValueText`,
  `Tour.Title`, `FileUpload.ItemName`…), only forward `children` when the
  caller provides them.
- **Render-only parts** — `Context`, `ItemContext` and `Portal` render no
  element: they forward their props as is, without `class` nor `ref`.
- **Anatomy** — each module exposes the full Ark UI anatomy of the component,
  including `Context` and `RootProvider`.

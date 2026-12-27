# @guillaumecatel/design-tokens

![Tested build helpers line coverage](https://raw.githubusercontent.com/guillaumecatel/guillaumecatel/badges/coverage-badges/design-tokens.svg)

Line coverage of build helpers loaded by Bun unit tests, not of the tokens.

Design tokens of this repository: the single source of truth for
every color, size, typography style, radius, shadow and duration of the
components.

Tokens are written as [DTCG](https://www.designtokens.org/) JSON in `src/` and
built by [Terrazzo](https://terrazzo.app/docs/) into CSS variables, a Tailwind v4
theme and a typed JavaScript resolver.

## Package status

This package is private: it is only consumed inside this monorepo
(by `@guillaumecatel/svelte` and the Storybook app). It is still built, so
the generated outputs are tested like a published package. `tailwindcss` is a
peer dependency: `tokens.tailwind.css` imports it.

```json
{
  "dependencies": {
    "@guillaumecatel/design-tokens": "workspace:*"
  }
}
```

## Usage

### Tailwind (recommended)

```css
@import "@guillaumecatel/design-tokens/tailwind.css";
```

It imports Tailwind, the token variables, and a theme made of the tokens only:
Tailwind's default palette, spacing scale, radii and shadows are removed, so
`bg-red-500` or `p-4` do not compile.

| Utility                             | Tokens                                                                                          |
| ----------------------------------- | ----------------------------------------------------------------------------------------------- |
| `bg-*`, `text-*`, `border-*`…       | `color.*` — `bg-surface`, `text-fg-muted`, `bg-accent-solid`, `border-control-border`           |
| `p-*`, `gap-*`, `m-*`               | `space.*` — `p-md`, `gap-sm` · `inset.*` — `p-inset-md`                                         |
| `size-*`, `w-*`, `h-*`              | `size.*` — `size-icon-md`, `min-h-target-min`                                                   |
| `max-w-layout-*`                    | `layout-width.*`                                                                                |
| `rounded-*`                         | `rounded-control`, `-surface`, `-element`, `-element-sm` (see [Corners](#corners)) · `radius.*` |
| `shadow-*`                          | `shadow.*` (from the mode)                                                                      |
| `text-*` (styles)                   | `typography.*` — `text-body-md`, `text-heading-lg`, `text-label-sm`                             |
| `font-*`                            | `font-family.*`, `font-weight.*`                                                                |
| `leading-*`, `tracking-*`, `ease-*` | `line-height.*`, `letter-spacing.*`, `easing.*`                                                 |
| `sm:`, `md:`…                       | `breakpoint.*`                                                                                  |
| `@xs:`, `@md:`… (container queries) | `container-query.*`, under an `@container` parent                                               |

A `text-<style>` utility applies the whole style, font family included
(Tailwind's `--text-*` theme has no font family: the Tailwind theme plugin adds
it in a `@utility` of the same name). Do not pair it with a `font-<family>`
utility: the style sets the family.

Every other token is available as a CSS variable, through Tailwind's
`(--var)` syntax: `h-(--ds-button-height-md)`, `z-(--ds-z-modal)`,
`duration-(--ds-duration-fast)`.

The template also defines:

- `focus-ring` / `focus-ring-inset` — the focus indicator (an outline, kept in
  forced colors mode);
- `target-min` — extends the hit area to 24px (WCAG 2.2, 2.5.8);
- `transition-control`, `transition-layout` and `animate-*` utilities driven by
  the duration and easing tokens;
- the `dark`, `high-contrast`, `low-contrast` and `compact` variants.

### CSS only

```css
@import "@guillaumecatel/design-tokens/css";
```

### JavaScript

```ts
import { resolver } from '@guillaumecatel/design-tokens'
import {
  modifiers,
  resolverInput,
} from '@guillaumecatel/design-tokens/modifiers'

const tokens = resolver.apply(
  resolverInput({ theme: 'cherry-blossom', mode: 'dark', contrast: 'high' }),
)
tokens['color.accent.solid'].$value // { colorSpace: 'oklch', components: [...] }

modifiers // [{ name: 'mode', attribute: 'data-mode', contexts: ['light', 'dark'], default: 'light' }, …]
```

### Figma

`@guillaumecatel/design-tokens/figma` exports the tokens as Figma variables, text
styles and effect styles, read by the Figma plugin (`apps/figma-plugin`):

| Figma                | Tokens                                                                                                                                             |
| -------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| Variable collections | One per set and modifier: `Primitives`, `Theme`, `Scheme`, `Density`, `Motion`, `Semantic`, `Components`                                           |
| Modes                | The contexts of a modifier: `Scheme` has `light`, `light-high`, `light-low`, `dark`…                                                               |
| Variables            | Colors (sRGB), dimensions (px, `1rem = 16px`), numbers, durations (ms), font families and weights. An alias keeps the token it references directly |
| Text styles          | `typography.*`, bound to their font family, size and weight variables (the line height and the letter spacing stay percentages)                    |
| Effect styles        | `shadow.*`, with one color variable per layer in the `Scheme` collection, read from the theme                                                      |

Easings (`cubicBezier`) and lengths in `em` (`letter-spacing.*`) have no Figma
variable. A fluid font size uses its
largest size.

## Theming

A theme is an identity. It has a light and a dark mode, and each mode has three
contrasts; density and motion combine with all of them. Each choice has its data
attribute:

| Choice     | Contexts                       | Attribute       | Without the attribute            |
| ---------- | ------------------------------ | --------------- | -------------------------------- |
| `theme`    | One per folder of `src/themes` | `data-theme`    | The default of the resolver      |
| `mode`     | `light`, `dark`                | `data-mode`     | follows `prefers-color-scheme`   |
| `contrast` | `standard`, `high`, `low`      | `data-contrast` | follows `prefers-contrast`       |
| `density`  | `comfortable`, `compact`       | `data-density`  | `comfortable`                    |
| `motion`   | `no-preference`, `reduced`     | `data-motion`   | follows `prefers-reduced-motion` |

```html
<html data-theme="cherry-blossom" data-mode="dark" data-contrast="high">
```

Each system preference is followed on its own: a page with `data-mode="dark"`
still gets the high contrast of a system asking for it.

| Contrast   | Promise                                                                                             |
| ---------- | --------------------------------------------------------------------------------------------------- |
| `standard` | WCAG 2.2 AA: 4.5:1 for text, 3:1 for UI                                                             |
| `high`     | 7:1 for text (AAA), borders in full ink, a wider focus ring                                         |
| `low`      | Softer for the eyes: off-white or charcoal backgrounds, no pure black or white text. Still meets AA |

Any element with `data-mode` is a mode root: modes can be nested. Put the other
attributes on a mode root or one of its ancestors (`data-contrast` alone does
nothing on an element inside the page).

Mode and contrast both decide every color, and a token has a single owner. So the
resolver holds them in one modifier, `scheme`: `light`, `light-high`,
`light-low`, `dark`, `dark-high`, `dark-low`. The CSS and `resolverInput` keep them
apart.

### Adding a theme

<!-- template:if repository -->
The theme editor of Storybook (`Theme editor`) makes one without
editing a token: start from a theme, change its colors, typefaces, corners,
rhythm and pace, check the contrasts, then export the files for the steps
below. Its engine is `lib/theme` (`@guillaumecatel/design-tokens/theme`), on the
sources of the themes (`@guillaumecatel/design-tokens/sources`).

By hand:
<!-- template:end -->

1. Copy `src/themes/cherry-blossom/` to `src/themes/<name>/`. `identity.tokens.json` holds the
   neutral and accent ramps, the radii, the fonts, the tracking, the width of the lines, the focus indicator and the shadow of the cards;
   `rhythm.tokens.json` the spacing and the size of the controls; `motion.tokens.json` the pace
   and the easings; `light/` and `dark/` hold, one file per contrast, the grounds (`palette.ground`:
   page, frame, surfaces, borders, main text), the action and accent inks and the color of the shadows.
2. Add its context to the `theme` modifier of `tokens.resolver.json`.
3. Run `bun run build`: it checks that no token is missing, and the contrast of
   the theme in its six schemes.

The status colors and the other roles (secondary text, hover, controls), read from
the neutral ramp, are shared by every theme, in `src/schemes/<mode>/<contrast>.tokens.json`.

## Action and accent

The interface is mostly monochrome: about 80% ink on neutral surfaces.

- `color.action.*` is what people click or where they are: buttons, navigation,
  current page, selected rows. The scheme reads it from `palette.action.<scheme>.*`,
  which every theme defines: a neutral ink, or a color.
- `color.accent.*` is the touch of color: checked, in progress, picked date,
  unread, focus, logo. It never fills a button. Each theme maps it per scheme in
  `palette.accent`; `accent.edge` (an outline) and `accent.track` keep a light one
  readable on white.

## Frame, page and surfaces

Each theme sets where its color goes, in `palette.ground`.

<!-- template:if themes:all -->
`cherry-blossom` tints the frame (`color.bg.frame`, the sidebars, and `color.bg.bar`, the bottom bar),
the titles (`color.fg.heading`) and the lone icons (`color.fg.icon`); its page
stays near white, its cards white with a shadow (`surface.shadow`) and its text
near black. In `bauhaus`, these roles are those of the page, the surfaces and the
text, and the cards have no shadow. `mondrian` holds its layout with black lines
(`palette.ground.<scheme>.border`) on an off-white page.
<!-- template:end -->

### Titles and labels

Each theme sets the scale of its titles in `identity.tokens.json`, next to its
fonts and its tracking:

| Token             | Sets                                                                                      |
| ----------------- | ----------------------------------------------------------------------------------------- |
| `title.size.*`    | Size of `display-xl` to `heading-xs`; the display ones are [fluid](#fluid-typography)     |
| `title.weight`    | Weight of every title. Use one the font has                                               |
| `label.transform` | Case of `label-*` and `overline`: `uppercase` or `none`. Tracking: `letter-spacing.wider` |

The text of the interface (`body`, `action`, `label`, `caption`) keeps the same
sizes in every theme: the heights of the controls are set on them.

### Corners

Corners follow the role of an element, not its size. Each theme gives a value to
each role in `identity.tokens.json`:

| Role    | Token                                 | For                                                             |
| ------- | ------------------------------------- | --------------------------------------------------------------- |
| Control | `control.radius`                      | Buttons, one-line fields, toggles, navigation links             |
| Surface | `surface.radius`                      | Cards, dialogs, menus, toasts                                   |
| Element | `element.radius`, `element.radius-sm` | Rows, covers, bubbles, multi-line fields · checkboxes, tooltips |
| Round   | `radius.full`                         | Avatars, badges, dots, switches                                 |

To square the buttons and fields of a theme, set its `control.radius` to
`{radius.none}`: the avatars and switches stay round. The radius of a component
token aliases one of these roles (`bun run check:tokens` enforces it), and the
components never use a step of the `radius.*` scale.

### Lines

Each theme sets the width of its lines: `control.border-width` for the buttons and
fields, `surface.border-width` for the cards, dividers, tables and frame. The
`border`, `border-t` and `divide-y` utilities read the second one. Both are 1px in
the themes of the template.

### Rhythm

Each theme sets its spacing and the size of its controls in `rhythm.tokens.json`:

| Token                                   | Sets                                                           |
| --------------------------------------- | -------------------------------------------------------------- |
| `space.*`                               | Spacing scale. The three themes only differ from `lg` to `4xl` |
| `rhythm.<density>.height`, `.padding-x` | Height and padding of the controls, in each density            |
| `rhythm.<density>.inset`                | Padding of the surfaces, in each density                       |

The density picks one of the two rhythms: `control.height.md` is
`rhythm.compact.height.md` in a compact page. Components use `control.*` and
`inset.*`, never `rhythm.*`. Keep every height at 1.5rem or more (24px, the
minimum target of WCAG 2.5.8).

### Motion

Each theme sets its pace (`motion.instant` to `motion.long`) and its curves
(`easing.*`) in `motion.tokens.json`. Components use `duration.*`, which reads the
pace of the theme, or is 0 with reduced motion: a theme can never bring back
the animations someone turned off. `duration.long` is for what plays once on a page
(a count, a large entrance), never for a component.

### Depth

| Token                             | Sets                                                       |
| --------------------------------- | ---------------------------------------------------------- |
| `palette.shadow.<scheme>.*`       | Tint and strength of `shadow.*`; transparent for no shadow |
| `focus.width`, `focus.width-high` | Width of the focus indicator, then in high contrast        |
| `focus-ring.offset`               | Gap between an element and its focus indicator             |

The geometry of the shadows is the same in every theme: the Figma export binds
their colors only.

<!-- template:if themes:all -->
|                   | `bauhaus`      | `cherry-blossom`       | `mondrian`       |
| ----------------- | -------------- | ---------------------- | ---------------- |
| Spacing           | Regular        | Airy                   | Tight            |
| Medium control    | 2.5rem         | 2.75rem                | 2.25rem          |
| `duration.normal` | 160ms          | 300ms, a slight bounce | 80ms             |
| Shadows           | Light, neutral | Tinted, stronger       | None             |
| Focus indicator   | 2px            | 3px                    | 3px, further out |
<!-- template:end -->

## Source structure

```text
src/
├── foundation/          # Primitives: palette, spacing, sizes, type scale, z-index
├── semantic/            # Semantic tokens shared by every theme: typography styles
├── components/          # Component tokens, one file per family (aliases of semantic tokens)
├── themes/<theme>/      # theme modifier, one folder per theme
│   ├── identity         # Neutral and accent ramps, radius scale and corner roles, font families, tracking, title scale, line widths, focus, card shadow
│   ├── rhythm           # Spacing scale, size of the controls and padding of the surfaces in each density
│   ├── motion           # Pace, easings
│   └── <mode>/<contrast> # Grounds, action and accent inks, color of the shadows of a scheme
├── schemes/<mode>/<contrast> # scheme modifier: semantic colors, shadows, focus ring width
├── density/             # density modifier: control sizes, surface insets (reads the rhythm of the theme)
├── motion/              # motion modifier: durations (reads the pace of the theme)
├── tailwind.template.css
└── tokens.resolver.json # Composes the sets and modifiers
```

The three layers:

1. **Primitives** (`foundation/`) — raw scales, never used by components.
2. **Semantic** — roles: `color.fg.muted`, `color.danger.solid`,
   `control.height.md`, `typography.label.md`. Every tone (`action`,
   `accent`, `neutral`, `danger`, `warning`, `success`, `info`) has the same color roles.
3. **Component** (`components/`) — `button.height.md → {control.height.md}`.
   Override one to restyle a component family only.

## Fluid typography

A size with the `dev.guillaumecatel.fluid` extension grows with the viewport,
from its `min` at `breakpoint.sm` to its own value at `breakpoint.xl`. Each
theme sets its display sizes this way:

```json
"display": {
  "$value": "{font-size.6xl}",
  "$extensions": { "dev.guillaumecatel.fluid": { "min": "{font-size.4xl}" } }
}
```

```css
--ds-title-size-display: clamp(
  var(--ds-font-size-4xl), calc(0.5rem + 4.375vw), var(--ds-font-size-6xl)
);
```

The preferred value keeps a `rem` part, so the text still follows the browser
zoom and text size (WCAG 1.4.4), and the build fails when the largest size is
more than 2.5 times the smallest. `display`, `display-lg` and `display-xl`
are fluid; the headings and the interface text keep fixed sizes.

## Rules

`bun run build` (and `bun run check`) validates, on top of Terrazzo's lint:

- every `*.tokens.json` is referenced by the resolver;
- a token belongs to a single set or modifier (orthogonality), and every context
  of a modifier defines the same tokens;
- component tokens alias semantic tokens — never primitives. Colors and shadows
  must alias; a component-specific dimension may be a literal with a
  `$description`;
- every pair of `contrast.config.ts` meets **WCAG 2.2 AA** (4.5:1 for text, 3:1
  for UI and large text) in every theme and scheme, and 7:1 for text (AAA) in high
  contrast.

## Scripts

| Script                                                  | Description                                                                             |
| ------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| `bun run build`                                         | Builds `dist/` and validates the tokens.                                                |
| `bun run dev`                                           | Rebuilds on change.                                                                     |
| `bun run check`                                         | Terrazzo check and lint, then `scripts/check-tokens.ts`.                                |
| `bun run test`                                          | Unit tests of the scripts' rules (`bun test`, 90 % coverage), then `check`.             |
| `bun run diff <base dist> <head dist> [components src]` | Markdown report of added, changed and removed tokens (run on every pull request by CI). |
| `bun run typecheck`                                     | Type-checks the config, plugins and scripts.                                            |
| `bun run clean`                                         | Removes generated artifacts.                                                            |

Generated files in `dist/`: `tokens.css`, `tokens.tailwind.css`, `tokens.js` /
`tokens.d.ts` (resolver of every theme × scheme × density), `modifiers.js` /
`modifiers.d.ts`, `figma.js` / `figma.d.ts` (variables and styles for Figma).
<!-- template:if repository -->
The theme editor starts from `sources.js` / `sources.d.ts`, the token files.
<!-- template:end -->

## How it is built

- `terrazzo.config.ts` — CSS permutations (one block per modifier context; high and low
  contrast only repeat the tokens they change) and plugins.
- `lib/resolver.ts` — reads the resolver to know which tokens each set and
  modifier owns.
- `plugins/tailwind-theme.ts` — maps the Tailwind theme to the `--ds-*`
  variables in `@theme inline`, so utilities follow nested mode roots
  (`@terrazzo/plugin-tailwind` writes resolved values instead).
- `plugins/modifiers.ts` — emits `modifiers.js`.
- `plugins/sources.ts` — emits `sources.js`.
- `plugins/figma.ts` — emits `figma.js`, the tokens as Figma variables and
  styles; its conversions live in `lib/figma.ts` (unit tested) and its format
  in `lib/figma-format.ts` (copied as `figma.d.ts`).
- `lib/fluid.ts` — `transform` of the CSS plugin turning fluid font sizes into
  `clamp()`, unit tested with `bun test`.
- `scripts/check-tokens.ts`, `scripts/diff-tokens.ts` — validation and diff;
  their rules live in `scripts/lib` (`token-rules.ts`, `token-diff.ts`), unit
  tested with `bun test`.

## License

[MIT](./LICENSE) © Guillaume Catel

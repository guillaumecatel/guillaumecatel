# @guillaumecatel/figma-plugin

Bun unit tests: ![Loaded code line coverage](https://raw.githubusercontent.com/guillaumecatel/guillaumecatel/badges/coverage-badges/figma-plugin.svg)

This covers only code loaded by the tests, not the plugin's behavior in Figma.

Figma plugin generating the Figma library of the design system from the code:
the design tokens become variables and styles, and the components are drawn
with every color, size, spacing, radius, text style and shadow bound to them.
A token change in `packages/design-tokens` reaches Figma by running the plugin
again.

## Install

The plugin runs from this repository, as a development plugin of the Figma
desktop app.

1. Build it: `bun run build` (from the root, or in this folder). It writes
   `dist/code.js`, the tokens included.
2. In Figma: **Plugins → Development → Import plugin from manifest…**, then
   pick `apps/figma-plugin/manifest.json`.
3. Install the fonts of the tokens on your computer: the `.ttf` files of
   `packages/fonts/files` (Instrument Sans, Instrument Serif, Geist, Geist Mono). A missing family is
   replaced by Inter and reported.

## Commands

**Plugins → Development → guillaumecatel**:

| Command                 | What it does                                                                   |
| ----------------------- | ------------------------------------------------------------------------------ |
| `Sync tokens`           | Creates or updates the variable collections, variables, text and effect styles |
| `Generate components`   | Syncs the tokens, draws the missing components, updates the `Themes` page      |
| `Regenerate components` | Same, but draws every component again and updates their instances everywhere   |

They can all run again at any time:

- variables and styles are matched by name and **updated in place**: the
  layers bound to them keep their binding. A variable whose token was removed
  is reported, never deleted;
- `Generate components` **keeps** a component already on the `Components` page
  (its bindings follow the tokens anyway), unless a component to draw needs a
  property or a variant it lacks, being drawn by an older version of the plugin:
  it is then drawn again;
- `Regenerate components` draws them all again, after a change of the plugin
  (structure, variants, interactions): every instance, in every page, points to
  the new component, on the variant of the same name. Figma keeps the
  overrides of the layers that kept their name.

The end message names the modes Figma refused: the Starter plan allows one
mode per collection, so the themes and densities cannot switch. Other warnings
(missing fonts…) are listed in the console: **Plugins → Development →
Show/Hide console**.

## What it generates

### Variables

One collection per set and modifier of the resolver, one mode per context:

| Collection   | Modes                                                               | Tokens                                                                                           |
| ------------ | ------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| `Primitives` | —                                                                   | Palette, spacing and size scales, type scale                                                     |
| `Theme`      | `bauhaus`, `cherry-blossom`, `mondrian`                             | Neutral and accent ramps, action and accent inks, radii, line widths, title sizes, font families |
| `Scheme`     | `light`, `light-high`, `light-low`, `dark`, `dark-high`, `dark-low` | Semantic colors, shadow colors                                                                   |
| `Density`    | `comfortable`, `compact`                                            | Control sizes, surface insets                                                                    |
| `Motion`     | `no-preference`, `reduced`                                          | Durations                                                                                        |
| `Semantic`   | —                                                                   | Focus ring offset                                                                                |
| `Components` | —                                                                   | Component tokens (`button.height.md`…)                                                           |

A theme is an identity; a scheme is its light or dark mode in one contrast
(`dark-high`). To preview one, select a frame and change its `Scheme` mode in the
**Layer** section of the right panel: it is Figma's `data-mode="dark"
data-contrast="high"`. The same goes for the theme and the density. The `Themes`
page shows every component in each Scheme × Density mode: if they all look the
same, the modes are missing (see the end message).

In a file made by an earlier version, the sync renames the `Theme` collection to
`Scheme` and `Brand` to `Theme`: the layers keep their bindings.

Each variable shows its CSS variable in Dev Mode (`var(--ds-color-accent-solid)`).
The primitives are hidden from the pickers: designers use semantic and
component tokens, as the components do. Several modes per collection need a
paid Figma plan, and `Scheme` has six.

### Styles

- Text styles `display`, `heading/*`, `body/*`, `action/*`, `label/*`… from
  `typography.*`, with the font family, size and weight bound to their
  variables. The letter spacing is a percentage, as the line height: Figma
  variables only hold pixels. It is the one of `bauhaus` in every theme.
- Effect styles `shadow/*`, their colors bound to the `Scheme` collection.

### Components

About 75 components and parts, each bound to its tokens, on the `Components`
page:

| Group      | Components                                                                                                                                                                                                                                                                                    |
| ---------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Content    | Icon, Button, Badge, Avatar, Text, Heading, Image, Item, Table (Table row), Media card, Carousel, Marquee, QR code, Timer, Separator, Spinner, Progress                                                                                                                                       |
| Forms      | Input, Textarea, Select, Combobox, Listbox, List (List item), Number input, Password input, Pin input, Tags input, Checkbox, Radio group (Radio), Switch, Toggle, Toggle group, Segment group (item), Slider, Rating group, Field, Fieldset, Editable, File upload (item), Date picker (cell) |
| Navigation | Tabs (Tab), Link, Pagination (item), Steps (Step), Accordion (item), Menu, Navigation menu (trigger), Nav (Nav link), Table of contents, Tree view (item), Page header, App shell                                                                                                             |
| Overlays   | Card, Dialog, Drawer, Popover, Hover card, Tooltip, Toast                                                                                                                                                                                                                                     |

Their variants are the props of the code (`variant`, `tone`, `size`…) and its
states (`hover`, `focus`, `checked`, `open`…). Compositions (Card, Field,
Pagination…) are made of instances of the smaller components.

**Interactions**: in prototype mode, the variants react like the code. A
Button changes to `hover` under the pointer and to `active` when pressed; a
Checkbox, Switch, Radio, Toggle, Tab or Accordion item changes on click.
Toggles change on click only: with a hover rule, Figma would undo the click
when the pointer leaves.

The components are icon-agnostic, as in the code: their icon slots hold the
`Icon` placeholder, to swap with an icon (Lucide plugin).

What Figma cannot express:

- no outline offset: the focus ring of the `focus` state touches the element;
- no `calc()`: a Segment group item is as tall as the group (its padding
  shows around it); a Slider or a Progress shows a fixed value;
- the circular Progress, the Drawer swipe and the Marquee animation are left
  out.

## Add a component

1. Read its `styles.ts` (or its recipe in `packages/svelte/src/recipes`).
2. Add `src/components/<name>.ts` exporting a `ComponentDefinition`: its axes
   are the variants of the recipe, and each class becomes a binding through
   `Draw` (`draw.bind(node, 'height', 'button.height.md')`,
   `draw.fill(node, 'color.accent.solid')`…). Never a raw value. The shared
   parts (field box, labels, instances of other components) are in
   `src/components/parts.ts`; `grow(node)` makes a layer take the free width.
3. List it in `src/components/index.ts`, after its dependencies.
4. `bun run test`: it builds every component against a fake Figma API and
   fails on a token, text style or effect style that does not exist.

## Scripts

| Command             | Use                                                       |
| ------------------- | --------------------------------------------------------- |
| `bun run build`     | Bundle `dist/code.js`                                     |
| `bun run dev`       | Rebuild on change (then run the plugin again in Figma)    |
| `bun run test`      | Unit tests, components against the tokens and the recipes |
| `bun run typecheck` | Type check with the Figma plugin typings                  |

## How it is built

- `manifest.json` — the plugin, its three commands, no network access.
- `scripts/build.ts` — bundles `src/main.ts` with Bun; the tokens of
  `@guillaumecatel/design-tokens/figma` are inlined.
- `src/tokens.ts` — syncs the collections, variables and styles.
- `src/draw.ts` — auto-layout frames, text and bindings; component sets laid
  out in a grid; component properties.
- `src/components/` — the components by group, mapping their recipes to
  bindings, and their prototype interactions.
- `src/preview.ts` — the `Themes` page.
- `src/lib/` — pure helpers (variable scopes, font styles, variant names).

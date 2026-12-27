# @guillaumecatel/recipes

![Unit line coverage](https://raw.githubusercontent.com/guillaumecatel/guillaumecatel/badges/coverage-badges/recipes.svg)

The looks of the components of the design system, for any framework: one
[`tailwind-variants`](https://www.tailwind-variants.org) (MIT) recipe per module,
with its slots (one per part) and its variants, styled only with the
[design tokens](../design-tokens). [`@guillaumecatel/svelte`](../svelte) reads
them today; a React or Vue library would read the same.

This package is **internal**: it is private, not published, and has no build
step. Workspaces consume its TypeScript sources directly.

## Usage

The recipes follow the modules of the components:
`@guillaumecatel/recipes/components/button` is the look of
`@guillaumecatel/svelte/components/button`, `@guillaumecatel/recipes/layout/box`
the one of its `layout/box`.

```ts
import { datePicker } from '@guillaumecatel/recipes/components/date-picker'

const slots = datePicker({ size: 'lg' })
slots.root() // the classes of the root
```

Each module exports its recipe under its own name, in camel case
(`date-picker` exports `datePicker`). Only `switch`, a reserved word, exports
`switchRecipe`.

| Path                    | What it holds                                                                                          |
| ----------------------- | ------------------------------------------------------------------------------------------------------ |
| `src/<group>/<name>.ts` | The recipe of a module (`components`, `layout`, `utilities`) and its class maps                        |
| `src/shared/index.ts`   | Looks shared by several recipes: `button`, `trigger`, `input`, `label`, `popoverSurface`, `focusRing`… |
| `src/shared/layout.ts`  | Classes of the responsive props of the layout components, one per breakpoint                           |
| `lib/variants.ts`       | `VariantProps` and `cx`, so a component library does not depend on `tailwind-variants`                 |
| `lib/responsive.ts`     | Responsive props: a value, or one value per breakpoint                                                 |
| `lib/layout.ts`         | Values of the layout components and the CSS they set                                                   |

An application building a component of its own takes the shared looks:

```ts
import { button, focusRing } from '@guillaumecatel/recipes/shared'
```

## Tailwind sources

Tailwind only generates the classes it finds in its sources. An application
that renders the components lists the recipes, where all their classes are:

```css
@source "../node_modules/@guillaumecatel/recipes/src";
```

To keep the stylesheet small, it can list `src/shared` and the recipes of the
modules it uses instead.

## Rules

Every string of `src` is read as a class, so `src` holds the recipes only:
other logic goes to `lib`.

`bun run check:styles` (`scripts/check-styles.ts`, rules in
`scripts/lib/style-rules.ts`) checks that:

- every class compiles against the token theme (no typo, no removed token);
- arbitrary values do not hard-code colors or lengths (`bg-[#fff]`, `p-[13px]`);
- CSS variables are `--ds-*` tokens or variables Ark UI sets at runtime;
- text colors are text tokens, whose contrast is checked;
- no numeric utility bypasses the scales (`opacity-50`, `z-10`);
- no slot has two classes setting the same property in the same state
  (`border-transparent` and `border-accent-border`), in any combination of the
  variants: `tailwind-variants/lite` does not merge classes, so the winner would
  depend on Tailwind's output order;
- every module exports a recipe of its name;
- every family of component tokens (`packages/design-tokens/src/components`) is
  read by a recipe.

## Scripts

- `bun run test` — unit tests, then the style check.
- `bun run test:unit` — unit tests of the rules and of `lib` only.
- `bun run check:styles` — the style check only.
- `bun run typecheck` — run `tsc`.

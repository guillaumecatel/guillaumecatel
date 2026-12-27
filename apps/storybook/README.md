# @guillaumecatel/storybook

Svelte components: ![Component line coverage](https://raw.githubusercontent.com/guillaumecatel/guillaumecatel/badges/coverage-badges/svelte-components.svg)

This badge measures the Svelte component library, not Storybook itself.

Documentation and test bench of the `@guillaumecatel/svelte` library, built
with [Storybook](https://storybook.js.org) for Svelte and Vite.

This app is private: it consumes the components and the design tokens through
the workspace protocol. The CI builds it as a [Docker image](#docker-image).

## Scripts

Run them from this folder, or through Turborepo from the repository root.

| Script                       | Description                                                                                        |
| ---------------------------- | -------------------------------------------------------------------------------------------------- |
| `bun run dev`                | Start Storybook on http://localhost:6006                                                           |
| `bun run build`              | Build the static Storybook into `storybook-static/`                                                |
| `bun run test`               | Run every story as a test in Chromium, in each mode and contrast (Vitest, with coverage)           |
| `bun run test:visual`        | Compare the stories tagged `visual` with their baseline screenshots, in each mode (`-u` to update) |
| `bun run test:visual:docker` | Same, in the CI's Playwright Docker image (`-u` to update the committed baselines)                 |
| `bun run typecheck`          | Type-check the stories and the Storybook config                                                    |

Stories import `@guillaumecatel/svelte` from its sources (`src/`): Vite
compiles them, with hot reload. The design tokens are built on install and by
Turborepo before `dev`, `test` and `build`.

Tests need the Playwright Chromium browser:

```sh
bunx playwright install chromium
```

## Themes

The toolbar has one menu per choice of the design tokens — **Theme** (the
identity), **Mode** (light, dark), **Contrast** (standard, high,
low), **Density**, **Motion** — generated from
`@guillaumecatel/design-tokens/modifiers`, and a **Layout** menu rendering the
story once per mode and contrast, side by side. The decorator (`.storybook/ThemeRoot.svelte`)
applies the modifiers as data attributes on `<html>`, so portalled content is
themed too.

`bun run test` runs every story six times, once per mode and contrast (Vitest
projects `storybook`, `storybook:light-high`, `storybook:light-low`,
`storybook:dark`…): play functions and axe checks, contrast included, must pass
in all of them. Tests run with reduced motion so
enter and exit animations do not race the assertions.

Three more variants cover the other choices, two at a time, without running
every combination (`VARIANTS` in `vite.config.ts`):

| Project                           | What it runs in                             |
| --------------------------------- | ------------------------------------------- |
| `storybook:<second theme>-phone`  | The second theme on a phone, 320px wide     |
| `storybook:<third theme>-compact` | The third theme in dark, in compact density |
| `storybook:arabic`                | Arabic, from right to left                  |

A play function must hold in all of them: query by message, read spacing and
arrow keys through `src/helpers/play.ts`. When it cannot, a tag leaves the story
out: `wide` (it checks the layout of a wide screen) of the phone, `english` (it
reads content that is not translated) of Arabic.

`bun run test` runs `test:coverage` (the default variant) then `test:variants`
(all the others). The CI splits the second between four machines (`--shard`).

### Visual regression

Stories tagged `visual` (the building-block components and the theme sample)
are compared with baseline screenshots in light and dark, in standard and high
contrast (low contrast only softens the standard one), and in the three variants
above. Screenshots depend on the
operating system, fonts and browser version, so the committed baselines are the
Linux ones, made in the Playwright image the CI runs (`visual` job):

```sh
bun run test:visual:docker      # compare, from any OS (needs Docker)
bun run test:visual:docker -u   # update after an intended visual change
```

The script reads the Playwright and Bun versions from the package manifests,
so the image always matches the lockfile. With `-u`, it replaces every Linux
baseline: those of renamed or removed stories are deleted. Commit the updated
`*-linux.png` files of the `__screenshots__` folders. A local
`bun run test:visual` on macOS writes `*-darwin.png` baselines, which are
git-ignored.

### Coverage

`bun run test:coverage` measures the coverage of `packages/svelte` and
`packages/recipes` by the stories, in the default variant only: the others run the same play functions,
so they would double the time for the same figure. It fails under the thresholds of `vite.config.ts` (just under the
current coverage). The HTML report is written to `coverage/`.

## Docker image

`Dockerfile` builds the static Storybook and serves it with nginx, on port 8080.
From the root of the repository:

```sh
docker build -f apps/storybook/Dockerfile -t storybook .
docker run --rm -p 8080:8080 storybook
```

## Languages

The messages are translated with [Paraglide JS](https://inlang.com/m/gerre34r/library-inlang-paraglideJs):
the inlang project (`project.inlang` at the root) lists the locales, and the
messages live in `translations/<locale>.json` at the root. The Vite plugin
compiles them into `src/translations` (generated, not committed);
`bun run i18n` does the same for the typecheck. Use them in stories and
examples with `m`:

```svelte
<script lang="ts">
  import { m } from '../../translations/messages.js'
</script>

<Button.Root aria-label={m.mode_toggle_label()}>…</Button.Root>
```

The **Language** toolbar menu lists the locales, each in its own name. The
decorator sets the Paraglide locale, `lang` and `dir` on `<html>` (`rtl` for
Arabic), wraps the story in `Locale.Provider` so the components follow the
locale and text direction, and renders the story again when the locale
changes. A story can set its locale with `globals={{ locale: 'ar' }}`. Tests
run in the base locale: query translated elements by their message
(`{ name: m.mode_toggle_label() }`), so the play functions pass in every
language.

The stories, helpers and examples take their text from mock messages, so the
docs, examples and tests can be read in every locale:

- keys are flat snake_case, prefixed by the story or example that owns them
  (`button_save_changes`, `erp_nav_dashboard`, `landing_hero_title`), or
  `common_` when several stories share them (`common_cancel`, `common_save`);
- the base language is the reference: tests and visual baselines run in it, and
  once more in `ar`;
- data defined at module level keeps the message function (`title:
  m.accordion_returns_title`) and the template calls it (`{item.title()}`),
  so the text follows the toolbar locale; numbers, currencies and dates are
  formatted with `getLocale()` from `translations/runtime.js`;
- story names, controls, `argTypes` descriptions and component descriptions
  stay in English: they document the API, not the content.

`bun run check:i18n` at the root lints the translations.

## Documentation pages

The Foundations pages are MDX files whose token tables and samples are React
components (`src/docs/blocks`): Storybook's docs renderer is React, whatever
the stories' framework. They read the tokens from
`@guillaumecatel/design-tokens` and follow the toolbar modifiers like the
stories: `.storybook/ThemedDocsContainer.ts` rebuilds the docs theme from the
computed tokens. React and React DOM are dev dependencies of this app for that
purpose only; components and stories stay Svelte.

Docs pages are styled with the design tokens too: `preview.css` widens
`.sbdocs-content` (Storybook's docs container class) for the side-by-side
layout. That selector is Storybook's internal markup: check it when
upgrading Storybook.

## Icons

Stories and examples use [Lucide](https://lucide.dev) (`@lucide/svelte`),
imported per icon (`@lucide/svelte/icons/<name>`) to keep the dev server fast.
The components themselves are icon-agnostic.

## Structure

```
src/
├── docs/                    # React blocks of the Foundations MDX pages (token tables, samples)
├── helpers/                 # Components used by some stories (hooks that must run at initialization, the All catalogs)
├── stories/
│   ├── Welcome.mdx
│   ├── ThemeEditor.stories.svelte
│   ├── foundations/         # Token architecture, colors, typography, spacing, motion, component tokens, themes
│   ├── layout/              # Layout components (Shell, Box, Container, Grid, Inline, Show, Stack), and All
│   ├── components/          # One <Component>.stories.svelte per component, and All (live previews, checks every module has a story)
│   ├── examples/            # Screens composed from the components (ERP admin, landing, studio sites and apps)
│   └── utilities/           # Utilities (Headroom, Locale, Portal, VisuallyHidden)
├── theme-editor/            # Theme editor: settings, live preview, contrasts, export
├── styles/
│   └── preview.css          # Design tokens and Tailwind sources
└── translations/            # Paraglide output of ../../translations (generated, not committed)
public/
└── images/                  # Local images used by the stories
scripts/
└── test-visual-docker.sh    # Visual tests in the CI's Playwright image
```

## Story conventions

- Write stories with [Svelte CSF](https://storybook.js.org/docs/writing-stories?renderer=svelte)
  (`defineMeta` from `@storybook/svelte-vite` and `<Story>`), titled after the group of the module and in
  its folder (`Layout/<Name>`, `Components/<Name>`, `Utilities/<Name>`), with
  the `autodocs` tag and a description linking to the Ark UI documentation.
- Spy on callbacks with `fn()` in the meta `args`, and expose the main props as
  controls in `argTypes`.
- Cover the default behavior with a `play` function, and add a `Controlled`
  story demonstrating the `bind:` props.
- Query elements by role and accessible name. Content rendered in a portal sits
  outside the story canvas: query it with
  `within(canvasElement.ownerDocument.body)`.
- Accessibility violations fail the tests. Only disable an axe rule for an
  upstream Ark UI issue, scoped to the affected stories, with a comment.
- Use the images in `public/images`, never remote URLs.
- When a story needs a hook that must run during component initialization
  (`useTour`, `useListCollection`…), render an example component from
  `src/helpers`.
<!-- template:if part:storybook-examples -->
- Screens composing several components go to `src/stories/examples`, titled
  `Examples/<Name>`, with `layout: 'fullscreen'`. They use the components and
  the design tokens only, and their play function covers the main user path.
<!-- template:end -->

New components and their story skeleton are created with the
`svelte-component` generator (`bun run gen` from the root).

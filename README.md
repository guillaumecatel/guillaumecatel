# guillaumecatel

Hi, I'm Guillaume. I design and build interfaces, and this is the repository I
start my projects from.

I got tired of writing the same configuration for every new idea, so I keep it
here once: design tokens, accessible components, a Storybook, a Figma plugin, and
the tests and CI around them. For a new project, I change the theme and keep
the rest.

It is also where I practice what I care about: design systems, accessibility,
performance, SEO, and code that AI agents can work with.

> [!NOTE]
> This is a work in progress. The design system is usable today, and
> one command [starts a project](#start-a-project) from it. The
> [roadmap](./ROADMAP.md) says what I plan next.

## What is in here

| Workspace                                                                | What it is                                                                                                       |
| ------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------- |
| [`packages/design-tokens`](./packages/design-tokens)                     | [DTCG](https://www.designtokens.org/) tokens built into CSS variables, a strict Tailwind v4 theme and JavaScript |
| [`packages/recipes`](./packages/recipes)                                 | The looks of the components, for any framework: Tailwind recipes styled only with tokens                         |
| [`packages/svelte`](./packages/svelte)                                   | Svelte 5 components on top of [Ark UI](https://ark-ui.com), which take their look from the recipes               |
| [`packages/fonts`](./packages/fonts)                                     | Self-hosted font files, generated `@font-face` stylesheets and a typed manifest                                  |
| [`packages/motion`](./packages/motion)                                   | Animations and timelines for any framework, on [anime.js](https://animejs.com), at the pace of the tokens        |
| [`packages/tsconfigs`](./packages/tsconfigs)                             | Shared TypeScript presets                                                                                        |
| [`apps/storybook`](./apps/storybook)                                     | Documentation of the tokens and components, tested in every theme                                                |
| [`apps/figma-plugin`](./apps/figma-plugin)                               | A Figma plugin that generates the variables, styles and components from the same tokens                          |
| [`examples/music-streaming-service`](./examples/music-streaming-service) | Tonal, a music app in Astro and Svelte, built with the design system                                             |
| [`apps/cli`](./apps/cli)                                                 | `bunx guillaumecatel`: my card in the terminal, which also starts projects from the template                     |

## See it

| Site      | Address                             | Try it here                                                                                                          |
| --------- | ----------------------------------- | -------------------------------------------------------------------------------------------------------------------- |
| Storybook | `storybook.guillaumecatel.com`      | [Getting started](#getting-started), or the image of its [Dockerfile](./apps/storybook/Dockerfile)                   |
| Tonal     | `tonal.examples.guillaumecatel.com` | [Getting started](#getting-started), or the image of its [Dockerfile](./examples/music-streaming-service/Dockerfile) |

The two sites are not online yet: the CI builds their Docker images, the server
comes next.

[![The Button page of the Storybook: its description, a live example and its properties](./apps/storybook/screenshot.png)](./apps/storybook)

## Examples

The examples show the components in real situations. They are also a reference
for AI agents: how a page is composed here, not only what a button looks like.

### [Tonal](./examples/music-streaming-service)

A music app in Astro and Svelte, on the Deezer API.

[![Home page of Tonal: a sidebar with the library, then rows of playlists and artists](./examples/music-streaming-service/screenshot.png)](./examples/music-streaming-service)

The same page in the two other themes, without a line of the app changed:

| Cherry Blossom                                                                                                            | Mondrian, dark                                                                                                                                   |
| ------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| ![The home page of Tonal in pink, with rounded corners](./examples/music-streaming-service/screenshot-cherry-blossom.png) | ![The home page of Tonal in black, with square corners, thin lines and serif titles](./examples/music-streaming-service/screenshot-mondrian.png) |

## Changing the theme

Tokens have three layers: primitives, semantic roles, then components. A few
settings change the result without touching a component, each with an HTML
attribute:

| Setting  | Values                                  | Attribute       |
| -------- | --------------------------------------- | --------------- |
| Theme    | `bauhaus`, `cherry-blossom`, `mondrian` | `data-theme`    |
| Mode     | `light`, `dark`                         | `data-mode`     |
| Contrast | `standard`, `high`, `low`               | `data-contrast` |
| Density  | `comfortable`, `compact`                | `data-density`  |
| Motion   | `no-preference`, `reduced`              | `data-motion`   |

A theme is an identity: its inks, accent color, corners, fonts, spacing, motion
and shadows, in light and dark and in each contrast. It is one folder of
[`packages/design-tokens/src/themes`](./packages/design-tokens/src/themes). The
default one, `bauhaus`, is mostly monochrome: buttons are ink, and color only
marks a state.

## The main design decisions

- **Color says something.** About 80% of the default theme is monochrome: a
  button is ink, and the accent color only marks a state (checked, playing,
  unread, focused).
- **A theme is not a dark mode.** The identity, the mode and the contrast are
  three separate choices, so each theme comes in six schemes, checked one by one.
- **Corners follow the role** of an element (a control, a surface, a row), not
  its size: a theme goes from round to square by setting a few roles.
- **The user has the last word.** A theme sets its spacing and its pace;
  the compact density and reduced motion always win over it.
- **Components bring no icon set.** Icons and text come from the app, and the
  layout follows its language, from right to left too.

## What I try to hold to

- **Accessible by default.** The target is WCAG 2.2 AA. Contrast is checked
  when the tokens are built, and every story runs an axe check in light and dark,
  in three contrasts, then on a phone, in compact density and in Arabic.
- **Design decisions live in tokens.** Components accept no raw color or
  length, and a script enforces it.
- **Fast pages.** Astro renders the HTML; Svelte runs only where the page needs
  interaction. The CI fails when a page of Tonal outgrows its budget.
- **Readable by agents.** [`AGENTS.md`](./AGENTS.md) and a README in each
  workspace state the conventions.

## Stack

[Bun](https://bun.sh), [Turborepo](https://turborepo.dev),
[Svelte 5](https://svelte.dev), [Astro](https://astro.build),
[Tailwind CSS v4](https://tailwindcss.com), [Storybook](https://storybook.js.org),
[Terrazzo](https://terrazzo.app), [Vitest](https://vitest.dev),
[Playwright](https://playwright.dev), [Biome](https://biomejs.dev),
[Changesets](https://github.com/changesets/changesets).

## Getting started

You need [Bun](https://bun.sh) 1.4.5 or later (npm, yarn and pnpm will not
work) and Git.

```bash
git clone https://github.com/guillaumecatel/guillaumecatel.git
cd guillaumecatel
bun install
```

Then, from the root, each in its own terminal:

```bash
cd apps/storybook && bun run dev                    # the design system, on localhost:6006
cd examples/music-streaming-service && bun run dev  # Tonal, on localhost:4321
```

The structure of the repository, its scripts, generators and tests are
described in [CONTRIBUTING.md](./CONTRIBUTING.md).

## Start a project

```bash
bunx guillaumecatel
```

[My card](./apps/cli) opens in the terminal: "Start a project" asks for its name,
its themes, its languages and its contents, then creates it. From a clone of this
repository, one command does the same:

```bash
bun run template ../my-project --author "Ada Lovelace" --email ada@example.com \
  --locales fr,en --themes mondrian,bauhaus --without tonal
```

The project has its own names, README, languages and themes, with Storybook and
the whole tooling. It already passes its lint, its tests and its build. Run the
command without arguments for the options, or read
[how it works](./CONTRIBUTING.md#template).

## Roadmap

1. **Foundation**: one open-source typeface, a theme that reaches every
   component, a clearer visual hierarchy
2. **Showcase**: right-to-left fixes, Storybook and Tonal online
3. **Releases**: a theme editor, tagged versions and automated publishing
4. **Generators**: applications and more packages
5. **CLI**: start a project from this repository with one command

Details, and what may come later: [ROADMAP.md](./ROADMAP.md).

## License

[MIT](./LICENSE) © [Guillaume Catel](https://guillaumecatel.com)

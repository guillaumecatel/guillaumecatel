# {{name}}

A design system, its components and the applications built with them.

## What is in here

| Workspace                                                                | What it is                                                      |
| ------------------------------------------------------------------------ | --------------------------------------------------------------- |
| [`packages/design-tokens`](./packages/design-tokens)                     | Colors, type, spacing and motion, built into CSS and JavaScript |
| [`packages/recipes`](./packages/recipes)                                 | Looks of the components, for any framework                      |
| [`packages/svelte`](./packages/svelte)                                   | Accessible Svelte 5 components, styled only with the tokens     |
| [`packages/fonts`](./packages/fonts)                                     | Self-hosted fonts                                               |
| [`packages/motion`](./packages/motion)                                   | Animations and timelines, at the pace of the tokens             |
| [`packages/tsconfigs`](./packages/tsconfigs)                             | Shared TypeScript presets                                       |
| [`apps/storybook`](./apps/storybook)                                     | Documentation and tests of the components                       |
| [`apps/figma-plugin`](./apps/figma-plugin)                               | Figma plugin generating the library from the tokens             | <!-- template:only part:figma-plugin --> |
| [`examples/music-streaming-service`](./examples/music-streaming-service) | Tonal, an example application in Astro and Svelte               | <!-- template:only part:tonal -->        |

- **Themes**: {{themes}} (`{{theme}}` by default)
- **Languages**: {{languages}} (`{{locale}}` is the reference)

## Getting started

You need [Bun](https://bun.sh).

```bash
bun install
cd apps/storybook && bun run dev   # on localhost:6006
```

## Make it yours

1. **Create your theme**: start from a copy of `{{theme}}`, as "Adding a theme"
   says in the [README of the tokens](./packages/design-tokens/README.md). The
   Storybook of [the template]({{template}}) has a theme editor that makes the
   files.
2. **Write the texts**: the messages of the stories are in `translations/`, one
   file per language.
3. **Add a component or a package**: `bun run gen`. It signs the files with the
   names of `meta.json`.
<!-- template:if own-baselines -->
4. **Take the first screenshots** of the visual tests, with Docker, and commit
   them. The CI fails without them:

   ```bash
   cd apps/storybook && bun run test:visual:docker -u
   ```
<!-- template:end -->

`bunx skills install --agent universal` downloads the skills of the AI agents, listed in
`skills-lock.json`.

## Documentation

- [CONTRIBUTING.md](./CONTRIBUTING.md): the checks, the conventions, the releases
- [AGENTS.md](./AGENTS.md): the instructions for AI agents

## License

[MIT](./LICENSE) © {{author}}. Created from [a template]({{template}}).

# AGENTS.md

Instructions for AI coding agents working in this repository. Humans: see
[README.md](./README.md) and [CONTRIBUTING.md](./CONTRIBUTING.md).

## Project

<!-- template:if repository -->
This is the repository Guillaume starts projects from (experiments and client
work) and a public portfolio. What comes next is in [ROADMAP.md](./ROADMAP.md);
what a new project takes is in `template.config.ts` ("Template" in
`CONTRIBUTING.md`): a file that names a theme, a language or an application must
also work in a project without it.
<!-- template:end -->

`guillaumecatel` is a Bun + Turborepo monorepo. At its center is a token-driven
design system:

| Workspace                          | What it is                                                                           |
| ---------------------------------- | ------------------------------------------------------------------------------------ |
| `packages/design-tokens`           | DTCG tokens built by Terrazzo into CSS variables, a strict Tailwind v4 theme and JS  |
| `packages/recipes`                 | Looks of the components for any framework: Tailwind recipes, styled only with tokens |
| `packages/svelte`                  | Svelte 5 components wrapping Ark UI, styled only with the recipes                    |
| `packages/fonts`                   | Font files, generated `@font-face` stylesheets and a typed manifest                  |
| `packages/motion`                  | Framework-agnostic animations and timelines on anime.js, paced by the tokens         |
| `packages/tsconfigs`               | Shared TypeScript presets                                                            |
| `apps/storybook`                   | Storybook 11: docs, tests in 6 schemes and 3 variants, visual baselines, i18n        |
| `apps/figma-plugin`                | Figma plugin generating the library: token variables, styles and bound components    | <!-- template:only part:figma-plugin --> |
| `examples/music-streaming-service` | Tonal: an Astro app on the Deezer API, composed from the design system components    | <!-- template:only part:tonal -->        |
| `apps/cli`                         | `bunx guillaumecatel`: card in the terminal, creates projects from the template      | <!-- template:only repository -->        |
| `turbo/generators`                 | `typescript-package` and `svelte-component` generators                               |

Each workspace has a README with the details: read it before changing that
workspace.

## Commands

Run from the root unless stated otherwise. Bun is the only package manager
(`npm`, `yarn` and `pnpm` fail on purpose).

| Command                                             | Use                                                           |
| --------------------------------------------------- | ------------------------------------------------------------- |
| `bun install`                                       | Install, build the tokens and fonts, set up the git hooks     |
| `bun run check [--stories]`                         | Lint, types, unit tests and build: only prints what fails     |
| `bun run typecheck`                                 | Every workspace, then the root configs and generators         |
| `bun run test`                                      | Unit tests, token and style checks, stories in every variant  |
| `bun run build`                                     | Build every workspace                                         |
| `bun biome ci .`                                    | Lint and format check (as in the CI)                          |
| `bun run check:i18n`                                | Lint the translations                                         |
| `bun run gen`                                       | Scaffold a package or an Ark UI component                     |
| `bun run changeset`                                 | Describe a package change                                     |
| `apps/storybook`: `bun run test:visual:docker [-u]` | Visual tests in the CI's Linux image (`-u` updates baselines) |

Before handing work back, run `bun run check`: one line per check that passes,
the output of those that fail. Prefer it to the separate commands, whose output
is long. Add `--stories` when a component, a token, a message or a story changed
(minutes), and the visual tests when the rendering may have changed.
After a build, the browser tests: `bun run test:e2e` in `examples/music-streaming-service`. <!-- template:only part:tonal -->

## Rules

### Design tokens and styles

- Components are styled with design tokens only: semantic utilities
  (`bg-surface`, `text-fg-muted`, `p-md`, `text-label-md`) and `--ds-*` CSS
  variables. No raw colors, lengths, numeric utilities or Tailwind palette;
  `packages/recipes`: `bun run check:styles` enforces it.
- A `text-<style>` utility sets the font family of its typography style: do not
  pair it with `font-sans`, `font-mono` or `font-display`.
- A theme is an identity (`data-theme`), one folder of
  `packages/design-tokens/src/themes`. It has modes (`data-mode`: `light`,
  `dark`), and each mode has contrasts (`data-contrast`: `standard`, `high`,
  `low`). A mode in one contrast is a scheme (`dark-high`). Never call light or
  dark a theme.
- `action` (buttons, navigation, selected rows) is the ink each theme
  sets; `accent` is a touch of color for states (checked, in progress, unread,
  focus), never a button.
- Titles: `display-lg` for a page whose subject is its title (album, article),
  `heading-2xl` for a tool (settings, search, lists), `heading-lg` for a section.
  Labels of fields use `text-action-*`; the uppercase `text-label-*` is for
  metadata.
- Corners follow the role of the element: `rounded-control` (buttons, one-line
  fields), `rounded-surface` (cards, dialogs, menus), `rounded-element` and
  `rounded-element-sm` (rows, covers, multi-line fields; checkboxes, tooltips),
  `rounded-full` (avatars, dots, switches). Each theme sets the roles; never use
  the radius scale (`rounded-md`).
- `border`, `border-t`, `divide-y`… take the line width of the theme
  (`surface.border-width`), buttons and fields `control.border-width`.
- Each theme also sets its spacing and control sizes (`rhythm.tokens.json`), its
  pace and easings (`motion.tokens.json`), the tint of its shadows and its focus
  ring. Components use `control.*`, `inset.*` and `duration.*`, never `rhythm.*`
  or `motion.*`: density and reduced motion always have the last word.
- The states of components move in CSS, with the motion utilities. Entrances and
  timelines come from `packages/motion`: no framework import there, and no
  duration, easing or distance that is not a token. Page transitions are the view
  transitions of the browser (`page.css`): never a fixed `view-transition-name` on
  an element a page can show twice.
- Change the look through tokens, not component classes. Removing or renaming
  a token is a breaking change.
- Accessibility target: WCAG 2.2 AA in every scheme, low contrast included, and
  7:1 for text (AAA) in high contrast. New color pairs go in
  `packages/design-tokens/contrast.config.ts`.

### Components

- Follow the wrapper conventions of `packages/svelte/README.md` (props
  extending Ark UI, bindable `ref` and state, slots of the recipe, context,
  `data-component="<Name>.<Part>"` on the element of every part).
  Create new components with `bun run gen` → `svelte-component`.
- The classes of a module live in its recipe
  (`packages/recipes/src/<group>/<name>.ts`), exported under the name of the
  module: never a class in a component, nor a framework in a recipe.
- Components are icon-agnostic: they never import an icon set. Stories and
  examples use Lucide (`@lucide/svelte`).
- Modules live in the folder of their group (`src/components/<name>`,
  `src/layout/<name>`, `src/utilities/<name>`) and are imported by that path
  (`@guillaumecatel/svelte/components/button`).

### Storybook

- One stories file per module, titled and filed after its group
  (`Layout/<Name>`, `Components/<Name>`, `Utilities/<Name>`, like the
  `src/<group>/` folders of the library; `Motion/<Name>` for `packages/motion`): never group components in one story. Compositions go to `src/stories/examples`
  (`Examples/<Name>`).
- Story text comes from the Paraglide messages (`translations/<locale>.json`,
  `import { m } from '…/translations/messages.js'`): flat snake_case keys
  prefixed by the story (`button_save_changes`), `common_*` when shared. Add
  every message in every language of `project.inlang/settings.json`. The base
  one is the reference: tests run in it and once more in `ar`, so play functions query elements by message
  (`{ name: m.key() }`).
- Story names, controls and API descriptions stay in English.
- `src/translations` is generated (`bun run i18n`): never edit or commit it.
- After an intended visual change, update the baselines with
  `bun run test:visual:docker -u`, never with a host-OS run.

<!-- template:if part:tonal -->
### Astro app

- `examples/music-streaming-service` pages are written with design system
  components only: no HTML markup nor Tailwind classes outside the document
  shell (`src/layouts/Document.astro`).
- Every island (`client:*`) wraps its content in `AppLocale`, which gives its
  components the language and the direction of the page.
- An `.astro` file renders each component on its own: a part never sees its
  root's context. Compose context-based components (Ark UI, compound
  components) in a Svelte island (`client:*`).
<!-- template:end -->

### Fonts

<!-- template:if themes:all -->
- One sans typeface per theme, for text and labels: Instrument Sans (`bauhaus`,
  `mondrian`), Geist (`cherry-blossom`). Titles use it too, except in `mondrian`:
  Instrument Serif, for titles only.
<!-- template:end -->
- Geist Mono is for code only: figures
  use a sans style with `tabular-nums`.
- Only add families whose license allows redistribution (SIL OFL).
- Add a family by following "Adding a family" in `packages/fonts/README.md`.

### Imports

- Biome orders them (`biome.json`, `organizeImports`) in five blocks separated
  by a blank line: external packages (`node:`, `bun:`, `astro:`, npm), the
  workspaces (`@guillaumecatel/*`), the aliases of the app (`#/…`), relative paths,
  then the stylesheets (`import './x.css'`). Never order them by hand: run
  `bun biome check --write`, or save in VS Code (`source.organizeImports.biome`).

### Licenses

- Before adding anything made by someone else (dependency, font, image, sound,
  icon, skill, copied code), check its license at the source and tell the user
  what it is. No license means no right to copy it.
- What ends up in the repository must be free to redistribute (MIT, Apache 2.0,
  ISC, BSD, SIL OFL), with its notice kept. Otherwise, link to it or download it
  with a command. Ask when in doubt.

### Git and releases

- Commit or push only when asked. Commits follow Conventional Commits
  (enforced by commitlint); never add AI attribution (`Co-Authored-By`,
  "Generated with…") to commits or pull requests.
- Every package change gets a changeset (`.changeset/*.md`). `main` works like
  a git-flow `develop` branch and releases are cut from a tag: never run
  `bun run version-packages` (`changeset version`) on a feature branch, only on
  the `release/*` branch that prepares the tag, when asked. The steps are in
  `CONTRIBUTING.md` ("Releases"); the packages share one version.
- Hand-written changelogs: the root `CHANGELOG.md` for tooling and the
  workspace setup, and the `CHANGELOG.md` of each workspace of `apps` and
  `examples` (all ignored by Changesets).

### Agent skills

- `.agents/skills` (linked as `.claude/skills`) holds third-party skills, pinned
  in `skills-lock.json` (`bunx skills install` downloads them). Do not edit them
  by hand; Biome ignores them.
- When a skill disagrees with this file or a workspace README (package manager,
  linter, naming), this repository wins: Bun, Biome, `@guillaumecatel/*`.

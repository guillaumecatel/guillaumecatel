# Contributing

Thanks for helping improve this project. This guide covers the
workflow first, then the [reference](#reference) of the repository. The README
of each workspace describes its details.

By taking part, you agree to follow the [Code of Conduct](./CODE_OF_CONDUCT.md).
Report security issues privately, as described in [SECURITY.md](./SECURITY.md).

## Setup

You need [Bun](https://bun.sh) 1.4.5 or later, Git, and Docker for the visual
tests.

```bash
git clone https://github.com/guillaumecatel/guillaumecatel.git
cd guillaumecatel
bun install
```

`bun install` builds the design tokens and the fonts, and installs the git
hooks. Bun is the only supported package manager.

## Branches

`main` is the integration branch, like `develop` in git flow: merging into it
is not a release. Work on a branch named after the change
(`feature/<topic>`, `fix/<topic>`, `chore/<topic>`) and open a pull request
against `main`. [Releases](#releases) are cut from a tag.

## Making a change

- **Components**: create them with `bun run gen` (`svelte-component`), then
  follow the wrapper conventions and styling rules of
  [packages/svelte](./packages/svelte/README.md). Style with design
  tokens only.
- **Design tokens**: edit the DTCG files in `packages/design-tokens/src`. The
  build checks the token architecture and WCAG 2.2 AA contrast. Removing or
  renaming a token is a breaking change.
- **Stories**: one stories file per component. Text comes from the translation
  messages in `translations/`, one file per language: see
  [apps/storybook](./apps/storybook/README.md).
- **Packages**: create them with `bun run gen` (`typescript-package`).

## Licenses

Check the license of anything made by someone else before adding it: a
dependency, a font, an image, a skill, a piece of code. A public repository
without a license gives no right to copy it.

- **In the repository**: only what can be redistributed (MIT, Apache 2.0, ISC,
  BSD, SIL OFL), with its license or notice next to it.
- **Anything else**: link to it, or download it with a command, like the agent
  skills (`bunx skills install`).

Name the source and the license in the pull request.

## Checks

Run what the CI runs before opening a pull request:

```bash
bun run check --stories   # lint, types, tests and build
(cd examples/music-streaming-service && bun run test:e2e)
```

`bun run check` prints one line per check and the output of those that fail.
Without `--stories`, it leaves out the stories, which take minutes.

When the rendering may have changed, run the visual tests in the CI's
Playwright image, from `apps/storybook`:

```bash
bun run test:visual:docker      # compare with the baselines
bun run test:visual:docker -u   # update them after an intended change
```

Commit the updated `__screenshots__` with the change.

## Commits

The `commit-msg` hook enforces [Conventional Commits](https://www.conventionalcommits.org):

```
feat(components): add the Pagination component
fix(design-tokens): raise the contrast of the muted text in dark mode
```

The `pre-commit` hook formats the staged files with Biome and checks the
dependency versions with Syncpack when a `package.json` changes.

## Changesets

Every change to a package (`packages/*`) needs a changeset:

```bash
bun run changeset
```

Pick the packages and the bump, and describe the change for the changelog. A
breaking change, such as a removed or renamed token, is `major`; before 1.0.0 it
is `minor`, with a sentence starting with "Breaking:". Do not run
`bun run version-packages`: versions are bumped when a release is prepared.

Changes to the tooling and the workspace setup go in the root
`CHANGELOG.md`; changes to Storybook in `apps/storybook/CHANGELOG.md`.

## Pull requests

- Keep a pull request focused on one change.
- Describe what changed and why, and how you checked it.
- The CI runs the lint, type, unit, story, visual and build checks, validates
  the commit messages, and reports the design token diff.
- It leaves out what a pull request cannot affect: only the first checks for the
  documentation, no story nor screenshot without a change to what they show. The
  `plan` job of `ci.yml` decides; `main` always runs everything.

## Releases

A release is a tag on `main`: `v0.2.0` names the state of the whole repository.
The packages share that version (`fixed` in `.changeset/config.json`), even those
that did not change. They are not published to npm.

Versions follow [Semantic Versioning](https://semver.org). The changesets choose
the next one: the highest bump among them.

### Prepare

1. Start from an up-to-date `main` whose CI passed, and read what is pending:

   ```bash
   git switch main && git pull
   bunx changeset status --verbose
   ```

2. On a branch named after the version, apply the changesets. This bumps the
   packages, writes their changelogs and deletes the changesets:

   ```bash
   git switch -c release/v0.2.0
   bun run version-packages
   ```

3. Set the same version in the root `package.json`. In the hand-written
   changelogs (root, `apps/*`, `examples/*`), rename `[Unreleased]` to
   `[0.2.0] - YYYY-MM-DD` and add an empty `[Unreleased]` above it.
   Leave the one of the CLI, which [has its own version](#release-the-cli). <!-- template:only repository -->
4. Read the changelogs as someone who upgrades: breaking changes first, each with
   what to do.
5. Commit as `chore(release): v0.2.0`, and open a pull request against `main`.

### Tag

Once the pull request is merged and the CI of `main` passed, tag that commit:

```bash
git switch main && git pull
git tag -a v0.2.0 -m "v0.2.0"
git push origin v0.2.0
```

Then create the GitHub release from the tag, with the main changes of the
changelogs. Never move or reuse a pushed tag: fix it with the next patch.

### Use and compare

<!-- template:if repository -->
Start a project from a version, from a clone with the tags:

```bash
git switch --detach v0.2.0 && bun install
bun run template ../my-project --author "Ada Lovelace" --email ada@example.com
```
<!-- template:end -->

Compare two versions, from a clone with the tags:

```bash
git diff v0.1.0 v0.2.0 -- packages
```

or at `https://github.com/guillaumecatel/guillaumecatel/compare/v0.1.0...v0.2.0`.
`packages/design-tokens/scripts/diff-tokens.ts` lists the tokens added, removed
and changed between two builds.

### Fix a released version

When `main` already holds changes that are not ready, branch from the tag
(`git switch -c fix/<topic> v0.2.0`), add the fix and its `patch` changeset, then
prepare and tag `v0.2.1` from that branch. Merge it into `main` afterwards.

<!-- template:if repository -->
### Release the CLI

`apps/cli` is the only package published to npm. It has its own version, without
a changeset nor a tag:

1. On a branch, set the version in `apps/cli/package.json`, run `bun install`, and
   date the `[Unreleased]` section of `apps/cli/CHANGELOG.md`. Commit as
   `chore(cli): prepare the <version> release`.
2. Once it is merged and the CI of `main` passed, publish from `main`:

   ```bash
   cd apps/cli && npm publish --tag beta   # without --tag for a stable version
   ```

3. `bunx guillaumecatel` takes the `latest` tag. Until a stable version is out,
   move it to the new beta:

   ```bash
   npm dist-tag add guillaumecatel@<version> latest
   ```

The published CLI downloads the last [version](#releases) of the template, the
highest tag: what changes in the template reaches it once tagged, what changes
in `apps/cli` once published. `scripts/template` runs with every later CLI: keep
its options, and add the new ones to what `--list` gives.
<!-- template:end -->

## Reference

### Project structure

```
.
├── .agents/skills/          # Third-party agent skills, pinned in skills-lock.json
├── .claude/skills           # Link to .agents/skills for Claude Code
├── apps/
│   ├── cli/                 # bunx guillaumecatel: card in the terminal, project creation
│   ├── figma-plugin/        # Figma plugin: variables, styles and components from the tokens
│   └── storybook/           # Token and component documentation, tests in every scheme
├── examples/
│   └── music-streaming-service/ # Astro app built only from the design system components
├── packages/
│   ├── svelte/              # Svelte 5 component library built on Ark UI (internal)
│   ├── recipes/             # Tailwind recipes of the components, for any framework
│   ├── design-tokens/       # DTCG design tokens (CSS, Tailwind, JS)
│   ├── fonts/               # Font files, @font-face stylesheets and manifest
│   ├── motion/              # Animations and timelines for any framework, on anime.js
│   └── tsconfigs/           # Shared TypeScript configurations
├── scripts/
│   └── template/            # Creates a project from this repository (see Template)
├── turbo/
│   └── generators/          # Turborepo generators and Handlebars templates
│       ├── svelte-component.ts      # Ark UI component wrapper generator
│       └── templates/
│           ├── shared/              # Files common to every workspace (README, LICENSE, CHANGELOG)
│           └── typescript-package/  # TypeScript package template
├── ROADMAP.md               # What comes next, in order
├── AGENTS.md                # Instructions for AI coding agents (imported by CLAUDE.md)
├── biome.json               # Linter / formatter configuration
├── commitlint.config.ts     # Conventional Commits rules
├── knip.ts                  # What Knip cannot see: entries, dependencies used from CSS
├── lefthook.yml             # Git hooks
├── meta.json                # Project metadata (scope, author, license...) used by generators
├── patches/                 # Bun patches of third-party packages (see below)
├── template.config.ts       # What a project created from here takes
├── syncpack.config.ts       # Dependency version consistency rules
├── tsconfig.json            # Root TypeScript configuration
└── turbo.json               # Turborepo pipeline
```

### Scaffolding with generators

Create a new workspace interactively:

```bash
bun gen
```

This runs `turbo gen` and then `bun install` so the new workspace is linked right away.

Available generators:

| Generator            | Description                                                                              |
| -------------------- | ---------------------------------------------------------------------------------------- |
| `typescript-package` | A TypeScript library with build config, `bunfig.toml` and a test setup                   |
| `svelte-component`   | An Ark UI component wrapped in `@guillaumecatel/svelte`, its recipe and a story skeleton |

Every workspace generated by `typescript-package` ships with a `README.md`, a `LICENSE` and a `CHANGELOG.md`, built from the shared templates and the values in `meta.json`.

### TypeScript

The shared presets are described in
[packages/tsconfigs](./packages/tsconfigs/README.md). TypeScript 7 (native)
checks the root; the workspaces stay on TypeScript 6, whose JavaScript API
`svelte-check` needs. Syncpack enforces both versions.

### Scripts

All scripts are run from the repository root.

| Script                     | Description                                              |
| -------------------------- | -------------------------------------------------------- |
| `bun run build`            | Build all workspaces                                     |
| `bun run dev`              | Start development tasks                                  |
| `bun run test`             | Run all tests                                            |
| `bun run test:unit`        | Run all tests but the stories                            |
| `bun run check`            | Every check but the stories, and only what fails         |
| `bun run check:i18n`       | Check translations and message usage                     |
| `bun run typecheck`        | Type-check all workspaces                                |
| `bun run lint`             | Lint with Biome                                          |
| `bun run lint:fix`         | Lint and apply fixes                                     |
| `bun run format`           | Check formatting (Biome and Syncpack)                    |
| `bun run format:fix`       | Apply formatting (Biome and Syncpack)                    |
| `bun run knip`             | Unused files, dependencies and exports (Knip)            |
| `bun run gen`              | Run a generator, then install                            |
| `bun run template`         | Create a project (see [Template](#template))             | <!-- template:only repository --> |
| `bun run cli`              | Run the CLI from its source                              | <!-- template:only repository --> |
| `bun run clean`            | Remove build caches and `node_modules`                   |
| `bun run changeset`        | Describe a change for the next release                   |
| `bun run version-packages` | Apply the changesets: bump versions and write changelogs |
| `bun run nuke`             | `clean` and remove the lockfile                          |

`check:i18n` fails on missing or inconsistent translations. Its unused-message
analysis is currently incomplete where source usages cannot be resolved.

`knip` fails on an unused file or dependency, an unlisted one or an import that
does not resolve. An unused export is a warning: a project takes the whole design
system, and may use only a part of it. What Knip cannot follow (a CLI config, a
package used from CSS) is declared in `knip.ts`, with the reason.

`lint` warns on a function whose cognitive complexity passes 15
(`noExcessiveCognitiveComplexity`): split it when you change it, and add none.

### Tests

| Command                                                | What it checks                                                           |
| ------------------------------------------------------ | ------------------------------------------------------------------------ |
| `bun run test`                                         | Unit, style and Storybook tests through Turborepo                        |
| `bun run test:unit`                                    | The same without the stories, as in the CI's first job                   |
| `bun run test:root`                                    | Tests of the generators, the template and the coverage badges            |
| `packages/*`: `bun test`                               | Unit tests of the build scripts (`scripts/lib`), 90 % coverage threshold |
| `packages/design-tokens`: `bun run check`              | Terrazzo lint, token architecture and WCAG 2.2 AA contrast               |
| `packages/recipes`: `bun run check:styles`             | Classes compile against the token theme and only use tokens              |
| `packages/fonts`: `bun test`                           | Declared font files exist, weight axes match the files, CSS generation   |
| `packages/motion`: `bun test`                          | Reading of the tokens; the animations are tested by their stories        |
| `apps/storybook`: `bun run test`                       | Play functions and axe checks of every story in every scheme, coverage   |
| `apps/storybook`: `bun run test:visual:docker`         | Screenshots against the Linux baselines, in the CI's Playwright image    |
| `examples/music-streaming-service`: `bun run test:e2e` | Production offline and clipboard journeys in Chromium (build first)      | <!-- template:only part:tonal --> |

`bun run typecheck` checks every workspace, then the root configs and the
generators (`typecheck:root`, TypeScript 7), which belong to no workspace.

Visual baselines are generated in Docker so they match the CI whatever your OS:
run `bun run test:visual:docker -u` in `apps/storybook` after an intended
visual change and commit the updated `__screenshots__`.

### Coverage

| Workspace                                                                            | Line coverage                                                                                                                              |
| ------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------ |
| [Design tokens](packages/design-tokens) — tested build helpers                       | ![Design tokens unit coverage](https://raw.githubusercontent.com/guillaumecatel/guillaumecatel/badges/coverage-badges/design-tokens.svg)   |
| [Fonts](packages/fonts) — tested code                                                | ![Fonts unit coverage](https://raw.githubusercontent.com/guillaumecatel/guillaumecatel/badges/coverage-badges/fonts.svg)                   |
| [Motion](packages/motion) — reading of the tokens                                    | ![Motion unit coverage](https://raw.githubusercontent.com/guillaumecatel/guillaumecatel/badges/coverage-badges/motion.svg)                 |
| [Recipes](packages/recipes) — style rules and helpers                                | ![Recipes unit coverage](https://raw.githubusercontent.com/guillaumecatel/guillaumecatel/badges/coverage-badges/recipes.svg)               |
| [Svelte](packages/svelte) — components exercised by Storybook                        | ![Svelte component coverage](https://raw.githubusercontent.com/guillaumecatel/guillaumecatel/badges/coverage-badges/svelte-components.svg) |
| [Svelte](packages/svelte) — tested scripts                                           | ![Svelte unit coverage](https://raw.githubusercontent.com/guillaumecatel/guillaumecatel/badges/coverage-badges/svelte-unit.svg)            |
| [Storybook](apps/storybook) — coverage of Svelte components, not of Storybook itself | ![Svelte component coverage](https://raw.githubusercontent.com/guillaumecatel/guillaumecatel/badges/coverage-badges/svelte-components.svg) |
| [Tonal](examples/music-streaming-service) — loaded code in Bun unit tests            | ![Tonal unit coverage](https://raw.githubusercontent.com/guillaumecatel/guillaumecatel/badges/coverage-badges/tonal.svg)                   | <!-- template:only part:tonal -->        |
| [Figma plugin](apps/figma-plugin) — loaded code in Bun unit tests                    | ![Figma plugin unit coverage](https://raw.githubusercontent.com/guillaumecatel/guillaumecatel/badges/coverage-badges/figma-plugin.svg)     | <!-- template:only part:figma-plugin --> |
| [TypeScript configs](packages/tsconfigs) — configuration only                        | Not applicable                                                                                                                             |

Badges show the line coverage from the latest successful CI on `main`, and
appear after its first publication to the `badges` branch. Bun measures only
files loaded by the tests: these figures do not represent unimported files.
Badges use covered lines divided by total lines in LCOV; Bun's console summary
instead averages per-file percentages, so its number can differ.
Coverage is not a measure of visual, accessibility or end-to-end test completeness.

The CI publishes only the generated SVGs, never the detailed reports, to the
`badges` branch. Publishing requires Actions to have permission to write that
branch. Raw badge URLs require a publicly readable repository; private
repositories need an authenticated badge host. GitHub may cache badge images.

<!-- template:if repository -->
### Template

A project takes the design system, Storybook and the tooling of this repository
under its own names:

```bash
bun run template ../my-project --author "Ada Lovelace" --email ada@example.com \
  --locales fr,en --themes mondrian --without tonal,figma-plugin
```

The first language is the base one, the first theme the default one. Run the
command without arguments for every option. The project installs, then passes the
checks of the CI; the `template` job creates two of them on every run.

- **What it takes**: every file of Git, except those `template.config.ts` keeps
  here or ties to a part, a theme or a language.
- **Names**: those of `meta.json` are replaced everywhere, and the project gets
  its own `meta.json`, which the generators read. Its `template` key records the
  version and the choices, to update the project later.
- **Blocks**: a comment marks what depends on a choice in a shared file, between
  `template:if <condition>` and `template:end`, or at the end of a line with
  `template:only <condition>`. The conditions are `part:<name>`,
  `theme:<name>`, `locale:<name>`, `themes:all` and `repository` (never in a
  project). Prefer code that reads the list of themes or languages.
- **Written for the project**: its README (`scripts/template/files`) and empty
  changelogs. The MIT notices stay, under the one of the project.
<!-- template:end -->

### Dependency updates

Every version is exact and the GitHub Actions are pinned by commit SHA:
[Dependabot](.github/dependabot.yml) opens weekly, grouped update pull
requests. Two updates need a manual step, which the CI flags:

- **Storybook** (`@storybook/svelte`, installed by `@storybook/svelte-vite`):
  regenerate the patch for the new version (`bun patch`).
- **Playwright**: keep the `playwright` of Storybook and the `@playwright/test` of
  the applications aligned (the CI runs the browsers in the image of that
  version), then regenerate the baselines with `test:visual:docker -u`.

### Vulnerable dependencies

`audit.yml` runs `bun audit` every Monday and on each change of the lockfile,
and fails on an alert of moderate severity or more. It is apart from `ci.yml`,
so that an alert published overnight blocks no other change.

Update the package at fault, or the one that brings it (`bun pm why <name>`).
When that one has no fixed version yet, `overrides` in the root `package.json`
forces it: check that what uses it still works, and remove the line once it is
no longer needed. Dependabot may not update these:

- `css-select` and `css-what`: brought by `svgo`, itself by Astro

### Patched dependencies

`patches/` holds [Bun patches](https://bun.sh/docs/install/patch), applied on
install and pinned to exact versions (Syncpack and `patchedDependencies` must
be updated together):

- `@storybook/svelte`: component docgen reads the published types of the
  components in `node_modules` (`.svelte.d.ts`) instead of their source, or the
  props inherited from Ark UI are missing from the docs; it also keeps them when
  a component has more than 30

### AI agents

[`AGENTS.md`](./AGENTS.md) gives coding agents the conventions of the
repository; `CLAUDE.md` imports it for Claude Code. Agent skills for the stack
(Svelte, Tailwind, Vite, Storybook, Vitest, Turborepo, Biome, Changesets,
Paraglide, Astro, accessibility, review) live in `.agents/skills`, pinned by
commit and hash in `skills-lock.json`. Biome ignores them; when one disagrees
with the repository conventions, the repository wins.

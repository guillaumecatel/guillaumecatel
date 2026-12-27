# Changelog

All notable changes to the monorepo (tooling, CI, workspace setup) are
documented in this file. Changes to the packages are versioned with
Changesets: see `.changeset/` and the `CHANGELOG.md` of each package.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [0.2.0] - 2026-12-27

### Added

- `audit.yml` looks for known vulnerabilities in the dependencies (`bun audit`),
  every Monday and on each change of the lockfile
- Knip (`bun run knip`, in `bun run check` and the CI): unused files,
  dependencies and exports across the workspaces, configured in `knip.ts`. It
  removed two Terrazzo packages nothing imported
- Biome warns on a function whose cognitive complexity passes 15
  (`noExcessiveCognitiveComplexity`)

### Changed

- The looks of the components are in a package of their own, `packages/recipes`,
  that a library for another framework can read. `bun run gen` writes the recipe of
  a new component there
- The report of the token changes in a pull request names the recipes that read each
  token: it only read the shared ones
- Biome orders the imports in five blocks: external packages, `@guillaumecatel/*`,
  the aliases `#/…`, relative paths, stylesheets. VS Code only runs Biome on save,
  no longer the organizers of TypeScript, Astro and Svelte
- A project created from the template no longer takes the theme editor of
  Storybook, its engine nor its dependency: it stays in this repository. The
  README of the project says how to make a theme by hand, and where the editor is

### Fixed

- The nine alerts of `bun audit`, two of them high, all brought by `svgo`:
  `overrides` forces the fixed versions of `css-select` and `css-what`
- `bun run check:i18n` and the messages no longer need the network: the two inlang
  plugins are development dependencies, no longer files of a CDN that a job could
  fail to download

## [0.1.1] - 2026-12-16

### Added

- `bun run template --version`: the tag of a downloaded template, kept in the
  `meta.json` of the project. `--list` gives the options of the command
- `bun run check` runs the lint, type, test and build checks and only prints what
  fails. `--stories` adds the stories in every variant

### Changed

- The CI runs the browsers in the Playwright image, instead of installing them in
  each job, which could take minutes. The image follows the version of the
  `package.json`
- A pull request only runs the checks its changes can affect, and the unit tests
  stop after 4 minutes
- `bun run typecheck` no longer prints hundreds of lines on `@astrojs/svelte` nor
  the hints of the generated files
- Updated Playwright to 1.66.0, Svelte to 5.61.0, Astro to 7.5.1 and Biome to 2.6.11,
  which formats some union types on one line

### Removed

- 9 agent skills: duplicates, general methods, and tools this repository does not
  use

## [0.1.0] - 2026-12-16

### Added

- The CI tests the CLI with the oldest version of Bun it accepts
- `apps/cli`: `bunx guillaumecatel`, a card in the terminal which also creates
  projects. It stays out of them, and the root package is now named
  `@guillaumecatel/monorepo`
- `bun run template` creates a project from this repository: its own names, README
  and `meta.json`, the languages, themes and parts it chooses.
  `template.config.ts` lists what it takes, and a CI job checks two projects
- A rule on licenses in `CONTRIBUTING.md` and `AGENTS.md`: what can enter the
  repository, and what is linked or downloaded instead
- The release process in `CONTRIBUTING.md`: one tag and one version for the
  repository and its packages
- Docker images of Storybook and Tonal, built on every CI run and pushed to the
  GitHub registry (`ghcr.io`) from `main`
- The main design decisions, the three themes and the Storybook in the README
- A screenshot of each example in the README
- `ROADMAP.md`: the goal of the repository and its next phases
- Coverage badges generated from test reports and published by CI after a
  successful `main` run, with their scope listed in the READMEs
- Bun workspaces monorepo (`apps/*`, `packages/*`) with Turborepo pipeline
- Biome for linting and formatting
- Lefthook git hooks:
  - `pre-commit`: Biome (with auto-fix) on staged files, Syncpack when a `package.json` changes
  - `commit-msg`: Commitlint with Conventional Commits
- Syncpack configuration to keep dependency versions consistent across workspaces
- `@guillaumecatel/tsconfigs` package with `base` and `bun-library` presets
- Turborepo generator with a `typescript-package` template and shared templates (README, LICENSE, CHANGELOG)
- `meta.json` holding project metadata (scope, author, license) used by generators
- Root scripts: `build`, `dev`, `test`, `typecheck`, `lint`, `format`, `gen`, `clean`, `nuke`
- README documenting setup, generators, scripts and git workflow
- MIT license
- `@guillaumecatel/svelte`: Svelte 5 component library wrapping Ark UI components and the `portal` utility
- Storybook app documenting every component, with interaction tests and blocking accessibility checks
- Turborepo generator with a `svelte-component` template, wrapping an Ark UI component following the library conventions
- `apps/figma-plugin` workspace: a Figma plugin syncing the design tokens into variables and styles, and generating components bound to them

- Token-driven design system:
  - `@guillaumecatel/design-tokens`: primitive, semantic and component tokens; themes, light and dark modes, contrasts, density and motion applied with data attributes; strict Tailwind theme; WCAG 2.2 AA contrast and architecture checks at build time; token diff script
  - `@guillaumecatel/svelte`: every component styled from the tokens, with `size`, `tone` and `variant` props, shared recipes, a style checker, and new primitives (`button`, `input`, `textarea`, `badge`, `card`, `text`, `heading`, `icon`, `spinner`, `separator`)
  - Storybook: theme, mode, contrast, density and motion toolbar, side-by-side modes, Foundations documentation pages, tests in every scheme, visual regression project
- CI job reporting the design token diff of every pull request
- Changesets to version the packages
- CI workflow: lint, typecheck, tests and build; visual regression tests in the
  Playwright image; commit messages; Playwright browsers cached per version
- Dependabot for npm dependencies and GitHub Actions, grouped by ecosystem
- `@guillaumecatel/tsconfigs` presets `bun`, `node` and `svelte`, used by every
  workspace and the root
- `@guillaumecatel/fonts`: font files, `@font-face` stylesheets and a typed
  manifest of the families
- AI agent support: `AGENTS.md` (imported by `CLAUDE.md`) and agent skills for
  the stack in `.agents/skills`, pinned in `skills-lock.json` and ignored by
  Biome
- `CONTRIBUTING.md`, `CODE_OF_CONDUCT.md` (Contributor Covenant 2.1) and
  `SECURITY.md`
- Unit tests of the build scripts and of the generators with coverage
  thresholds; root `typecheck:root` and `test:root` scripts

### Changed

- Turborepo runs the tasks again when the translations, the languages or the
  patches change: it served them from its cache
- Dependabot leaves `web-tree-sitter` at the version OpenTUI asks for, and
  Playwright out of the grouped updates
- A theme is an identity (`data-theme`: `bauhaus`, `cherry-blossom`) with a light and a dark
  mode (`data-mode`), each in standard, high and low contrast (`data-contrast`).
  It replaces the former `theme` (light, dark, high contrast) and `brand`
- The default theme is named `bauhaus`, mostly monochrome; each theme sets the
  ink of its actions, apart from its accent color (acid green for `bauhaus`)
- The project is renamed from First Commit to `guillaumecatel`, and the package
  scope from `@first-commit` to `@guillaumecatel`
- One typeface for the project, Instrument Sans (SIL Open Font License); Geist
  Mono is for code only, and the `cherry-blossom` theme has its own, Geist
- The technical reference (structure, scripts, tests, updates) moves from the
  README to `CONTRIBUTING.md`
- README rewritten around the purpose of the repository: what it contains, how
  a brand changes it, its principles
- The CI runs its jobs in parallel: lint, types and unit tests; the stories,
  split between five machines; the build and the browser tests; the screenshots
- CI checks translations and runs the example app's browser tests
- The `test` task now builds workspace dependencies first, so tests run on a clean checkout
- The Storybook app is renamed `@guillaumecatel/storybook` (it clashed with the `storybook` dependency)
- The `svelte-component` generator adds a `size` variant, reactive styles context and an accessibility checklist
- Dependencies are pinned to exact versions and GitHub Actions to commit SHAs
- `@guillaumecatel/svelte` is internal: no build step, exports point to the sources
- The generated packages pass `syncpack lint`
- Biome no longer formats `.changeset/*.md` (it broke their front matter)
- `nuke` no longer fails without a lockfile

[Unreleased]: https://github.com/guillaumecatel/guillaumecatel/compare/v0.2.0...main
[0.2.0]: https://github.com/guillaumecatel/guillaumecatel/compare/v0.1.1...v0.2.0
[0.1.1]: https://github.com/guillaumecatel/guillaumecatel/compare/v0.1.0...v0.1.1
[0.1.0]: https://github.com/guillaumecatel/guillaumecatel/releases/tag/v0.1.0

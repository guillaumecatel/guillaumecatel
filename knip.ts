import type { KnipConfig } from 'knip'

/**
 * The messages Paraglide generates (not in Git): the CI compiles them with the
 * types, after Knip.
 */
const MESSAGES = /\/(translations|messages)\/(messages|runtime|server)(\.js)?$/

/**
 * Unused files, exports and dependencies (`bun run knip`). Knip follows the
 * imports from the entries of each workspace; what it cannot see is declared
 * here, each time with the reason.
 */
const config: KnipConfig = {
  // A project takes the whole design system and may use only a part of it: an
  // export nothing imports is not an error there.
  rules: { exports: 'warn', types: 'warn', duplicates: 'warn' },
  // A type that shapes an exported one is part of the API even when no file
  // imports it by name.
  ignoreExportsUsedInFile: { interface: true, type: true },
  workspaces: {
    '.': {
      // The generator resolves Ark UI from `packages/svelte`, and runs the
      // script of that package in its folder.
      ignoreDependencies: [
        '@ark-ui/svelte',
        // Loaded by their path in `project.inlang/settings.json`.
        '@inlang/plugin-m-function-matcher',
        '@inlang/plugin-message-format',
      ],
      ignoreUnresolved: ['scripts/sync-exports.ts'],
    },
    'apps/storybook': {
      entry: ['svelte.config.ts'],
      // The source of a code sample shown in `Layout/Shell`, not an import.
      ignoreUnresolved: ['./queue', MESSAGES],
      ignoreDependencies: [
        // The MDX pages of the docs render with React.
        'react-dom',
        '@types/react-dom',
        // Without the example screens, only Tailwind reads it (`@source` in
        // `src/styles/preview.css`).
        '@guillaumecatel/recipes',
      ],
    },
    // template:if part:tonal
    'examples/music-streaming-service': {
      // Read by Tailwind only (`@source` in `src/styles/global.css`).
      ignoreDependencies: ['@guillaumecatel/recipes'],
      ignoreUnresolved: [MESSAGES],
    },
    // template:end
    'packages/design-tokens': {
      // The Terrazzo CLI (`tz build`) loads its config and, through it, the
      // plugins, which read the Tailwind template.
      entry: ['terrazzo.config.ts', 'src/tailwind.template.css'],
      // The types it generates (`dist/tokens.d.ts`, not in Git) import them.
      ignoreDependencies: ['@terrazzo/token-types'],
    },
  },
}

export default config

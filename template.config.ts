/**
 * What a project created from this repository takes, and what stays here.
 * `scripts/template` reads it: see "Template" in `CONTRIBUTING.md`.
 *
 * The paths are globs from the root, matched against the files of Git.
 */
export interface TemplateConfig {
  /** Never copied: they belong to this repository. */
  stays: string[]
  /** What a project can leave out, by name. */
  parts: Record<string, { description: string; files: string[] }>
  /** Files that only work with some themes, or with English as base language. */
  needs: { files: string[]; themes?: string[]; baseLocale?: string }[]
  /** Copied as they are: the work of others, under its own license. */
  untouched: string[]
  /** Lines of code blocks and lists, where a comment would show, by part. */
  lines: { file: string; part?: string; starts: string[] }[]
  /** Started again from a blank page. */
  changelogs: string
}

export default {
  stays: [
    // `bunx skills install` downloads the skills of `skills-lock.json`.
    '.agents/**',
    '.changeset/*.md',
    'README.md',
    'ROADMAP.md',
    'apps/cli/**',
    // The theme editor and its engine.
    'apps/storybook/src/stories/ThemeEditor.stories.svelte',
    'apps/storybook/src/theme-editor/**',
    'packages/design-tokens/lib/theme/create.ts',
    'packages/design-tokens/lib/theme/preview.ts',
    'packages/design-tokens/lib/theme/theme.test.ts',
    'packages/design-tokens/lib/theme/tree.ts',
    'packages/design-tokens/plugins/sources.ts',
    'inspirations/**',
    'projects/**',
    'scripts/template/**',
    'template.config.ts',
  ],
  parts: {
    'storybook-examples': {
      description: 'Example screens in Storybook',
      files: ['apps/storybook/src/stories/examples/**'],
    },
    tonal: {
      description: 'Tonal, an example application in Astro and Svelte',
      files: ['examples/music-streaming-service/**'],
    },
    'figma-plugin': {
      description: 'Figma plugin generated from the tokens',
      files: ['apps/figma-plugin/**'],
    },
  },
  needs: [
    {
      // They find the controls by their English name, at the base address.
      files: [
        'examples/music-streaming-service/e2e/entrances.spec.ts',
        'examples/music-streaming-service/e2e/journeys.spec.ts',
        'examples/music-streaming-service/e2e/offline.spec.ts',
        'examples/music-streaming-service/e2e/transitions.spec.ts',
      ],
      baseLocale: 'en',
    },
  ],
  untouched: ['packages/fonts/files/**', 'skills-lock.json'],
  lines: [
    {
      file: 'CONTRIBUTING.md',
      part: 'tonal',
      starts: [
        '(cd examples/music-streaming-service',
        '├── examples/',
        '│   └── music-streaming-service/',
      ],
    },
    {
      file: 'CONTRIBUTING.md',
      part: 'figma-plugin',
      starts: ['│   ├── figma-plugin/'],
    },
    {
      file: 'CONTRIBUTING.md',
      starts: [
        '├── ROADMAP.md',
        '│   ├── cli/',
        '├── scripts/',
        '│   └── template/',
        '├── template.config.ts',
      ],
    },
    {
      file: 'apps/storybook/README.md',
      part: 'storybook-examples',
      starts: ['│   ├── examples/'],
    },
    {
      file: 'apps/storybook/README.md',
      starts: ['│   ├── ThemeEditor.stories.svelte', '├── theme-editor/'],
    },
  ],
  changelogs: '**/CHANGELOG.md',
} satisfies TemplateConfig as TemplateConfig

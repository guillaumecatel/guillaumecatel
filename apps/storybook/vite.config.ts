/// <reference types="vitest/config" />

// https://vite.dev/config/
import path from 'node:path'
import { paraglideVitePlugin } from '@inlang/paraglide-js'
import { storybookTest } from '@storybook/addon-vitest/vitest-plugin'
import { svelte } from '@sveltejs/vite-plugin-svelte'
import tailwindcss from '@tailwindcss/vite'
import { playwright } from '@vitest/browser-playwright'
import { defineConfig } from 'vite'

import { modifiers, schemes } from '@guillaumecatel/design-tokens/modifiers'

import i18n from '../../project.inlang/settings.json' with { type: 'json' }

/** What a run of the stories changes from the defaults. */
interface Variant {
  name: string
  /** Globals of the toolbar: theme, mode, density, locale, viewport… */
  globals: Record<string, unknown>
  /** Stories left out, by tag. */
  exclude?: string[]
}

/**
 * Every story runs once per scheme (mode and contrast): the play functions and
 * the accessibility checks (contrast included) must pass in all of them.
 */
const SCHEMES: Variant[] = schemes.map(({ name, mode, contrast }) => ({
  name,
  globals: { mode, contrast },
}))
/** Low contrast only softens the standard one: no screenshots of its own. */
const VISUAL_SCHEMES = SCHEMES.filter(
  ({ globals }) => globals.contrast !== 'low',
)
/** The default theme, then the two others to test (the same when missing). */
const [base = '', second = base, third = second] =
  modifiers.find(({ name }) => name === 'theme')?.contexts ?? []
/** Stories whose play function reads content that is not translated. */
const UNTRANSLATED = 'english'
/**
 * The other choices, two at a time: the themes, the compact density, a phone
 * and the right-to-left direction, without running every combination.
 */
const VARIANTS: Variant[] = [
  {
    name: `${second}-phone`,
    // 320px wide: the width of the reflow criterion (WCAG 2.2, 1.4.10).
    globals: {
      theme: second,
      viewport: { value: 'mobile1', isRotated: false },
    },
    // `wide`: its play function checks the layout of a wide screen.
    exclude: ['wide'],
  },
  {
    name: `${third}-compact`,
    globals: { theme: third, mode: 'dark', density: 'compact' },
  },
  // From right to left, when the project has Arabic.
  ...(i18n.locales.includes('ar')
    ? [{ name: 'arabic', globals: { locale: 'ar' }, exclude: [UNTRANSLATED] }]
    : []),
]

/** Storybook test project of one variant (`visual` also compares screenshots). */
const storybookProject = (
  { name, globals, exclude = [] }: Variant,
  visual = false,
) => ({
  extends: true as const,
  plugins: [
    // The plugin will run tests for the stories defined in your Storybook config
    // See options at: https://storybook.js.org/docs/next/writing-tests/integrations/vitest-addon#storybooktest
    storybookTest({
      configDir: path.join(import.meta.dirname, '.storybook'),
      // Screenshots are taken of the stories tagged `visual` only.
      tags: {
        include: [visual ? 'visual' : 'test'],
        exclude:
          i18n.baseLocale === 'en' ? exclude : [...exclude, UNTRANSLATED],
      },
    }),
  ],
  define: {
    'import.meta.env.STORYBOOK_VARIANT': JSON.stringify(name),
    'import.meta.env.STORYBOOK_GLOBALS': JSON.stringify(
      JSON.stringify({ ...globals, motion: 'reduced' }),
    ),
  },
  test: {
    name: [visual ? 'visual' : 'storybook', name === 'light' ? '' : name]
      .filter(Boolean)
      .join(':'),
    setupFiles: visual ? ['./.storybook/vitest.visual-setup.ts'] : [],
    ...(visual && { testTimeout: 40_000, hookTimeout: 40_000 }),
    browser: {
      // The Storybook plugin forbids the browser to write files by default: the
      // screenshots need it, for the new baselines and the images of a failure.
      ...(visual && { api: { allowWrite: true } }),
      enabled: true,
      headless: true,
      provider: playwright({}),
      instances: [{ browser: 'chromium' as const }],
      viewport: { width: 1024, height: 768 },
      expect: {
        toMatchScreenshot: {
          comparatorName: 'pixelmatch' as const,
          comparatorOptions: { allowedMismatchedPixelRatio: 0.01 },
        },
      },
    },
  },
})

// More info at: https://storybook.js.org/docs/next/writing-tests/integrations/vitest-addon
export default defineConfig({
  plugins: [
    svelte(),
    tailwindcss(),
    // Compiles the messages of `translations/` (same options as `bun run i18n`,
    // which typecheck runs first). The Storybook toolbar sets the locale: no
    // cookie, the global variable holds it.
    paraglideVitePlugin({
      project: '../../project.inlang',
      outdir: './src/translations',
      strategy: ['globalVariable', 'baseLocale'],
    }),
  ],
  test: {
    // Coverage of the components and their recipes by the stories' play functions.
    coverage: {
      provider: 'v8',
      // The libraries live outside this app.
      allowExternal: true,
      include: [
        '../../packages/svelte/src/**/*.{ts,svelte}',
        '../../packages/recipes/{src,lib}/**/*.ts',
      ],
      reporter: ['text-summary', 'html', 'lcovonly'],
      // Just under the current coverage: a drop fails the run.
      thresholds: { lines: 80, statements: 80, functions: 78 },
    },
    projects: [
      ...[...SCHEMES, ...VARIANTS].map((variant) => storybookProject(variant)),
      // Visual regression: `bun run test:visual` (`-u` to update baselines).
      ...[...VISUAL_SCHEMES, ...VARIANTS].map((variant) =>
        storybookProject(variant, true),
      ),
    ],
  },
})

/// <reference types="vitest/config" />

// https://vite.dev/config/
import path from 'node:path'
import { schemes } from '@guillaumecatel/design-tokens/modifiers'
import { paraglideVitePlugin } from '@inlang/paraglide-js'
import { storybookTest } from '@storybook/addon-vitest/vitest-plugin'
import { svelte } from '@sveltejs/vite-plugin-svelte'
import tailwindcss from '@tailwindcss/vite'
import { playwright } from '@vitest/browser-playwright'
import { defineConfig } from 'vite'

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
/**
 * The other choices, two at a time: the themes, the compact density, a phone
 * and the right-to-left direction, without running every combination.
 */
const VARIANTS: Variant[] = [
  {
    name: 'cherry-blossom-phone',
    // 320px wide: the width of the reflow criterion (WCAG 2.2, 1.4.10).
    globals: {
      theme: 'cherry-blossom',
      viewport: { value: 'mobile1', isRotated: false },
    },
    // `wide`: its play function checks the layout of a wide screen.
    exclude: ['wide'],
  },
  {
    name: 'mondrian-compact',
    globals: { theme: 'mondrian', mode: 'dark', density: 'compact' },
  },
  // `english`: its play function reads content that is not translated.
  { name: 'arabic', globals: { locale: 'ar' }, exclude: ['english'] },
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
      tags: { include: [visual ? 'visual' : 'test'], exclude },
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
    // Coverage of the component library by the stories' play functions.
    coverage: {
      provider: 'v8',
      // The library lives outside this app.
      allowExternal: true,
      include: ['../../packages/svelte/src/**/*.{ts,svelte}'],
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

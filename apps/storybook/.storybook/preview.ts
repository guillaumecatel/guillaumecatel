import type { Decorator, Preview } from '@storybook/svelte-vite'
import { GLOBALS_UPDATED, SET_GLOBALS } from 'storybook/internal/core-events'
import { addons } from 'storybook/preview-api'

import { defaults, modifiers } from '@guillaumecatel/design-tokens/modifiers'

import {
  baseLocale,
  getTextDirection,
  isLocale,
  type Locale,
  locales,
  setLocale,
} from '../src/translations/runtime.js'
import { ThemedDocsContainer } from './ThemedDocsContainer'
import ThemeRoot from './ThemeRoot.svelte'

import '../src/styles/preview.css'

const languageName = (locale: string) =>
  new Intl.DisplayNames([locale], { type: 'language' }).of(locale) ?? locale

const ICONS: Record<string, string> = {
  theme: 'paintbrush',
  mode: 'mirror',
  contrast: 'contrast',
  density: 'component',
  motion: 'play',
}

/*
 * One toolbar menu per design token modifier, generated from the resolver, so
 * a new theme shows up here without touching Storybook.
 */
const globalTypes: Preview['globalTypes'] = {
  ...Object.fromEntries(
    modifiers.map((modifier) => [
      modifier.name,
      {
        description: modifier.description,
        toolbar: {
          title: modifier.name.charAt(0).toUpperCase() + modifier.name.slice(1),
          icon: ICONS[modifier.name],
          items: modifier.contexts.map((context) => ({
            value: context,
            title: context,
          })),
          dynamicTitle: true,
        },
      },
    ]),
  ),
  locale: {
    description:
      'Language of the stories: Paraglide messages, `lang` and text direction',
    toolbar: {
      title: 'Language',
      icon: 'globe',
      // Each language in its own name: English, Français, العربية…
      items: locales.map((locale) => ({
        value: locale,
        title: languageName(locale),
        right: locale,
      })),
      dynamicTitle: true,
    },
  },
  layout: {
    description:
      'Render the story once, or once per mode and contrast side by side',
    toolbar: {
      title: 'Layout',
      icon: 'sidebyside',
      items: [
        { value: 'single', title: 'Single mode' },
        { value: 'schemes', title: 'All modes side by side' },
      ],
      dynamicTitle: true,
    },
  },
}

/*
 * The Vitest projects set `STORYBOOK_GLOBALS` to run every story, with its play
 * function and accessibility checks, in each mode and contrast, then in other
 * themes, density and direction; and with reduced motion, so enter/exit
 * animations do not race the assertions.
 */
const testGlobals: Record<string, unknown> = JSON.parse(
  (import.meta.env.STORYBOOK_GLOBALS as string | undefined) ?? '{}',
)

/*
 * Locale of the toolbar: Paraglide messages (`m.*()` read it when called), and
 * `lang` and `dir` on <html> (`rtl` for Arabic) for the stories and their
 * portalled content. The docs container keeps the docs pages in English, left
 * to right.
 */
const applyLocale = (value: unknown): Locale => {
  const locale = isLocale(value) ? value : baseLocale
  setLocale(locale, { reload: false })
  const root = document.documentElement
  root.lang = locale
  root.dir = getTextDirection(locale)
  return locale
}

/*
 * The decorator themes the stories, but an MDX page without a story never runs
 * it: apply the modifiers on <html> whenever the globals are set or change,
 * so docs pages follow the toolbar too.
 */
const applyModifiers = ({ globals }: { globals: Record<string, string> }) => {
  const root = document.documentElement
  for (const { name, attribute } of modifiers) {
    if (globals[name]) root.setAttribute(attribute, globals[name])
  }
  // Read by the Foundations docs blocks (one column, or one per scheme).
  root.setAttribute('data-docs-layout', globals.layout ?? 'single')
  applyLocale(globals.locale)
}
const channel = addons.getChannel()
channel.on(SET_GLOBALS, applyModifiers)
channel.on(GLOBALS_UPDATED, applyModifiers)

const withTheme: Decorator = (_, context) => ({
  Component: ThemeRoot,
  props: {
    contexts: Object.fromEntries(
      modifiers.map(({ name }) => [name, context.globals[name]]),
    ),
    layout: context.globals.layout ?? 'single',
    // Set before the story renders, so its messages are in this locale.
    locale: applyLocale(context.globals.locale),
  },
})

/*
 * Visual regression (`bun run test:visual`): after its play function, every
 * story tagged `visual` is compared to its baseline screenshot, per variant.
 */
const afterEach: Preview['afterEach'] = async ({ canvasElement, id, tags }) => {
  const matchScreenshot = (
    globalThis as {
      __matchScreenshot?: (
        element: HTMLElement,
        storyId: string,
      ) => Promise<void>
    }
  ).__matchScreenshot
  if (matchScreenshot && tags.includes('visual')) {
    await matchScreenshot(canvasElement, id)
  }
}

const preview: Preview = {
  globalTypes,
  afterEach,
  initialGlobals: {
    ...defaults,
    layout: 'single',
    locale: baseLocale,
    ...testGlobals,
  },
  decorators: [withTheme],
  parameters: {
    docs: {
      container: ThemedDocsContainer,
    },
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },

    a11y: {
      // 'todo' - show a11y violations in the test UI only
      // 'error' - fail CI on a11y violations
      // 'off' - skip a11y checks entirely
      test: 'error',
    },

    options: {
      storySort: {
        order: [
          'Welcome',
          'Theme editor', // template:only repository
          'Foundations',
          [
            'Architecture',
            'Colors',
            'Typography',
            'Spacing & sizes',
            'Radius & elevation',
            'Motion',
            'Component tokens',
          ],
          'Layout',
          ['All', '*'],
          'Components',
          ['All', '*'],
          'Utilities',
          'Motion',
          'Examples',
        ],
      },
    },
  },
}

export default preview

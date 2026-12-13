import { defaults } from '@guillaumecatel/design-tokens/modifiers'

/**
 * The preferences of the member: the choices of the design system (theme, mode,
 * contrast, density, motion), kept in a cookie (`preferences`), so the server
 * sets them on `<html>` (`data-theme`…) and the page shows in them at once.
 * The settings page changes them.
 *
 * `system` (mode, contrast, motion) sets no attribute: the tokens follow the
 * system's preferences (`prefers-color-scheme`, `prefers-contrast`,
 * `prefers-reduced-motion`).
 */
export const PREFERENCES_COOKIE = 'preferences'

/** A year, in seconds. */
export const MAX_AGE = 60 * 60 * 24 * 365

export const THEMES = [
  'bauhaus', // template:only theme:bauhaus
  'cherry-blossom', // template:only theme:cherry-blossom
  'mondrian', // template:only theme:mondrian
] as const
export const MODES = ['system', 'light', 'dark'] as const
/** No `standard`: it is what `system` gives, unless the system asks for more. */
export const CONTRASTS = ['system', 'high', 'low'] as const
export const DENSITIES = ['comfortable', 'compact'] as const
export const MOTIONS = ['system', 'reduced'] as const

export interface Preferences {
  theme: (typeof THEMES)[number]
  mode: (typeof MODES)[number]
  contrast: (typeof CONTRASTS)[number]
  density: (typeof DENSITIES)[number]
  motion: (typeof MOTIONS)[number]
}

export const DEFAULT_PREFERENCES: Preferences = {
  theme: defaults.theme,
  mode: 'system',
  contrast: 'system',
  density: 'comfortable',
  motion: 'system',
}

const CHOICES: { [K in keyof Preferences]: readonly Preferences[K][] } = {
  theme: THEMES,
  mode: MODES,
  contrast: CONTRASTS,
  density: DENSITIES,
  motion: MOTIONS,
}

/** Canvas of each theme (`color.bg.canvas`), for the bar of the browser. */
export const BAR_COLORS: Record<
  Preferences['theme'],
  { light: string; dark: string }
> = {
  bauhaus: { light: '#ffffff', dark: '#000000' }, // template:only theme:bauhaus
  'cherry-blossom': { light: '#fff6f9', dark: '#170d11' }, // template:only theme:cherry-blossom
  mondrian: { light: '#faf8f4', dark: '#0a0a09' }, // template:only theme:mondrian
}

/** Fonts loaded from the start with each theme (`astro.config.ts`). */
export const THEME_FONTS: Record<Preferences['theme'], readonly string[]> = {
  bauhaus: ['--font-instrument-sans'], // template:only theme:bauhaus
  'cherry-blossom': ['--font-geist'], // template:only theme:cherry-blossom
  mondrian: ['--font-instrument-sans', '--font-instrument-serif'], // template:only theme:mondrian
}

const isKey = (key: string): key is keyof Preferences => key in CHOICES

/** `mode:dark,density:compact`: unknown names and values are dropped. */
export const parsePreferences = (value: string | undefined): Preferences => {
  const preferences = { ...DEFAULT_PREFERENCES }
  for (const part of decodeURIComponent(value ?? '').split(',')) {
    const [key = '', choice = ''] = part.split(':')
    if (!isKey(key)) continue
    const choices: readonly string[] = CHOICES[key]
    if (choices.includes(choice)) {
      Object.assign(preferences, { [key]: choice })
    }
  }
  return preferences
}

/** Only what differs from the defaults. */
export const serializePreferences = (preferences: Preferences) =>
  (Object.keys(CHOICES) as (keyof Preferences)[])
    .filter((key) => preferences[key] !== DEFAULT_PREFERENCES[key])
    .map((key) => `${key}:${preferences[key]}`)
    .join(',')

/**
 * The attributes of `<html>`: the theme, whose fonts `global.css` sets, and no
 * other default, so the tokens' own apply (and `system` follows the system).
 */
export const preferenceAttributes = (
  preferences: Preferences,
): Record<`data-${keyof Preferences}`, string | undefined> => ({
  'data-theme': preferences.theme,
  'data-mode': preferences.mode === 'system' ? undefined : preferences.mode,
  'data-contrast':
    preferences.contrast === 'system' ? undefined : preferences.contrast,
  'data-density':
    preferences.density === 'comfortable' ? undefined : preferences.density,
  'data-motion':
    preferences.motion === 'system' ? undefined : preferences.motion,
})

/** The preferences of the request's cookie (`Astro.cookies`). */
export const readPreferences = (cookies: {
  get(name: string): { value: string } | undefined
}) => parsePreferences(cookies.get(PREFERENCES_COOKIE)?.value)

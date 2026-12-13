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

export const THEMES = ['bauhaus', 'cherry-blossom', 'mondrian'] as const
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
  theme: 'bauhaus',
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
  bauhaus: { light: '#ffffff', dark: '#000000' },
  'cherry-blossom': { light: '#fff6f9', dark: '#170d11' },
  mondrian: { light: '#faf8f4', dark: '#0a0a09' },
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
 * The attributes of `<html>`: none for a default, so the tokens' own
 * defaults apply (and `system` follows the system).
 */
export const preferenceAttributes = (
  preferences: Preferences,
): Record<`data-${keyof Preferences}`, string | undefined> => ({
  'data-theme': preferences.theme === 'bauhaus' ? undefined : preferences.theme,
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

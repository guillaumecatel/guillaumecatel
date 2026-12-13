import type { Runtime } from '@inlang/paraglide-js'

import i18n from '../../project.inlang/settings.json' with { type: 'json' }

/** Languages with a prefix: all but the base one (`/`, `/fr`, `/ar`). */
const prefixed = i18n.locales.filter((locale) => locale !== i18n.baseLocale)

export default [
  {
    pattern: '/',
    localized: [
      [i18n.baseLocale, '/'],
      ...prefixed.map((locale) => [locale, `/${locale}`]),
    ],
  },
  {
    pattern: '/:path(.*)?',
    localized: [
      // The prefixed locales first: `/:path` would match `/ar/…` too.
      ...prefixed.map((locale) => [locale, `/${locale}/:path(.*)?`]),
      [i18n.baseLocale, '/:path(.*)?'],
    ],
  },
] as Runtime['urlPatterns']

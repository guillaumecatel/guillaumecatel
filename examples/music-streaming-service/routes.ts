import type { Runtime } from '@inlang/paraglide-js'

export default [
  {
    pattern: '/',
    localized: [
      ['en', '/'],
      ['fr', '/fr'],
      ['ar', '/ar'],
    ],
  },
  {
    pattern: '/:path(.*)?',
    localized: [
      // The prefixed locales first: `/:path` would match `/ar/…` too.
      ['fr', '/fr/:path(.*)?'],
      ['ar', '/ar/:path(.*)?'],
      ['en', '/:path(.*)?'],
    ],
  },
] as Runtime['urlPatterns']

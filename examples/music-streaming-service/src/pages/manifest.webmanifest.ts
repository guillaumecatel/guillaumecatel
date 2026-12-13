import type { APIRoute } from 'astro'

import { CONFIG } from '#/config'

import { getLocale, getTextDirection, localizeHref } from '#/messages/runtime'

export const GET: APIRoute = () => {
  const locale = getLocale()
  const manifest = {
    name: CONFIG.app.name,
    short_name: CONFIG.app.name,
    lang: locale,
    dir: getTextDirection(locale),
    start_url: localizeHref('/', { locale }),
    scope: '/',
    display: 'standalone',
    background_color: '#000000',
    theme_color: '#000000',
    // Acid green waves on black: the whole square, then within the safe zone
    // of the masks (round, squircle) of Android.
    icons: [
      { src: '/icon-192.png', type: 'image/png', sizes: '192x192' },
      { src: '/icon-512.png', type: 'image/png', sizes: '512x512' },
      {
        src: '/icon-maskable-512.png',
        type: 'image/png',
        sizes: '512x512',
        purpose: 'maskable',
      },
    ],
  }
  return new Response(JSON.stringify(manifest), {
    headers: { 'Content-Type': 'application/manifest+json' },
  })
}

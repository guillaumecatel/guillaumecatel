import { defineMiddleware } from 'astro:middleware'

import { BELOW_THE_FOLD, dropOrphanPreloads } from '../lib/server-islands'

/**
 * Removes the preloads of the server islands a page does not fetch, and of
 * those below the fold (see `dropOrphanPreloads`). The page is read whole: its data is fetched before
 * it renders, and its slow parts are server islands, fetched apart.
 */
export default defineMiddleware(async (_context, next) => {
  const response = await next()
  if (!response.headers.get('content-type')?.startsWith('text/html')) {
    return response
  }
  const html = await response.text()
  const headers = new Headers(response.headers)
  headers.delete('content-length')
  return new Response(dropOrphanPreloads(html, BELOW_THE_FOLD), {
    status: response.status,
    statusText: response.statusText,
    headers,
  })
})

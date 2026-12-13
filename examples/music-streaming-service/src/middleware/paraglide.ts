import { defineMiddleware } from 'astro:middleware'

import {
  extractLocaleFromUrl,
  localizeHref,
  localizeUrl,
} from '../messages/runtime'
import { paraglideMiddleware } from '../messages/server'

/** A response under another status (a rewrite answers a 200). */
const withStatus = (response: Response, status: number) =>
  new Response(response.body, { status, headers: response.headers })

/**
 * A server island is fetched at an address without a locale
 * (`/_server-islands/…`): it renders in the locale of the page that fetches
 * it, its referrer.
 */
const inPageLocale = (request: Request) => {
  const url = new URL(request.url)
  const referrer = request.headers.get('referer')
  if (!url.pathname.startsWith('/_server-islands/') || !referrer) return request
  const locale = extractLocaleFromUrl(referrer)
  if (!locale) return request
  return new Request(localizeUrl(url, { locale }), request)
}

/**
 * Renders every page in the locale of its URL. The error pages too: Astro
 * renders them outside the middleware (after a bare 404, or a failure),
 * where no locale is set, so they are rendered here, in the locale's.
 */
export default defineMiddleware((context, next) =>
  paraglideMiddleware(inPageLocale(context.request), async ({ request }) => {
    try {
      const response = await next(request)
      // An album, a playlist… that Deezer does not know.
      if (response.status === 404 && response.body === null) {
        return withStatus(await context.rewrite(localizeHref('/404')), 404)
      }
      return response
    } catch (error) {
      console.error(error)
      context.locals.failed = `${context.url.pathname}${context.url.search}`
      return withStatus(await context.rewrite(localizeHref('/500')), 500)
    }
  }),
)

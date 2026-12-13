/**
 * A fresh preview URL for a track (`{ src }`): the player asks for one when
 * the URL it holds has expired (Deezer signs them for 15 minutes).
 */
import type { APIRoute } from 'astro'

import { getPreview } from '#/lib/catalog/server'

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: {
      'content-type': 'application/json',
      'cache-control': 'private, max-age=60',
    },
  })

export const GET: APIRoute = async ({ params }) => {
  try {
    const src = await getPreview(params.id ?? '')
    return src ? json({ src }) : json({ error: 'Not found' }, 404)
  } catch {
    return json({ error: 'Unavailable' }, 502)
  }
}

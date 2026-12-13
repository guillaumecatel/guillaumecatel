/**
 * A few tracks, artists, albums, playlists and mixes matching `?q=`, as JSON
 * (`SearchResults`): the search field of the header loads them as you type.
 */
import type { APIRoute } from 'astro'

import { search } from '#/lib/catalog/server'
import type { SearchResults } from '#/lib/catalog/types'

const EMPTY: SearchResults = {
  tracks: [],
  artists: [],
  albums: [],
  playlists: [],
  radios: [],
}

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: {
      'content-type': 'application/json',
      // The results hold signed preview URLs: a short cache.
      'cache-control': 'private, max-age=300',
    },
  })

export const GET: APIRoute = async ({ url }) => {
  const query = url.searchParams.get('q')?.trim() ?? ''
  if (!query) return json(EMPTY)
  try {
    return json(await search(query))
  } catch {
    return json({ error: 'Unavailable' }, 502)
  }
}

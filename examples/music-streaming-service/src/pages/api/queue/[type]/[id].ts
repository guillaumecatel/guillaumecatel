/**
 * The tracks of an album, a playlist, an artist (its top tracks) or a radio
 * (new ones each call, so it plays on), as JSON
 * (`CollectionTrack[]`): the play buttons of the cards load them to fill
 * the queue. Deezer is called from the server (it sends no CORS headers),
 * through the catalog cache.
 */
import type { APIRoute } from 'astro'

import { drawRadio, getArtist, getCollection } from '#/lib/catalog/server'
import type { CollectionTrack, MediaType } from '#/lib/catalog/types'

const json = (body: unknown, status = 200, fresh = false) =>
  new Response(JSON.stringify(body), {
    status,
    headers: {
      'content-type': 'application/json',
      // The preview URLs are signed for a while: a short cache. A radio's
      // draw: none, the next one must differ.
      'cache-control': fresh ? 'no-store' : 'private, max-age=300',
    },
  })

const loadTracks = async (
  type: MediaType,
  id: string,
): Promise<CollectionTrack[] | null> => {
  if (type === 'artist') return (await getArtist(id))?.top ?? null
  if (type === 'radio') return drawRadio(id)
  return (await getCollection(type, id))?.tracks ?? null
}

const isMediaType = (type: string | undefined): type is MediaType =>
  type === 'album' ||
  type === 'playlist' ||
  type === 'artist' ||
  type === 'radio'

export const GET: APIRoute = async ({ params }) => {
  const { type, id = '' } = params
  if (!isMediaType(type)) return json({ error: 'Not found' }, 404)
  try {
    const tracks = await loadTracks(type, id)
    return tracks
      ? json(tracks, 200, type === 'radio')
      : json({ error: 'Not found' }, 404)
  } catch {
    return json({ error: 'Unavailable' }, 502)
  }
}

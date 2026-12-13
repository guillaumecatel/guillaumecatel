/**
 * Plays an album, a playlist, an artist (its top tracks) or a radio from a
 * button outside its page (a card, the sidebar): its tracks fetched, those
 * with a preview queued, its source (`{type}/{id}`) remembered, so every
 * button of it shows that it plays.
 */
import { playable } from '#/helpers'
import { fetchTracks } from '#/lib/catalog/client'
import type { MediaType } from '#/lib/catalog/types'
import { play } from '#/lib/stores/player'

export const sourceOf = (type: MediaType, id: string) => `${type}/${id}`

export const playCollection = async (type: MediaType, id: string) => {
  const [first, ...rest] = (await fetchTracks(type, id))
    .filter((track) => track.src)
    .map(playable)
  if (first) play(first, rest, sourceOf(type, id))
}

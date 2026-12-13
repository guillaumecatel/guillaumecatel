import type { CollectionTrack } from '#/lib/catalog/types'
import type { Track } from '#/lib/stores/player'

export const sleep = (ms: number) =>
  new Promise((resolve) => setTimeout(resolve, ms))

/** A track of a collection, as the player plays it. */
export const playable = (track: CollectionTrack): Track => ({
  id: track.id,
  title: track.title,
  description: track.artist,
  artistId: track.artistId,
  cover: track.cover,
  src: track.src,
})

/**
 * A radio plays on: when its queue runs low, the player draws more of its
 * tracks (`/api/queue/radio/{id}`, new ones each time) and adds them.
 *
 * In the browser only.
 */
import { playable } from '#/helpers'
import { fetchTracks } from '#/lib/catalog/client'
import { append, player } from '#/lib/stores/player'

/** Below, the next draw starts: the queue never runs dry. */
const LOW = 2

/** The id of the radio playing, if a radio plays. */
const radioOf = (source: string | null) =>
  source?.startsWith('radio/') ? source.slice('radio/'.length) : null

/** Follows the player; returns the cleanup. */
export const listenRadio = (): (() => void) => {
  let drawing: string | null = null
  return player.subscribe(({ source, queue }) => {
    const id = radioOf(source)
    if (!id || queue.length >= LOW || drawing === id) return
    drawing = id
    fetchTracks('radio', id)
      .then((tracks) => {
        // Still that radio: another source may have started meanwhile.
        if (player.get().source !== source) return
        append(tracks.filter((track) => track.src).map(playable))
      })
      .catch((error: unknown) => console.error(error))
      .finally(() => {
        drawing = null
      })
  })
}

/**
 * The player in the system's media controls (the lock screen, the media
 * keys, a headset): the track and its cover, play and pause, previous,
 * next and seeking. Where the browser has a Media Session.
 */
import { next, player, setPlaying } from '#/lib/stores/player'

import { back, position } from './position.svelte'

const ACTIONS: [MediaSessionAction, MediaSessionActionHandler][] = [
  ['play', () => setPlaying(true)],
  ['pause', () => setPlaying(false)],
  ['previoustrack', () => back()],
  ['nexttrack', () => next()],
  [
    'seekto',
    (details) => {
      if (details.seekTime !== undefined) position.time = details.seekTime
    },
  ],
]

/** Follows the store; returns the cleanup. */
export const listenMediaSession = (): (() => void) => {
  if (!('mediaSession' in navigator)) return () => {}
  const session = navigator.mediaSession
  for (const [action, handler] of ACTIONS) {
    try {
      session.setActionHandler(action, handler)
    } catch {
      // An action this browser does not know.
    }
  }
  let id: string | null = null
  const unsubscribe = player.subscribe(({ current, playing }) => {
    session.playbackState = current ? (playing ? 'playing' : 'paused') : 'none'
    if (current?.id === id) return
    id = current?.id ?? null
    session.metadata = current
      ? new MediaMetadata({
          title: current.title,
          artist: current.description,
          artwork: [{ src: current.cover }],
        })
      : null
  })
  return () => {
    unsubscribe()
    for (const [action] of ACTIONS) {
      try {
        session.setActionHandler(action, null)
      } catch {}
    }
  }
}

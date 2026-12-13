/**
 * The player across reloads: its tracks, its modes and where the track was,
 * kept in the local storage, put back paused (the browser would not let it
 * play on its own anyway). The previews expire after a while: `Player`
 * fetches fresh ones when one fails.
 */
import { player, restore } from '#/lib/stores/player'

import { position, resumeAt } from './position.svelte'
import { KEY, parseSaved, type Saved } from './saved'

/** A save at most this often, in milliseconds. */
const DELAY = 1000

const save = () => {
  const { current, queue, history, source, shuffle, ordered, repeat } =
    player.get()
  if (!current) return
  const saved: Saved = {
    current,
    queue,
    history,
    source,
    shuffle,
    ordered,
    repeat,
    time: position.time,
  }
  try {
    localStorage.setItem(KEY, JSON.stringify(saved))
  } catch {
    // Full or forbidden storage: the player just starts empty next time.
  }
}

/** Puts back the player saved, unless one is loaded already. */
export const restorePlayer = () => {
  if (player.get().current) return
  let text: string | null = null
  try {
    text = localStorage.getItem(KEY)
  } catch {
    return
  }
  const saved = parseSaved(text)
  if (!saved) return
  const { time, ...state } = saved
  resumeAt(state.current.id, time)
  restore(state)
}

/** Saves the player as it changes, and where it is when the page goes. */
export const persistPlayer = (): (() => void) => {
  let timer: ReturnType<typeof setTimeout> | undefined
  const unsubscribe = player.listen(() => {
    clearTimeout(timer)
    timer = setTimeout(save, DELAY)
  })
  addEventListener('pagehide', save)
  return () => {
    clearTimeout(timer)
    unsubscribe()
    removeEventListener('pagehide', save)
  }
}

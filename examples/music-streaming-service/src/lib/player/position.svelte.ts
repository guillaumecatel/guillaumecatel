/**
 * Where the track playing is, in seconds: kept out of the store, which every
 * island follows, as it changes several times a second. `Player` binds it
 * to the audio; set it to seek.
 */
import { player, previous } from '#/lib/stores/player'

export const position = $state({ time: 0 })

/** Past it, "previous" restarts the track instead of going back. */
export const RESTART_AFTER = 3

/** Past a few seconds, back to the start of the track; before, the track before. */
export const back = () => {
  if (position.time > RESTART_AFTER || player.get().history.length === 0) {
    position.time = 0
  } else {
    previous()
  }
}

/** Where a track restored (a reload) starts, instead of its beginning. */
let resume: { id: string; time: number } | null = null

export const resumeAt = (id: string, time: number) => {
  resume = { id, time }
}

/** Where a track loaded starts: where it was left, or its beginning. */
export const startOf = (id: string) => {
  const time = resume?.id === id ? resume.time : 0
  resume = null
  return time
}

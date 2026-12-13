/**
 * The format of the player kept across reloads (`persist.ts`): what the
 * local storage holds, checked when read back.
 */
import type { PlayerState, Repeat, Track } from '#/lib/stores/player'

export const KEY = 'player'

export type Saved = Pick<
  PlayerState,
  'queue' | 'history' | 'source' | 'shuffle' | 'ordered' | 'repeat'
> & {
  /** Saved only once a track is loaded. */
  current: Track
  /** Where the track was, in seconds. */
  time: number
}

const isTrack = (value: unknown): value is Track => {
  const track = value as Partial<Track> | null
  return (
    typeof track?.id === 'string' &&
    typeof track.title === 'string' &&
    typeof track.src === 'string'
  )
}

const isTracks = (value: unknown): value is Track[] =>
  Array.isArray(value) && value.every(isTrack)

const REPEATS: readonly string[] = ['off', 'all', 'one']

/** What the storage holds, if it is a player; anything else is dropped. */
export const parseSaved = (text: string | null): Saved | null => {
  try {
    const saved = JSON.parse(text ?? 'null') as Partial<Saved> | null
    if (!saved || !isTrack(saved.current)) return null
    if (!isTracks(saved.queue) || !isTracks(saved.history)) return null
    return {
      current: saved.current,
      queue: saved.queue,
      history: saved.history,
      source: typeof saved.source === 'string' ? saved.source : null,
      shuffle: saved.shuffle === true,
      ordered: isTracks(saved.ordered) ? saved.ordered : null,
      repeat: REPEATS.includes(saved.repeat as string)
        ? (saved.repeat as Repeat)
        : 'off',
      time: typeof saved.time === 'number' ? Math.max(0, saved.time) : 0,
    }
  } catch {
    return null
  }
}

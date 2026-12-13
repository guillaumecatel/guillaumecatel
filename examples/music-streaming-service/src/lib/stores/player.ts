/**
 * The player of the app, shared by every island: the play buttons of the
 * cards and the player bar hydrate separately, so a Svelte context cannot
 * reach them all, but they import the same store from the bundle. The client
 * router keeps the module from page to page.
 *
 * Read it in a Svelte component with `$player` (a Nano Stores store follows
 * Svelte's store contract); change it only through the actions below, and
 * only in the browser: on the server, the module is shared by every request.
 */
import { map } from 'nanostores'

export interface Track {
  id: string
  title: string
  /** Its artist. */
  description: string
  /** The page of its artist. */
  artistId?: string
  cover: string
  /** URL of the audio. */
  src: string
}

/** At the end of the queue, nothing more (`off`), all again, or the track. */
export type Repeat = 'off' | 'all' | 'one'

export interface PlayerState {
  /** The track loaded, `null` until a play button is pressed. */
  current: Track | null
  /** What plays after it, in order (shuffled, with `shuffle`). */
  queue: Track[]
  /** What played before it, the oldest first: `previous` goes back. */
  history: Track[]
  /** The album or playlist it plays from (`{type}/{id}`), if any. */
  source: string | null
  playing: boolean
  shuffle: boolean
  /** The queue in its order while shuffled, to put it back. */
  ordered: Track[] | null
  repeat: Repeat
  /** Opened in full, in a drawer over the whole viewport. */
  expanded: boolean
}

export const player = map<PlayerState>({
  current: null,
  queue: [],
  history: [],
  source: null,
  playing: false,
  shuffle: false,
  ordered: null,
  repeat: 'off',
  expanded: false,
})

/** A copy in a random order (Fisher–Yates). */
export const shuffled = <Item>(
  items: readonly Item[],
  random = Math.random,
) => {
  const copy = [...items]
  for (let index = copy.length - 1; index > 0; index--) {
    const other = Math.floor(random() * (index + 1))
    ;[copy[index], copy[other]] = [copy[other] as Item, copy[index] as Item]
  }
  return copy
}

/** A new queue: shuffled when the shuffle is on, its order kept aside. */
const queueOf = (upNext: Track[]) =>
  player.get().shuffle
    ? { queue: shuffled(upNext), ordered: upNext }
    : { queue: upNext, ordered: null }

/** Keeps the remaining occurrences in their original order, even after reload. */
const remainingInOrder = (ordered: Track[], queue: Track[]) => {
  const remaining = new Map<string, number>()
  for (const track of queue) {
    remaining.set(track.id, (remaining.get(track.id) ?? 0) + 1)
  }
  return ordered.filter((track) => {
    const count = remaining.get(track.id) ?? 0
    if (count === 0) return false
    remaining.set(track.id, count - 1)
    return true
  })
}

const start = (
  track: Track,
  upNext: Track[],
  source: string | null,
  playing: boolean,
) => {
  player.set({
    ...player.get(),
    current: track,
    ...queueOf(upNext),
    history: [],
    source,
    playing,
  })
}

/**
 * Loads a track and plays it, then the tracks of `upNext`, from the album
 * or playlist `source` (`{type}/{id}`).
 */
export const play = (
  track: Track,
  upNext: Track[] = [],
  source: string | null = null,
) => start(track, upNext, source, true)

/** Loads a track, paused, then the tracks of `upNext`: a page of a track. */
export const load = (
  track: Track,
  upNext: Track[] = [],
  source: string | null = null,
) => start(track, upNext, source, false)

/** Moves on to a track of the queue: the current one goes to the history. */
const advance = (index: number) => {
  const state = player.get()
  const track = state.queue[index]
  if (!track || !state.current) return
  const queue = state.queue.slice(index + 1)
  player.set({
    ...state,
    current: track,
    queue,
    history: [...state.history, state.current],
    ordered: state.ordered ? remainingInOrder(state.ordered, queue) : null,
    playing: true,
  })
}

/** Plays the track `index` of the queue; those before it are skipped. */
export const skipTo = (index: number) => advance(index)

/**
 * The next track: the queue, then, with `repeat: 'all'`, everything again
 * from the first track; otherwise the player stops.
 */
export const next = () => {
  const state = player.get()
  if (state.queue.length > 0) return advance(0)
  if (state.repeat === 'all' && state.current) {
    const [first, ...rest] = [...state.history, state.current]
    if (first) return start(first, rest, state.source, true)
  }
  player.setKey('playing', false)
}

/** The track before, back from the history; the current one comes next. */
export const previous = () => {
  const state = player.get()
  const track = state.history.at(-1)
  if (!track || !state.current) return
  player.set({
    ...state,
    current: track,
    queue: [state.current, ...state.queue],
    history: state.history.slice(0, -1),
    ordered: state.ordered && [state.current, ...state.ordered],
    playing: true,
  })
}

/** Shuffles the queue, or puts it back in its order. */
export const toggleShuffle = () => {
  const state = player.get()
  if (state.shuffle) {
    player.set({
      ...state,
      shuffle: false,
      queue: state.ordered ?? state.queue,
      ordered: null,
    })
  } else {
    player.set({
      ...state,
      shuffle: true,
      queue: shuffled(state.queue),
      ordered: state.queue,
    })
  }
}

/**
 * Adds tracks at the end of the queue (a radio drawing more), but those
 * the player already holds: playing, up next or played.
 */
export const append = (tracks: readonly Track[]) => {
  const state = player.get()
  const held = new Set(
    [state.current, ...state.queue, ...state.history].map((track) => track?.id),
  )
  const added = tracks.filter((track) => !held.has(track.id))
  if (added.length === 0) return
  player.set({
    ...state,
    queue: [...state.queue, ...added],
    ordered: state.ordered && [...state.ordered, ...added],
  })
}

const REPEATS: Repeat[] = ['off', 'all', 'one']

/** Off, all, the track, then off again. */
export const cycleRepeat = () => {
  const { repeat } = player.get()
  player.setKey(
    'repeat',
    REPEATS[(REPEATS.indexOf(repeat) + 1) % REPEATS.length] ?? 'off',
  )
}

/**
 * A track's new audio URL (the old one expired), wherever it is: playing,
 * up next, or played.
 */
export const replaceSource = (id: string, src: string) => {
  const state = player.get()
  const update = (track: Track) => (track.id === id ? { ...track, src } : track)
  player.set({
    ...state,
    current: state.current && update(state.current),
    queue: state.queue.map(update),
    history: state.history.map(update),
    ordered: state.ordered?.map(update) ?? null,
  })
}

/** Puts back a player saved earlier (a reload), paused. */
export const restore = (
  saved: Pick<
    PlayerState,
    | 'current'
    | 'queue'
    | 'history'
    | 'source'
    | 'shuffle'
    | 'ordered'
    | 'repeat'
  >,
) => {
  player.set({ ...player.get(), ...saved, playing: false })
}

export const togglePlaying = () => {
  player.setKey('playing', !player.get().playing)
}

/** Follows the audio, paused or played by its own controls. */
export const setPlaying = (playing: boolean) => {
  if (player.get().playing !== playing) player.setKey('playing', playing)
}

/** Opens the player in full, or closes it. */
export const setExpanded = (expanded: boolean) => {
  player.setKey('expanded', expanded)
}

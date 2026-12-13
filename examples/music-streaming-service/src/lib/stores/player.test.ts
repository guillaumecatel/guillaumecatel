import { beforeEach, describe, expect, test } from 'bun:test'

import { parseSaved } from '#/lib/player/saved'

import {
  append,
  cycleRepeat,
  load,
  next,
  play,
  player,
  previous,
  replaceSource,
  restore,
  setExpanded,
  setPlaying,
  shuffled,
  skipTo,
  togglePlaying,
  toggleShuffle,
} from './player'

const TRACK = {
  id: 'night-drive',
  title: 'Night Drive',
  description: 'Tonal',
  cover: '/night-drive.jpg',
  src: '/night-drive.webm',
}

describe('player store', () => {
  beforeEach(() => {
    player.set({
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
  })

  test('play loads the track and plays it', () => {
    play(TRACK)
    expect(player.get()).toMatchObject({
      current: TRACK,
      queue: [],
      history: [],
      source: null,
      playing: true,
    })
  })

  test('the source follows the queue, and a new play replaces it', () => {
    play(TRACK, [{ ...TRACK, id: 'b' }], 'album/1')
    next()
    expect(player.get().source).toBe('album/1')
    play(TRACK)
    expect(player.get().source).toBeNull()
  })

  test('load loads the track and its queue, paused', () => {
    const upNext = [{ ...TRACK, id: 'b' }]
    play({ ...TRACK, id: 'a' })
    load(TRACK, upNext)
    expect(player.get()).toMatchObject({
      current: TRACK,
      queue: upNext,
      playing: false,
    })
  })

  test('next plays the queue in order, then stops', () => {
    const [a, b] = [
      { ...TRACK, id: 'a' },
      { ...TRACK, id: 'b' },
    ]
    play(TRACK, [a, b])
    next()
    expect(player.get().current).toEqual(a)
    expect(player.get().queue).toEqual([b])
    next()
    next()
    expect(player.get()).toMatchObject({
      current: b,
      queue: [],
      playing: false,
    })
  })

  test('skipTo plays a track of the queue and drops those before it', () => {
    const [a, b, c] = ['a', 'b', 'c'].map((id) => ({ ...TRACK, id }))
    play(TRACK, [a, b, c] as (typeof TRACK)[])
    skipTo(1)
    expect(player.get()).toMatchObject({ current: b, queue: [c] })
  })

  test('togglePlaying pauses and resumes', () => {
    play(TRACK)
    togglePlaying()
    expect(player.get().playing).toBe(false)
    togglePlaying()
    expect(player.get().playing).toBe(true)
  })

  test('setPlaying follows the audio, and notifies only on a change', () => {
    play(TRACK)
    const seen: boolean[] = []
    const unsubscribe = player.listen((state) => seen.push(state.playing))
    setPlaying(true)
    setPlaying(false)
    setPlaying(false)
    unsubscribe()
    expect(seen).toEqual([false])
  })

  test('setExpanded opens and closes the player, and notifies', () => {
    const seen: boolean[] = []
    const unsubscribe = player.listen((state) => seen.push(state.expanded))
    setExpanded(true)
    setExpanded(false)
    unsubscribe()
    expect(seen).toEqual([true, false])
  })

  const tracks = (...ids: string[]) => ids.map((id) => ({ ...TRACK, id }))

  test('previous goes back through the history, the current one next', () => {
    const [a, b, c] = tracks('a', 'b', 'c')
    play(a as typeof TRACK, [b, c] as (typeof TRACK)[])
    next()
    next()
    previous()
    expect(player.get()).toMatchObject({
      current: b,
      queue: [c],
      history: [a],
    })
    previous()
    previous()
    expect(player.get()).toMatchObject({ current: a, queue: [b, c] })
  })

  test('repeat all starts again from the first track', () => {
    const [a, b] = tracks('a', 'b')
    play(a as typeof TRACK, [b] as (typeof TRACK)[], 'album/1')
    cycleRepeat()
    next()
    next()
    expect(player.get()).toMatchObject({
      current: a,
      queue: [b],
      history: [],
      playing: true,
      source: 'album/1',
    })
  })

  test('repeat cycles off, all, one', () => {
    const seen: string[] = []
    for (let i = 0; i < 3; i++) {
      cycleRepeat()
      seen.push(player.get().repeat)
    }
    expect(seen).toEqual(['all', 'one', 'off'])
  })

  test('shuffle mixes the queue and puts its order back', () => {
    const upNext = tracks('a', 'b', 'c', 'd', 'e') as (typeof TRACK)[]
    play(TRACK, upNext)
    toggleShuffle()
    expect(
      [...player.get().queue].sort((x, y) => x.id.localeCompare(y.id)),
    ).toEqual(upNext)
    next()
    const played = player.get().current
    toggleShuffle()
    expect(player.get().queue).toEqual(upNext.filter((t) => t !== played))
  })

  test('restoring a shuffled queue keeps the remaining tracks in order', () => {
    const [a, b, c] = tracks('a', 'b', 'c') as (typeof TRACK)[]
    const saved = parseSaved(
      JSON.stringify({
        current: TRACK,
        queue: [b, a, c],
        ordered: [a, b, c],
        history: [],
        shuffle: true,
      }),
    )
    expect(saved).not.toBeNull()
    if (!saved) throw new Error('Saved player was not parsed')
    restore(saved)
    next()
    toggleShuffle()
    expect(player.get().queue).toEqual([a, c])
  })

  test('shuffle retains repeated tracks after refreshing their source', () => {
    const repeated = { ...TRACK, id: 'repeat' }
    const other = { ...TRACK, id: 'other' }
    restore({
      current: TRACK,
      queue: [other, repeated, repeated],
      ordered: [repeated, other, repeated],
      history: [],
      source: null,
      shuffle: true,
      repeat: 'off',
    })
    replaceSource('repeat', '/fresh.webm')
    next()
    toggleShuffle()
    expect(player.get().queue).toEqual([
      { ...repeated, src: '/fresh.webm' },
      { ...repeated, src: '/fresh.webm' },
    ])
  })

  test('shuffled keeps every item', () => {
    const items = [1, 2, 3, 4, 5, 6]
    const result = shuffled(items, () => 0)
    expect(result).not.toEqual(items)
    expect([...result].sort()).toEqual(items)
  })

  test('append adds tracks at the end, but those it holds', () => {
    const second = { ...TRACK, id: 'second' }
    const third = { ...TRACK, id: 'third' }
    play(TRACK, [second])
    append([TRACK, second, third])
    expect(player.get().queue.map((track) => track.id)).toEqual([
      'second',
      'third',
    ])
  })

  test('append keeps the order of a shuffled queue', () => {
    const second = { ...TRACK, id: 'second' }
    const third = { ...TRACK, id: 'third' }
    play(TRACK, [second])
    toggleShuffle()
    append([third])
    toggleShuffle()
    expect(player.get().queue.map((track) => track.id)).toEqual([
      'second',
      'third',
    ])
  })
})

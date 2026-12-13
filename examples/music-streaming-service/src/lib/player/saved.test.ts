import { describe, expect, test } from 'bun:test'

import { parseSaved } from './saved'

const TRACK = {
  id: '1',
  title: 'One More Time',
  description: 'Daft Punk',
  cover: '/cover.jpg',
  src: '/one-more-time.mp3',
}

describe('saved player', () => {
  test('reads a saved player, with defaults for what is missing', () => {
    const text = JSON.stringify({
      current: TRACK,
      queue: [TRACK],
      history: [],
      time: 12,
    })
    expect(parseSaved(text)).toEqual({
      current: TRACK,
      queue: [TRACK],
      history: [],
      source: null,
      shuffle: false,
      ordered: null,
      repeat: 'off',
      time: 12,
    })
  })

  test('drops anything that is not a player', () => {
    expect(parseSaved(null)).toBeNull()
    expect(parseSaved('{')).toBeNull()
    expect(parseSaved('{"current":{"id":1}}')).toBeNull()
    expect(
      parseSaved(JSON.stringify({ current: TRACK, queue: [{}], history: [] })),
    ).toBeNull()
  })

  test('keeps a known repeat only', () => {
    const text = JSON.stringify({
      current: TRACK,
      queue: [],
      history: [],
      repeat: 'forever',
    })
    expect(parseSaved(text)?.repeat).toBe('off')
  })
})

import { describe, expect, test } from 'bun:test'

import {
  DEFAULT_LIBRARY,
  LIBRARY_COOKIE,
  libraryCookie,
  MAX_LIBRARY_SIZE,
  parseLibrary,
  serializeLibrary,
} from './library'

describe('library cookie', () => {
  test('no cookie: the default library; an empty one: nothing', () => {
    expect(parseLibrary(undefined)).toEqual(DEFAULT_LIBRARY)
    expect(parseLibrary('')).toEqual([])
  })

  test('round trip, the order kept', () => {
    const refs = [
      { type: 'artist', id: '27' },
      { type: 'album', id: '302127' },
    ] as const
    expect(parseLibrary(serializeLibrary([...refs]))).toEqual([...refs])
  })

  test('drops invalid and repeated references', () => {
    expect(
      parseLibrary('album/1,radio/2,album/x,playlist/3,album/1,artist/'),
    ).toEqual([
      { type: 'album', id: '1' },
      { type: 'playlist', id: '3' },
    ])
  })

  test('keeps the most recent ones only', () => {
    const value = Array.from({ length: 60 }, (_, i) => `album/${i + 1}`)
    expect(parseLibrary(value.join(','))).toHaveLength(MAX_LIBRARY_SIZE)
  })

  test('the cookie is encoded and lasts', () => {
    const cookie = libraryCookie([{ type: 'album', id: '1' }])
    expect(cookie).toStartWith(`${LIBRARY_COOKIE}=album%2F1;`)
    expect(parseLibrary(decodeURIComponent('album%2F1'))).toEqual([
      { type: 'album', id: '1' },
    ])
    expect(cookie).toContain('Max-Age=')
  })
})

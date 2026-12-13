import { describe, expect, test } from 'bun:test'

import { MAX_LIKED, parseLiked, readLiked, serializeLiked } from './liked'

describe('parseLiked', () => {
  test('reads the ids, the most recent first', () => {
    expect(parseLiked('3135556,1036586')).toEqual(['3135556', '1036586'])
  })

  test('drops the duplicates and the malformed', () => {
    expect(parseLiked('1,x,1,,2/3,4')).toEqual(['1', '4'])
  })

  test('reads an encoded cookie', () => {
    expect(parseLiked('1%2C2')).toEqual(['1', '2'])
  })

  test('starts empty', () => {
    expect(parseLiked(undefined)).toEqual([])
  })

  test(`keeps the ${MAX_LIKED} most recent`, () => {
    const ids = Array.from({ length: MAX_LIKED + 5 }, (_, index) => `${index}`)
    expect(parseLiked(ids.join(','))).toEqual(ids.slice(0, MAX_LIKED))
  })
})

test('serializeLiked writes what parseLiked reads', () => {
  const ids = ['3135556', '1036586']
  expect(parseLiked(serializeLiked(ids))).toEqual(ids)
})

test('readLiked reads the cookie of a request', () => {
  expect(readLiked({ get: () => ({ value: '7,8' }) })).toEqual(['7', '8'])
  expect(readLiked({ get: () => undefined })).toEqual([])
})

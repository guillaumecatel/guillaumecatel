import { beforeEach, describe, expect, test } from 'bun:test'

import { initLibrary, isSaved, library, remove, save } from './library'

const item = (id: string) => ({
  id,
  type: 'album' as const,
  title: id,
  description: '',
  cover: '',
})

describe('library store', () => {
  beforeEach(() => {
    library.set(null)
  })

  test('the first island hands over the library, the others do not', () => {
    initLibrary([item('a')])
    initLibrary([item('b')])
    expect(library.get()).toEqual([item('a')])
  })

  test('save puts an item first, once', () => {
    initLibrary([item('a'), item('b')])
    save(item('b'))
    expect(library.get()?.map((saved) => saved.id)).toEqual(['b', 'a'])
    expect(isSaved(library.get() ?? [], { type: 'album', id: 'b' })).toBe(true)
  })

  test('remove takes it out', () => {
    initLibrary([item('a'), item('b')])
    remove({ type: 'album', id: 'a' })
    expect(library.get()).toEqual([item('b')])
  })
})

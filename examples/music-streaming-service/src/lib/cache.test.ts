import { beforeEach, describe, expect, test } from 'bun:test'

import { cached, clearCache } from './cache'

describe('cached', () => {
  beforeEach(clearCache)

  test('loads a key once while it lives', async () => {
    let calls = 0
    const load = async () => ++calls
    expect(await cached('a', 1000, load)).toBe(1)
    expect(await cached('a', 1000, load)).toBe(1)
    expect(await cached('b', 1000, load)).toBe(2)
  })

  test('loads it again once expired', async () => {
    let calls = 0
    const load = async () => ++calls
    await cached('a', 0, load)
    expect(await cached('a', 0, load)).toBe(2)
  })

  test('does not keep a failure', async () => {
    const failing = cached('a', 1000, async () => {
      throw new Error('down')
    })
    await expect(failing).rejects.toThrow('down')
    expect(await cached('a', 1000, async () => 'up')).toBe('up')
  })

  test('an expired request failing does not evict its replacement', async () => {
    let rejectOld: (reason: Error) => void = () => {}
    const old = cached(
      'a',
      0,
      () => new Promise<string>((_, reject) => (rejectOld = reject)),
    )
    const replacement = cached('a', 1000, async () => 'fresh')
    rejectOld(new Error('down'))
    await expect(old).rejects.toThrow('down')
    expect(await replacement).toBe('fresh')
    expect(await cached('a', 1000, async () => 'redundant')).toBe('fresh')
  })

  test('bounds the cache and evicts the oldest entry', async () => {
    for (let index = 0; index < 501; index++) {
      await cached(String(index), 60_000, async () => index)
    }
    expect(await cached('500', 60_000, async () => -1)).toBe(500)
    expect(await cached('0', 60_000, async () => -1)).toBe(-1)
  })
})

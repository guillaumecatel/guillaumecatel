import { describe, expect, test } from 'bun:test'

import { createClient, DeezerError, picture } from './client'

/** A fetch that answers from a list of bodies and records the requests. */
function mockFetch(...bodies: unknown[]) {
  const requests: URL[] = []
  const fetch = (async (input: URL) => {
    requests.push(new URL(input))
    if (bodies.length === 0) throw new Error('unexpected request')
    return new Response(JSON.stringify(bodies.shift()), {
      headers: { 'content-type': 'application/json' },
    })
  }) as typeof globalThis.fetch
  return { fetch, requests }
}

const quota = { error: { type: 'Exception', message: 'Quota', code: 4 } }

describe('createClient', () => {
  test('sends the path and the page options', async () => {
    const { fetch, requests } = mockFetch({ data: [] })
    await createClient({ fetch }).chartAlbums(116, { limit: 5 })
    expect(requests[0]?.pathname).toBe('/chart/116/albums')
    expect(requests[0]?.searchParams.get('limit')).toBe('5')
    expect(requests[0]?.searchParams.has('index')).toBe(false)
  })

  test('throws the error sent with a 200', async () => {
    const { fetch } = mockFetch({
      error: { type: 'DataException', message: 'no data', code: 800 },
    })
    const error = await createClient({ fetch })
      .album(1)
      .catch((e) => e)
    expect(error).toBeInstanceOf(DeezerError)
    expect(error.code).toBe(800)
    expect(error.notFound).toBe(true)
    expect(error.message).toBe('no data')
  })

  test('waits out the quota, then gives up', async () => {
    const { fetch, requests } = mockFetch(quota, { data: [{ id: 1 }] })
    const client = createClient({ fetch, retryDelay: 0 })
    expect((await client.radios()).data.map((radio) => radio.id)).toEqual([1])
    expect(requests).toHaveLength(2)

    const failing = mockFetch(quota, quota)
    const error = await createClient({
      fetch: failing.fetch,
      retries: 1,
      retryDelay: 0,
    })
      .radios()
      .catch((e) => e)
    expect(error.code).toBe(4)
    expect(failing.requests).toHaveLength(2)
  })

  test('follows the pages of a list', async () => {
    const { fetch, requests } = mockFetch(
      {
        data: [{ id: 1 }, { id: 2 }],
        next: 'https://api.deezer.com/radio/1/tracks?index=2',
      },
      { data: [{ id: 3 }] },
    )
    const client = createClient({ fetch })
    const ids: number[] = []
    for await (const track of client.all(client.radioTracks(1))) {
      ids.push(track.id)
    }
    expect(ids).toEqual([1, 2, 3])
    expect(requests[1]?.searchParams.get('index')).toBe('2')
  })
})

describe('picture', () => {
  test('picks the size of a prefix', () => {
    const album = { cover_medium: 'm.jpg', cover_big: 'b.jpg' }
    expect(picture(album, 'cover')).toBe('m.jpg')
    expect(picture(album, 'cover', 'big')).toBe('b.jpg')
    expect(picture(album, 'cover', 'xl')).toBeUndefined()
  })
})

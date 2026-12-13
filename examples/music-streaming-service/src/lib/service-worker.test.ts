import { describe, expect, test } from 'bun:test'
import { readFileSync } from 'node:fs'
import { runInNewContext } from 'node:vm'

const origin = 'https://tonal.test'
const worker = readFileSync(
  new URL('../../public/service-worker.js', import.meta.url),
  'utf8',
)

class TestCache {
  entries = new Map<string, Response>()

  key(request: string | Request) {
    return new URL(typeof request === 'string' ? request : request.url, origin)
      .href
  }

  async match(request: string | Request) {
    return this.entries.get(this.key(request))?.clone()
  }

  async put(request: string | Request, response: Response) {
    const key = this.key(request)
    this.entries.delete(key)
    this.entries.set(key, response.clone())
  }

  async delete(request: string | Request) {
    return this.entries.delete(this.key(request))
  }

  async keys() {
    return Array.from(this.entries.keys(), (url) => new Request(url))
  }
}

const setup = () => {
  const handlers = new Map<string, (event: object) => void>()
  const stores = new Map<string, TestCache>()
  const requests: { url: string; credentials?: RequestCredentials }[] = []
  let online = true
  let publicSnapshot = true
  const open = async (name: string) => {
    let cache = stores.get(name)
    if (!cache) {
      cache = new TestCache()
      stores.set(name, cache)
    }
    return cache
  }
  const fetch = async (input: string | Request, init?: RequestInit) => {
    const url = new URL(typeof input === 'string' ? input : input.url, origin)
    requests.push({ url: url.pathname, credentials: init?.credentials })
    if (!online) throw new TypeError('Network unavailable')
    if (url.pathname.includes('/offline/album/')) {
      return new Response('<title>Public album</title>', {
        headers: publicSnapshot ? { 'X-Tonal-Public-Snapshot': '1' } : {},
      })
    }
    return new Response(`<title>${url.pathname}</title>`)
  }
  const self = {
    location: {
      origin,
      href: `${origin}/service-worker.js?locale=fr&locale=ar`,
    },
    clients: { claim: async () => {} },
    skipWaiting: async () => {},
    addEventListener: (type: string, handler: (event: object) => void) =>
      handlers.set(type, handler),
  }
  runInNewContext(worker, {
    self,
    caches: { open },
    fetch,
    URL,
    console: { warn: () => {} },
  })

  const dispatch = async (type: string, event: object) => {
    let task: Promise<unknown> | undefined
    handlers.get(type)?.({
      ...event,
      waitUntil: (promise: Promise<unknown>) => {
        task = promise
      },
      respondWith: (promise: Promise<unknown>) => {
        task = promise
      },
    })
    return task
  }

  return {
    dispatch,
    open,
    requests,
    setOnline: (value: boolean) => {
      online = value
    },
    setPublic: (value: boolean) => {
      publicSnapshot = value
    },
  }
}

describe('offline service worker', () => {
  test('saves only explicitly public catalog copies, without credentials', async () => {
    const app = setup()
    await app.dispatch('install', {})
    await app.dispatch('message', {
      data: { type: 'cache-public-page', url: `${origin}/fr/album/42` },
    })
    await app.dispatch('message', {
      data: { type: 'cache-public-page', url: `${origin}/library` },
    })
    const pages = await app.open('tonal-public-pages-v1')
    expect(await pages.match('/fr/album/42')).toBeDefined()
    expect(await pages.match('/library')).toBeUndefined()
    expect(
      app.requests.find((request) => request.url === '/fr/offline/album/42'),
    ).toEqual({ url: '/fr/offline/album/42', credentials: 'omit' })

    app.setPublic(false)
    await app.dispatch('message', {
      data: { type: 'cache-public-page', url: `${origin}/album/43` },
    })
    expect(await pages.match('/album/43')).toBeUndefined()
  })

  test('serves a saved copy or a localized fallback when offline', async () => {
    const app = setup()
    await app.dispatch('install', {})
    await app.dispatch('message', {
      data: { type: 'cache-public-page', url: `${origin}/fr/album/42` },
    })
    app.setOnline(false)
    const navigate = (path: string) =>
      app.dispatch('fetch', {
        request: {
          method: 'GET',
          url: `${origin}${path}`,
          mode: 'navigate',
          destination: 'document',
        },
      }) as Promise<Response>
    expect(await (await navigate('/fr/album/42')).text()).toContain(
      'Public album',
    )
    expect(await (await navigate('/ar/library')).text()).toContain(
      '/ar/offline',
    )
    expect(await (await navigate('/fr')).text()).toContain('/fr/offline')
  })

  test('bounds saved pages and leaves API and write requests alone', async () => {
    const app = setup()
    await app.dispatch('install', {})
    for (let id = 1; id <= 30; id++) {
      await app.dispatch('message', {
        data: { type: 'cache-public-page', url: `${origin}/album/${id}` },
      })
    }
    await app.dispatch('message', {
      data: { type: 'cache-public-page', url: `${origin}/album/1` },
    })
    await app.dispatch('message', {
      data: { type: 'cache-public-page', url: `${origin}/album/31` },
    })
    const pages = await app.open('tonal-public-pages-v1')
    expect(await pages.keys()).toHaveLength(30)
    expect(await pages.match('/album/1')).toBeDefined()
    expect(await pages.match('/album/2')).toBeUndefined()
    expect(await pages.match('/album/31')).toBeDefined()
    expect(
      await app.dispatch('fetch', {
        request: { method: 'GET', url: `${origin}/api/search?q=test` },
      }),
    ).toBeUndefined()
    expect(
      await app.dispatch('fetch', {
        request: { method: 'POST', url: `${origin}/album/31` },
      }),
    ).toBeUndefined()
  })
})

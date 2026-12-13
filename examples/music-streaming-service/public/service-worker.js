const SHELL = 'tonal-offline-shell-v1'
const PAGES = 'tonal-public-pages-v1'
const OFFLINE_ASSETS = 'tonal-offline-assets-v1'
const ASSETS = 'tonal-assets-v1'
/** Languages with a prefix in the address (`/fr`), given by `Document.astro`. */
const PREFIXES = new URL(self.location.href).searchParams.getAll('locale')
const OFFLINE = ['/offline', ...PREFIXES.map((locale) => `/${locale}/offline`)]
const PUBLIC_PAGE = /^\/(album|playlist|artist|track)\/(\d+)\/?$/
const PAGE =
  /^\/(?:|search|library(?:\/liked)?|settings|login|signup|reset-password|(?:album|playlist|artist|track|radio)\/[^/]+)\/?$/

/** `/fr/album/1`: its prefix, `/fr`, and its path without it. */
const splitLocale = (pathname) => {
  const locale = PREFIXES.find(
    (name) => pathname === `/${name}` || pathname.startsWith(`/${name}/`),
  )
  const prefix = locale ? `/${locale}` : ''
  return { prefix, path: pathname.slice(prefix.length) || '/' }
}

const boundedPut = async (cache, request, response, limit) => {
  await cache.put(request, response)
  const keys = await cache.keys()
  await Promise.all(
    keys
      .slice(0, Math.max(0, keys.length - limit))
      .map((key) => cache.delete(key)),
  )
}

const saveAssets = async (response) => {
  const html = await response.clone().text()
  const urls = Array.from(html.matchAll(/href="([^"]+)"/g), (match) => match[1])
    .map((href) => new URL(href, self.location.origin))
    .filter(
      (url) =>
        url.origin === self.location.origin &&
        url.pathname.startsWith('/_astro/'),
    )
  const cache = await caches.open(OFFLINE_ASSETS)
  await Promise.all(
    urls.map(async (url) => {
      if (await cache.match(url.href)) return
      const asset = await fetch(url.href, { credentials: 'omit' })
      if (!asset.ok)
        throw new Error(`Offline asset unavailable: ${url.pathname}`)
      await boundedPut(cache, url.href, asset, 30)
    }),
  )
}

const savePage = async (address) => {
  const url = new URL(address, self.location.origin)
  if (url.origin !== self.location.origin) return
  const { prefix, path: page } = splitLocale(url.pathname)
  const match = PUBLIC_PAGE.exec(page)
  if (!match) return
  const [, type, id] = match
  const path = `${prefix}/offline/${type}/${id}`
  const response = await fetch(path, { credentials: 'omit' })
  const cache = await caches.open(PAGES)
  const key = `${self.location.origin}${url.pathname.replace(/\/$/, '')}`
  if (response.status === 404) {
    await cache.delete(key)
    return
  }
  if (!response.ok || response.headers.get('X-Tonal-Public-Snapshot') !== '1') {
    throw new Error(`Public offline copy unavailable: ${url.pathname}`)
  }
  await saveAssets(response)
  await boundedPut(cache, key, response, 30)
}

const saveShell = async (path) => {
  const response = await fetch(path, { credentials: 'omit', cache: 'no-cache' })
  if (!response.ok) throw new Error(`Offline page unavailable: ${path}`)
  await saveAssets(response)
  await (await caches.open(SHELL)).put(path, response)
}

self.addEventListener('install', (event) => {
  event.waitUntil(
    (async () => {
      for (const path of OFFLINE) {
        await saveShell(path)
      }
      await self.skipWaiting()
    })(),
  )
})

self.addEventListener('activate', (event) => {
  event.waitUntil(self.clients.claim())
})

self.addEventListener('message', (event) => {
  if (
    event.data?.type !== 'cache-public-page' ||
    typeof event.data.url !== 'string'
  )
    return
  const url = new URL(event.data.url, self.location.origin)
  if (url.origin !== self.location.origin) return
  const shell = `${splitLocale(url.pathname).prefix}/offline`
  event.waitUntil(
    Promise.allSettled([savePage(url.href), saveShell(shell)]).then(
      (results) => {
        for (const result of results) {
          if (result.status === 'rejected') {
            console.warn('Could not update offline content:', result.reason)
          }
        }
      },
    ),
  )
})

self.addEventListener('fetch', (event) => {
  const request = event.request
  if (request.method !== 'GET') return
  const url = new URL(request.url)

  if (
    url.origin === self.location.origin &&
    url.pathname.startsWith('/_astro/')
  ) {
    event.respondWith(
      (async () => {
        const offlineAssets = await caches.open(OFFLINE_ASSETS)
        const offlineAsset = await offlineAssets.match(request)
        if (offlineAsset) return offlineAsset
        const cache = await caches.open(ASSETS)
        const cached = await cache.match(request)
        if (cached) return cached
        const response = await fetch(request)
        if (response.ok) {
          try {
            await boundedPut(cache, request, response.clone(), 256)
          } catch (error) {
            console.warn('Could not cache an asset:', error)
          }
        }
        return response
      })(),
    )
    return
  }

  const { prefix, path } = splitLocale(url.pathname)
  if (url.origin !== self.location.origin || !PAGE.test(path)) return
  if (request.mode !== 'navigate' && request.destination !== '') return

  event.respondWith(
    (async () => {
      try {
        return await fetch(request)
      } catch (error) {
        const pages = await caches.open(PAGES)
        const key = `${url.origin}${url.pathname.replace(/\/$/, '')}`
        const saved = await pages.match(key)
        if (saved) return saved
        const shell = await caches.open(SHELL)
        const fallback = await shell.match(`${prefix}/offline`)
        if (fallback) return fallback
        throw error
      }
    })(),
  )
})

/**
 * A memory cache on the server, for the calls to the Deezer API: its quota
 * is 50 requests per 5 seconds, and the preview URLs it signs expire after
 * a while, so entries live a few minutes. A failed load is not kept.
 */
const entries = new Map<string, { expires: number; value: Promise<unknown> }>()

export const MINUTE = 60_000
const MAX_ENTRIES = 500

/** The value of `key`, loaded once per `ttl` milliseconds. */
export const cached = <Value>(
  key: string,
  ttl: number,
  load: () => Promise<Value>,
): Promise<Value> => {
  const entry = entries.get(key)
  if (entry && entry.expires > Date.now()) return entry.value as Promise<Value>
  for (const [cachedKey, cachedEntry] of entries) {
    if (cachedEntry.expires <= Date.now()) entries.delete(cachedKey)
  }
  const value = load()
  const next = { expires: Date.now() + ttl, value }
  entries.set(key, next)
  if (entries.size > MAX_ENTRIES) {
    const oldest = entries.keys().next().value
    if (oldest !== undefined) entries.delete(oldest)
  }
  value.catch(() => {
    if (entries.get(key) === next) entries.delete(key)
  })
  return value
}

/** Empties the cache (tests). */
export const clearCache = () => entries.clear()

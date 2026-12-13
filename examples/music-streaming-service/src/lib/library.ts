/**
 * The library of the member: the albums and playlists saved, the artists
 * followed. Kept in a cookie (`library`), so the server renders it (the
 * sidebar, the library page, the save buttons) with no flash: the cookie
 * holds references only (`album/302127,artist/27`), the most recent first;
 * the server loads what they show.
 */
import type { LibraryType } from '#/lib/catalog/types'

export const LIBRARY_COOKIE = 'library'

/** A year, in seconds. */
export const MAX_AGE = 60 * 60 * 24 * 365

/** Beyond, the oldest go: each one is a call to the catalog. */
export const MAX_LIBRARY_SIZE = 50

export interface LibraryRef {
  type: LibraryType
  id: string
}

/** For a new member: a library to start with. */
export const DEFAULT_LIBRARY: LibraryRef[] = [
  { type: 'album', id: '302127' },
  { type: 'album', id: '6575789' },
  { type: 'playlist', id: '1109890291' },
  { type: 'playlist', id: '1306931615' },
]

const TYPES: readonly string[] = ['album', 'playlist', 'artist']

/** The references of the cookie; without a cookie, the default library. */
export const parseLibrary = (value: string | undefined): LibraryRef[] => {
  if (value === undefined) return DEFAULT_LIBRARY
  const refs: LibraryRef[] = []
  const seen = new Set<string>()
  for (const part of decodeURIComponent(value).split(',')) {
    const [type = '', id = ''] = part.split('/')
    if (!TYPES.includes(type) || !/^\d{1,20}$/.test(id)) continue
    const key = `${type}/${id}`
    if (seen.has(key)) continue
    seen.add(key)
    refs.push({ type: type as LibraryType, id })
  }
  return refs.slice(0, MAX_LIBRARY_SIZE)
}

export const serializeLibrary = (refs: LibraryRef[]) =>
  refs
    .slice(0, MAX_LIBRARY_SIZE)
    .map((ref) => `${ref.type}/${ref.id}`)
    .join(',')

/** The cookie, for `document.cookie`. */
export const libraryCookie = (refs: LibraryRef[]) =>
  `${LIBRARY_COOKIE}=${encodeURIComponent(serializeLibrary(refs))}; Path=/; Max-Age=${MAX_AGE}; SameSite=Lax`

export const sameRef = (a: LibraryRef, b: LibraryRef) =>
  a.type === b.type && a.id === b.id

/** The references of the request's cookie (`Astro.cookies`). */
export const readLibrary = (cookies: {
  get(name: string): { value: string } | undefined
}) => parseLibrary(cookies.get(LIBRARY_COOKIE)?.value)

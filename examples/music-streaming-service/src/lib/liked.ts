/**
 * The tracks the member liked: their ids, the most recent first, kept in a
 * cookie (`liked`), so the server renders the hearts filled and the sidebar
 * counts them with no flash. The page of the liked tracks loads them.
 */
export const LIKED_COOKIE = 'liked'

/** A year, in seconds. */
export const MAX_AGE = 60 * 60 * 24 * 365

/**
 * Beyond, the oldest go: the page loads each one from the catalog (and the
 * cookie stays well under its 4 KB).
 */
export const MAX_LIKED = 50

/** The ids of the cookie, the duplicates and the malformed dropped. */
export const parseLiked = (value: string | undefined): string[] => {
  const ids = decodeURIComponent(value ?? '')
    .split(',')
    .filter((id) => /^\d{1,20}$/.test(id))
  return [...new Set(ids)].slice(0, MAX_LIKED)
}

export const serializeLiked = (ids: readonly string[]) =>
  ids.slice(0, MAX_LIKED).join(',')

/** The ids of the request's cookie (`Astro.cookies`). */
export const readLiked = (cookies: {
  get(name: string): { value: string } | undefined
}) => parseLiked(cookies.get(LIKED_COOKIE)?.value)

/**
 * The liked tracks in the browser, shared by every island: the hearts of
 * the rows and of the player, the sidebar, the page of the liked tracks.
 * The server renders them from their cookie (`#/lib/liked`); the first
 * island hydrated hands them over (`initLiked`), and every change writes
 * the cookie back.
 */
import { atom } from 'nanostores'

import { setCookie } from '#/lib/cookies'
import { LIKED_COOKIE, MAX_AGE, MAX_LIKED, serializeLiked } from '#/lib/liked'

/** Their ids, the most recent first; `null` until an island hands them over. */
export const liked = atom<readonly string[] | null>(null)

/** What the server rendered, unless the store already holds it. */
export const initLiked = (ids: readonly string[]) => {
  if (liked.get() === null) liked.set(ids)
}

/** Likes a track, or unlikes it. */
export const toggleLike = (id: string) => {
  const ids = liked.get() ?? []
  const next = ids.includes(id)
    ? ids.filter((other) => other !== id)
    : [id, ...ids].slice(0, MAX_LIKED)
  liked.set(next)
  void setCookie(LIKED_COOKIE, serializeLiked(next), MAX_AGE)
}

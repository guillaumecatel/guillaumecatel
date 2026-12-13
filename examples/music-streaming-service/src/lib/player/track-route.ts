/**
 * The player opened in full is the page of the track playing
 * (`/track/:id`): the URL follows `player.expanded`, and the store follows
 * the URL (a page of a track opens it, back and forward too).
 *
 * Opened over a page of the app, that page stays: the URL of the track goes
 * in a history entry of its own, out of the client router, which would swap
 * the page. The router ignores the entries without state: the page's entry
 * lends its state (`under`) until the router leaves the page, so back and
 * forward between the two entries only close and open the player.
 *
 * In the browser only: the module keeps the state of the history.
 */
import { navigate } from 'astro:transitions/client'

import { CONFIG } from '#/config'
import { player, setExpanded, type Track } from '#/lib/stores/player'
import { m } from '#/messages/messages'
import { deLocalizeHref, localizeHref } from '#/messages/runtime'

const trackHref = (id: string) => localizeHref(`/track/${id}`)

const isTrackPage = (pathname: string) =>
  /^\/track\/\d+$/.test(deLocalizeHref(pathname))

/** The title of the document on the page of a track, as the server's. */
const trackTitle = (track: Track) =>
  `${m['examples.music-streaming-app.pages.track.title']({
    title: track.title,
    artist: track.description,
  })} · ${CONFIG.app.name}`

/** Opened over a page of the app, not landed on the page of a track. */
let over = false
/** The title of the page under the player. */
let underTitle = ''
/** The client router's state of the page under the player. */
let under: unknown = null

/** Follows the URL, the history and the track; returns the cleanup. */
export const listenTrackRoute = (): (() => void) => {
  const sync = () => {
    over = false
    under = null
    setExpanded(isTrackPage(location.pathname))
  }
  const pop = (event: PopStateEvent) => {
    if (event.state !== null || under === null) return
    // Forward to the player, or back to the page.
    over = isTrackPage(location.pathname)
    if (!over) document.title = underTitle
    setExpanded(over)
  }
  // Leaving the page for another, the router has saved its scroll in its
  // entry: the entry gets the rest of its state back.
  const restore = () => {
    if (under === null || over) return
    if (history.state?.index !== undefined) return
    history.replaceState({ ...(under as object), ...history.state }, '')
  }
  // Opened, the URL follows the track playing (the next one, a skip).
  const follow = player.subscribe(({ current, expanded }) => {
    if (!current || !expanded || !isTrackPage(location.pathname)) return
    document.title = trackTitle(current)
    const href = trackHref(current.id)
    if (location.pathname !== href) {
      history.replaceState(history.state, '', href)
    }
  })
  sync()
  document.addEventListener('astro:page-load', sync)
  document.addEventListener('astro:before-preparation', restore)
  addEventListener('popstate', pop)
  return () => {
    follow()
    document.removeEventListener('astro:page-load', sync)
    document.removeEventListener('astro:before-preparation', restore)
    removeEventListener('popstate', pop)
  }
}

/** Opens the player over the page, at the URL of its track. */
export const openPlayer = () => {
  const { current, expanded } = player.get()
  if (!current || expanded) return
  over = true
  // Already lent when opened again from the same page.
  if (history.state !== null) under = history.state
  underTitle = document.title
  history.replaceState(null, '')
  history.pushState(null, '', trackHref(current.id))
  setExpanded(true)
}

/** Over a page, back to it; landed on the page of a track, home. */
export const closePlayer = () => {
  if (!player.get().expanded) return
  setExpanded(false)
  if (over) history.back()
  else navigate(localizeHref('/'))
}

/**
 * Leaves the opened player for another page (a link in it): over a page,
 * back to it first, so the entry of the track does not stay in the history
 * under the new page.
 */
export const navigateFromPlayer = (href: string) => {
  if (!player.get().expanded || !over) {
    void navigate(href)
    return
  }
  addEventListener('popstate', () => void navigate(href), { once: true })
  closePlayer()
}

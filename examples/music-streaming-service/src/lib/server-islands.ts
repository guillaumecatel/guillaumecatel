/**
 * Astro preloads the address of every server island it renders
 * (`<link rel="preload" as="fetch">`), and fetches it from a script where
 * the island stands. But it renders some islands twice: once to collect the
 * head, and once for the page, as an island in the slot of a framework
 * component (the header's account) or the last of a list (the home's
 * shelves). Each render encrypts its address anew: the first one's preload
 * leads to an address no script fetches, and the browser warns that it
 * went unused (Astro 7.5).
 */

const PRELOAD =
  /<link rel="preload" as="fetch" href="([^"]*\/_server-islands\/[^"]*)"[^>]*>/g
const FETCH = /fetch\("([^"]*\/_server-islands\/[^"]*)"/g

/** The `&amp;`s of an attribute, as the address reads in a script. */
const unescapeAttribute = (value: string) =>
  value
    .replaceAll('&quot;', '"')
    .replaceAll('&#39;', "'")
    .replaceAll('&lt;', '<')
    .replaceAll('&gt;', '>')
    .replaceAll('&amp;', '&')

/**
 * The islands below the fold (the home's shelves past the first): not
 * preloaded, so that their requests leave the bandwidth to what the page
 * shows first. The script that fetches one waits for the stylesheet, as
 * any script after it does.
 */
export const BELOW_THE_FOLD = ['HomeShelf']

/** The island's component, from its address (`/_server-islands/HomeShelf?…`). */
const islandName = (href: string) =>
  /\/_server-islands\/([^/?]+)/.exec(href)?.[1]

/**
 * The page without the preloads of the islands it does not fetch, nor of
 * those it fetches later (`deferred`, by component).
 */
export const dropOrphanPreloads = (
  html: string,
  deferred: readonly string[] = [],
) => {
  if (!html.includes('/_server-islands/')) return html
  const fetched = new Set(Array.from(html.matchAll(FETCH), ([, url]) => url))
  return html.replace(PRELOAD, (link, href: string) => {
    const url = unescapeAttribute(href)
    const name = islandName(url)
    if (name && deferred.includes(name)) return ''
    return fetched.has(url) ? link : ''
  })
}

/** The islands a script fetches. */
const fetchedBy = (scripts: Iterable<HTMLScriptElement>) =>
  [...scripts].flatMap((script) =>
    Array.from(script.textContent?.matchAll(FETCH) ?? [], ([, url]) => url),
  )

/**
 * Before a client navigation swaps the page: the next page's islands inside
 * an element the current page keeps (`transition:persist`, the header's
 * account) are not fetched, the kept one stays. Their preloads go too.
 */
export const dropPersistedPreloads = (next: Document, current: Document) => {
  const kept = [
    ...next.querySelectorAll<HTMLElement>('[data-astro-transition-persist]'),
  ].filter((element) =>
    current.querySelector(
      `[data-astro-transition-persist="${CSS.escape(element.dataset.astroTransitionPersist ?? '')}"]`,
    ),
  )
  const urls = new Set(
    kept.flatMap((element) => fetchedBy(element.querySelectorAll('script'))),
  )
  for (const link of next.querySelectorAll('link[rel="preload"][as="fetch"]')) {
    if (urls.has(link.getAttribute('href') ?? '')) link.remove()
  }
}

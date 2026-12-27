import type { TransitionBeforeSwapEvent } from 'astro:transitions/client'

import {
  type Motion,
  type RevealOptions,
  reveal,
} from '@guillaumecatel/motion/reveal'

/**
 * What comes into view in the app. A page opened comes in reading order, while its
 * cover flies to it: its texts, its tracks row by row, its cards one by one, the fans
 * of an artist counting up. The shelves below come on scroll, or in place of their
 * skeleton.
 *
 * What the server rendered and the screen shows never waits: nothing of it plays
 * when a page loads, nor on the way back to a page already seen.
 */

/** Those of the page shown, by what they animate: they stop with it. */
const motions = new Map<HTMLElement, Motion>()

/** Ends what still plays, or waits for the scroll, in the same element. */
const enter = (root: HTMLElement, options: RevealOptions) => {
  motions.get(root)?.revert()
  motions.set(root, reveal(root, { stagger: 'instant', ...options }))
}

/** The page in the frame of the app, or alone (the account's forms). */
const main = () =>
  document.querySelector<HTMLElement>('[data-component="Shell.Main"], main')

const nameOf = (element: HTMLElement) => element.dataset.component ?? ''

const isShown = (element: Element) => {
  const { top, bottom } = element.getBoundingClientRect()
  return top < window.innerHeight && bottom > 0
}

/** What only lays out the parts of a page: they come in, not it. */
const LAYOUT =
  /^(?:(?:Box|Carousel|Container|PageHeader|Section|Stack|Table|Tabs)\.Root|(?:PageHeader|Section|Tabs)\.Content)$/

/** What stays in place, or comes in its own way (`enterLists`, `enterShelf`). */
const APART =
  /^(?:(?:Headroom|Separator)\.Root|Table\.Body|Grid\.Root|Carousel\.ItemGroup)$/

const isLayout = (element: HTMLElement) =>
  getComputedStyle(element).display === 'contents' ||
  (nameOf(element)
    ? LAYOUT.test(nameOf(element)) &&
      // A setting and its control: one part.
      !element.querySelector(':scope > [data-component="Item.Content"]')
    : element.querySelector('[data-component]') !== null)

/** The parts of a page the screen shows, in reading order. */
const partsOf = (element: HTMLElement): HTMLElement[] =>
  [...element.children].flatMap((child) => {
    if (!(child instanceof HTMLElement) || APART.test(nameOf(child))) return []
    if (isLayout(child)) return partsOf(child)
    // The cover that comes from its card is already on its way.
    const flies = child.querySelector('[style*="view-transition-name"]')
    return isShown(child) && !flies ? [child] : []
  })

const enterParts = (page: HTMLElement) => {
  enter(page, { targets: partsOf(page), distance: 'sm' })
  const line = page.querySelector<HTMLElement>('[data-count]')
  if (line) countUp(line).catch(() => {})
}

/** Writes a number in the unit of the last one (`0.4M`, up to `7.9M`): as wide. */
const inUnitOf = (to: number) => {
  const { lang } = document.documentElement
  const parts = new Intl.NumberFormat(lang, {
    notation: 'compact',
  }).formatToParts(to)
  const decimals = parts.find(({ type }) => type === 'fraction')?.value.length
  const { format } = new Intl.NumberFormat(lang, {
    minimumFractionDigits: decimals ?? 0,
    maximumFractionDigits: decimals ?? 0,
  })
  const unit = 1000 ** Math.floor(Math.log10(to) / 3)
  return (value: number) =>
    parts
      .map((part) =>
        part.type === 'integer'
          ? format(value / unit)
          : part.type === 'decimal' || part.type === 'fraction'
            ? ''
            : part.value,
      )
      .join('')
}

/**
 * The number in a line of text, as the server wrote it (`data-count-text`). Only
 * the pages with one load the count.
 */
const countUp = async (line: HTMLElement) => {
  const { count } = await import('@guillaumecatel/motion/count')
  const { count: to, countText: number } = line.dataset
  const text = [...line.childNodes].find(
    (node): node is Text =>
      node instanceof Text && !!number && node.data.includes(number),
  )
  if (!line.isConnected || !Number(to) || !number || !text) return
  // Only the number counts: the rest of the line does not move.
  const box = document.createElement('span')
  const start = text.splitText(text.data.indexOf(number))
  start.splitText(number.length)
  start.replaceWith(box)
  box.append(start)
  motions.set(
    line,
    count(box, { to: Number(to), format: inUnitOf(Number(to)) }),
  )
}

/**
 * The tracks and the cards: those on screen one after the other, then each one as the
 * scroll reaches it. On load, only those below the screen.
 */
const enterLists = (root: HTMLElement, forward: boolean) => {
  for (const list of root.querySelectorAll<HTMLElement>(
    '[data-component="Table.Body"], [data-component="Grid.Root"]',
  )) {
    // In a closed tab: it comes in when the tab opens.
    if (list.offsetHeight === 0) continue
    const items = [...list.children] as HTMLElement[]
    enter(list, {
      targets: forward ? items : items.filter((item) => !isShown(item)),
      distance: 'sm',
      autoplay: 'each',
    })
  }
}

const shelvesIn = (root: Element) =>
  [
    ...root.querySelectorAll<HTMLElement>('[data-component="Section.Root"]'),
  ].filter(
    (shelf) =>
      shelf.querySelector('[data-component="Carousel.Item"]') &&
      !shelf.closest('[data-component="Skeleton.Root"]'),
  )

/** The cards of a shelf, at once or when the scroll reaches them. */
const enterShelf = (shelf: HTMLElement, from: 'bottom' | 'none' = 'bottom') =>
  enter(shelf, {
    targets: '[data-component="Carousel.Item"]',
    from,
    autoplay: 'visible',
  })

/**
 * The shelves a server island brings, before the browser paints them. In view, they
 * only fade: their cards stand where their skeletons were.
 */
const enterIslands = (mutations: MutationRecord[]) => {
  for (const { addedNodes } of mutations) {
    for (const node of addedNodes) {
      if (node instanceof HTMLElement && node.matches('astro-island')) {
        for (const shelf of shelvesIn(node)) {
          enterShelf(shelf, isShown(shelf) ? 'none' : 'bottom')
        }
      }
    }
  }
}

const enterShelves = (root: HTMLElement, forward: boolean) => {
  for (const shelf of shelvesIn(root)) {
    if (shelf.offsetHeight > 0 && (forward || !isShown(shelf))) {
      enterShelf(shelf)
    }
  }
}

/** Created in the browser: the islands that import this also render on the server. */
let islands: MutationObserver | undefined

const enterPage = (forward: boolean) => {
  const page = main()
  if (!page) return
  if (forward) enterParts(page)
  enterLists(page, forward)
  enterShelves(page, forward)
  islands ??= new MutationObserver(enterIslands)
  islands.observe(page, { childList: true, subtree: true })
}

/** What a tab, a filter or a sort shows: call it once the page is up to date. */
export const enterResults = () => {
  const page = main()
  if (!page) return
  enterLists(page, true)
  enterShelves(page, true)
}

/** Follows Astro's router. Call it once, after the scroll is restored. */
export function startEntrances() {
  let back = false
  document.addEventListener('astro:before-swap', (event) => {
    back = (event as TransitionBeforeSwapEvent).navigationType === 'traverse'
    islands?.disconnect()
    for (const motion of motions.values()) motion.revert()
    motions.clear()
  })
  document.addEventListener('astro:after-swap', () => {
    if (!back) enterPage(true)
  })
  enterPage(false)
}

import type {
  TransitionBeforePreparationEvent,
  TransitionBeforeSwapEvent,
} from 'astro:transitions/client'

import { type SharedElement, shareElement } from '@guillaumecatel/motion/page'

/**
 * The cover of an album, a playlist or an artist goes from its card to the
 * header of its page, and back. The covers say what they show in `data-cover`
 * (`album/42`, as in the address of its page): the same one may show in several
 * shelves, so the one to move is chosen at each navigation.
 */

const covers = (root: ParentNode) => [
  ...root.querySelectorAll<HTMLElement>('[data-cover]'),
]

/** The cover in the header of the page, not on a card. */
const isHeader = (cover: HTMLElement) =>
  cover.closest('[data-component="PageHeader.Media"]') !== null

const headerCover = () => covers(document).find(isHeader)

/** Whether the page shows it: a shelf and the page hide what they scroll. */
const isShown = (cover: HTMLElement) => {
  const main = cover.closest('[data-component="Shell.Main"]')
  if (!main) return false
  const page = main.getBoundingClientRect()
  const { left, right, top, bottom } = cover.getBoundingClientRect()
  return (
    left < page.right &&
    right > page.left &&
    top < page.bottom &&
    bottom > page.top
  )
}

/** The card of what this address shows. */
const cardCover = (key: string | undefined) =>
  key
    ? covers(document).find(
        (cover) =>
          cover.dataset.cover === key && !isHeader(cover) && isShown(cover),
      )
    : undefined

/** `album/42`, of `/fr/album/42`. */
const keyOf = ({ pathname }: URL) => pathname.split('/').slice(-2).join('/')

/**
 * Follows Astro's router. Call it once, after what restores the scroll of the
 * page: a card only takes the cover back where it shows.
 */
export function startPageTransitions() {
  let shared: SharedElement | undefined
  let findNext: () => HTMLElement | undefined

  document.addEventListener('astro:before-preparation', (event) => {
    const { to, sourceElement } = event as TransitionBeforePreparationEvent
    shared?.end()
    shared = undefined

    const key = keyOf(to)
    const pressed = sourceElement
      ?.closest('[data-component="MediaCard.Root"]')
      ?.querySelector<HTMLElement>('[data-cover]')
    const card = pressed ?? cardCover(key)
    const header = headerCover()
    if (card) {
      shared = shareElement(card)
      findNext = headerCover
    } else if (header) {
      const { cover } = header.dataset
      shared = shareElement(header)
      findNext = () => cardCover(cover)
    }
  })

  document.addEventListener('astro:after-swap', () => shared?.enter(findNext()))

  document.addEventListener('astro:before-swap', (event) => {
    shared?.follow((event as TransitionBeforeSwapEvent).viewTransition)
  })
}

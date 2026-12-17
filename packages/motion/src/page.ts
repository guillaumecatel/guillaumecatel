import { readDuration } from './tokens'

/** Name of the shared element in the view transition (see `page.css`). */
const NAME = 'ds-shared'

/** An element which goes from one page to the next. */
export interface SharedElement {
  /** Once the new page is in place: the element it becomes there, if any. */
  enter(to: HTMLElement | null | undefined): void
  /** With the transition of the browser: moves smoothly, and ends with it. */
  follow(transition: ViewTransition): void
  /** Forgets it: `follow` does it, unless the navigation stops before. */
  end(): void
}

/** Until its own picture loads, an image shows the one it takes over from. */
function handOver(from: HTMLElement, to: HTMLElement) {
  if (!(from instanceof HTMLImageElement && to instanceof HTMLImageElement)) {
    return
  }
  if (!from.currentSrc || (to.complete && to.naturalWidth > 0)) return
  const { background } = to.style
  to.style.background = `center / cover url(${JSON.stringify(from.currentSrc)})`
  const restore = () => {
    to.style.background = background
  }
  to.addEventListener('load', restore, { once: true })
  to.addEventListener('error', restore, { once: true })
}

/**
 * The browser animates the width and the height of the element, which waits for
 * the scripts of the new page: a scale does not, the compositor runs it alone.
 */
function scaleInstead() {
  const group = document
    .getAnimations()
    .map(({ effect }) => effect)
    .find(
      (effect): effect is KeyframeEffect =>
        effect instanceof KeyframeEffect &&
        effect.pseudoElement === `::view-transition-group(${NAME})`,
    )
  const [from, to] = group?.getKeyframes() ?? []
  if (!group || !from || !to) return
  const ratio = (side: 'width' | 'height') =>
    Number.parseFloat(String(from[side])) / Number.parseFloat(String(to[side]))
  const [x, y] = [ratio('width'), ratio('height')]
  if (!Number.isFinite(x) || !Number.isFinite(y)) return
  const move = from.transform === 'none' ? '' : from.transform
  group.setKeyframes([
    { transform: `${move} scale(${x}, ${y})` },
    { transform: to.transform as string },
  ])
}

/**
 * Makes an element of the current page go to its place in the next one. Call it
 * before the router captures the page.
 *
 * The name is only given for the time of a transition: the browser gives the
 * whole transition up when two elements of a page have the same.
 */
export function shareElement(from: HTMLElement): SharedElement {
  let named: HTMLElement | undefined
  const name = (element?: HTMLElement) => {
    if (named) named.style.viewTransitionName = ''
    if (element) element.style.viewTransitionName = NAME
    named = element
  }
  const end = () => name()
  name(from)
  return {
    enter(to) {
      name(to ?? undefined)
      if (to) handOver(from, to)
    },
    follow({ ready, finished }) {
      // Skipped (a hidden tab, another transition), the page still changes.
      ready.then(scaleInstead).catch(() => {})
      finished.then(end, end)
    },
    end,
  }
}

export interface ChangePageOptions {
  /** @default 'fade' */
  effect?: 'fade' | 'slide'
  /** Where a `slide` goes. @default 'forward' */
  direction?: 'forward' | 'back'
  /** The element both pages share, on the current one. */
  from?: HTMLElement | null
  /** Finds it on the new one, once in place. */
  to?: () => HTMLElement | null | undefined
}

/**
 * Changes the page with a transition, in an application whose router has none:
 * `update` puts the new page in place. Resolves at the end of the transition.
 */
export async function changePage(
  update: () => void | Promise<void>,
  { effect = 'fade', direction = 'forward', from, to }: ChangePageOptions = {},
): Promise<void> {
  const root = document.documentElement
  if (!document.startViewTransition || !readDuration(root, 'slow')) {
    await update()
    return
  }

  root.dataset.pageTransition = effect
  root.dataset.pageDirection = direction
  const shared = from ? shareElement(from) : undefined
  const transition = document.startViewTransition(async () => {
    await update()
    shared?.enter(to?.())
  })
  shared?.follow(transition)
  transition.ready.catch(() => {})
  try {
    await transition.finished
  } finally {
    // Another transition may have started since, with its own.
    if (!document.activeViewTransition) {
      delete root.dataset.pageTransition
      delete root.dataset.pageDirection
    }
  }
}

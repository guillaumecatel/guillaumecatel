import { animate } from 'animejs/animation'
import { cubicBezier } from 'animejs/easings/cubic-bezier'

import { type Autoplay, onVisible } from './autoplay'
import { type Motion, still } from './motion'
import { type Duration, type Easing, readDuration, readEasing } from './tokens'

export type { Autoplay, Motion }

export interface CountOptions {
  /** The number the element shows: where the count ends. */
  to: number
  /** @default 0 */
  from?: number
  /** Writes the number, as the content does. In the language of the page by default. */
  format?: (value: number) => string
  /** @default 'long' */
  duration?: Duration
  /** @default 'emphasized' */
  easing?: Easing
  /** `visible`: on scroll. `false`: with `play()`. @default true */
  autoplay?: Autoplay
}

/** Decimals of a number: 2 for 4.25. */
const decimalsOf = (value: number) => String(value).split('.')[1]?.length ?? 0

/**
 * Counts up, or down, to the number an element shows. The number stays there until
 * it plays, for search engines and screen readers, and its nodes come back at the
 * end.
 */
export function count(
  root: HTMLElement,
  {
    to,
    from = 0,
    format,
    duration = 'long',
    easing = 'emphasized',
    autoplay = true,
  }: CountOptions,
): Motion {
  const time = readDuration(root, duration)
  if (!time) return still()

  const decimals = decimalsOf(to)
  const write =
    format ??
    new Intl.NumberFormat(
      root.closest<HTMLElement>('[lang]')?.lang || undefined,
      { minimumFractionDigits: decimals, maximumFractionDigits: decimals },
    ).format
  const { promise, resolve } = Promise.withResolvers<void>()
  const nodes = [...root.childNodes]
  const number = { value: from }
  let animation: ReturnType<typeof animate> | undefined
  let over = false
  let unwatch: (() => void) | undefined

  const end = () => {
    if (over) return
    over = true
    unwatch?.()
    if (animation) {
      animation.cancel()
      root.replaceChildren(...nodes)
    }
    resolve()
  }
  const play = () => {
    if (over) return
    unwatch?.()
    if (animation) {
      animation.play()
      return
    }
    // A box of the size of the number, with digits of one width, aligned on the last
    // one: neither what is around it nor its unit moves while it counts.
    const range = document.createRange()
    range.selectNodeContents(root)
    const box = document.createElement('span')
    Object.assign(box.style, {
      display: 'inline-block',
      inlineSize: `${range.getBoundingClientRect().width}px`,
      textAlign: 'right',
      whiteSpace: 'nowrap',
      fontVariantNumeric: 'tabular-nums',
    })
    const text = new Text(write(from))
    box.append(text)
    root.replaceChildren(box)
    animation = animate(number, {
      value: to,
      duration: time,
      ease: cubicBezier(...readEasing(root, easing)),
      onUpdate: () => {
        text.data = write(Number(number.value.toFixed(decimals)))
      },
      onComplete: end,
    })
  }

  if (autoplay === true) play()
  if (autoplay === 'visible') unwatch = onVisible([root], play, end)

  return {
    finished: promise,
    play,
    pause: () => void animation?.pause(),
    revert: end,
  }
}

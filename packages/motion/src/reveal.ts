import { waapi } from 'animejs/waapi'

import { type Entrance, resolveEntrance } from './entrance'
import { type Motion, still } from './motion'

export type { Entrance, Motion }

export interface RevealOptions extends Entrance {
  /** `false`: hidden until `play()`. @default true */
  autoplay?: boolean
}

/**
 * Brings an element, or the ones `targets` selects in it, into view: a fade and
 * a short move. It plays once, then leaves no style behind.
 *
 * Runs on the Web Animations API, off the main thread.
 */
export function reveal(
  root: HTMLElement,
  { autoplay = true, ...entrance }: RevealOptions = {},
): Motion {
  const { elements, duration, bezier, delay, styles } = resolveEntrance(
    root,
    entrance,
  )
  if (!duration || elements.length === 0) return still()

  const { promise, resolve } = Promise.withResolvers<void>()
  const animation = waapi.animate(elements, {
    ...styles,
    duration,
    delay,
    ease: `cubic-bezier(${bezier})`,
    autoplay,
    onComplete: (self) => {
      self.revert()
      resolve()
    },
  })

  return {
    finished: promise,
    play: () => void animation.play(),
    pause: () => void animation.pause(),
    revert() {
      animation.revert()
      resolve()
    },
  }
}

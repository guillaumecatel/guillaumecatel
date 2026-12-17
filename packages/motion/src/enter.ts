import { waapi } from 'animejs/waapi'

import { type Autoplay, onVisible } from './autoplay'
import type { ResolvedEntrance } from './entrance'
import type { Motion } from './motion'

/**
 * Plays an entrance once, then leaves no style behind. Runs on the Web Animations
 * API, off the main thread.
 */
export function enter(
  elements: HTMLElement[],
  { duration, bezier, styles }: ResolvedEntrance,
  delay: (element: unknown, index?: number) => number,
  autoplay: Autoplay,
): Motion {
  const { promise, resolve } = Promise.withResolvers<void>()
  const animation = waapi.animate(elements, {
    ...styles,
    duration,
    delay,
    ease: `cubic-bezier(${bezier})`,
    autoplay: autoplay === true,
    onComplete: (self) => {
      self.revert()
      resolve()
    },
  })

  let unwatch: (() => void) | undefined
  const play = () => {
    unwatch?.()
    animation.play()
  }
  const revert = () => {
    unwatch?.()
    animation.revert()
    resolve()
  }
  if (autoplay === 'visible') unwatch = onVisible(elements, play, revert)

  return {
    finished: promise,
    play,
    pause: () => void animation.pause(),
    revert,
  }
}

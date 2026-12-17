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

/**
 * Holds every element until it shows in the viewport. Those that show together
 * come one after the other: the first screen at once, then the rest on scroll.
 */
export function enterEach(
  elements: HTMLElement[],
  entrance: ResolvedEntrance,
): Motion {
  const { promise, resolve } = Promise.withResolvers<void>()
  const waiting = new Map(
    elements.map((element) => [
      element,
      enter([element], entrance, () => 0, false),
    ]),
  )
  const running = new Set<Motion>()

  const start = (batch: HTMLElement[]) => {
    const last = batch.at(-1)
    if (!last) return
    // Up to the last one: those the scroll jumped over are there on the way back.
    for (const [element, motion] of waiting) {
      observer.unobserve(element)
      motion.revert()
      waiting.delete(element)
      if (element === last) break
    }
    const motion = enter(batch, entrance, entrance.delay, true)
    running.add(motion)
    motion.finished.then(() => {
      running.delete(motion)
      if (waiting.size === 0 && running.size === 0) end()
    })
  }
  const observer = new IntersectionObserver((entries) =>
    start(
      entries
        .filter(({ isIntersecting }) => isIntersecting)
        .map(({ target }) => target as HTMLElement)
        .filter((element) => waiting.has(element)),
    ),
  )
  const end = () => {
    observer.disconnect()
    window.removeEventListener('beforeprint', revert)
    resolve()
  }
  const revert = () => {
    for (const motion of [...waiting.values(), ...running]) motion.revert()
    waiting.clear()
    running.clear()
    end()
  }
  for (const element of elements) observer.observe(element)
  // What never showed must be on the paper.
  window.addEventListener('beforeprint', revert, { once: true })

  return {
    finished: promise,
    play() {
      for (const motion of running) motion.play()
      start([...waiting.keys()])
    },
    pause() {
      for (const motion of running) motion.pause()
    },
    revert,
  }
}

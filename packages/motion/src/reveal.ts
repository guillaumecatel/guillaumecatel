import type { Autoplay } from './autoplay'
import { enter, enterEach } from './enter'
import { type Entrance, resolveEntrance } from './entrance'
import { type Motion, still } from './motion'

export type { Autoplay, Entrance, Motion }

export interface RevealOptions extends Entrance {
  /**
   * `visible`: all of them once one scrolls into view. `each`: each one as it does,
   * for a long list. `false`: hidden until `play()`.
   * @default true
   */
  autoplay?: Autoplay | 'each'
}

/**
 * Brings an element, or the ones `targets` selects in it, into view: a fade and
 * a short move, once.
 */
export function reveal(
  root: HTMLElement,
  { autoplay = true, ...options }: RevealOptions = {},
): Motion {
  const entrance = resolveEntrance(root, options)
  const { elements, duration, delay } = entrance
  if (!duration || elements.length === 0) return still()
  if (autoplay === 'each') return enterEach(elements, entrance)
  return enter(elements, entrance, delay, autoplay)
}

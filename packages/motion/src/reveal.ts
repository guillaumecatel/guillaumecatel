import type { Autoplay } from './autoplay'
import { enter } from './enter'
import { type Entrance, resolveEntrance } from './entrance'
import { type Motion, still } from './motion'

export type { Autoplay, Entrance, Motion }

export interface RevealOptions extends Entrance {
  /** `visible`: on scroll. `false`: hidden until `play()`. @default true */
  autoplay?: Autoplay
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
  return enter(elements, entrance, delay, autoplay)
}

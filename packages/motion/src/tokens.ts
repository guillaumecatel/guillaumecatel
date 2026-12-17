/**
 * The design tokens an animation reads, from the CSS variables of the element:
 * it follows the theme and the motion preference (`data-motion`,
 * `prefers-reduced-motion`) the element is in.
 */

export type Duration = 'instant' | 'fast' | 'normal' | 'slow' | 'long'
export type Easing =
  'standard' | 'decelerate' | 'accelerate' | 'emphasized' | 'overshoot'
export type Space = 'xs' | 'sm' | 'md' | 'lg' | 'xl'

const read = (element: Element, name: string) =>
  getComputedStyle(element).getPropertyValue(`--ds-${name}`).trim()

/** Milliseconds of a CSS time (`240ms`, `.24s`), 0 when there is none. */
export function parseTime(value: string): number {
  const time = Number.parseFloat(value)
  if (Number.isNaN(time)) return 0
  return value.endsWith('ms') ? time : time * 1000
}

/** The four numbers of a `cubic-bezier()`, linear when there is none. */
export function parseBezier(value: string): [number, number, number, number] {
  const [x1, y1, x2, y2] = (/^cubic-bezier\((.+)\)$/.exec(value)?.[1] ?? '')
    .split(',')
    .map(Number.parseFloat)
  return [x1 || 0, y1 || 0, x2 ?? 1, y2 ?? 1]
}

/** Milliseconds of `duration.*`: 0 with reduced motion, or without the tokens. */
export const readDuration = (element: Element, name: Duration) =>
  parseTime(read(element, `duration-${name}`))

/** Control points of `easing.*`. */
export const readEasing = (element: Element, name: Easing) =>
  parseBezier(read(element, `easing-${name}`))

/** CSS length of `space.*`, as written in the theme: `1rem`. */
export const readSpace = (element: Element, name: Space) =>
  read(element, `space-${name}`) || '0px'

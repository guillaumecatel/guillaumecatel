import {
  type Duration,
  type Easing,
  readDuration,
  readEasing,
  readSpace,
  type Space,
} from './tokens'

/** The side an element comes from; `start` and `end` follow the text direction. */
export type Side = 'top' | 'bottom' | 'start' | 'end' | 'none'

/** How elements come into view. Every value is the name of a design token. */
export interface Entrance {
  /**
   * Elements to animate: a selector inside the root, or the elements themselves.
   * The root without it.
   */
  targets?: string | HTMLElement[]
  /** @default 'bottom' */
  from?: Side
  /** Space they cross (`space.*`). @default 'md' */
  distance?: Space
  /** @default 'slow' */
  duration?: Duration
  /** @default 'decelerate' */
  easing?: Easing
  /** Time between an element and the next one: all at once without it. */
  stagger?: Duration
}

/** `translate` at the start and at the end, in the same unit. */
export function translation(
  from: Exclude<Side, 'none'>,
  distance: string,
  direction: string,
): [string, string] {
  const unit = distance.replace(/^[\d.]+/, '')
  const toLeft = (from === 'start') === (direction !== 'rtl')
  const start = {
    top: `0${unit} -${distance}`,
    bottom: `0${unit} ${distance}`,
    start: `${toLeft ? '-' : ''}${distance} 0${unit}`,
    end: `${toLeft ? '-' : ''}${distance} 0${unit}`,
  }[from]
  return [start, `0${unit} 0${unit}`]
}

/** Reads the tokens of an entrance, for anime.js. */
export function resolveEntrance(
  root: HTMLElement,
  {
    targets,
    from = 'bottom',
    distance = 'md',
    duration = 'slow',
    easing = 'decelerate',
    stagger,
  }: Entrance,
) {
  const gap = stagger ? readDuration(root, stagger) : 0
  return {
    elements:
      typeof targets === 'string'
        ? [...root.querySelectorAll<HTMLElement>(targets)]
        : (targets ?? [root]),
    duration: readDuration(root, duration),
    bezier: readEasing(root, easing),
    delay: (_: unknown, index = 0) => index * gap,
    styles: {
      opacity: [0, 1] as [number, number],
      ...(from !== 'none' && {
        translate: translation(
          from,
          readSpace(root, distance),
          getComputedStyle(root).direction,
        ),
      }),
    },
  }
}

export type ResolvedEntrance = ReturnType<typeof resolveEntrance>

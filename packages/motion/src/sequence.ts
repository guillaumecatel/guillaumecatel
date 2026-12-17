import { cubicBezier } from 'animejs/easings/cubic-bezier'
import { createTimeline } from 'animejs/timeline'

import { type Autoplay, onVisible } from './autoplay'
import { type Entrance, resolveEntrance } from './entrance'
import { type Motion, still } from './motion'
import { type Duration, readDuration } from './tokens'

export type { Autoplay, Entrance, Motion }

export interface Step extends Entrance {
  /** Starts this long before the end of the previous step: after it without it. */
  overlap?: Duration
}

export interface SequenceOptions {
  /** `visible`: on scroll. `false`: hidden until `play()`. @default true */
  autoplay?: Autoplay
}

export interface Sequence extends Motion {
  /** Position, from 0 to 1. */
  readonly progress: number
  /** Plays back to the start, where the content is hidden. */
  reverse(): void
  /** Moves to a position, from 0 to 1. */
  seek(progress: number): void
}

/**
 * Brings the parts of an element into view one step after the other, on a
 * timeline that can be paused, reversed and moved.
 */
export function sequence(
  root: HTMLElement,
  steps: Step[],
  { autoplay = true }: SequenceOptions = {},
): Sequence {
  const entrances = steps
    .map(({ overlap, ...entrance }) => ({
      ...resolveEntrance(root, entrance),
      overlap: overlap ? readDuration(root, overlap) : 0,
    }))
    .filter(({ elements, duration }) => duration && elements.length > 0)
  if (entrances.length === 0) {
    return { ...still(), progress: 1, reverse() {}, seek() {} }
  }

  const elements = new Set(entrances.flatMap((entrance) => entrance.elements))
  const inline = [...elements].map(({ style }) => {
    const { opacity, translate, transition } = style
    return { style, before: { opacity, translate, transition } }
  })
  /** The CSS transitions of the elements would lag behind the timeline. */
  const hold = () => {
    for (const { style } of inline) style.transition = 'none'
  }
  /**
   * Gives the inline styles back: a `translate` left behind, even of 0, would
   * hold the fixed elements and the layers of the content.
   */
  const restore = () => {
    for (const { style, before } of inline) {
      style.opacity = before.opacity
      style.translate = before.translate
    }
    // Applied before the transitions are back, so that they do not play.
    root.getBoundingClientRect()
    for (const { style, before } of inline) style.transition = before.transition
  }

  let run = Promise.withResolvers<void>()
  let over = false
  const finish = () => {
    over = true
    run.resolve()
  }
  const timeline = createTimeline({
    autoplay: false,
    onComplete: (self) => {
      if (!self.reversed) restore()
      finish()
    },
  })
  for (const {
    elements: targets,
    styles,
    duration,
    bezier,
    delay,
    overlap,
  } of entrances) {
    timeline.add(
      targets,
      { ...styles, duration, delay, ease: cubicBezier(...bezier) },
      `-=${overlap}`,
    )
  }

  /** anime.js counts from the end when it plays backwards: here, 0 is the start. */
  const position = (progress: number) =>
    timeline.reversed ? 1 - progress : progress

  let unwatch: (() => void) | undefined
  const start = (direction: 'play' | 'reverse') => {
    unwatch?.()
    // Already there: nothing would play, nor end.
    const end = direction === 'play' ? 1 : 0
    if (over && position(timeline.progress) === end) return
    // A new promise once the last run is over; a pause does not end it.
    if (over) run = Promise.withResolvers<void>()
    over = false
    hold()
    timeline[direction]()
  }
  const revert = () => {
    unwatch?.()
    timeline.revert()
    restore()
    finish()
  }
  hold()
  if (autoplay === true) timeline.play()
  if (autoplay === 'visible') {
    unwatch = onVisible([...elements], () => start('play'), revert)
  }

  return {
    get finished() {
      return run.promise
    },
    get progress() {
      return position(timeline.progress)
    },
    play: () => start('play'),
    pause: () => void timeline.pause(),
    reverse: () => start('reverse'),
    seek(progress) {
      hold()
      timeline.seek(position(progress) * timeline.duration)
    },
    revert,
  }
}

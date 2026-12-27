import { tv } from 'tailwind-variants/lite'

import { focusRing } from '../shared'

/**
 * Two or three places as one control, in the look of `segment-group`: links,
 * where `SegmentField` chooses a value.
 */
export const segmentNav = tv({
  slots: {
    root: 'inline-grid max-w-full auto-cols-fr grid-flow-col rounded-(--ds-segment-group-radius) bg-(--ds-segment-group-bg) p-(--ds-segment-group-padding)',
    link: [
      'flex min-h-[calc(var(--ds-segment-group-height-md)-var(--ds-segment-group-padding)*2)] items-center justify-center rounded-[calc(var(--ds-segment-group-radius)-var(--ds-segment-group-padding))] px-(--ds-segment-group-padding-x-md) text-center text-action-md text-fg-muted transition-control hover:text-fg',
      'aria-[current]:bg-(--ds-segment-group-indicator) aria-[current]:text-fg aria-[current]:shadow-xs aria-[current]:inset-ring aria-[current]:inset-ring-(--ds-segment-group-indicator-border)',
      focusRing,
    ],
  },
})

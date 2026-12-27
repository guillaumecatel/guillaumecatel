import { tv } from 'tailwind-variants/lite'

import { label } from '../shared'

export const segmentGroup = tv({
  slots: {
    root: [
      'relative isolate inline-flex w-fit max-w-full items-stretch rounded-(--ds-segment-group-radius) bg-(--ds-segment-group-bg) p-(--ds-segment-group-padding)',
      'data-[orientation=vertical]:flex-col',
    ],
    indicator: [
      '-z-(--ds-z-raised) rounded-[calc(var(--ds-segment-group-radius)-var(--ds-segment-group-padding))] bg-(--ds-segment-group-indicator) shadow-xs inset-ring inset-ring-(--ds-segment-group-indicator-border)',
      'w-(--width) h-(--height) top-(--top) left-(--left) [--transition-duration:var(--ds-duration-normal)] [--transition-timing-function:var(--ds-easing-standard)]',
    ],
    item: [
      // As wide as its text; short of room, the text wraps.
      'relative inline-flex flex-auto cursor-pointer select-none items-center justify-center text-center rounded-[calc(var(--ds-segment-group-radius)-var(--ds-segment-group-padding))]',
      'text-fg-muted transition-control hover:text-fg',
      'has-focus-visible:focus-ring',
      'data-[state=checked]:text-fg',
      'data-disabled:cursor-not-allowed data-disabled:text-fg-disabled',
    ],
    itemControl: '',
    itemHiddenInput: '',
    itemText: '',
    label: `${label} sr-only`,
  },
  variants: {
    size: {
      sm: {
        item: 'min-h-[calc(var(--ds-segment-group-height-sm)-var(--ds-segment-group-padding)*2)] px-(--ds-segment-group-padding-x-sm) text-action-sm',
      },
      md: {
        item: 'min-h-[calc(var(--ds-segment-group-height-md)-var(--ds-segment-group-padding)*2)] px-(--ds-segment-group-padding-x-md) text-action-md',
      },
      lg: {
        item: 'min-h-[calc(var(--ds-segment-group-height-lg)-var(--ds-segment-group-padding)*2)] px-(--ds-segment-group-padding-x-lg) text-action-lg',
      },
    },
  },
  defaultVariants: { size: 'md' },
})

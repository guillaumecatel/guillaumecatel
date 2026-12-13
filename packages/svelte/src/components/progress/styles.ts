import { tv } from 'tailwind-variants/lite'

import { label } from '../../recipes'

export const styles = tv({
  slots: {
    root: 'grid w-full grid-cols-[1fr_auto] items-center gap-x-sm gap-y-2xs',
    circle: 'col-span-2',
    circleRange: 'stroke-(--range) transition-layout [stroke-linecap:round]',
    circleTrack: 'stroke-(--track)',
    label,
    range: 'h-full rounded-full bg-(--range) transition-layout',
    track:
      'col-span-2 w-full overflow-hidden rounded-(--ds-progress-radius) bg-(--track)',
    valueText: 'justify-self-end text-caption text-fg-muted tabular-nums',
    view: 'col-span-2 text-body-sm text-fg-muted',
  },
  variants: {
    size: {
      sm: {
        track: 'h-(--ds-progress-track-size-sm)',
        root: '[--size:var(--ds-progress-circle-size-sm)] [--thickness:var(--ds-progress-circle-thickness-sm)]',
      },
      md: {
        track: 'h-(--ds-progress-track-size-md)',
        root: '[--size:var(--ds-progress-circle-size-md)] [--thickness:var(--ds-progress-circle-thickness-md)]',
      },
      lg: {
        track: 'h-(--ds-progress-track-size-lg)',
        root: '[--size:var(--ds-progress-circle-size-lg)] [--thickness:var(--ds-progress-circle-thickness-lg)]',
      },
    },
    tone: {
      accent: {
        root: '[--range:var(--ds-color-accent-solid)] [--track:var(--ds-color-accent-track)]',
      },
      success: {
        root: '[--range:var(--ds-color-success-solid)] [--track:var(--ds-color-control-track)]',
      },
      danger: {
        root: '[--range:var(--ds-color-danger-solid)] [--track:var(--ds-color-control-track)]',
      },
      neutral: {
        root: '[--range:var(--ds-color-neutral-solid)] [--track:var(--ds-color-control-track)]',
      },
    },
  },
  defaultVariants: { size: 'md', tone: 'accent' },
})

import { tv } from 'tailwind-variants/lite'

import { label } from '../../recipes'

export const styles = tv({
  slots: {
    root: 'grid w-full grid-cols-[1fr_auto] items-center gap-x-sm gap-y-2xs data-[orientation=vertical]:h-full',
    control:
      'relative col-span-2 flex items-center data-[orientation=vertical]:h-full data-[orientation=vertical]:flex-col',
    draggingIndicator:
      'rounded-(--ds-tooltip-radius) bg-(--ds-tooltip-bg) px-(--ds-tooltip-padding-x) py-(--ds-tooltip-padding-y) text-action-sm text-(--ds-tooltip-fg)',
    hiddenInput: '',
    label,
    marker: 'text-caption text-fg-muted',
    markerGroup: 'col-span-2 mt-2xs',
    range:
      'bg-(--ds-slider-range) data-disabled:bg-fg-disabled data-[orientation=horizontal]:h-full data-[orientation=vertical]:w-full',
    thumb: [
      'block cursor-grab rounded-full border-(length:--ds-border-width-md) border-(--ds-slider-thumb-border) bg-(--ds-slider-thumb) shadow-sm',
      'outline-none transition-control focus-visible:focus-ring data-dragging:cursor-grabbing',
      'data-disabled:cursor-not-allowed data-disabled:border-fg-disabled',
    ],
    track:
      'relative flex-1 overflow-hidden rounded-full bg-(--ds-slider-track)',
    valueText: 'justify-self-end text-caption text-fg-muted tabular-nums',
  },
  variants: {
    size: {
      sm: {
        control: 'min-h-(--ds-slider-thumb-size-sm)',
        track:
          'data-[orientation=horizontal]:h-(--ds-slider-track-size-sm) data-[orientation=vertical]:w-(--ds-slider-track-size-sm)',
        thumb: 'size-(--ds-slider-thumb-size-sm)',
      },
      md: {
        control: 'min-h-(--ds-slider-thumb-size-md)',
        track:
          'data-[orientation=horizontal]:h-(--ds-slider-track-size-md) data-[orientation=vertical]:w-(--ds-slider-track-size-md)',
        thumb: 'size-(--ds-slider-thumb-size-md)',
      },
      lg: {
        control: 'min-h-(--ds-slider-thumb-size-lg)',
        track:
          'data-[orientation=horizontal]:h-(--ds-slider-track-size-lg) data-[orientation=vertical]:w-(--ds-slider-track-size-lg)',
        thumb: 'size-(--ds-slider-thumb-size-lg)',
      },
    },
  },
  defaultVariants: { size: 'md' },
})

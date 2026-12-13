import { tv } from 'tailwind-variants/lite'

export const styles = tv({
  slots: {
    root: 'inline-grid place-items-center',
    // Both indicators share the grid cell; presence keeps the leaving one
    // mounted until its exit animation ends.
    indicator: [
      'inline-flex [grid-area:1/1] items-center justify-center',
      'data-[state=open]:animate-swap-in data-[state=closed]:animate-swap-out',
    ],
  },
  variants: {
    effect: {
      fade: {},
      scale: { indicator: '[--swap-scale:0.4]' },
      rotate: {
        indicator: '[--swap-rotate-from:-90deg] [--swap-rotate-to:90deg]',
      },
      flip: {
        indicator: '[--swap-rotate-from:y_90deg] [--swap-rotate-to:y_-90deg]',
      },
    },
  },
  defaultVariants: {
    effect: 'fade',
  },
})

import { tv } from 'tailwind-variants/lite'

export const spinner = tv({
  slots: {
    root: 'inline-flex shrink-0 items-center justify-center',
    circle:
      'block aspect-square rounded-full border-current border-t-transparent border-r-transparent animate-spin',
    label: 'sr-only',
  },
  variants: {
    size: {
      sm: {
        circle:
          'size-(--ds-spinner-size-sm) border-(length:--ds-spinner-thickness-sm)',
      },
      md: {
        circle:
          'size-(--ds-spinner-size-md) border-(length:--ds-spinner-thickness-md)',
      },
      lg: {
        circle:
          'size-(--ds-spinner-size-lg) border-(length:--ds-spinner-thickness-lg)',
      },
    },
    tone: {
      current: { root: 'text-current' },
      accent: { root: 'text-accent-fg' },
      muted: { root: 'text-fg-muted' },
    },
  },
  defaultVariants: { size: 'md', tone: 'accent' },
})

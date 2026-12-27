import { tv } from 'tailwind-variants/lite'

export const separator = tv({
  base: 'shrink-0 border-0 bg-(--ds-separator-color)',
  variants: {
    orientation: {
      horizontal: 'h-(--ds-separator-thickness) w-full',
      vertical: 'h-auto w-(--ds-separator-thickness) self-stretch',
    },
  },
  defaultVariants: { orientation: 'horizontal' },
})

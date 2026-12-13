import { tv } from 'tailwind-variants/lite'

export const styles = tv({
  base: 'inline-flex shrink-0 items-center justify-center [&>svg]:size-full',
  variants: {
    size: {
      xs: 'size-icon-xs',
      sm: 'size-icon-sm',
      md: 'size-icon-md',
      lg: 'size-icon-lg',
      xl: 'size-icon-xl',
    },
    /** Mirrored in right-to-left text: arrows, chevrons, other directional icons. */
    mirror: {
      true: 'rtl:-scale-x-100',
      false: '',
    },
  },
  defaultVariants: { size: 'md', mirror: false },
})

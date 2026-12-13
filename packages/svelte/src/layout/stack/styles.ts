import { tv } from 'tailwind-variants/lite'

export const styles = tv({
  base: 'flex min-w-0',
  variants: {
    /** Items move to a new line when they run out of room. */
    wrap: {
      true: 'flex-wrap',
      false: '',
    },
  },
  defaultVariants: { wrap: false },
})

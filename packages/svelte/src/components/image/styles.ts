import { tv } from 'tailwind-variants/lite'

export const styles = tv({
  // The sunken surface shows while the image loads, or when it fails.
  base: 'block max-w-full bg-surface-sunken object-cover',
  variants: {
    /** Width over height; `auto` keeps the image's own. */
    ratio: {
      auto: '',
      square: 'aspect-square',
      landscape: 'aspect-4/3',
      portrait: 'aspect-3/4',
      video: 'aspect-16/9',
    },
    /** `full` fills its container; the other sizes are square thumbnails. */
    size: {
      full: 'w-full',
      sm: 'size-avatar-md',
      md: 'size-avatar-lg',
      lg: 'size-avatar-xl',
    },
    shape: {
      square: 'rounded-none',
      rounded: 'rounded-element',
      circle: 'rounded-full',
    },
    /** Hairline border, so a light image keeps its edge on a light page. */
    bordered: {
      true: 'border border-border',
      false: '',
    },
  },
  defaultVariants: {
    ratio: 'auto',
    size: 'full',
    shape: 'square',
    bordered: false,
  },
})

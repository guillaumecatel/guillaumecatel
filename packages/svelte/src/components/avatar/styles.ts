import { tv } from 'tailwind-variants/lite'

export const styles = tv({
  slots: {
    root: 'relative inline-flex shrink-0 select-none items-center justify-center overflow-hidden rounded-(--ds-avatar-radius) bg-(--ds-avatar-bg) align-middle',
    image: 'size-full object-cover',
    fallback:
      'inline-flex size-full items-center justify-center uppercase text-(--ds-avatar-fg) [&_svg]:size-1/2',
  },
  variants: {
    size: {
      xs: { root: 'size-(--ds-avatar-size-xs)', fallback: 'text-caption' },
      sm: { root: 'size-(--ds-avatar-size-sm)', fallback: 'text-action-sm' },
      md: { root: 'size-(--ds-avatar-size-md)', fallback: 'text-action-md' },
      lg: { root: 'size-(--ds-avatar-size-lg)', fallback: 'text-action-lg' },
      xl: { root: 'size-(--ds-avatar-size-xl)', fallback: 'text-heading-sm' },
    },
  },
  defaultVariants: { size: 'md' },
})

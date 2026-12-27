import { tv } from 'tailwind-variants/lite'

import { toggleItem } from './toggle'

export const toggleGroup = tv({
  slots: {
    root: 'inline-flex w-fit items-center gap-3xs rounded-(--ds-toggle-radius) data-[orientation=vertical]:flex-col',
    item: 'data-focus:focus-ring',
  },
  variants: {
    size: {
      sm: { item: toggleItem({ size: 'sm' }) },
      md: { item: toggleItem({ size: 'md' }) },
      lg: { item: toggleItem({ size: 'lg' }) },
    },
  },
  defaultVariants: { size: 'md' },
})

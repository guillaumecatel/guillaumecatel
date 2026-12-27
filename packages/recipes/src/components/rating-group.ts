import { tv } from 'tailwind-variants/lite'

import { label } from '../shared'

export const ratingGroup = tv({
  slots: {
    root: 'flex flex-col gap-(--ds-field-gap)',
    control: 'inline-flex items-center gap-(--ds-rating-group-gap)',
    hiddenInput: '',
    item: [
      'relative inline-flex cursor-pointer items-center justify-center rounded-element-sm leading-none text-(--ds-rating-group-empty)',
      'outline-none transition-control target-min focus-visible:focus-ring',
      'data-highlighted:text-(--ds-rating-group-fill)',
      'data-disabled:cursor-not-allowed data-disabled:opacity-(--ds-opacity-disabled) data-readonly:cursor-default',
      '[&_svg]:size-full',
    ],
    label,
  },
  variants: {
    size: {
      sm: {
        item: 'size-(--ds-rating-group-size-sm) text-(length:--ds-rating-group-size-sm)',
      },
      md: {
        item: 'size-(--ds-rating-group-size-md) text-(length:--ds-rating-group-size-md)',
      },
      lg: {
        item: 'size-(--ds-rating-group-size-lg) text-(length:--ds-rating-group-size-lg)',
      },
    },
  },
  defaultVariants: { size: 'md' },
})

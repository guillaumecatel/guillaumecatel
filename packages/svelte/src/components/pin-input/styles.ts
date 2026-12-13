import { tv } from 'tailwind-variants/lite'

import { inputBase, label } from '../../recipes'

export const styles = tv({
  slots: {
    root: 'flex flex-col gap-(--ds-field-gap)',
    control: 'flex items-center gap-sm',
    hiddenInput: '',
    input: `${inputBase} aspect-square justify-center text-center tabular-nums`,
    label,
  },
  variants: {
    size: {
      sm: { input: 'size-(--ds-input-height-sm) text-body-sm' },
      md: { input: 'size-(--ds-input-height-md) text-body-md' },
      lg: { input: 'size-(--ds-input-height-lg) text-heading-xs' },
    },
  },
  defaultVariants: { size: 'md' },
})

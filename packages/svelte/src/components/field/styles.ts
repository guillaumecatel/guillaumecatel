import { tv } from 'tailwind-variants/lite'

import {
  errorText,
  helperText,
  input,
  label,
  requiredIndicator,
  textarea,
} from '../../recipes'

export const styles = tv({
  slots: {
    root: 'flex w-full flex-col gap-(--ds-field-gap)',
    errorText,
    helperText,
    input: '',
    label: `${label} inline-flex items-center`,
    requiredIndicator,
    select: 'cursor-pointer appearance-none',
    textarea: '',
  },
  variants: {
    size: {
      sm: {
        input: input({ size: 'sm' }),
        select: input({ size: 'sm' }),
        textarea: textarea({ size: 'sm' }),
      },
      md: {
        input: input({ size: 'md' }),
        select: input({ size: 'md' }),
        textarea: textarea({ size: 'md' }),
      },
      lg: {
        input: input({ size: 'lg' }),
        select: input({ size: 'lg' }),
        textarea: textarea({ size: 'lg' }),
      },
    },
  },
  defaultVariants: { size: 'md' },
})

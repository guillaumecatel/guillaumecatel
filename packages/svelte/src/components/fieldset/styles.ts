import { tv } from 'tailwind-variants/lite'

import { errorText, helperText } from '../../recipes'

export const styles = tv({
  slots: {
    root: 'flex min-w-0 flex-col gap-(--ds-field-fieldset-gap) border-0 p-0',
    errorText,
    helperText: `${helperText} -mt-xs`,
    legend: 'mb-2xs p-0 text-heading-xs text-fg',
  },
  variants: {},
  defaultVariants: {},
})

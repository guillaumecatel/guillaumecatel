import { tv } from 'tailwind-variants/lite'

import { bareInput, input, inputAddon, label } from '../shared'

export const passwordInput = tv({
  slots: {
    root: 'flex w-full flex-col gap-(--ds-field-gap)',
    control: '',
    indicator: 'inline-flex items-center [&_svg]:size-icon-sm',
    input: bareInput,
    label,
    visibilityTrigger: `${inputAddon} px-xs text-action-sm`,
  },
  variants: {
    size: {
      sm: { control: input({ size: 'sm' }) },
      md: { control: input({ size: 'md' }) },
      lg: { control: input({ size: 'lg' }) },
    },
  },
  defaultVariants: { size: 'md' },
})

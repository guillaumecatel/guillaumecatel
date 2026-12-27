import { tv } from 'tailwind-variants/lite'

import { bareInput, input, inputAddon, label } from '../shared'

export const numberInput = tv({
  slots: {
    root: 'flex w-full flex-col gap-(--ds-field-gap)',
    control: 'tabular-nums',
    decrementTrigger: `${inputAddon} order-first`,
    incrementTrigger: inputAddon,
    input: `${bareInput} text-center`,
    label,
    scrubber: 'cursor-ew-resize',
    valueText: 'text-body-sm text-fg-muted',
  },
  variants: {
    size: {
      sm: {
        control: input({ size: 'sm' }),
        decrementTrigger: 'size-(--ds-button-height-sm)',
        incrementTrigger: 'size-(--ds-button-height-sm)',
      },
      md: {
        control: input({ size: 'md' }),
        decrementTrigger: 'size-(--ds-button-height-sm)',
        incrementTrigger: 'size-(--ds-button-height-sm)',
      },
      lg: {
        control: input({ size: 'lg' }),
        decrementTrigger: 'size-(--ds-button-height-md)',
        incrementTrigger: 'size-(--ds-button-height-md)',
      },
    },
  },
  defaultVariants: { size: 'md' },
})

import { tv } from 'tailwind-variants/lite'

import { button, input, label } from '../../recipes'

const action = button({ variant: 'ghost', tone: 'neutral', size: 'sm' })

export const styles = tv({
  slots: {
    root: 'flex w-full flex-col gap-(--ds-field-gap)',
    area: 'flex min-w-0 items-center',
    cancelTrigger: action,
    control: 'flex items-center gap-2xs',
    editTrigger: action,
    input: '',
    label,
    preview: [
      'flex w-full cursor-text items-center rounded-(--ds-input-radius) border border-transparent text-fg',
      'transition-control hover:bg-neutral-subtle data-placeholder:text-control-placeholder',
    ],
    submitTrigger: button({ variant: 'solid', tone: 'action', size: 'sm' }),
  },
  variants: {
    size: {
      sm: {
        input: input({ size: 'sm' }),
        preview:
          'h-(--ds-input-height-sm) px-(--ds-input-padding-x-sm) text-body-sm',
      },
      md: {
        input: input({ size: 'md' }),
        preview:
          'h-(--ds-input-height-md) px-(--ds-input-padding-x-md) text-body-md',
      },
      lg: {
        input: input({ size: 'lg' }),
        preview:
          'h-(--ds-input-height-lg) px-(--ds-input-padding-x-lg) text-body-md',
      },
    },
  },
  defaultVariants: { size: 'md' },
})

import { tv } from 'tailwind-variants/lite'

import { labelBase } from '../shared'

export const switchRecipe = tv({
  slots: {
    root: 'inline-flex cursor-pointer items-center gap-(--ds-switch-gap) data-disabled:cursor-not-allowed',
    control: [
      'relative inline-flex shrink-0 items-center rounded-full bg-(--ds-switch-track-bg) p-(--ds-switch-track-padding)',
      'w-[calc(var(--thumb-size)*2+var(--ds-switch-track-padding)*2)]',
      'transition-control target-min',
      'data-focus-visible:focus-ring',
      'data-[state=checked]:inset-ring data-[state=checked]:inset-ring-(--ds-switch-track-border-checked) data-[state=checked]:bg-(--ds-switch-track-bg-checked)',
      'data-invalid:outline-danger-solid',
      'data-disabled:opacity-(--ds-opacity-disabled)',
    ],
    thumb: [
      'block size-(--thumb-size) rounded-full bg-(--ds-switch-thumb) shadow-xs',
      'transition-layout',
      'data-[state=checked]:translate-x-full data-[state=checked]:bg-(--ds-switch-thumb-checked)',
      'rtl:data-[state=checked]:-translate-x-full',
    ],
    label: labelBase,
    hiddenInput: '',
  },
  variants: {
    size: {
      sm: {
        root: '[--thumb-size:var(--ds-switch-thumb-size-sm)]',
        label: 'text-action-sm',
      },
      md: {
        root: '[--thumb-size:var(--ds-switch-thumb-size-md)]',
        label: 'text-action-md',
      },
      lg: {
        root: '[--thumb-size:var(--ds-switch-thumb-size-lg)]',
        label: 'text-action-lg',
      },
    },
  },
  defaultVariants: { size: 'md' },
})

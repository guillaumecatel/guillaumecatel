import { tv } from 'tailwind-variants/lite'

import {
  backdrop,
  closeTrigger,
  surfaceDescription,
  surfaceTitle,
  trigger,
} from '../../recipes'

export const styles = tv({
  slots: {
    root: '',
    backdrop,
    closeTrigger,
    content: [
      'relative flex max-h-full w-full flex-col gap-(--ds-dialog-gap) overflow-auto',
      'rounded-(--ds-dialog-radius) bg-surface-overlay p-(--ds-dialog-padding) text-fg shadow-(--ds-dialog-shadow) outline-none',
      'data-[state=open]:animate-enter data-[state=closed]:animate-exit',
    ],
    description: surfaceDescription,
    positioner:
      'fixed inset-0 z-(--ds-z-modal) flex items-center justify-center p-lg',
    title: `${surfaceTitle} pe-3xl`,
    trigger,
  },
  variants: {
    size: {
      sm: { content: 'max-w-(--ds-dialog-width-sm)' },
      md: { content: 'max-w-(--ds-dialog-width-md)' },
      lg: { content: 'max-w-(--ds-dialog-width-lg)' },
    },
  },
  defaultVariants: { size: 'md' },
})

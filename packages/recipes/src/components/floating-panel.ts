import { tv } from 'tailwind-variants/lite'

import { iconTrigger, trigger } from '../shared'

export const floatingPanel = tv({
  slots: {
    root: '',
    body: 'flex-1 overflow-auto p-(--ds-dialog-padding) text-body-md',
    closeTrigger: iconTrigger,
    content: [
      'relative flex size-full flex-col overflow-hidden rounded-(--ds-dialog-radius) border border-border bg-surface-overlay text-fg shadow-(--ds-dialog-shadow) outline-none',
      'data-[state=open]:animate-enter data-[state=closed]:animate-exit',
      'data-topmost:z-(--ds-z-raised)',
    ],
    control: 'flex items-center gap-3xs',
    dragTrigger: 'cursor-move select-none',
    header:
      'flex items-center justify-between gap-sm border-b border-border bg-bg-subtle ps-(--ds-dialog-padding) pe-sm py-xs',
    positioner: 'z-(--ds-z-popover)',
    resizeTrigger: [
      'data-[axis=n]:h-sm data-[axis=s]:h-sm data-[axis=e]:w-sm data-[axis=w]:w-sm',
      'data-[axis=ne]:size-md data-[axis=nw]:size-md data-[axis=se]:size-md data-[axis=sw]:size-md',
    ],
    stageTrigger: iconTrigger,
    title: 'truncate text-heading-xs text-fg',
    trigger,
  },
  variants: {},
  defaultVariants: {},
})

import { tv } from 'tailwind-variants/lite'

import { button } from '../../recipes'

export const styles = tv({
  slots: {
    root: 'flex w-full flex-col gap-lg data-[orientation=vertical]:flex-row',
    completedContent: 'text-body-md text-success-fg',
    content: 'text-body-md text-fg',
    indicator: [
      'inline-flex size-(--ds-steps-indicator-size) shrink-0 items-center justify-center rounded-full border-(length:--ds-border-width-md) border-control-border bg-control-bg',
      'text-label-sm text-fg-muted tabular-nums transition-control',
      'data-current:border-(--ds-steps-indicator-bg-complete) data-current:text-action-fg',
      'data-complete:border-transparent data-complete:bg-(--ds-steps-indicator-bg-complete) data-complete:text-action-on-solid',
    ],
    item: 'relative flex flex-1 items-center gap-(--ds-steps-gap) last:flex-none data-[orientation=vertical]:flex-col data-[orientation=vertical]:items-start',
    list: 'flex w-full items-center gap-(--ds-steps-gap) data-[orientation=vertical]:flex-col data-[orientation=vertical]:items-start',
    nextTrigger: button({ variant: 'solid', tone: 'action', size: 'sm' }),
    prevTrigger: button({ variant: 'outline', tone: 'neutral', size: 'sm' }),
    progress:
      'h-(--ds-steps-separator-thickness) w-full overflow-hidden rounded-full bg-control-track [&>div]:h-full [&>div]:bg-(--ds-steps-separator-complete)',
    separator: [
      'flex-1 bg-border',
      'data-[orientation=horizontal]:h-(--ds-steps-separator-thickness) data-[orientation=vertical]:min-h-lg data-[orientation=vertical]:w-(--ds-steps-separator-thickness)',
      'data-complete:bg-(--ds-steps-separator-complete)',
    ],
    trigger: [
      'inline-flex cursor-pointer items-center gap-(--ds-steps-gap) rounded-control text-start text-action-md text-fg-muted outline-none transition-control',
      'focus-visible:focus-ring data-current:text-fg data-complete:text-fg',
      'disabled:cursor-not-allowed',
    ],
  },
  variants: {},
  defaultVariants: {},
})

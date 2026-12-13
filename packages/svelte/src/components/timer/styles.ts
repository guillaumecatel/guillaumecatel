import { tv } from 'tailwind-variants/lite'

import { button } from '../../recipes'

export const styles = tv({
  slots: {
    root: 'flex flex-col items-start gap-md',
    actionTrigger: `${button({ variant: 'outline', tone: 'neutral', size: 'sm' })}`,
    area: 'flex items-baseline gap-(--ds-timer-gap) text-heading-xl tracking-normal text-fg tabular-nums',
    control: 'flex items-center gap-xs',
    item: 'inline-block min-w-(--ds-timer-item-min-width) text-center',
    separator: 'text-fg-muted',
  },
  variants: {},
  defaultVariants: {},
})

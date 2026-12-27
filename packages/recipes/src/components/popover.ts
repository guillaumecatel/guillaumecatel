import { tv } from 'tailwind-variants/lite'

import {
  arrow,
  arrowTip,
  closeTrigger,
  popoverSurface,
  surfaceDescription,
  surfaceTitle,
  trigger,
} from '../shared'

export const popover = tv({
  slots: {
    root: '',
    anchor: '',
    arrow,
    arrowTip,
    closeTrigger,
    content: `${popoverSurface} relative w-max max-w-(--ds-popover-max-width) gap-2xs p-(--ds-popover-padding)`,
    description: surfaceDescription,
    indicator:
      'inline-flex items-center transition-layout data-[state=open]:rotate-180 [&_svg]:size-icon-sm',
    positioner: '',
    title: `${surfaceTitle} pe-3xl`,
    trigger,
  },
  variants: {},
  defaultVariants: {},
})

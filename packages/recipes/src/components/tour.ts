import { tv } from 'tailwind-variants/lite'

import {
  arrow,
  arrowTip,
  backdrop,
  button,
  closeTrigger,
  popoverSurface,
  surfaceDescription,
  surfaceTitle,
} from '../shared'

export const tour = tv({
  slots: {
    root: '',
    actionTrigger: button({ variant: 'outline', tone: 'neutral', size: 'sm' }),
    arrow,
    arrowTip,
    backdrop,
    closeTrigger,
    content: `${popoverSurface} relative w-(--ds-popover-max-width) max-w-[calc(100vw-var(--ds-space-xl))] gap-xs p-(--ds-popover-padding) pointer-events-auto`,
    control:
      'mt-xs flex items-center justify-end gap-xs [&>*]:flex [&>*]:gap-xs',
    description: surfaceDescription,
    // Zag stacks tooltip steps above `--tour-z-index`; dialog steps are
    // centered in the viewport.
    positioner: [
      'z-(--ds-z-modal) [--tour-z-index:var(--ds-z-modal)]',
      'data-[type=dialog]:pointer-events-none data-[type=dialog]:fixed data-[type=dialog]:inset-0 data-[type=dialog]:flex data-[type=dialog]:items-center data-[type=dialog]:justify-center data-[type=dialog]:p-md',
    ],
    progressText: 'text-caption text-fg-subtle',
    spotlight:
      'z-(--ds-z-overlay) rounded-surface outline-(length:--ds-focus-ring-width) outline-focus-ring',
    title: `${surfaceTitle} pe-3xl`,
  },
  variants: {},
  defaultVariants: {},
})

import { tv } from 'tailwind-variants/lite'

import { button } from '../shared'

export const collapsible = tv({
  slots: {
    root: 'flex flex-col gap-xs',
    trigger: `${button({ variant: 'ghost', tone: 'neutral' })} self-start`,
    indicator:
      'inline-flex items-center justify-center text-fg-muted transition-layout data-[state=open]:rotate-180 [&_svg]:size-icon-sm',
    content: 'flex flex-col overflow-hidden text-body-md text-fg-muted',
  },
  variants: {
    /** Axis of the animation: `x` when the content keeps a collapsed width. */
    axis: {
      y: {
        content: [
          'data-[state=open]:animate-collapse-down data-[state=closed]:animate-collapse-up',
          // A partially collapsed content fades out at its cut edge.
          'data-has-collapsed-size:data-[state=closed]:[mask-image:linear-gradient(to_bottom,black_40%,transparent)]',
        ],
      },
      x: {
        content: [
          'data-[state=open]:animate-expand-x data-[state=closed]:animate-collapse-x',
          'data-has-collapsed-size:data-[state=closed]:[mask-image:linear-gradient(to_right,black_40%,transparent)]',
          'rtl:data-has-collapsed-size:data-[state=closed]:[mask-image:linear-gradient(to_left,black_40%,transparent)]',
        ],
      },
    },
  },
  defaultVariants: {
    axis: 'y',
  },
})

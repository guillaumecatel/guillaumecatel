import { tv } from 'tailwind-variants/lite'

/** What something includes: one checked line each. */
export const featureList = tv({
  slots: {
    root: 'flex min-w-0 flex-col gap-xs',
    item: 'flex items-start gap-sm text-body-md text-fg',
    // As tall as a line, so the mark stays level with the first one.
    indicator:
      'flex h-lh shrink-0 items-center text-accent-fg [&_svg]:size-icon-sm',
  },
})

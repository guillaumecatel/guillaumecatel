import { tv } from 'tailwind-variants/lite'

/** A few things to do to get started, side by side, each done or not yet. */
export const taskList = tv({
  slots: {
    root: 'grid min-w-0 gap-sm',
    item: 'flex min-w-0 flex-col items-start gap-sm rounded-element bg-neutral-subtle p-md',
    media:
      'grid size-(--ds-control-height-md) shrink-0 place-items-center rounded-full [&_svg]:size-icon-md',
    // Takes the room left, so the actions of a row line up at the bottom.
    content: 'flex flex-1 flex-col gap-2xs',
    title: 'text-heading-xs text-fg-heading',
    status: 'sr-only',
    description: 'text-body-sm text-fg-muted',
  },
  variants: {
    done: {
      true: { media: 'bg-success-subtle text-success-fg' },
      false: { media: 'bg-surface text-fg' },
    },
  },
  defaultVariants: { done: false },
})

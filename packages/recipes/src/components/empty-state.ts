import { tv } from 'tailwind-variants/lite'

/**
 * What a list, a search or a page shows when it has nothing: why, and what to
 * do about it. The parts need no context, so they also work in an Astro page.
 */
export const emptyState = tv({
  slots: {
    root: 'flex min-w-0 flex-col items-center gap-xs px-(--ds-inset-md) py-2xl text-center',
    media:
      'mb-xs inline-flex items-center justify-center text-fg-subtle [&>svg]:size-icon-xl',
    title: 'text-balance text-heading-sm text-fg-heading',
    description: 'max-w-layout-xs text-pretty text-body-md text-fg-muted',
    actions: 'mt-md flex flex-wrap items-center justify-center gap-sm',
  },
})

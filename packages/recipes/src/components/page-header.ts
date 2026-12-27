import { tv } from 'tailwind-variants/lite'

/**
 * Header of a page: a visual next to an eyebrow, a title, metadata and
 * actions. It is a container: narrow, they stack; from `@lg`, whatever the
 * screen, the visual sits next to the text, square and as tall as it (it
 * takes no part in the height of the row). Each part resolves its own
 * slot, without context, so the parts also work in an Astro page.
 */
export const pageHeader = tv({
  slots: {
    root: '@container',
    layout: [
      'flex flex-col gap-lg',
      '@lg:grid @lg:grid-cols-[auto_minmax(0,1fr)] @lg:gap-2xl',
    ],
    media: [
      'w-7xl max-w-full shrink-0 self-center',
      '@lg:aspect-square @lg:h-0 @lg:min-h-full @lg:w-auto @lg:self-stretch',
    ],
    content: 'flex min-w-0 flex-col gap-md',
    eyebrow: 'text-overline text-fg-muted',
    title: 'text-display-lg text-balance text-fg-heading',
    meta: 'text-body-sm text-fg-muted',
    actions: 'flex flex-wrap items-center gap-xs',
  },
})

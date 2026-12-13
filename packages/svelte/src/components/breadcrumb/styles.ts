import { tv } from 'tailwind-variants/lite'

import { focusRing } from '../../recipes'

/**
 * The path to the page, from the home page: links, then the page itself. It
 * wraps when it runs out of room. The parts need no context, so they also work
 * in an Astro page.
 */
export const styles = tv({
  slots: {
    root: 'min-w-0',
    list: 'flex min-w-0 flex-wrap items-center gap-x-xs gap-y-3xs text-body-sm text-fg-muted',
    item: 'inline-flex min-w-0 items-center',
    link: [
      'inline-flex min-h-(--ds-size-target-min) min-w-0 items-center gap-2xs rounded-element-sm underline-offset-4 transition-control hover:text-fg hover:underline [&_svg]:size-icon-sm',
      focusRing,
    ],
    page: 'min-w-0 text-fg wrap-anywhere',
    // A directional icon mirrors in right-to-left text.
    separator:
      'inline-flex shrink-0 select-none items-center [&_svg]:size-icon-xs rtl:[&_svg]:-scale-x-100',
  },
})

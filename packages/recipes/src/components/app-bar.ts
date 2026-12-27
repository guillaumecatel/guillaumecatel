import { tv } from 'tailwind-variants/lite'

/**
 * Top of a screen of an app: the way back, its title and its actions. It draws
 * no surface: put it in `Shell.Header` or on the page. Each part resolves its
 * own slot, without context, so the parts also work in an Astro page.
 */
export const appBar = tv({
  slots: {
    root: 'flex w-full min-w-0 items-center gap-xs',
    back: 'shrink-0 [&_svg]:rtl:-scale-x-100',
    title: 'min-w-0 truncate text-heading-xs text-fg-heading',
    actions: 'ms-auto flex shrink-0 items-center gap-xs',
  },
})

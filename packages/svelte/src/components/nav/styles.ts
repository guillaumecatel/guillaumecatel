import { tv } from 'tailwind-variants/lite'

import { focusRing } from '../../recipes'

/**
 * Navigation between the pages of an app: a vertical list (a sidebar) or a
 * row of tabs (a bottom tab bar), with an icon and a label per link. Each part
 * resolves its own slot, so the parts also work in an Astro page.
 */
export const styles = tv({
  slots: {
    root: '',
    list: '',
    item: 'flex',
    link: [
      'flex w-full transition-control not-aria-[current=page]:hover:text-fg',
      'aria-[current=page]:text-action-fg',
      focusRing,
    ],
  },
  variants: {
    /** `vertical`: one link per line; `tabs`: equal columns, icon above label. */
    layout: {
      vertical: {
        list: 'flex flex-col gap-3xs',
        // In a sidebar narrowed to icons, the link is a circle the size of a
        // control around its icon, in the middle of the line.
        item: '@max-xs/sidebar:justify-center',
        link: [
          'items-center gap-sm rounded-control text-fg-muted px-sm py-xs text-action-md hover:bg-neutral-subtle aria-[current=page]:bg-action-subtle [&_svg]:size-icon-sm',
          '@max-xs/sidebar:size-(--ds-control-height-md) @max-xs/sidebar:justify-center @max-xs/sidebar:p-0',
        ],
      },
      tabs: {
        list: 'grid grid-flow-col auto-cols-fr',
        link: 'flex-col items-center gap-3xs py-xs text-action-sm text-fg-subtle [&_svg]:size-icon-md',
      },
    },
  },
  defaultVariants: { layout: 'vertical' },
})

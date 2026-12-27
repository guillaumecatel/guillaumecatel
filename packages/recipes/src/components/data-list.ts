import { tv } from 'tailwind-variants/lite'

/**
 * Facts about one thing (`<dl>`): a name and its value. The items read the
 * layout from the element of their list, without context: the parts also work
 * in an Astro page.
 */
export const dataList = tv({
  slots: {
    root: [
      'group/data-list grid min-w-0 data-[layout=rows]:gap-sm',
      'data-[layout=columns]:grid-cols-2 data-[layout=columns]:gap-md',
    ],
    item: [
      'flex min-w-0',
      'group-data-[layout=rows]/data-list:items-baseline group-data-[layout=rows]/data-list:justify-between group-data-[layout=rows]/data-list:gap-md',
      'group-data-[layout=columns]/data-list:flex-col group-data-[layout=columns]/data-list:gap-3xs',
    ],
    label: 'text-body-sm text-fg-muted',
    value:
      'min-w-0 text-action-md text-fg tabular-nums group-data-[layout=rows]/data-list:text-end',
  },
})

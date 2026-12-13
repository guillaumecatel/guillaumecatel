import { tv } from 'tailwind-variants/lite'

import {
  input,
  label,
  listItem,
  listItemGroupLabel,
  listItemIndicator,
} from '../../recipes'

export const styles = tv({
  slots: {
    root: 'flex w-full flex-col gap-(--ds-field-gap)',
    content: [
      'flex flex-col gap-3xs rounded-(--ds-input-multiline-radius) border border-control-border bg-control-bg p-(--ds-popover-list-padding)',
      'outline-none focus-visible:focus-ring-inset',
      'data-[orientation=horizontal]:flex-row',
    ],
    empty: 'px-(--ds-list-item-padding-x) py-sm text-body-sm text-fg-muted',
    input: `${input({ size: 'sm' })} mb-2xs`,
    item: `${listItem} data-[state=checked]:bg-action-subtle data-[state=checked]:text-action-fg`,
    itemGroup: 'flex flex-col',
    itemGroupLabel: listItemGroupLabel,
    itemIndicator: listItemIndicator,
    itemText: 'flex-1 truncate',
    label,
    valueText: 'text-body-sm text-fg-muted',
  },
  variants: {},
  defaultVariants: {},
})

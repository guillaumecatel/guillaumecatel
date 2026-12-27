import { tv } from 'tailwind-variants/lite'

import {
  arrow,
  arrowTip,
  listContent,
  listItem,
  listItemGroupLabel,
  trigger,
} from '../../recipes'

export const styles = tv({
  slots: {
    root: '',
    arrow,
    arrowTip,
    checkboxItem: listItem,
    content: listContent,
    contextTrigger:
      'flex items-center justify-center rounded-surface border border-dashed border-border-strong p-xl text-body-sm text-fg-muted outline-none focus-visible:focus-ring',
    indicator:
      'inline-flex items-center transition-layout data-[state=open]:rotate-180 [&_svg]:size-icon-sm',
    item: listItem,
    itemGroup: 'flex flex-col',
    itemGroupLabel: listItemGroupLabel,
    itemIndicator:
      'inline-flex w-icon-sm shrink-0 items-center justify-center text-accent-fg data-[state=unchecked]:invisible [&_svg]:size-icon-sm',
    itemText: 'flex-1 truncate',
    positioner: '',
    radioItem: listItem,
    radioItemGroup: 'flex flex-col',
    separator:
      'my-2xs h-(--ds-separator-thickness) border-0 bg-(--ds-separator-color)',
    trigger,
    triggerItem: `${listItem} data-[state=open]:bg-neutral-subtle`,
  },
  variants: {},
  defaultVariants: {},
})

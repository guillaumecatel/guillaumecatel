import { tv } from 'tailwind-variants/lite'

import {
  input,
  inputAddon,
  label,
  listContent,
  listItem,
  listItemGroupLabel,
  listItemIndicator,
} from '../../recipes'

export const styles = tv({
  slots: {
    root: 'flex w-full flex-col gap-(--ds-field-gap)',
    clearTrigger: inputAddon,
    content: listContent,
    control:
      'relative has-[[data-part=trigger]:focus-visible]:focus-ring-inset',
    hiddenSelect: '',
    indicator:
      'ms-auto inline-flex shrink-0 items-center text-fg-muted transition-layout data-[state=open]:rotate-180 [&_svg]:size-icon-sm',
    item: `${listItem} data-[state=checked]:text-action-fg`,
    itemGroup: 'flex flex-col',
    itemGroupLabel: listItemGroupLabel,
    itemIndicator: listItemIndicator,
    itemText: 'flex-1 truncate',
    label,
    list: '',
    positioner: '',
    trigger:
      'flex h-full min-w-0 flex-1 cursor-pointer items-center gap-(--ds-input-gap-md) bg-transparent text-start outline-none disabled:cursor-not-allowed',
    valueText: 'truncate data-placeholder:text-control-placeholder',
  },
  variants: {
    size: {
      sm: { control: input({ size: 'sm' }) },
      md: { control: input({ size: 'md' }) },
      lg: { control: input({ size: 'lg' }) },
    },
  },
  defaultVariants: { size: 'md' },
})
